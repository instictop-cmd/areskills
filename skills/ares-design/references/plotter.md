# Plotter grammar

ASCII and graphic marks are ARES's signature, and its easiest way to look cheap. The standard is a technical drawing, not a terminal theme.

## The principle

Every mark must **measure, map, or explain**. If it does none of those, delete it.

Good: a character-density field showing a real distribution; a box-drawing schematic of a data flow; a coordinate readout tied to a plot; a ruler showing the actual column grid; a segmented meter with a numeric value; a dot-matrix numeral marking the one number that matters.

Bad: random glyph borders around every card; `>_` terminal decorations; strings of `01 101 10` with no meaning; green-on-black Matrix rain; ASCII art of a robot next to a SaaS headline.

## Vocabulary

Choose **one primary device per viewport**. Secondary marks may support it; they must not compete.

1. **Registration frame** — corner ticks or a partial frame that establishes a drawing area. Use on a hero figure or a specimen, not every card.
2. **Measurement ruler** — ticks with real units along an axis of a diagram, image, or plot.
3. **Coordinate readout** — small mono labels showing X/Y/index/value tied to a visible mark. Must update with the mark or be honestly static.
4. **ASCII schematic** — box-drawing or character diagrams of a process, architecture, or relationship. Keep labels readable; use real words inside the diagram.
5. **Character-density field** — space plus a ramp such as `·░▒▓█` mapped to actual data. Provide a text or table alternative.
6. **Dot-matrix raster** — an image or glyph reduced to dots, used once as a hero texture. It must resolve to something recognisable, not be generic noise.
7. **Segmented meter** — discrete blocks for proportion, with a numeric readout. The blocks represent real segments, not arbitrary decoration.
8. **Calibrated plot** — a chart drawn in character cells or SVG with labelled axes and a crosshair/readout. The data must determine the marks.
9. **Oversized index numeral** — a section or record number used as a compositional anchor. It should be part of a real sequence.
10. **Live spec sheet** — small annotated metadata around a visual: dimensions, timestamps, ranges, units, state. Real values only.

## Craft rules

- Use a true monospace face for ASCII. Alignment is the whole effect.
- Set `aria-hidden="true"` on decorative ASCII; put the information in a real heading, paragraph, table, or `figcaption`.
- If the ASCII plot is the only presentation of data, include an accessible table or textual summary.
- Use the signal for at most one focal mark inside a graphic. Everything else is ink, muted, or faint.
- Keep line weights consistent: characters are the weight. Do not mix a delicate box-drawing diagram with a heavy filled chart in the same group.
- Dither with intent. A dot field can fade density toward an edge; it should not look like random noise.
- On phones, simplify or reframe. A 100-column schematic at 6px is not mobile design. Reduce the data range, split it, or move detail below.
- Animate at most one property of one graphic, once. No perpetual ticker, no scramble on every label.
- Prefer real text labels over glyphs. If a symbol needs a legend, use the word instead.

## Implementation patterns

### ASCII frame
Use partial rules and corner marks rather than boxing everything:

```text
+---[ SECTION 03 ]----------------+
|  content                       |
+--------------------------------+
```

In HTML, prefer real borders and typography to ASCII boxes for layout; use ASCII when the character grid itself is the concept.

### Character plot
- Build a fixed cell grid in JS or at build time.
- Compute each cell from data: line cells, fill cells, axis ticks, hot cell.
- Render as one `<pre>` with spans only for semantic colour classes.
- Keep the raw data in an adjacent table or `aria-label` summary.
- Cap width to the container; never let the pre force horizontal page scroll.

### Dot-matrix raster
- Generate from a real image or a designed glyph at build time; store as SVG circles or a tiny canvas render.
- Keep dot size and pitch uniform.
- Use one signal-coloured dot to mark the focal point, not a rainbow of dots.
- Provide the underlying image or a text alternative when it carries meaning.

### Segmented meter
- Segments are equal units; filled segments and partial opacity must map to the value.
- Show the number and unit adjacent.
- Use status colour only when the value is in an actual status band.
- `role="meter"` with min/max/now and an accessible label.

### Calibrated SVG plot
- Draw axes, grid, and labels as real text.
- Use the signal for the primary series, muted ink for context, and a pattern for a second series.
- Add a focusable data summary or table; tooltips must work with keyboard and touch.
- Do not fake precision. Round labels to the data's real precision.

## Responsive strategy

At narrow widths:
- drop grid dots before dropping the trace;
- shorten axis labels, keep units;
- reduce the aspect ratio rather than squeezing characters below legibility;
- move annotations into a caption list;
- replace a complex schematic with a simplified three-node version plus a link/detail.

## Self-check

- Can you explain what every mark means?
- Does the graphic change if the data changes?
- Is the same information available without seeing it?
- Is there exactly one primary device?
- Does it still read at 390px?
- Would it look at home in a gallery catalogue, or only in a hacker movie?
