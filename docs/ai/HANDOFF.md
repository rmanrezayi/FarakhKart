# FARAKHKART — Current Handoff

> This file is the starting point for the next AI session. Update it at every handoff.

## Current status
The shared AI context system has been merged into `main` via pull request #1. The context setup task is complete. The next task is to inspect the actual checked-in map implementation before making geography changes.

## Repository snapshot
- Repository: `rmanrezayi/FarakhKart` (private)
- Default branch: `main`
- Context-system PR: https://github.com/rmanrezayi/FarakhKart/pull/1
- Root observed during setup: `README.md`, `assets/`, `index.html`
- Do not assume local file `FARAKHKART_WORLD_ONLY_v1.html` is checked in or identical to `index.html`.

## Next exact steps
1. Fetch the latest `main` and read all files listed in `AGENTS.md`.
2. Inspect `index.html`, `assets/`, and recent Git history to determine the active map source and how Telegram WebApp and canvas pan/zoom are implemented.
3. Reconcile the checked-in source with the previously identified `FARAKHKART_WORLD_ONLY_v1.html`. Ask the user for the current local file only if the authoritative source cannot be determined from the repository.
4. Confirm the current map coordinate system and plan the conversion to a 2:1 global map without distorting geography.
5. Implement the geography task from `TASKS.md` on a fresh task branch, without unrelated UI/gameplay changes.
6. Test the map at multiple zoom levels and viewport sizes, then update all relevant context files and open a PR.

## Last completed work
- Added `AGENTS.md` as canonical cross-agent instructions.
- Added `CLAUDE.md` and `GEMINI.md` entry-point instructions.
- Added `docs/ai/PROJECT_STATE.md`, `TASKS.md`, `DECISIONS.md`, and this handoff.
- Added `.github/workflows/ai-context-check.yml` to validate required context files on relevant PRs.
- Merged all eight context-system files into `main` through PR #1.
- No application/game source files were changed.

## Verification
- GitHub confirmed PR #1 is merged into `main`.
- Repository metadata and root contents were inspected.
- The GitHub Actions workflow's execution result should be checked in the PR Checks tab before relying on it as passing.
- No browser/game regression tests have been run because application code was not modified.

## Handoff update template
For each future handoff, replace the status and next-step sections with:
- Agent/tool and date:
- Branch and latest commit SHA:
- Task:
- Files changed:
- Tests run and results:
- Known issues / risks:
- Exact next action:
- User decision required:
