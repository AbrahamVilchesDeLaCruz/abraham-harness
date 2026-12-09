# Visual critique loop

Run this loop for every new or restyled screen. Impeccable can help critique the captures. For a Hallmark build, use its rendered lint output in the same round. Include findings from a focused motion review when the change affects motion. Verify each finding on the rendered UI and reuse captures that show the required states and widths.

## 1. Capture

- Render the real screen with representative content (long labels, many items, empty and error states).
- Capture narrow (about 375px), medium (about 768px) and wide (about 1280px) widths, full page, not only the first viewport.
- Open every capture and look at it. If no browser or screenshot tool exists, stop the loop and report `visual inspection not run: <reason>`. Never describe a screen you did not see.

## 2. Critique

Write findings against the captures, each tied to a place on screen. Judge:

| Lens | Ask |
|---|---|
| Focal point | Does the eye land on the one intended thing within a second? |
| Hierarchy | Are there three or fewer emphasis levels, and do size, weight and contrast agree? |
| Rhythm | Do gaps vary by meaning (label/value, control group, section) rather than being uniform? |
| Typography | Are roles distinct, line lengths readable, metadata subordinate but legible? |
| Composition | Is it expressive of the product, or a familiar template filled with cards? |
| Surfaces | Are containers, borders, shadows and radii earning their place? |
| Content | Is every string and image real and specific, with no filler? |
| Responsiveness | Any overflow, clipping, awkward wraps or cramped targets at any width? |

Common tells of unfinished work: equal-weight sections, everything in a card, nested containers, repeated pill badges, decorative gradients, icon tiles with no meaning, centered everything, low-contrast metadata, and one gap value used everywhere.

## 3. Fix and repeat

- Fix the highest-impact findings first, using existing tokens. Recapture and re-critique.
- At most three rounds per review cycle. Stop earlier when a round finds nothing meaningful. The cap bounds iteration. Hitting it leaves unresolved visual defects open and an unverified visual gate pending.
- Report remaining findings and distinguish visual, functional and accessibility outcomes. An aesthetic improvement cannot waive a keyboard or contrast failure.

## 4. Report

State the rounds run, the widths captured, the findings fixed, the findings left open, and any lens you could not judge.

For an independent audit, pass the task, acceptance criteria, route, representative data and capture locations to the reviewer using `client-visual-audit`. Distinguish the author's iteration from the reviewer's findings. Reuse evidence when its build, viewport and state still match. Consult [the antipattern field guide](antipatterns.md) when a symptom needs a cause or a justified exception.
