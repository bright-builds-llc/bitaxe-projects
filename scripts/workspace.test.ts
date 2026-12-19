import { afterEach, beforeEach, expect, test } from "bun:test";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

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
  mkdirSync(join(root, "scripts"));
  copyFileSync(resolve(import.meta.dir, "../Justfile"), join(root, "Justfile"));
  copyFileSync(join(import.meta.dir, "workspace.ts"), join(root, "scripts/workspace.ts"));
});

afterEach(() => rmSync(workspace, { recursive: true, force: true }));

function run(command: "status" | "doctor", searchPath = process.env.PATH) {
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
