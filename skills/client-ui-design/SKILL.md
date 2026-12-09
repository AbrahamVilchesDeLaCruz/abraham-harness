---
name: client-ui-design
description: "Trigger: Whenever creating, restyling or reviewing a client screen, layout, component appearance, responsive behavior or motion. Builds a distinctive, polished interface from the product's existing brand and design system."
license: Apache-2.0
metadata:
  author: AbrahamVilchesDeLaCruz
  version: "2.4"
---

## Activation Contract

Use `client-ux` for journeys, `client-accessibility` for conformance and `client-visual-audit` for independent rendered review.

If the project lacks an established visual system, run `client-branding` first.

## Hard Rules

- Preserve the project's identity, tokens and patterns; never swap in a generic trend or a third-party default palette.
- Follow an accepted prototype's direction through the client architecture, without copying its provisional code. With creative freedom, record one brand-led direction.
- Design from the content and job: one visual idea, one focal point, intentional hierarchy. Do not make every section a card or every element equally prominent.
- Use the brand's spacing scale as a rhythm (page, section, group, control); never one gap everywhere or raw values.
- Give headings, body, labels and metadata distinct roles; keep reading widths comfortable.
- Keep surfaces, borders, radius, shadows, color and motion purposeful and token-based.
- Cover applicable default, hover, focus, disabled, loading, empty, error and success states without relying on color or motion alone.
- Design mobile first without sacrificing the wide composition. Prevent overflow, reserve media space, and use 44 by 44 CSS pixel targets when possible.
- Use semantic elements, visible focus and reduced-motion preferences.
- Run `references/critique-loop.md` on real captures for every new or restyled screen; a checklist alone is insufficient.
- Never claim visual verification without inspecting the running interface or screenshots.

## Decision Gates

| Situation | Action |
|---|---|
| Existing brand or design system | Keep its palette and type; improve layout, spacing and hierarchy within it |
| Brand is absent or incomplete | Run `client-branding` before implementation |
| Flow, information architecture or state behavior is unclear | Run `client-ux` before visual polish |
| New landing page, standalone site or complete landing redesign | Use Hallmark for visual direction when discoverable and allowed for the task; follow `references/design-sources.md` |
| New or restyled UI is ready to review | Use Impeccable for critique when available; follow `references/critique-loop.md` |
| The change adds or alters animation or transitions | Apply `references/motion.md` |
| Small component in an established screen | Inherit its composition and tokens |

## Execution Steps

Use phases A–G in `references/implementation-workflow.md` from baseline capture through validation.

1. Read brand files, relevant UI, references and the accepted prototype.
2. Identify the task, emphasis, order, density and reflow. Use `client-ux` for flows and states. Record the design lead and use `references/design-sources.md` for motion and review handoffs.
3. Use `references/visual-craft.md` and its on-demand guides. Compose from the smallest layout up with existing tokens.
4. Verify all relevant states and keyboard focus. Load `client-accessibility` for a full accessibility check.
5. Run `references/critique-loop.md` across widths. Report `visual inspection not run` if blocked. Open findings keep their status at the round limit.

## Output Contract

Report visual decisions, touched screens and states, token and component reuse, actual external skill contributions or reasons skipped, review rounds and viewports, and open or unverified checks.

## References

- `references/visual-craft.md` — craft checklist and index to composition, layout, performance and antipattern guidance.
- `references/critique-loop.md` — mandatory capture, critique and fix loop.
- `references/motion.md` — when and how to animate.
- `references/design-sources.md` — optional design tools and handoffs.
- `client-ux` — user jobs, flows, navigation and screen states.
- `client-accessibility` — keyboard, assistive technology and WCAG review.
