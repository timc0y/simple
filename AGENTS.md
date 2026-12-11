# Simple agent guide

## Start here

1. Read `SIMPLE.md`.
2. Read `skills/simple/SKILL.md`.
3. Read only the specialist reference routed by the task.
4. Read `README.md` when changing public setup, commands, hooks or packaging.
5. Read `evals/README.md` before creating or interpreting model evidence.
6. Treat `.local/context/` as optional local evidence when present. Do not commit it. Keep private transcripts, audit evidence and machine-specific context there. Public guidance must stand without it.

This repository has no persistent work queue. The user's request owns current work. Do not create a plan or backlog for one task. `evals/results/README.md` records evaluation decisions, not future priority.

## Owners

| Path | Owns |
| --- | --- |
| `skills/simple/SKILL.md` | Shared method and progressive-disclosure routes |
| `skills/simple/references/` | Specialist method guidance |
| `commands/` | Thin host command prompts; no forked method |
| `skills/simple/assets/SIMPLE.template.md`, `references/profile-template.md` | Repository profile shape and authoring guidance |
| `README.md` | Public installation, use and development guidance |
| `SIMPLE.md` | Repository facts that can change design decisions |
| `evals/README.md` | Evaluation protocol |
| `evals/results/<run>/` | Raw evidence for that run |
| `evals/results/README.md` | Current decision about each run |
| `research/README.md` | Current research decisions; reports are not runtime instructions |
| Plugin manifests | Packaging for the shared source; no second skill copy |
| `simple/` beside `SIMPLE.md` | Temporary artifacts; delete after durable ownership |
| `upstream/README.md` | Source archive review/update procedure |
| `upstream/coverage.md` | Coverage for every pinned source skill and playbook |

Use `$simple` and read the nearest `SIMPLE.md` for repository-dependent decisions and work. Explicit workflows: `simple init`, `audit`, `board`, `research`, `work`, `reconcile`, `plan`, `review`, `write`, `round`, `emulate`, or `check`.

## Swarm and authority

- The lead agent owns scope, synthesis, shared truth files and final verification.
- Subagents are read-only unless assigned exclusive paths.
- Use one writer per file.
- A subagent may create a plan, review, audit, status file or eval record only when the lead assigns that artifact and owner.
- Local source and documentation edits do not authorize a package release, Git tag, commit, push, marketplace update, plugin install or publishing action.
- Preserve unrelated working-tree changes and raw evaluation evidence.

## Verification

For repository changes, run:

```sh
npm test
node skills/simple/scripts/simple.mjs check
git diff --check
```

Validate a changed skill with the installed skill validator. Model behaviour claims also require an equal-condition evaluation under `evals/README.md`; structural tests do not prove instruction quality.
