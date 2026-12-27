import { afterEach, expect, it, vi } from "vitest";
import { savePdf } from "@/lib/savePdf";

afterEach(() => vi.unstubAllGlobals());

it("suggests the person's name as the file name, then puts the page title back", async () => {
  document.title = "JobFlow";
  let printedAs = "";
  vi.stubGlobal("print", () => { printedAs = document.title; });
  await savePdf("Asha / Rao", "lora");
  expect(printedAs).toBe("Asha Rao - Resume");
  window.dispatchEvent(new Event("afterprint"));
  expect(document.title).toBe("JobFlow");
});
