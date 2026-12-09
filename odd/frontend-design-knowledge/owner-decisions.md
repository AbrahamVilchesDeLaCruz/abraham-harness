# Owner decisions and inputs

Confirmed by the commissioning owner on 2026-12-09. These preferences belong to this commission. A consumer project supplies its own identity and evidence.

- Give content priority over decoration. Compose around intent. Keep useful information when simplifying a screen.
- Give space a grouping, emphasis or reading function. Set density for the usage frequency and job. Aim for evident hierarchy and continuity across screens.
- Favor intrinsic, fluid layouts, existing tokens and primitives. Avoid compensating for stacked spacing, wrappers or arbitrary heights with local overrides.
- Preserve the product's identity. Require explicit direction for rebranding. External examples inform a decision without granting rights to their assets.
- Inspect the running interface before visual approval. Functional and visual acceptance are separate decisions.

## DDR-001 — Spacing ownership

**Accepted.** Components own internal padding, parent layouts own separation between children, pages own section spacing. The observed failure was accumulation across these boundaries. Independent child margins and page-specific overrides were considered. Centralizing shared gaps makes rhythm predictable and requires checking existing compositions before removing margins. Validate with computed box-model values and narrow/wide captures.

## Inputs still needed by each project

Supply its brand assets and usage rights, token source, typography licenses, priority tasks, usage frequency and audience research. The owner can add licensed references and explain what they value in each. Preferred radii, shadow style, exact spacing, page density and performance budgets are undecided across projects. A conversion target requires a baseline, privacy-compatible instrumentation and the guardrail that would reject a harmful change.
