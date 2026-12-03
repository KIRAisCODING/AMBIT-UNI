import { spawn } from "node:child_process";
import { createServer } from "node:net";

const command = process.argv[2];
const workspaces = ["@ambit/api", "@ambit/web"];
const env = { ...process.env };
const ports = new Map();

function probePort(port, host) {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", (error) => {
      if (error.code === "EADDRINUSE") resolve(null);
      else reject(error);
    });
    server.listen({ port, host }, () => {
      const availablePort = server.address().port;
      server.close((error) => {
        if (error) reject(error);
        else resolve(availablePort);
      });
    });
  });
}

if (command === "dev") {
  let webPort = 3000;
  while (!(await probePort(webPort))) {
    if (webPort === 65535) throw new Error("No free web port at or above 3000.");
    webPort++;
  }

  let apiPort;
  do {
    apiPort = await probePort(0, "127.0.0.1");
  } while (apiPort === webPort);
  ports.set("@ambit/web", webPort);
  ports.set("@ambit/api", apiPort);
  env.API_ORIGIN = `http://127.0.0.1:${apiPort}`;
  env.AMBIT_DEV_WEB_PORT = String(webPort);
  console.log(`AMBIT web app: http://localhost:${webPort}`);
}

const children = workspaces.map((workspace) =>
  spawn(process.execPath, [
    process.env.npm_execpath, "run", command, "--workspace", workspace,
    ...(ports.has(workspace) ? ["--", "--port", String(ports.get(workspace))] : []),
  ], {
    detached: process.platform !== "win32",
    env,
    stdio: "inherit",
  }),
);

let stopping = false;

function stop(exitCode) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;

  for (const child of children) {
    if (!child.pid || child.exitCode !== null || child.signalCode !== null) continue;
    if (process.platform === "win32") {
      child.kill();
    } else {
      process.kill(-child.pid, "SIGTERM");
    }
  }
}

for (const child of children) {
  child.on("error", (error) => {
    console.error(error);
    stop(1);
  });
  child.on("exit", (code) => stop(code ?? 1));
}

process.on("SIGINT", () => stop(130));
process.on("SIGTERM", () => stop(143));
