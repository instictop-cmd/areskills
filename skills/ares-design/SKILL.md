---
name: ares-design
description: Design and build distinctive web interfaces with a strong point of view. Use for landing pages, product pages, portfolios, editorial pages, dashboards, data-heavy tools, design systems, and interface reviews. Also use when the user asks for a bold, non-generic, "wow", industrial, monochrome, ASCII/plotter, Swiss, or editorial visual direction, or when existing UI looks like generic AI output. Skip for backend logic, API or database design, infrastructure, and non-visual code.
license: MIT
---

# ARES Design

**Structure is the composition. Signal is the surprise. Motion is mechanical.**

ARES gives an interface a point of view: strict hierarchy, Carbon or Bone neutrals, one signal colour, plotter-style graphics that carry information, and short mechanical motion. It is a grammar, not a costume. A fintech dashboard and a photographer's portfolio should both feel like ARES while looking made for different clients.

## When to use

Use for visual UI work: new pages, redesigns, dashboards, data displays, components, design systems, or critiques where the look and feel matter.

Do not use for backend logic, API design, infrastructure, or purely functional code with no visual surface.

## Non-negotiables

1. **One thing owns the first three seconds.** Build a three-layer hierarchy: primary, secondary, tertiary. If two elements compete, one shrinks, fades, or moves.
2. **Colour is an event.** Neutral surfaces carry the page. Use exactly one signal accent per view. Status colours only for actual status, applied to the value, not as decoration.
3. **No generic AI design.** No purple-blue gradient hero, glass card stacks, three equal feature cards, emoji icons, badge soup, pill-shaped everything, or centred template hero.
4. **Never invent content.** No lorem ipsum, fake logos, testimonials, metrics, or claims. Use real supplied content; if data is illustrative, label it `SAMPLE DATA`.
5. **Design both modes deliberately.** Carbon is near-black with warm light ink. Bone is warm paper with near-black ink. Never auto-invert one into the other.
6. **Motion has a budget.** Default Mechanical: one entrance family and one feedback family. No parallax, scroll-jacking, marquees, magnetic cursors, infinite decorative loops, blur-ins, or bounce easing.
7. **ASCII is an instrument, not wallpaper.** Every mark must measure, map, or explain something. Keep the same information available as accessible text.
8. **Build the whole surface.** Real states, responsive layouts, keyboard focus, empty/loading/error states, and honest data. A pretty fragment is not a deliverable.

## Workflow

### 0. Read the room
Inspect the project first: stack, existing brand, fonts, tokens, components, content, and constraints. Preserve an existing identity when one exists; use ARES as the default direction only when there is no brand to follow. Detect the stack rather than assuming it.

### 1. Write the Direction Card
Before code, write this in your response (and to `design/ares.md` when the project has or will have more than one page):

```text
THESIS     One sentence on the experience this page creates.
ONE THING  The element that owns the first three seconds.
JOB        Who arrives; what they must understand or do.
EXPRESSION Editorial / Instrument / Poster / Index
MODE       Carbon / Bone
SIGNAL     One named signal, chosen from the subject.
DIALS      Density 1-10 / Variance 1-10 / Plotter 0-10 / Motion still|mechanical|directed
MOMENT     The single deliberate break in the pattern.
AVOID      Three specific failure modes for this brief.
```

A filled example for an operations console:

```text
THESIS     A calm control room where the station in trouble is obvious before the chrome is.
ONE THING  The degraded station's margin, with its threshold and as-of time attached.
JOB        An on-call operator must spot the degraded link and open its detail in under ten seconds.
EXPRESSION Instrument
MODE       Carbon
SIGNAL     Ice, because this is live telemetry rather than a marketing warning.
DIALS      Density 7 / Variance 3 / Plotter 4 / Motion mechanical
MOMENT     One segmented threshold meter that overflows in the warning colour.
AVOID      Equal-weight metric cards; a chart that disagrees with the filtered table; colour-only status.
```

The card is a commitment, not a formality. If the brief changes, revise it explicitly.

### 2. Find the idea before the layout
Write the first sentence a visitor reads. Identify the one concrete visual idea that belongs to this subject: a number, a diagram, a crop, a material, a process, a comparison. Choose one plotter device that can explain it. Ask: *what would a template do here, and what is the better subject-specific choice?*

