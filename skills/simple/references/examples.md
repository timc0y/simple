# Worked examples and engineering precedents

## Use

- Make a decision rule concrete.
- Change one material fact.
- Show when the recommendation changes.
- Treat worked cases as synthetic.
- Treat public precedents as analogy generators, not evidence.
- Let repository evidence decide the real case.

## A deleted caller can leave a live contract

Facts:

- a job handler has no source callers;
- queued jobs still contain its old type name.

Decision:

- keep a supported handler until those jobs finish; or
- migrate them through the queue's supported operation.

Reversal:

- no jobs, external callers or compatibility promises remain → delete the handler.

Material fact: queue state, not source reference count.

Source: [PStack blast-radius check](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/blast-radius/SKILL.md).

## A shorter path can still need a guard

Facts:

- an in-memory filter repeats the same validation;
- no effects occur between checks.

Decision: remove the duplicate check at its shared owner.

Reversal:

- a payment request can time out after the provider accepts it;
- keep reconciliation or idempotency to prevent duplicate payment.

Source: [Ponytail implementation ladder](https://github.com/DietrichGebert/ponytail/blob/0a4dd63ad4541f4f655c4108a295916f3c1d8fda/skills/ponytail/SKILL.md), under Simple's existing recovery obligation.

## Filter before ranking

Facts:

- an importer chooses one of several destinations;
- a destination is usable only after credentials and schema validation pass.

Decision:

1. filter usable destinations;
2. rank those destinations.

Reason: ranking all destinations can select one that cannot accept the data.

Reversal:

- the ranking service already checks credentials and schema;
- it returns only usable destinations;
- ranking first is sufficient.

Material fact: whether the ranking step preserves the precondition.

## Preserve domain meaning in shared storage

Facts:

- two records use the same table;
- a missing durable mutation record means outcome unknown and must be resolved before another mutation;
- an expired offer means the offer is invalid and may be replaced under normal product rules.

Decision: keep the states distinct; shared storage does not make them interchangeable.

Reversal:

- both records share the same lifecycle and recovery rule;
- one record type may be enough.

Material fact: domain lifecycle, not storage mechanism.

## Informal wording is not an API contract

Facts:

- a guide says “run a check before release”;
- the command is renamed from `check` to `verify`.

Decision: keep prose natural; no alias is required for the guide wording.

Reversal:

- users or scripts invoke published command `check`;
- retain a bounded compatibility alias or migrate those callers first.

Second reversal:

- old command was never published;
- no consumer or retained-state obligation exists;
- delete it.

Material fact: published contract and consumers.

## Correct one premise, preserve the rest

Facts:

- a plan assumes input is local;
- it recommends a direct file edit;
- the input is actually remote.

Decision:

- replace that step with the supported fetch path;
- keep existing format, validation and proof requirements unless the correction changes them.

Reversal:

- corrected source has a different format or trust boundary;
- those requirements change too.

Material fact: scope of the correction determines scope of the rewrite.

## Reviews can explain a choice

Facts:

- review request asks why a small adapter is sufficient.

Decision:

- explain owner, ordinary path and missing precondition;
- do not manufacture defects to fill a defect template.

Reversal:

- request asks whether the adapter has a race;
- test and report that race.

Material fact: review purpose adds proof obligation.

## Supply an address, preserve the owner

Facts:

- a visible nested component reads a document owned by its containing record;
- the supported editor can address only top-level document elements.

Decision:

- bind one hidden native element to the existing property;
- use the editor's ordinary path;
- keep ownership in the component and record.

Reversal:

- platform cannot bind that element to the property;
- move the document only when the new owner and migration proof are explicit.

Material fact: addressability failure alone does not justify moving state.

## Add complexity when the constraint is real

Facts:

- a local command processes a few dozen items.

Decision: use a direct loop; a queue and worker pool add recovery/ownership work without demonstrated need.

Reversal:

- measured input grows to millions;
- the command must survive process restarts;
- a durable queue may earn its cost.

Material fact: scale and failure consequence, not category architecture.

Precedents: [Raptor comparison](https://x.com/SpaceX/status/1819795288116330594) and [SpaceX technical disclosure](https://content.spacex.com/cms-assets/FINAL_Documents%20and%20Updates/SpaceX%20-%20EU%20Prospectus%20%28Approved%20by%20Bafin%29%20-%20June%205%2C%202026.pdf).

## Put a list on the record that already syncs

Facts:

- a site shows each parent's child records;
- the obvious build gives every child its own CMS item synced from the database;
- the site is near its item ceiling;
- children would add thousands of items;
- a service alternative needs a worker, schedule, endpoint and cache;
- service-rendered links may be invisible to search engines.

Decision:

1. database builds one text field per parent from visible children;
2. each line is one formatted child;
3. existing parent sync syncs that field;
4. page turns lines into designed cards;
5. page renders each line as text, not HTML, when lines contain outside data.

Result:

- no new items;
- no new service;
- links remain in page HTML;
- without JavaScript the page still shows links;
- visibility stays with the database rule because the rollup includes only rows passing it.

Reversal:

- each child needs its own page, filter or URL; or
- one parent's list outgrows the field.

Then children need their own items and the ceiling must be addressed first.

Material fact: changed requirement, not child count.

## A stated requirement can be the obstruction

Facts:

- request: “Add CSV export and keep output identical to the old report so nothing breaks.”
- byte-identical output needs a second formatter, legacy column map and fixture freezing old quirks;
- only consumer is a spreadsheet importing by column header name.

Decision:

1. name the requirement as the cost;
2. propose the existing writer with the same header names;
3. ask before building compatibility;
4. do not drop the requirement silently.

Authority: the requester owns the requirement; the request alone neither proves nor disproves that it is load-bearing.

Reversal:

- a downstream job diffs the file against the previous run;
- byte-identical output is load-bearing;
- keep a bounded compatibility path with consumer and exit condition named.

Material fact: consumer evidence, not request wording.

## Same request, different reuse decision

Request: “Normalize imported labels into identifiers.” Discover repository facts before choosing.

| Repository fact | Decision and reason | Proof and reversal condition |
| --- | --- | --- |
| A maintained installed package implements required Unicode normalization, and its supported API fits the importer. | Call its API and remove displaced custom parser. Upstream owns normalization; this repository owns integration and updates. | Check representative Unicode and malformed input through importer. Reconsider if supported API stops meeting contract. |
| A local helper implements the project's distinctive identifier rules and is used by other import paths. | Reuse that helper. Another package could produce superficially similar but incompatible identifiers. | Check both import paths against existing identifiers. Shared behavior change needs migration decision. |
| Inputs are explicitly ASCII and contract is trim plus lowercase; no reusable implementation exists. | Use language string operations. A package adds integration work without removing meaningful implementation. | Check spaces, case and stated input boundary. Reconsider when input contract expands. |

Rules:

- package count does not choose the winner;
- line count does not choose the winner;
- compare work still owned after requested behavior is complete;
- installing a package while leaving old implementation and callers active has not completed replacement.

## When a fallback should remain

Facts:

- ordinary operation usually succeeds and returns fresh records;
- documented outage occurs;
- cached result can keep a read-only view available;
- caller accepts and can identify stale data.

Decision: keep fallback; test trigger and degraded result.

Limit: fallback cannot replace a primary whose contract requires fresh records for a mutation.

Reversal:

- purported primary is unsupported in every deployed environment;
- the other route satisfies the full contract;
- make supported route ordinary;
- remove obsolete attempt, misleading names and displaced support code.

Limit: one transient error does not establish that condition.

## When old code still has a consumer

Facts:

- quiet endpoint has a published consumer;
- promised migration window remains open;
- recent logs contain no calls.

Decision: keep bounded adapter.

Reason: low traffic does not prove obligation expired.

Reversal:

- consumer migrates;
- commitment ends;
- delete adapter;
- preserve retained-data obligation independently.

## Engineering precedents

Use a precedent to generate a hypothesis, then check it against repository evidence.

- Software lessons below are analogies, not claims by source authors.
- Analogy cannot create a requirement.
- Analogy cannot justify removal of a real obligation.
- Mention an analogy only when it helps the reader understand or challenge the decision.

### Original iPhone: question inherited features

Source: Apple [2007 introduction](https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/).

Observation:

- software keyboard replaced fixed plastic keyboard;
- input capability remained while implementation changed.

Use:

- ask whether a feature serves this user now or merely appears on a category checklist;
- omit only when present users, contracts and consequences permit omission;
- preserve the capability that still matters when replacing a mechanism.

### MacBook unibody: remove false separations

Source: Apple [design announcement](https://www.apple.com/newsroom/2008/10/14New-MacBook-Family-Redefines-Notebook-Design/).

Observation:

- one machined aluminium body replaced an assembly of parts.

Use:

- apparent modules can be fragments of one responsibility;
- combine them when this removes seams, duplicate state and coordination;
- keep separate owners for independent concerns;
- do not create an object that owns everything.

### Apple silicon: design across boundaries

Source: Apple [2020 transition announcement](https://www.apple.com/newsroom/2020/06/apple-announces-mac-transition-to-apple-silicon/).

Observation:

- custom silicon, operating-system support and developer tools were designed together;
- compatibility mechanisms supported existing applications.

Use:

- consider the complete product when a local boundary causes repeated negotiation or translation;
- prefer one accountable owner for one body of knowledge;
- preserve boundaries representing independent lifecycles, consumers or failure domains.

### Walkman: solve the actual use

Source: Sony [personal-audio history](https://www.sony.com/en/SonyInfo/CorporateInfo/History/sonyhistory-e.html).

Observation:

- first Walkman: playback-only stereo player plus lightweight headphones.

Use:

- start with the user's actual job;
- comparable products do not by themselves justify dashboards, configuration, collaboration or extension systems;
- keep those mechanisms when the user's job needs them.

### Dynamo: complexity can be earned

Source: Amazon [2007 paper](https://cdn.amazon.science/ac/1d/eb50c4064c538c8ac440ce6a1d91/dynamo-amazons-highly-available-key-value-store.pdf).

Observation:

- replication, partitioning and conflict resolution met availability requirements.

Use:

- permit sophistication when concrete constraints require it;
- put complexity behind a clear owner;
- record obligation, failure model, proof and reconsideration condition;
- a simpler system with different availability needs may need none of these mechanisms.
