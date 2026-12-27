// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../../api/enhance";
import { enhanceResume } from "@/lib/enhanceResume";
import type { ResumeData } from "@/context/ResumeContext";

const resume: ResumeData = {
  personal: { fullName: "Test User", email: "me@example.com", phone: "", linkedin: "", github: "", portfolio: "", summary: "i make websites with react" },
  education: [{ id: "e1", degree: "BSc", institution: "Sample University", startDate: "2018", endDate: "2021", description: "" }],
  experience: [{ id: "x1", company: "Sample Co", role: "Developer", startDate: "2021", endDate: "2024", description: "made 12 web pages for clients" }],
  skills: [{ id: "s1", name: "React", level: "Intermediate" }],
  projects: [], certifications: [],
  selectedTemplate: "classic",
};
const post = (body: string) => POST(new Request("http://localhost/api/enhance", { method: "POST", body }));
const groqReply = (content: string) =>
  new Response(JSON.stringify({ choices: [{ message: { content } }] }), { headers: { "Content-Type": "application/json" } });

describe("AI enhancement", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv("GROQ_API_KEY", "test-key");
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("changes only the rewritten text and keeps everything else", async () => {
    fetchMock.mockResolvedValue(groqReply(JSON.stringify({
      summary: "Web developer building React websites.",
      "experience_0": "Built 12 web pages for clients.",
      "experience_1": "Invented job",
      "education_0": "Invented coursework",
      personal: { phone: "+1-555-123-4567" },
      skills: ["Kubernetes"],
    })));
    const response = await post(JSON.stringify(resume));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      ...resume,
      personal: { ...resume.personal, summary: "Web developer building React websites." },
      experience: [{ ...resume.experience[0], description: "Built 12 web pages for clients." }],
    });
    expect(String(fetchMock.mock.calls[0][0])).toContain("api.groq.com");
  });

  it("keeps the user's text when a rewrite invents numbers or has the wrong type", async () => {
    fetchMock.mockResolvedValue(groqReply(JSON.stringify({
      summary: "Developer with 5+ years of experience.",
      "experience_0": "Built 12 web pages for clients.",
    })));
    const first = await (await post(JSON.stringify(resume))).json();
    expect(first.personal.summary).toBe(resume.personal.summary);
    expect(first.experience[0].description).toBe("Built 12 web pages for clients.");

    fetchMock.mockResolvedValue(groqReply(JSON.stringify({ summary: "Builds React websites.", "experience_0": ["a", "b"] })));
    const second = await (await post(JSON.stringify(resume))).json();
    expect(second.experience).toEqual(resume.experience);
  });

  const withText = (summary: string, description = "") => JSON.stringify({
    ...resume,
    personal: { ...resume.personal, summary },
    experience: [{ ...resume.experience[0], description }],
  });
  const summaryAfter = async (summary: string, rewrite: string) => {
    fetchMock.mockImplementation(async () => groqReply(JSON.stringify({ summary: rewrite })));
    const response = await post(withText(summary));
    return response.status === 200 ? (await response.json()).personal.summary : response.status;
  };

  it("asks again when a rewrite adds a claim, naming what went wrong", async () => {
    fetchMock
      .mockResolvedValueOnce(groqReply(JSON.stringify({ summary: "Develops responsive websites using React.", "experience_0": "Built 12 web pages for clients." })))
      .mockResolvedValueOnce(groqReply(JSON.stringify({ summary: "Builds websites with React." })));
    const result = await (await post(JSON.stringify(resume))).json();
    expect(result.personal.summary).toBe("Builds websites with React.");
    expect(result.experience[0].description).toBe("Built 12 web pages for clients.");
    const retry = JSON.parse(JSON.parse(String(fetchMock.mock.calls[1][1].body)).messages[1].content);
    expect(Object.keys(retry)).toEqual(["summary"]);
    expect(retry.summary.problems).toEqual(['added "responsive"']);
  });

  it("keeps the good rewrites when the second try fails", async () => {
    fetchMock
      .mockResolvedValueOnce(groqReply(JSON.stringify({ summary: "Led React projects.", "experience_0": "Built 12 web pages for clients." })))
      .mockResolvedValueOnce(new Response("{}", { status: 500 }));
    const response = await post(JSON.stringify(resume));
    expect(response.status).toBe(200);
    const result = await response.json();
    expect(result.personal.summary).toBe(resume.personal.summary);
    expect(result.experience[0].description).toBe("Built 12 web pages for clients.");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["i make websites with react", "Develops responsive websites using React."],
    ["i like working in teams a lot", "Collaborates effectively within cross-functional teams."],
    ["fixed bugs in the web shop", "Fixed bugs in the web shop, improving performance."],
    ["helped fix bugs in the web shop", "Resolved bugs in the web shop."],
    ["made 3 charts for my manager", "Created charts for my manager."],
    ["got 8.2 cgpa, was in coding club", "Achieved CGPA and participated in coding club."],
    ["trained new people in the shop", "Trained three new people in the shop."],
    ["made web pages for a small shop", "Built web pages with TypeScript for a small shop."],
  ])("refuses to turn %j into %j", async (written, rewrite) => {
    expect(await summaryAfter(written, rewrite)).toBe(422);
  });

  it.each([
    ["i make websites with react and like working in teams", "Builds websites with React and enjoys working in teams."],
    ["helped fix bugs in the web shop", "Helped fix bugs in the web shop."],
    ["made the site responsive and managed 2 people", "Made the site responsive and managed 2 people."],
    ["built apis with nodejs and aws\nwrote tests", "Built APIs with Node.js and AWS.\nWrote tests."],
    ["trained 2 new people in the shop", "Trained two new people in the shop."],
    ["made 1 website for a local shop", "Made a website for a local shop."],
    ["studied computer science at night", "Studied Computer Science at night."],
  ])("accepts an honest rewrite of %j", async (written, rewrite) => {
    expect(await summaryAfter(written, rewrite)).toBe(rewrite);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("asks for strict JSON with one key per text, and keeps line breaks", async () => {
    const lines = "Made 12 web pages for clients.\nHelped fix bugs.";
    fetchMock.mockResolvedValue(groqReply(JSON.stringify({ summary: "Builds websites with React.", experience_0: lines })));
    const result = await (await post(withText("i make websites with react", "made 12 web pages for clients\nhelped fix bugs"))).json();
    expect(result.experience[0].description).toBe(lines);
    const { type, json_schema } = JSON.parse(String(fetchMock.mock.calls[0][1].body)).response_format;
    expect(type).toBe("json_schema");
    expect(json_schema.strict).toBe(true);
    expect(json_schema.schema.required).toEqual(["summary", "experience_0"]);
    expect(Object.keys(json_schema.schema.properties)).toEqual(["summary", "experience_0"]);
  });

  it("does not send contact details to Groq", async () => {
    fetchMock.mockResolvedValue(groqReply('{"summary":"Builds React websites."}'));
    await post(JSON.stringify(resume));
    const sent = String(fetchMock.mock.calls[0][1].body);
    expect(sent).toContain("i make websites with react");
    expect(sent).not.toContain("me@example.com");
    expect(sent).not.toContain("Test User");
  });

  it("asks for more detail when the resume is nearly empty", async () => {
    const empty = { ...resume, personal: { ...resume.personal, summary: "dev" }, experience: [] };
    const response = await post(JSON.stringify(empty));
    expect(response.status).toBe(422);
    expect((await response.json()).error).toContain("Add a summary");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports a missing key without calling Groq", async () => {
    vi.stubEnv("GROQ_API_KEY", "");
    expect((await post(JSON.stringify(resume))).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects invalid and oversized input without calling Groq", async () => {
    expect((await post("not json")).status).toBe(400);
    expect((await post("{}")).status).toBe(400);
    expect((await post("x".repeat(50_001))).status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns an error when Groq sends the wrong structure or rejects the key", async () => {
    fetchMock.mockResolvedValueOnce(groqReply('{"foo":1}'));
    expect((await post(JSON.stringify(resume))).status).toBe(502);
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 401 }));
    expect((await post(JSON.stringify(resume))).status).toBe(502);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("keeps the chosen template and surfaces server errors in the client", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ ...resume, selectedTemplate: "modern" }));
    expect((await enhanceResume(resume)).selectedTemplate).toBe("classic");
    fetchMock.mockResolvedValueOnce(Response.json({ error: "Nope" }, { status: 503 }));
    await expect(enhanceResume(resume)).rejects.toThrow("Nope");
  });

  it("asks people to wait when Vercel's rate limit blocks them", async () => {
    fetchMock.mockResolvedValueOnce(new Response("Too Many Requests", { status: 429 }));
    await expect(enhanceResume(resume)).rejects.toThrow("wait a minute");
    fetchMock.mockResolvedValueOnce(Response.json({ error: { code: "429", message: "Too Many Requests" } }, { status: 429 }));
    await expect(enhanceResume(resume)).rejects.toThrow("wait a minute");
    fetchMock.mockResolvedValueOnce(new Response("oops", { status: 500 }));
    await expect(enhanceResume(resume)).rejects.toThrow("Failed to enhance resume");
  });
});
