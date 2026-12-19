import { access, cp, mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { createInterface } from "node:readline/promises";

const SKILL_NAME = "ares-design";
const MARKER = ".ares-install.json";

const agentDirs = {
  claude: (base) => join(base, ".claude", "skills"),
  codex: (base) => join(base, ".codex", "skills"),
  agents: (base) => join(base, ".agents", "skills"),
};

async function exists(path) {
  try {
    await access(path, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function detectAgents(base) {
  const found = [];
  for (const [name, dir] of Object.entries(agentDirs)) {
    if (await exists(dir(base))) found.push(name);
  }
  return found;
}

function parseArgs(argv) {
  const options = { scope: "global", agents: [], path: null, force: false, dryRun: false, yes: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--global") options.scope = "global";
    else if (arg === "--project") options.scope = "project";
    else if (arg === "--force") options.force = true;
    else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--yes" || arg === "-y") options.yes = true;
    else if (arg === "--agent") options.agents = String(argv[++i] ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    else if (arg === "--path") options.path = argv[++i];
    else throw new Error(`unknown init option "${arg}"`);
  }
  return options;
}

async function readMarker(destination) {
  try {
    return JSON.parse(await readFile(join(destination, MARKER), "utf8"));
  } catch {
    return null;
  }
}

async function installOne({ source, destination, version, force, dryRun }) {
  const marker = await readMarker(destination);

  if (await exists(destination)) {
    if (!marker && !force) {
      return { destination, status: "skipped", reason: "an unmanaged ares-design already exists; use --force to back it up and replace it" };
    }
    if (marker?.version === version && !force) {
      return { destination, status: "current" };
    }
    const backup = `${destination}.backup-${new Date().toISOString().replace(/[:.]/g, "-")}`;
    if (!dryRun) await rename(destination, backup);
    if (!dryRun) await installFresh({ source, destination, version });
    return { destination, status: marker ? "updated" : "installed", from: marker?.version, backup };
  }

  if (!dryRun) await installFresh({ source, destination, version });
  return { destination, status: "installed" };
}

async function installFresh({ source, destination, version }) {
  await mkdir(dirname(destination), { recursive: true });
  await cp(source, destination, { recursive: true });
  await writeFile(join(destination, MARKER), `${JSON.stringify({ name: SKILL_NAME, version, managed: true }, null, 2)}\n`);
}

export async function init(argv, { packageRoot, version }) {
  const options = parseArgs(argv);
  const source = join(packageRoot, "skills", SKILL_NAME);
  if (!(await exists(join(source, "SKILL.md")))) {
    throw new Error("the bundled ares-design skill is missing from this package");
  }

  const base = options.scope === "project" ? process.cwd() : homedir();
  let targets = [];

  if (options.path) {
    targets = [join(resolve(options.path), SKILL_NAME)];
  } else {
    let agents = options.agents;
    if (!agents.length) {
      const detected = await detectAgents(base);
      agents = detected.length ? detected : ["claude"];
    }
    for (const agent of agents) {
      const dirFor = agentDirs[agent];
      if (!dirFor) throw new Error(`unknown agent "${agent}". Use claude, codex, or agents.`);
      targets.push(join(dirFor(base), SKILL_NAME));
    }
  }

  if (!options.yes && process.stdin.isTTY && !options.path) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    try {
      const where = await rl.question(`Install scope [global/project] (${options.scope}): `);
      if (where.trim() === "project" || where.trim() === "global") options.scope = where.trim();
      const baseAgain = options.scope === "project" ? process.cwd() : homedir();
      targets = targets.map((target) => {
        const rel = target.split(base).pop() ?? target;
        return join(baseAgain, rel);
      });
    } finally {
      rl.close();
    }
  }

  const unique = [...new Set(targets)];
  const results = [];
  for (const destination of unique) {
    results.push(await installOne({ source, destination, version, force: options.force, dryRun: options.dryRun }));
  }

  const label = { installed: "installed", updated: "updated", current: "up to date", skipped: "skipped" };
  console.log(`${options.dryRun ? "ARES init (dry run)" : "ARES design skill"} ${version}`);
  for (const result of results) {
    const suffix = result.reason ? ` — ${result.reason}` : result.from ? ` (from ${result.from})` : "";
    console.log(`  ${label[result.status].padEnd(11)} ${result.destination}${suffix}`);
  }

  if (results.every((r) => r.status !== "skipped")) {
    console.log("\nNext: open your agent and ask it to use the ares-design skill on a page, or run `ares check <file>`.");
  }
  if (results.some((r) => r.status === "skipped")) process.exitCode = 1;
}
