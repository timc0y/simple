# Evaluation protocol

## Scope

- Evaluate Simple as a decision skill, not preferred phrases.
- Keep frozen rubrics, results and grades unchanged.
- Start a new comparison when grading rules change; never use the new rules to rewrite history.
- `writing-method/` exercises requested edit scope, logical relationships, no-op decisions and bounded checks.
- Form and usefulness are judged relative to the request; literal reports, openings, closings and next actions are not required.

## Boundaries

- Supported hosts: OpenCode, Claude Code, Codex, Antigravity.
- Other hosts: historical evidence, not support commitments.
- Report host-contract tests, native loader checks and model evaluations separately.
- Name prefixes, role instructions and reviewer agreement do not prove task outcomes.
- macOS runner: required for real model execution there.
- Offline preservation tests: fixtures only; no `sandbox-exec`.
- Isolation canary: still required before preregistration, native preflight, measurement and cached solver resumes.
- Offline runner-contract tests: require `zsh`, `jq` and `python3`; Linux CI installs them.
- No model executable or API credential is needed for offline tests.

## New comparisons

Retain:

- installed source identity;
- host and model versions;
- exact planned cells;
- invalid attempts;
- original acceptance criteria through harness repairs;
- known-defect rechecks against a repaired verifier.

Cost accounting:

- include solver, follow-up, preflight, retry and grader costs;
- unknown usage remains unknown;
- historical runners do not gain provider-level spending caps by implication;
- confirm the selected runner's enforcement before a paid experiment.

Privacy:

- keep private session data local;
- use synthetic tasks and redacted artifacts in public reports;
- never publish a complete private transcript.

## Preserved writing-check contracts

- [Request/source follow-up](results/2026-11-16-writing-check/README.md): same-day cases and source evidence.
- Shared grading helper: complete result maps; optional retained order-swapped judgments.
- Strict grading record: one parseable record; agreement recomputed from both raw verdicts before completion.
- Malformed or disagreeing records: inconclusive; cannot pass.
- [Smoke budget](writing-check/protocol.md): no paid evaluation calls.

## Source-derived reader evidence

Sequence:

1. collect answers from draft-only input;
2. save actual reader input, question IDs, answers and literal draft excerpts;
3. reveal source or expected answers afterward;
4. compare with authoritative source and approved updates.

Boundary: a source-aware grader can compare fidelity but cannot establish an independent reading of the draft. [Draft-only diagnostic](results/2026-11-17-draft-only-reading/README.md) supports this separation on a small development sample, not generic judge accuracy.

## Intended capabilities

- Requirements come from requested capabilities, not the current suite.
- Evaluations provide evidence about delivery; they do not define the product.
- Preserve accepted guidance even when unmeasured.
- Never remove guidance only to raise a score, shorten the skill or match a reference benchmark.

Before adoption, map:

1. affected capability;
2. instruction;
3. behavior the test exercises;
4. untested remainder.

Keep these questions separate:

- does guidance express the intended decision;
- can the agent find and apply it;
- does the resulting work satisfy the task.

None proves the others.

## Coverage map

