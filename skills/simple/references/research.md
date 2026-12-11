# Decision research

## Scope

Use when an uncertainty can change what to build, reuse, keep or remove. A narrow lookup is enough. Do not turn a known local edit into a research project.

## Establish the question

1. Name the uncertainty and the decision it could change.
2. Read the repository facts that affect the answer.
3. Check existing code, installed tools, tests and recorded evidence.
4. Choose the next investigation by whether it can make remaining work unnecessary.

## Learn from working systems

Evidence sources:

- official documentation and clients;
- SDK source and package implementations;
- reference apps and tests;
- issues and merged fixes.

Rules:

- use available search/source tools; no provider is required;
- recheck changeable external claims against current sources;
- keep private repository data out of public searches;
- retrieve the smallest evidence that can settle the question without deleting meaning;
- prefer targeted file ranges, scoped interactive snapshots, diffs and local aggregates over repeated full dumps;
- preserve source identity, failed records, counts and warnings;
- expand when the narrow view cannot resolve uncertainty;
- do not optimize token count by hiding failures;
- refresh browser references and current state after navigation or mutation invalidates a snapshot.

Trace:

- relevant inputs;
- operation order;
- state;
- output;
- failure behaviour.

Separate:

- documented contracts;
- observed implementation details;
- inference.

An official client shows how its authors use the system. Check whether each relevant behaviour suits this project and its supported access. Reuse proven knowledge without extra architecture or access rights.

Pages/components:

- identify the reference app and decisions it informs;
- record source file or commit URL in existing documentation or beside code;
- state what was reused and changed;
- distinguish inspiration from copied code;
- obey licences and attribution;
- never invent provenance.

## Resolve the uncertainty

Design-history questions:

- distinguish current behaviour from past intent;
- trace relevant code and the smallest useful commit, issue or decision trail;
- state what the record establishes, what is inferred and what remains unknown;
- code alone does not prove author intent;
- check whether an upstream fix resolves the problem before writing another implementation.

Source: [PStack why workflow](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/why/SKILL.md). Use its investigative questions when they change the decision; ordinary lookups do not require multi-source investigation.

Failure questions:

- compare one working and one failing case at the same boundary;
- list explanations only far enough to choose the cheapest separating observation;
- change one relevant factor at a time;
- search again only when the answer can alter the next action.

When sources cannot settle a consequential question:

- use the smallest reversible experiment through the real operation;
- prefer a checkable result over more explanation;
- use a reference implementation as comparison evidence;
- check intentional differences against this project's contract;
- do not copy bugs to match the reference;
- keep structured identity and relevant failure information in the experiment.

Authority:

- keep product and external systems read-only unless the task authorizes more;
- use a disposable local probe when safe and in scope;
- research does not authorize live mutations, spend, publication or migration.

Stopping rules:

- stop when evidence supports the next action and more research is unlikely to change it;
- state the unknown when the necessary source or experiment is unavailable;
- never replace absent evidence with confidence;
- report the inspected scope; an inventory or sampled review is not an exhaustive semantic audit;
- do not search for packages to replace trivial code without a concrete reason.

## Recommend and keep useful evidence

Report:

- question;
- evidence;
- sources;
- recommendation;
- material unknowns;
- remaining ownership work, including integration, operation and updates.

An existing package, application or command that completes the job is a valid outcome.

Durable records:

- no new report is necessary by default;
- return evidence in conversation unless the user requests a durable record or the change needs one;
- update the existing knowledge owner with the proven approach and recheck condition;
- keep temporary investigation output disposable.

Broad historical investigations:

- record inspected relevant sources and unavailable sources;
- a search with no result does not prove the event never happened;
- resolve conflicts by source proximity, direct evidence and applicability, not account count;
- keep consequential competing explanations until an observation distinguishes them;
- use `learning.md` for session-history recovery or adoption of working conventions.

## Recent-source research and acquisition

Time-bounded questions:

- record the actual search window;
- distinguish publication date, event date and retrieval time;
- follow a discussed fix or feature to its current primary source;
- group reposts of one underlying event before judging corroboration;
- ten posts repeating one announcement are one origin, not ten confirmations;
- engagement can locate a topic but cannot verify a claim;
- name unavailable source families rather than presenting partial coverage as comprehensive.

Acquisition ladder:

1. source connector or HTTP response for static material;
2. existing browser for script-rendered content or actual interaction;
3. crawler, browser download or proxy only when a concrete need justifies it.

Retain the resolved URL, status and extraction boundary when they affect identity. A login/challenge page is not target evidence. If a changed page requires an adaptive selector, verify the recovered entity and field against the current page; a plausible match is not proof of the same record.

Graphs/inventories:

- distinguish explicit source relationships, resolution-based inference and ambiguity;
- check edge direction and current source for decision-changing paths;
- a path inherits its weakest unverified relationship;
- numeric confidence labels are not calibrated probability;
- retain source records when viewing summaries;
- exhausting returned pages does not establish complete source discovery;
- a partial refresh must not erase unread evidence;
- use a graph/analysis tool only for a real navigation problem;
- ordinary source search is enough for a small task.

Adapted from:

- [Last30Days synthesis](https://github.com/mvanhorn/last30days-skill/blob/1b1492777016d262a6e1ab7a5402e066766d5061/skills/last30days/references/synthesis.md)
- [Scrapling acquisition](https://github.com/D4Vinci/Scrapling/blob/2998c9ebba52ef6116f0a483c7d2f21908250024/agent-skill/Scrapling-Skill/references/fetching/choosing.md)
- [Graphify extraction](https://github.com/Graphify-Labs/graphify/blob/480b61ed91cbc08177dc2c60caa9ffd6c9b95749/graphify/skills/codex/references/extraction-spec.md)
- [REA evidence reuse](https://github.com/morluto/rea/blob/05be423acbdf3a56673bdbd3004e4b500c0f5217/.agents/skills/reverse-engineer-anything/references/evidence-workflows.md)

The [adoption record](https://github.com/timc0y/simple/blob/main/research/ten-repositories-2026-11-17.md) states coverage and intentional differences. These tools are not dependencies.
