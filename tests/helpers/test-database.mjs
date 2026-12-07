/**
 * Test-database guard.
 *
 * Every test that touches PostgreSQL must call `assertTestDatabase()` before
 * its first query. The guard refuses to run unless:
 *
 *   1. TEST_DATABASE_URL is set (it never falls back to DATABASE_URL, so a
 *      stray `apps/api/.env` cannot point a test at production), and
 *   2. the connected database name ends with `_test`.
 *
 * The check runs twice on purpose: once on the URL text (cheap, catches the
 * obvious mistake before connecting) and once against `current_database()`
 * from the live connection (catches a redirect/pooler or a URL that lies).
 */
import pg from "pg";

const TEST_SUFFIX = /_test$/i;

export class TestDatabaseGuardError extends Error {
  constructor(message) {
    super(message);
    this.name = "TestDatabaseGuardError";
  }
}

/** True when a database name is safe for tests. Exported for unit testing. */
export function isTestDatabaseName(name) {
  return typeof name === "string" && TEST_SUFFIX.test(name.trim());
}

function databaseNameFromUrl(url) {
  try {
    return decodeURIComponent(new URL(url).pathname.replace(/^\//, ""));
  } catch {
    return null;
  }
}

/**
 * Assert that TEST_DATABASE_URL points at a *_test database, verified against
 * the live connection. Throws TestDatabaseGuardError otherwise.
 */
export async function assertTestDatabase(url = process.env.TEST_DATABASE_URL) {
  if (!url) {
    throw new TestDatabaseGuardError(
      "TEST_DATABASE_URL is not set. Tests never fall back to DATABASE_URL: " +
        "create a dedicated database whose name ends in _test and point " +
        "TEST_DATABASE_URL at it."
    );
  }

  const fromUrl = databaseNameFromUrl(url);
  if (!isTestDatabaseName(fromUrl)) {
    throw new TestDatabaseGuardError(
      `Refusing to run: TEST_DATABASE_URL targets database ${JSON.stringify(
        fromUrl
      )}, which does not end in _test.`
    );
  }

  const client = new pg.Client({ connectionString: url });
  await client.connect();
  try {
    const { rows } = await client.query("select current_database() as name");
    const name = rows[0]?.name;
    if (!isTestDatabaseName(name)) {
      throw new TestDatabaseGuardError(
        `Refusing to run: the connection reports database ${JSON.stringify(
          name
        )}, which does not end in _test.`
      );
    }
    return name;
  } finally {
    await client.end();
  }
}

/**
 * Run a test body against a guard-verified connection. The client is closed
 * even if the body throws.
 */
export async function withTestDatabase(fn) {
  const url = process.env.TEST_DATABASE_URL;
  await assertTestDatabase(url);
  const client = new pg.Client({ connectionString: url });
  await client.connect();
  try {
    return await fn(client);
  } finally {
    await client.end();
  }
}
