# abraham-harness

This repository is the source of truth for the skills and conventions that my projects install.

## Rules

- Every skill lives in `skills/{name}/`, and `name` in its frontmatter matches the directory.
- A skill is self-contained: installers copy one skill directory, so links must not leave it.
- Skills contain no details from a real project. Examples use the neutral `product`, `order` and `payment` domain and the `myapp` namespace.
- Agents use the session's model by default. Optional model assignments belong in project/runtime-specific configuration, never in shared workflow rules.
- Skills are in English.
- Concept skills (`api-*`, `client-*`) name no framework, and framework details go to `skills/stack-*/references/{concept-skill}.md`. Stack skills pin no version.
- Project templates live in `skills/project-bootstrap/assets/`, and shared conventions in `skills/engineering-conventions/`. Never make a project copy shared conventions.
- Start feature, fix and maintenance branches from up-to-date `main` and target `main` in the final PR. Required CI runs on the PR before merge.
- Use `pr-evidence` when preparing or publishing this repository's PRs.

## Change a Makefile module

After changing a file in `skills/makefile/assets/make/`, run `node scripts/stamp-make.mjs`, because `update` uses the stamp to detect hand edits.

## Change a skill

1. Edit the skill, or use `skill-creator` to add one.
2. When you add a skill, add it to the `README.md` table and to the matching `AGENTS.*.template.md`.
3. Run `npm test`.
4. Add an entry to `CHANGELOG.md`, bump `version` in `package.json`, and tag the release as `vX.Y.Z`.
