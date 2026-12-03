# Motion guidance

Use motion only when it explains a change, confirms an action or preserves continuity. If removing an animation loses no information, remove it.

- Animate `transform` and `opacity`; avoid animating layout properties.
- Keep durations short for frequent, small interactions and longer only for large, infrequent transitions. Take durations and easings from the project's motion tokens.
- Use ease-out for elements entering or responding to input; avoid linear motion except for continuous progress.
- Start entering elements from a near-final state (slight offset or scale), not from nothing or from far away.
- Do not animate things users trigger many times a day, such as keyboard-driven actions and list navigation.
- Honor `prefers-reduced-motion`: replace movement with an instant change or a plain fade. State must stay understandable without motion.
- Never block input or content behind an animation.

When Emil Kowalski's skills are available, use the capability that matches the task. Follow `design-sources.md` for scope and precedence.

| Motion task | Optional Emil skill |
|---|---|
| Refine press feedback or component interaction | `emil-design-eng` |
| Implement a new web transition or microinteraction | `animate` |
| Implement a drag, swipe or draggable sheet | `gestures` |
| Review changed motion or diagnose dropped frames | `review-animations` for critique, `animation-performance` for performance |
| Assess where motion would help or should be removed | `find-animation-opportunities` for exploration, `remove-animations` for simplification |
| Audit motion across a feature or app and prioritize fixes | `improve-animations` |

Verify the changed interaction in the running UI when possible. Check rapid repetition, interruption or reversal where applicable, plus the reduced-motion equivalent. Fold the findings into the same visual review as the rest of the change.
