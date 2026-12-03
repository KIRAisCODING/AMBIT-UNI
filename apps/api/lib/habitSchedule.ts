/**
 * AMBIT Habit Schedule Helpers
 *
 * Encodes optional selected-weekday schedules as structured metadata inside the
 * existing optional Habit.description text field. No Prisma/schema changes are
 * required. 1 = Monday ... 7 = Sunday (ISO 8601).
 *
 * A versioned marker keeps prose and ordinary JSON descriptions separate from
 * schedule metadata. The payload preserves the original description verbatim.
 */

const SCHEDULE_PREFIX = "AMBIT_HABIT_SCHEDULE_V1\n";
const WEEKDAY_MIN = 1;
const WEEKDAY_MAX = 7;

export interface ParsedHabitDescription {
  /** User-authored description with the schedule metadata removed. */
  description: string | null;
  /** Selected ISO weekdays (1=Mon..7=Sun) or null for an ordinary habit. */
  weekdays: number[] | null;
}

export interface WeekdayInputResult {
  /** Whether the caller explicitly supplied a weekdays field. */
  provided: boolean;
  /** Normalised weekday set, or null for "no selected weekdays". */
  weekdays: number[] | null;
  /** Present when the supplied value is malformed. */
  error?: string;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

export function isValidWeekday(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= WEEKDAY_MIN &&
    value <= WEEKDAY_MAX
  );
}

/**
 * Single backend validation entry point for request-supplied weekdays.
 *
 * - undefined          -> not provided (preserve existing schedule)
 * - null / []          -> explicitly cleared (ordinary WEEKLY semantics)
 * - valid integer set  -> distinct, sorted weekdays
 * - anything else      -> error (caller must reject without writing)
 */
export function parseWeekdaysInput(value: unknown): WeekdayInputResult {
  if (value === undefined) {
    return { provided: false, weekdays: null };
  }
  if (value === null) {
    return { provided: true, weekdays: null };
  }
  if (!Array.isArray(value)) {
    return {
      provided: true,
      weekdays: null,
      error: "weekdays must be an array of integers between 1 (Monday) and 7 (Sunday).",
    };
  }

  const set = new Set<number>();
  for (const entry of value) {
    if (!isValidWeekday(entry)) {
      return {
        provided: true,
        weekdays: null,
        error: "weekdays must contain only integers between 1 (Monday) and 7 (Sunday).",
      };
    }
    set.add(entry);
  }

  if (set.size === 0) {
    return { provided: true, weekdays: null };
  }

  return {
    provided: true,
    weekdays: Array.from(set).sort((a, b) => a - b),
  };
}

/** Separates versioned schedule metadata from user-authored text. */
export function parseHabitDescription(
  description: string | null | undefined
): ParsedHabitDescription {
  const plain = { description: description || null, weekdays: null };
  if (!description?.startsWith(SCHEDULE_PREFIX)) return plain;
  try {
    const data: unknown = JSON.parse(description.slice(SCHEDULE_PREFIX.length));
    if (!isPlainObject(data) || !Array.isArray(data.days) ||
        (data.text !== null && typeof data.text !== "string")) return plain;
    const schedule = parseWeekdaysInput(data.days);
    if (schedule.error) return plain;
    return { description: data.text, weekdays: schedule.weekdays };
  } catch {
    return plain;
  }
}

/** Stores ordinary text verbatim unless the schedule or marker needs an envelope. */
export function serializeHabitDescription(
  description: string | null | undefined,
  weekdays: number[] | null | undefined
): string | null {
  const text = description || null;
  if (!weekdays?.length && !text?.startsWith(SCHEDULE_PREFIX)) return text;
  return SCHEDULE_PREFIX + JSON.stringify({ days: weekdays ?? [], text });
}

/**
 * Returns the ISO weekday (1=Monday..7=Sunday) for a YYYY-MM-DD date string.
 */
export function getIsoWeekday(dateStr: string): number {
  const [year, month, day] = dateStr.split("-").map((v) => parseInt(v, 10));
  const utcDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return utcDay === 0 ? 7 : utcDay;
}

/**
 * Whether a habit with the given selected weekdays is scheduled on a date.
 * An absent/empty set means no selected-weekday restriction.
 */
export function isHabitScheduledOnDate(
  weekdays: number[] | null | undefined,
  dateStr: string
): boolean {
  if (!Array.isArray(weekdays) || weekdays.length === 0) return true;
  return weekdays.includes(getIsoWeekday(dateStr));
}
