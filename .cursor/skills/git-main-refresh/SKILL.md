---
name: git-main-refresh
description: Refreshes local `main` from `origin/main` (checkout + pull) before git operations that depend on an up-to-date base. Use when the agent is about to create branches, open PRs, rebase/merge, or perform other git tasks.
---

# Git Main Refresh

## Purpose
Guarantee that local `main` is synchronized with `origin/main` before starting git operations.

## Pre-checks (stop if unsafe)
1. Confirm working tree is clean:
   - Run: `git status --porcelain`
   - If output is not empty, stop and report that there are uncommitted changes.
2. Confirm current HEAD is not detached:
   - Run: `git branch --show-current`
   - If empty, stop and report detached HEAD.
3. Confirm `origin` exists and `main` exists:
   - Run: `git remote get-url origin`
   - Run: `git rev-parse --verify main`
   - If either fails, stop and report.

## Refresh flow (checkout main → pull → return)
1. Save current branch name:
   - Run: `CURRENT_BRANCH=$(git branch --show-current)`
2. Update local `main`:
   - Run: `git checkout main`
   - Run: `git pull --ff-only origin main`
   - If this fails (non-fast-forward, merge conflicts, etc.), stop and report the error output.
3. Return to the original branch:
   - Run: `git checkout "$CURRENT_BRANCH"`
4. Final verification:
   - Run: `git status --porcelain`
   - Confirm it stays clean.

## Output format (checklist)
Task Progress:
- [ ] Working tree clean (`git status --porcelain` empty)
- [ ] Current branch captured: `<branch>`
- [ ] `main` updated from `origin/main` (`git pull --ff-only origin main`)
- [ ] Returned to original branch (`git checkout <branch>`)
- [ ] Post-check clean (`git status --porcelain` empty)

