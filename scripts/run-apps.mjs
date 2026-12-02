import { spawn } from "node:child_process";

const command = process.argv[2];
const children = ["@ambit/api", "@ambit/web"].map((workspace) =>
  spawn(process.execPath, [process.env.npm_execpath, "run", command, "--workspace", workspace], {
    detached: process.platform !== "win32",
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
