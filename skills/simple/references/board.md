# Decision board

## Scope

Use for a consequential decision with:

- more than one plausible answer;
- a material unknown;
- competing obligations.

Do not use for:

- routine reversible change;
- an objective question tools can answer;
- work with one clear owner and ordinary path.

Subagents are optional. Use them only when the host supports them and an independent view could change the decision. The workflow must complete without delegation.

## Prepare the decision

Evidence packet:

- decision and required outcome;
- observed facts, explicit commitments and material unknowns;
- current owner and ordinary path;
- options or provisional answer when that reviewer should see them;
- consequence of being wrong;
- available independent proof.

Use existing audit evidence. If facts are missing, use the bounded evidence lanes in `audit.md` before asking for opinions.

## Select the smallest useful board

| Role | Capability | Input and purpose |
| --- | --- | --- |
| Scout | light, read-only extraction | Bounded facts and limitations; no design opinion |
| Independent solver | medium judgement, fresh context | Problem and evidence without the lead's provisional answer |
| Challenger | medium judgement | Provisional answer; falsify assumptions, ownership, consequences and proof |
| Consequence reviewer | medium judgement | One demonstrated concern: public contract, retained data/rollback, security/privacy, operations/recovery, user outcome or maintainability |
| Adjudicator | heavy judgement | Material disagreement survives evidence check, or decision is difficult to reverse |

Rules:

- never invent a stakeholder or concern to fill a seat;
- one independent solver is enough for a second opinion;
- add another view only when it can expose a different failure consequence;
- never ask several agents the same broad question;
- agreement is not independent evidence.

## Run and synthesise

- Give reviewers fresh context when the host permits.
- Share the evidence packet, not reviewer conclusions.
- Keep reviewers read-only.
- The lead retains the authority boundary and owns synthesis/edits.

Reviewer response shape:

```text
Verdict:
Decision-changing evidence:
Assumption or unknown:
Likely failure mode:
Smaller alternative:
What would change this view:
```

Synthesis rules:

- resolve differences through repository evidence, explicit commitments and discriminating proof;
- no majority vote;
- no average self-reported confidence;
- report recommendation, strongest material dissent, remaining unknowns and distinguishing check.

Without delegation:

- apply the same views sequentially in lead context;
- state that reviews were not independent;
- never block the task;
- never treat self-review as independent confirmation.

Read `model-profiles.md` to route each role by current host capability. Model names are examples, not requirements.

## Refute a specific finding

Separate discovering suspicious code from establishing one finding as real.

Give the reviewer:

- exact claim;
- input;
- caller;
- source revision;
- alleged effect.

Ask them to disprove it through:

- upstream constraints;
- unreachable paths;
- valid recovery;
- counterexample.

Rules:

- do not reward finding volume;
- return `confirmed`, `refuted` or `unresolved` with decisive evidence;
- confirmation needs a reachable failure or independently checked mechanism;
- a theoretical pattern is insufficient;
- missing access is unresolved, not a false positive;
- consequential claims: compare smallest failing input with a valid nearby case;
- preserve a justified minority finding rather than taking a vote.

Drawn from the verification focus of Trail of Bits' [fp-check](https://github.com/trailofbits/skills/tree/main/plugins/fp-check). Its source files are not copied into Simple or relicensed as MIT.

## Adversarial review and candidate selection

Adversarial review inputs:

- intended outcome;
- actual artifact;
- same acceptance criteria;
- independent first judgments kept separate.

Diff review:

- inspect changed obligations: validation, caller promises, authority, recovery, identity and externally visible state;
- follow affected callers and relevant history;
- a small diff can remove a large obligation;
- line count, caller count and reviewer confidence do not set severity.

Ask for:

- concrete counterexample;
- affected obligation;
- smallest supported correction.

Track each material finding as:

- accepted;
- deferred;
- rejected with reason;
- unresolved.

Keep a decisive lone finding even when others missed it. Never manufacture disagreement or require a fixed reviewer count.

Use `experiments.md` when reviewers compare runnable candidate artifacts rather than design opinions. Recheck the selected integrated artifact; review does not transfer automatically to a different patch.

Adapted from PStack's [interrogate](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/interrogate/SKILL.md) and [arena](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/arena/SKILL.md) workflows.
