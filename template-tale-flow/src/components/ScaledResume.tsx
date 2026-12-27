import { useLayoutEffect, useRef, useState } from "react";
import { ResumePreview } from "@/components/resumeTemplates/ResumeTemplates";
import type { ResumeData } from "@/context/ResumeContext";

const PAGE_WIDTH = 650;

/** Shows the top of a resume page, shrunk to fit its container. Decorative, so hidden from screen readers. */
export const ScaledResume = ({ data, className = "" }: { data: ResumeData; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => setScale(element.clientWidth / PAGE_WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`relative overflow-hidden bg-white pointer-events-none select-none ${className}`}>
      <div className="absolute left-0 top-0 origin-top-left text-left" style={{ width: PAGE_WIDTH, transform: `scale(${scale})` }}>
        <ResumePreview data={data} />
      </div>
    </div>
  );
};
