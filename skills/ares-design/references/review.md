# Review

Use this before delivery and after any significant redesign. Fix the biggest problem first.

## Objective checks

### Structure and content
- [ ] One `<h1>`; headings form a logical outline.
- [ ] Landmarks: header, nav with a name, main, footer.
- [ ] The offer and next action are clear in three seconds.
- [ ] No lorem ipsum, placeholder names, or invented proof.
- [ ] Sample data is labelled.
- [ ] Every link goes somewhere real or is clearly marked as a demo.
- [ ] Forms have visible labels, helper text, and specific errors.

### Responsive
- [ ] No horizontal page scroll at 320, 390, 768, 1024, 1440.
- [ ] Text remains readable at 200% zoom; no clipped or overlapping content.
- [ ] Tables, plots, and ASCII simplify rather than squeeze.
- [ ] Tap targets at least 44×44px.
- [ ] Longest real labels and numbers are tested.

### Accessibility
- [ ] Contrast 4.5:1 for normal text, 3:1 for large text and meaningful UI boundaries.
- [ ] Focus visible on every interactive element; tab order logical.
- [ ] Keyboard reaches all controls; Escape closes overlays; focus returns.
- [ ] Images have appropriate alt; decorative marks are hidden.
- [ ] Charts have a text or table alternative; state is not colour-only.
- [ ] `prefers-reduced-motion` removes optional movement.
- [ ] No autoplay audio; video has controls.
- [ ] Language and direction are correct.

### Behaviour
- [ ] All interactive states: hover, focus, active, disabled, loading, empty, error.
- [ ] Filters update totals and evidence; no stale values.
- [ ] Rapid interactions settle in the correct final state.
- [ ] No console errors or failed network requests.
- [ ] No unintended external requests.

### Performance
- [ ] Images and embeds reserve space.
- [ ] Fonts are intentional and licensed.
- [ ] No giant library for a small effect.
- [ ] LCP image is not lazy-loaded.

## Taste checks

- [ ] **Squint test:** is the hierarchy obvious at 25%?
- [ ] **Screenshot test:** is one composition or graphic idea recognisable without reading?
- [ ] **Subtract test:** what can be removed without losing meaning? Remove it.
- [ ] Exactly one signal accent per view.
- [ ] Exactly one deliberate rule break.
- [ ] One primary plotter device, and every mark means something.
- [ ] One entrance family, one feedback family, and nothing perpetual.
- [ ] No generic AI tells: purple-blue glow, glass card grid, three equal feature cards, emoji icons, centred template hero, badge soup, pill everything.
- [ ] The design is specific to this subject; swap the logo and it would not still work.
- [ ] Editorial moments use type contrast, not decorative italics everywhere.
- [ ] Mono uppercase labels appear only where they carry instrument meaning.
- [ ] Density is varied across sections; not five identical blocks.
- [ ] Spacing communicates grouping without leaning on dividers.

## Score the page

Rate each 1-5 and fix anything below 4:

| Dimension | Question |
|---|---|
| Point of view | Does it commit to an idea? |
| Hierarchy | Is the one thing obvious? |
| Specificity | Could this belong to another product unchanged? |
| Craft | Are type, spacing, alignment, and edges exact? |
| Function | Can the user do the job easily? |
| Accessibility | Can everyone use it? |
| Restraint | Is anything decorative, noisy, or unearned? |
| Responsiveness | Does it hold up at phone and zoom? |

## Report

When delivering, state:
- what was built or changed;
- which checks actually ran and their results;
- what is sample data or a placeholder;
- what remains unverified or out of scope.

Never claim a browser, contrast, or accessibility check you did not run.
