# Default PR outline

Use this outline when the project has no template. Omit sections that do not apply.

1. **Outcome** — Explain the problem and what people can now do or observe.
2. **Evidence** — Identify base and candidate, route or scenario, and equivalent inputs. Embed the main before/after images, recordings or diagrams. Show representative output in code blocks. Order examples by what the reviewer needs to verify.
3. **Key changes** — Explain decisions and compatibility effects. Link the review entry points when the change crosses several files.
4. **Verification** — Map checks to acceptance criteria. Name the reviewed SHA and current head if they differ. Report actual commands and outcomes, CI status and tested ref, unresolved findings, and unavailable evidence.
5. **Rollout and recovery** — Include only affected deployment steps, observable health checks and the verified recovery path. Describe data retention or irreversibility when relevant.

For a new product preview, capture the product page on desktop and mobile, then show a short recording of the preview opening, keyboard navigation and return of focus. If delivery also moves from runtime routing to static rendering, show the old and new request flows in Mermaid next to that evidence.
