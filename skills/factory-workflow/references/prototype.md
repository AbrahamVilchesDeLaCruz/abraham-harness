# Navigable frontend prototype

Create this only after the user chooses prototype review in `discovery.md`. It is a design decision artifact, never production code or a substitute for the project's client architecture.

1. Read the project's brief, tokens, relevant screens and assets. For a landing page, follow the design-lead rules in `client-ui-design` before choosing a composition. Pass the existing brief to Hallmark when it leads, load the relevant Emil skill before prototyping a named interaction, and use Impeccable on the rendered result. Preserve fixed brand choices and record provisional assumptions if brand evidence is incomplete. Keep production tokens out of prototype-only edits.
2. Create `.agents/plans/{YYYY_MM_DD}-{name}/prototype/index.html`, with local assets in that directory when needed. Make it openable as a local file without a build or external service. Use semantic HTML, accessible controls, and only the small amount of script needed for navigation or meaningful interactions. Do not depend on a framework or invent production pod structure inside the prototype.
3. Show representative content, the main journey, relevant loading/empty/error/success states, and responsive composition. Make links and controls navigable. State which interactions are simulated.
4. Open the prototype and inspect narrow and wide layouts, keyboard navigation, and the main flow with available browser tools. If no visual tool exists, report the unverified checks rather than claiming inspection.
5. Give the user the HTML entry point and a concise explanation of the direction. Incorporate requested changes, then record the selected composition, behavior, brand decisions, and unresolved questions in the discovery handoff. Continue to specification once the user selects the direction; do not treat silence as approval.

The spec writer describes the accepted user experience and constraints. The builder implements it through the project's client skills and stack architecture; do not copy prototype markup, styling, or simulated data into production by default. The final UI still passes the normal critique loop and relevant reviews.
