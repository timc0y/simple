---
name: simple
description: >-
  Apply first-principles reasoning grounded in repository evidence to find the
  smallest truthful software design and write concise, plain developer prose. Use when
  a change's owner, scope, compatibility, or proof depends on repository facts:
  architecture, refactoring, deletion, migration, fallbacks, audits, plans,
  documentation, reviews, and handoffs; and when asked what a documented engineer or
  operator would do. Not for a one-line answer, a lookup, or a single-file edit with
  no design decision. Read the nearest SIMPLE.md when repository facts change the
  answer.
---

# Simple

Find the least complicated solution that satisfies obligations that exist now. Truth requires observed requirements, repository facts or explicit commitments; hypothetical futures create neither obligations nor deletion permission.

Before a repository-dependent decision, read the nearest `SIMPLE.md`. If a material fact is absent, establish it or state the uncertainty.

## Modes

| Mode | Use for | Extra guidance |
| --- | --- | --- |
| `design` | Architecture, ownership, compatibility, migration, deletion, refactoring, system shape | This file plus routed references |
| `writing` | Plans, documentation, comments, Markdown, prompts, reviews, updates, handoffs | `references/writing.md` |
| `research` | Decision-changing uncertainty, existing implementations, sources, bounded experiments | `references/research.md` |

Choose the mode from the requested outcome, not a keyword. Do not turn writing into architecture review unless the content requires a design decision. Read `SIMPLE.md` for writing only when repository facts materially change what the writing must say.

## Method

1. **Frame:** establish who or what is affected, current behavior, required behavior and why the difference matters. Use existing conversation before asking.
2. **Separate evidence:** identify users, operators, consumers, contracts, retained data, commitments, scale and failure consequences. Separate observed fact, explicit commitment, inference, assumption and unknown.
3. **Name the invariant:** state the required outcome without naming the current implementation.
4. **Find the owner:** trace the ordinary successful path and exact obstruction. Before substantial invention, inspect working implementations, official clients, tests and previous fixes.
5. **Preserve or replace:** decide what must survive. Before moving ownership or adding a workflow, try supplying only the missing precondition through the ordinary path.
6. **Choose small:** use `references/architecture.md` before adding code, dependencies, abstractions, workflows or owners. Compare implementation, comprehension, verification and maintenance cost. A working existing tool is a completed solution.
7. **Expose reasoning:** current reality -> obstruction -> change -> outcome. Recheck every part against the original problem.
8. **Remove residue:** delete displaced routes, state, explanation and cleanup. Falsify the result through a surface independent enough to distinguish requested behavior from implementation.

The requested outcome defines success. Tests and metrics supply evidence about it; check what they exercise before letting a score change requirements. Do not discard wanted capabilities merely to improve a score.

## Corrections, recovery and authority

- A correction changes the affected premise, not the whole brief.
- Preserve the active outcome, unaffected requirements, accepted decisions and existing authorization.
- A status question does not cancel work. Informal wording or transcription error does not create an API, identifier or compatibility promise.
- After resume, compaction or conflicting handoff, recover the active outcome, unaffected requirements, explicit corrections, unresolved decisions and last verified state.
- Treat summaries and round files as pointers. Refresh mutable build, release, deployment, count and blocker state from its owner before calling it current; otherwise call it last-known.
- Formatting and attention markers do not establish factual correctness.

Before acting, recover authorization for the action, work and destination:

- Clear action requests, including requests phrased as questions, and natural approval of a concrete proposal count.
- Readiness questions, explanation questions, quotations and action mentions do not grant permission.
- Honor withdrawals, read-only limits and unmet conditions.
- Completed work ends one-time approval; explicit standing instructions remain valid within their bounds.
- Ask only when approval is missing, unclear or exceeded. Never require a particular word or re-ask for valid approval.
- Host permissions also apply.

## Writing order

1. Identify operation, reader, purpose, destination and source of truth.
2. Preserve material facts, decisions, constraints, caveats, next actions and their relationships.
3. Answer the reader's main question first when order is open.
4. Group reasons and evidence beside the point they support.
5. Use the smallest structure that makes the content usable.
6. Use direct sentences, one term per concept and explicit actors where needed.
7. Use plain Markdown: few headings, shallow lists, restrained emphasis, no decoration.
8. Remove generic introductions, repetition, filler and meaningless formatting.
9. Privately check omissions, additions, reasons, boundaries, risks, proof and unknowns against the request and sources. Repair failures, recheck affected parts, then stop.

