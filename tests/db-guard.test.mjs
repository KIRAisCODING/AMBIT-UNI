import assert from "node:assert/strict";
import test from "node:test";

import {
  assertTestDatabase,
  isTestDatabaseName,
  withTestDatabase,
} from "./helpers/test-database.mjs";

test("accepts only database names that end in _test", () => {
  assert.equal(isTestDatabaseName("ambit_test"), true);
  assert.equal(isTestDatabaseName("AMBIT_TEST"), true);
  // "ends with _test" is the contract, so a suffix after it is not accepted
  assert.equal(isTestDatabaseName("ambit_test_db"), false);
  assert.equal(isTestDatabaseName("ambit"), false);
  assert.equal(isTestDatabaseName("ambit_production"), false);
  assert.equal(isTestDatabaseName("ambit_test_production"), false);
  assert.equal(isTestDatabaseName(""), false);
  assert.equal(isTestDatabaseName(undefined), false);
});

test("refuses to run without TEST_DATABASE_URL", async () => {
  // "" (not undefined) so the default parameter cannot fall back to the env var,
  // mirroring a process that never set TEST_DATABASE_URL.
  await assert.rejects(() => assertTestDatabase(""), {
    name: "TestDatabaseGuardError",
    message: /TEST_DATABASE_URL is not set/,
  });
});

test("refuses a URL whose database name is not a test database", async () => {
  await assert.rejects(
    () => assertTestDatabase("postgresql://ambit:pw@127.0.0.1:5432/ambit"),
    {
      name: "TestDatabaseGuardError",
      message: /does not end in _test/,
    }
  );
});

test("verifies the live connection when TEST_DATABASE_URL is set", async (t) => {
  if (!process.env.TEST_DATABASE_URL) {
    t.skip("TEST_DATABASE_URL not set; live guard check skipped");
    return;
  }
  const name = await withTestDatabase(async (client) => {
    const { rows } = await client.query("select current_database() as name");
    return rows[0].name;
  });
  assert.match(name, /_test$/i);
});
