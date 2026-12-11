# Plain developer writing

Use for plans, documentation, comments, Markdown, prompts, templates, help text, reviews, progress updates and handoffs. Writing is a first-class Simple mode. Use design analysis only when the content depends on a design decision.

## Standard

- Preserve material facts, decisions, constraints, caveats, proof, next actions and relationships.
- Start with the reader's question, answer, user-visible outcome or current state when the opening is open.
- Group reasons and evidence under the point they support.
- Use one term per concept. Use terms the reader already knows or define a new term plainly at first use.
- Use before-and-after pairs for changed numbers, labels, fields or wording when they aid understanding.
- Stay on the active request. Put unrelated findings on one line marked as not acted on.
- Give each self-chosen action its reason in terms of the reader's goal.
- Name actors when responsibility matters.
- Prefer direct constructions and short sentences.
- Prefer a concrete example or before-and-after account when abstract prose is hard to picture.
- When two cases are easy to confuse, show a nearby case where the answer changes and name the decisive fact.
- State concrete conditions, limits, units, ownership and failure behavior.
- Separate observed fact, inference, assumption and unknown.
- Instructions describe what to do, not what has happened. A command does not establish that it ran or what state exists.
- Use sentence-case headings and only as many as needed.
- Use plain Markdown. Avoid decorative formatting, emojis, icons, callout styling, ornamental separators, fake quotations and visual ceremony.
- Use bullets only for genuinely parallel items. Keep lists shallow. Do not fragment connected reasoning.
- Show at most five items per group, ranked by consequence, and count or name what is held back. This shapes presentation only; never limit analysis, search, tool results, retained evidence or completeness.
- Use a table only when row-and-column comparison is materially clearer.
- Use the smallest useful visual when it makes a flow, hierarchy, relationship or state change easier to inspect. Keep decisive evidence and uncertainty visible.
- Use code fences only for code, commands, schemas or literal machine-readable text.
- Use bold or italics only when emphasis changes action.
- Do not add a generic introduction, summary, FAQ, history or conclusion by habit.

## Match the form

### Comments

Use a comment for a non-obvious reason, contract, invariant, trap or invalidation condition. Ask which plausible wrong edit it prevents. Let code show visible operation.

```js
// Retry network failures only; validation failures are permanent.
```

Do not narrate clear code:

```js
// Retry the request when an error occurs.
```

### Plans

Include only what safe action needs:

- outcome
- relevant facts
- preserved behavior
- steps
- proof
- risks or unknowns
- reconsideration condition when one matters

Use plain headings and ordered steps. Each step must remove an observed obstruction. Do not add roadmaps, phases, status tables or ceremony without need. Recheck against the original problem.

### Documentation

- Lead with what the reader can do or decide.
- Keep each fact in its owning source.
- Put commands, examples, failure behavior and recovery beside the task that uses them.
- Show sequence or branch shape before detail.
- Update the source of truth directly; do not add another explanatory layer.
- For explanation, follow one concrete input through decisions, state changes and result.
- Explain a surprising boundary when evidence establishes why.
- Link the source that proves behavior.
- A file inventory alone does not explain a mechanism.

Form selection:

| Reader purpose | Dominant form |
| --- | --- |
| Learn through doing | Complete tutorial example |
| Complete a task | How-to steps |
| Retrieve facts | Reference |
| Understand mechanism | Explanation |

For “explain that more simply,” restate the same claim and limits in familiar language. For “teach me,” start with a concrete mental model and expand to the requested depth. Connect behavior with purpose only where historical evidence supports it. Use a diagram when it reduces explanation work; do not replace a requested walkthrough with a brief verdict.

Sources: PStack's [how workflow](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/how/SKILL.md), [technical-writing guidance](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/technical-writing/SKILL.md), [bro](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/bro/SKILL.md) and [teach](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/teach/SKILL.md).

### Interface copy

