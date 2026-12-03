# Optional design sources and tools

Start with the approved brief or prototype, current brand and tokens, existing screens, and real product content. Give any external skill the target surface, user task, fixed design decisions, and permitted scope. The project's accessibility requirements, pod boundaries, component APIs and verification policy apply throughout. Use skills and tools discoverable in the current runtime. If one is unavailable, continue with the harness's own design, motion and critique references.

| Source | Useful for | Handoff rule |
|---|---|---|
| Hallmark | Visual direction for a new landing page or standalone site. Explicit Hallmark redesigns and audits | Use the brief and existing design system as inputs. Where a brand already exists, keep its approved tokens and use Hallmark's custom direction if a catalog theme would change them. Carry accepted layout and imagery decisions into the project's own pods and components. |
| Taste (`design-taste-frontend`) | Exploring distinct art directions, sourcing credited imagery and inspecting responsive screenshots | Keep the project's existing palette/type unless a redesign was requested. Treat its direction as an input, then apply project tokens and accessibility requirements. |
| Impeccable | Critique of a new or restyled surface. Targeted polish, responsive refinement or audit of an established UI | Review the rendered result in `critique-loop.md`. When asked to refine an established screen, target the issue and preserve the approved design direction. |
| Emil Kowalski skills | Interaction feedback, transitions, gestures and motion performance | Pick the skill for the specific motion task in `motion.md`. Apply the approved motion tokens and reduced-motion behavior. |
| Figma MCP | Reading the relevant frame, component, variable or design annotation | Use as design evidence when a connected Figma tool is available. Do not claim access when it is absent; reconcile the source with the implemented brand tokens. |
| Browser or screenshot tool | Inspecting rendered layout, responsive behavior and visible states | Use the available browser capability. When none is available, report that visual inspection was not run. |

Choose one authoring direction for a surface. A Hallmark direction can go through Impeccable critique and a focused Emil motion pass. Reuse the same rendered evidence and fix overlapping findings together. Use Hallmark's own lint when completing a Hallmark run. Preserve the selected direction and apply external findings inside the requested scope.

Keep external installations separate from the shared skill catalog. If the user requests installation, use the upstream instructions. Keep tool-generated files and prototype code out of the production change unless the project adopts them. Follow the established discovery choice for prototype review or creative freedom and reuse answers from the existing brief.

## Source notes

- [Taste Skill](https://www.tasteskill.dev/) is MIT licensed and documents a shared-skill install for multiple agent runtimes. Its current browser inspector requires a local Chromium-family browser and Node runtime; check its current docs before installing or invoking it.
- [Hallmark](https://github.com/Nutlope/hallmark) provides theme exploration, custom direction and browser-based design checks.
- [Impeccable](https://impeccable.style/) provides a design vocabulary and optional integrations for multiple coding agents.
- [Emil Kowalski's AI Skills for Design Engineers](https://emilkowal.ski/skill) includes animation-specific skills and interface-design guidance; the repository lists an MIT license.
- rsc-harness's [`design`](https://github.com/ericrisco/rsc-harness/tree/main/skills/design) is a useful example of a visual workflow that credits and combines upstream sources. This harness uses its own instructions and does not vendor that implementation.
