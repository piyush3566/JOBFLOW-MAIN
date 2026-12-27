import type { ResumeData } from "@/context/ResumeContext";

export async function enhanceResume(data: ResumeData): Promise<ResumeData> {
  const response = await fetch("/api/enhance", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    // Our own errors are text. Vercel's rate limit sends plain text or an error object, so use our message for those.
    const fallback = response.status === 429
      ? "You've used the AI a few times in a row. Please wait a minute and try again."
      : "Failed to enhance resume. Please try again.";
    throw new Error(typeof result?.error === "string" ? result.error : fallback);
  }

  // Styling is the user's choice, so never let the AI change the template.
  return { ...result, selectedTemplate: data.selectedTemplate };
}
