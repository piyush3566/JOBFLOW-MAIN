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
      "experience.0": "Built 12 web pages for clients.",
      "experience.1": "Invented job",
      "education.0": "Invented coursework",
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
      "experience.0": "Built 12 web pages for clients.",
    })));
    const first = await (await post(JSON.stringify(resume))).json();
    expect(first.personal.summary).toBe(resume.personal.summary);
    expect(first.experience[0].description).toBe("Built 12 web pages for clients.");

    fetchMock.mockResolvedValue(groqReply(JSON.stringify({ summary: "Builds React websites.", "experience.0": ["a", "b"] })));
    const second = await (await post(JSON.stringify(resume))).json();
    expect(second.experience).toEqual(resume.experience);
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
});
