# Simple

[![Checks](https://github.com/timc0y/simple/actions/workflows/checks.yml/badge.svg)](https://github.com/timc0y/simple/actions/workflows/checks.yml)
[Website](https://simple-skill.pages.dev/) · [MIT licence](LICENSE) · [skills.sh](https://skills.sh/timc0y/simple)

**Build the smallest truthful solution.**

Simple is a portable skill for coding agents. It uses repository facts, existing owners and observable evidence to avoid unnecessary software complexity. It also writes concise developer documentation.

Simple is not an agent, runtime wrapper, framework or mandatory workflow.

Supported hosts: **OpenCode, Claude Code, Codex and Antigravity**. One shared skill; small host adapters. See [host setup and verification](docs/hosts.md).

## Quick start

```sh
npx skills add timc0y/simple
```

Example design request:

```text
Use Simple to review this feature. Find the existing owner and ordinary path,
remove unnecessary complexity, and verify the behaviour we must preserve.
```

Example writing request:

```text
Use Simple to rewrite this technical plan for the people implementing it.
Keep the decisions, constraints, risks, unknowns and proof.
```

The skill works without a plugin or profile. A host plugin adds commands and lifecycle hooks. An optional `SIMPLE.md` adds repository facts.

## Method

Ask five questions before adding machinery:

1. **Outcome:** what must work, independent of the current implementation?
2. **Reality:** which users, obligations, data, contracts and unknowns exist now?
3. **Owner:** which ordinary path already succeeds, and what exactly obstructs it?
4. **Smallest change:** what can be deleted, reused or supplied without new concepts?
5. **Proof:** what independent caller-visible check distinguishes success?

```text
actual problem + repository reality + existing owner
  -> smallest complete change
  -> independent proof
```

| Observed obligation | Choice |
| --- | --- |
| No old callers and no retained data | Replace the obsolete design |
| Retained data but no old callers | Migrate data, not the old interface |
| A supported caller needs the old path | Use a bounded adapter with an end condition |

Simple minimizes concepts, states, workflows and decisions. It does not minimize lines at the expense of correctness, security, accessibility or proof.

Simple adapts selected techniques from [PStack and Ponytail](upstream/README.md). The [pinned source inventory](upstream/coverage.md) records adoption, adaptation and exclusion. Archives are review material, not active skills. Evaluation history is not a superiority claim.

## Commands

Commands are optional entry points into one method, not a required sequence. Only `init` and `check` have deterministic CLI implementations.

| Agent request | Purpose |
| --- | --- |
| `simple init` | Establish a repository route and truthful context profile |
| `simple audit` | Review observed complexity and ownership, read-only by default |
| `simple board` | Seek evidence-backed independent views on a decision |
| `simple research` | Resolve a decision with sources and bounded probes |
| `simple work` | Complete a defined local outcome and reconcile its truth owners |
| `simple reconcile` | Refresh repository guidance and fulfilled temporary context |
| `simple plan` | Plan the smallest truthful change without implementing it |
| `simple review` | Review a design, document, plan or diff |
| `simple write` | Produce plain, accurate developer writing |
| `simple round` | Carry one multi-session outcome and open decisions |
| `simple emulate` | Apply a documented operator *method*, not a persona |
| `simple check` | Validate routes and profile structure |

See [command guidance](skills/simple/references/commands.md). A workflow name does not authorize pushing, deploying, publishing or changing external accounts.

## Writing and interfaces

- Lead with the answer.
- Keep facts in their owning source.
- Keep reasons beside the decisions they support.
- Preserve constraints, recovery, proof, risks and unknowns.
- Remove filler, repetition, generic introductions and ceremony.
- Use [writing guidance](skills/simple/references/writing.md).

For materially different or converging consequential options, Simple may use bounded [verbalized sampling](skills/simple/references/architecture.md#explore-when-options-converge). Response probabilities are exploration aids, not confidence scores.

[Interface Craft](https://github.com/timc0y/interface-craft) owns interface composition and design review. Simple retains requirements, implementation ownership, [copy fidelity](skills/simple/references/writing.md#interface-copy) and [verification](skills/simple/references/verification.md#ui-and-visual-equivalence). [Research decisions](research/README.md) separate evidence from design guidance.

## Add repository context

A `SIMPLE.md` profile records facts an agent cannot infer safely: users, operators, contracts, production data, owners, supported paths, checks and reconsideration conditions.

Initialize from a source checkout:

```sh
node skills/simple/scripts/simple.mjs init /path/to/repository
```

Validate:

```sh
node skills/simple/scripts/simple.mjs check /path/to/repository
```

The initializer scaffolds or upgrades `AGENTS.md` and `SIMPLE.md` without inventing facts. For agent-assisted setup, ask: “Use simple init. Set this repository up from observed truth.”

Use the [profile template](skills/simple/assets/SIMPLE.template.md) and [authoring guide](skills/simple/references/profile-template.md). Nested profiles must state which root obligations still apply; hooks do not merge silently. Keep private transcripts, keys and machine-specific context in ignored `.local/` storage.

## Install

Choose one normal route.

**Agent Skills**

```sh
npx skills add timc0y/simple
```

**Codex plugin**

```sh
codex plugin marketplace add timc0y/simple
codex plugin add simple@timc0y-simple
```

**Claude Code plugin**

```sh
claude plugin marketplace add timc0y/simple
claude plugin install simple@timc0y-simple
```

**Local checkout / development**

```sh
npm run install:local
```

The local installer links one shared skill into the supported hosts. It checks every destination first, replaces only stale symlinks, never overwrites real files or directories, does not update plugin caches and does not enable hooks.

### Optional Codehygiene

Install with a local install:

```sh
npm run install:local -- --with-codehygiene
```

Requirements and behavior:

- Requires existing `uv` and Python 3.10+.
- Installs Codehygiene 0.4.0 from a pinned source commit into an isolated uv tool environment.
- Does not download Python or forcibly replace an existing tool.
- Stops before Simple links change if tool installation fails.
- The ordinary install needs neither `uv` nor Python.

Add the checker to an existing skill installation:

```sh
node /path/to/simple/scripts/codehygiene.mjs install
```

Scan explicit files:

```sh
node /path/to/simple/scripts/codehygiene.mjs scan --base HEAD path/to/file.ts
```

`--base` focuses candidates on changed lines, including staged and unstaged edits. Untracked files are scanned in full; omit `--base HEAD` to scan whole files. Output keeps raw flags, counts out-of-range flags and reports unread lines, clipped columns and encoding limits. The scan is local, downloads nothing and fixes nothing. A missing tool, invalid comparison or failed scan is an error, not a clean result.

The detector is unchanged. Output is optional review input, not a quality grade or evidence of improved precision. See [verification guidance](skills/simple/references/verification.md#optional-codehygiene).

### Optional Landmines testing checks

Requirements: existing Node.js 22.18+ and npm. No Bun or global npm package. The normal install stays offline.

Opt in:

```sh
npm run install:local -- --with-landmines
```

Install and scan without changing host links:

```sh
node /path/to/simple/scripts/landmines.mjs install
node /path/to/simple/scripts/landmines.mjs scan --json -- tests src
```

`/path/to/simple` is the installed skill directory. In this checkout the helper is `skills/simple/scripts/landmines.mjs`.

Install behavior:

- Uses `npm ci --ignore-scripts` in a Simple-owned, lock-fingerprinted directory under `~/.local/share/simple/landmines`.
- `SIMPLE_LANDMINES_HOME` selects another tool-cache root.
- Pins Landmines **0.0.0** and Oxlint **1.81.0** with transitive integrity in the bundled lockfile.
- The reviewed GitHub manifest says 0.1.0; that is not the installed npm version.
- Scanning never downloads tools, fixes code or writes project configuration.
- Installation makes no hook or cache changes outside its owned tool directory.

Selected checks cover fixed real-time sleeps, retry/timeout masking, polling of spy/request state and lenient MSW startup. Mocks, comments, explicit return types, file names, test location and exports are not banned. Built-in categories and nested Oxlint configurations are disabled for this separate invocation; project lint commands are unchanged. Diagnostics keep upstream identity and exit status. A violation is nonzero; an unavailable or no-files run is not a pass.

This is source-pattern inspection, not proof that tests exercise real behavior. Installation and real-engine fixtures were verified on macOS; other platform packaging is unverified.

Reviewed legacy exceptions use exact per-file counts:

```json
{ "no-fixed-sleep": { "tests/legacy.test.ts": 1 } }
```

```sh
node /path/to/simple/scripts/landmines.mjs scan --allow landmines.allow.json -- tests
```

The pinned plugin rejects counts above **or below** the allowance in a linted file. For `no-flake-masking`, timeout sites are counted while retries remain errors. Remove entries at zero. Use explicit relative paths, never globs, and include those files in the scan. Deleted, ignored or unselected files do not receive that rule's stale-entry check. Explain each retained exception in the project's testing owner; do not generate a baseline merely to pass.

After installation, `npm run test:landmines` runs real-engine fixtures and fails rather than skips if the toolchain is missing. `npm test` stays offline and checks helper/installer contracts. See the [adoption record](research/landmines-2026-11-17.md).

### OpenCode

Choose the adapter for the installed major version. Do not load both.

- V1 registers [`.opencode/plugins/simple.mjs`](.opencode/plugins/simple.mjs) through `plugin`.
- V2 registers the [plugin directory](integrations/opencode-v2/package.json) through `plugins`.
- Keep the complete checkout beside the adapter.

### Antigravity

```sh
agy plugin install https://github.com/timc0y/simple
agy plugin list --json
```

Optional PreInvocation context:

```sh
node skills/simple/scripts/antigravity.mjs config
```

The command prints configuration for review; it does not write it. Merge the named `simple` block into the existing hook file without replacing other hooks. See [host setup](docs/hosts.md).

Gemini CLI is retired. Antigravity's `.gemini/config` and `.gemini/antigravity-cli` paths are native Antigravity paths, not Gemini CLI support.

### Update installed plugins

```sh
codex plugin marketplace upgrade timc0y-simple
claude plugin update simple@timc0y-simple -y
```

Restart Claude Code after updating. Review new or changed Codex hooks before trusting them. Repository `main` may contain unreleased changes. Plugin manifests currently identify the **0.8.2** release family.

## Activation and hooks

- Claude and Codex use the shared hook on start, resume, fork and compaction.
- OpenCode V1 uses the project instance; V2 resolves each session independently.
- Antigravity's optional hook injects system context before model invocation and suppresses unchanged repeats for the same conversation.
- Adapters do not override permissions, create synthetic user requests or continue a completed task.
- Hook output does not prove host delivery, model adherence or compaction survival.

Inspect local context inputs without printing private content:

```sh
node skills/simple/scripts/simple.mjs check --context
```

This reports source hashes, source identity, the installed skill and assembler. It does not hash every specialist reference and does not establish host delivery or model application. After resume or compaction, verify mutable status from its owning source.

The optional operator [`Attention name:`](skills/simple/assets/OPERATOR.template.md) rule requests a name prefix in ordinary final prose, except exact-format replies, code, documents and subagent reports. It is not a hallucination detector. No hook repairs, retries or blocks a finished answer over a missing name.

Hook action-pattern matches are advisory. User authorization, scope changes, withdrawals and native host permissions remain authoritative. Post-edit reminders cannot change an edit already submitted.

## Evidence

Model evaluations are mixed and task-specific. Positive screens, ties, regressions, invalid runs and corrections remain visible. Repository tests and formatting markers do not prove broad model performance.

Start with:

- [evaluation decisions](evals/results/README.md)
- [evaluation protocol](evals/README.md)
- [research decisions](research/README.md)

`evals/results/` retains raw material for reproducibility. `upstream/` retains pinned archives, licences and checksums. Do not publish private transcripts or credentials as fixtures.

## Repository layout

- [`skills/simple/`](skills/simple/SKILL.md): shared skill, references and profile CLI
- [`commands/`](commands/work.md), [`scripts/`](scripts/context.mjs), [`hooks/`](hooks/hooks.json): thin host surfaces
- [`test/`](test/reliability.test.mjs): deterministic regression tests
- [`evals/`](evals/README.md): fixtures and retained evaluation evidence
- [`site/`](site/index.html): static Cloudflare Pages site
- [`upstream/`](upstream/README.md), [`research/`](research/README.md): source provenance and research decisions

## Development

```sh
npm test
node skills/simple/scripts/simple.mjs check
npm run test:behavior
npm run test:preservation
npm run test:workflow
git diff --check
```

GitHub Actions runs Linux tests, a targeted Windows hook/profile subset, the profile check and a Claude plugin installation probe. Model-behaviour claims require matched, source-identified runs under the [evaluation protocol](evals/README.md).

For changes or bug reports, see [contributing](CONTRIBUTING.md).
Licensed under [MIT](LICENSE).
