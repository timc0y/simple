# Contributing to Simple

Simple is a small, portable agent skill. Change it only to improve an observed decision, failure or workflow without duplicating the method or host-specific copies.

## Before proposing a change

- Read [AGENTS.md](AGENTS.md), [SIMPLE.md](SIMPLE.md) and the relevant [skill reference](skills/simple/SKILL.md).
- Report: affected user action, current behavior, expected outcome and smallest reproduced obstruction.
- Keep project-specific facts in the owning repository, not the shared method.
- Do not add mandatory modes, services or persistent queues without evidence.

## Verify

Run:

```sh
npm test
node skills/simple/scripts/simple.mjs check
git diff --check
```

Use the relevant offline verifier self-tests. For agent-behaviour claims, use the matched-condition [evaluation protocol](evals/README.md). Retain negative, invalid and inconclusive results.

A passing unit test is not a model-improvement claim. A model response is not proof of real execution.

## Public hygiene

Do not commit:

- secrets or credentials
- private user conversations
- personally identifying transcripts
- unredacted provider responses
- machine-specific settings
- `.local/` files

Redact sample logs before attaching them to public issues. If a credential reaches Git history, deleting it later does not revoke or erase it: rotate it and follow incident response.

`evals/results/` and pinned `upstream/` archives are retained evidence. Do not delete or rewrite them merely to reduce file counts; document corrections instead.

Repository edits do not authorize a Git tag, package release, plugin publication, external account action or deployment.
