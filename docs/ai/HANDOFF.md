# FARAKHKART — Current Handoff

> Updated 2026-12-05. Verify the branch head before continuing; the commit below is the latest observed before this handoff update.

## Current status
An isolated playable new-world MVP has been added under `mvp/` using the approved FK-MAP-021 geometry. The legacy root `index.html` is unchanged. The MVP provides a 2:1 world map, 4 continents, 8 islands, 12 selectable destinations, one ship, short sea travel, destination capture, resource costs/rewards, localStorage persistence, and reset.

## Repository snapshot
- Repository: `rmanrezayi/FarakhKart` (private)
- Default branch: `main`
- Task branch: `feature/new-world-playable-mvp-main-gpt`
- Base: `main`
- Latest verified application commit before this documentation refresh: `c2040645742e785dc686c88c2d2b8f79605f8f76`
- MVP entry: `mvp/index.html`
- World asset: `mvp/world.svg`
- Regression test: `scripts/new-world-mvp.test.mjs`
- Workflow: `.github/workflows/ai-context-check.yml`
- No changes to root `index.html`; no merge to `main`.
- Render static preview: https://farakhkart-new-world-mvp.onrender.com/ (service `srv-dc9prst9el5s73f7jc5g`; latest deploy was Live).

## Verification
- GitHub confirmed both MVP files and regression test exist on the task branch.
- Added Node.js tests for SVG dimensions, exactly four continents/eight islands, twelve destinations, local save key, and inline JavaScript syntax.
- GitHub Actions run `47482944279` passed both context validation and the new-world MVP regression job (5 tests).
- No real browser, mobile-device, Telegram, or gameplay session has yet been run. Do not describe those as tested.
- MVP saves only in the current browser via localStorage. No account sync, backend, multiplayer, combat, or advanced economy.
- Temporary port/location anchors are provisional gameplay points on the approved map and need visual/browser review before engine integration.

## Next exact steps
1. Open the live preview at desktop and mobile sizes; verify SVG load, selection, travel progress, capture/rewards, refresh persistence, reset, and pan/zoom.
2. Fix only reproducible gameplay or rendering blockers.
3. Review the provisional location anchors against the full map and define proper land/dock points before engine integration.
4. Keep the MVP isolated until its gameplay loop and location/dock anchors are reviewed; do not merge without user approval.

## Exact next action
Browser-check the live MVP preview, then refine only gameplay-blocking issues.

## User decision required
No new access is currently required if the existing GitHub and Render connections remain active. A user review is needed before merging or integrating this MVP into the legacy game.