- Write from the person's task, available action and actual state.
- Keep implementation details when they change a decision, such as a verified privacy guarantee.
- Remove prompt history and technical labels that do not help the reader.
- State the action directly; do not add a slogan or repeated control label.
- Preserve consequential help, meaningful status and conditions when shortening.
- Use [Interface Craft's content guidance](https://github.com/timc0y/interface-craft/blob/main/references/content.md) when available.
- Check repeated copy at its shared owner and in representative rendered states.
- Fewer words alone do not establish better understanding.

Source: [LLM UI Smells](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb/3a763f1c06cd710e21c7d5966256ac6ac8809e2c) and [supplied post](https://x.com/newsycombinator/status/2129609420149809417). Treat examples as inspection prompts, not universal bans on styles or useful information.

### Prompts

State:

- outcome
- relevant context
- hard constraints
- authority boundary
- required proof
- stop conditions

Avoid repeated instructions and examples that do not fix a measured failure.

### Reviews, updates and handoffs

- Lead with outcome or finding.
- For “is this safe/correct/okay?”, open with the verdict: safe now, not safe until a named condition, or the reader's decision with its reason.
- Include evidence that changes confidence, exact blocker or remaining risk and next meaningful action.
- Put decisive observations beside consequential claims.
- Keep supporting detail in its owner; retain facts that change the reader's decision.
- Report failure as location, expected, actual, cause and fix, in that order, without alarm words.
- State what ran and what was only read. Reading a script is not running it; an unrun check did not pass.
- State assumptions only when they can change the solution.
- Name blockers as exact missing authority, fact or dependency.
- Attach uncertainty to the affected claim and missing observation.
- An error that stopped does not establish a fixed cause.
- A successful tool call establishes only what that operation checked.
- Do not narrate routine tool use.

Example:

> The migration is unnecessary: the repository has no production data or external consumers. I replaced the schema directly and the test suite passes.

For a handoff, include only the needed parts:

- outcome
- artifact and target
- last verified state
- first unproved step
- remaining risk
- next-action owner
- existing authorization
- unknown effects
- evidence supporting the outcome
- what would change the conclusion

The receiver checks the artifact and mutable state before continuing; acknowledgment alone does not verify them. Repeat earlier commentary only when the final state needs it.

When rejecting or deferring a material review finding, explain the decision and decisive fact or trade-off. Keep a non-obvious reason in its owner when later work needs it.

## Editing

Choose the operation from the user's request. Do not make the human select a mode when the conversation establishes it.

| Requested operation | What may change |
| --- | --- |
| Explain | Develop the same claim and reasons at useful depth; preserve conditions and uncertainty. Simpler need not mean shorter. |
| Shorten | Remove introductions, repetition, filler, duplicated headings, decoration and optional background before material reasoning or actions. |
| Punctuation only | Change punctuation within the requested passage; preserve words, order and structure. |
| Light edit | Keep useful sentences and structure; fix the requested issue. |
| Restructure | Move supplied material while preserving causal links, emphasis, exceptions, prerequisites and citation attachment. |
| Compose | Build from brief and source. Ask only for necessary missing substance; do not invent it. |

Use the smallest change that fulfils the operation. Keep already-good wording. Compression succeeds only when the reader can still decide, operate, recover or verify correctly.

## Check the request and source

Before relying on the draft, derive the decisive questions:

- What must this reader understand or do?
- What would make the answer misleading?

Use the source plus explicitly approved corrections. A factual correction belongs to that task, not a universal writing rule. A later mention alone does not supersede an authoritative source. Resolve consequential conflicts from stated authority; ask when authority is unclear; preserve unaffected requirements. Later style edits must not restore an approved factual error.

Check once, repair, then recheck affected passages:

- Does the result fulfil the requested operation, purpose and exact constraints?
- For an explicit length bound, measure using the requested counting convention.
- Do not infer a maximum from a preference for brevity.
- Do not drop material obligations to fit a count; state real conflicts.
- Source to draft: did any material fact, reason, condition, exception, action or unknown disappear?
- Draft to source: is every added claim supported?
- Preserve who does what, to whom, when, under which condition and with what certainty.
- After moving or cutting text, do long-range exceptions still apply?
- Do citations, quotations and code remain attached to the same claims?
- Check exact requirements directly; judge meaning separately from wording similarity.

Stop when complete. Do not run an open-ended polishing or self-scoring loop. Keep detailed checks out of the response unless requested. Ask only when missing substance prevents a truthful answer.

Fidelity example: “Maya may send Lee the two files after approval” can become “After approval, Maya could send both files to Lee.” Swapping Maya and Lee preserves names and quantity but changes responsibility; removing approval loses a condition. Preserve domain terms and identifiers when they carry meaning; explain them rather than deleting the fact for style.

## Adapt to the audience

Keep facts, commitments and boundaries fixed. Change detail and action for the reader. Use destination conventions. Controlled technical English can help operational instructions; do not impose it on narrative or persuasive prose at the cost of purpose.

Before: “The destination schema is stale. The operator can refresh it and rerun the import.”

After for an operator: “The destination schema is stale. Refresh it, then rerun the import.”

After for a reviewer: “The destination schema is stale. The operator can refresh it before rerunning the import.”

Before: “The current endpoint remains available during the documented migration window.”

After for a user: “You can keep using the current endpoint during the documented migration window while you update.”

After for a reviewer: “The current endpoint remains available during the documented migration window.”

Do not turn audience adaptation into a new promise. If the source does not state a window, guarantee or supported caller, preserve that uncertainty.
