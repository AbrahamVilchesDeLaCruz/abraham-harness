# Tooling audit

Observed in the authoring environment on 2026-12-09. Optional local binaries and caches are capabilities of this machine. The harness package adds no automatic installs. Resolve paths from the consuming project or environment, and identify actual versions in each run.

| Capability | Evidence and scope | Adoption when missing |
|---|---|---|
| Playwright / Chromium | Playwright 1.65.1 and Chromium cache revision 1248 available, including headless shell. Capture viewport and full page, focus, computed styles, client/scroll widths, DOM order and element bounds after fonts and required data settle. | Prefer an existing browser runner; choose and document a pinned test-only dependency only if necessary. |
| Chrome DevTools | Desktop Chrome present. Elements and Computed verify the owning CSS rule, including inherited variables and parent track sizing. A performance trace can show the element responsible for a shift. | Use equivalent browser inspection or CDP through the existing driver. No dedicated DevTools MCP was advertised in this session. |
| Screenshots / multimodal inspection | Browser PNG plus image inspection available. Compare first viewport and full page at the same scale. Labels and annotated crops are evidence derivatives; keep the original. | A text DOM dump alone leaves the visual verdict pending. A human with a rendered capture can supply the missing critique. |
| axe | Locally cached axe-core 4.14.1; inject into a rendered state and record rule plus selector. Interactive states need their own scan. | Use an existing scan integration; record manual keyboard and screen-reader coverage separately. |
| Lighthouse | Locally cached CLI 13.7.0. Use a disposable browser profile against a test route. One laboratory navigation provides diagnostic data for that route. | Run the approved CLI or DevTools panel on demand. A measured page load cannot supply field INP; use consented field distributions if available. |
| Visual regression | Browser runner and reference PNGs available. No established cross-machine baseline policy identified for the case. Fix DPR, browser, viewport, seed, fonts, data and animation policy. Compare per route and state. | Start with meaningful geometry assertions and a small set of stable screenshots. Review diffs before accepting new baselines, isolate platform antialiasing and keep accessibility checks independent. |
| Storybook | No project integration identified in the case or harness. Static pages already render the main journeys. | Consider a component explorer for a shared library with many consuming products or hard-to-reproduce variants. Still check composition in a real page. |
| Screen reader and physical touch | Keyboard and accessibility-tree evidence can be collected in Chromium. Real speech, switch input and handheld ergonomics need an actual run. | Record browser, AT/device, task, outcome and tester. Mark untested unless someone performed the check. |

## Repeatability

Keep raw data and rendered artifacts from the same commit, with route, viewport, DPR, scroll position, state, locale, motion setting and tool versions. Avoid loading analytics or sending conversion events from a lab run. Use fixtures for destructive flows. A visual delta is a review signal; geometry thresholds and a clean axe scan cannot grade art direction.
