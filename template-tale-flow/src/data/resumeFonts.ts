export interface ResumeFont {
  id: string;
  name: string;
  /** Undefined keeps the font the template was designed with. */
  stack?: string;
}

// Web fonts listed here are loaded at the top of index.css.
export const resumeFonts: ResumeFont[] = [
  { id: "original", name: "Original" },
  { id: "inter", name: "Inter", stack: '"Inter", sans-serif' },
  { id: "lato", name: "Lato", stack: '"Lato", sans-serif' },
  { id: "source-sans", name: "Source Sans", stack: '"Source Sans 3", sans-serif' },
  { id: "plex-sans", name: "IBM Plex Sans", stack: '"IBM Plex Sans", sans-serif' },
  { id: "nunito", name: "Nunito", stack: '"Nunito", sans-serif' },
  { id: "arial", name: "Arial", stack: "Arial, Helvetica, sans-serif" },
  { id: "source-serif", name: "Source Serif", stack: '"Source Serif 4", serif' },
  { id: "lora", name: "Lora", stack: '"Lora", serif' },
  { id: "merriweather", name: "Merriweather", stack: '"Merriweather", serif' },
  { id: "garamond", name: "EB Garamond", stack: '"EB Garamond", serif' },
  { id: "georgia", name: "Georgia", stack: 'Georgia, "Times New Roman", serif' },
];

export const getFontStack = (id?: string) => resumeFonts.find((font) => font.id === id)?.stack;
