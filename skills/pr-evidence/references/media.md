# Capture and publish evidence

## Capture comparable results

- Run or inspect the base and candidate using equivalent fixtures, settings, viewport, route, scenario and crop. Record the actual revisions. For a defect, show the original failure in the form in which it was observable.
- For visual changes, use the project's supported sizes or a representative desktop and mobile viewport when the project has no sizes. Include a relevant state or variant when it reveals a change the main pair cannot show. Use descriptive alt text and caption each comparison with what to look for.
- For interactions, record one representative journey per distinct behavior that materially changed. Show the trigger, feedback and result. For keyboard-driven interactions, make focus and the keys used clear. Include dismissal and return to the original control if they are part of the change. Keep recordings short and legible, with a caption and duration. If recording is unavailable, show a labeled sequence of screenshots and record why the video is missing.
- For architecture, use a flowchart for routing, rendering or dependency changes, or a sequence diagram for message and call order. Confirm each edge against the code at the corresponding revision. Use the same labels on both sides. Put each fenced `mermaid` block on its own outside tables, with a sentence explaining what changed. For a newly introduced flow, show the new flow and describe the prior behavior in one sentence.

## Publish and verify

- Store captures outside the committed diff. Use disposable data and remove secrets, personal details and unpublished material before uploading. Confirm that the target repository and storage visibility are authorized.
- On GitHub.com, check the installed `gh pr create --help` or `gh pr edit --help` for `--attach`. If available, write the body to a temporary file, point its image references to the local files, and use `--body-file` with one `--attach` per file. After the upload, place the video links or players under their captions.
- If the CLI lacks that flag, use GitHub's attachment UI when available and authorized, or link artifacts from the project's approved preview or CI storage. Verify reviewer access, including authentication and expiration. If the host cannot render Mermaid, use a rendered diagram linked from the body and keep the source accessible through the PR.
- Open the actual PR and inspect the evidence from the reviewer's view. Ensure every image or video link resolves, the before/after context is clear, and no local paths remain. After a partial failure, inspect which uploads and edits succeeded before retrying the missing items.

See the GitHub CLI manuals for [create](https://cli.github.com/manual/gh_pr_create) and [edit](https://cli.github.com/manual/gh_pr_edit).
