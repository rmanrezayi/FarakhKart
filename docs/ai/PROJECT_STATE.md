# FARAKHKART — Project State

Last verified against GitHub: 2026-12-03
Repository: `rmanrezayi/FarakhKart`
Default branch: `main`
Project type: browser-based fantasy game

## Current repository facts
- The GitHub repository is private.
- The default branch is `main`.
- At the time this context system was added, the root contained `README.md`, `assets/`, and `index.html`.
- `index.html` was approximately 751 KB at that time. Inspect it before assuming its role or editing it.
- A previous local working file was identified as `FARAKHKART_WORLD_ONLY_v1.html` (3072×3072 square canvas generator). Confirm whether and how it relates to the checked-in `index.html` before making changes.
- An older `world.html` was identified as obsolete and should not be used as the source of truth without explicit confirmation.

## Current development focus
Build a small, independently playable new-world MVP on the approved FK-MAP-021 geometry. The MVP lives at `mvp/` and deliberately does not replace the legacy root `index.html` or integrate legacy saves.

The next geography task is to replace rounded/blob-like continent silhouettes with explicit irregular polygon landmasses while preserving existing interactions and integrations. First inspect the actual checked-in implementation and reconcile it with the previously identified world-only source file.

## Geographic design constraints already agreed
- Exactly four major continents: large northwest, large northeast, elongated north–south southwest, and medium southeast.
- Global map aspect ratio: 2:1.
- Approximate land/ocean balance: 30% land / 70% ocean.
- Coasts should be realistic, asymmetric, and irregular; avoid rounded blob silhouettes.
- The equator crosses the two northern continents.
- The southern hemisphere contains only the two southern continents plus scattered islands.
- Do not add lore labels, names, routes, ships, cities, UI, or gameplay markers unless explicitly requested.

## Technical constraints
- Preserve the current Canvas renderer initially.
- Preserve canvas pan/zoom and Telegram WebApp integration.
- Do not migrate to PixiJS/Phaser without a separate technical case and explicit approval.
- Rive, Spine, Blender, Tiled, Playwright, TypeScript, and Vite are optional tools for later stages, not prerequisites for the current geography task.

## Status confidence
This file records decisions and repository facts available at setup time. It is not proof that the current code already implements them. Verify source code and latest GitHub commits before editing.
