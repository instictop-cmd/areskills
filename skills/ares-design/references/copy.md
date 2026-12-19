# Copy

Words are part of the design. Write them before the layout.

## Voice

Plain, specific, confident. Short sentences. Concrete nouns. No throat-clearing.

- Say what it is and what it does.
- Prefer the user's words over internal jargon.
- Use one metaphor only if it clarifies.
- Humour is optional and must never carry meaning.
- Do not overclaim. No "revolutionary", "seamless", "unleash", "elevate", "next-generation", "game-changing", "AI-powered" unless the power is specifically explained.

## Headlines

A headline is a promise or a tension, not a category label.

- Good: "Ship the dashboard, not the busywork."
- Bad: "Elevate your workflow with next-generation insights."
- Good: "Every mark means something."
- Bad: "Design. Reimagined."

Pair the headline with an explanation that adds information. Do not repeat it in different words.

## Interface copy

- Buttons: verb + object. "Run query", "Save changes", "Create invoice".
- Labels: the user's name for the thing. "Billing email", not "Email field 2".
- Errors: what happened, why if known, and the fix. "We couldn't reach the API. Check the endpoint and retry." Not "Something went wrong."
- Empty states: one sentence of what belongs here, one action. No paragraph of apology.
- Loading: honest and specific. "Fetching 3 sources" beats a spinner with no noun.
- Success: confirm the change and the next step. `[SAVED] 12:04` beats a vanishing toast.
- Numbers: include units, range, and time. "68.4 GB/s" not "68.4".

## Content discipline

- Never invent proof: no fake customers, quotes, logos, ratings, metrics, or feature claims.
- If the brief lacks copy, write plausible product copy but mark invented data clearly and avoid pretending it is verified.
- If the user's copy is awkward but meaningful, preserve the meaning and suggest a tighter edit. Do not silently change their claims.
- Keep one dominant message per section. If two ideas compete, split or cut.

## Microcopy for states

- **Filtered to zero:** "No records match `status: open` and `region: EU`. Clear one filter." Provide the clear action.
- **Partial data:** "Showing 30 of 124. Load all." Or explain why the rest is unavailable.
- **Permission:** "You need the Editor role to change this. Ask an admin or view the read-only log."
- **Destructive:** Name the object and the consequence. "Delete 14 invoices? This cannot be undone."
- **Offline:** "You're offline. Changes will sync when the connection returns." Only if that is actually implemented.

## Accessibility

- Link text makes sense out of context: "View the Q3 report", not "Click here".
- Headings form an outline; do not use heading styles for visual size alone.
- Alt text describes the purpose of the image, not its file name or every pixel. Decorative images get `alt=""`.
- Abbreviations are expanded on first use unless universally known.
- Avoid ableist or violent metaphors in ordinary product copy.

## Final pass

Read the page aloud. Cut every sentence that does not add a fact, a feeling, or a next step. The best line is often the one you delete.
