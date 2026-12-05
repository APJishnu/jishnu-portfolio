/** "YYYY-MM" helpers shared by the hero snapshot, experience and JSON. */
const parse = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return { y: y!, m: m ?? 1 };
};

export const formatMonth = (ym: string | null) => {
  if (!ym) return "Present";
  const { y, m } = parse(ym);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
};

/**
 * Whole months between two "YYYY-MM" values, rounded down.
 * A finished role counts both its first and last month; an ongoing one counts
 * only the months completed so far (Jan 2026 → Dec 2026 = 11).
 */
export const monthsBetween = (start: string, end: string | null, now = new Date()) => {
  const a = parse(start);
  if (end) {
    const b = parse(end);
    return Math.max(1, (b.y - a.y) * 12 + (b.m - a.m) + 1);
  }
  return Math.max(1, (now.getUTCFullYear() - a.y) * 12 + (now.getUTCMonth() + 1 - a.m));
};

export const formatDuration = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", m ? `${m} mo${m > 1 ? "s" : ""}` : ""].filter(Boolean).join(" ");
};
