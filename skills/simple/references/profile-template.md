# Repository profile

## Purpose

Use `SIMPLE.md` for local facts that materially change design decisions. Keep it short enough to inject at session and subagent start.

## Init

- Init copies the canonical template from `assets/SIMPLE.template.md`.
- The template deliberately marks the profile incomplete because a script cannot reliably infer users, production data or promises.
- Replace every prompt with an observed fact, owner commitment, explicit inference or explicit unknown.
- Remove the incomplete marker.
- Run `scripts/simple.mjs check`.
- Unknown is a valid current fact, not a placeholder.

## Claim classes

Classify every material claim as:

- observed fact;
- owner commitment;
- explicit inference;
- unknown.

Rules:

- cite observed facts;
- do not ask the owner again for cited facts;
- package visibility does not establish users, release stage, consumers, production data, compatibility or scale;
- absent files do not establish these facts.

## Owner questions

For `simple init`, report evidence first. Ask only for material facts still unknown:

- current users and release stage;
- operators;
- actual external consumers;
- published promises;
- production data a change must keep;
- compatibility commitments;
- current scale and failure consequences.

Ask about current or recent reality, not possible future use. Ask only when an owner-only answer changes the present boundary or requested work. Otherwise record:

- the unknown;
- its existing owner or work route;
- the event that would make it matter.

Do not keep setup incomplete merely because eventual users or operators are unknown.

## Required shape

Keep these headings exactly:

- `Reality`
- `Preserve`
- `Current boundary`
- `Ordinary paths`
- `Proof`
- `Reconsider when`

Temporary artifacts, including an open round, live in `simple/` beside the profile, never inside it.

Fact placement:

| Heading | Contents |
| --- | --- |
| `Reality` | current users, operators, consumers, contracts, data, compatibility, scale and failure consequences |
| `Preserve` | only obligations a change must keep |
| `Current boundary` | supported state today and evidence; express exclusions as positive current facts |
| `Ordinary paths` | each owner and existing mechanism, with observable behaviour the next agent can rely on |
| `Proof` | commands and independent checks; never restate the obligation |
| `Reconsider when` | each observable exit or redesign condition, stated once |

## Review

Compare every material claim with current repository evidence. Find:

- unsupported obligations;
- contradictions;
- absent paths;
- vague preservation or proof;
- unobservable conditions.

A published surface proves a contract, not an external user. Ask the owner when actual consumers remain unknown. Age alone is not evidence of staleness.

## Maintenance

When a change makes a profile claim false, update `SIMPLE.md` in the same change:

- replace the old owner;
- record the current boundary;
- remove fulfilled conditions;
- remove expired preservation duties;
- remove proof for behaviour that no longer exists.

Do not add another documentation system unless a present need requires it.

Preferred form:

> The current API serves only this application. Reconsider compatibility when another repository or published client depends on it.

Do not write generic principles here; they belong in the skill.
