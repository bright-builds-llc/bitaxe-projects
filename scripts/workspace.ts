import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const gate = resolve(root, "../bitaxe-turnstile-system");
const firmware = resolve(root, "../bitaxe-esp-miner-c");

function maybeOutput(command: string, args: string[], cwd: string) {
  // Tool diagnostics may contain remote URLs, local paths or daemon credentials.
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    timeout: 8000,
    killSignal: "SIGKILL",
    stdio: ["ignore", "pipe", "ignore"],
    env: {
      ...process.env,
      GIT_OPTIONAL_LOCKS: "0",
      GIT_TERMINAL_PROMPT: "0",
      GIT_NO_LAZY_FETCH: "1",
    },
  });
  return result.status === 0 ? result.stdout.trimEnd() : undefined;
}

function inspectCheckout(name: string, dir: string): boolean {
  function fail(message: string) {
    console.log(`FAIL  ${name}  ${message}`);
    return false;
  }
  if (!existsSync(dir)) return fail("missing checkout");
  const git = (...args: string[]) =>
    maybeOutput("git", ["-c", "core.fsmonitor=false", ...args], dir);
  // An empty sibling directory can otherwise be mistaken for its parent's checkout.
  if (git("rev-parse", "--show-prefix") !== "") return fail("not a Git root or unreadable");

  const maybeState = git("status", "--porcelain=v2", "--branch", "--untracked-files=normal");
  if (!maybeState) return fail("cannot read Git status");
  const lines = maybeState.split("\n");
  function maybeField(key: string) {
    const prefix = `# branch.${key} `;
    return lines.find((line) => line.startsWith(prefix))?.slice(prefix.length);
  }
  const maybeHead = maybeField("oid");
  if (!maybeHead || maybeHead === "(initial)") return fail("no commits");
  const branch = maybeField("head") ?? "unknown";
  const dirty = lines.some((line) => !line.startsWith("# "));
  const maybeTracking = maybeField("upstream");
  const sync = maybeTracking
    ? `${maybeTracking} ${maybeField("ab") ?? "(unavailable)"}`
    : "no upstream";
  const fields = [name, branch, maybeHead.slice(0, 12), dirty ? "dirty" : "clean", sync];

  const maybeDefault = git("symbolic-ref", "--quiet", "--short", "refs/remotes/origin/HEAD");
  if (!maybeDefault) {
    fields.push("default unknown");
  } else if (maybeDefault !== maybeTracking) {
    const maybeCounts = git(
      "rev-list",
      "--left-right",
      "--count",
      `HEAD...refs/remotes/${maybeDefault}`,
    );
    const delta = maybeCounts?.replace(/^(\d+)\s+(\d+)$/, "+$1 -$2") ?? "(unavailable)";
    fields.push(`default ${maybeDefault} ${delta}`);
  } else {
    fields.push("tracking default");
  }
  console.log(fields.join("  "));
  return true;
}

function prerequisites(): boolean {
  let ready = true;
  function check(label: string, passed: boolean, help: string, optional = false) {
    const status = passed ? " OK " : optional ? "WARN" : "FAIL";
    console.log(`${status}  ${label}${passed ? "" : " — " + help}`);
    if (!passed && !optional) ready = false;
  }
  function tools(label: string, names: string[]) {
    const missing = names.filter((name) => !Bun.which(name));
    check(label, !missing.length, "missing from PATH: " + missing.join(", "));
  }

  console.log("\nGate verification");
  tools("Build tools", ["bun", "node", "npm", "tsc", "cargo", "rustc", "cargo-clippy", "rustfmt"]);
  check(
    "Browser runner",
    existsSync(join(gate, "node_modules/.bin/playwright-cli")),
    "run bun install --frozen-lockfile in bitaxe-turnstile-system",
  );
  check(
    "Chrome",
    !!Bun.which("google-chrome") ||
      existsSync("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"),
    "check Chrome installation for browser tests",
  );
  check(
    "Docker daemon",
    maybeOutput("docker", ["info", "--format", "{{.ServerVersion}}"], root) !== undefined,
    "check Docker CLI and daemon access for PostgreSQL tests",
  );

  console.log("\nFirmware host tests");
  tools("Build tools", ["cc", "python3", "pkg-config"]);
  check(
    "libsodium",
    maybeOutput("pkg-config", ["--exists", "libsodium"], root) !== undefined,
    "check libsodium development files and pkg-config",
  );
  check(
    "yyjson submodule",
    existsSync(join(firmware, "components/yyjson/yyjson/src/yyjson.c")),
    "initialize the firmware submodules",
  );

  console.log("\nAdditional capabilities");
  check(
    "Firmware image build",
    !!Bun.which("idf.py"),
    "activate the ESP-IDF for your firmware revision",
    true,
  );
  check(
    "Hydra rehearsal host",
    process.platform === "darwin" && process.arch === "arm64",
    "the current regtest rehearsal requires macOS arm64",
    true,
  );
  return ready;
}

const command = process.argv[2];
if (command !== "doctor" && command !== "status") {
  console.error("Usage: just status | just doctor");
  process.exit(2);
}
if (!Bun.which("git")) {
  console.error("FAIL  Git is missing from PATH");
  process.exit(1);
}
console.log("Local Git status  (+ahead -behind, cached refs only)");
const checks = [
  inspectCheckout("bitaxe-projects", root),
  inspectCheckout("bitaxe-turnstile-system", gate),
  inspectCheckout("bitaxe-esp-miner-c", firmware),
];
if (command === "doctor") checks.push(prerequisites());
if (checks.includes(false)) process.exitCode = 1;
