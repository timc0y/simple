# Prove the requested behaviour

Use for product verification, reusable verification procedures, UI parity or test-first implementation. Use the independent-proof rule in `architecture.md` for ordinary changes that need no larger procedure.

## Choose the checks

- Map each requested outcome to an observable result before changing implementation.
- Include failure or recovery when its consequence matters.
- Use existing tests, product controls and operations guide.
- Add a verification tool only when existing tools cannot prove the relevant behavior.

For a repeatable product procedure, record in the existing verification owner:

| Fact | Required content |
| --- | --- |
| Preconditions | Build, account, target, data and access |
| Entry point | Exact command or user interaction |
| Evidence | Expected result and meaningful side effects |
| Recovery | Resolution for partial or uncertain effect |
| Cleanup | Resources this check owns and may remove |

Use `repository-work.md` for start, identity, action, observation and cleanup. Confirm identity before destructive or external actions. Missing credentials or unavailable devices make the check blocked; they do not change promised behavior.

## Optional Codehygiene

When installed and relevant:

```sh
node /path/to/simple/scripts/codehygiene.mjs scan --base HEAD path/to/file
```

- Replace `/path/to/simple` with this skill's directory.
- Omit `--base HEAD` for a whole-file view.
- Installation is optional.
- Run the helper's `install` action only when installation is requested, not merely to finish an ordinary Simple task.

Interpretation rules:

- Output contains observations for review, not a quality grade or prescribed rewrite.
- Raw flags are retained; flags outside changed lines are counted.
- Related context can fall outside changed-line focus.
- Untracked files are scanned in full.
- Read coverage fields before treating an empty candidate list as absence of flags.
- Separate existing issues from this change.
- Preserve useful comments, domain names, validation and recovery.
- Do not require a clean score or rewrite sound code to satisfy the checker.

Limits:

- Examines character patterns, not program behavior.
- Input is limited to 2,048 lines and 128 columns per line.
- Non-ASCII characters collapse.
- A clean result cannot replace tests, type checks or proof of the requested outcome.
- The helper changes presentation and focus, not detector accuracy.

## Optional Landmines testing checks

For JavaScript/TypeScript testing policy:

```sh
node /path/to/simple/scripts/landmines.mjs scan --json -- tests src
```

- Use this skill's directory.
- Install only when requested through the helper's `install` action or checkout flag `--with-landmines`.
- Ordinary use stays offline.

Pinned policy:

- Checks fixed sleeps, retry/timeout masking, polling of spy/request state and lenient MSW starts.
- Does not ban controlled provider responses, comments, explicit return contracts or project test layout.
- Read the diagnostic and test boundary before acting.
- Replacing the implementation under test differs from providing a controlled response to verify caller failure handling.
- Use the real SDK or implementation when its behavior is the claimed proof.
- Intercept a network boundary when appropriate and prove unintended requests fail.

Waits and exceptions:

- Await the operation or an observable completion signal, not a guessed delay.
- Do not delete a wait and leave an assertion that runs before the work.
- Clock/timer tests may control time.
- Lock or process tests may require bounded observation that the interface cannot expose.
- Preserve meaningful coverage and document narrow exceptions rather than adding public API for lint.
- `--allow` per-file counts ratchet exceptions: new violations and stale counts in selected files fail.
- Keep exception reasons beside the project's testing contract.
- Do not blanket-disable rules or bless all current output.

Limits:

- Custom timeouts are flagged syntactically; inflation is not proved.
- The pinned MSW rule accepts callbacks without checking that they throw.
- A clean result cannot prove network isolation.
- Aliases, nesting and dynamic behavior may escape static detection.
- Keep normal tests and checks.
- No model-quality claim follows.

