# Compatibility and migrations

## Scope

Use before preserving an old path, versioning an interface or adding a data migration.

## Establish the obligation

Check separately:

- external users or downstream repositories;
- published APIs, packages, URLs, schemas, files or automation;
- production or user-owned data that must survive;
- supported versions and promised deprecation periods;
- rollback, audit or regulatory requirements.

Existing code is not proof that compatibility is required. Neither is uncertainty. Find evidence or mark the decision unresolved.

## Choose the smallest honest path

Separate:

- internal model;
- stored representation;
- published interface.

A name change in one does not require changing the others. Before adding a second stored value or synchronization, check whether the existing boundary can translate for all real consumers. If it cannot, name the incompatible requirement and keep the necessary compatibility path bounded.

| Evidence | Path |
| --- | --- |
| No consumers, retained state, published contract or support promise | Replace directly |
| Retained data but no old callers | Migrate the data, not the interface |
| Real old and new callers | Use one bounded adapter with an exit condition |
| Irreversible or high-risk data change | Add backup, verification and recovery |

Never create versions, dual writes, shadow systems, feature flags or permanent adapters for imagined adoption. Record:

- who needs compatibility;
- what contract is preserved;
- how it is proved;
- when the compatibility path can be removed.

## Example: rename storage, preserve the API

Facts:

- application owns database column `full_name`;
- requested migration renames stored column to `display_name`;
- published API still promises `full_name`;
- no other process reads the database directly;
- deployment permits schema and application change together.

Decision:

1. Rename the column with the database's supported migration.
2. Map `display_name` to `full_name` in the existing API serializer.
3. Keep one stored value.
4. Verify retained values, promised API field and actual rollback procedure.

Two columns and dual writes would preserve an internal shape with no remaining consumer.

Reversal facts:

- an older application instance must keep using the old column during rollout;
- an external consumer queries it.

Establish those consumers and deployment constraints before choosing a bounded compatibility migration.

This example retains the useful Ponytail distinction from the [historical comparison](https://github.com/timc0y/simple/blob/main/evals/results/2026-08-22-skill-interaction/README.md). It illustrates the decision; it is not a new evaluation result.
