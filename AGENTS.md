# FARAKHKART — Shared AI Agent Instructions

This file is the canonical cross-agent instruction set for this repository. Read it before inspecting or changing project files.

## Project rules
- The project is FARAKHKART, a browser-based fantasy game.
- The current approved focus is geography/world-map work. Do not invent or expand lore, gameplay, UI, cities, routes, ships, labels, or markers unless the user explicitly requests them.
- Preserve the existing Canvas renderer, pan/zoom behavior, and Telegram WebApp integration unless the user explicitly approves a change.
- Do not perform a framework or renderer migration as part of a task. PixiJS/Phaser migration requires a separate proposal and approval.
- Never assume an old file is authoritative. Inspect the repository and confirm the current source of truth before editing.
- A previously identified local working asset was `FARAKHKART_WORLD_ONLY_v1.html`; the current GitHub repository root has `index.html`. Verify which file/version is authoritative before applying geography work. Do not revive obsolete `world.html` lore/game UI.
- Do not generate replacement art/images for this project unless the user explicitly asks.

## Required workflow
1. Read `docs/ai/PROJECT_STATE.md`, `TASKS.md`, `DECISIONS.md`, and `HANDOFF.md`.
2. Inspect the current branch, recent commits, and relevant source files. Do not rely on conversation memory alone.
3. Before editing, state the intended scope and files to change.
4. Work on a task-specific branch. Never commit directly to `main`.
5. Make the smallest change that satisfies the task. Avoid unrelated formatting or refactors.
6. Run available checks/tests. If no test infrastructure exists, state exactly what was and was not verified.
7. Update `PROJECT_STATE.md`, `TASKS.md`, `DECISIONS.md` (only when a decision changes), and especially `HANDOFF.md` before handing work to another agent.
8. Commit changes with a descriptive message and open a PR to `main`. Do not merge without the user's approval.
9. In the handoff, include branch, commit SHA, changed files, tests, known issues, exact next step, and any user decision needed.

## Concurrency and safety
- Only one agent should write to a given task branch at a time.
- Before editing, fetch the latest remote branch and check for new commits.
- Never overwrite another agent's uncommitted/unmerged work. If the branch changed since your last read, inspect the diff first.
- Do not delete, rename, or replace large project files without explicit approval.
- Never put credentials, API keys, private tokens, or personal data in repository files or logs.

## Handoff rule
A new agent must start by reading `HANDOFF.md` and verifying its branch/commit against GitHub. If the handoff is stale, reconstruct current status from Git history and the other project-state files before proceeding.
