# FARAKHKART — Task Tracker

## In progress / next
- [ ] Replace the simplified MVP screen with the new game's original visual identity and map-first command-card HUD; preserve only proven interaction patterns from the legacy game.
- [ ] Build and visually validate a sparse FK-MAP-021 sea/coastal navigation graph from the checked strategic anchors and candidate offshore approaches; do not assume island size classes or unverified choke points.
- [x] Implement the first WEGO planning shell: queued orders, two-command allowance, lock/resolve, undo-before-lock, deterministic resolution subphases, and round feedback. Remaining: simultaneous conflict resolution against a shared snapshot and meaningful AI orders.
- [x] Add four original order cards, resource costs, drag/drop and tap-to-target queueing, undo-before-lock, card cycling, and separate harbor establishment (prototype only; not dual-use).
- [ ] Implement the complete slice with one Harbor, one Scout, one Convoy, two validated test islands, supplies/materials/intel, and an AI that can move, expand, and contest. Current AI only chooses a basic survey/supply action.
- [ ] Validate a complete explore → route → order → resolve → discover/contest → supply loop before expanding card, unit, AI, or victory content.
- [ ] Add stale-chart fog and deterministic current preview; defer storm/fauna agents until the core loop is fun.
- [ ] Run real browser/mobile acceptance tests; request user access if a new browser automation tool is needed.\n- [ ] Add WEGO phase/round UI and AI planning; current card actions still resolve immediately.

- [ ] Verify the new-world MVP in a real browser at desktop and mobile sizes; check map loading, marker selection, planning/undo/lock/resolve, persistence, and reset.
- [x] Verify all 12 strategic location centers lie inside their intended SVG land polygons and derive a candidate offshore approach point for each (automated geometry test); human review of candidate docks and sea corridors remains open.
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
- [x] Compare independent GPT and Gemini design reviews; adopt fast simultaneous planning (WEGO), graph-based navigation, three-resource economy, dual-use card experiment, and strict MVP scope in mvp/GAME_DESIGN.md.
- [x] Inspect FK-MAP-021 SVG structure: four continent polygons and eight island polygons arranged as two groups of four; flag unverified geographic claims for validation.
- [x] Correct the design direction: legacy game contributes interaction patterns and feature categories only; all new-game story, names, factions, card content, art, and strategy are original.
- [x] Research card-driven tactics/RTS, island tactics, territory expansion, victory paths, and strategy UI; document references and design implications in `mvp/GAME_DESIGN.md`.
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
