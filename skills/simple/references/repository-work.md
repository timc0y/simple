# Repository work

Use for repository setup, end-to-end implementation, repository reconciliation, swarm coordination or release handoff. These workflows add terminal intent to the core method. They do not replace repository evidence or expand authority.

Only `simple init` may scaffold or upgrade Simple profile and routing files. Other workflows must not run init or change routing merely to make `simple check` pass. Report an out-of-scope setup defect without folding it into unrelated work.

## Keep one repository contract

A repository is easy to resume when:

- each consequential fact has one current owner
- one entry point routes unfinished work
- durable decisions, contracts, procedures, recovery knowledge and evidence remain in owning files
- temporary plans, reviews, audits, status notes and handoffs disappear after obligations or evidence move to durable owners
- Git preserves superseded prose unless an external compatibility promise requires a live pointer

Rules:

- Keep temporary Simple artifacts in `simple/` beside the profile.
- Delete each artifact after its work or evidence reaches a durable owner.
- Do not impose a fixed documentation tree.
- Reuse sound current owners.
- A small repository may keep source truth in `README.md` and deployed truth in one operations guide.
- A larger repository may route distinct defect, provider, product and implementation queues through one work index when their lifecycles differ.

`AGENTS.md` owns the repository operating contract:

- read order and exact truth owners
- route to unfinished work
- verification and release entry points
- local-only data, shared infrastructure and external-action boundaries
- lead, subagent and writer authority

Do not copy volatile deployed identities, counts, dates or queue state into `AGENTS.md`. `SIMPLE.md` keeps only facts that can change a design decision and points to detailed owners instead of restating contracts.

## Make the system easy to drive

Design the repository as one connected control system:

- one obvious entry point supplies minimum current context
- each consequential state, policy and transition has one owner
- inputs, effects, interruption, cleanup, failure, recovery and exit conditions are inspectable at the owning boundary
- commands expose enough identity and result state to distinguish target success from nearby local, stale or partial success
- feedback arrives at the earliest truthful surface
- proof progresses from local to live, device, account, distribution or user only when applicable
- each completed change reduces future discovery and coordination

Before adding a guide, index, wrapper, workflow or automation, name the repeated search, handoff, tool sequence or failure it removes. If it removes none, do not add it. Put durable knowledge in the existing owner and delete the temporary container that discovered it.

Recurring verification sequence:

1. Start the system.
2. Confirm intended build, process, account and target.
3. Drive the real entry point.
4. Check result and effects.
5. Keep useful failure evidence.
6. Clean up resources the check created.

