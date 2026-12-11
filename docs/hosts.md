# Supported agent hosts

Supported hosts: **OpenCode, Claude Code, Codex and Antigravity**. One skill source; small native adapters. Scripts require Node.js 22+. No adapter invokes a model or charges an API account.

## Installation boundary

- Agent Skills supplies `skills/simple` without the surrounding repository. Its profile CLI, context diagnostics and Antigravity hook script are self-contained.
- A source checkout additionally supplies host manifests, thin commands, the shared Claude/Codex hook and OpenCode adapters.
- Use one installation route. Before changing routes, inspect the actual installed path and remove only the obsolete Simple entry. Do not delete unrelated skills, hooks or settings.

`npm run install:local` creates symlinks to one source:

| Consumer | Link under the user's home |
| --- | --- |
| Shared discovery | `.agents/skills/simple` |
| Claude Code | `.claude/skills/simple` |
| Codex | `.codex/skills/simple` |
| OpenCode | `.config/opencode/skills/simple` |
| Antigravity App / IDE | `.gemini/config/skills/simple` |
| Antigravity CLI | `.gemini/antigravity-cli/skills/simple` |

The installer checks all destinations first, replaces only stale symlinks and never authorizes plugins or changes hook settings. Antigravity's `.gemini` paths are intentional. The removed `gemini-extension.json` is not required by Antigravity; Gemini CLI installations are outside the supported boundary.

## Claude Code and Codex

