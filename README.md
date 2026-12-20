# ARES

**Design that commits.**

ARES is a design skill and toolkit for AI coding agents. It gives agents a point
of view: strict structure, one signal colour, a plotter-inspired graphic language,
and motion that behaves like a mechanism instead of a decoration.

> Status: public source, release candidate. The skill, CLI, and specimen gallery
> are built and verified locally. The first npm release is being published; until
> it lands, install from this repository with the plugin or clone commands below.

## What it is

Most design skills make an agent's output *more polished*. ARES is built to make
it *more specific*: a page with an idea, a dashboard that starts with the task,
and an interface that survives a screenshot with the decoration removed.

- **Structure first.** Three layers of hierarchy, spacing that carries meaning,
  and a grid you can feel.
- **Signal, not palette.** Carbon or Bone neutrals do the work. One accent colour
  marks the moment that matters.
- **Plotter graphics.** ASCII schematics, calibrated plots, registration marks
  and dot fields that explain something real.
- **Mechanical motion.** Short, purposeful transitions. No parallax, no
  scroll-jacking, no animation soup.
- **Both modes, for real.** Dark and light are designed separately, not inverted.
- **Dashboards are first-class.** Task → answer → evidence → controls.

## Install

From npm:

```sh
npx areskills init
```

If npm returns a 404 (the first release has not landed yet), install the plugin
from this repository:

```sh
/plugin marketplace add instictop-cmd/areskills
/plugin install areskills@areskills
```

Or clone and copy the skill directly:

```sh
git clone https://github.com/instictop-cmd/areskills.git
cp -r areskills/skills/ares-design ~/.claude/skills/
```

`init` installs the `ares-design` skill for the agents you choose. It does not
modify your home directory from an npm postinstall hook.

```sh
npx areskills init --project                 # install into this repo
npx areskills init --agent claude,codex      # choose targets
npx areskills init --path .agents/skills     # explicit skills directory
npx areskills init --dry-run                 # show what would be installed
npx areskills init --yes                    # skip prompts and use detected defaults
npx areskills init --force                  # replace an existing install (keeps a backup)
npx areskills check ./index.html            # audit a page
npx areskills check ./site --json            # machine-readable report
npx areskills check ./site --quiet           # only print failures
```

`init` is idempotent, records the installed version, and refuses to overwrite a
locally edited skill without `--force` (which keeps a timestamped backup).
`check` reports objective HTML/CSS problems and exits non-zero on failures.

Example output:

```text
ARES check / 15 files

site/specimens/dashboard/index.html
  WARN   82  Input has no visible label or accessible name. [input-label]

0 fail / 1 warn / 0 info / 15 files
```

`check` reads files and prints findings; it never edits them. The skill folder
ships in `skills/ares-design/` and the plugin manifests are in
`.claude-plugin/`; both are included in the npm tarball. See
[RELEASING.md](RELEASING.md) for the publish procedure.

## Specimens

Six complete, responsive reference pages live in `site/specimens/`:

| Specimen | Expression | What it proves |
| --- | --- | --- |
| Meridian Ground Control | Instrument | Working filters, reconciled totals, accessible plot, table, and states |
| Sable | Editorial | Product narrative, notebook figure, pricing, real copy |
| Field Office | Editorial / Index | Project index with keyboard-friendly disclosure |
| Night Shift | Poster | Extreme type scale and a character-drawn sound field |
| Component sheet | Reference | Buttons, fields, states, data, and a native dialog |
| Field manual | Index | Documentation layout, tables, signal switching |

Run `npm run serve`, then open <http://127.0.0.1:4173>.

## The four expressions

| Expression | Character | Use |
| --- | --- | --- |
| **Editorial** | Asymmetric, type-led, generous | Portfolios, studios, launches |
| **Instrument** | Dense, measured, task-first | Dashboards, tools, operations |
| **Poster** | Few elements, extreme scale | Events, campaigns, drops |
| **Index** | Ordered, precise, navigable | Docs, archives, catalogues |

## Development

Requires Node 20+.

```sh
git clone https://github.com/instictop-cmd/areskills.git
cd areskills
npm test
npm run serve        # http://127.0.0.1:4173
```

The showcase in `site/` is also the reference implementation of the system.
See [CONTRIBUTING.md](CONTRIBUTING.md) for the workspace and quality bar, and
[RELEASING.md](RELEASING.md) for publishing.

## License

Code and original content: MIT. Bundled fonts: SIL OFL 1.1. See
[CREDITS.md](CREDITS.md).
