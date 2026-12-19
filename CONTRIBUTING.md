# Contributing

ARES is a design skill, a small CLI, and a showcase. Contributions are welcome when they make one of those measurably better.

## Before you start

- Read `skills/ares-design/SKILL.md` and the reference that covers your change.
- Open an issue for a new expression, signal, CLI command, or specimen. The system is deliberately small; additions need a reason beyond "more options".
- Keep the skill's runtime dependency count at zero.

## Local setup

Requires Node 20+.

```sh
git clone https://github.com/instictop-cmd/areskills.git
cd areskills
npm test
npm run serve          # http://127.0.0.1:4173
```

There is no build step. The site is static HTML, CSS, and vanilla JS.

## What good looks like

- **The skill is instructions, not a template.** Rules should be concrete enough to change an agent's output.
- **Every graphic carries information.** Decorative ASCII is out.
- **Motion is a budget.** One entrance family, one feedback family, no perpetual decoration.
- **Both modes are designed.** Check Carbon and Bone.
- **Real content only.** No lorem ipsum, invented proof, or unlabelled sample data.
- **Accessibility is part of the design.** Keyboard, contrast, reduced motion, text alternatives, 200% zoom.
- **No outside requests in specimens.** Fonts and assets are local.

## Pull requests

- Keep a change focused; one concern per PR.
- Run `npm test` and check the pages at 390, 768, and 1440 widths.
- Include before/after screenshots for visual changes.
- State what you verified and what you could not.
- Do not add attribution lines to commits; commit as yourself.

## Adding a specimen

1. Put it under `site/specimens/<name>/` with `index.html`, `styles.css`, and optional `app.js`.
2. Self-host fonts via `../../assets/fonts/`; no CDN or remote assets.
3. Label sample data in the visible UI.
4. Include empty, loading, error, and mobile states where relevant.
5. Add it to the showcase only when it is actually complete.

## Licence

By contributing you agree that your work is licensed under the repository's MIT licence. Fonts remain under the SIL Open Font License.