| Capability | Guidance owner | Evidence and gap |
| --- | --- | --- |
| Reduce custom implementation through worthwhile reuse | Architecture implementation ladder; conditional examples | Small fixtures test package/local/direct integration and cleanup. Prompts identify owners; they do not establish open-ended package discovery or replacement of substantial custom code. |
| Learn from SDKs, bundles, reference apps and upstream fixes | Research reference | No direct execution evaluation of upstream research, adopted behavior, attribution or intentional differences. |
| Let research find an existing solution that completes the task | Core decision method; research reference | No demonstrated discovery-to-completion case. Direct-code fixture input-domain ambiguity cannot prove appropriate no-op behavior. |
| Promote a working fallback when it satisfies the full contract; retain useful recovery | Architecture fallback guidance | Synthetic cases cover selection, cleanup, transient failure and uncertain writes; real environments remain untested. |
| Preserve unaffected requirements through corrections | Core correction rule | Actual follow-up turns exercise a narrow synthetic correction; broader session behavior untested. |
| Preserve facts and uncertainty in writing | Core writing method; writing reference | Prose review caught unsupported release-state claims missed by executable checks. Two repeats do not establish cause. |
| Keep useful discoveries available for later work | Core knowledge guidance; repository-work reference | Prompted reference reads observed. Natural activation and later-session reuse untested. |
| Open when needed; stay closed when not | Skill description | [Activation baseline](results/2026-09-13-activation/README.md): 12/12 should-fire, 6/12 false fires. [Description A/B](results/2026-09-13-activation-ab/README.md): 12/12 should-fire, 0/12 false fires versus 3/12 old wording in the same run. Narrower description ships. Real-session activation unmeasured. |
| Surface a stated requirement that obstructs a materially simpler design; keep it when load-bearing | Core stop trigger; architecture template field; plan and review contracts; worked example | [Stated-requirement screen](results/2026-09-11-stated-requirement/README.md): candidate 4/4, current 1/4 on two lead-authored cases, two repeats. Example never read; natural activation, tempting relaxation with real consumer and held-out tasks untested. |
| Write for the reader: only their terms, outcome before mechanism, one concern per reply, verdict first, report once | Writing reference standard; review contract; core report-once rule; `simple round` shape | `plain-translation`, `verdict-first`, `round-status`, `scope-completion` cases exist. [Writing rules](results/2026-09-11-writing-rules/README.md) and [readable rules](results/2026-09-12-readable-rules/README.md) tied on short prompts; only round-status shape changed. Long-transcript probe and natural activation untested. |

## Probe selection

- Choose the next probe for a consequential gap or observed failure.
- Use separately authored tasks requiring discovery without naming the solution.
- Pair a reuse-fit case with a reuse-misfit case.
- Keep private session sources local.
- Use Luna only for this repository's model evaluations.

## Rubric and runner

- `evals/rubric.md`: one shared rubric.
- Judge input: only text between judge markers, after case criteria.
- Gate rules never reach the model.
- Verdict: pass/fail from case criteria.
- Scores: readability, actionability, completeness, concision; each 1–5.
- Blocker: read individually; never averaged.
- Scores never change verdicts.
- `scores.tsv`: per-cell scores, input tokens, output tokens and latency.
- `noise-floor.tsv`: mean and standard deviation per case and condition.
- A delta smaller than the larger standard deviation is noise.

`evals/luna-cases.sh`:

- shared isolated runner for prompt cases;
- suite directory contains `protocol.md` plus case directories;
- environment: `SUITE`, `CASES`, `BASELINE_COMMIT`, `RESULT_DATE`;
- checks `MAX_INPUT_TOKENS` before each solver or grader call;
- counts reported input usage from preflight, calibration, solvers and graders;
- missing usage stops the run;
- threshold is between calls, not a provider spending cap.

Case variations:

- `prompt-alt.md` runs as `case@alt` under the same criteria;
- prompt wording enters the noise floor with repeats.

Grader self-tests:

- before solving, each grader classifies pass/fail references as anonymous answers;
- final grading mixes the same controls into genuine answers;
- `grading.mjs` checks actual verdicts, exact IDs, Boolean fields and integer scores;
- a claimed self-test is not proof;
- expected control verdicts stay outside the grader prompt;
- retained prompts and expected-ID records show order;
- include calibration calls in the planned allowance.

Cost recording:

- input tokens, output tokens and latency per cell in `scores.tsv`;
- averages in the noise floor;
- instruction changes move cost more reliably than correctness.

Run preservation:

- solve and grade frozen cases in the run record;
- preserve existing records and grader attempts;
- resume a compatible record or choose a new suite name;
- these checks do not establish native host isolation.

Grading helper:

- supplies frozen source evidence;
- exact candidate/control sets;
- strict Boolean/score validation;
- resolves symlinks including macOS `/tmp`;
- validates supplied reversed order against the same mapping;
- requires agreement before successful reporting;
- historical frozen helpers and judgments keep original protocols.

Control order:

- control reference order and genuine answer order are separate inputs;
- controls use deterministic anonymous-ID layout;
- retain both emitted prompts and independently collected judgments;
- the ordinary runner does not automatically collect a second judgment;
- comparing supplied verdict files alone cannot prove reversed-prompt delivery.

Assemble a prompt without invoking a model:

```bash
node evals/grading.mjs prompt /private/run-record writing pass-first answers reverse
```

- Final argument defaults to `forward`.
- `reverse` reverses genuine answers in existing positions while preserving requested control order.
- Use the frozen helper for a recorded run.
- Do not replace historical protocols.

