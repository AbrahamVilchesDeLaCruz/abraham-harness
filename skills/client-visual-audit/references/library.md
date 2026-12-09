# Annotated visual reference library

Every pair is an original synthetic Myapp scene created for this Apache-2.0 skill. The source of each pair is the case with its matching ID in [fixture definitions](../scripts/fixtures.mjs), the [shared stylesheet](../assets/fixture.css) and the [renderer](../scripts/render.mjs). Both variants contain the same content. The outlined region shows the measured element; captions explain the interpretation. The collection covers commerce, editorial, operations, payments, settings and service journeys. Use it to compare design decisions within an actual product brief.

| Product type | Annotated pair | Task and key question |
|---|---|---|
| Account settings | [Padding stacking](../assets/library/padding-stacking.jpg) | Find the editable billing address. Give the form one enclosing inset and align each label with its field. |
| Account settings | [Inconsistent containers](../assets/library/inconsistent-containers.jpg) | Scan fields along one reading edge. Use the same content container and start edge for peer fields. |
| Account settings | [Accessibility regressions](../assets/library/accessibility-regressions.jpg) | Locate the focused input during keyboard navigation. Restore the focus outline on the interactive field. |
| Commerce catalogue | [Excessive whitespace](../assets/library/excessive-whitespace.jpg) | Choose a fabric from its swatch. Keep the swatches in the same visual group as the catalogue introduction. |
| Editorial brand | [Unrequested rebranding](../assets/library/unrequested-rebranding.jpg) | Extend an established linen guide while preserving its approved masthead. Reuse the approved masthead style while extending the editorial page. |
| Editorial guide | [Poor visual hierarchy](../assets/library/poor-visual-hierarchy.jpg) | Identify the guide title and the first instruction. Restore the title's emphasis and keep contextual labels subordinate. |
| Operations dashboard | [Grid stretching](../assets/library/grid-stretching.jpg) | Compare a short fulfillment status with the order queue. Size the short panel to its contents while keeping headings aligned. |
| Order checkout | [CTA competition](../assets/library/cta-competition.jpg) | Identify the action that confirms the order. Reserve the filled treatment for confirmation and reduce secondary emphasis. |
| Order dashboard | [Unbalanced columns](../assets/library/unbalanced-columns.jpg) | Read the order and its delivery information together. Allocate column width according to the two reading tasks. |
| Order support | [Content overflow](../assets/library/content-overflow.jpg) | Read and copy a long receipt reference. Allow the full reference to wrap while preserving its selectable content. |
| Payment form | [Desktop squeezing](../assets/library/desktop-squeezing.jpg) | Enter a payment reference on a phone. Stack fields at phone width so the payment reference remains scannable. |
| Service landing | [Hero bloat](../assets/library/hero-bloat.jpg) | Reach the pickup scheduling action. Let the introduction follow its content and bring the next step alongside it. |
| Service status | [Fixed-height abuse](../assets/library/fixed-height-abuse.jpg) | Read the complete delivery update. Allow the notice to grow with its text and font size. |

The [calibration record](../assets/library/calibration.json) contains viewport and observed metric for each pair. The [capture procedure](benchmark.md) regenerates every annotation from actual element bounds. Product-specific external references enter the collection through the [manual intake](../assets/reference-intake.md) with provenance and rights recorded.
