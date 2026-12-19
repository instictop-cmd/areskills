# Motion

Motion must behave like a mechanism: it responds, it doesn't perform.

## Levels

- **Still** (`data-motion="still"`) — no optional animation. Hover and focus may change colour or border instantly. Use for print-like pages, dense dashboards, and any brief that asks for calm.
- **Mechanical** (default) — one entrance family and one feedback family. State changes 140-180ms; one entrance 320-460ms; data transitions 240ms. This is enough for most pages.
- **Directed** — Mechanical plus at most one purposeful scroll-linked or sequenced moment that explains the subject. Use only when the narrative genuinely benefits (a process revealed in order, a plot drawing once, a product assembly).

The level is a ceiling, not a quota. Fewer motifs is usually better.

## Allowed motifs

Choose at most:
- **Settle:** opacity plus transform of no more than 8px, once, on the opening or one section group.
- **Rule draw:** a single 1px rule scaling from 0 to 1 on entry.
- **Clip reveal:** a single image or plot revealing through a clip path tied to its content.
- **Signal tick:** an active indicator moving between states with transform, 180ms.
- **Readout:** a number or bar transitioning to a new value, 240ms, only after a real state change.
- **Press:** 1px translate or border inversion on pointer/touch, 90-140ms.
- **Glyph resolve:** a short one-time character resolve on a plotter hero, 300-400ms, disabled under reduced motion.
- **Draw-once:** an SVG path drawing once when its section first enters.

## Prohibited

- Parallax, scroll-jacking, pinned sections as a default, horizontal scroll hijacking.
- Infinite loops, marquees, pulsing glows, floating blobs, blinking cursors outside a real input.
- Magnetic buttons, custom cursors that replace the system cursor, tilt-on-hover cards.
- Blur-in, bounce, elastic, or spring easing on UI.
- Fade-up on every card, heading, and paragraph. Stagger everything and nothing reads as intentional.
- Animating width, height, top, left, or layout properties when transform/opacity would do.
- Animating a number that is not real, or counting up to a fake statistic.
- Autoplay video with sound; motion that ignores `prefers-reduced-motion`.

## Implementation

- CSS transitions first. Use WAAPI or `IntersectionObserver` when needed.
- No animation library unless the project already has one and the one moment justifies it.
- Respect `prefers-reduced-motion: reduce`: remove transforms, clips, and sequences; keep instant state changes.
- Keep focus and content available before, during, and after the animation. Never animate something into an inaccessible state.
- Cancel or settle rapidly interrupted animations in the final semantic state.
- Animate only elements that are visible; don't leave hidden content dependent on an observer that may never fire.
- Use `will-change` sparingly and remove it after the animation.

## Timing tokens

```css
--duration-instant: 90ms;
--duration-micro: 140ms;
--duration-short: 180ms;
--duration-medium: 300ms;
--duration-long: 460ms;
--ease-mechanical: cubic-bezier(0.2, 0.7, 0.2, 1);
```

## Self-check

- Does the motion explain state, hierarchy, or sequence?
- Would the page be just as clear with it removed? If yes, remove it.
- Is there exactly one entrance family?
- Does it stop?
- Does it respect reduced motion, keyboard focus, and interrupted states?
- Does it feel like a switch, a gauge, or a sheet of paper, rather than a slot machine?
