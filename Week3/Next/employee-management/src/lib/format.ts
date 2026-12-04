const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

/**
 * Formats an ISO date string (YYYY-MM-DD) deterministically across server and client
 * to avoid locale or timezone hydration mismatches.
 */
export function formatDisplayDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) {
    return isoDate;
  }

  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  if (
    Number.isNaN(year) ||
    Number.isNaN(monthIndex) ||
    Number.isNaN(day) ||
    monthIndex < 0 ||
    monthIndex > 11
  ) {
    return isoDate;
  }

  return `${String(day).padStart(2, "0")} ${MONTHS[monthIndex]} ${year}`;
}

/**
 * Returns the weekday name for an ISO date string (YYYY-MM-DD) in UTC.
 */
export function getWeekdayName(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) {
    return "";
  }

  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  if (Number.isNaN(year) || Number.isNaN(monthIndex) || Number.isNaN(day)) {
    return "";
  }

  const date = new Date(Date.UTC(year, monthIndex, day));
  return WEEKDAYS[date.getUTCDay()] ?? "";
}

/**
 * Formats an ISO timestamptz value into 12-hour IST clock string (e.g. "09:12 AM").
 */
export function formatClockTime(isoTimestamp: string | null): string {
  if (!isoTimestamp) {
    return "—";
  }

  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) {
    return "—";
  }

  // Convert UTC epoch to Asia/Kolkata (+05:30) deterministically
  const istMs = parsed.getTime() + 330 * 60 * 1000;
  const istDate = new Date(istMs);
  const hours24 = istDate.getUTCHours();
  const minutes = istDate.getUTCMinutes();
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  return `${String(hours12).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0"
  )} ${period}`;
}

/**
 * Formats integer worked minutes into "Xh YYm" (plus "(In Progress)" when not punched out).
 */
export function formatWorkedMinutes(
  minutes: number,
  inProgress = false
): string {
  const safeMinutes = Math.max(0, Math.floor(minutes));
  const hours = Math.floor(safeMinutes / 60);
  const remMinutes = safeMinutes % 60;
  const base = `${hours}h ${String(remMinutes).padStart(2, "0")}m`;
  return inProgress ? `${base} (In Progress)` : base;
}
