# Types and trust boundaries

## Scope

Use when types, state representations or input validation can prevent an actual caller error.

- Preserve the repository's language and authoritative schemas.
- Do not introduce a type framework merely to apply this reference.

## Boundary rules

- Parse untrusted data at its entry boundary into the domain's supported representation.
- Reuse the existing schema library or parser when available.
- Keep business decisions independent of transport where that removes repeated policy or simplifies proof.
- Keep transport and effect adapters thin without scattering one operation across pass-through files.
- Validate again when trust, provenance or mutability changes; static types cannot prove current external state.

## Representation selection

| Observed problem | Useful representation | Limit |
| --- | --- | --- |
| Contradictory status fields | Explicit variants with associated data | One derived status can be simpler than a state machine |
| Two identifiers are accidentally interchanged | Distinct domain types or named arguments | Do not brand every primitive without a caller risk |
| An operation cannot accept an empty sequence | A validated nonempty sequence | A total sum still accepts an empty sequence |
| New variants silently bypass a handler | Exhaustive matching | Unknown external values still need boundary handling |
| A hand-written shape drifts from a protocol | Schema-derived types | Runtime data still needs validation |

Constraints:

- a start plus duration does not ensure a valid range when negative or non-finite durations remain possible;
- prove numeric constraints at construction rather than assuming a renamed field enforces them;
- strengthen a type where a real operation would otherwise be partial;
- stop when added precision buys no useful protection.

## TypeScript

- Treat external values as `unknown` until validation establishes their shape.
- Use discriminated unions for meaningful variants.
- Use `never` checks for exhaustive handling.
- Use schema inference or existing type utilities before copying another owner's interface.
- Prefer `satisfies` when checking an object against a type without assertion is the actual need.
- A type assertion does not perform runtime validation.
- A custom type guard must check the claim it makes.
- Keep unavoidable assertions narrow and record the external guarantee that justifies them.

## Diagnostics

- Use repository diagnostics to report operation identity and relevant failure state.
- Keep secrets out of diagnostics.
- CLI: standard output may be the public interface.
- Service: use the established structured logger when available.

Adapted from PStack's [boundary discipline](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/principle-boundary-discipline/SKILL.md), [type-system discipline](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/principle-type-system-discipline/SKILL.md) and [TypeScript guidance](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/typescript-best-practices/SKILL.md).