### 3. Choose the expression
Read `references/direction.md` for the full chooser. Quick guide:

| Brief | Expression | Default feel |
|---|---|---|
| Product, campaign, portfolio, story | **Editorial** | Asymmetric, type-led, open |
| Dashboard, dev tool, ops, finance | **Instrument** | Task-first, dense, measured |
| Event, drop, announcement, cover | **Poster** | Extreme scale, one field |
| Docs, archive, catalogue, changelog | **Index** | Ordered, compact, navigable |

Expressions may blend, but one must dominate the page. Set density, variance, plotter intensity, and motion from `assets/recipes.json`, then adjust for the brief.

### 4. Build the composition
Load what the job needs, in this order. **Read budget: at most four references before the first draft.**

| Task | Read first | Add when needed | Skip |
|---|---|---|---|
| New page or product | `direction.md`, `visual-system.md` | `pages.md`, stack file, `copy.md` | `dashboards.md` |
| Dashboard or data tool | `direction.md`, `dashboards.md` | `visual-system.md`, `components.md`, stack file | `pages.md` |
| Design review or fix | `review.md`, `visual-system.md` | `motion.md` or the relevant domain file | full rebuild refs |
| Plotter-heavy brief | `plotter.md` | `assets/patterns/plotter.css` and `plotter.html` | more than one graphic device |
| Existing brand / design system | `visual-system.md` | stack file, `components.md` | house recipes |

- `references/direction.md` — brief reading, expression chooser, calibrated dials, composition recipes.
- `references/visual-system.md` — tokens, colour, type, grid, spacing, responsive rules.
- `references/plotter.md` and `assets/patterns/` — the graphic vocabulary and working snippets (`plotter.css`, `plotter.html`, `ascii-plot.js`).
- `references/motion.md` — the mechanical motion contract.
- `references/pages.md` / `references/dashboards.md` / `references/components.md` / `references/copy.md`.
- `references/stack-html.md` or `references/stack-react-tailwind.md` — implementation.
- `references/review.md` — always before delivering.

Bundled sources of truth: `assets/tokens.css`, `assets/recipes.json`, `assets/fonts/` (with OFL licences), and `assets/patterns/`. Copy `tokens.css` and only the patterns you use into the project. When the project already has a design system, map ARES semantics onto it first; do not overwrite it.

If a chart is the centre of the work and a dedicated data-visualisation skill is available, use it for chart grammar and use ARES for the surrounding interface, typography, colour roles, and review. State the split rather than blending two conflicting systems.

For design-system work, treat `tokens.css` as a semantic layer to adapt, not a palette to paste: name primitives, semantics, and component tokens separately, and document the mode and signal mappings you keep.

### 5. Compose, then verify
Build the complete page at desktop and phone widths. In a real browser, check:
- the offer and next action are clear in three seconds;
- the hierarchy survives squinting and a static screenshot;
- there is no horizontal overflow or clipped text at 200% zoom;
- keyboard focus is visible, targets are at least 44px, contrast is readable;
- reduced motion removes optional movement;
- no console errors and no unintended outside requests;
- every chart has a text alternative and every decorative mark is hidden from assistive technology.

Fix the biggest problem first. Repeat until the page passes `references/review.md`, not until it merely renders.

### 6. Deliver honestly
If the ARES CLI is available, run `npx areskills check <path>` (or `ares check <path>` when the bin is on PATH) and address its failures. State what changed, what was verified, and what was not. If data is illustrative, say so. If a check could not run, say that instead of implying it passed.

## The three tests

- **Squint test:** at quarter size, is the hierarchy obvious?
- **Screenshot test:** without reading, is one composition or graphic idea recognisable?
- **Subtract test:** remove anything decorative, generic, or unsupported by real content; spend the attention on one decisive moment.

## What kills an ARES page

ASCII wallpaper · too many signals · oversized numbers with no meaning · instrument labels carrying no information · density without hierarchy · serif italics in every heading · mono uppercase eyebrows above every section · three equally weighted cards · animation on everything · a plot that does not match its data · a dashboard with no task · a landing page with no product evidence.
