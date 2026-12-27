const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Formats "2021-03" as "Mar 2021" and "2021" as "2021". */
export const formatDate = (date: string) => {
  const [year, month] = date.split("-");
  const name = MONTHS[Number(month) - 1];
  return name ? `${name} ${year}` : year;
};

/** A start with no end means the job or course is still going. No start means no dates were given yet. */
export const formatDateRange = (start: string, end: string, separator = "–") => {
  if (!start) return end ? formatDate(end) : "";
  return `${formatDate(start)} ${separator} ${end ? formatDate(end) : "Present"}`;
};
