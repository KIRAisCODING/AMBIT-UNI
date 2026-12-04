import { randomBytes } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { once } from 'node:events';
import { verifyBrowser } from './verify-browser.mjs';

const suites = {
  capture: ['scratch/test_workflow_hierarchy_regression.js'],
  hierarchy: ['scratch/test_workflow_hierarchy_regression.js', 'scratch/test_milestone_2_2_http.js', 'scratch/test_milestone_2_5_http.js'],
  habits: ['scratch/test_milestone_2_4_http.js'],
  security: ['scratch/test_milestone_2_1_http.js', 'scratch/test_milestone_2_6_http.js', 'scratch/test_brain_local.js'],
  analytics: ['scratch/test_milestone_2_6_http.js'],
  brain: ['scratch/test_brain_local.js'],
};

const suite = process.argv[2];
if (suite !== 'browser' && !Object.hasOwn(suites, suite)) {
  throw new Error('Choose a supported local verification suite: ' + [...Object.keys(suites), 'browser'].join(', '));
}

const temp = await mkdtemp(join(tmpdir(), 'ambit-local-check-'));
let postgres;
try {
  if (suite === 'browser') {
    await runBrowser(temp);
  } else {
    await runDatabaseSuite();
  }
} finally {
  await postgres?.stop();
  await rm(temp, { recursive: true, force: true });
}

async function runDatabaseSuite() {
  execFileSync('npm', [
    'install', '--prefix', temp, '--no-save', '--no-audit', '--no-fund',
    'embedded-postgres@17.12.0-beta.19',
  ], { stdio: 'inherit' });
  const modulePath = join(temp, 'node_modules/embedded-postgres/dist/index.js');
  const { default: EmbeddedPostgres } = await import(pathToFileURL(modulePath).href);
  const port = await freePort();

  const password = randomBytes(24).toString('hex');
  const database = 'ambit_test_db';
  postgres = new EmbeddedPostgres({
    databaseDir: join(temp, 'pg'),
    user: 'ambit_test',
    password,
    port,
    autoRehydrateSymlinks: true,
    postgresFlags: ['-h', '127.0.0.1', '-k', temp],
    onLog: () => {},
  });
  await postgres.initialise();
  await postgres.start();
  await postgres.createDatabase(database);

  const url = new URL('postgresql://127.0.0.1');
  url.port = String(port);
  url.username = 'ambit_test';
  url.password = password;
  url.pathname = database;
  const env = { ...process.env, DATABASE_URL: url.href, DIRECT_URL: url.href, OPENCODE_API_KEY: '' };
  const run = (command, args) => execFileSync(command, args, { env, stdio: 'inherit' });
  run('npm', ['run', 'db:migrate']);
  run('npm', ['exec', '--workspace', '@ambit/api', '--', 'prisma', 'generate']);
  for (const test of suites[suite]) {
    run(process.execPath, [test]);
  }
}

async function freePort() {
  const portFinder = createServer();
  await new Promise((resolve, reject) => {
    portFinder.once('error', reject);
    portFinder.listen(0, '127.0.0.1', resolve);
  });
  const { port } = portFinder.address();
  await new Promise((resolve, reject) => {
    portFinder.close((error) => error ? reject(error) : resolve());
  });
  return port;
}

async function runBrowser(tempDirectory) {
  execFileSync('npm', [
    'install', '--prefix', tempDirectory, '--no-save', '--no-audit', '--no-fund',
    'playwright@1.65.2',
  ], { stdio: 'inherit' });
  const playwrightPath = join(tempDirectory, 'node_modules/playwright');
  execFileSync(process.execPath, [join(playwrightPath, 'cli.js'), 'install', 'chromium'], { stdio: 'inherit' });
  const { chromium } = await import(pathToFileURL(join(playwrightPath, 'index.mjs')).href);
  const port = await freePort();
  const origin = 'http://127.0.0.1:' + port;
  const next = spawn(process.execPath, [
    '../../node_modules/next/dist/bin/next', 'dev', '--webpack',
    '--hostname', '127.0.0.1', '--port', String(port),
  ], { cwd: 'apps/web', stdio: 'inherit' });
  const exit = once(next, 'exit');
  try {
    let ready = false;
    for (let attempt = 0; attempt < 50 && next.exitCode === null; attempt++) {
      try {
        const result = await fetch(origin, { signal: AbortSignal.timeout(2000) });
        if (result.ok) {
          await result.body?.cancel();
          ready = true;
          break;
        }
      } catch {
        // The development server may be compiling its first request.
      }
      await delay(300);
    }
    if (!ready) throw new Error('The local web server did not become ready.');
    await verifyBrowser(chromium, origin);
  } finally {
    if (next.exitCode === null) next.kill();
    await exit;
  }
}
