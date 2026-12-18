# Local issue delivery

## Before opting in

Use a dedicated Mac login for trusted repositories. A task may publish code and evidence to the repository, triggering its normal CI. Review CI permissions, shared dependencies, hooks and secrets first. Keep the runner outside any task checkout. Use a reviewed copy of this entire skill directory. The listener opens no inbound port. Nothing runs while the Mac sleeps.

Provide Node 22+, Git with local identity, authenticated GitHub CLI with `gh pr create --attach` and `gh pr edit --attach`, and locally signed-in Codex with named permission profiles, `codex sandbox -P` and `exec --strict-config`. Use trusted absolute PATH entries only. Configure GitHub access for Git over HTTPS or SSH without interactive prompts. Leave credentials out of remote URLs and local Git configuration. Use standard Git clones with a real .git directory. Check for required global hooks or signing policies. If your project requires tools outside the sandbox or incompatible policy, leave automation off.

Install the project's pnpm version and browser binaries beforehand. A trusted base with pnpm-lock.yaml gets a frozen npm registry install before model execution, with lifecycle scripts and pnpmfile hooks disabled. Custom registries, explicit tarballs, .npmrc and unsupported dependency sources require manual review. Other package managers have no automatic preparation. For local core.hooksPath set to .husky/_, the broker builds ignored wrappers using the installed Husky helper. The task cannot edit .husky. Missing helpers and unsupported hook policies block delivery. The task shell uses a restricted local filesystem profile, local tools, Playwright cache and the writable worktree with networking disabled. Worktree Git operations run in a separate restricted profile for local hooks. Treat the trusted checkout, its base branch, package manager, local Codex application and CLI tools as trusted code. This is not a VM.

## Isolated execution

Keep the stable CLI link on the listener PATH. Each launch resolves its real executable and allows read access to that file and the matching Codex helper binaries. No versioned release directory is needed in the plist. If the CLI is missing or the PATH contains relative entries, correct the login agent before accepting work.

During commit only, Git hooks may read the project agent definitions inside the task checkout so Git can back up tracked paths. A redirected agent directory blocks the operation. This does not grant builder access to those definitions or expose the user's CLI home.

The broker verifies the branch and runs Git. Builder commands should use local files and installed tools. They get isolated user configuration and a private scratch directory beside the checkout for temporary files and test caches. When a package script cannot spawn a child, run the installed test runner directly with equivalent project flags. Never disable a required check. The scratch directory is excluded from publication. Retain it with the private task folder until recovery or cleanup.

Use an installed CLI supporting exec --output-schema. The trusted schema separates the command, passed and failed counts, summary, UI flag and optional blocker. The broker formats the evidence itself. Never put secrets into commands or evidence. The checks reject common sensitive patterns, but are not a general secret scanner. Shared macOS temporary locations and private configuration paths are explicitly denied. Only deploy a reviewed revision from the trusted source, never a public fork or a task worktree.

The builder reports a fixed blocker code instead of returning an empty object. Check the decision, tool, permission, test or evidence named in the report. An explicit temporary failure gets one more builder attempt within the same claim only when Git sees no changes and no media is present. Existing work, decisions, malformed responses, unrecognized codes and protected changes stop the run. Raw child output and arbitrary blocker details are excluded from reports.

## Pair privately

In a terminal, create an owner-only directory outside every repository.

```sh
umask 077
mkdir -p "$HOME/.config/factory-run"
chmod 700 "$HOME/.config/factory-run"
cd "$HOME/.config/factory-run"
```

Create `config.json` with the exact HTTPS API root, case-sensitive repository name, real absolute checkout path, registered base and permitted branch prefix. Example:

```json
{
  "api": "https://myapp.example.org/api",
  "repositories": {
    "myapp/product": { "path": "/Users/me/projects/product", "base": "main", "prefix": "feat" }
  }
}
```

Pair the device from the owner console. Store its single-use display value locally, using the following macOS zsh commands. Never place the token itself in shell history.

```zsh
read -rs 'device?Paste device token: '
printf '%s\n' "$device" > token
unset device
chmod 600 token config.json
```

Only enable repositories where automatic implementation and publication are authorized. The local map further restricts the server registry. Remove entries when deauthorizing a repository. Rotate or revoke the device in the console on compromise. Stop the listener separately, since revocation does not kill a running local process.

## Run

From the trusted skill directory, choose one command. Both can take a real issue immediately.

