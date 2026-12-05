# FARAKHKART — Approved Decisions

This file records confirmed decisions. New agents must not silently override them.

## World geography
1. The world map uses a 2:1 global aspect ratio.
2. There are exactly four major continents:
   - Northwest: large.
   - Northeast: large.
   - Southwest: elongated north–south.
   - Southeast: medium.
3. Approximate global land/ocean ratio is 30/70.
4. Coastlines must be asymmetric and irregular, represented by explicit polygon landmasses rather than rounded/blob primitives.
5. The equator crosses the two northern continents.
6. The southern hemisphere contains only the two southern continents and scattered islands.
7. The world should not receive lore labels, continent names, cities, routes, ships, UI, or gameplay markers unless specifically requested.

## Rendering and integration
1. Preserve the existing Canvas renderer for the current phase.
2. Preserve canvas pan/zoom.
3. Preserve Telegram WebApp integration.
4. Do not migrate to PixiJS or Phaser without a separate proposal and explicit user approval.

## Asset and source-of-truth discipline
1. Do not use the obsolete `world.html` as a source of truth.
2. Verify the relationship between the previously identified `FARAKHKART_WORLD_ONLY_v1.html` and the checked-in `index.html` before editing.
3. Do not generate replacement images/art for this project unless explicitly requested.

## Decision changes
Add a dated entry with the reason and the user approval reference whenever one of these decisions changes.


## New-world MVP scope (2026-12-05)
8. At the user's explicit request, an isolated basic gameplay MVP may include temporary location labels, port markers, a ship route, simple resource costs/rewards, and local-browser save data on the approved FK-MAP-021 map. This exception applies only to `mvp/`; it does not authorize replacing the legacy root game, changing FK-MAP-021 geometry, migrating the renderer, or connecting unverified legacy saves.
