# Frontend implementation workflow

Scale the evidence to the change. A one-control fix can use one route and its surrounding flow. A shared layout change needs representative consumers. Keep one evidence record and link it from the review.

| Phase | Action | Artifact or decision to carry forward |
|---|---|---|
| A · Understand | Identify the user, frequency, entry, decision and next step. Read the actual design system, constraints, existing controls and identity. | Brief naming the primary task, constraints, locked identity and assumptions. |
| B · Inspect | Run the application. Traverse affected routes, inspect DOM order, computed values, box model, fonts and loaded media. Capture the first viewport and complete composition. | Baseline with revision, route, state and widths. Record unavailable tools. |
| C · Design | Set focal point, reading order, density, widths and reflow from real content. Choose what is secondary or disclosed. Consider alternative states. | Proposed composition, reused patterns and the observation that should improve. |
| D · Implement | Use existing tokens, intrinsic components and established interactions. Assign inset to the component, inter-child gap to the layout, section rhythm to the page. | Change at the owning layer plus focused behavior checks. |
| E · Visual review | Run the new build under matching conditions. An independent reviewer inspects the full page and actual-size crops, then checks hierarchy, balance, type, rhythm and intent. | Matched captures and evidence-based findings from client-visual-audit. |
| F · Validate | Exercise keyboard, touch, focus, recovery and motion preferences. Stress item count, translations, missing media, overflow and zoom. Measure relevant load or response changes. | Separate visual, functional, accessibility and performance results with limitations. |
| G · Iterate | Trace a verified failure to its owner. Revise and recapture, retaining unresolved findings if the bounded review cycle ends. | Report corrected observations and open findings. A technical pass cannot close a failed or untested visual gate. |

Choose responsive checks based on where the content fails. Useful probes in CSS pixels include 320, 375, 390, 430, 640, 768, 1024, 1440 and 1920. Include just below and above the actual transition and a landscape or text-enlarged case where relevant. Report tested widths; justify exclusions that matter to the project.