Do not stop unrelated processes. A nearby build does not prove the edited source. Source: [PStack's verification workflow](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/create-verification-skill/SKILL.md); the recipe need not become another skill.

For an agent-operated control surface:

- Reuse the application's existing CLI, API or server before adding a dashboard.
- Map each control to an authorized operation with an observable result.
- Validate external input.
- Keep credentials at the server or existing secret owner.
- Use the shared operation's retry and uncertainty rules.
- Prove real effect, failure response and teardown through the intended caller.
- Treat hosting or exposing a service as a separate authorized transition.

Source: portable purpose of PStack's [make-bot-ui](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/make-bot-ui/SKILL.md), without its provider-specific runtime.

## Coordinate one swarm

Authority:

- One lead owns scope, synthesis, shared truth, authority decisions and final proof.
- Subagents collect bounded evidence read-only unless the lead assigns exclusive write scope.
- Use one writer per file or shared state.
- Subagents do not create plans, reviews, audits, status documents or queue entries unless the outcome needs that artifact and the lead names its owner.
- Agreement is not proof; the lead resolves conflicts with repository evidence and discriminating checks.

Use `model-profiles.md` when model selection is available. Model families and cost tiers are host concerns.

A delegated assignment names:

- one question or outcome
- source snapshot
- required evidence
- authority
- exclusive paths, if any
- budget
- stop condition

Prefer native host limits and cancellation over a new supervisor. Workers return completed, failed, cancelled or blocked with artifact identity and remaining uncertainty. The lead accounts for unfinished and cancelled work, rejects duplicate results and rechecks changed source before integrating. Cancel obsolete workers and clean up only temporary resources created for this task; never broaden authority.

After interruption:

- Establish whether an operation failed or merely lost its reply.
- Use the operation's receipt, transaction ID, idempotency key or current state before repeating a consequential write.
- Treat a worker's final message as a report, not a receipt.
- Reconcile changed destinations, withdrawals and completed one-time approvals before resuming.
- Keep evidence and recovery with their current owner.
- Do not create another general-purpose transaction journal inside Simple.

## `simple work`

Use when the user wants the named repository outcome implemented, not merely reviewed or planned.

Authority boundary:

- Default authority covers local repository edits needed for that outcome.
- It does not include commit, push, deploy, release, account mutation or deletion of external state without explicit authorization.
- Explicit authorization needs a clear request or approval, not a particular wording.
- Use active conversation to recover approved actions, work, destination and conditions.
- Approval of a concrete proposal carries through status questions, corrections and interruptions.
- Honor later withdrawals and read-only limits.
- A completed one-time delivery does not authorize new work.
- An explicit standing grant continues within its bounds.
- Finish authorized, reviewable work before asking for missing approval at a new external transition.

Procedure:

1. Read the repository contract and inspect the working tree. Establish truth owners, ordinary product path, release path and history.
2. Give subagents only bounded questions that can change the answer. Keep synthesis and shared files with the lead.
3. Make the smallest truthful change through the existing owner and ordinary path.
4. Prove the outcome through an independent applicable surface. A local check is not live, device, account, distribution or user proof.
5. Inspect the final diff. Reconcile only owners it made false. Remove completed queue instructions and fulfilled temporary context after moving durable evidence.

Completion rules:

- Account for affected public surfaces and complete user journeys as passed, failed or untested, with reasons for gaps.
- A component check does not prove the full journey.
- An observed failure remains unresolved until a completed retest establishes recovery.
- An unanswered check is unknown, not a pass.
- For resumable workflows with external effects, confirm or recover each effect before durably advancing progress.
- Use idempotency where supported.
- Check interruption points through the owner.
- An output file alone does not prove stage completion.
- A blocked stage remains blocked until its obligation is met.

In handoff, name each check that ran, what it establishes and what remains unverified. Never imply live, device, hardware, account, distribution or user proof from a local or structural pass.

Continue until the requested outcome is independently proved or an exact authority, hardware, account or external dependency blocks it. Name the blocker and smallest clearing action. Do not turn an intermediate result into another plan for the user to reissue.

## Continue after a correction or interruption

Recover:

- active outcome
- latest correction
- completed work
- remaining obligation
- relevant authorization
- current repository state

Check working tree and existing evidence before repeating an edit or experiment. Keep unaffected requirements. Replace an earlier decision only where new evidence or correction changes it.

After interrupted mutation:

- Establish what took effect before retrying.
- Resume at the first unproved step.
- Put costly discoveries in their existing owner when another session needs them.
- Do not create checkpoint documents for short tasks.
- Keep private session evidence locally ignored; public guidance remains self-contained.
- Bind recovered proof to the source, configuration and target actually checked.
- Recheck what changed or remains uncertain.
- Keep applicable evidence and rejected alternatives.

Source: [PStack's recall workflow](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/recall/SKILL.md).

When a correction recurs, identify the failure before adding another rule:

- guidance missing
- guidance unread
- guidance misunderstood
- guidance contradicted
- available tool unable to obey it

Repair that cause in the existing owner. Prefer a constraint, tool affordance or meaningful check when it can prevent the mistake. Preserve the reason and counterexample. Source: [PStack's reflect workflow](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/reflect/SKILL.md). Do not turn every correction into a new document or ceremony.

## `simple reconcile`

Use when the user says to reset, clean, consolidate or reconcile repository direction and documentation. Default authority covers local repository guides, profiles, plans and documentation. Change source or external state only when also requested.

Start read-only. For every proposed deletion or consolidation, check:

- current owner
- callers and links
- retained data or evidence
- compatibility and recovery obligations
- independent proof

Then:

1. Repair contradictions in the durable owner.
2. Move each surviving obligation or evidence once.
3. Retarget real callers.
4. Delete the fulfilled container and completed queue instruction.
5. Run structural and behavioural checks against the final tree.

Age, line count, missing callers or a newer review are not deletion proof. Preserve unknown obligations and unrelated user changes. Do not create archive trees, document registries, freshness timestamps or empty documentation categories.

## Review and release phrases

- “Swarm review this”: use `simple audit` for repository investigation or `simple board` for one consequential decision.
- Keep reviewers read-only and require novel, sourced evidence.
- A release request must name the intended external transition or be unambiguous in the repository release contract.
- Follow the guarded release path and verify source, artifact, deployed identity, compatibility and rollback as applicable.
- Stop at a missing human, account, hardware or recovery gate.
- Never infer production deployment from `work`, `finish`, `reset` or `reconcile`.

## Set up or roll out

For a new repository:

1. Run `simple init`.
2. Establish observable profile facts.
3. Add only repository-specific operating facts to `AGENTS.md`.
4. Create a truth owner, work route, decision log, contract, runbook or evidence file only when existing information needs that lifecycle.

The scaffold's incomplete marker means prompts remain, not that every owner-only fact must have an answer. Remove it after every prompt is replaced by evidence, a commitment, an explicit inference or an explicit unknown. Route material unknowns to their owner or work queue instead of inventing answers or blocking setup indefinitely.

Before handing off init, check:

- `AGENTS.md` contains repository-specific read order, truth owners, work route, verification, local/external authority and one-lead/one-writer boundary.
- `## Simple` is only the compact invocation router created by init, not a copied method.
- `SIMPLE.md` says `unknown` or `not observed` for users, operators, data, consumers, scale or consequences that evidence cannot establish.
- Only profile and routing files changed.
- The incomplete marker is gone.
- The applicable local check passed.

For an existing repository:

1. Map current owners.
2. Repair the highest-consequence contradiction first.
3. Migrate callers.
4. Remove duplicate spoken rules.
5. Leave the smallest owner set the product and operations need.
