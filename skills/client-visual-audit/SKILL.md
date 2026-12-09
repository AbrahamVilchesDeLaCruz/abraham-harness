---
name: client-visual-audit
description: "Trigger: When a rendered frontend needs evidence-based visual criticism, a release quality gate, or a controlled before-and-after evaluation of a design workflow."
license: Apache-2.0
metadata:
  author: AbrahamVilchesDeLaCruz
  version: "1.0"
---

## Activation Contract

Review the running surface as an independent visual critic. Use the user’s task, approved identity and reference captures as the brief. Audit the existing work before proposing a correction. For a small fix inspect the affected view and adjacent breakpoints; expand coverage with the change’s impact.

## Hard Rules

- Capture route, state, viewport, build identity and relevant input mode. Read the actual pixels. DOM dimensions identify geometry; the screenshot establishes where the effect occurs.
- For an observation label the evidence **verified**, **hypothesis**, **preference** or **opportunity**. Anchor it to a specific region and explain its effect on the task. Reproduce suspected defects before rating them as verified.
- Evaluate the complete screen at narrow, medium and wide widths. Compare before and after at the same viewport and state. Include interactions, keyboard focus, large content and failure states where relevant.
- Preserve approved typography, assets, colors and voice. Explain why intentional empty space, asymmetry or an unconventional composition serves or interferes with this task.
- Keep the critique independent of the implementer. Use a fresh reviewer for material changes. Mark self-review explicitly if an independent critic is unavailable.
- When browser access fails, report **visual validation pending**, retain any source-level evidence and identify the specific rendered check still needed.

## Decision Gates

| Situation | Decision |
|---|---|
| A task is blocked, content is clipped, keyboard access is lost, or an approved brand is replaced | Hold the candidate and attach reproducible evidence |
| A small visual discrepancy has no established impact | Record the preference or opportunity with its rationale |
| Available evidence omits a meaningful state or viewport | Keep that gate pending and name the missing capture |
| Comparing two workflow versions | Freeze the brief and inputs and use blinded independent review |

## Execution Steps

1. Collect the [review brief and finding record](assets/review-record.md). Start with the first viewport, then examine the full page and key transitions.
2. Use the [visual rubric and gate](references/critic.md). Compare relevant examples from the [annotated library](references/library.md).
3. Identify the smallest correction that addresses the observed cause. Agree on a measurable or observable acceptance condition.
4. Recapture the candidate and check nearby widths and states. Record the independent verdict and unresolved work.
5. For a workflow experiment, follow the [benchmark protocol](references/benchmark.md). Reviewers receive blinded screenshots and the brief.

## Output Contract

Deliver prioritized findings with evidence, task impact, correction and retest. Record route coverage, strength of evidence, regressions, meaningful successes, and a pass, hold or pending verdict. Keep subjective ratings distinct from measured changes.

## References

- [Visual critique and release gate](references/critic.md)
- [Local reference collection](references/library.md)
- [Fixture calibration and blind evaluation](references/benchmark.md)
- [Manual reference intake](assets/reference-intake.md)
