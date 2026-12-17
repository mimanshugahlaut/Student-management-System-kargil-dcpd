import { spawn } from "node:child_process";

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const processes = [
  spawn(npm, ["--prefix", "backend", "run", "dev"], {
    stdio: "inherit",
    shell: process.platform === "win32",
  }),
  spawn(npm, ["--prefix", "frontend", "run", "dev"], {
    stdio: "inherit",
    shell: process.platform === "win32",
  }),
];

function stop(exitCode = 0) {
  for (const child of processes) {
    if (!child.killed) child.kill();
  }
  process.exit(exitCode);
}

process.on("SIGINT", () => stop());
process.on("SIGTERM", () => stop());

for (const child of processes) {
  child.on("error", (error) => {
    console.error(`Unable to start a development server: ${error.message}`);
    stop(1);
  });
  child.on("exit", (code) => {
    if (code && code !== 0) stop(code);
  });
}
