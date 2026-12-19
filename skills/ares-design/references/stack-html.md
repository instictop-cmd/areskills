# HTML, CSS, and vanilla JS

Use semantic HTML first, then CSS, then the smallest JavaScript that makes it work.

## Document

```html
<!doctype html>
<html lang="en" data-theme="carbon" data-signal="vermilion" data-motion="mechanical">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Specific page title</title>
  <meta name="description" content="One clear sentence.">
  <link rel="stylesheet" href="tokens.css">
  <link rel="stylesheet" href="styles.css">
  <script src="app.js" defer></script>
</head>
<body>...</body>
</html>
```

- One `<h1>`, a logical heading outline, `<main>`, `<header>`, `<nav aria-label>`, `<footer>`.
- Skip link to `#main`.
- Set `lang` from the content; support `dir="rtl"` when the brief requires it.
- Inline critical tokens or a small critical stylesheet only if there is a measured reason.

## CSS

- Mobile-first or content-first, not desktop-shrunk.
- Use custom properties for theme, signal, type, space, and motion.
- Use `clamp()` for fluid display type and section space, with sensible min/max.
- Flex for one-dimensional groups; Grid for two-dimensional composition.
- `minmax(0, 1fr)` for grids that contain long text.
- `overflow-wrap: anywhere` only for long unbroken identifiers; do not use it to mask a bad layout.
- `text-wrap: balance` on headings, `pretty` on prose where available.
- Keep specificity flat. Avoid `!important` except for genuine user preferences (`reduced-motion`).
- No CSS frameworks unless the project already uses one.

## Fonts

Bundle or self-host. Do not add a third-party font request silently. If using ARES fonts, copy the woff2 files and their OFL licenses, and declare `font-display: swap`. Preload only the one or two faces used above the fold.

## JavaScript

- Progressive enhancement: navigation, forms, and content work without JS where practical.
- Event delegation for lists; no global listeners per card.
- `IntersectionObserver` for reveal-once, with a fallback that leaves content visible.
- `matchMedia('(prefers-reduced-motion: reduce)')` before any motion logic.
- Preserve focus and input on re-render. Announce async changes with a polite live region.
- No charting or animation library by default. Use SVG and small helpers.
- Clean up observers, timers, and listeners when views are replaced.

## Accessibility checklist

- Contrast: 4.5:1 for normal text, 3:1 for large text and UI boundaries that convey state.
- Visible focus; logical tab order; no keyboard traps.
- Touch targets 44×44px.
- Labels, descriptions, and error messages tied to inputs.
- Tables with headers; charts with text alternatives.
- Images with correct alt; decorative marks `aria-hidden`.
- `prefers-reduced-motion`, zoom to 200%, and reflow at 320px.
- No autoplaying media with sound.

## Performance

- Reserve dimensions for images, embeds, and plots.
- Lazy-load below-the-fold images; no lazy-loading of the LCP image.
- Use system font fallbacks with similar metrics if fonts are optional.
- Prefer inline SVG for small marks; avoid giant icon fonts.
- Keep JS under a few KB for a static page unless the interaction requires more.

## File layout for a generated page

```text
project/
├── index.html
├── styles.css
├── app.js            # only if needed
├── tokens.css        # copied/adapted from ARES
└── assets/
    ├── fonts/
    └── images/
```

Do not scatter six experimental stylesheets. One system, one page stylesheet, one optional script.
