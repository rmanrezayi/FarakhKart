# FARAKHKART — Current Handoff

> This file is the starting point for the next AI session. Update it at every handoff.

## Current status
The shared AI context system has been drafted on branch `chore/ai-handoff-context`. It has not yet been merged into `main`. The current setup task is to review and merge this context-only PR before beginning geography implementation.

## Repository snapshot
- Repository: `rmanrezayi/FarakhKart` (private)
- Default branch: `main`
- Root observed at setup: `README.md`, `assets/`, `index.html`
- Do not assume local file `FARAKHKART_WORLD_ONLY_v1.html` is checked in or identical to `index.html`.

## Next exact steps
1. Review this context-system branch and merge it into `main` after user approval.
2. Start a fresh task branch from the latest `main`.
3. Inspect `index.html`, `assets/`, and recent Git history to determine the active map source and how Telegram WebApp/pan-zoom are implemented.
4. Reconcile the checked-in source with `FARAKHKART_WORLD_ONLY_v1.html`. Ask the user for the current local file only if the authoritative source cannot be determined from the repository.
5. Then implement the geography task from `TASKS.md`, without unrelated UI/gameplay changes.

## Last completed work
- Created shared cross-agent instructions and project context files.
- Created a minimal GitHub Actions context-file validation workflow.
- No application/game source files were changed.

## Verification
- Repository metadata and root contents were read from GitHub.
- The workflow has not yet run.
- No browser/game regression tests have been run because application code was not modified.

## Handoff update template
For each future handoff, replace this section with:
- Agent/tool and date:
- Branch and latest commit SHA:
- Task:
- Files changed:
- Tests run and results:
- Known issues / risks:
- Exact next action:
- User decision required:
