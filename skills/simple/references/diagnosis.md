# Diagnose a failure

## Scope

Use for bugs, regressions, slow operations, leaks and supplied runtime traces.

- Requested diagnosis: return evidence and cause; do not silently implement a fix.
- Requested fix: continue through implementation and verification.

## Triage a reported issue

Before classification:

- read the report, relevant replies and available attachments;
- distinguish defect, performance problem, feature request and question by intended behaviour;
- trace enough cause to avoid routing a symptom to the wrong owner;
- search existing issues, commits and open fixes by source link, signature and affected operation;
- treat a possible duplicate as uncertain; do not create another issue merely because titles differ.

Existing fixes:

- verify the artifact against the reported symptom before writing a competing fix;
- distinguish an explicit implementation owner from a bot that only gathered evidence;
- preserve current ownership and coordinate through the authorized lead;
- use `delivery.md` for authorized issue creation, replies or review follow-through.

Adapted from Benny's [triage](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/automations/benny/skills/triage-issue-reports/SKILL.md) and [existing-fix verification](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/automations/benny/skills/reproduce-and-fix-issues/SKILL.md) in the PStack source archive. Automated intake still needs a configured host and explicit write authority.

## Establish the mechanism

1. Establish expected result and affected user operation.
2. Reproduce the failure on the reported surface when access permits.
3. Check build, target, input and environment against the report.
4. Trace the operation through callers, state changes and effects.
5. Choose an observation that separates remaining explanations.
6. Confirm the mechanism with runtime evidence or a focused reproducer.

Bug findings require:

- reachable input;
- caller path;
- wrong effect.

Keep a plausible but unobserved mechanism labelled as a hypothesis. After several fixes built on the same premise fail, test that shared premise before proposing another patch.

Limits:

- nearby local success does not disprove production failure;
- when reproduction is unavailable, state that limit;
- distinguish supported hypothesis from confirmed cause;
- use logs, captured artifacts or a safe local model to make progress;
- never fabricate the original failure;
- never ask the user to repeat work the agent can perform.

Regressions and fixes:

- use `research.md` to compare relevant history and prior behaviour;
- inspect sibling callers before fixing a shared boundary;
- keep instrumentation that supports the diagnosis;
- remove temporary instrumentation when its evidence is preserved;
- discard unsuccessful experimental edits without reverting unrelated work.

After a fix:

1. repeat the original reproducer;
2. test an affected sibling or nearby countercase;
3. use `verification.md` for proof;
4. report what failed, established cause, change and what checks proved.

## Performance and runtime artifacts

Measure user-visible cost before choosing an optimization. Keep workload, environment, units and sample conditions with the result. Separate elapsed latency, total work, resource use and tail behaviour when they change the decision.

Artifact rules:

- use native tools or an existing parser before writing another parser;
- CPU profile: find the expensive path and callers;
- heap snapshot: trace retained objects to retaining owner;
- blocked process: identify the wait and resource that can release it;
- preserve source maps, build identity and uncertainty in symbol attribution;
- an unmapped hot frame is evidence of cost, not proof of a source-level cause.

| Evidence | Candidate | Obligation to preserve |
| --- | --- | --- |
| Work has no supported consumer | Remove it | Hidden consumers and retained state |
| Identical work repeats | Reuse or cache results | Identity, freshness and invalidation |
| Many calls pay the same fixed overhead | Batch them | Ordering, partial failure and response limits |
| A scan dominates | Index, prune or partition | Update cost and complete results |
| Independent operations wait in sequence | Run them concurrently | Shared limits and state ownership |
| Optional work delays interaction | Defer or reschedule it | Eventual completion and cancellation |
| One slow replica dominates a read | Consider a bounded redundant read | Capacity, cancellation and actual read-only semantics |

Never duplicate a mutation to reduce latency without a proven idempotency contract. Compare before and after on the same workload and surface. Use `experiments.md` for sustained optimization or competing implementations.

Adapted from PStack's [bug-fix](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/bug-fix.md), [performance](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/perf-issue.md) and [trace-forensics](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/trace-forensics.md) workflows. Simple uses the available surface and tools; it does not require a particular host or automatic delegation.
