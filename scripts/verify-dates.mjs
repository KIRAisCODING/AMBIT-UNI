import assert from 'node:assert/strict';
import { createJiti } from 'jiti';

const { addDaysToDateOnly, toUtcStartOfDay, toUtcEndOfDay } =
  createJiti(import.meta.url)('../apps/api/lib/dateUtils.ts');

assert.equal(addDaysToDateOnly('0099-12-31', 1), '0100-01-01');
assert.equal(toUtcStartOfDay('2026-01-01', 'Asia/Kolkata').toISOString(),
  '2025-12-31T18:30:00.000Z');
assert.equal(toUtcStartOfDay('2026-01-01', 'America/Los_Angeles').toISOString(),
  '2026-01-01T08:00:00.000Z');
assert.equal(toUtcStartOfDay('2026-03-08', 'America/New_York').toISOString(),
  '2026-03-08T05:00:00.000Z');
assert.equal(toUtcEndOfDay('2026-03-08', 'America/New_York').toISOString(),
  '2026-03-09T03:59:59.999Z');
assert.equal(toUtcEndOfDay('2026-11-01', 'America/New_York').toISOString(),
  '2026-11-02T04:59:59.999Z');
assert.equal(toUtcStartOfDay('2026-01-01', 'Invalid/Zone').toISOString(),
  '2026-01-01T00:00:00.000Z');
assert.equal(toUtcStartOfDay('2011-12-30', 'Pacific/Apia').getTime(),
  toUtcEndOfDay('2011-12-30', 'Pacific/Apia').getTime() + 1);
console.log('Date arithmetic, timezone boundaries, and daylight-saving regressions passed.');
