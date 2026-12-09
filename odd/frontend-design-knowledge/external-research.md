# External frontend skill review

Reviewed 2026-12-09. The five GitHub snapshots below identify the source instructions inspected. The directory entry is a discovery source and changes independently. The harness uses original guidance. No third-party skill, script, binary, dataset or extracted book material was installed or incorporated.

## Anthropic skills

The frontend-design entry activates for new UI or changes to visual direction. It develops a subject-specific aesthetic, including typography and composition. The entry is prose. The separate webapp-testing entry gives a Python Playwright workflow, a server wrapper and browser inspection examples. A project can already have an equivalent test runner. The visual skill's Apache-2.0 license is scoped to its folder. The repository distinguishes open examples from document skills with separate terms. [Frontend instructions](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md) · [License](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/LICENSE.txt) · [Testing workflow](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/webapp-testing/SKILL.md)

Harness decision: use the product's actual content to justify a visual direction and inspect the rendered result. Route a brand change through branding. Existing brand decisions, accessibility and the project's test stack take precedence over stylistic novelty or a second test runtime.

## Impeccable

Its broad trigger spans creation, critique, adaptation, polish and hardening. The entry loads context and routes to mode-specific references. Its critique mode separates visual judgment from detector/browser evidence. Its launcher can use a bundled binary or download one on first run. The critique prescribes sub-agent isolation when supported and has its own output conventions. The repository uses Apache-2.0 and includes third-party notices for derived material. [Entry](https://github.com/pbakaus/impeccable/blob/446a8aa66ce04ca9cfc5290c8b6352507cb57942/.agents/skills/impeccable/SKILL.md) · [Critique](https://github.com/pbakaus/impeccable/blob/446a8aa66ce04ca9cfc5290c8b6352507cb57942/.agents/skills/impeccable/reference/critique.md) · [License](https://github.com/pbakaus/impeccable/blob/446a8aa66ce04ca9cfc5290c8b6352507cb57942/LICENSE) · [Notices](https://github.com/pbakaus/impeccable/blob/446a8aa66ce04ca9cfc5290c8b6352507cb57942/NOTICE.md)

Harness decision: pair a composition judgment with an observed viewport, task and concrete defect. The host workflow owns delegation, installation and review reporting. Runtime dependencies remain optional.

## UI UX Pro Max

The entry triggers across product interfaces, responsive implementation, charts, accessibility and stack-specific guidance. It searches local design data using Python 3 and its standard library. The documented CLI and optional persisted design system are separate paths. The data can suggest palettes, typography or patterns by product category. A high-ranked match does not establish suitability for a particular audience, locale or task. The repository declares MIT. [Instructions and search workflow](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/9ea32acb021f2a8cc1389cc941f9219c75d16e8e/.claude/skills/ui-ux-pro-max/SKILL.md) · [Distribution](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/9ea32acb021f2a8cc1389cc941f9219c75d16e8e/README.md) · [License](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/9ea32acb021f2a8cc1389cc941f9219c75d16e8e/LICENSE)

Harness decision: select recommendations by surface, content, audience and project stack. The project's approved tokens remain authoritative. Importing the data or generating a competing source of design decisions would introduce unnecessary ownership and synchronization costs.

## Vercel agent skills

Web Design Guidelines activates for UI code review, accessibility and UX audits. This snapshot reads its bundled guideline reference locally, reports actionable file locations and has a separate maintenance procedure for updating the snapshot by pinned upstream revision and checksum. The React best-practices entry separately addresses React/Next.js performance and declares MIT in its metadata. The web-design entry does not declare that license in its front matter. The repository tree inspected has no root LICENSE file. Treat any reuse as requiring a file-specific license check. [Review entry](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines/SKILL.md) · [Bundled checks](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines/references/command.md) · [React entry](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/react-best-practices/SKILL.md)

Harness decision: connect findings to a concrete location, reproduction and consequence. Source-level checks complement user journeys, assistive technology and rendered checks. Frontend concept guidance remains independent of React, deployment tools and platform-specific optimization.

## Refactoring UI skill

The skill activates for screen design, visual diagnosis, design systems and review. It separates aesthetic generation from constraint-based diagnosis and routes token, component and audit work to different references. It includes Python palette generation and contrast checks, Tailwind mappings, and a manual fallback for palette construction. It also asks some implementations to embed a constraint brief in source. The repository license is MIT and identifies Edison Li. The repository describes an independent interpretation of a commercial book; the repository license gives no basis for reproducing book assets or text. [Instructions](https://github.com/edisonmbli/refactoring-ui-skill/blob/6a699669ce391c7901ca74a9935bc3641eceb496/skills/refactoring-ui/SKILL.md) · [Project description](https://github.com/edisonmbli/refactoring-ui-skill/blob/6a699669ce391c7901ca74a9935bc3641eceb496/README.md) · [License](https://github.com/edisonmbli/refactoring-ui-skill/blob/6a699669ce391c7901ca74a9935bc3641eceb496/LICENSE)

Harness decision: vary hierarchy, density, typography and spacing against real content, then verify actual foreground/background pairs. Retain the existing styling stack. Record decisions in the project's design artifact when useful. Production source need not accumulate research comments.

## skills.sh

The directory publishes skill descriptions, source links, install commands and audit signals. Its documentation attributes ranking to aggregated CLI install telemetry. The Anthropic frontend-design listing shows both an editorial summary and underlying instructions. Installation uses the separate skills CLI via a Node package runner. Directory visibility and popularity provide neither a quality verdict nor a license grant for a listed skill. Triggers and runtime requirements belong to the underlying artifact. [Directory documentation](https://skills.sh/docs) · [Example listing](https://skills.sh/anthropics/skills/frontend-design) · [CLI source](https://github.com/vercel-labs/skills)

Harness decision: use the directory to discover candidates, inspect the author's pinned instructions and licensing and independently evaluate compatibility. A normal design task requires neither installing a listing nor querying the directory.

## Overlapping recommendations and disagreements

| Review question | Agreement or tension | Harness resolution |
|---|---|---|
| What establishes visual direction? | Anthropic and Impeccable emphasize distinguishing choices. UI UX Pro Max supplies a ranked catalogue. Refactoring UI diagnoses the resulting hierarchy. | Derive the direction from the brief and actual content; use a critique to test its execution. |
| Who decides how review runs? | Impeccable specifies an orchestration model. Vercel's review accepts file patterns. Anthropic documents a separate browser-testing environment. | Use the host's available browser and test tools; record what was exercised and what remains uncertain. |
| Does passing a checklist establish usability? | Source checks and visual inspection can identify defects. Neither observes how representative users interpret the journey. | Trace the task and recovery, then choose a first-click, tree or usability test when the question depends on human understanding. |
| Which system owns tokens and artifacts? | Generated design-system files, utility mappings and project tokens can prescribe competing choices. | Update one approved source of truth and retain stack adapters for implementation syntax. |
