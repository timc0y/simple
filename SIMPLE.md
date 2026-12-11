# Simple

## Reality

- Tim maintains and uses this portable agent skill; external installed users are not established.
- Supported hosts: OpenCode, Claude Code, Codex and Antigravity. Gemini CLI is retired by owner direction; its research is historical.
- Public contracts: shared skill, references, commands, profiles, supported plugin manifests and hooks.
- Preserve published entry points except the retired Gemini extension.
- No application runtime, persistent production data, external consumers, PR-watch requirement, second task queue or universal app framework is established.
- Incorrect local guidance can misdirect agents. Do not invent users, obligations, deletion permission or verification results.

## Preserve

- One shared method with progressive disclosure, not host-specific instruction copies.
- Repository facts, real compatibility, recovery obligations and independent proof.
- User scope and authority across corrections, interruptions and handoffs.
- Raw evaluation evidence, negative results, source provenance and licences.
- Unknown host delivery and model adherence as unknowns.

## Current boundary

- Claude Code and Codex share `hooks/hooks.json` and `scripts/hook.mjs`. Session sources: startup, resume, clear, compact and fork. Codex requires local review/trust for changed hooks.
- Assembled context is capped at 10,000 characters. SessionStart and SubagentStart set Codex `additionalContextLimit` to `0` because the assembler owns that strict cap; reminder-only tool hooks do not.
- OpenCode V1 uses `.opencode/plugins/simple.mjs`. V2 uses `integrations/opencode-v2` and resolves each session location.
- Antigravity uses root `plugin.json`. Optional PreInvocation context comes from the installed skill's `scripts/antigravity.mjs`; user hook configuration is not overwritten.
- Antigravity context uses the documented nested `systemMessage` injection shape. Because injected steps remain in history, the adapter stores only a digest and timestamp per conversation in temporary state to suppress unchanged repeats. That state is not repository truth or proof of host retention.
- Antigravity's `.gemini/config` and `.gemini/antigravity-cli` paths are native Antigravity paths, not Gemini CLI support. Multiple workspace roots produce a diagnostic, not a guessed profile.
- All adapters use `skills/simple/scripts/context.mjs`. The root script is a compatibility re-export; skill-only diagnostics need no checkout files.
- Context is bounded and source failures are independent. Diagnostics identify exact raw source bytes and installed skill/assembler files, not every reference or model state.
- T3 Code is a supported-host orchestrator, not a fifth Simple host. Its permission, Stop and application-context machinery is not adopted.
- The optional name marker defaults off, preserves exact-format exceptions and never establishes correctness. No Stop hook reopens completion; no hook grants permissions.
- Action and writing reminders are advisory. Native permissions and conversation authority remain authoritative.
- Host-contract tests exercise adapters and payloads, not live model compaction survival or natural activation. `docs/hosts.md` owns installation details and evidence boundaries.

## Ordinary paths

- `skills/simple/SKILL.md` and `skills/simple/references/` own the method. Commands and manifests expose that source.
- `README.md` owns first-use guidance; `docs/hosts.md` owns host configuration and verification. `AGENTS.md` owns read order, owners and authority.
- `scripts/link-skill.mjs` preflights six local links for four hosts and shared discovery. It never replaces real files/directories, updates plugin caches or authorizes hooks.
- Optional Codehygiene and Landmines helpers are bundled; `README.md` owns setup and limits. Neither installs during scan.
- `simple.mjs init` scaffolds routes and an incomplete profile. `setup` remains an alias. `check` validates structure; `check --context` adds source identities without printing operator contents.
- `audit`, `board`, `research`, `work`, `reconcile`, `plan`, `review`, `write`, `round` and `emulate` are judgement entry points, not a compulsory sequence. Temporary artifacts end when evidence has a durable owner.
- The lead owns synthesis and final verification. Subagents are bounded and read-only unless assigned exclusive paths; one writer owns each file.
- `evals/README.md` owns evaluation protocol; result directories retain raw evidence; `evals/results/README.md` owns decisions. Frozen historical runners are not automatically current host contracts.
- `upstream/` and `research/` are inactive reference material. Adapt useful techniques in existing owners instead of installing another workflow stack.

## Proof

- `npm test`: deterministic repository, context, installer and host-contract tests.
- `node skills/simple/scripts/simple.mjs check --context`: profile and local emission validation.
- `npm run test:behavior`, `npm run test:preservation`, `npm run test:workflow`: fixture verifier checks, not model runs.
- `git diff --check`: patch whitespace.
- CI: full Linux tests, selected Windows hook/profile tests and a Claude plugin installation probe. Do not call the Windows subset the full suite.
- Model claims require matched evaluations with actual host/version identities. Structural checks do not prove instruction quality.

## Reconsider when

- Add a host only after explicit owner direction.
- Change a host adapter when a documented contract or reproduced native failure requires it.
- Add instruction text only when it expresses a needed decision and preserves existing obligations; measure any claimed gain.
- Add profile layering only for an observed nested-profile need with a tested merge rule.
- Keep the ordinary skill route until every supported host demonstrates reliable native delivery.
- Add runtime or persistent state only when an existing owner cannot satisfy a concrete requirement.