Use a short example or the smallest useful visual when a flow, relationship, comparison or change is hard to picture in prose.

## Design principles

- KISS: simplest shape that satisfies reality.
- YAGNI: no hypothetical obligations.
- Chesterton's Fence: understand before removal.
- One clear owner hides necessary complexity.
- Every abstraction, state, workflow, compatibility layer and dependency needs a present requirement.
- Repository evidence decides how these principles apply.

## Stop and establish the missing fact

- A future possibility is the reason for a new concept.
- Existing code is the only evidence for compatibility.
- A second path is being added beside the ordinary path.
- Inaccessible state is being moved before ownership and access are distinguished.
- A replacement design does not name the ordinary path's exact obstruction.
- One requirement stated in the request, rather than a repository fact, is the exact obstruction to a materially simpler design.
- A supposedly primary path routinely fails while only its fallback works.
- An adapter has no named consumer or retained-state obligation.
- A named standard or engineering story is creating its own prerequisites.
- You cannot state how the result will be proved independently.

## Knowledge and reporting

- Write only what helps the next reader decide, operate, recover or verify.
- Let code explain what happens.
- Use comments for reasons, contracts, invariants, traps and invalidation conditions.
- Preserve expensive discoveries in an existing test, nearby comment or knowledge owner.
- Keep project-specific findings out of shared guidance.
- Lead communication with outcome, evidence, decisions, blockers, risk and next action.
- Do not narrate routine tool use or report while assigned, unblocked work remains.
- Stop early only for a blocker the human alone can clear; name it as the last line.

## Specialist routes

- Bugs, regressions, performance or runtime traces: read `references/diagnosis.md`.
- Type design, state variants or trust-boundary validation: read `references/types.md`.
- History recovery, repeated working conventions or skill improvement: read `references/learning.md`.
- Product verification, Codehygiene checks, test-first work or visual parity: read `references/verification.md`.
- Product interface composition, hierarchy, copy or visual refinement: use Interface Craft when available. Keep requirements, ownership and proof with Simple; let the design specialist judge the interface in its actual content and states.
- Prototypes, competing implementations or measured improvement: read `references/experiments.md`.
- Dependent feature work, review follow-through, authorized release or safe pause: read `references/delivery.md` and `references/repository-work.md`.
- Architecture, new abstractions or structurally different solution options: read `references/architecture.md`.
- Decision research, package selection or learning from a reference implementation: read `references/research.md`. Use a brief lookup for a narrow question.
- Compatibility, versioning, or migrations: read `references/compatibility.md`.
- Engineering precedents and examples: read `references/examples.md`.
- `simple audit`: read `references/audit.md` and use objective crawling agents when available; keep architectural judgement with the lead agent.
- `simple board`: read `references/board.md` and `references/model-profiles.md`. Use optional independent views for consequential decisions; synthesise in the lead.
- `simple init`, `work`, `reconcile`, `plan`, `review`, `write`, `round`, `emulate`, or `check`: read `references/commands.md`. For repository setup, end-to-end work, reconciliation, swarm coordination, or release handoff, also read `references/repository-work.md`.
- A status question during work that spans sessions or a compaction: read `references/commands.md` under `simple round`.
- Plans, documentation, comments, Markdown, prompts, reviews, updates, or handoffs: read `references/writing.md`. Use writing mode without expanding into design analysis unless the content requires it.
- Asked what a documented engineer, company, or operator would do: read `references/operator-emulation.md` and only the selected lens file. Emulate the documented doctrine, never the persona, and only when requested.
- Adapting guidance to a model or harness: read `references/model-profiles.md`.
- Refactoring or deletion: read `references/refactoring.md`; for deletion tooling, also read `references/deletion-tools.md`.
- Any task that creates, reviews, or changes `SIMPLE.md`: always read `references/profile-template.md` before writing. Run `scripts/simple.mjs init` or `scripts/simple.mjs check` when the task needs it.

## Truth maintenance

Before handoff after repository changes:

- Update each truth owner made false by the change.
- Remove completed instructions from ordered queues.
- Delete temporary plans, reviews, audits, status notes and handoffs after their evidence has a durable owner.
- Leave unrelated documents alone.
- Never delete a decision, contract, retained evidence, recovery path or unknown obligation.

Keep implementation, tests, comments, documentation and handoff consistent.
