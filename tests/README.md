# Tests

`npm test` runs everything here with Node's built-in test runner (`node --test`).

## Database tests must use the guard

Any test that reads or writes PostgreSQL must start with the guard from
`tests/helpers/test-database.mjs`:

```js
import { withTestDatabase } from "./helpers/test-database.mjs";

await withTestDatabase(async (client) => {
  // ...queries here
});
```

The guard refuses to run unless **both** are true:

1. `TEST_DATABASE_URL` is set — it never falls back to `DATABASE_URL`, so a
   local `apps/api/.env` cannot silently point a test at production.
2. The database name (in the URL *and* reported by `current_database()`) ends
   in `_test`.

```bash
export TEST_DATABASE_URL="postgresql://USER:PASSWORD@DATABASE_HOST/ambit_test"
npm test
```

## Why

The repository used to carry ~50 one-off scripts under `scratch/` that retargeted
a `neondb` database name with a string replace. When the deployment moved to a
local `ambit` database that replace became a no-op, so those scripts silently
wrote to the live database. `scratch/` is now untracked; anything that must run
against a database belongs here, behind the guard.
