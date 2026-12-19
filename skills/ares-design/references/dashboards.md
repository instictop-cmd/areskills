# Dashboards and data interfaces

A dashboard is a task surface, not a marketing page with charts.

## Start with the decision

Write one sentence: *After looking at this screen, the user should be able to ______.*

Then identify:
- **The question** they arrive with.
- **The answer** that resolves it fastest.
- **The evidence** that makes the answer trustworthy.
- **The controls** that change the question.
- **The next action** the answer enables.

If a section does not support one of those, it is decoration.

## Layout

A useful default for an operations tool:

```text
┌ context / product ───────────────────────────── status ┐
├ rail or filters ─┬ answer strip (hero value + trend)   ┤
│                  ├ evidence grid (plot | meter | log)  │
│                  ├ table / records                     │
│                  └ detail panel                        │
└───────────────────────────────────────────────────────┘
```

- Put filters next to the data they affect, and show the active filter set in plain language.
- Totals must reconcile after filtering. Never show a static total beside a filtered table.
- Keep units, time range, and data freshness visible.
- On mobile, turn the rail into a compact filter bar or sheet; the answer and evidence come first. Tables become prioritized rows with detail disclosure, not a squashed desktop grid.
- Density is a feature when hierarchy is clear. Use space between groups, not padding inside every cell.

## Visual hierarchy

1. **Answer:** one hero value or state, with unit, comparison, and as-of time.
2. **Evidence:** one primary plot or table supporting the answer.
3. **Secondary metrics:** smaller readouts, grouped by question.
4. **Controls:** filters, ranges, segments, search.
5. **System:** status, sync, help, metadata.

Do not give six metrics equal weight. Do not make every number a card. Do not put a marketing headline above the task.

## Choosing forms

| Question | Form |
|---|---|
| What is the current value? | Hero number + unit + trend |
| How far to a limit? | Segmented meter, gauge, threshold bar |
| How did it change? | Line/area plot with labelled time axis |
| What contributes to it? | Sorted horizontal bars or table |
| Where is it happening? | Map with accessible table fallback |
| What happened? | Ordered log with timestamps and severity |
| Which records need attention? | Dense table with filters and row detail |
| Is it healthy? | Status list with explicit words, not colour alone |

Vary forms across sections. Five identical cards are not a dashboard.

## Charts

- Label axes with units. Start bars at zero. Do not truncate a line axis without saying so.
- Use the signal for the primary series, ink for context, and patterns/shapes for additional series.
- Prefer direct labels over legends. If a legend is needed, make it interactive and keyboard accessible.
- Tooltips must work with keyboard and touch, and the same data must be reachable in a table or summary.
- Use `tabular-nums`; round to a meaningful precision.
- Annotate the one event that matters, not every point.
- Show empty, sparse, loading, and error states. No chart is a valid chart state with an explanation.
- Sample data is labelled `SAMPLE DATA` in the visible UI and in the document title if it is a demo.

## Tables

- Sticky header for long tables; right-align numbers, left-align text, keep units in the header.
- Sort state is visible and announced. Filters are reversible and show their count.
- Row actions are keyboard reachable and not hidden only behind hover.
- On narrow screens, keep the identifying columns and disclose the rest.
- Empty state explains why and what to do; error state preserves the query.
- Pagination or virtualisation for long lists; maintain focus when rows change.

## Controls

- Segmented ranges, date navigation, search, and selects should look like controls and behave natively.
- Active state uses one signal indicator, not a rainbow of pills.
- Debounce search but announce results. Keep the input value.
- Filter changes update the answer and evidence together. Show a pending state instead of stale numbers pretending to be current.

## States

- **Loading:** preserve layout; use a quiet placeholder or `[LOADING]` readout. No shimmer everywhere.
- **Empty:** say what would appear and the action that creates it.
- **Error:** what failed, what survived, how to retry. Keep filters.
- **Partial:** say which range or source is missing.
- **Dense:** test with the longest real labels and worst-case numbers, not lorem.

## Instrument details

The ARES plotter vocabulary is at home here, but every readout must be real: timestamps, ranges, units, sources, sample counts, thresholds. If a coordinate label is decorative, remove it.

## Review

- Can the user answer the core question without scrolling on a laptop?
- Do totals match after filters?
- Does every chart have a text path?
- Are statuses understandable without colour?
- Does it work at 390px with real labels?
- Is there exactly one primary signal per view?
- Are there real states, or only the happy path?
