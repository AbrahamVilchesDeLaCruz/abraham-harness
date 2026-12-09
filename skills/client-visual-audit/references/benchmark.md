# Reproducible evaluation

## Calibrate the evaluation tools

Run from the skill directory with Node and an installed browser automation package resolvable as `playwright`. Supply an absolute module path in `VISUAL_AUDIT_BROWSER_MODULE` for installations elsewhere and a compatible browser binary in `VISUAL_AUDIT_EXECUTABLE` if needed. No site, API keys or asset downloads are required. The runner opens fresh local pages and blocks network requests.

```sh
node --test scripts/regression.test.mjs
node scripts/capture.mjs /tmp/myapp-visual-calibration --references
```

The runner renders each original treatment at 390, 768 and 1024 CSS pixels with height 720, scale 1, system fonts and reduced motion. It saves 78 first-viewport images, bounding boxes, measurements, a manifest for each treatment and the paired result. Use the same browser build and host fonts for screenshot comparisons. The optional switch also produces annotated examples. Each numeric threshold is specific to its fixture and measured viewport. Regression tests verify the two variants use identical content and exercise the blinding and report contract. The archived [calibration record](../assets/library/calibration.json) records the observed browser and paired values. It measures the supplied fixture contrasts.

## Compare actual skill versions

1. Freeze a real project brief, starting tree, dataset, permissions, model configuration, tool access and time limit. Record the version or commit for each workflow and hash the brief. Restore this same starting state independently for each builder. Avoid revealing the other builder's changes or the expected failure scenarios.
2. Run the same tasks through both workflows. Record elapsed wall time, input/context tokens, output tokens and monetary cost from actual telemetry. Record null for unmeasured values. Keep investigation and implementation time distinct if both were measured. Record model, builder and environment. Repeat with fresh sessions when variance affects the conclusion.
3. For each run, save one directory with `manifest.json` and PNGs. Use the [run manifest example](../assets/run-manifest.example.json). Cases must agree in ID, task, widths and heights across the two runs. Give files simple local names, strip variant labels from the pixels and match page state, data, font loading, viewport position and animations. Retain the implementation commit and resource logs with coordinator evidence.
4. Generate a balanced randomized comparison. The optional seed replays a particular ordering. Use a fresh output directory for each experiment.

```sh
node scripts/blind.mjs prepare /tmp/myapp-baseline /tmp/myapp-candidate /tmp/myapp-review
```

5. Give a fresh independent critic only the `reviewer/` directory, the neutral brief and the [scoring rubric](critic.md). Keep the coordinator key, version labels, telemetry, source files, fixtures and diagnostic expectations private until scoring is frozen. The critic fills `scores.json`, rates both slots on all 13 axes, records screenshot evidence and lists concrete blockers. A second critic scores a separate copy for consequential releases. Investigate disagreements and retain both reviews.
6. Reveal the key after submission and generate the record. Iterate on a fresh holdout before generalizing.

```sh
node scripts/blind.mjs score /tmp/myapp-review/coordinator-key.json /tmp/myapp-review/reviewer/scores.json /tmp/myapp-comparison.json
```

The result preserves both versions, resource observations, per-case axis scores, evidence and blocking findings, changes in mean quality, axis regressions, win/tie/loss counts and deltas for time, tokens and cost. A negative resource delta means the candidate consumed less. Null means missing data. Compare repeated tasks by median and range, and break out regressions by product type. Separate measured speed from perceived quality. Attach raw manifests, browser build, viewport/state list, review date and implementation refs to the decision.

Calibration with the supplied flawed/corrected pair checks that the reviewer and geometry tests distinguish a known defect. An actual comparison between harness versions requires independent builds from those versions. Report that comparison as pending until both builds and blinded scores exist.
