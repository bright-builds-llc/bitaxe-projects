import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { fixtureProfiles } from "./workspace-fixtures";

const root = resolve(import.meta.dir, "..");
const gate = resolve(root, "../bitaxe-turnstile-system");
const firmware = resolve(root, "../bitaxe-esp-miner-c");

const management = resolve(root, "../bitaxe-worker-management");
const infrastructure = resolve(root, "../bitaxe-infrastructure");

function fork(name: string) {
  const primary = resolve(root, "..", name);
  const port = resolve(root, "..", `${name}-p1-port`);
  if (existsSync(port)) return { name: `${name}-p1-port`, dir: port, primary };
  return { name, dir: primary, primary };
}

const library = fork("p2poolv2");
const pool = fork("hydrapool");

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

function maybeGit(dir: string, ...args: string[]) {
  return maybeOutput("git", ["-c", "core.fsmonitor=false", ...args], dir);
}

function maybeRevision(dir: string) {
  if (maybeGit(dir, "rev-parse", "--show-prefix") !== "") return undefined;
  return maybeGit(dir, "rev-parse", "--verify", "HEAD^{commit}");
}

function inspectFork(project: ReturnType<typeof fork>) {
  if (!inspectCheckout(project.name, project.dir)) return false;
  if (project.dir === project.primary) {
    console.log(`WARN  ${project.name}  using primary checkout because the P1 worktree is absent`);
    return true;
  }
  if (!existsSync(project.primary)) return true;
  const maybeOther = maybeRevision(project.primary);
  if (!maybeOther) {
    console.log(`WARN  ${project.name}  primary checkout has no readable commit`);
  } else if (maybeOther !== maybeRevision(project.dir)) {
    console.log(`WARN  ${project.name}  primary checkout differs at ${maybeOther.slice(0, 12)}`);
  }
  return true;
}

function inspectCheckout(name: string, dir: string): boolean {
  function fail(message: string) {
    console.log(`FAIL  ${name}  ${message}`);
    return false;
  }
  if (!existsSync(dir)) return fail("missing checkout");
  const git = (...args: string[]) => maybeGit(dir, ...args);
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

  console.log("\nPool and management verification");
  tools("Pool library tests", ["cargo-nextest"]);
  tools("Regtest scripts", ["bash", "curl", "jq", "nc", "openssl", "shasum"]);
  check(
    "Hydrapool rehearsal",
    existsSync(join(pool.dir, "scripts/p1/regtest.sh")),
    "select the Hydrapool checkout with the P1 harness",
  );
  const bins = ["tsc", "vite", "biome", "playwright-core"];
  check(
    "Management tooling",
    bins.every((name) => existsSync(join(management, "node_modules/.bin", name))),
    "run bun install --frozen-lockfile in bitaxe-worker-management",
  );

  console.log("\nAdditional capabilities");
  check("AWS CLI", !!Bun.which("aws"), "install the AWS CLI for staging operations", true);
  check(
    "Firmware image build",
    !!Bun.which("idf.py"),
    "activate the ESP-IDF for your firmware revision",
    true,
  );
  check(
    "Hydrapool rehearsal host",
    process.platform === "darwin" && process.arch === "arm64",
    "the current regtest rehearsal requires macOS arm64",
    true,
  );
  return ready;
}

function maybeObjects(dir: string, revision: string, paths: string[]) {
  const maybeTree = maybeGit(dir, "ls-tree", "-rz", revision, "--", ...paths);
  if (maybeTree === undefined) return undefined;
  const objects = new Map<string, string>();
  for (const row of maybeTree.split("\0")) {
    if (!row) continue;
    const separator = row.indexOf("\t");
    if (separator < 0) return undefined;
    const file = row.slice(separator + 1);
    if (!file.endsWith(".json")) continue;
    const meta = row.slice(0, separator);
    const [mode, kind, hash] = meta.split(" ");
    objects.set(file, mode === "100644" && kind === "blob" ? hash : "");
  }
  return objects;
}

function compatibility(): boolean {
  const gateHead = maybeRevision(gate);
  const firmwareHead = maybeRevision(firmware);
  if (!gateHead || !firmwareHead) {
    console.log("FAIL  Gate and firmware must each have a readable local commit");
    return false;
  }
  console.log(`Gate      ${gateHead}\nFirmware  ${firmwareHead}`);
  const prefix = "components/bwg_worker/host_test/fixtures";
  const targets = fixtureProfiles.flatMap(({ profile, folder, files }) =>
    files.map((file) => ({
      source: `conformance/${profile}/${file}`,
      copy: `${prefix}/${folder}/${file}`,
      label: `${folder}/${file}`,
    })),
  );
  const originals = maybeObjects(
    gate,
    gateHead,
    targets.map(({ source }) => source),
  );
  const copies = maybeObjects(firmware, firmwareHead, [prefix]);
  if (!originals || !copies) {
    console.log("FAIL  Unable to inspect the committed fixture trees");
    return false;
  }
  let matched = 0;
  for (const { source, copy, label } of targets) {
    const expected = originals.get(source);
    const actual = copies.get(copy);
    if (!expected || !actual) {
      console.log(`FAIL  ${label}  missing or invalid ${expected ? "firmware" : "Gate"} fixture`);
    } else if (actual !== expected) {
      console.log(`FAIL  ${label}  contents differ`);
    } else {
      matched++;
    }
    copies.delete(copy);
  }
  if (copies.size) console.log(`FAIL  ${copies.size} unmapped firmware JSON file(s)`);
  console.log(`Matched ${matched}/${targets.length} shared fixtures at committed HEADs.`);
  console.log(
    "Unchecked: working changes, Gate-only additions, runtime behavior and physical hardware.",
  );
  return matched === targets.length && !copies.size;
}

const command = process.argv[2];
if (!Bun.which("git")) {
  console.error("FAIL  Git is missing from PATH");
  process.exit(1);
}
if (command === "compatibility") {
  if (!compatibility()) process.exitCode = 1;
} else if (command === "status" || command === "doctor") {
  console.log("Local Git status  (+ahead -behind, cached refs only)");
  const checks = [
    inspectCheckout("bitaxe-projects", root),
    inspectCheckout("bitaxe-turnstile-system", gate),
    inspectCheckout("bitaxe-esp-miner-c", firmware),
    inspectFork(library),
    inspectFork(pool),
    inspectCheckout("bitaxe-worker-management", management),
    inspectCheckout("bitaxe-infrastructure", infrastructure),
  ];
  if (command === "doctor") checks.push(prerequisites());
  if (checks.includes(false)) process.exitCode = 1;
} else {
  console.error("Usage: just status | just doctor | just compatibility");
  process.exit(2);
}
