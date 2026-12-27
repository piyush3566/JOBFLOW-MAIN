/** Splits "React, Python; SQL" into separate skills, leaving out blanks and ones already added. */
export function parseSkills(input: string, existing: string[]): string[] {
  const seen = new Set(existing.map((name) => name.toLowerCase()));
  return input
    .split(/[,;\n•]+/)
    .map((name) => name.trim())
    .filter((name) => {
      const key = name.toLowerCase();
      if (!name || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}
