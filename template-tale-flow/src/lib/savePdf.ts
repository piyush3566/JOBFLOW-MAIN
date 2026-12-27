import { getFontStack } from "@/data/resumeFonts";

const FONT_WAIT_MS = 3000;

/** Loads the resume font first, because the preview may be hidden on phones and not have loaded it. */
async function loadResumeFont(fontId?: string) {
  const stack = getFontStack(fontId);
  if (!stack || !document.fonts) return;
  const load = Promise.allSettled([400, 600, 700].map((weight) => document.fonts.load(`${weight} 13px ${stack}`)));
  await Promise.race([load, new Promise((resolve) => setTimeout(resolve, FONT_WAIT_MS))]);
}

/**
 * Opens the browser's "Save as PDF" window for the resume. The browser writes real
 * text, so it can be selected, searched and read by software.
 */
export async function savePdf(fullName: string, fontId?: string) {
  await loadResumeFont(fontId);
  // Browsers suggest the page title as the file name.
  const title = document.title;
  const name = fullName.replace(/[\\/:*?"<>|]/g, "").trim();
  document.title = name ? `${name} - Resume` : "Resume";
  window.addEventListener("afterprint", () => { document.title = title; }, { once: true });
  window.print();
}
