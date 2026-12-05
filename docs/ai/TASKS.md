# FARAKHKART — Task Tracker

## In progress / next
- [ ] Verify the new-world MVP in a real browser at desktop and mobile sizes; check map loading, marker selection, ship travel, capture rewards, refresh persistence, and reset.
- [ ] Refine MVP location anchors against reviewed land/dock mapping before connecting to the full game engine.
- [ ] Keep legacy save migration and multiplayer/server persistence out of MVP until independently validated.

## Historical geography tasks (retained; not silently discarded)
- [ ] Inspect `main` and identify the authoritative world-map source file.
- [ ] Compare checked-in `index.html` with the previously identified `FARAKHKART_WORLD_ONLY_v1.html`; do not assume they are identical.
- [ ] Confirm the current map coordinate system and rendering pipeline.
- [ ] Plan conversion from the existing 3072×3072 square source to a 4096×2048 (2:1) world map without distorting geography.
- [ ] Replace rounded/blob continent shapes with explicit irregular polygon coastlines, following `DECISIONS.md`.
- [ ] Preserve pan/zoom, canvas interaction, and Telegram WebApp integration.
- [ ] Test the map at multiple zoom levels and viewport sizes.
- [ ] Record screenshots or visual evidence and update the handoff.

## Completed
- [x] Add an isolated playable MVP route using FK-MAP-021: map view, 12 selectable destinations, basic ship travel/capture loop, resource costs/rewards, local persistence, and regression tests (GitHub Actions passed; real-browser/mobile verification remains pending).
- [x] Establish shared AI-agent instructions and central handoff documentation (merged into main via PR #1).

## Backlog
- [ ] Evaluate browser regression tests with Playwright once the map implementation is stable.
- [ ] Consider regional tile-map tooling only if the world-map scope later requires it.
- [ ] Revisit animation/rendering libraries only when a concrete animation requirement is defined.

## Task hygiene
When a task starts, move it to In progress and record its owner/agent, branch, and start commit.
When a task finishes, mark it complete only after tests and review evidence are recorded.
Do not silently remove unfinished tasks; explain cancellation or supersession.
