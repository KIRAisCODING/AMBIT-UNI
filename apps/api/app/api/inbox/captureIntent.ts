import { Capture, CaptureIntent } from "@prisma/client";

/**
 * The only supported triage intents. `PromotedType.PROJECT` deliberately is not
 * a capture intent; Project promotion is out of scope.
 */
const INTENT_BY_TOKEN: Record<string, CaptureIntent> = {
  TASK: CaptureIntent.TASK,
  NOTE: CaptureIntent.NOTE,
  HABIT: CaptureIntent.HABIT,
};

export type NormalizedCaptureIntent =
  | { ok: true; value: CaptureIntent | null }
  | { ok: false; error: string };

/**
 * Normalize a client-supplied capture type.
 *
 * - Missing / empty values are allowed and mean "no declared intent" (legacy raw
 *   intake). The caller persists NULL and triage falls back to TASK.
 * - Case-insensitive payloads are normalized, so legacy title-case ("Note") and
 *   current uppercase ("NOTE") both map to the enum.
 * - Any other explicit value is rejected instead of silently coerced.
 */
export function normalizeCaptureIntent(raw: unknown): NormalizedCaptureIntent {
  if (raw === undefined || raw === null) {
    return { ok: true, value: null };
  }

  if (typeof raw !== "string") {
    return {
      ok: false,
      error:
        "Invalid capture type. Only 'TASK', 'NOTE', and 'HABIT' are permitted.",
    };
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: true, value: null };
  }

  const intent = INTENT_BY_TOKEN[trimmed.toUpperCase()];
  if (!intent) {
    return {
      ok: false,
      error: `Unsupported capture type '${trimmed}'. Only 'TASK', 'NOTE', and 'HABIT' are permitted.`,
    };
  }

  return { ok: true, value: intent };
}

/**
 * Single serialization shape for a capture across list, detail, create, edit,
 * trash and restore routes.
 *
 * `type` is the persisted intended type, falling back to TASK for legacy rows
 * that predate intent persistence. `intendedType` exposes the raw nullable
 * column so clients can distinguish "declared TASK" from "no intent".
 */
export function serializeCapture(capture: Capture) {
  return {
    id: capture.id,
    content: capture.content,
    rawContent: capture.content,
    status: capture.status,
    type: capture.intendedType ?? CaptureIntent.TASK,
    intendedType: capture.intendedType,
    promotedType: capture.promotedType,
    promotedId: capture.promotedId,
    trashedAt: capture.trashedAt,
    createdAt: capture.createdAt.toISOString(),
    updatedAt: capture.updatedAt.toISOString(),
    // Legacy compatibility
    assignment: "later",
    tags: [],
  };
}
