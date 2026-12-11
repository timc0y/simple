# Repository audit

## Scope

Use for a quick or scoped audit. For a deep, whole-repository or multi-lens review, also read [`multi-lens-audit.md`](multi-lens-audit.md).

Operating rules:

- use light crawling agents for bounded evidence collection when available and useful;
- the audit must also work in the lead agent without delegation;
- the lead reads the nearest `SIMPLE.md`, assigns non-overlapping questions, reconciles results and owns architectural judgement;
- read `model-profiles.md` when the host offers model selection.

Before reading source, read existing guides:

- `README`;
- `AGENTS.md`;
- `CLAUDE.md`;
- `CONTRIBUTING`;
- current-state and work-route documents;
- decision records relevant to scope.

Treat present-state prose and earlier reviews as dated claims to verify. Treat decisions and contracts as commitments whose current applicability must be traced, not proof of live state.

## Evidence lanes

1. **Reality:** entry points, packages, deployment targets, stores, public surfaces, operation, scale evidence, failure consequences.
2. **Ownership:** where important state and policy are defined, mutated, orchestrated and cleaned up; report duplicated or circular ownership as observed structure.
3. **Ordinary paths:** representative operations from entry point through decision, state change, effect and proof; record forks and bypasses.
4. **Compatibility:** migrations, legacy interfaces, aliases, versions, dual reads/writes, flags and adapters; identify concrete consumers or retained data.
5. **Complexity inventory:** single-use factories/interfaces, registries, pass-through layers, internal versioning, generic extension systems, repeated representations and abandoned paths. These are candidates, not violations.
6. **Proof and profile:** tests, builds, type checks, public/runtime checks and every `SIMPLE.md` claim supported, contradicted or left unknown by repository evidence.

Crawler assignment:

- give each crawler a concrete question and bounded scope;
- ask for facts, not architecture review.

Example prompt:

```text
Find every path that writes AccountState. Return its file, symbol, caller,
storage effect, and whether it uses the ordinary path. Do not recommend changes.
```

## Evidence contract

Normalize each result:

```yaml
finding: Two modules can update account state
status: observed
evidence:
  - path: src/accounts/update.ts
    symbol: updateAccount
scope_checked:
  - src/accounts
limitations:
  - Dynamic plugin loading was not resolved
interpretation: null
```

Rules:

- status: `observed`, `not_found`, `contradicted`, `unknown` or `inferred`;
- `not_found` is not proof of absence;
- material findings require file, symbol, command, history or other reproducible evidence.

## Synthesis

Lead responsibilities:

- resolve conflicts;
- distinguish code facts from human promises;
- decide which complexity pays rent;
- connect findings across lanes;
- state what requires owner confirmation;
- use engineering precedents to test reasoning, never as evidence;
- define independent proof and recovery before recommending removal.

Quick-audit scope:

- inspect profile, repository shape, obvious ownership seams and compatibility inventory;
- scope crawl to the user's target when given;
- do not silently escalate into the deep workflow.

## Shortcut debt

For a requested debt review:

1. Search existing shortcut comments and debt records before creating a ledger.
2. Use:

```sh
rg -n 'ponytail:|simple:' .
```

3. Inspect each match in context; quoted examples and unrelated labels are not debt.
4. Account for relevant ignored/generated areas separately when scope includes them.
5. Report each actual shortcut:
   - location;
   - present consequence;
   - known ceiling;
   - observable upgrade trigger.
6. Mark a missing trigger as unknown; never invent one.
7. Rank by current consequence and evidence that the ceiling is near, not age or line count.
8. Use the existing issue or code owner for accepted work.
9. A clean result needs no empty ledger.

Adapted from [Ponytail debt](https://github.com/DietrichGebert/ponytail/blob/0a4dd63ad4541f4f655c4108a295916f3c1d8fda/skills/ponytail-debt/SKILL.md) without requiring one comment syntax or a separate installed skill.

## Measured impact

For a requested gain report:

- select a real before-and-after revision or recorded run;
- separate completed behaviour, maintenance removed, runtime effects and agent process cost;
- use Git statistics to count changed source, not infer quality or lifetime savings;
- distinguish generated code, dependencies, tests and documentation from maintained implementation;
- keep failed cases and unresolved regressions visible beside aggregate results.

Without a matched baseline:

- report what changed;
- make no percentage-improvement claim.

An upstream benchmark measures its own conditions; it cannot establish Simple's performance. Use `experiments.md` for a new measurement. Adapted from the reporting purpose of [Ponytail gain](https://github.com/DietrichGebert/ponytail/blob/0a4dd63ad4541f4f655c4108a295916f3c1d8fda/skills/ponytail-gain/SKILL.md).
