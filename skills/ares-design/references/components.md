# Components

Components are grammar. Keep their anatomy consistent and their states honest.

## Global rules

- Every interactive element has default, hover, focus-visible, active, disabled, and (where relevant) loading/error states.
- Focus is never removed. Use a 2px signal outline with 2-3px offset, or an equivalent high-contrast indicator.
- Pointer targets are at least 44×44px on touch. Small visual controls can have larger hit areas.
- Use native elements first: `button`, `a`, `input`, `select`, `details`, `dialog`. Add ARIA only when semantics cannot be expressed natively.
- Icon-only controls need an accessible name. Decorative icons are hidden.
- Text must not be the only carrier of state. Pair colour with a word, shape, or icon.
- No hover-only information on touch.

## Buttons

| Kind | Surface | Text | Use |
|---|---|---|---|
| Solid | Ink (or signal at the one primary moment) | Canvas | The single main action |
| Outline | Transparent, 1px rule-strong | Ink | Secondary action |
| Ghost | Transparent | Ink-muted → ink on hover | Tertiary, toolbars |
| Destructive | Transparent with danger rule | Danger | Irreversible action; confirm |

- Mono uppercase at 9-11px for instrument contexts; sentence case sans for editorial contexts. Do not mix both in one group.
- Radius 0-2px by default. Pill only for a deliberate singular action or switch.
- Labels are verbs: "Run query", not "Submit". Loading replaces the label with an honest state and preserves width.
- Disabled controls still explain why, nearby.

## Links

- Body links are underlined or clearly differentiated, not colour alone.
- Navigation links may be plain, but hover/focus must be visible.
- External links indicate destination when it is not obvious. `target="_blank"` only with a reason, plus an accessible warning.

## Inputs

- Label above, always visible. Placeholder is an example, never the label.
- Helper text below before the error; error below in danger colour with a specific fix.
- Preserve values on error and on navigation where possible.
- Use the correct `type`, `autocomplete`, and `inputmode`.
- Search: debounce, announce results, clear button with a label, Escape clears only when appropriate.
- Textareas resize sensibly; no fixed height that clips content.

## Selects and comboboxes

- Native `select` unless search or multi-select is genuinely needed.
- Custom combobox follows the ARIA combobox pattern: keyboard navigation, typeahead, Escape, focus return.
- The selected value stays visible; the menu opens adjacent to the control.
- Long option lists get search, not a 400-item dropdown.

## Checkboxes, radios, switches

- Checkbox for independent choices, radio for one of a set, switch for an immediate on/off setting.
- Label is clickable; the control has a 44px hit area.
- Switch state is announced, not implied only by position or colour.
- Do not use a switch for a form choice that requires a submit.

## Segmented controls

- Two to four segments, one selected, visible focus.
- Use for changing a view or range, not for navigation between pages.
- Selected state is an inversion or a signal indicator, not a rainbow.
- Arrow keys move selection when implemented as a radiogroup.

## Tags and badges

- Tags label or filter; badges carry a count or status.
- Keep one shape language. Don't mix five pill variants on one row.
- A status badge includes a word, not just a coloured dot.
- Interactive chips have button semantics, focus, and pressed state.
- Long collections wrap or use an operable "+n" disclosure with access to all values.

## Tables

- Real `<table>` with `<caption>` or an accessible name, `<th scope>`.
- Numbers right, text left, header units.
- Sortable headers are buttons with `aria-sort`.
- Row selection uses checkboxes with labels; bulk actions appear near the table.
- Sticky headers, not sticky first columns by default.
- Long content truncates with an accessible full-value path, not `text-overflow` alone.

## Navigation

- One primary navigation, clear current page (`aria-current="page"`).
- Mobile: a compact menu in the header or bottom bar with at most five destinations. Never hide navigation behind a hover-only control.
- Back behaviour is predictable; deep links restore state.
- Breadcrumbs for hierarchy, not decoration.

## Dialogs, sheets, popovers

- Use `<dialog>` or a proper modal pattern with focus trap, Escape, labelled title, and focus return.
- Backdrop contrast, no blur as a crutch.
- Bottom sheets on mobile: visible handle, drag optional, close button always available.
- Popovers are non-modal, close on outside click/Escape, and keep focus logical.
- Never put essential information only in a toast. Use inline status near the trigger.

## Feedback and state patterns

- **Inline status:** `[SAVED]`, `[QUEUED]`, `[ERROR: RATE LIMIT]` in mono near the action. This is the ARES default.
- **Progress:** real progress with a label and value; indeterminate uses a quiet mechanical indicator, not a spinner tornado.
- **Skeletons:** only when layout is stable and loading is likely long. Never shimmer every block.
- **Empty:** what this area is, why it is empty, and the action that fills it. No mascot.
- **Error:** what failed, what survived, what to do next, and a retry that keeps context.
- **Disabled:** reduce contrast, keep the label readable, explain the prerequisite.
- **Success:** a persistent state or clear next action, not confetti.

## Overlays and layering

Flat by default. Separate layers with background contrast and a 1px rule. Modal backdrops can dim the page; dialogs do not float on decorative shadows. Keep z-index tokens in `tokens.css`.

## Motion in components

Use the motion budget. State transitions are 140-180ms. Do not animate every component independently; one feedback family across the page. Honour reduced motion.
