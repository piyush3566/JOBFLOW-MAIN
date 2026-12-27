import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { ResumeProvider } from "@/context/ResumeContext";
import CertificationsStep from "@/components/formSteps/CertificationsStep";
import ExperienceStep from "@/components/formSteps/ExperienceStep";
import SkillsStep from "@/components/formSteps/SkillsStep";
import { formatDateRange } from "@/lib/dates";
import { parseSkills } from "@/lib/skills";

const saved = () => JSON.parse(localStorage.getItem("jobflow-resume")!);
const show = (step: ReactElement) => render(<ResumeProvider>{step}</ResumeProvider>);
const set = (element: HTMLElement, value: string) => fireEvent.change(element, { target: { value } });

beforeEach(() => localStorage.clear());

describe("dates on the resume", () => {
  it("covers finished, current, year-only and missing dates", () => {
    expect(formatDateRange("2021-06", "2023-02")).toBe("Jun 2021 – Feb 2023");
    expect(formatDateRange("2021-06", "")).toBe("Jun 2021 – Present");
    expect(formatDateRange("2018", "2021")).toBe("2018 – 2021");
    expect(formatDateRange("", "2021")).toBe("2021");
    expect(formatDateRange("", "")).toBe("");
  });
});

describe("form steps", () => {
  it("splits pasted skills and skips repeats", () => {
    expect(parseSkills("React, python;SQL\n react ,, C++", ["Python"])).toEqual(["React", "SQL", "C++"]);
  });

  it("adds several skills at once and changes a level", () => {
    show(<SkillsStep />);
    set(screen.getByLabelText("Your skills"), "Vue, Go");
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    set(screen.getByLabelText("Level for Go"), "Expert");
    expect(saved().skills.map((s: { name: string; level: string }) => [s.name, s.level])).toEqual([["Vue", "Intermediate"], ["Go", "Expert"]]);
  });

  it("focuses a new job, and accepts a month before its year", () => {
    show(<ExperienceStep />);
    fireEvent.click(screen.getByRole("button", { name: "Add a job" }));
    expect(screen.getByLabelText("Job title")).toHaveFocus();
    set(screen.getByLabelText("Start month"), "03");
    set(screen.getByLabelText("Start year"), "2021");
    set(screen.getByLabelText("End year"), "2023");
    expect(saved().experience[0]).toMatchObject({ startDate: "2021-03", endDate: "2023" });
    fireEvent.click(screen.getByLabelText("I still work here"));
    expect(saved().experience[0].endDate).toBe("");
    expect(screen.queryByLabelText("End year")).toBeNull();
  });

  it("keeps certifications in order while editing", () => {
    show(<CertificationsStep />);
    fireEvent.click(screen.getByRole("button", { name: "Add a certification" }));
    fireEvent.click(screen.getByRole("button", { name: "Add another certification" }));
    set(screen.getAllByLabelText("Name")[0], "First");
    set(screen.getAllByLabelText("Issued by")[0], "Issuer");
    set(screen.getAllByLabelText("Name")[1], "Second");
    expect(saved().certifications.map((c: { name: string; issuer: string }) => [c.name, c.issuer])).toEqual([["First", "Issuer"], ["Second", ""]]);
  });
});
