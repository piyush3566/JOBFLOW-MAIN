// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../../api/enhance";
import { enhanceResume } from "@/lib/enhanceResume";
import type { ResumeData } from "@/context/ResumeContext";

const resume: ResumeData = {
  personal: { fullName: "Test User", email: "", phone: "", linkedin: "", github: "", portfolio: "", summary: "dev" },
  education: [], experience: [], skills: [], projects: [], certifications: [],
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

  it("returns the enhanced resume from Groq", async () => {
    const enhanced = { ...resume, personal: { ...resume.personal, summary: "Experienced developer" } };
    fetchMock.mockResolvedValue(groqReply(JSON.stringify(enhanced)));
    const response = await post(JSON.stringify(resume));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(enhanced);
    expect(String(fetchMock.mock.calls[0][0])).toContain("api.groq.com");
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
