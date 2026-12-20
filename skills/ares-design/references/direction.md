# Direction

The first design decision is not a colour or a font. It is what the page is for and what it should feel like when it is right.

## Read the brief like a designer

Extract, without inventing:

- **Subject:** what the thing actually is, in concrete nouns.
- **Audience:** who arrives, what they know, what they need.
- **Job:** the one decision or action the page supports.
- **Material:** supplied copy, images, data, logo, type, product facts.
- **Constraints:** existing brand, stack, accessibility, tone, locale, length.
- **Tension:** what makes this subject different from its obvious competitors.

If something essential is missing, ask one blocking question rather than filling the gap with fiction. If it is not blocking, choose a defensible default, state it, and proceed.

## Write the thesis

A good thesis is specific and visual:

> A field notebook for satellite engineers: precise, annotated, mostly paper, with one live orbital trace as the only moving thing.

A bad thesis is a style label:

> Modern, clean, minimal, premium.

The thesis should imply a hierarchy, a material, and a behaviour. It should also imply what to leave out.

## Pick the expression

### Editorial
Asymmetric compositions, strong type contrast, generous space, one serif or italic accent, quiet rules. The page reads like a printed object. Best for portfolios, studios, launches, stories, campaigns, and product pages where the product needs a voice.

Default dials: density 3 / variance 7 / plotter 3 / motion mechanical.

### Instrument
Task surface first: context, answer, evidence, controls. Compact mono readouts, segmented meters, plots, tables, and status. Best for dashboards, developer tools, operations, finance, admin, and data products.

Default dials: density 7 / variance 3 / plotter 4 / motion mechanical.

### Poster
Few elements at extreme scale, one loud signal field, one graphic device, essential detail only. Best for events, drops, announcements, covers, and campaign pages.

Default dials: density 2 / variance 8 / plotter 5 / motion mechanical.

### Index
Ordered lists, catalogues, coordinates, hover or focus previews, crisp metadata. Best for docs, archives, case-study indexes, changelogs, and reference tools.

Default dials: density 5 / variance 2 / plotter 3 / motion mechanical.

Blends are allowed. Name the dominant expression and the supporting one, for example `Instrument with an Editorial opening`. Do not alternate expressions section by section; that produces a collage, not a composition.

## The dials

- **Density 1-10:** how much information per screen. Anchors: 1 = one statement per viewport; 4 = editorial spread; 6 = product page; 8 = operations console; 10 = trading terminal. Raise density by improving structure, not by shrinking type below legibility.
- **Variance 1-10:** how far the composition departs from a centred, even grid. Anchors: 1 = strict table/archive; 3 = dashboard; 5 = editorial page; 7 = poster-led landing page; 10 = one legible asymmetry per section. Above 7, the page must still scan in order.
- **Plotter 0-10:** how much graphic measurement appears. Anchors: 0 = pure type and plane; 2 = one ruler or coordinate mark; 4 = one purposeful device; 6 = a graphic-led hero; 8 = instrument-heavy surface; 10 = the graphic is the page. Above 6, remove something else.
- **Motion still | mechanical | directed:** see `motion.md`. Mechanical is the default and is usually enough.

## Mode and signal

Choose **Carbon** when the subject is a tool, a live system, a night event, a developer product, or when the content is data that benefits from luminous contrast. Choose **Bone** when the subject is editorial, physical, human, print-like, or when the content needs to feel like a document. Neither is more premium.

Choose a signal from the subject's material: a colour in an image, a product, a place, or a semantic need. Use `recipes.json` for the eight curated options. One signal per view. If the brief already has a brand colour, use it as the signal and keep ARES's neutral structure; do not override an existing identity with a house colour.

## Composition recipes

### Editorial opening
1. Small orienting index or kicker with real meaning.
2. One oversized headline, often two lines with a change of type voice.
3. A short, plain explanation in a narrow measure.
4. One action, then one evidence image/diagram/number.
5. A vast pause before the next section.

### Instrument answer
1. Context rail or title with time/range.
2. The answer: one hero number or state with unit and trend.
3. Evidence: plot, meter, table, or log directly beneath.
4. Controls adjacent to what they change.
5. Secondary detail grouped, not carded into oblivion.

### Poster field
1. One statement at extreme scale.
2. One graphic field derived from the subject.
3. Essential time/place/action block at the edge.
4. Nothing else competing.

### Index spread
1. Sticky context or legend.
2. Ordered rows with a consistent metadata grammar.
3. Detail on demand, keyboard accessible.
4. A quiet visual signal for the active row.

## The rule break

Every screen gets exactly one deliberate break: an oversized numeral among small labels, a serif line in a mono world, a circular gauge among rectangles, a single red mark on a monochrome page, a bleed image in a bordered grid.

One break is design. Two is noise. Zero is a template.

## Choosing a moment

The moment should be the most meaningful thing on the page, not the weirdest. It might be:

- the one live number in a dashboard;
- an ASCII schematic that explains a process;
- a product screenshot that breaks the column;
- a headline set in a contrasting voice;
- a plot that draws itself once when it enters;
- a colour field that carries the only image on the page.

If the moment could be moved to another project unchanged, it is decoration. Replace it with something specific.
