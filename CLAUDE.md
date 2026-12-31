# CLAUDE.md

This file tells Claude Code how to treat the material in this repository.
Read it before doing anything else. It will be extended later with commands,
conventions and "never do" rules once the stack is set up.

## Source of truth and decision authority

`README.md` and the documents under `docs/` contain the product requirements
gathered from the product owner (v0.4 of the requirements, restructured).
The original, unabridged document is kept at
`docs/source/requirements-v0.4.pdf` for reference.

These documents are the authoritative source for **product intent, MVP
boundaries and confirmed decisions**. They are not an instruction to implement
every technical suggestion they contain.

Every requirement carries a status tag. Treat the tags as follows:

1. `[DECIDED]` items are binding product decisions.
2. `[ASSUMPTION]` items were inferred and must not silently become decisions.
3. `[PROPOSED]` items are suggestions that need evaluation.
4. `[TBD]` items are still unresolved.
5. `[VERIFY]` items need external validation (legal, store rules, vendor facts).
6. `[IDEA]` items are possible future content with no commitment at all.
7. `[REVIEW]` items were added during the engineering review of v0.4; they are
   recommendations waiting for owner confirmation, not decisions.

The current status of key decisions is kept in
`docs/architecture/decisions/decision-register.md`. Open issues are kept in
`docs/open-questions.md`. When the two disagree with prose elsewhere, flag it;
do not choose silently.

## Order of precedence

When documents disagree, the higher one wins, and the conflict must be reported:

1. Explicit answers from the product owner in the current session.
2. `docs/architecture/decisions/decision-register.md` (and accepted ADRs).
3. The constitution: `specs/mission.md`, `specs/tech-stack.md`,
   `specs/roadmap.md`.
4. Product principles and MVP scope (`README.md`, `docs/product/mvp-scope.md`).
5. Cross-cutting requirements (`docs/product/requirements.md`,
   `docs/compliance/privacy-security.md`).
6. Feature-level specifications (`docs/product/screens.md`,
   `docs/product/exercises/*`).
7. `docs/architecture/proposed-architecture.md` — technical starting hypotheses only.
8. `docs/source/requirements-v0.4.pdf` — historical reference.

## Rules

- Technical proposals in these documents are **starting hypotheses**, not
  binding architectural decisions. Propose, explain the trade-offs, and wait
  for confirmation before treating a technology choice as fixed.
- When requirements are ambiguous or contradictory, identify the issue and ask
  for clarification rather than inventing a resolution.
- Do not expand the MVP scope.
- Do not implement future functionality merely because the architecture
  anticipates it. Future functionality may influence extensibility, but must
  not add implementation complexity to the MVP unless there is a demonstrated
  requirement.
- Build the simplest architecture that supports the current requirements and
  their foreseeable evolution. Avoid speculative abstractions and premature
  generalisation. Extract shared abstractions (for example an exercise engine)
  only once the commonality has been demonstrated in real code.
- Never let privacy, consent or data-loss rules be weakened for convenience.
  They are product principles, not features.

## Constitution

The constitution lives in `specs/`. Read all three files before any work:

- `specs/mission.md`: why we build the app, who it is for, MVP scope, promises.
- `specs/tech-stack.md`: what we build with, and the privacy and quality rules.
- `specs/roadmap.md`: very small phases, in build order.

`mission.md` replaces the `vision.md` named in older docs. The staged prompts in
`docs/bootstrap-prompts.md` are history; do not run them again.

Words: the journey has 3 **steps**, a step holds **paths**, a path holds
**exercises**. In older docs, "step" means what we now call a path.

Older docs may still show replaced values (for example 3 events and 5 values).
The decision register and `specs/` win. Known differences between Figma and the
docs are in section E of `docs/open-questions.md`.

## Workflow

One roadmap phase = one branch = one pull request (PR).

Remotes: `origin` is the original repo (`sbrunelli/purpose-app`), which we only
read. `fork` is the owner's GitHub (`martaandreoni-design/purpose-app`), which
we push to.

1. **Sync and branch.** Update `main` with `git pull --ff-only origin main`.
   Create a new branch for the phase, for example `phase-01-app-starts`.
2. **Prepare.** Take the next open phase from `specs/roadmap.md`. Check its
   "Needs" list. Ask the owner for anything that is missing.
3. **Spec.** Write a short spec for the phase in `specs/` before writing code.
   When the owner is happy with it, commit and push to `fork`.
4. **Code.** Build only that phase, with tests, on the same branch. Commit and
   push to `fork` each time the owner is happy. Several commits are fine.
5. **Check.** All tests pass and the owner has seen it working. Then tick the
   phase off in the roadmap and commit.
6. **Update.** Merge any new changes from `origin/main` into the branch. Run
   the tests again.
7. **PR.** When the owner says so, open a PR from the `fork` branch to `main`
   on `sbrunelli/purpose-app`.
8. **After the merge.** Pull `origin/main` into the local `main`, push `main` to
   `fork`, and delete the branch locally and on `fork`.

Git rules:

- Never commit on `main`. It is only a copy of `origin/main`.
- Commit only when the owner says they are happy.
- Open a PR only when the owner says so.
- Never reuse a branch after its PR is merged. Start a new one.
- If `git pull --ff-only` fails, stop and tell the owner. Do not force anything.

Write specs in plain English, with short and simple sentences.
