const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * "2021-07-01" or "2021-07" -> "Jul 2021".
 * Works on the text itself, so the visitor's time zone can never shift the month.
 */
export function formatMonthYear(date?: string | null): string {
  const match = /^(\d{4})(?:-(\d{2}))?/.exec(date ?? "");
  if (!match) return date ?? "";
  const month = match[2] ? MONTHS[Number(match[2]) - 1] : undefined;
  return month ? `${month} ${match[1]}` : match[1];
}

/** "Sep 2025 – May 2026", or "Nov 2026 – Present" when current or without an end date. */
export function formatDateRange(
  startDate?: string | null,
  endDate?: string | null,
  isCurrent?: boolean | null
): string {
  const end = isCurrent || !endDate ? "Present" : formatMonthYear(endDate);
  return startDate ? `${formatMonthYear(startDate)} – ${end}` : end;
}
