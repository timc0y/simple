# T3 Code and host hook research — 11 December 2026

## Question

Which current T3 Code, host-hook and harness mechanisms justify a Simple adapter change?

## Method

- Primary host documentation read on 11 December 2026.
- Public T3 Code source inspected at [`4cba472e`](https://github.com/pingdotgg/t3code/commit/4cba472ed2eaeb82b25ed218fa5f85b2ec66cce5).
- Local hook subprocesses, Claude plugin validation and a Claude init-only hook execution ran after the changes.
- No model quality, compaction-survival or model-visible provider delivery benchmark ran.

## Host evidence

| Surface | Observed mechanism | Decision |
| --- | --- | --- |
| [Claude hooks](https://code.claude.com/docs/en/hooks) | `additionalContext`, `systemMessage`, `initialUserMessage` and plain stdout are capped at 10,000 characters per string. Larger output is saved in the session directory and replaced by a path plus a preview of up to 2,000 characters. | Cap assembled context at 10,000 characters. Do not rely on a spill file or preview to preserve repository facts. |
| [Claude hook events](https://code.claude.com/docs/en/hooks) | SessionStart covers startup, resume, clear, compact and fork. SubagentStart accepts context. Newer events cover prompt submission, compaction, model switches, configuration, directories, files, permissions, tasks, stop and interruption. | Keep SessionStart, SubagentStart, PreToolUse and PostToolUse. They cover Simple's existing context and advisory-reminder owners. The other events have no present Simple requirement or cannot inject context. |
| [Codex hooks](https://learn.chatgpt.com/docs/hooks) | Codex spills hook output over a default threshold of roughly 2,500 tokens into `<temp_dir>/hook_outputs/` and gives the model a preview. `additionalContextLimit: 0` passes complete additional context; the docs warn to use `0` only when the hook enforces a strict output cap. | Set `additionalContextLimit` to `0` only for SessionStart and SubagentStart because the assembler already enforces a strict 10,000-character cap. Do not set it for reminder-only tool hooks. |
| [Codex hook trust](https://learn.chatgpt.com/docs/hooks) | Codex records trust against each exact hook hash; new or changed non-managed hooks are skipped until reviewed. | Preserve the existing review warning. A plugin installation does not authorize hooks. |
| [Antigravity hooks](https://antigravity.google/docs/hooks/) | Hooks belong in workspace `.agents/hooks.json` or global `~/.gemini/config/hooks.json`; CLI `settings.json` hooks are not loaded. `injectSteps` uses `{ "systemMessage": { "systemMessage": "..." } }`; `ephemeralMessage` is deprecated. Injected system steps remain in conversation history, so the host documentation says not to repeat unchanged text on every PreInvocation. | Emit the nested `systemMessage` shape. Suppress unchanged repeats per conversation using a state file containing only a SHA-256 digest and timestamp. Keep only opt-in PreInvocation context. |
| [OpenCode V2 server plugins](https://dev.opencode.ai/v2/docs/build/plugins/server/) | Model requests are split into `context`, `compaction`, `generate` and `title`. Hooks can mutate system, messages, tools and options. Compaction can set `result` and skip the model call. | Keep the existing `context`, `compaction` and `generate` registrations and title exclusion. Do not replace compaction, mutate tools/messages/options, route models or intercept HTTP/WebSocket/retry behavior. |
| OpenCode permissions | OpenCode exposes permission evaluation surfaces. | No adoption. Simple does not grant or deny permissions. |

## T3 Code evidence

T3 Code [describes itself as driving existing agent harnesses](https://github.com/pingdotgg/t3code/blob/4cba472ed2eaeb82b25ed218fa5f85b2ec66cce5/docs/user/README.md#L19), not as one itself.

Observed in the inspected source:

- The Claude adapter installs `canUseTool` in every permission mode for T3's own approval and question flow: [`ClaudeAdapterV2.ts`](https://github.com/pingdotgg/t3code/blob/4cba472ed2eaeb82b25ed218fa5f85b2ec66cce5/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2937).
- The same adapter injects T3 browser or device instructions into native subagents through SDK SubagentStart `additionalContext`: [`ClaudeAdapterV2.ts`](https://github.com/pingdotgg/t3code/blob/4cba472ed2eaeb82b25ed218fa5f85b2ec66cce5/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2780-L3020).
- It can register a Stop callback for T3 orchestration: [`ClaudeAdapterV2.ts`](https://github.com/pingdotgg/t3code/blob/4cba472ed2eaeb82b25ed218fa5f85b2ec66cce5/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L3007).
- The Codex adapter tracks client `additionalContext` per thread and restores it after compaction on Codex versions before 0.171: [`CodexAdapterV2.ts`](https://github.com/pingdotgg/t3code/blob/4cba472ed2eaeb82b25ed218fa5f85b2ec66cce5/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L2415-L2525).
- The Codex adapter observes `hook/completed`, surfaces warnings as system notices and records a stop reason supplied by a hook: [`CodexAdapterV2.ts`](https://github.com/pingdotgg/t3code/blob/4cba472ed2eaeb82b25ed218fa5f85b2ec66cce5/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L5944-L6005).

Decision: no fifth adapter. These mechanisms solve T3-owned orchestration: permissions, application instructions, turn control, user interface and recovery. Simple owns repository reality, operator context and advisory reminders. It does not own an application runtime, permission broker, turn controller or compaction summarizer. T3 users receive Simple through the underlying supported host.

## Implemented consequences

- `MAX_CONTEXT_CHARS` is 10,000.
- SessionStart and SubagentStart carry `additionalContextLimit: 0` for Codex.
- Guard reminders show at most five matches, clip each pattern to 120 characters and count omissions.
- Antigravity emits the nested `systemMessage` shape.
- Antigravity suppresses unchanged injections for one conversation and emits again when the content or conversation changes.
- Existing no-Stop and no-permission-decision tests remain unchanged.

## Non-adoptions

- Stop, SubagentStop, PermissionDenied or continuation hooks: would reopen completion or influence permission behavior.
- PermissionRequest, OpenCode permission evaluation or Claude `canUseTool`: Simple does not decide permissions.
- UserPromptSubmit injection on every prompt: duplicate cost without a state-change requirement.
- PreCompact or PostCompact side effects: Simple has no runtime state that must be written there; SessionStart `compact` already reloads context after compaction in Claude and Codex.
- Prompt, HTTP, WebSocket, retry, model-resolution or generation routing hooks: no present repository-truth requirement.
- Replacing compaction results: Simple supplies recovery sources; it does not own summarization.
- T3-specific instruction text: violates the shared-method boundary.

## Evidence boundaries

- Claude Code 2.1.341 `plugin validate --strict --json` accepted the shared hook file and reported no schema error for `additionalContextLimit`; strict mode still failed the package because the existing plugin icon warning is treated as an error. A separate `claude --init-only --plugin-dir` run loaded the plugin, executed SessionStart and validated the hook JSON. This proves hook loading, not model delivery.
- Contract tests execute hook subprocesses and adapters. They do not prove native host delivery, model attention, compaction survival or better task outcomes.
- The 10,000-character cap prevents Claude's documented string spill when output is produced as intended. It does not bound sensitive content already present in source files.
- Codex's token threshold is approximate. `additionalContextLimit: 0` is justified only by Simple's independent character cap; it is not a general recommendation for other hooks.
- Antigravity deduplication state stores hashes, not content. It avoids documented history growth but does not prove injected context survives compaction. A payload without a conversation id keeps the older always-inject behavior.