[Setup and allowance format](https://github.com/timc0y/simple/blob/main/README.md#optional-landmines-testing-checks) · [Sources, reproduction and limits](https://github.com/timc0y/simple/blob/main/research/landmines-2026-11-17.md)

## Rendered text evidence

When interface wording, slot fit or repeated claims affect the requested outcome:

- Use Interface Craft's content and layout guidance to decide what matters.
- Measure through the host browser or a verified project collector.
- Record provider, URLs, viewport dimensions, supported checks and capture limitations.
- Keep measurements separate from review candidates.
- Do not assume a design skill includes a scanner or add a second collector to Simple.

Evidence rules:

- Keep the exact report, capture identities, configuration, coverage omissions and failed captures.
- A completed process does not mean a complete site or journey was reviewed.
- Distinguish source length from rendered lines, page totals from viewport counts, and lexical/declared matches from verified meaning.
- A smaller word count or lower warning count is not proof of improved understanding.
- Before changing copy, check conditions, actions, numbers, labels and deliberate repetition against task and source.
- Recheck the affected rendered state.

Ownership:

- Capture tool: measures rendered UI.
- Interface Craft: supplies design judgement.
- Communicator: handles approved voice/meaning evidence.
- Parallax: coordinates product review and may import the report as candidate evidence.

Parallax import cannot complete readiness, supply missing images or establish specialist visual review.

## Applying an external recommendation

When a selected guide or rule changes implementation:

- Retain source and version.
- Name the affected contract.
- Connect rule to preconditions, action, expected result, observed result and evidence in the verification owner.
- Check requested behavior.
- Mark untested claims explicitly.
- For browser-platform checks, read current primary platform documentation and verify host browser capabilities.
- Apply relevant Interface Craft guidance and Parallax's evidence contract when available; preserve their state and screenshot needs.
- Do not install another workflow merely because the source demonstrates one.

A source read or clean partial scan cannot establish behavioural compliance.

## Test-first work

- When a cheap local regression test can reproduce the defect, make it fail for the intended reason first.
- Implement the smallest complete fix and rerun it.
- For a feature, prove one useful vertical slice before expanding.
- Do not write a large speculative test surface ahead of an unsettled contract.
- Use repository test style and public interfaces.
- Do not impose test-first ceremony on copy edits or work only a real device can establish.

Check the check:

- A known defect must fail.
- A valid alternative implementation must remain acceptable.
- For an encoded guard, test a representative original error and a valid counterexample.
- A passing check alone does not prove the guard would have prevented the error.
- A missing import, unreachable assertion or empty artifact is not a useful regression signal.
- Keep baseline failures separate from change-caused failures.

## Invariants and test repair

Use generated boundary cases when the input space matters more than examples:

- State the property independently of implementation.
- Examples: blank stays off; separate projects stay separate; output stays bounded; optional failure does not erase healthy evidence.
- Include valid counterexamples.
- Retain the smallest failing input.
- Avoid generators that filter away needed cases.
- A small deterministic loop is enough when no property-testing library is needed.

Before repairing a test, distinguish:

- stale selector
- invalid fixture
- broken harness
- product regression

Preserve the original acceptance outcome. A skipped required test, weaker assertion, replaced baseline or unbounded retry does not turn a broken feature into a pass. After harness correction, exercise a known product regression to show the check still rejects it. Record unavoidable blocked checks as blocked, not successful.

[Playwright's test-agent workflow](https://playwright.dev/docs/test-agents) is one automated test-repair example. Simple keeps the acceptance contract outside the repairing agent's discretion. No browser framework is required for unrelated work.

## UI and visual equivalence

For exact visual parity:

1. Capture the baseline before the change.
2. Match viewport, data, interaction state, fonts and rendering conditions.
3. Compare relevant states with the existing screenshot or image-diff tool.
4. Inspect differences before attributing them to implementation.
5. Use an established tolerance for nondeterministic rendering.
6. Report unmatched regions explicitly.
7. Never change baseline or tolerance merely to pass.

For a redesign:

- Approved intent is the target; pixel equality with the old design is not.
- Exercise keyboard use, focus, accessible names and important interactions.
- A screenshot does not prove submission, persistence or recovery.

For design quality, use [Interface Craft's contribution review](https://github.com/timc0y/interface-craft/blob/main/references/design.md#review-what-each-layer-contributes) with real content and state:

- Record observed element, effect on the person's task, responsible owner and justified change.
- A familiar style, matching UI smell or unusual option is not evidence of defect or improvement by itself.
- Preserve meaningful identity, persistent statuses and decision-relevant technical information.
- Use conditional exploration only when the design choice remains open.
- Routine review does not require generating alternatives.

## Keep proof current

- After source, contract or environment change, repair affected verification steps in their owner.
- Recheck stale instructions against the real operation.
- Preserve required coverage when a selector, command or test seam changes.
- For each material outcome, report passed, failed, blocked or untested with evidence and limit.
- Use `delivery.md` when proof must remain attached to a review or release artifact.

Adapted from PStack's [verification creation](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/create-verification-skill/SKILL.md), [verification maintenance](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/maintain-verification-skill/SKILL.md), [TDD](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/tdd/SKILL.md) and [visual-parity](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/visual-parity.md).
