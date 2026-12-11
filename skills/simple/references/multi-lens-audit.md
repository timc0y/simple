# Deep multi-lens audit

## Scope

Use only for a requested deep, whole-repository or multi-lens audit. This is an investigation workflow, not the default cost of `simple audit`.

Forbidden without separate authority:

- edit;
- commit;
- push;
- deploy;
- delete;
- account or external-state change.

Never print credentials, secret values or local-only contents.

## Freeze the first model

Before opening source, write and date at most 150 words covering:

- what the product appears to be for;
- whether the idea and current boundary appear worthwhile;
- the one failure most likely to kill it;
- what appears deletable now.

Rules:

- do not edit this paragraph;
- treat it as a falsifiable prior, not a verdict;
- put the date in the heading or first line;
- use local `date` when the host did not supply it;
- make it the first section of the final answer, before truth surfaces or verdict;
- end the slow audit by stating where it was right and wrong.

## Establish separate truth surfaces

Use only:

- `observed`;
- `not_found`;
- `contradicted`;
- `unknown`;
- `inferred`.

Record evidence and observation time for each applicable surface:

- working tree, branch, dirty files and unpushed commits;
- remote default branch;
- deployed source and artifact identity;
- account and infrastructure objects, services, stores, queues, domains, logging, retention and secret configuration without exposing values;
- local checks actually run and their results;
- device, hardware, browser, operating environment or physical state;
- distribution or release state that has reached users.

Boundaries:

- a tracked status file is a dated claim, not live truth;
- a local pass is not deployed, device, account, distribution or user proof;
- `not_found` is not proof of absence.

## Trace the connected systems

Product path:

1. real input;
2. client state;
3. encoding;
4. validation;
5. core decisions;
6. response;
7. persistence;
8. resume;
9. interruption;
10. deletion.

Release path:

1. source and build inputs;
2. artifact identity;
3. storage;
4. deployment;
5. verification;
6. client compatibility;
7. rollback;
8. recovery.

Attack handoffs, especially:

- cold starts, deadlines, clocks, expiry and readiness;
- identity used for rate limits, authorization, artifacts and rollback;
- retries, duplicate requests, partial effects, network loss and termination;
- corrupted, old or mutually incompatible persisted state;
- data computed or retained without current consumer or obligation;
- client assumptions production does not promise;
- privacy, safety, reliability and marketing claims stronger than observable evidence.

Prefer one discriminating experiment to another plan. Name the exact obstruction before proposing replacement and the machinery removed before proposing abstraction.

## Admit only novel findings

A material finding must do at least one of:

- identify an unrecorded failure mechanism;
- falsify or materially weaken a documented belief;
- find an unowned state transition, dependency or operational obligation;
- show correct components composing into incorrect behaviour;
- expose a user, legal, financial, privacy, safety or operational consequence current checks cannot detect;
- identify code or infrastructure with no demonstrated consumer, contract, retained state, recovery or audit purpose.

Exclusion procedure:

1. Before tracing source, list recorded problems, open questions and earlier findings.
2. Treat that list as an exclusion set.
3. Do not relabel one as new.
4. A newly discovered mechanism that falsifies an earlier positive belief is novel even though the belief was recorded.
5. Report such a mechanism as both finding and weakened earlier claim.
6. A recorded problem whose status, consequence, owner or proof changed stays under earlier claims or known-issue status unless the audit proves a distinct, previously unrecorded failure mechanism.

## Apply independent lenses

Ownership and boundaries:

- this section owns the lens board and report contract;
- do not substitute separate `simple board` reviewer roles or output schema;
- use `model-profiles.md` only for subagent model selection;
- use `operator-emulation.md` only for sourced doctrine detail;
- give reviewers the same checked evidence;
- keep reviewers read-only;
- keep architectural judgement with the lead;
- a lens is a hypothesis generator, never evidence.

Report each lens with:

