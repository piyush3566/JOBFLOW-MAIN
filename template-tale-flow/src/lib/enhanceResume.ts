import type { ResumeData } from "@/context/ResumeContext";

export async function enhanceResume(data: ResumeData): Promise<ResumeData> {
  const response = await fetch("/api/enhance", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    throw new Error(result?.error ?? "Failed to enhance resume. Please try again.");
  }

  // Styling is the user's choice, so never let the AI change the template.
  return { ...result, selectedTemplate: data.selectedTemplate };
}
