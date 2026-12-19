import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const cli = new URL("../bin/ares.mjs", import.meta.url).pathname;
const fixtures = new URL("./fixtures/", import.meta.url).pathname;

async function temp() {
  return mkdtemp(join(tmpdir(), "ares-test-"));
}

test("help and version work", async () => {
  const help = await run(process.execPath, [cli, "--help"]);
  assert.match(help.stdout, /ares init/);
  assert.match(help.stdout, /ares check/);
  const version = await run(process.execPath, [cli, "--version"]);
  assert.match(version.stdout.trim(), /^\d+\.\d+\.\d+$/);
});

test("init installs into an explicit path and is idempotent", async () => {
  const dir = await temp();
  try {
    const target = join(dir, "skills");
    const first = await run(process.execPath, [cli, "init", "--path", target, "--yes"]);
    assert.match(first.stdout, /installed/);
    const skill = join(target, "ares-design", "SKILL.md");
    assert.match(await readFile(skill, "utf8"), /name: ares-design/);
    assert.ok(await stat(join(target, "ares-design", ".ares-install.json")));

    const second = await run(process.execPath, [cli, "init", "--path", target, "--yes"]);
    assert.match(second.stdout, /up to date/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("init refuses to overwrite an unmanaged skill without --force", async () => {
  const dir = await temp();
  try {
    const target = join(dir, "skills");
    const existing = join(target, "ares-design");
    await run("mkdir", ["-p", existing]);
    await writeFile(join(existing, "SKILL.md"), "my edits\n");
    const result = await run(process.execPath, [cli, "init", "--path", target, "--yes"]).catch((error) => error);
    assert.equal(result.code, 1);
    assert.match(result.stdout, /skipped/);
    assert.equal(await readFile(join(existing, "SKILL.md"), "utf8"), "my edits\n");

    const forced = await run(process.execPath, [cli, "init", "--path", target, "--yes", "--force"]);
    assert.match(forced.stdout, /installed/);
    assert.match(await readFile(join(existing, "SKILL.md"), "utf8"), /name: ares-design/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("check passes a clean page", async () => {
  const result = await run(process.execPath, [cli, "check", join(fixtures, "good.html")]);
  assert.match(result.stdout, /0 fail/);
});

test("check finds objective problems and exits 1", async () => {
  const result = await run(process.execPath, [cli, "check", join(fixtures, "bad.html"), "--json"]).catch((error) => error);
  assert.equal(result.code, 1);
  const report = JSON.parse(result.stdout);
  const rules = new Set(report.findings.map((finding) => finding.rule));
  for (const rule of ["language", "zoom", "title", "heading", "img-alt", "button-name", "link-name", "input-label", "placeholder-copy"]) {
    assert.ok(rules.has(rule), `expected rule ${rule}, got ${[...rules].join(", ")}`);
  }
});

test("check rejects a missing target", async () => {
  const result = await run(process.execPath, [cli, "check", "/definitely/not/here"]).catch((error) => error);
  assert.equal(result.code, 1);
  assert.match(result.stderr, /cannot read/);
});
