-- Migration: 3_add_capture_intended_type
-- Additive: persist the optional, user-declared capture intent separately from
-- promotedType. Existing rows keep intendedType NULL (legacy intake) and triage
-- defaults to TASK at the API boundary.

BEGIN;

CREATE TYPE "CaptureIntent" AS ENUM ('TASK', 'NOTE', 'HABIT');

ALTER TABLE "captures" ADD COLUMN "intendedType" "CaptureIntent";

COMMIT;
