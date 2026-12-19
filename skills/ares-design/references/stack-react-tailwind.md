# React and Tailwind

Keep the design system in tokens and semantic components, not in a pile of utility strings.

## Structure

- Detect the project's React version, router, package manager, and Tailwind version before writing.
- Follow existing conventions: file naming, imports, component library, data fetching.
- If Tailwind v4, use CSS-first `@theme` tokens; if v3, extend `tailwind.config`.
- Put ARES semantics into the project's token layer, then map existing brand tokens onto them. Do not create a parallel design system.

## Tokens with Tailwind v4

```css
@import "tailwindcss";

@theme {
  --color-canvas: #080807;
  --color-surface: #0f0f0d;
  --color-ink: #f0eee4;
  --color-ink-muted: #b0aea2;
  --color-rule: #262622;
  --color-signal: #ff5a36;
  --font-sans: "Instrument Sans", system-ui, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
  --spacing: 0.25rem;
}

[data-theme="bone"] {
  --color-canvas: #f2efe5;
  --color-surface: #faf8f0;
  --color-ink: #191814;
  --color-ink-muted: #56544c;
  --color-rule: #d8d3c5;
  --color-signal: #b92a0b;
}
```

Use `bg-canvas text-ink border-rule` and semantic component classes. Avoid raw hex in JSX.

## Components

```jsx
export function Button({ children, variant = "solid", ...props }) {
  return (
    <button className={`ares-button ares-button--${variant}`} {...props}>
      {children}
    </button>
  );
}
```

- One component owns its states. Do not reimplement focus/hover per page.
- Pass `className` through intentionally; do not let pages override anatomy with forty utilities.
- Use `clsx`/`cva` only if already present or genuinely needed.
- Keep icons as one monoline set, `aria-hidden` when decorative.
- Prefer native `<dialog>` via a portal for modals, with focus management.
- Use `useId` for label/description wiring.

## Data display

- Charts as inline SVG or the project's existing library. If using Recharts/visx, keep the visual language in shared chart primitives.
- Tables are real `<table>`; do not build grids out of divs.
- Virtualise long lists only if the project has a library, and keep focus stable.
- Use `Intl.NumberFormat` for numbers, currencies, and compact notation; keep units explicit.
- Sample data lives in a clearly named fixture and is labelled in the UI.

## Motion in React

- CSS transitions for state; WAAPI or a small hook for reveal-once.
- Respect reduced motion in the hook, not only in CSS.
- No Framer Motion by default. If the project already uses it, one motif maximum and no layout-thrashing props.
- Avoid animating on every state re-render. Key the one transition that means something.

## Accessibility

- Buttons vs links: action vs navigation.
- Focus return after dialogs and route changes.
- Announce async results with live regions; don't rely on visual change.
- Error messages linked with `aria-describedby`; invalid fields `aria-invalid`.
- Keyboard support for custom widgets, or use a headless accessible primitive already in the project.
- Test with the app's real data, longest labels, and 200% zoom.

## Performance

- Avoid client components for static content in frameworks like Next.js.
- Reserve chart/image dimensions. Use `next/font` or the project's font pipeline.
- Keep motion and plot code off the critical path.
- Don't import a whole icon or chart library for one glyph.
