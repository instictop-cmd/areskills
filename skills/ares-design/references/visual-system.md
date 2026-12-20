# Visual system

The canonical values live in `assets/tokens.css`. This file explains how to use them and when to depart.

## Mode

### Carbon
Near-black canvas, barely lifted surfaces, warm light ink. It should feel like an instrument in a dark room, not a neon arcade.

- Canvas `#080807`, surface `#0f0f0d`, raised `#161613`.
- Rules are structural, not decorative. Use `--rule` for grouping and `--rule-strong` where the eye needs a boundary.
- Pure white is not the default ink. Warm off-white reduces glare and keeps the page human.
- Blacks should stay black. Do not flood the page with a mid-grey "dark mode" card stack.

### Bone
Warm paper, near-black ink, white only for raised surfaces. It should feel like a technical manual or a gallery label, not a beige lifestyle brand.

- Canvas `#f2efe5`, surface `#faf8f0`, raised `#ffffff`.
- Use ink and rules for hierarchy; avoid soft shadows to fake depth.
- Warmth comes from the paper, not from sepia filters on images.

Both modes get the same care. Test both. A layout that only works in Carbon is not finished.

## Colour

The neutral ramp carries the page. The signal is an event.

Use colour for:
- the active state or current selection;
- one live value or one changed value;
- the single emphasis in a headline;
- the primary data point in a plot;
- a focus ring;
- an actual status (success, warning, error) on the value itself.

Do not use colour for:
- a whole section background;
- every icon;
- decorative blobs, glows, or gradients;
- a card border just to make it "pop";
- more than one signal at a time.

The eight signals are `vermilion`, `cobalt`, `acid`, `marigold`, `moss`, `rose`, `ice`, and `clay`. Each has a dark-canvas and light-canvas variant that clears 4.5:1 in its intended mode. Set `data-signal` and `data-theme` on the same element so `--signal` resolves correctly.

Status colours are separate from the signal. `--success`, `--warning`, and `--danger` describe state. Apply them to the value, icon, or short label, never as a row background or an alert banner.

Data series start with the signal, then ink, dim ink, a strong rule, success, and warning. Prefer pattern, shape, direct labels, and position before adding more hues. If more than four series are needed, reconsider the chart.

## Type

House families:
- **Archivo** for display and body. Use weight 600 with tight tracking (-0.04em) at large display sizes, and weight 400-500 at normal tracking for reading. Do not request a condensed width unless the bundled font actually has a working width axis; verify with a rendered measurement before claiming it.
- **Fraunces** for one editorial display or emphasis moment. Italic is a spice, not a base; use it at most once per page.
- **Martian Mono** for data, labels, coordinates, code, and technical metadata. Use `font-variant-numeric: tabular-nums` and never below 11px.

Rules:
- Maximum three families and three sizes per view. Hierarchy comes from scale, space, and weight before adding another size.
- Body text is at least 16px; UI metadata at least 11px; captions at least 12px where they carry meaning.
- Line length: 45-75 characters for prose; shorter for ledes and labels.
- Mono uppercase labels are instrument annotations. Do not put one above every section as an eyebrow.
- Avoid all-caps paragraphs. Avoid letter-spacing on body copy.
- Numbers in tables, metrics, and axes use tabular figures and align on the decimal or the right edge.

## Space

The scale is 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.

Relationship grammar:
- 4-8px: these belong together (icon + label, number + unit).
- 12-16px: same group, different items.
- 24-32px: a new subgroup.
- 48-64px: a new section.
- 96-128px: a new context or a deliberate pause.

If a divider is needed, check the spacing first. Rules support structure; they should not compensate for timid spacing.

## Shape and depth

The default is flat and architectural:
- 0-2px radius for surfaces, inputs, and data elements.
- Pill only for switches, status tags, or a deliberately singular action.
- 1px rules; 2px only for an active indicator or a strong frame.
- No shadows as decoration. If a layer must separate, use background contrast, a border, or a backdrop.
- Avoid the rounded-card grid. A dashboard of eight floating pills is a smell.

## Grid and responsive

Desktop 12 columns, tablet 6, phone 4. Use a maximum page width around 1440px with generous gutters. Let some elements bleed beyond the content column when the subject deserves it.

- Start phone layouts from the content order, not by shrinking desktop.
- Replace multi-column data with a vertical readout, horizontal scroller with a sticky label, or a detail-on-demand pattern. Never hide essential data.
- Tables: prioritize columns, then disclose the rest in a row detail. Do not force a 9-column table into 390px.
- Test 320, 390, 768, 1024, 1440, and 200% zoom. No sideways scroll.
- Use `text-wrap: balance` for short headings and `pretty` for prose where supported; never rely on it for correctness.

## Icons and imagery

- One icon family, monoline, currentColor, 1.5px stroke. No emoji as UI.
- Images must be real, licensed, or original. Match their crop to the subject; mark what must survive a crop.
- Original plotter/dot-field/SVG artwork is preferred over generic stock imagery when the subject is abstract.
- Every image has dimensions reserved, a meaningful alt text or an empty alt if decorative.

## Naming and tokens

Prefer semantic names: `--canvas`, `--ink`, `--ink-muted`, `--rule`, `--signal`, `--surface`. Avoid component names in global tokens (`--button-red`). Components consume semantics; the theme supplies values.

When integrating into an existing project, map ARES semantics onto the project's existing variables first. Do not create two competing token systems.
