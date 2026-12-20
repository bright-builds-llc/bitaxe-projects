import { afterEach, beforeEach, expect, test } from "bun:test";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fixtureProfiles } from "./workspace-fixtures";

let workspace: string;
let root: string;
let gate: string;
let firmware: string;

function git(cwd: string, ...args: string[]) {
  return execFileSync(
    "git",
    [
      "-c",
      "user.name=Test",
      "-c",
      "user.email=test@example.invalid",
      "-c",
      "commit.gpgsign=false",
      "-c",
      "core.hooksPath=/dev/null",
      ...args,
    ],
    { cwd, encoding: "utf8" },
  ).trim();
}

function checkout(dir: string, branch = "main") {
  mkdirSync(dir, { recursive: true });
  git(dir, "init", "-q", "-b", branch);
  git(dir, "commit", "-qm", "initial", "--allow-empty");
  git(dir, "update-ref", `refs/remotes/origin/${branch}`, "HEAD");
  git(dir, "symbolic-ref", "refs/remotes/origin/HEAD", `refs/remotes/origin/${branch}`);
}

beforeEach(() => {
  workspace = mkdtempSync(join(tmpdir(), "m0 workspace "));
  root = join(workspace, "bitaxe-projects");
  gate = join(workspace, "bitaxe-turnstile-system");
  firmware = join(workspace, "bitaxe-esp-miner-c");
  checkout(root);
  for (const name of [
    "p2poolv2",
    "hydrapool",
    "bitaxe-worker-management",
    "bitaxe-infrastructure",
  ]) {
    checkout(join(workspace, name));
  }
  mkdirSync(join(root, "scripts"));
  copyFileSync(resolve(import.meta.dir, "../Justfile"), join(root, "Justfile"));
  for (const name of ["workspace.ts", "workspace-fixtures.ts"]) {
    copyFileSync(join(import.meta.dir, name), join(root, "scripts", name));
  }
});

afterEach(() => rmSync(workspace, { recursive: true, force: true }));

function run(command: "status" | "doctor" | "compatibility", searchPath = process.env.PATH) {
  const result = spawnSync("just", [command], {
    cwd: join(root, "scripts"),
    env: { ...process.env, PATH: searchPath },
    encoding: "utf8",
  });
  if (result.error) throw result.error;
  return { code: result.status, text: result.stdout + result.stderr };
}

test("status distinguishes a missing checkout from a nested folder in a parent repo", () => {
  // Arrange
  checkout(workspace);
  mkdirSync(gate);

  // Act
  const result = run("status");

  // Assert
  expect(result.code).toBe(1);
  expect(result.text).toContain("bitaxe-turnstile-system  not a Git root");
  expect(result.text).toContain("bitaxe-esp-miner-c  missing checkout");
});

test("status compares a dirty branch to the cached default without modifying it", () => {
  // Arrange
  checkout(gate);
  checkout(firmware, "master");
  git(firmware, "switch", "-qc", "development");
  git(firmware, "commit", "-qm", "ahead", "--allow-empty");
  writeFileSync(join(firmware, "private-filename"), "private-content");
  git(firmware, "remote", "add", "origin", "https://private-value@example.invalid/team/repo");
  const before = git(firmware, "status", "--porcelain=v2", "--branch");

  // Act
  const result = run("status");

  // Assert
  expect(result.code).toBe(0);
  expect(result.text).toMatch(/development .*dirty .*default origin\/master \+1 -0/);
  expect(result.text).not.toContain("private-");
  expect(git(firmware, "status", "--porcelain=v2", "--branch")).toBe(before);
});

test("status reports detached HEAD and the number of commits behind", () => {
  // Arrange
  checkout(gate);
  checkout(firmware);
  git(gate, "commit", "-qm", "newer", "--allow-empty");
  git(gate, "update-ref", "refs/remotes/origin/main", "HEAD");
  git(gate, "switch", "-q", "--detach", "HEAD~1");

  // Act
  const result = run("status");

  // Assert
  expect(result.code).toBe(0);
  expect(result.text).toMatch(/\(detached\).*clean .*default origin\/main \+0 -1/);
});

function isolatedBin() {
  const bin = join(workspace, "bin");
  mkdirSync(bin);
  for (const tool of ["bun", "git", "just", "sh"]) {
    const maybeSource = Bun.which(tool);
    if (!maybeSource) throw new Error(`test needs ${tool}`);
    symlinkSync(maybeSource, join(bin, tool));
  }
  return bin;
}

test("doctor lists missing tools and suppresses daemon diagnostics", () => {
  // Arrange
  checkout(gate);
  checkout(firmware);
  const bin = isolatedBin();
  writeFileSync(join(bin, "docker"), "#!/bin/sh\necho private-daemon >&2\nexit 1\n", {
    mode: 0o755,
  });

  // Act
  const result = run("doctor", bin);

  // Assert
  expect(result.code).toBe(1);
  expect(result.text).toContain("missing from PATH: node");
  expect(result.text).toContain("FAIL  Docker daemon");
  expect(result.text).toContain("FAIL  yyjson submodule");
  expect(result.text).not.toContain("private-daemon");
});

