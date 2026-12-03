# Pull request evidence

Use the project's PR template. Build the body from the full diff against the PR base, the verified feature plan and the check ledger. If there is no template, use a short problem statement followed by evidence, key changes and verification. Put the main evidence near the top so a reviewer can see the outcome from the PR description. Add rollout and recovery steps when applicable.

## Evidence to include

- Compare the PR base with the candidate using the same inputs and equivalent conditions. Identify both revisions, the scenario and what the reviewer should look for. For a fix, show the failure on the base and the corrected result on the candidate. For a new capability with no comparable prior state, show the candidate and explain what was previously unavailable.
- For visual changes, use comparable screenshots at desktop and mobile widths when affected. Keep viewport, data and crop consistent. For interactions, use a short recording of the same steps on both sides when comparable. Use rendered previews for email changes.
- For API, event, CLI or other nonvisual behavior, show the relevant request and response, event payload, or command and output using the same input. Include meaningful error or compatibility cases when the change affects them.
- For architecture, control flow or call order changes, embed focused Mermaid diagrams in the PR body when supported by the host. Use a flowchart for branches and dependencies or a sequence diagram for call and event order. Show Before and After as separate blocks with consistent names when comparable. Pair diagrams with observed behavior when available.
- For migrations, security or operational changes, show the affected data or permission boundaries and evidence for the rollout and recovery steps. For changes with no observable behavior or architecture difference, use the relevant checks as evidence.
- Use disposable data and redact secrets and personal data. Keep captures outside the committed diff. Use the project's approved attachment method and verify that the evidence is visible to reviewers and diagrams render. Name any evidence gaps.

## Verification and updates

- Give a review order with meaningful file links where it helps. Map acceptance criteria to tests or artifacts. Record the reviewed base, current head, checks actually run and their results, the actual CI ref or SHA when known, and unresolved risks and findings.
- On an authorized update to an open PR, compare its body with the full current diff. Refresh evidence for changed behavior or architecture and reconcile verification and CI with the current candidate. Keep relevant evidence that still applies. The body describes the whole PR at its current head.
- At handoff, make CI status visible. An open PR can be ready for human review while CI is pending. Record passing required checks before any authorized merge.

Adapted from [Codely's `create-pull-request` skill](https://github.com/CodelyTV/agent-harness/blob/main/.agents/skills/create-pull-request/SKILL.md).