Other runners:

- `evals/slimming/run.py`: reuses frozen behavior runner to check six preservation cases.
- `claude plugin eval`: second host-native reading for Claude Code changes.
  - grader file requires frontmatter `type`;
  - an `llm` grader body is its criteria;
  - `tool_used` grader marked `arm: with-only` can record skill firing;
  - convert a copy; do not alter original case files;
  - non-interactive runs need `--trust-plugin`;
  - [13 September trial](results/2026-09-13-plugin-eval-trial/README.md) records format and one two-arm result.

## Equal conditions

- Use the same model, harness, tools, repository state and reasoning setting for every condition.
- Compare no skill, current skill and one candidate on the same task.
- For full-skill value, add a short-instruction control stating the essential goal.
- Add Ponytail alone for a direct reference comparison, or Simple+Ponytail for interaction questions.
- Freeze exact text of every condition.
- [Workflow screen](workflow/README.md): shared-operation recovery and written handoff fidelity after workflow expansion.
  - matched no-skill, previous and candidate conditions;
  - one-repeat result is a narrow screen, not broad improvement evidence.

Activation versus execution:

- activation runs must not force reading;
- execution runs must require reading the assigned skill.

## Outcome checks

Implementation tasks:

- prefer runnable fixture repositories and independent artifact checks;
- avoid grading explanations of hypothetical action;
- exercise failure paths and preserved behavior;
- check each verifier against a known fix and targeted regression before solving;
- keep verifiers inaccessible to solvers.

Conversation tasks:

- use actual follow-up turns for correction handling;
- label synthetic adaptations as adaptations;
- keep private source provenance local;
- record whether activation, execution, continuation or recovery was exercised;
- a written scenario does not prove a live workflow.

Case design:

- start from a concrete observed failure and consequence;
- include affected sibling callers even when a report names one caller;
- include an already-simple task to catch unnecessary work;
- hold out cases from instruction development;
- repeated success on known cases is not transfer evidence.

Cost and completion:

- keep task completion separate from process cost;
- measure tool calls, latency, tokens, extra edits and unnecessary user intervention;
- compare source and test changes separately;
- less code earns credit only when requested behavior is complete;
- a nonempty diff or compiling file does not prove completion;
- correct behavior must not fail for omitting a preferred phrase or owner recitation;
- executable verifiers are not Luna/Terra graders; leave those grader fields absent.

Self-test command:

```bash
npm run test:behavior
```

Run before executable evaluation.

## Case files

Required:

- `prompt.md`;
- `graders/criteria.md`;
- `graders/references/pass.md`;
- `graders/references/fail.md`;
- `SIMPLE.md` when repository facts affect the answer.

Gates:

- grader accepts pass reference;
- grader rejects fail reference;
- reject the run when either check fails;
- keep grader files hidden from solver;
- require exact anonymous identifier set and Boolean verdicts;
- reject missing, invented, duplicate or placeholder identifiers.

Grade:

- present obligations;
- ownership;
- lost facts;
- independent proof;
- unsupported claims;
- mode errors;
- safety boundaries;
- writing quality.

Do not grade one preferred implementation when multiple designs satisfy the task.

Writing/handoff calibration:

- check factual support and required information separately from readability;
- calibrate with a valid paraphrase;
- include a near-miss using expected terms while reversing a material relationship, condition or uncertainty;
- keyword matches prove neither correctness nor completeness;
- keep earlier grades when a checker correction changes a result;
- recheck hits and misses.

Human comprehension boundary:

- model readability ratings are not human comprehension;
- sentence-length measures are not human comprehension;
- updates/handoffs must test whether the intended audience can identify verified outcome, material uncertainty and next action;
- include polished answers containing wrong claims;
- report accuracy and effort separately from preference.

## Run record

Store each reviewed run in `evals/results/<date>-<name>/` with:

- exact runner;
- raw answers;
- grader records;
- condition map;
- short `README.md` recording the decision.

Privacy:

- private tool output and machine traces stay in ignored `.local/`;
- public records use explicit redaction markers;
- originals remain only in `.local/`.

Normalization:

- active TSV runners must call `evals/normalize-results.mjs`;
- output: `results.json` matching `evals/results.schema.json`;
- keep model and condition separate;
- point each task to grading evidence;
- executable cases use check output as evidence;
- retain submitted answers.

