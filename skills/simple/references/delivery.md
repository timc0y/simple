# Carry work through review and release

## Scope

Use for a feature with dependent stages, pull-request follow-through, an authorized release or a requested safe pause.

- `repository-work.md` owns task scope and authorization.
- This workflow grants no commit, publication or deployment permission.
- Start with the user's existing way of working: implement, verify the real result and complete authorized delivery.
- Use only needed sections.
- A direct change needs no PR, worktree, review queue or orchestration layer unless repository or user requires one.
- Add automation when repeated work demonstrates its value.

## Build complete units

- Trace the intended user journey before splitting work.
- Resolve shared prerequisites before dependent implementation.
- Choose units that produce independently checkable results.
- Keep tightly coupled changes with one owner.
- Prove a representative path before scaling migration or fan-out.
- Use existing host task/worktree tools when delegation removes work.
- Give each writer exclusive paths, a contract, allowed effects and a completion check.

Integration:

- review the combined result after integration;
- an independently passing branch can still conflict with another branch's assumptions;
- keep original brief and required outcomes visible at phase boundaries;
- complete authorized follow-through without making the user reissue the task after each intermediate artifact.

## Prepare and follow a review

- Use existing forge and release commands.
- Present concrete problem, resulting behaviour, material tradeoffs and actual verification.
- Use the established PR template when one exists.
- Draft versus ready, commit structure and merge strategy follow the task/repository contract.

Checks/reviews:

- observe relevant head and base revisions;
- separate actionable findings, infrastructure failures, pending checks and unrelated requests;
- trace a finding before fixing it;
- neither bot verdict nor reviewer agreement proves its remedy;
- keep unresolved findings until evidence or a reasoned decision resolves them;
- after a fix, update checks and descriptions made stale by the change.

Remote checks:

- inspect through the existing repository tool;
- when waiting is part of the request, bound it by completion condition and timeout;
- reread authoritative state before reporting completion;
- a notification, queued merge or old-revision check is not proof of completion;
- report the actual blocker when progress needs missing authority or external action.

Authorized issue/message updates:

- keep original source identity and destination fixed;
- confirm parent, recipient or tracker target before writing;
- use one authorized coordinator for external messages;
- evidence workers return findings to that coordinator;
- stop a write when the target disappears or access becomes uncertain; never choose a fallback destination;
- after writing, confirm resulting state before retrying;
- use existing recovery contracts for partial multi-system completion;
- never silently delete a created issue or send another message as compensation without authority.

These boundaries adapt PStack's [Benny automation contract](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/automations/benny/README.md).

## Release the verified artifact

Record:

- source;
- base;
- artifact identity;
- relevant environment behind proof.

After rebase or retarget:

- compare patch and integration context;
- even an unchanged patch can need new checks against changed dependencies or a new base.

Dependencies:

- verify and deliver prerequisites first when changes depend on one another;
- after each authorized merge, confirm result and recheck affected dependent changes;
- passing descendants cannot fill an unverified dependency gap.

After authorized deployment:

- verify deployed identity and relevant public operation;
- keep rollback and data-compatibility evidence with the release owner;
- report local readiness, queued work, merged work and deployed behaviour as distinct states.

## Pause, resume and cleanup

Pause:

- stop at the next safe boundary without starting new work;
- account for active workers and uncertain effects before cleanup;
- preserve working tree and minimum resume context in the existing local owner;
- never create a commit or publish work merely to make a pause look complete;
- use the resume procedure in `repository-work.md` when work continues.

Cleanup:

- get paths from the owning tool, such as `git worktree list --porcelain`;
- check active users/sessions, uncommitted edits, untracked files and retained artifacts before removal;
- an old timestamp, merged branch or ignored file does not prove a directory is disposable;
- remove only confirmed, authorized resources;
- verify resulting state.

Adapted from PStack's [feature](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/feature.md), [review follow-through](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/babysit.md), [shipping](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/shipping.md) and [cleanup](https://github.com/cursor/plugins/blob/93b00b89ef425a9c1bac0d0b317dfc49c930ac99/pstack/skills/poteto-mode/playbooks/worktree-cleanup.md) workflows.