- Use the plugin commands in [README](../README.md#install).
- Both packages point to `hooks/hooks.json`, which runs `scripts/hook.mjs`.
- SessionStart matcher: startup, resume, clear, compact and fork.
- SubagentStart receives the same repository sources.
- Combined context is capped at 10,000 characters, Claude's per-string hook cap; larger Claude output is replaced by a file path and short preview.
- SessionStart and SubagentStart set Codex `additionalContextLimit` to `0` because the assembler already enforces that character cap. This keeps bounded context out of Codex spill files.
- `additionalContextLimit` is a Codex key in the shared file. Claude Code 2.1.341 strict plugin validation does not reject it, and `claude --init-only --plugin-dir` loaded the plugin and ran SessionStart successfully. Model delivery remains unverified.
- Guard reminders show at most five clipped matches plus a count. They do not stream a large operator file into hook output.
- Post-edit reconciliation is advisory; there is no Stop hook.
- Codex accepts the shared `CLAUDE_PLUGIN_ROOT` compatibility variable.
- Review new or changed hook definitions on each machine; installation is not trust.
- A skill-only install has no lifecycle hooks, so its `AGENTS.md` route remains useful.
- Hook subprocess JSON does not prove live native delivery.

Sources: [Claude hooks](https://code.claude.com/docs/en/hooks), [Codex hooks](https://learn.chatgpt.com/docs/hooks).

## OpenCode V1

Configure the published file entrypoint once and keep the complete checkout:

```json
{
  "plugin": ["/absolute/path/to/simple/.opencode/plugins/simple.mjs"]
}
```

Behavior:

- Uses the project directory supplied by the host.
- Adds system context on each turn.
- Supplies recovery sources to compaction.
- A compaction request does not prove the summary preserved every fact.

## OpenCode V2

V2 requires its directory entrypoint. A V1 hook object does not become a V2 plugin by renaming a config key.

```json
{
  "plugins": ["/absolute/path/to/simple/integrations/opencode-v2"]
}
```

Contract:

- The package entrypoint exports `id` and `setup`.
- Published `@opencode/plugin` 2.1.4 `Plugin.define` is an identity function, so this JavaScript adapter has no SDK runtime dependency.
- Recheck the contract against the installed host version.
- The adapter registers the canonical skill through `ctx.skill.transform`.
- An already-discovered identical source is retained.
- A different skill with the same identity is rejected, not overwritten.
- Model context, compaction and transient generation are separate registrations.
- Title generation is excluded.
- Each callback obtains `Session.Info.location.directory` through `ctx.session.get`.
- The plugin load directory is never a fallback for another session.
- Missing session identity produces a diagnostic, not a wrong-profile injection.
- The adapter changes only `event.system`; it never changes messages, tools, permissions, generation settings or the host compaction result.
- Failed setup disposes earlier registrations.

Sources: [migration](https://dev.opencode.ai/v2/docs/build/plugins/migrate-v1/), [plugin contract](https://dev.opencode.ai/v2/docs/build/plugins/), [session schema](https://dev.opencode.ai/v2/docs/api#schema-Session.Info).

## Antigravity App, IDE and CLI

Install the root `plugin.json` package:

```sh
agy plugin install https://github.com/timc0y/simple
agy plugin list --json
```

App and IDE plugin directories may be placed in `.agents/plugins/` for one workspace or `~/.gemini/config/plugins/` globally. Do not add a duplicate skill link unless host discovery confirms both resolve to the same source.

Context injection is opt-in and separate from skill installation:

```sh
node /path/to/installed/simple/scripts/antigravity.mjs config
```

For a source checkout, use `skills/simple/scripts/antigravity.mjs`.

Configuration rules:

- The command prints a named `simple` PreInvocation handler with quoted absolute paths.
- It never writes configuration.
- Merge the block into `.agents/hooks.json` or `~/.gemini/config/hooks.json` while preserving other hooks.
- Review it in the native hook manager (`/hooks` in the CLI).
- Antigravity CLI `settings.json` hooks are not the supported location.
- Recreate the snippet after moving Node or the skill.

Runtime rules:

- Only PreInvocation is registered.
- Responses use `injectSteps` with the documented nested `systemMessage` shape; `ephemeralMessage` is deprecated.
- Injected steps remain in Antigravity conversation history. The adapter suppresses an unchanged repeat for the same conversation by storing only a SHA-256 digest and timestamp in a small temporary state file; it never stores the injected content there.
- A missing conversation id preserves the older always-inject behavior because the hook has no safe deduplication key.
- Deduplication does not prove Antigravity preserves injected context through compaction.
- The hook ignores transcript paths, emits no permission decisions and never retries a finished answer.
- Zero-root, relative-root and multi-root payloads receive a diagnostic; the first workspace and process cwd are never guessed.
- For a multi-root task, select the intended directory and read its profile explicitly.
- Malformed input fails open without echoing private input to stderr.
- Generated Windows commands reject quote, percent and exclamation characters in command paths instead of relying on unsafe shell expansion. Use a normal local path, regenerate the snippet and verify it in that host.

Sources: [skills](https://antigravity.google/docs/skills), [plugins](https://antigravity.google/docs/plugins/), [hook payload and configuration](https://antigravity.google/docs/hooks/).

## T3 Code

- T3 Code is an orchestrator for provider harnesses, not a fifth Simple host.
- Its Claude adapter uses SDK `canUseTool`, SubagentStart context and Stop callbacks for T3-owned permissions, subagent instructions and completion control.
- Its Codex adapter observes `hook/completed` notifications and restores client context around older compaction behavior.
- Those mechanisms serve an application orchestrator. They do not justify Simple permission decisions, Stop reopening, runtime state or a T3-specific instruction fork.
- Simple remains available through the underlying supported host's ordinary skill and hook delivery.

Sources: [T3 Code](https://github.com/pingdotgg/t3code), [research decision](../research/t3-harness-hooks-2026-12-11.md).

## Verification record — 24 October 2026

Checked implementation: [`49e24b8`](https://github.com/timc0y/simple/commit/49e24b8056f8d819b1d6348c3075841b266b4b44).

Passed:

- [GitHub Actions run 40079474447](https://github.com/timc0y/simple/actions/runs/40079474447): full Linux suite (73 tests), selected Windows tests, profile check and Claude plugin installation.
- Independent Linux checkout, Node 22.23.4: all 73 tests, `check --context`, behavior/preservation/workflow verifier self-tests and `git diff --check`; clean working tree.

Fixed after independent review:

- cross-line blank-name parsing
- standalone-skill import dependencies
- truncation accounting
- unbounded or non-regular context inputs

Coverage and limits:

- Fixtures include the former parser as a negative control.
- Offline fixture checks run on Linux, while native model execution still requires its isolation canary.
- Native OpenCode V2 plugin loading was not confirmed; the isolated package install did not leave the expected executable.
- Antigravity plugin discovery was not confirmed; a permitted binary download was not established.
- Adapter contracts and hook subprocesses were tested; live model compaction survival was not.
- Activation classifier: eight Node tests passed.
- Zsh syntax and shell-level self-tests did not run because Zsh was absent and no bounded package was available.
- No activation `measure` or `resume` model run was performed.
- No plugin release, user installation or private hook configuration changed.

These are implementation and verifier results, not a model benchmark.

## Verification and evidence boundaries

`npm test` covers generated context-budget cases, the exact 10,000-character default cap, Codex context-limit keys, bounded guard matches, the old blank-name parser negative control, actual hook subprocesses, copied-skill diagnostics, installer collision checks and exact-shape OpenCode V2 fixtures. Antigravity's printed command is executed in a scratch path containing spaces, emits the nested `systemMessage` shape, suppresses an unchanged repeat for one conversation and reads changed facts on the next invocation. No model credentials are required.

Keep these evidence levels separate:

1. source available
2. adapter emitted
3. host received
4. task outcome preserved

`check --context` establishes only local source identity and emission. `hostDelivered` and `modelApplied` remain null. Source hashes include raw whitespace and line endings. Context sources must be regular files no larger than 1 MiB. Oversized files and named pipes are rejected without unbounded reads; other readable sources remain available. The name prefix establishes none of the other evidence levels.

For a native host release check:

- Record exact host version and install source.
- Inspect loaded skill and hooks.
- Exercise new session, resume, fork, compaction, project switching and child execution where supported.
- Check failing compaction and changed task state, not only successful recovery.
- Verify native permissions, cancellation and exact-format output independently.
- Do not replay irreversible operations to test a formatting marker.

CI includes Linux tests, a selected Windows subset and Claude plugin installation. Contract fixtures are not native V2/Antigravity loader tests or live model benchmarks. Report unexecuted native paths explicitly. Do not infer parity from shared source or turn documentation into a measured improvement claim.

Changelog ideas use existing owners: refutation-led review in [board](../skills/simple/references/board.md), invariant tests and acceptance-preserving repairs in [verification](../skills/simple/references/verification.md), bounded handoffs and receipts in [repository work](../skills/simple/references/repository-work.md), and identity/cost/quality separation in [experiments](../skills/simple/references/experiments.md). A separate context panel or telemetry service is deliberately not a dependency; the CLI supplies inspectable local diagnostics without paid calls.
