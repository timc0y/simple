# Architecture

Use when introducing or changing modules, services, ownership, state or abstraction boundaries.

## Raptor: simplify the system boundary

Raptor 3 did not make rocket engineering easy. It internalised secondary flow paths and cooling so exposed plumbing, heat shields and supporting vehicle hardware could be removed. Capability increased inside the boundary; complexity decreased outside it.

Apply the same test to software:

- Put unavoidable complexity behind one clear owner.
- Remove adapters, parallel paths and support machinery made unnecessary by that boundary.
- Judge the whole system, not one component's visible line count.

Sources: [SpaceX's Raptor comparison](https://x.com/SpaceX/status/1819795288116330594), [SpaceX's 2026 technical disclosure](https://content.spacex.com/cms-assets/FINAL_Documents%20and%20Updates/SpaceX%20-%20EU%20Prospectus%20%28Approved%20by%20Bafin%29%20-%20June%205%2C%202026.pdf).

Use `examples.md` when another precedent exposes the decision more clearly. A precedent guides attention; it does not supply missing repository facts.

## Find the ordinary path

1. Observe the real system and name the owner.
2. Trace the ordinary successful path.
3. Reduce the exception to the smallest native adapter.
4. Keep policy and validation at the owning boundary.
5. Hide necessary complexity behind a small interface.
6. Prove behavior through the owner's public surface.

Rules:

- Prefer deep modules over pass-through layers.
- Keep related knowledge local.
- Extract shared knowledge, not incidental syntax.
- Use linear control flow and explicit state transitions.
- Preserve useful structure and identity; do not flatten objects, records or errors only to reconstruct them later.
- Inspect real input, state and output before adding workarounds for an assumed cause.
- Establish eligibility, access and required capability before ranking candidates or reporting success.
- Verify through the intended caller. A shell success may still be unusable through the client or permission boundary.
- Share mechanisms without erasing domain policy. Identical storage can still mean different lifetimes, absence meanings or recovery rules.
- Encode repeated mechanical mistakes in an existing schema, constraint or tool instead of repeating prose.

## Shape the domain before the layers

For a new stateful design:

1. Sketch valid states, transitions and one real caller before splitting files.
2. Make important distinctions explicit in the domain model.
3. Replace contradictory booleans with a state machine when needed.
4. Replace repeated selection policy with a table when needed.
5. Use neither for a short operation with one stable path.
6. Use `types.md` when types can remove a real invalid state or caller error.

For a novel, consequential decision:

- Compare structurally distinct options.
- Include the existing owner or platform solution when viable.
- Name what each option removes, what it makes harder and what evidence could reject it.
- Use `experiments.md` when a small prototype can settle the choice.
- Compare the complete user experience: waiting, recovery and accessibility.
- Do not trade a worse user outcome for implementation convenience.

When additions repeatedly cause friction, ask how the design would look if the new requirement had existed from the start. Use that answer to find a simpler boundary, not to justify an automatic rewrite. Preserve contracts and move only what evidence supports.

Sources: PStack's [domain modeling](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/principle-model-the-domain/SKILL.md), [design-space exploration](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/principle-exhaust-the-design-space/SKILL.md), [experience-first principle](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/principle-experience-first/SKILL.md).

## Explore when options converge

Use a bounded verbalized-sampling pass only when:

- the user asks for materially different directions, or
- consequential proposals repeat the same mechanism.

Input:

- required outcome
- observed constraints
- existing owner
- previous approaches
- settled obligations and decisions, kept fixed
- incidental current choices, allowed to vary
- existing owner/platform path as a comparator when viable

Generation rules:

- Generate structurally distinct candidates and estimated response probabilities together.
- Include a plausible less conventional option.
- Describe each complete approach: owner, ordinary path and material tradeoff.
- Reject renamed wrappers around the same path as duplicates.
- Keep the batch small enough to inspect.
- Use an outline when it can settle the boundary without multiple implementations.

Probability rules:

- Each probability is a generated estimate from 0 to 1 for that response under the brief across the wider answer space.
- Do not rescale estimates to make the shortlist sum to 1.
- Estimates are uncalibrated: they establish neither correctness, feasibility nor success.
- Do not rank by rarity or force extremely low probability thresholds.
- Keep estimates in the working comparison unless the user asks to inspect them.
- They are not confidence badges or product metrics.

Selection rules:

1. Separate generation from selection.
2. Remove duplicates and constraint violations.
3. Compare remaining options against the same obligations: user outcome, work left to own, failure consequences and independent proof.
4. Choose the smallest satisfying design and explain the decisive tradeoff.
5. If combining parts changes ownership or failure behavior, evaluate that complete design rather than assuming inherited advantages.
6. Use a bounded check when a missing fact can settle the choice.
7. Keep the existing approach if none improves it.
8. Stop once resolved. Routine corrections need no sampling pass.

For interface choices, use [Interface Craft's exploration guidance](https://github.com/timc0y/interface-craft/blob/main/references/ai-workflows.md#explore-when-alternatives-converge) when available, then its ordinary contribution review. Exploration does not require choosing the most unusual option or adding visual detail.

Sources: [Verbalized Sampling, v1](https://arxiv.org/html/2510.01171v1), [supplied practitioner article](https://x.com/nurijanian/status/2064318697431560232). The paper studies language-task diversity; the article applies it to product work. This adoption does not establish architecture or interface-quality gains.

## Implementation ladder

Stop at the first rung that fully satisfies present obligations:

1. Remove the requirement when no user, contract, retained state or consequence supports it.
2. Reuse the existing owner and ordinary path.
3. Reuse or extend existing repository code locally.
4. Use the language or standard library.
5. Use a native platform capability.
6. Use an already-installed dependency without dividing ownership.
7. Compare a maintained package or existing tool with direct local implementation; choose the one that leaves less integration, operation and ownership work.
8. Write the remaining product-specific code. Add machinery only for a present need.

Dependency judgment:

- A package can replace substantial custom code and remove implementation responsibility.
- Dependency count alone does not establish complexity.
- Check fit, licence, maintenance and runtime support.
- Upstream maintains package code; the project still owns integration and updates.
- Copies and forks become local work.
- Prefer supported APIs, configuration and extension points over rebuilding internals.
- Use `research.md` when source inspection or a bounded experiment can settle the choice.

Never simplify away:

- trust-boundary validation
- data-loss prevention
- security
- accessibility
- recovery
- real compatibility
- audit obligations
- independent proof

A metric can locate a problem without explaining its cause. Check consequences before optimizing scores. Shorter syntax does not remove responsibility.

For a deliberate shortcut with a material limit, record: current choice, why sufficient, known ceiling, observable upgrade trigger, owner and proof. Do not create a debt ledger for trivial details.

Include the next maintainer, content editor and operator in the cost comparison. Prefer defaults when extra choices have no demonstrated value. Remove duplicate facts and synchronization duties where one owner can serve consumers. Share code when consumers need the same maintained knowledge, not merely similar syntax.

Sources: [Ponytail](https://github.com/DietrichGebert/ponytail/blob/0a4dd63ad4541f4f655c4108a295916f3c1d8fda/skills/ponytail/SKILL.md), PStack's [reader-load principle](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/principle-minimize-reader-load/SKILL.md) and [shared-state principle](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md).

Before choosing an interface:

- Sketch one real caller.
- Count concepts, hidden state and cross-file jumps that caller must understand.
- Remember that a short function can impose a hard protocol and a larger module can remove one.
- For concurrent work, separate independently owned state before adding coordination.
- Keep a lock or transaction when a real shared invariant needs it.

## Make the working path ordinary

Primary and fallback are claims about supported behavior, not implementation order.

- Trace callers and evidence before changing either path.
- If primary never works in the supported environment and fallback satisfies the full contract, promote fallback and remove the failed attempt.
- One failure is not enough evidence.
- Fix primary when required behavior is missing from fallback.
- Keep fallback for a named condition where a normally usable primary cannot finish.
- For different environments, prefer explicit capability selection before the operation when capability can be established.
- Do not repeatedly fail to discover a known fact.
- Prove each retained path, trigger and promised result.
- Report degraded results as degraded. Empty data, placeholders and swallowed errors are not successful recovery.

After a mutation may have started:

1. Establish its effect before another attempt.
2. Treat timeout as uncertainty, not proof nothing happened.
3. Reuse an established idempotency mechanism or reconcile state.
4. Otherwise preserve uncertainty rather than duplicate the action.
5. Record what would retire a temporary fallback.
6. Remove its callers and support code when that condition is established.

Put fallback, retry and uncertainty checks in the existing shared operation owner. Route every caller through that owner.

## Preserve the owner; supply the missing precondition

When the desired state has the right owner but the ordinary path cannot operate on it:

1. Classify the obstruction: ownership, addressability, identity, selection, timing, representation, authority or missing evidence.
2. Ask what single fact would let the ordinary operation succeed unchanged.
3. Test whether a native mechanism can supply that fact temporarily.
4. If it works, decide whether the mechanism disappears or remains as one bounded, owned adapter.
5. Keep the original owner and source of truth unless evidence requires moving them.
6. Prove the result through both adapter and original consumer.

Counterfactual checks:

- What would have to become true?
- Can it be introduced temporarily?
- Can a native object expose another supported route to the same state?
- Am I confusing inaccessible with unrepresentable or wrongly owned?

A second supported address to the same state is not necessarily a second source of truth. Do not reject a bounded experiment merely because its mechanism would be a poor universal product design. Unusual solutions require stronger proof: native acceptance, observation by the original consumer, survival across removal or reload, repeated use and contained failure.

## Choose proof that can expose a defect

- Derive expected results from a contract, known example or independent source.
- Check whether the proof would reject a plausible wrong implementation.
- A harmless internal refactor should not break the check unless the internal interaction is itself contractual.
- Call order, count, latency and side effects can be contracts.
- Prefer the owner's public surface and real dependencies when practical.
- Use an owner-maintained fake or mock when the contract or environment warrants it.
- Match proof to consequence; neither end-to-end tests nor mocks are always best.
- Make failures report relevant expected and actual values.

## Make complexity pay rent

Before adding architecture, answer:

```text
Observed need:
Existing owner:
Ordinary path:
Exact obstruction:
Stated requirement that most shapes the design, and evidence it is load-bearing:
Missing precondition:
Smallest reversible experiment:
Can the existing owner remain?
New concept or state, only if still required:
Failure and cleanup states:
Independent proof:
Reconsideration condition:
```

Add an abstraction when cases vary in the same owned knowledge and the boundary removes complexity from consumers. A useful design makes the ordinary path clearer or removes a real obligation elsewhere.

Use an AST for broad syntax-aware transformations. Use a direct patch for local edits. Preserve unsupported syntax, comments, formatting and semantic evidence.
