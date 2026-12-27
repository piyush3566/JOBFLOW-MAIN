import { resumeFonts } from "@/data/resumeFonts";

interface FontPickerProps {
  value?: string;
  onChange: (id: string) => void;
  /** Screen width from which the fonts sit in a column at the side instead of a scrolling row. */
  sideFrom: "sm" | "xl";
  className?: string;
}

const layouts = {
  sm: "flex-row overflow-x-auto sm:flex-col sm:overflow-visible",
  xl: "flex-row overflow-x-auto xl:flex-col xl:overflow-visible",
};

/** Lets the user pick a resume font, with each name shown in its own typeface. */
export const FontPicker = ({ value = "original", onChange, sideFrom, className = "" }: FontPickerProps) => (
  <div role="group" aria-label="Resume font" className={`min-w-0 ${className}`}>
    <p className="mb-2 px-2.5 text-sm font-semibold">Font</p>
    <div className={`flex gap-0.5 p-0.5 ${layouts[sideFrom]}`}>
      {resumeFonts.map((font) => (
        <button
          key={font.id}
          type="button"
          aria-pressed={value === font.id}
          onClick={() => onChange(font.id)}
          style={{ fontFamily: font.stack }}
          className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            value === font.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
          }`}
        >
          {font.name}
        </button>
      ))}
    </div>
  </div>
);