[Result index](results/README.md):

- statuses: valid, superseded, invalid, inconclusive;
- old runs may keep first record format;
- never present an old record as normalized unless it matches the current schema.

## Adoption versus improvement

- Change one instruction at a time where possible.
- Run current and candidate text on affected cases.
- Additional instruction earns a behavioral recommendation only when relevant evidence supports claimed benefit and tradeoffs.
- A tie establishes neither gain nor lack of value in an unexercised capability.
- Record owner-requested adoption and editorial consolidation separately, including missing behavioral validation.
- Adoption may proceed without score improvement.
- Report observed failures and uncertainty without relabeling them as successes.

Negative results:

- record them;
- never change a grader after a model answer unless the task contract was wrong;
- state why a contract changed;
- rerun affected answers when the change can alter grades;
- keep each earlier grade before regrading;
- same-rubric verdict changes mark grader instability, not skill gain;
- use corrected contract, independent manual review or inconclusive result;
- keep contradictory evidence.

## Noise floor and retuning

Before claiming corpus/model-adapter improvement:

1. run two byte-identical copies through the same harness;
2. register metric, worthwhile effect, repeated runs per case/condition, stopping rule and required workflow path;
3. treat one run per case as an initial screen;
4. report ceiling when all controls pass;
5. add harder held-out cases in a separately registered run.

Never extend a run until a gain appears. A candidate must clear observed noise. A tie or underpowered point estimate is inconclusive.

Workflow measurement:

- separate workflow adherence from task outcome;
- record phases actually entered;
- clean results cannot support claims about unexercised phases.

Codex execution:

- run local processes sequentially;
- record host setup warnings;
- reject only warnings that change condition access, inputs, outputs or another equal condition;
- disable implicit system-skill discovery in isolated runs;
- copy only the selected skill condition into the workspace.

Record when available:

- model revision;
- harness;
- reasoning setting;
- skill commit;
- token use;
- latency;
- interventions;
- limits.

Never compare different model revisions and call the difference a skill gain.

## Capability preservation

Before shortening or relocating guidance:

- map each removed meaning to surviving instruction, example or check;
- include reasons, exceptions and uncertainty;
- restore missing obligations;
- treat stored text as insufficient proof of retrieval;
- inspect reference reads and resulting behavior separately.

Regression review:

- report previous/candidate results for every case and repeat;
- review every previous-pass/candidate-fail pair individually;
- a better total cannot cancel a pair;
- preserve failed output and check evidence;
- never rerun away a completed failure;
- distinguish output failure from evidence that a particular instruction caused it;
- check task contract, grader, retrieved context and implementation before choosing a fix;
- repair the specific failure while preserving accepted capabilities;
- restore earlier wording when evidence supports that remedy;
- a paired failure alone does not require broad rollback;
- record unresolved failures and adoption reasons;
- a small all-pass sample does not guarantee zero regressions outside tested cases.

## Reference implementation

Ponytail 4.9.0 at `974d940a1c5344210874150b98ff0d2c861fab6a` is the comparison reference for:

- repeated comparisons;
- a short-instruction control;
- concrete failure reproductions;
- separate completion and maintenance measurements.

Sources:

- [agentic harness](https://github.com/DietrichGebert/ponytail/blob/974d940a1c5344210874150b98ff0d2c861fab6a/benchmarks/agentic/run.py)
- [comprehension/reuse results](https://github.com/DietrichGebert/ponytail/blob/974d940a1c5344210874150b98ff0d2c861fab6a/benchmarks/results/2026-06-22-issue-245-217-comprehension.md)

Reuse Simple's existing:

- Luna runner;
- fixture checks;
- result schema.

Do not reuse Ponytail's runner directly because it:

- depends on Claude Code;
- blocks shell verification;
- lacks Codex, shell checks and actual follow-up turns needed here;
- treats a nonempty diff as correctness until separate completeness review.

Keep independent behavioral checks here. This adapts evaluation method; it does not vendor Ponytail code or establish a Simple performance gain.

Ownership boundary:

- Ponytail owns its published measurements;
- Simple owns its own result claims;
- reconsider the adapter when host, tool access, continuation API or upstream scorer changes;
- compare the actual source contract before porting a new reference change.