- requirement challenged;
- deletion or reuse;
- proposal;
- accepted trade-off;
- blind spot.

Independence:

- each doctrine gets its own reasoning and blind spot;
- separate agents are optional;
- without agents, apply every requested doctrine sequentially;
- never merge doctrines or claim independent reviewers.

Doctrine provenance:

- SpaceX and Theo formulations: owned by existing sourced operator guidance;
- Basecamp/DHH book titles, Paul Graham essays, Apple public material and loose distribution-first doctrine: user-supplied audit heuristics;
- verify sources before revising or publishing those doctrines;
- never turn labels into evidence.

Standard board:

1. **SpaceX five-step**
   - challenge each requirement and owner;
   - delete;
   - simplify survivors;
   - accelerate only after direction is right;
   - automate last;
   - preserve regulation, retained data, public contracts, security, accessibility and recovery.
2. **Basecamp and DHH**
   - calm cadence;
   - few moving parts;
   - one deployable where product permits;
   - finish less work;
   - reject imagined scale;
   - blind spot: real physical or external loops that calm software practice cannot close.
3. **Theo and T3**
   - solve an actual product problem;
   - keep the stack modular;
   - move feedback earlier;
   - use types as safety nets rather than ceremony;
   - bound experimental risk;
   - blind spot: non-web, hardware and operational work.
4. **Paul Graham**
   - identify who wants the product;
   - identify what unscalable founder action can test demand now;
   - blind spot: safety engineering.
5. **Apple operations**
   - decide what to decline;
   - find dependencies that can stop shipping;
   - compare privacy claims with actual collection and logs;
   - blind spot: assuming company-scale functional ownership.
6. **Distribution first**
   - find demand signal, first users and price before expanding product;
   - loosest doctrine;
   - speed loses when error harms a user.
7. **Concrete end user at highest-consequence moment**
   - state what they see, trust and do when an ordinary failure occurs;
   - consequence review, not simulated user research.

Skip a doctrine when it cannot change this repository's decision and say why. Never imitate a person or invent an opinion.

## Synthesize and report

Priority order:

1. repository truth;
2. user consequence;
3. safety;
4. explicit commitments;
5. authority;
6. proof;
7. reputation last.

Resolve disagreements through evidence, not votes.

Before opening source, reserve this ten-part completion ledger and write the frozen fast take into section one. The final answer must begin with that dated section, with no preface.

Return in order:

1. **Frozen fast take:** original text, then where it was right and wrong.
2. **Novel findings:** ordered by user or business consequence. Admit a finding only when one record names:
   - status;
   - affected actor and consequence;
   - exact evidence;
   - missed check;
   - falsification attempted;
   - severity;
   - smallest independent proof;
   - action class: source change, product decision, human gate or operator action.

   Move incomplete or excluded items to known-issue status, earlier claims, unknowns or checked-without-fault.
3. **Lens pass:** one explicit pass for every requested lens, including skipped-lens reasons; include requirement challenged, deletion/reuse, proposal, accepted trade-off and blind spot. Then provide an act/ignore/oppose matrix for at most the five most consequential findings.
4. **Earlier review claims:** disproved or weakened.
5. **Checked areas:** no material fault found.
6. **Unknowns:** requiring hardware, owner choice, credentials or new authority.
7. **Safe deletions:** up to five, with callers, retained state, recovery and proof.
8. **Apparent deletions that must stay:** up to five, with obligation served.
9. **Highest-value experiment:** highest information gain per person-hour this week.
10. **Final belief sentence:** `The belief most likely to be wrong is ___, and the cheapest way to find out is ___.`

Rules:

- never manufacture a finding or deletion to fill a quota;
- write plainly;
- let the most consequential new discovery lead findings;
- before handoff, verify date, separate truth surfaces, recorded-issue exclusions, applicable seven-lens rows, deletion obligations, single experiment and exact final belief sentence.
