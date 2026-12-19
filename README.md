# ARES

**Design that commits.**

ARES is a design skill and toolkit for AI coding agents. It gives agents a point
of view: strict structure, one signal colour, a plotter-inspired graphic language,
and motion that behaves like a mechanism instead of a decoration.

> Status: early build. The skill, CLI and specimen gallery are in development.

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

Once published:

```sh
npx areskills init
```

This installs the `ares-design` skill for the agents you choose. It does not
modify your home directory from an npm postinstall hook.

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
npm run serve
```

The showcase in `site/` is also the reference implementation of the system.

## License

Code and original content: MIT. Bundled fonts: SIL OFL 1.1. See
[CREDITS.md](CREDITS.md).
