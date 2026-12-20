import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = new URL("../", import.meta.url).pathname;

test("the packed tarball installs and runs", async () => {
  const dir = await mkdtemp(join(tmpdir(), "ares-pack-"));
  try {
    const { stdout: packOut } = await run("npm", ["pack", "--silent", "--pack-destination", dir], { cwd: root });
    const tarball = packOut.trim().split("\n").pop();
    assert.match(tarball, /^areskills-.*\.tgz$/);

    await run("npm", ["init", "-y"], { cwd: dir });
    await run("npm", ["install", "--silent", join(dir, tarball)], { cwd: dir });

    const bin = join(dir, "node_modules", ".bin", "ares");
    const { stdout: help } = await run(bin, ["--help"], { cwd: dir });
    assert.match(help, /ares init/);

    const skills = join(dir, "installed-skills");
    const { stdout: initOut } = await run(bin, ["init", "--path", skills, "--yes"], { cwd: dir });
    assert.match(initOut, /installed/);
    const skill = await readFile(join(skills, "ares-design", "SKILL.md"), "utf8");
    assert.match(skill, /name: ares-design/);
    const marker = JSON.parse(await readFile(join(skills, "ares-design", ".ares-install.json"), "utf8"));
    assert.equal(marker.managed, true);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
