# Capability profiles

## Scope

Use one canonical Simple skill. Adapt guidance amount to observed model and harness behaviour, not marketing names or assumptions about a model family.

- Maintained host adapters: OpenCode, Claude Code, Codex, Antigravity.
- Historical comparison with another host does not add it to supported scope.
- Inspect installed host version, active skill path and actual permissions before using a capability.
- API-shaped test doubles do not establish native support.

## Delegation tiers

Subagents are optional. Use them only when the host exposes delegation and a bounded independent task could improve the result.

Use host/subagent capability information:

- models;
- effort controls;
- permissions;
- context modes.

Do not require an alias the host does not expose.

Routing:

- narrow repeatable evidence work: least costly suitable model;
- interpretation, independent solutions and falsification: stronger capability;
- ambiguous synthesis and difficult-to-reverse decisions: most capable available model;
- host-provided capability information is the contract; model names change.

Selection rules:

- choose the least costly model likely to complete the bounded role;
- use more reasoning effort only when ambiguity or consequence needs it;
- inherit the current model when selection is unavailable;
- complete in lead context when delegation is unavailable;
- state when a review was not independent.

Escalate when evidence shows assigned capability is insufficient:

- bounded interpretation was wrong;
- material conflict;
- public contract;
- retained data;
- security;
- recovery;
- other difficult-to-reverse consequence.

## Autonomous

Use for strong frontier models and tasks with safe, inspectable actions.

Provide:

- requested outcome;
- nearest `SIMPLE.md` facts that change the decision or writing;
- hard constraints and authority boundary;
- existing owner and ordinary path when known;
- independent proof and explicit stop conditions.

Writing tasks also need:

- reader;
- destination;
- source facts;
- plain-output standard.

Do not prescribe a document outline when the model can choose the smallest useful structure.

Operator emulation also needs:

- documented doctrine;
- source;
- repository facts;
- proof boundary.

Ask for independent baseline and doctrine pass without scripting the conclusion.

Avoid:

- enumerating obvious tool calls;
- repeating the core method in several forms;
- default worked examples.

Let the model choose the route while preserving the contract.

## Guided

Use when:

- the model misses scope, ownership or proof without structure;
- the task has consequential state transitions.

Make decision stages explicit:

1. establish reality;
2. identify owner;
3. name obstruction;
4. choose smallest design;
5. remove displaced machinery;
6. verify result.

Add one checkpoint before irreversible or externally visible actions.

Writing tasks:

- name required content;
- give a minimal allowed structure;
- state plain-Markdown constraints directly when the model otherwise adds tables, decorative headings, repetition or unsupported background.

Operator emulation:

- baseline;
- sourced doctrine;
- challenged requirement;
- blind spot;
- synthesis;
- proof.

State that personality imitation and simulated user evidence are invalid.

Use an example only when representative evaluation shows a short example fixes a repeatable failure without narrowing valid solutions.

## Scripted

Use for:

- compact models;
- repetitive operations;
- fragile procedures where variation has little value.

Move exact mechanics into inspected deterministic scripts. Give the model:

- narrow inputs;
- typed outputs;
- fixed validation;
- retry limits;
- success and failure stops.

Keep architectural judgement and approval outside the script. For repeated writing formats, use a small validated template or linter only when free-form guidance has a measured failure; do not turn ordinary Markdown into a publishing framework.

## Capability probe

Before adding guidance for a new model or harness, test whether it:

1. scopes the requested outcome without inventing future obligations;
2. finds the existing owner and ordinary path;
3. distinguishes missing evidence from permission to add or delete;
4. chooses independent proof rather than self-grading implementation details;
5. grounds progress claims in actual tool results;
6. stops at authority, evidence or recovery boundaries;
7. selects design or writing mode without unnecessary blending;
8. preserves material facts while removing repetition and filler;
9. produces plain Markdown without decorative structure unless requested;
10. selects relevant operator doctrine without anchoring on reputation;
11. distinguishes documented principles, inference, simulation and proof;
12. preserves doctrine blind spots and real safety boundaries.

Start with the autonomous profile. Add the smallest adapter for a witnessed, repeatable failure. Remove the adapter when later evaluations pass without it.

## Evaluation record

Record:

- skill commit;
- model revision;
- host or harness;
- reasoning setting;
- task;
- result;
- token use;
- latency;
- cost;
- interventions;
- operator-attribution errors;
- mode confusion;
- safety-boundary violations;
- grader evidence.

Compare no skill, canonical skill and canonical skill plus adapter on identical tasks. Keep an adapter only when it improves quality or cost without weakening the proof contract.
