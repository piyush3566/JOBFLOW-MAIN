import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { ResumeProvider, useResume } from "@/context/ResumeContext";
import { sampleResume } from "@/data/sampleResume";
import { openResumeFile, readResume, toFileText } from "@/lib/resumeFile";

const file = (content: string) => ({ size: content.length, text: async () => content }) as File;
const KEY = "jobflow-resume";

describe("resume copies", () => {
  it("opens a saved copy with nothing lost", async () => {
    const resume = { ...sampleResume, font: "lora" };
    expect(await openResumeFile(file(toFileText(resume)))).toEqual(resume);
  });

  it("refuses files that are not JobFlow copies", async () => {
    for (const content of ["not json", "{}", "[]", '{"app":"jobflow"}', '{"app":"other","resume":{"personal":{}}}']) {
      await expect(openResumeFile(file(content))).rejects.toThrow("isn't a JobFlow copy");
    }
    await expect(openResumeFile(file("x".repeat(1_000_001)))).rejects.toThrow("too large");
  });

  it("repairs bad values", () => {
    const resume = readResume({
      personal: { fullName: 5 },
      skills: ["React", { id: "a", name: "CSS", level: "Wizard" }, { id: "a", name: "Go", level: "Expert" }, null],
      projects: [{ name: "P", githubLink: " javascript:alert(1)" }, { name: "Q", githubLink: "https://github.com/a/b" }],
      selectedTemplate: "nope",
    })!;
    expect(resume.personal.fullName).toBe("");
    expect(resume.skills.map((s) => [s.name, s.level])).toEqual([["React", "Intermediate"], ["CSS", "Intermediate"], ["Go", "Expert"]]);
    expect(new Set(resume.skills.map((s) => s.id)).size).toBe(3);
    expect(resume.projects.map((p) => p.githubLink)).toEqual(["", "https://github.com/a/b"]);
    expect(resume.selectedTemplate).toBe("modern");
  });
});

describe("saving in the browser", () => {
  beforeEach(() => localStorage.clear());
  const render = () => renderHook(() => useResume(), { wrapper: ResumeProvider }).result;

  it("saves changes, and clearing removes them from the browser", () => {
    const resume = render();
    act(() => resume.current.updatePersonal({ fullName: "Test User" }));
    expect(localStorage.getItem(KEY)).toContain("Test User");
    expect(resume.current.saved).toBe(true);
    act(() => resume.current.clearResume());
    expect(localStorage.getItem(KEY)).toBeNull();
    expect(resume.current.data.personal.fullName).toBe("");
  });

  it("starts empty instead of crashing when saved data is damaged", () => {
    localStorage.setItem(KEY, "{broken");
    expect(render().current.data.personal.fullName).toBe("");
  });

  it("reports when the browser refuses to save", () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
    const resume = render();
    act(() => resume.current.updatePersonal({ fullName: "Test User" }));
    expect(resume.current.saved).toBe(false);
    setItem.mockRestore();
  });
});
