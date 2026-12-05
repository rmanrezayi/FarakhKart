# FARAKHKART — Current Handoff

> Updated 2026-12-05. This handoff supersedes older notes that incorrectly carried forward the previous game's story, factions, characters, and card identities.

## Product direction
The new game is an original strategy game on FK-MAP-021. The previous FarakhKart build is used only as a reference for successful interaction patterns and feature categories: map-first HUD, card hand/deck editing, drag/drop targeting, route preview, contextual panels, player settings, audio/haptics, and mobile camera controls. Do NOT reuse its lore, names, factions, characters, card content, art, portraits, faction palette, or strategic objectives.

Current proposed concept: **MERIDIAN — The Shattered Currents** (working title only). Rival expedition coalitions compete to chart newly opened sea lanes, establish ports, secure resources, and connect navigation beacons across four continents and eight islands. The concept is provisional pending external design review.

## Repository snapshot
- Repository: `rmanrezayi/FarakhKart` (private)
- Default branch: `main`
- Task branch: `feature/new-world-playable-mvp-main-gpt`
- Base: `main`
- MVP entry: `mvp/index.html`
- World asset: `mvp/world.svg`
- Game design: `mvp/GAME_DESIGN.md`
- Regression test: `scripts/new-world-mvp.test.mjs`
- Render preview: https://farakhkart-new-world-mvp.onrender.com/
- PR #8: https://github.com/rmanrezayi/FarakhKart/pull/8
- No merge to `main`; no legacy root `index.html` edits.

## Research synthesis
- Stormbound: tactical positional pressure from card-to-board deployment.
- Warcana: deckbuilding as the strategic command/economy layer in RTS.
- Northgard: expansion pacing and multiple distinct victory routes.
- Bad North: readable island encounters and meaningful landing/position choices.
- GDC Race for the Galaxy: multi-use cards and resource conversion.
- Community design discussions: fog-of-war must create actionable uncertainty; multi-use cards should widen choices without overwhelming the player.
Research links and detailed design implications are in `mvp/GAME_DESIGN.md`.

## Legacy feature audit (UX/functionality reference only)
- Map-first viewport, pan/zoom, route previews, draggable cards and target validation.
- Deck editor with active and reserve collections.
- Contextual card details and action feedback.
- Settings categories found in old code: background music and volume; SFX and volume; haptics; unit/timer label visibility; water/effects quality; player name/avatar; gated DEV mode.
- Rebuild these capabilities with new wording, art, iconography, layout details and visual identity. Do not copy old card or character artwork.
- Old source has a six-card bottom tray region while deck editor labels five active cards; inspect exact intended hand/deck behavior before fixing the new hand count. Five visible cards in the design doc is a prototype hypothesis, not a confirmed legacy requirement.

## Current MVP truth
The branch now replaces immediate card execution with a first WEGO planning/round prototype:
- Four original order cards are queued by tap-to-target or drag/drop; queued orders are visible and can be undone before lock.
- Each round has a two-order Command allowance. The player locks the queue to resolve the round; orders resolve in deterministic subphases (movement, survey, supply, establishment), then the next planning round begins.
- The prototype has Supplies, Materials, Intel, and Command allowance. Cards cycle to the back of the hand after resolution.
- A minimal AI-side planning tick currently chooses a supply or survey action each round. It does NOT yet move units, contest sites, or create meaningful strategic opposition.
- Site arrival and ownership remain separate; a Harbor/Lighthouse order is required to establish an unowned current location.
- Local save key is now `fk_meridian_wego_v1`; old prototype saves intentionally do not migrate.
- A geometry-based sea routefinder now derives offshore approaches from the 12 land polygons and strategic anchors, builds a 48-world-unit water grid, and runs four-neighbor breadth-first search. All 12 sites currently reach all 11 other sites (132 directed origin/destination checks); route segments between offshore approaches are tested not to cross land. This is a coarse prototype grid, not a hand-authored shipping-lane graph; narrow channels, dock quality, currents, and visual plausibility still require review.
- The prototype now has an initial MERIDIAN identity (forest/stone and copper accents), but scaffold-era destination panels remain and the visual system is not final. Deck editing, stale-chart fog, currents, unit classes, combat, and full AI strategy are not implemented.
- GitHub Actions run 47487614019 passed all 14 tests on commit f108c1dce6469e89bed5858a9b99d8c9d3c5cfee. The suite verifies the map, anchors, offshore approaches, route connectivity for all 132 directed pairs, and that sea-route segments do not cross land. No real-browser/device gameplay test is claimed; map route visual review remains open.

## External review synthesis (2026-12-05)
- GPT and Gemini independently support an expedition strategy built around geography, currents, command cards, logistics, and information.
- Adopt fast simultaneous planning/resolution (WEGO), not continuous real-time, for the first design prototype.
- Prototype with Supplies, Materials, Intel, and Command allowance; four-card hand; dual-use card experiment; Scout + Convoy; one lightweight AI.
- Use unexplored / stale chart / currently visible fog states; currents are previewable and environmental effects remain abstract graph modifiers.
- SVG inspection confirms four continents and eight islands arranged in two southern archipelagos of four. Do not encode unverified claims about island size classes, a crescent gulf, or exact choke points.
- See `mvp/GAME_DESIGN.md` and `docs/ai/TASKS.md` for the consolidated spec and implementation tasks.

## Next exact steps
1. Validate real land/water geometry and derive legal dock anchors plus the initial sea-navigation graph from FK-MAP-021.
2. Replace the scaffold's destination list with an original map-first WEGO HUD and four-card command hand.
3. Implement queued orders, legal target previews, route/current preview, lock/resolve, and deterministic resolution rules.
4. Complete one vertical slice with one Harbor, Scout, Convoy, two test islands, three resources, and one lightweight AI.
5. Add stale-chart fog and validate that the geography/logistics loop creates meaningful choices before adding additional cards, units, AI, or victory conditions.
5. Run automated tests and real browser/mobile acceptance checks. If browser automation needs a new tool, ask the user for access/installation permission first.
6. Keep the work on this branch and preview only. Never merge or integrate to production without explicit user approval.

## External review requested
A ready-to-send prompt for Gemini or another model is in the current ChatGPT conversation. Treat external feedback as suggestions to test, not authority to change scope.

## Exact next action
Visually inspect the route overlay at desktop and mobile sizes, then add a small set of explicit navigation constraints (range, dangerous passages, and/or current modifiers) only where the map supports them. Next, make the AI plan legal voyages and compete for a neutral site so the logistics loop creates an actual strategic opponent.

## User approval boundary
No new access is currently required. Ask before installing/connecting a new paid service or tool, enabling third-party access, or making production changes.
