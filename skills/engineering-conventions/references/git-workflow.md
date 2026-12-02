# Git workflow

Use one long-lived branch, `main`. Keep it deployable and integrate changes through pull requests. Start each feature, fix, refactor or maintenance branch from up-to-date `main` and target `main` in its final PR.

## Daily workflow

1. Base the task branch on the latest `main` from the project's remote. Use a short-lived name such as `feat/product-order-flow` or `fix/payment-timeout`.
2. Work in that branch with Conventional Commits. If the task uses worktrees, integrate their commits into the parent task branch before final review.
3. When authorized, open one final PR to `main` with the change evidence and verification status. Run the required CI suite on that PR. A later change to the candidate must pass the required checks for its new revision.
4. When authorized and the required checks pass, squash-merge the PR to `main` by default. Use a Conventional Commit PR title so the squash commit explains the change.

## Repository settings

- Protect `main` with required PRs and the project's observed CI checks. Disable force pushes and deletion. A solo project can set required peer approvals to zero.
- Enable squash merging and use the PR title as the default squash commit message.
- Run the full CI suite on PRs targeting `main`. Deploy from `main` when configured and use the pre-merge CI result for the tested candidate. Schedule any separate deployment-specific checks according to project policy.
- Honor the target project's explicit Git and verification policy and the scope of each authorized remote operation.
