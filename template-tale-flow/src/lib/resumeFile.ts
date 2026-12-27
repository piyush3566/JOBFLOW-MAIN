import type { ResumeData, Skill } from "@/context/ResumeContext";
import { resumeFonts } from "@/data/resumeFonts";
import { templates } from "@/data/templates";

const MAX_FILE_BYTES = 1_000_000;

type Raw = Record<string, unknown>;

const isObject = (value: unknown): value is Raw => typeof value === "object" && value !== null && !Array.isArray(value);
const text = (value: unknown) => (typeof value === "string" ? value : "");

/** Drops links such as "javascript:..." that could run code when clicked. */
const safeLink = (value: unknown) => {
  const link = text(value).trim();
  return /^[^/?#]*:/.test(link) && !/^https?:/i.test(link) ? "" : link;
};

const isLevel = (value: unknown): value is Skill["level"] =>
  value === "Beginner" || value === "Intermediate" || value === "Expert";

/** Reads a list, giving every item an id of its own so editing and removing work. */
function readList<T>(value: unknown, read: (item: Raw) => T): (T & { id: string })[] {
  if (!Array.isArray(value)) return [];
  const used = new Set<string>();
  return value
    .map((item) => (typeof item === "string" ? { name: item } : item))
    .filter(isObject)
    .map((item) => {
      const id = text(item.id) && !used.has(text(item.id)) ? text(item.id) : crypto.randomUUID();
      used.add(id);
      return { ...read(item), id };
    });
}

/** Turns untrusted data into a complete resume, or returns null when it isn't one. */
export function readResume(value: unknown): ResumeData | null {
  if (!isObject(value) || !isObject(value.personal)) return null;
  const p = value.personal;
  const dates = (item: Raw) => ({ startDate: text(item.startDate), endDate: text(item.endDate) });

  return {
    personal: {
      fullName: text(p.fullName), email: text(p.email), phone: text(p.phone), linkedin: text(p.linkedin),
      github: text(p.github), portfolio: text(p.portfolio), summary: text(p.summary),
    },
    education: readList(value.education, (e) => ({
      degree: text(e.degree), institution: text(e.institution), description: text(e.description), ...dates(e),
    })),
    experience: readList(value.experience, (e) => ({
      company: text(e.company), role: text(e.role), description: text(e.description), ...dates(e),
    })),
    skills: readList(value.skills, (s) => ({
      name: text(s.name), level: isLevel(s.level) ? s.level : ("Intermediate" as const),
    })),
    projects: readList(value.projects, (pr) => ({
      name: text(pr.name), techStack: text(pr.techStack), description: text(pr.description), githubLink: safeLink(pr.githubLink),
    })),
    certifications: readList(value.certifications, (c) => ({
      name: text(c.name), issuer: text(c.issuer), date: text(c.date),
    })),
    selectedTemplate: templates.some((t) => t.id === value.selectedTemplate) ? text(value.selectedTemplate) : "modern",
    font: resumeFonts.some((f) => f.id === value.font) ? text(value.font) : "original",
  };
}

export const hasContent = (data: ResumeData) =>
  Object.values(data.personal).some((value) => value.trim()) ||
  [data.education, data.experience, data.skills, data.projects, data.certifications].some((list) => list.length > 0);

export const toFileText = (data: ResumeData) => JSON.stringify({ app: "jobflow", version: 1, resume: data }, null, 2);

export function downloadResumeFile(data: ResumeData) {
  const name = data.personal.fullName.replace(/[^\p{L}\p{N} _-]/gu, "").trim() || "resume";
  const url = URL.createObjectURL(new Blob([toFileText(data)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name} - JobFlow copy.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function openResumeFile(file: File): Promise<ResumeData> {
  if (file.size > MAX_FILE_BYTES) throw new Error("That file is too large to be a JobFlow copy.");
  let content: unknown;
  try {
    content = JSON.parse(await file.text());
  } catch {
    content = null;
  }
  const resume = isObject(content) && content.app === "jobflow" ? readResume(content.resume) : null;
  if (!resume) throw new Error("That isn't a JobFlow copy. Choose a file you saved with \"Save a copy\".");
  return resume;
}
