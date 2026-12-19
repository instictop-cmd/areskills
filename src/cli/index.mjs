import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { init } from "./init.mjs";
import { check } from "./check.mjs";

const packageRoot = fileURLToPath(new URL("../../", import.meta.url));

async function version() {
  const pkg = JSON.parse(await readFile(new URL("../../package.json", import.meta.url), "utf8"));
  return pkg.version;
}

const help = `ARES design skill

Usage:
  ares init [options]      Install the ares-design skill
  ares check [path]        Audit a page for objective problems
  ares --version           Print the version
  ares --help              Show this help

Init options:
  --global                 Install for the current user (default)
  --project                Install into the current project
  --agent <list>           claude, codex, agents (comma separated)
  --path <dir>             Install into an explicit skills directory
  --force                  Replace an existing installation (backs it up)
  --dry-run                Show what would be installed
  --yes                    Skip prompts and use detected defaults

Check options:
  --json                   Machine-readable report
  --quiet                  Only print failures

Examples:
  npx areskills init
  npx areskills init --project --agent claude,codex
  npx areskills check ./index.html
`;

export async function run(argv) {
  const [command, ...rest] = argv;

  if (!command || command === "--help" || command === "-h" || command === "help") {
    console.log(help);
    return;
  }

  if (command === "--version" || command === "-v" || command === "version") {
    console.log(await version());
    return;
  }

  if (command === "init") {
    await init(rest, { packageRoot, version: await version() });
    return;
  }

  if (command === "check") {
    const code = await check(rest, { packageRoot });
    if (code) process.exitCode = code;
    return;
  }

  throw new Error(`unknown command "${command}". Run ares --help.`);
}
