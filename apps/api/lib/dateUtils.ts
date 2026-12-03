/**
 * AMBIT Date and Timezone Utilities
 * Architecture Decisions 07 & 10
 *
 * Enforces strict separation between date-only values (YYYY-MM-DD strings for planned execution)
 * and timestamps (ISO DateTime strings for hard deadlines and completions).
 */

const ISO_DATE_ONLY_REGEX = /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

/**
 * Checks whether a given year is a leap year in the Gregorian calendar.
 */
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Returns the maximum number of days in a given month and year.
 */
export function getDaysInMonth(year: number, month: number): number {
  switch (month) {
    case 2:
      return isLeapYear(year) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}

/**
 * Validates whether a value is a strictly valid YYYY-MM-DD date-only string.
 * Rejects invalid calendar days (e.g., Feb 30, Nov 31, Feb 29 on non-leap years).
 */
export function isValidDateOnly(val: unknown): val is string {
  if (typeof val !== "string") return false;
  const match = ISO_DATE_ONLY_REGEX.exec(val);
  if (!match) return false;

  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);

  if (month < 1 || month > 12) return false;
  const maxDays = getDaysInMonth(year, month);
  return day >= 1 && day <= maxDays;
}

/**
 * Validates and normalizes an ISO date-only string.
 * Throws an error if the string is not a valid YYYY-MM-DD date.
 */
export function parseISODateOnly(dateStr: string): string {
  if (!isValidDateOnly(dateStr)) {
    throw new Error(`Invalid date-only string: "${dateStr}". Expected format YYYY-MM-DD representing a valid calendar date.`);
  }
  return dateStr;
}

/**
 * Returns a date formatted as YYYY-MM-DD in the specified user timezone.
 * Falls back to "UTC" if timezone is missing or invalid.
 */
export function getUserLocalToday(timeZone: string = "UTC", date = new Date()): string {
  return formatCalendarDate(getCalendarFormatter(timeZone), date);
}

export function normalizeTimeZone(timeZone: string): string {
  return getCalendarFormatter(timeZone).resolvedOptions().timeZone;
}

function getCalendarFormatter(timeZone: string): Intl.DateTimeFormat {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  };
  try {
    return new Intl.DateTimeFormat("en-CA", { ...options, timeZone });
  } catch {
    return new Intl.DateTimeFormat("en-CA", { ...options, timeZone: "UTC" });
  }
}

function formatCalendarDate(formatter: Intl.DateTimeFormat, date: Date): string {
  const parts = formatter.formatToParts(date);
  const year = parts.find((part) => part.type === "year")!.value;
  const month = parts.find((part) => part.type === "month")!.value;
  const day = parts.find((part) => part.type === "day")!.value;
  return `${year.padStart(4, "0")}-${month}-${day}`;
}

/**
 * Adds or subtracts days from a YYYY-MM-DD string without UTC timezone drift.
 */
export function addDaysToDateOnly(dateStr: string, days: number): string {
  const date = new Date(`${parseISODateOnly(dateStr)}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().split("T")[0];
}

/**
 * Lexicographical comparison for YYYY-MM-DD strings.
 * Returns -1 if a < b, 1 if a > b, 0 if equal.
 */
export function compareDateOnly(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

/**
 * Parses a deadline timestamp (ISO DateTime string or Date).
 * Returns a valid Date object or null if input is null/undefined.
 * Throws an error if input is an invalid timestamp string.
 */
export function parseISODateTime(val: unknown): Date | null {
  if (val === null || val === undefined || val === "") {
    return null;
  }
  if (val instanceof Date) {
    if (isNaN(val.getTime())) throw new Error("Invalid Date object provided.");
    return val;
  }
  if (typeof val === "string") {
    const d = new Date(val);
    if (isNaN(d.getTime())) {
      throw new Error(`Invalid DateTime string: "${val}". Expected ISO 8601 timestamp.`);
    }
    return d;
  }
  throw new Error("Invalid DateTime input type.");
}

/**
 * Given a user timezone and YYYY-MM-DD string, computes the start of the day (00:00:00.000) as a UTC Date.
 */
export function toUtcStartOfDay(dateStr: string, timeZone: string = "UTC"): Date {
  const midnight = Date.parse(`${parseISODateOnly(dateStr)}T00:00:00.000Z`);
  const formatter = getCalendarFormatter(timeZone);
  if (formatter.resolvedOptions().timeZone === "UTC") return new Date(midnight);

  // Find the first instant of the local date, including days that begin after
  // midnight due to an offset change. A skipped date shares the next boundary.
  const dayMs = 86_400_000;
  let lower = midnight - dayMs;
  let upper = midnight + dayMs;
  while (lower < upper) {
    const middle = Math.floor((lower + upper) / 2);
    if (formatCalendarDate(formatter, new Date(middle)) < dateStr) {
      lower = middle + 1;
    } else {
      upper = middle;
    }
  }
  return new Date(lower);
}

/**
 * Given a user timezone and YYYY-MM-DD string, computes the last instant of the local day.
 */
export function toUtcEndOfDay(dateStr: string, timeZone: string = "UTC"): Date {
  if (dateStr === "9999-12-31") {
    return new Date(toUtcStartOfDay(dateStr, timeZone).getTime() + 86_399_999);
  }
  const nextDay = addDaysToDateOnly(dateStr, 1);
  return new Date(toUtcStartOfDay(nextDay, timeZone).getTime() - 1);
}
