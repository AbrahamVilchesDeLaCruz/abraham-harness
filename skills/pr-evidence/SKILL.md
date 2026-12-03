---
name: pr-evidence
description: "Trigger: When preparing, opening, updating or handing off a pull request. Plans and publishes reviewable before/after screenshots, interaction recordings, Mermaid diagrams and behavior evidence."
license: Apache-2.0
metadata:
  author: AbrahamVilchesDeLaCruz
  version: "1.0"
---

# Pull request evidence

## Activation Contract

Use whenever preparing, opening, updating or handing off a PR. Prepare the evidence early enough to capture the base before losing access to its UI or environment.

## Hard Rules

- Follow the project's PR template, publication scope and data policy.
- Keep applicable evidence visible to the reviewer in the PR or through an accessible link. Record any missing evidence and verify the hosted result before handoff.

## Choose the evidence

Read the full diff from the PR base to the candidate. Select every row that applies. Capture the main user-visible result or failure first.

| Change | Evidence required for review |
|---|---|
| New or redesigned visual surface | Embed rendered before/after screenshots at desktop and mobile widths when both apply. Show the candidate alone with context for a new surface. |
| New or changed interaction or journey | Embed a short recording showing the action and result, including the defining keyboard or touch behavior where relevant. Use the same steps on the base and candidate when comparable. |
| Changed architecture, rendering, routing, control flow or component dependencies | Embed focused Mermaid before/after diagrams in the body. Explain the changed relationship and pair it with observable evidence when available. |
| Changed API, event, CLI or other nonvisual behavior | Show the same representative input and the actual outputs, including affected error and compatibility cases. |
| Changed data, permissions, deployment or operations | Show the affected boundary and the verified rollout or recovery steps. |
| Documentation, tests or an internal refactor with no observable or structural change | Show the relevant verified checks. |

## Deliver the PR

1. Record the base and candidate revisions, evidence to collect, the tool or environment, and how reviewers will access it. Reuse matching captures from the verified review. Read [the capture and upload procedure](references/media.md) for visual or architecture evidence.
2. Build the body from the verified diff and checks. Use the project's template or [the default outline](references/body.md). Put the evidence near the top. Track acceptance criteria, reviewed revision, current head, actual local and CI checks, risks and findings.
3. When publication is authorized, attach or embed the evidence where reviewers can access it. Open the published PR and verify that images display, recordings play, and diagrams render. Local paths and an assurance that someone checked the screen do not satisfy the evidence requirement.
4. If an applicable item cannot be captured, shared or verified, record the reason and any available fallback. Keep an authorized PR in draft while applicable evidence is missing unless the user or project explicitly accepts the fallback. Pending CI alone does not require a draft.
5. On an authorized update, reconcile the body and assets against the full current diff, and refresh verification for the current candidate. Retry only missing attachments after checking the existing PR, head and base. Report the PR URL and observed CI status.

See [Codely's PR workflow](https://github.com/CodelyTV/agent-harness/blob/main/.agents/skills/create-pull-request/SKILL.md) for the upstream practice that inspired this skill.