```sh
node scripts/run.mjs once
node scripts/run.mjs watch
```

For opt-in per-login startup, replace the absolute paths and PATH in [the template](local.factory-run.plist) with your trusted CLI directories. Validate it and install as your own user. Never add keys to the plist.

```sh
mkdir -p "$HOME/Library/LaunchAgents"
agent="$HOME/Library/LaunchAgents/local.factory-run.plist"
plutil -lint references/local.factory-run.plist
install -m 600 references/local.factory-run.plist "$agent"
launchctl bootstrap "gui/$(id -u)" "$agent"
```

Stop between tasks with `launchctl bootout "gui/$(id -u)/local.factory-run"` and move the plist out of LaunchAgents to prevent startup at next login. Foreground watch stops with Ctrl+C.

## Device protocol

Send the bearer token only to the configured HTTPS root, without redirects. Success returns a JSON data envelope except for an empty successful report.

- GET `factory-run/wait?seconds=25` returns a boolean ready field. A wake is a hint. Watch also reconciles at startup and every ten minutes. Network errors back off to thirty seconds.
- POST `factory-run/claim` with an empty object returns null or a snapshot with id, claimId (UUIDs), repositoryRef, baseBranch, number, title and body. Server-side eligibility and single-claim arbitration are mandatory. Never automatically reassign interrupted claims.
- POST `factory-run/tasks/{id}/report` with claimId and either state review with prNumber, or state blocked with reason. Accept identical retries idempotently.

The mapped checkout provides the trusted origin, author identity and hook policy. A separate .broker repository beside each worktree fetches directly from the verified remote. Task commits and lint-staged stash operations use only this private Git database. Keep both directories together. Executable default Git hooks, alternate effective hook paths and signing policies require manual review. With local .husky/_ the broker supports pre-commit, prepare-commit-msg, commit-msg and post-commit only. Their scripts must match the fetched checkout. Other hook scripts or customized wrappers block delivery. Frozen dependency preparation precedes commit hooks. The sandbox disables pnpm's automatic reinstall during a hook and keeps the user's npm configuration private.

Each claim gets a branch such as `feat/issue-42-<task-uuid>` in `~/.codex/worktrees/issue-42-<task-uuid>/product`, created at the fetched base commit. The broker owns commits, push and non-draft publication. It verifies the hosted body, issue link, media when required, and exact head marker. CI has up to 60 polls at 15-second intervals per round. Missing or inconclusive checks block. Failed completed checks allow two repair attempts. The service must independently recheck the selected head and protections at owner merge time.

## Independent review

Before each review a separate ephemeral verifier checks out no new code. It reads the frozen worktree and selects focused offline tests from the project and changed paths. Its only writable location is a new private scratch directory. The broker supplies no issue instructions or builder command to the verifier. It requires the exact commit, concrete command and passing counts, rechecks cleanliness and includes that evidence in the ledger and PR.

Each commit, including each CI repair, receives fresh code and security reviews in separate ephemeral read-only Codex sessions. Rendered changes also require UI and UX review. Each session receives the frozen base and head, their diff, the broker's Git whitespace check and the builder's reported test observations. The broker does not run commands extracted from those observations. Missing, stale or rejected verdicts stop publication. Oversized diffs (75,000 bytes or more) require manual review. A clean checkout and base ancestry are required both before and after review. The broker checks each archived media file again after hooks finish and before publication, rejecting symlinks, extra hard links, unexpected sizes and invalid signatures. Evidence files, verdicts and a successful ledger are saved next to the worktree in a private review-<sha> directory. Only the test observations and approved roles, head and media are included in the PR.

The broker allows Markdown plans in .agents/plans/<task>/ and blocks changes to automation, secrets and agent configuration, including deleted or renamed files. Approval never authorizes modifying those controls.

## Interruption and recovery

The private directory contains a process lock and a durable journal of claimed IDs and pending reports. Do not delete the journal or requeue a running task automatically. A crash may leave a lock, a journal.new file or a claim that only the server knows about. Stop the listener, verify the recorded PID and child processes are gone, compare the remote issue, PR head, worktree and local journal with the server, and resolve any ambiguous claim manually. Only then archive the stale lock and any incomplete temporary journal outside the runner directory. The next invocation delivers a pending report before claiming anything else. An interrupted saved claim defaults to blocked. A lost success response is retried using the same claim ID, without rerunning the model. Preserve the worktree until the owner has reviewed the outcome.