test("doctor succeeds with the host tools even when the image toolchain is inactive", () => {
  // Arrange
  checkout(gate);
  checkout(firmware);
  const bin = isolatedBin();
  for (const tool of [
    "node",
    "npm",
    "tsc",
    "rustc",
    "cargo",
    "cargo-clippy",
    "rustfmt",
    "cargo-nextest",
    "curl",
    "jq",
    "openssl",
    "bash",
    "shasum",
    "nc",
    "cc",
    "python3",
    "google-chrome",
    "pkg-config",
    "docker",
  ]) {
    writeFileSync(join(bin, tool), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
  }
  mkdirSync(join(gate, "node_modules/.bin"), { recursive: true });
  writeFileSync(join(gate, "node_modules/.bin/playwright-cli"), "");
  mkdirSync(join(firmware, "components/yyjson/yyjson/src"), { recursive: true });
  writeFileSync(join(firmware, "components/yyjson/yyjson/src/yyjson.c"), "");

  const tools = join(workspace, "bitaxe-worker-management/node_modules/.bin");
  mkdirSync(tools, { recursive: true });
  for (const name of ["tsc", "vite", "playwright-core", "biome"])
    writeFileSync(join(tools, name), "");
  const harness = join(workspace, "hydrapool/scripts/p1");
  mkdirSync(harness, { recursive: true });
  writeFileSync(join(harness, "regtest.sh"), "");

  // Act
  const result = run("doctor", bin);

  // Assert
  expect(result.code).toBe(0);
  expect(result.text).toContain("WARN  Firmware image build");
  expect(result.text).not.toContain("FAIL");
});

test("status shows the tracked default branch and its cached divergence", () => {
  // Arrange
  checkout(gate);
  checkout(firmware);
  git(gate, "remote", "add", "origin", "https://example.invalid/development");
  git(gate, "branch", "--set-upstream-to=origin/main");
  git(gate, "commit", "-qm", "unpublished", "--allow-empty");

  // Act
  const result = run("status");

  // Assert
  expect(result.code).toBe(0);
  expect(result.text).toMatch(
    /bitaxe-turnstile-system .*clean .*origin\/main \+1 -0  tracking default/,
  );
});

test("status prefers linked pool worktrees and notices differing primary commits", () => {
  // Arrange
  checkout(gate);
  checkout(firmware);
  for (const name of ["hydrapool", "p2poolv2"]) {
    const port = join(workspace, name + "-p1-port");
    git(join(workspace, name), "worktree", "add", "-q", "-b", "p1", port);
    git(port, "commit", "-qm", "proof", "--allow-empty");
  }

  // Act
  const result = run("status");

  // Assert
  expect(result.code).toBe(0);
  expect(result.text).toContain("hydrapool-p1-port  p1");
  expect(result.text).toContain("p2poolv2-p1-port  p1");
  expect(result.text.match(/primary checkout differs/g)).toHaveLength(2);
  expect(result.text).toContain("bitaxe-infrastructure  main");
  expect(result.text).toContain("bitaxe-worker-management  main");
});

test("status reports a fallback when the preferred pool worktree is absent", () => {
  checkout(gate);
  checkout(firmware);
  const result = run("status");
  expect(result.text).toContain("hydrapool  using primary checkout");
  expect(result.text).toContain("p2poolv2  using primary checkout");
});

const fixtures = "components/bwg_worker/host_test/fixtures";
function pairedFixtures() {
  checkout(gate);
  checkout(firmware);
  for (const { folder, profile, files } of fixtureProfiles) {
    const source = join(gate, "conformance", profile);
    const target = join(firmware, fixtures, folder);
    mkdirSync(source, { recursive: true });
    mkdirSync(target, { recursive: true });
    for (const file of files) {
      writeFileSync(join(source, file), JSON.stringify({ profile, file }));
      copyFileSync(join(source, file), join(target, file));
    }
  }
  for (const dir of [gate, firmware]) {
    git(dir, "add", ".");
    git(dir, "commit", "-qm", "shared fixtures");
  }
}

test("compatibility reads the committed vectors even with staged and untracked local edits", () => {
  // Arrange
  pairedFixtures();
  writeFileSync(join(firmware, fixtures, "serial/manifest.json"), "private-data");
  git(firmware, "add", ".");
  writeFileSync(join(firmware, fixtures, "private-name.json"), "private-data");

  // Act
  const result = run("compatibility");

  // Assert
  expect(result.code).toBe(0);
  expect(result.text).toContain("Matched 19/19");
  expect(result.text).toContain(git(gate, "rev-parse", "HEAD"));
  expect(result.text).toContain(git(firmware, "rev-parse", "HEAD"));
  expect(result.text).not.toContain("private-");
  expect(git(firmware, "diff", "--cached", "--name-only")).toContain("serial/manifest.json");
});

test("compatibility distinguishes changed content from missing files without printing bytes", () => {
  // Arrange
  pairedFixtures();
  writeFileSync(join(firmware, fixtures, "serial/manifest.json"), "sensitive");
  git(firmware, "commit", "-qam", "changed");
  git(gate, "rm", "-q", "conformance/bwg-worker-possession-0.2/fixtures.json");
  git(gate, "commit", "-qm", "removed");

  // Act
  const result = run("compatibility");

  // Assert
  expect(result.code).toBe(1);
  expect(result.text).toContain("serial/manifest.json  contents differ");
  expect(result.text).toContain("possession/fixtures.json  missing or invalid Gate");
  expect(result.text).toContain("17/19");
  expect(result.text).not.toContain("sensitive");
});

test("compatibility rejects unmapped additions even when all known files match", () => {
  // Arrange
  pairedFixtures();
  writeFileSync(join(firmware, fixtures, "private-name.json"), "private-data");
  git(firmware, "add", ".");
  git(firmware, "commit", "-qm", "added");

  // Act
  const result = run("compatibility");

  // Assert
  expect(result.code).toBe(1);
  expect(result.text).toContain("1 unmapped firmware JSON");
  expect(result.text).not.toContain("private-");
});

test("compatibility requires local Gate and firmware commits", () => {
  const result = run("compatibility");
  expect(result.code).toBe(1);
  expect(result.text).toContain("readable local commit");
});
