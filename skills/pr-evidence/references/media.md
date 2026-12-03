# Capture and publish evidence

## Capture comparable results

- Run or inspect the base and candidate using equivalent fixtures, settings, viewport, route, scenario and crop. Record the actual revisions. For a defect, show the original failure in the form in which it was observable.
- For visual changes, use the project's supported sizes, or 1440 px desktop and 390 px mobile when the project has no sizes. Put before and after pictures side by side, with a row per viewport. Include a relevant state or variant when it reveals a change the main pair cannot show. Use descriptive alt text and explain what the reviewer should compare.
- For interactions, record one representative journey per distinct behavior that materially changed. Show the trigger, feedback and result. For keyboard-driven interactions, make focus and the keys used clear. Include dismissal and return to the original control if they are part of the change. Keep recordings short and legible, with a caption and duration. If recording is unavailable, show a labeled sequence of screenshots and record why the video is missing.
- For architecture, use a flowchart for routing, rendering or dependency changes, or a sequence diagram for message and call order. Confirm each edge against the code at the corresponding revision. Use the same labels on both sides. Put each fenced `mermaid` block on its own outside tables, with a sentence explaining what changed. For a newly introduced flow, show the new flow and describe the prior behavior in one sentence.

## Publish attachments

- Store captures outside the committed diff. Use disposable data and remove secrets, personal details and unpublished material before uploading. Confirm that the target repository and storage visibility are authorized.
- On GitHub.com, check `gh pr create --help` or `gh pr edit --help` for `--attach` before publishing. Use `--body-file` with one `--attach` per file. Point the draft Markdown image references to the matching captures so GitHub can replace them with hosted assets. If an uploaded video lands at the end of the body, move its bare asset URL onto its own line under the caption and confirm the player appears there.
- If `--attach` is missing, use the authorized GitHub attachment UI or run a verified upstream GitHub CLI release from a temporary directory. Match the platform and architecture, verify the release archive checksum, and confirm support with `pr edit --help`. Respect the project's tooling policy and leave the installed CLI in place. If native uploads are unavailable, use project-approved storage and embed assets where the PR host allows it.
- After a partial failure, re-read the PR to identify successful uploads before retrying missing files. Keep previously uploaded URLs that still match the candidate. Keep private repository assets within approved visibility.

## Verify the published result

- Inspect the published PR in the authenticated viewer for private repositories. Confirm the expected comparison images display, the video has controls and plays, and each diagram renders. If the host cannot render Mermaid, embed a rendered diagram image and link its source. Check the actual media responses when possible and keep temporary signed URLs out of reports and commits.
- Treat a live preview as a separate deliverable. When an approved preview exists, open the deployed page and confirm its route and candidate revision before linking it. Label links to GitHub `blob` or raw HTML as source. If no approved preview is available, show the recorded result and say that a navigable preview was not deployed.
- With GitHub CLI access, verify the expected counts against the published HTML. The example expects a desktop and mobile pair, one video, and two Mermaid diagrams. Replace the counts with the asset inventory for the change. Set `PR_EVIDENCE_RESPONSE` to a private temporary file and `PR_EVIDENCE_SKILL` to the installed skill directory. Use authenticated HTML, especially for private repositories.

```bash
gh api repos/OWNER/REPO/pulls/NUMBER -H 'Accept: application/vnd.github.full+json' > "$PR_EVIDENCE_RESPONSE"
node "$PR_EVIDENCE_SKILL/scripts/check-rendered.mjs" "$PR_EVIDENCE_RESPONSE" 4 1 2
```

The checker verifies hosted markup counts and rejects local media references. It does not measure video playback, diagram layout or asset permissions. Pair it with the viewer check and discard the temporary response after verification.

See the GitHub CLI manuals for [create](https://cli.github.com/manual/gh_pr_create) and [edit](https://cli.github.com/manual/gh_pr_edit).
