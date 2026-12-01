# Selective Landmines adoption, 17 November 2026

The owner's [Luke Shiels post](https://x.com/lukeshiels/status/2122782710414336458)
led to inspection of [Landmines at 92084b128721](https://github.com/interfere-inc/landmines/tree/92084b12872103b0f9245c0325ab571df00a574b).
Read its README, package manifest, MIT licence, selected testing rules, exact-count
allowlist implementation and recommended configuration. A larger connector request
failed; smaller source selections and inspection of the published package supplied
the needed mechanisms. No claim of a full repository audit is made.

## Decision and installed identity

Use four upstream testing rules through a separate optional Simple helper:
`no-fixed-sleep`, `no-flake-masking`, `no-unsignaled-poll` and `strict-msw`.
Do not import the recommended configuration wholesale. Its mock/comment/return-type,
test-layout and export restrictions are separate choices, not universal correctness
requirements. Controlled inference responses remain necessary for tests of parser
and failure handling; a fake of the implementation being verified cannot prove that
implementation works.

The registry currently publishes **@interfere/landmines 0.0.0**, with `gitHead`
`8b400e9392b6358694df40992ad61fe646174838`, while the inspected GitHub manifest says
0.1.0. The installed package is explicitly 0.0.0, not an assumed 0.1.0 release.
Inspecting its shipped testing module verified the selected rule names and allowance
support, including allowance support for polling. Oxlint is pinned at 1.81.0. The
[bundled lockfile](../skills/simple/assets/landmines/package-lock.json) retains exact
transitive versions and registry integrity; the [scan record](landmines-2026-11-17.json)
records the two direct package identities. No external source was copied into our
helper. The upstream package and its dependencies retain their own licences in the
isolated npm tool environment; the new helper, config assembly and fixtures are original.

Installation was executed on this Mac with existing Node 26.13.1/npm and lifecycle
scripts disabled. It installed 11 packages into the helper-owned lock-fingerprinted
directory. It did not alter a target repository's dependencies or its lint config,
register a hook, update a cached skill, download a browser or Node runtime, or update
the other Mac. Ordinary Simple installation stays offline. The new explicit installer
flag is `--with-landmines`; skill-only users can call the bundled helper directly.

## Verification and actual scans

The standard test suite checks policy selection, invalid options, exact path/count
validation, owned tool-directory boundaries, locked installation, native diagnostic
propagation, temporary-config cleanup and installer preflight. These instrument
checks use controlled process outcomes and do not establish the upstream AST rules.

The separate real-engine gate (`npm run test:landmines`) executes the installed
pinned linter against static fixtures. It does not execute the fixture test bodies
or make external test requests. Four known bad patterns are each rejected; event-led
completion, explicit MSW rejection, useful comments, return annotations and controlled
provider responses are accepted. Exact-count allowances accept one occurrence, reject
growth and reject a stale count after removal. Unsupported input fails instead of
being presented as a clean scan. The first unsupported-input test incorrectly tried
to parse Oxlint's non-JSON no-files error; the test now retains that failure status
without interpreting it as a successful JSON report.

The actual selected scans covered Simple's test/scripts/skill scripts, Communicator's
src/tests, Interface Craft's scripts/test and Parallax's packages/tests. Exact file
counts, findings and raw-output hashes are in the scan record. They are not complete
repository, dependency or runtime coverage. Three scans emitted no selected findings.
Communicator reported one fixed sleep in `tests/workspace.test.ts` at the live-lock
contention check. Its one-occurrence allowance and rationale are explicit in that
repository; no test or production assertion was removed to make lint pass. With the
allowance, the same 61 files report no unallowed finding. The test remains dependent
on scheduling; the exception is retained evidence, not a reliability improvement.

## Limits and deliberately rejected rules

- These are AST-pattern checks, not proofs of meaningful assertions, concurrency
  correctness, real SDK behavior, successful network isolation or product quality.
- The pinned MSW rule accepts function-valued handlers without establishing that
  they reject a request. A real-engine fixture retains that known blind spot.
- Fixed-sleep recognition depends on known timer shapes, test-body nesting and fake
  timer detection. Aliases, helper indirection and mixed clocks can escape detection.
- The timeout rule flags syntax, not a measured increase or an unjustified timeout.
  Its count allowance covers timeout sites; retry declarations still fail.
- Counts are checked only for files actually linted. Deleted, ignored and unselected
  files need allowance review rather than a claimed whole-baseline ratchet.
- A temporary selected config disables nested configurations for this invocation;
  normal project lint remains separate. Existing ignore behavior and supported
  source extensions still bound coverage. No automatic fix or baseline generation runs.
- The post's PR-throughput claim is the author's report. Neither installing this
  checker nor passing these fixtures establishes that effect in our repositories.

Keep useful rationale and explicit type/API contracts. Choose the real boundary for
verification; do not replace all mocks with paid or state-changing external calls,
or move valid tests merely to satisfy a preferred directory layout. Existing test,
typecheck and artifact checks remain required beside this optional lint.

## CLI trial against a real test copy

The later [eight-scenario trial](landmines-trial-2026-11-17.json) used the real
Communicator workspace-test file as a starting point, in a disposable directory.
Each scenario launched the public helper CLI rather than mocking its process result.
The source file's SHA-256 matched before and after; the temporary edits were never
applied to Communicator and those modified test bodies were not executed.

The current real test fails without its allowance and passes with its exact count.
Adding a second direct fixed sleep fails despite that allowance. Adding a retry
fails as well. Replacing the original wait with `await Promise.resolve()` makes the
allowance stale and fails until it is removed. A separate fixture awaiting a
completion promise with a controlled provider response passes.

Two expected static-analysis limits were demonstrated, not fixed or hidden:
removing both the wait and its allowance passes lint while weakening the concurrency
assertion; moving a fixed sleep into an awaited helper also passes the pinned rule.
An allowance count is not the identity or intent of a particular statement. A source
lint cannot establish that an assertion ran after a meaningful operation. Do not use
these passing counterexamples as proposed test repairs.

Fresh scans cover 19 Simple, 62 Communicator, 5 Interface Craft and 46 Parallax files
in the stated directories; the Communicator scan now includes `vitest.config.ts`.
All have zero unallowed selected diagnostics, with Communicator's one declared
exception retained. These are selected source scans, not entire-repository or test
execution proof. Detailed scopes and observations are in the trial record.
