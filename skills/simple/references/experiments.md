# Prototypes and measured improvement

## Scope

Use to choose between uncertain designs, compare implementations or improve a measured outcome through repeated experiments. A known local fix needs no experiment programme.

## Prototype a decision

- Name the decision and the observation that would settle it.
- Build the smallest useful probe in disposable local space.
- Use a real integration when its behaviour is the question; a mock cannot answer it.
- For UI alternatives, give variants stable labels and exercise the actual interaction.
- Use reference apps when their design choices can reduce invention.

Boundaries:

- keep prototypes separate from production state;
- state omitted concerns and which observations remain valid despite those omissions;
- use results to choose implementation;
- never quietly ship prototype shortcuts;
- keep a probe that already meets the full production contract rather than rewriting it merely because it began as a prototype.

## Compare alternatives

- Use `board.md` for competing judgments.
- Use `architecture.md` for design criteria.
- When source evidence cannot settle a consequential tradeoff, compare runnable alternatives against the same contract.
- Keep candidate workspaces independent and shared inputs fixed.
- Use native worktrees or existing host isolation; a single sequential worker is valid.

Winner selection:

1. requested behaviour;
2. independent evidence;
3. integration work;
4. maintenance;
5. operating cost;
6. reader effort;
7. elegance.

Never let cost or elegance outrank requested behaviour or evidence.

Integration:

- inspect the actual selected artifact before integration;
- rerun affected checks against the final tree;
- reviewer agreement and a winning prototype do not prove the integrated result.

Quality comparisons:

- hide candidate labels from reviewers when possible;
- keep task and acceptance criteria identical;
- score working behavior, solution quality and cost separately;
- a polished but incomplete answer cannot win by style;
- blind preference is not a substitute for executable acceptance checks.

## Improve a metric

1. Define realistic workload and requested outcome.
2. Choose metric, direction and meaningful improvement threshold.
3. Set run budget and stopping condition before trials.
4. Prove measurement detects a known difference.
5. Record baseline variation and required behaviour checks.
6. Freeze measurement procedure and candidate inputs.
7. Make one interpretable change per trial.
8. Measure result and check preserved behaviour.

For each run, count:

- consumed input;
- completed work;
- successful outputs;
- skipped or failed records;
- timing.

Reject a speedup caused by doing less work or skipping a required output.

Evidence:

- keep accepted and rejected trials in one existing evidence owner;
- record hypothesis, artifact, result and decision;
- preserve evidence before reverting an unsuccessful trial;
- never discard user changes or unrelated accepted work;
- if measurement changes, start a new comparison and keep old results.

Stopping:

- stop at agreed budget, achieved target or concrete blocker;
- report missed targets honestly;
- never relax a target or repeat until a lucky pass appears;
- a plateau can justify a different hypothesis within budget, not endless unattended work;
- a simpler implementation with unchanged performance is maintenance improvement, not a speed gain.

Cost accounting:

- count all billed attempts: preflight, solvers, follow-ups, retries and graders;
- reserve bounded call/spending allowance before launching when the provider supports it;
- a post-run token total is not a hard spending cap;
- missing usage remains unknown, never zero;
- preserve aggregate allowance on resume;
- stop rather than relaunch indefinitely.

Agent evaluations:

- test reference retrieval separately from execution;
- freeze actual installed skill content, source revision, host version and configuration;
- a repository version label does not identify a stale installed copy;
- use realistic near-miss negatives for activation;
- use independently checked artifacts for completion;
- a path mention is not a successful read;
- a successful read is not evidence of correct work;
- failed or ambiguous instrumentation is invalid evidence, not valid non-activation;
- keep invalid counts visible.

Publication:

- publish synthetic fixtures, redacted proofs and minimal usage metadata;
- never copy private transcripts, operator settings, identities, prompts or tool outputs merely because the host can collect them;
- capture only categories needed for the question, with user authority.

The [Agent Skills evaluation guidance](https://agentskills.io/skill-creation/evaluating-skills) provides a source-backed comparison pattern; adoption here is methodological, not a new measured performance claim.

Keep:

- held-out tasks;
- matched tools;
- per-capability failures.

A higher total does not cancel a lost requirement. Use the repository evaluation protocol and user's model selection.

Adapted from PStack's [prototype](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/prototype.md), [arena](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/arena/SKILL.md) and [hillclimb](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/hillclimb.md) workflows. Simple preserves useful negative evidence and uses proportionate isolation instead of mandatory parallel trials.
