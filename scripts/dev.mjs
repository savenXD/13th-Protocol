// `pnpm dev` with zero setup: no MongoDB to install, no .env to write.
// 1. Writes apps/web/.env.local with local defaults if it doesn't exist.
// 2. Starts the embedded local database (scripts/dev-db.mjs, data kept in .data/mongo) unless one is already running.
// 3. Runs `turbo dev`. Ctrl+C stops everything.
// Set MONGODB_URI yourself (in apps/web/.env.local) to use another database; then nothing is started here.
import { spawn } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createConnection } from "node:net";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const envFile = resolve(root, "apps/web/.env.local");

if (!existsSync(envFile)) {
  writeFileSync(
    envFile,
    [
      "# Local development only (git-ignored). Written by scripts/dev.mjs.",
      "MONGODB_URI=mongodb://127.0.0.1:27017",
      "MONGODB_DB=streetwolf",
      "NEXT_PUBLIC_SITE_URL=http://localhost:3000",
      "",
    ].join("\n"),
  );
  console.log("[dev] wrote apps/web/.env.local with local defaults");
}

const uri = /^MONGODB_URI=(.+)$/m.exec(readFileSync(envFile, "utf8"))?.[1]?.trim() ?? "";
const local = /^mongodb:\/\/(127\.0\.0\.1|localhost):27017\/?$/.test(uri);

const portOpen = (port) =>
  new Promise((done) => {
    const s = createConnection({ port, host: "127.0.0.1" });
    s.once("connect", () => (s.end(), done(true)));
    s.once("error", () => done(false));
  });

const children = [];
const run = (cmd, args, env = {}) => {
  const child = spawn(cmd, args, { cwd: root, stdio: "inherit", env: { ...process.env, ...env } });
  children.push(child);
  return child;
};
const stopAll = () => {
  for (const c of children) c.kill("SIGINT");
};
process.on("SIGINT", stopAll);
process.on("SIGTERM", stopAll);

if (local && !(await portOpen(27017))) {
  console.log("[dev] starting the local database (first run downloads it once, ~100MB)…");
  const db = run(process.execPath, ["scripts/dev-db.mjs"], { PERSIST: "1" });
  for (let i = 0; i < 240 && !(await portOpen(27017)); i++) {
    if (db.exitCode !== null) {
      console.error("[dev] the local database failed to start");
      process.exit(1);
    }
    await new Promise((r) => setTimeout(r, 500));
  }
}

const web = run("pnpm", ["exec", "turbo", "dev"]);
web.on("exit", (code) => {
  stopAll();
  process.exit(code ?? 0);
});
