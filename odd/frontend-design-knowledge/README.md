# Frontend knowledge and evaluation

The commissioning request covers both implementation craft and the ability to assess that craft independently. The deliverable is an authoring and review system for existing project identities. A visual defect needs observable evidence. A design hypothesis needs a test. Keep both separate from owner preferences.

## Inventory and routing

Inventory compared the shared source at 491c75f, its project installation, local optional skill headers and the UI/UX agent assignments. Generated installations are downstream consumers. This table records the previous remit, overlap and resulting owner.

| Source skill or adapter | Activation and existing responsibility | Gap or overlap resolved |
|---|---|---|
| client-ui-design | Screen, component appearance, layout, motion or visual review. Already covers brand handoffs, visual craft and an iterative capture loop. | Evolve as the composition owner. Put detailed layout, typography and perceptual examples behind references. Independent judgment belongs to client-visual-audit. |
| client-ux | Journey, forms, interaction, navigation and recovery. Has task and state matrices. | Extend with conditional UX heuristics, choice and research. Product outcomes need evidence; an ease-of-use impression is insufficient to claim conversion. |
| client-branding | Missing identity or requested change to tokens/brand. | Evolve as system owner. Preserve existing identity; a missing file path can be an established inline/theme system. Do not initialize a new brand automatically. |
| client-accessibility | Implement or review semantics, keyboard, contrast, zoom and AT. | Retain specialist ownership. Route visual review findings to manual and automated checks; distinguish usability targets from WCAG exceptions. |
| client-container-presentational, client-pods | Component contracts, placement and separation from state/infrastructure. | Retain. A layout primitive need not introduce a new pod. Reuse an existing component contract before adding a variant. |
| client-hooks, client-query, client-api | Local interaction logic, remote state and data mapping respectively. | Retain. When a flow fails in loading, error or recovery, use the matching owner. These skills do not choose a product's visual direction. |
| client-testing, stack-vitest | Test layers, critical flows, browser inspection. | Retain for behavioral regression. Pair measured geometry with independent visual review. |
| stack-react | Framework translation of concept rules. | Add a mapping for rendered audit. Keep framework imports and implementation details out of portable concept entries. |
| factory-workflow, plan-phase-implement, tdd-workflow, pr-evidence | Coordinate review roles, execute scoped work, require behavioral evidence, publish review evidence. | Preserve gates and reviewers. Route the existing independent UI reviewer through the specialist rubric. Reuse actual captures in a PR. |
| project-bootstrap, skill-creator, skill-sync, harness-update | Templates, registration, installation and refresh. | Add optional design documents and register the specialist in source templates. Keep installation opt-in. |
| Hallmark, Impeccable, Emil Design Engineering | Optional project direction, broad critique and motion craft. | Keep optional under the project identity. A style preference from an external skill cannot override user research or approved branding. |
| animate, gestures, animation-performance, find-animation-opportunities, improve-animations, review-animations, remove-animations | Motion implementation, gesture ergonomics, performance and motion review. | Use only for a relevant motion decision. They do not all activate together on a static screen. |
| archify, imagegen, Sites | Architecture diagrams, asset creation/editing and hosted site creation. | Adjacent production capabilities. An illustration, diagram or generated site does not validate the target application's layout. |
| Project design brief, public route contracts, component library and template-specific rules | Project-specific knowledge and constraints. | Keep names, identity, screenshots and measurements in the consuming project. |

## Entry points

- **Author** — start with the task and system; use client-ux for a flow or decision, client-ui-design for the screen, client-branding if the system needs work, and client-accessibility for interaction. Read the relevant reference only. The existing builder and stack retain control of the implementation.
- **Critic** — activate client-visual-audit to inspect a rendered baseline or review an implementation. The independent UI reviewer receives the task, permitted identity, capture conditions and routes. Record their first-read assessment before showing the author's rationale. The UX reviewer checks the complete journey.
- **Evaluate** — use the corpus in [client-visual-audit](../../skills/client-visual-audit/). Compare identical inputs and resource budgets across versions, and keep measured regressions alongside human judgments.
- **Maintain** — [source research](external-research.md), [knowledge provenance](sources.md), [tooling inventory](tooling.md), [owner preferences and spacing decision](owner-decisions.md), and [fillable documents](../../skills/project-bootstrap/assets/design-documents/).
- **Validate a real project** — archive the route inventory, revisions, screenshots, findings and limits in that project's docs. Only publish or redistribute media with permission for the chosen audience.

## Delivery and falsifiability

A reusable rule should predict something a reviewer can check on the running interface. For example, identify which element owns the gap between a heading and a results list, change one source of separation on an evaluation copy, and remeasure the first result and tap area. A narrower viewport, longer title, or empty state can invalidate the improvement. Treat user success, conversion, retention and perceived quality as distinct outcomes. Measuring geometry proves none of the other three by itself.

## Transfer exercises

| Product and user job | Composition and decision to test | Evidence that could overturn it |
|---|---|---|
| SaaS onboarding: publish a first product | Expose the next required input and preview the outcome. Delay optional configuration until after first success. | Novices cannot find a dependency, or experts repeatedly revisit the previous step. |
| CRM: identify the next account to call | Align status, next action and due date in scan-friendly rows; reveal full account notes on demand. | Status requires frequent cross-row comparison but collapses at the user's normal zoom. |
| ERP / management: approve an order exception | Keep reference, variance and decision together, with a persistent explanation and reversible draft. | Keyboard navigation crosses unrelated fields; important variance is hidden on smaller devices. |
| Dashboard: diagnose a change in orders | Lead with the change, timeframe and reference value. Align a chart and the underlying values. | The visual suggests a trend without an honest scale or meaningful comparison period. |
| Commerce: compare eligible products | Establish a consistent image frame and align comparable facts; reserve the main action for the next buying decision. | Sold-out and available items look equivalent, or key attributes disappear with long names. |
| Editorial platform: choose reading material | Give the cover and editorial criteria visual priority; constrain prose width and keep related samples in reach. | Cover crops remove distinguishing content or buying options overshadow evaluation. |
| Landing page: assess a service | Lead with the offer, relevant proof and next step. Use genuine, attributable evidence. | A short viewport hides the actual offer, or a stronger CTA increases accidental submissions. |
| Mobile application: recover an interrupted task | Preserve form values, make status visible on return, and keep the main action reachable with the keyboard open. | A sticky control hides the focused input in landscape or with larger text. |
| Internal tool: reconcile many exceptions daily | Allow compact, consistent rows, recognizable shortcuts and visible batch selection with undo. | Operators make more selection errors or touch-only colleagues lose access to a batch action. |

## Observed calibration

A separate visual critic inspected a packet with randomized anonymous treatment labels, the task, and three viewport widths. Across 13 known defect/correction pairs the corrected rendering received a higher mean rubric score in all 13. Mean scores were 2.54 and 3.15 on the 0–4 scale. The [frozen report](blind-calibration.json) preserves 338 axis scores and the viewport-specific reasoning, including what static images could not establish. The screenshot corpus and tests ship with the skill. This is one critic and one constructed corpus. It establishes sensitivity to the seeded issues. It does not measure a gain in real implementation quality from giving an agent this skill. Time, billed tokens and cost of comparative agent runs are unmeasured.
