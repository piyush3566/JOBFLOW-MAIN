import { createPortal } from "react-dom";
import { ResumePreview } from "@/components/resumeTemplates/ResumeTemplates";
import type { ResumeData } from "@/context/ResumeContext";

/**
 * The copy of the resume that goes into the PDF. It's hidden on screen, and the
 * print styles in index.css hide everything else when printing.
 */
export const PrintableResume = ({ data }: { data: ResumeData }) =>
  createPortal(
    <div className="print-resume">
      <ResumePreview data={data} />
    </div>,
    document.body,
  );
