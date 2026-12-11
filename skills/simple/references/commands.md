# Simple commands

Commands are independent entry points into one Simple method. They are not a mandatory lifecycle and must not duplicate the core skill.

For any command, use the procedure table under `simple work` to select specialist guidance. A plan, review or investigation uses that procedure within its own scope; it does not authorize implementation.

## `simple init`

Read `repository-work.md`.

- Inspect the repository.
- Run `scripts/simple.mjs init`.
- Record facts the repository can establish.
- Ask the owner only for material facts code cannot prove.
- Leave unknowns explicit.
- Add repository-specific read order, truth owners, work route, verification, authority and swarm boundaries to `AGENTS.md`.
- Do not copy volatile facts or generic Simple rules.
- Change only profile and agent-routing files unless the user authorizes more.

## `simple work`

Read and follow `simple work` in `repository-work.md`.

Select the relevant procedure from the request; the user need not name another command:

| Requested outcome | Read |
| --- | --- |
| Diagnose or fix a bug, regression, slow path or leak | `diagnosis.md` |
| Review type design or validation boundaries | `types.md` |
| Verify a product, maintain checks, use test-first work or match a UI | `verification.md` |
| Prototype, compare implementations or optimize a measured outcome | `experiments.md` |
| Build dependent stages, follow review, release with authority, pause or clean up | `delivery.md` |
| Recover context or learn from repeated corrections | `repository-work.md` |
| Review session history, capture conventions or improve a skill | `learning.md` |

These are conditional procedures, not a sequence.

## `simple reconcile`

Read and follow `simple reconcile` in `repository-work.md`; also read `refactoring.md`.

## `simple audit`

Read `audit.md`.

- Audit is read-only unless the user separately requests fixes.
- Quick audit result: verdict, evidence, present obligations, ownership and ordinary-path findings, unpaid complexity, profile contradictions, proof gaps, highest-value actions and material unknowns.
- For `simple audit deep` or requested multi-lens review, follow `multi-lens-audit.md`; do not impose that cost on a scoped audit.
- For shortcut debt or measured impact, use the corresponding section in `audit.md`.
- For complexity-only review, keep that scope while preserving affected contracts.

## `simple board`

Read `board.md` and `model-profiles.md`.

- Review a consequential decision through the smallest set of views that could change it.
- Delegation is optional.
- Keep available subagents read-only and assign capability by task shape.
- Without subagents, apply views sequentially and disclose that they were not independent.
- Return recommendation, strongest material dissent, unknowns and discriminating proof.
- Do not decide by vote.

## `simple research`

Read `research.md`.

- Resolve a decision-changing question from repository evidence, relevant sources and bounded experiments.
- Return findings, sources, recommendation and material unknowns.
- Product and external systems remain read-only unless separately authorised.
- Do not require a report or expand a narrow lookup into an investigation.

## `simple plan`

Read `writing.md`. Plan from repository evidence and return plain Markdown with only needed sections.

Cover:

- outcome
- relevant facts
- preserved and replaceable behavior
- existing owner and ordinary path
- stated requirement that most shapes the design, with evidence it is load-bearing
- smallest truthful design
- implementation steps
- complexity removed or avoided
- independent proof
- material risk, unknown or reconsideration condition

When the shaping requirement comes from the request rather than repository evidence and a materially simpler design exists without it, present both and ask. Do not drop it silently or build around it silently.

Include a precedent or named standard only when it improves the decision and prerequisites exist. Planning is read-only. Do not implement without authority.

## `simple review`

Review a design, plan, document or diff for the requested purpose.

Response shape:

- For explanation or comparison, answer that question.
- For safety/correctness/permission, open with the verdict: safe now, not safe until a named condition, or the user's decision with its reason.
- For defect review, lead with material findings ordered by consequence.
- Report no finding when evidence does not support one.

Check for:

- invented obligations
- a stated requirement honoured at unsupported cost
- divided ownership
- second paths
- unjustified compatibility
- displaced machinery left behind
- self-grading proof
- unrelated changes
- lost facts
- decorative or confusing prose

For each material finding:

- affected obligation
- evidence
- consequence
- smallest supported correction

Mark optional improvements as optional. Judge problem and remedy separately. If a governing rule is wrong, repair that rule rather than adding exceptions for symptoms.

For complexity findings, name location, unnecessary work and simpler replacement. Explain why replacement preserves the affected obligation. Source: [Ponytail's review](https://github.com/DietrichGebert/ponytail/blob/0a4dd63ad4541f4f655c4108a295916f3c1d8fda/skills/ponytail-review/SKILL.md). Never use a line-count target or fixed response limit to omit a material finding.

## `simple write`

Read `writing.md`.

- Create or revise a plan, document, comment, Markdown file, prompt, review, update or handoff.
- Read the nearest `SIMPLE.md` only for facts the content depends on.
- Preserve meaning.
- Use the smallest useful structure.
- Return plain Markdown or the requested comment without meta-commentary.
- Do not expand into design analysis unless the content requires it.

## `simple round`

Use for work spanning more than one session or compaction: a client ticket, an owner-funded investment in the same repository, or both.

Ownership:

- One file: `simple/round.md` in `simple/` beside the nearest `SIMPLE.md`.
- The folder holds temporary Simple artifacts: round, plan, audit, handoff.
- Delete each artifact when its work or evidence reaches a durable owner.
- The session hook injects the round with the profile so it survives compaction.
- Do not create a round for work that finishes in one sitting.

Read `writing.md`. On first call:

1. Copy `assets/ROUND.template.md` to `simple/round.md`.
2. Fill client ask verbatim, budget, investment goal in one sentence, stop condition and empty buckets.
3. Ask only for a material fact the conversation cannot supply.

On later calls, reply with exactly:

1. One state line: live version, HEAD, uncommitted files, last check.
2. Buckets: `Ticket`, `Investment`, `Blocked on client`, `Your call`.
3. `Decisions` with dates.
4. Stop condition and whether met.

Keep it to one screen. Name items by what the client or user sees, not code. End without an offer.

When the user answers a posed choice, append it to `Decisions` with date and decisive fact. Answer repeated questions from the file. Use this shape for status questions during a round.

`simple round close`:

- moves each surviving decision or obligation to its durable owner
- prints final state
- deletes the file
- does not close while the stop condition is unmet unless the user says so

## `simple emulate`

Read `operator-emulation.md` and only the selected lens file.

- Establish a baseline Simple solution.
- Apply documented doctrine independently.
- Require its blind spot.
- Synthesize against repository truth.
- Emulate a documented decision process, not personality or voice.
- Simulation is not proof; identify the independent check.

## `simple check`

Run `scripts/simple.mjs check`. This validates routing and profile structure; it does not verify that profile claims are true.
