# Default PR outline

Use this outline when the project has no template. Omit sections that do not apply.

1. **Why** — Explain the problem and who experiences it.
2. **What changes** — Summarize the new behavior, important decisions and known trade-offs. Link review entry points for changes that span files or layers.
3. **Evidence** — Identify base and candidate, route or scenario, and equivalent inputs. Place the main before/after assets here. Tell the reviewer what to look for before each comparison. Link a verified running preview separately when available.
4. **How it was verified** — Map observed results to acceptance criteria. Name the reviewed SHA and current head if they differ. Report commands and outcomes, CI status and tested ref, unresolved findings, and checks that were not run.
5. **Complexity** — If it helps the reviewer, give a level and the concrete reason, such as a new cross-context dependency or migration. Follow the project's scale when defined.
6. **Rollout and rollback** — Include affected deployment steps and health checks. Give the verified recovery path, including any data or configuration that a code revert would leave behind.

For a new product preview, capture the product page on desktop and mobile, then show a short recording of the preview opening, keyboard navigation and return of focus. If delivery also moves from runtime routing to static rendering, show the old and new request flows in Mermaid next to that evidence.
