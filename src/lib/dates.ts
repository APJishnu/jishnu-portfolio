/**
 * The one place durations come from. Dates are "YYYY-MM"; an `end` month counts as
 * worked through its last day, a missing `end` means "until today".
 * Durations are whole months, rounded down (Jan 2026 → 5 Dec 2026 is 11 months).
 */
const parse = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return { y: y!, m: m ?? 1 };
};

export const formatMonth = (ym: string | null) => {
  if (!ym) return "Present";
  const { y, m } = parse(ym);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
};

/** Whole months from the 1st of `start` to the end of `end` (or to today). */
export const monthsBetween = (start: string, end: string | null, now = new Date()) => {
  const a = parse(start);
  if (end) {
    const b = parse(end);
    return Math.max(0, (b.y - a.y) * 12 + (b.m - a.m) + 1);
  }
  // Until today: only months that have fully passed since the 1st of the start month.
  return Math.max(0, (now.getUTCFullYear() - a.y) * 12 + (now.getUTCMonth() + 1 - a.m));
};

/** Months from the start of `from` to the start of `to` (for positioning on a timeline). */
export const monthOffset = (from: string, to: string) => {
  const a = parse(from);
  const b = parse(to);
  return (b.y - a.y) * 12 + (b.m - a.m);
};

/** Fractional months from the 1st of `from` to today (the right edge of a timeline). */
export const monthsToNow = (from: string, now = new Date()) => {
  const a = parse(from);
  const daysInMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0)).getUTCDate();
  return (now.getUTCFullYear() - a.y) * 12 + (now.getUTCMonth() + 1 - a.m) + (now.getUTCDate() - 1) / daysInMonth;
};

export const totalMonths = (entries: readonly { start: string; end: string | null }[]) =>
  entries.reduce((sum, e) => sum + monthsBetween(e.start, e.end), 0);

export const formatDuration = (months: number) => {
  if (months < 1) return "under a month";
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", m ? `${m} mo${m > 1 ? "s" : ""}` : ""].filter(Boolean).join(" ");
};
