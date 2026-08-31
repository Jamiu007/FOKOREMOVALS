# Branching & Merge Workflow

This repo uses **trunk-based branching with named, ticket-scoped branches**.
The goal is simple: one piece of work = one branch = one PR, so two people
never merge the same change twice.

## Protected branches

| Branch | Purpose |
|---|---|
| `main` | Always deployable. Nobody commits directly here. |
| `develop` | Optional integration branch, if the team wants a staging step before `main`. |

Both are protected: changes only land through a pull request with at least
one review and a green build.

## Branch naming syntax

```
<type>/<ticket-id>-<short-kebab-case-description>
```

- **type** — what kind of change it is:
  - `feature/` — new functionality (e.g. a new section, a new component)
  - `fix/` — bug fix
  - `chore/` — tooling, deps, config, refactors with no user-facing change
  - `content/` — copy/content-only edits (e.g. `src/data/content.js`)
  - `hotfix/` — urgent fix branched straight from `main`
  - `release/` — release prep (version bump, changelog)
- **ticket-id** — the issue/ticket number from the tracker (e.g. `FR-42`).
  If there's no ticket yet, create one first — this is what prevents two
  people from picking up the same work.
- **short description** — 2–5 words, kebab-case, no punctuation.

**Examples**

```
feature/FR-12-testimonials-section
fix/FR-27-contact-form-validation
chore/FR-31-upgrade-tailwind-v4
content/FR-34-update-service-copy
hotfix/FR-40-broken-phone-link
```

## Workflow

1. **Claim the work.** Assign yourself the ticket (or open one) before
   branching, so nobody else starts the same task. If pairing loosely,
   open a draft PR immediately after pushing your first commit — a visible
   draft PR is the signal "this is taken."
2. **Branch from the latest trunk.**
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feature/FR-12-testimonials-section
   ```
3. **Keep the branch current** instead of letting it drift, so your diff
   stays small and reviewable:
   ```bash
   git fetch origin
   git rebase origin/main
   ```
4. **Commit in small, logical chunks** with clear messages
   (`feat: add testimonials carousel`, `fix: correct phone link href`).
5. **Push and open a PR** against `main` (or `develop` if used):
   ```bash
   git push -u origin feature/FR-12-testimonials-section
   ```
   - Link the ticket in the PR description.
   - Keep the PR scoped to one branch's stated purpose — don't fold in
     unrelated fixes; open a separate branch/PR instead.
6. **Resolve conflicts by rebasing, not merging trunk in**, so history
   stays linear and it's obvious what each branch actually changed:
   ```bash
   git fetch origin
   git rebase origin/main
   git push --force-with-lease
   ```
7. **Squash-merge** the PR once approved. Squashing means the branch's
   entire history collapses into one commit on `main`, so re-merging the
   same branch later (or a stale copy of it) is a visible no-op instead of
   a duplicate set of commits.
8. **Delete the branch immediately after merge** (GitHub/GitLab can do
   this automatically on merge) — a branch that no longer exists can't be
   accidentally merged twice.

## Rules that prevent duplicate merges

- **One ticket → one branch → one PR.** Never open a second branch for a
  ticket that already has one in progress; push more commits to the
  existing branch instead.
- **Never merge `main` into your feature branch.** Rebase onto `main`
  instead — merging trunk in both directions is exactly how the same
  change ends up merged twice.
- **Always delete the remote branch after it merges.** CI/hosting can
  enforce this automatically.
- **Pull before you branch, every time.** Branching from a stale local
  `main` is the most common cause of two people independently "fixing" the
  same thing.
- **Rebase, don't cherry-pick, when reviving old work.** If you must bring
  back a branch someone started and abandoned, `git rebase` it onto
  current `main` rather than cherry-picking individual commits, which is
  how duplicate commits sneak into history.
