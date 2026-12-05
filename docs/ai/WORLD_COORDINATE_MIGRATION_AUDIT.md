# FarakhKart legacy coordinate and save migration audit

**Date:** 2026-12-05  
**Source:** game `main`, `index.html` blob `7e2b93fbf9fcc18991ed6236917c8097ad23b198`  
**Canonical geometry:** FK-MAP-021, `prototype/fk-map-021-gpt`, map ID `farakhkart-world-round1-grok-v2`, geometry version 2  
**Status:** source audit only; no live migration or production integration

## 1. Current gameplay location IDs

The current `ISLANDS_BY_MODE` configuration contains these stable gameplay IDs:

| ID | Portrait center (x%, y%) | Portrait dock (x%, y%) | Landscape center (x%, y%) | Landscape dock (x%, y%) | Notes |
|---|---:|---:|---:|---:|---|
| `golden_port` | (20.5, 30.5) | (19.0, 32.5) | (37, 36) | (35, 46) | Valinor home |
| `crystal_mine` | (28.4, 48.6) | (21.8, 41.6) | (39, 63) | (33, 66) | — |
| `emerald_city` | (72.5, 31.9) | (57.5, 34.2) | (63, 35) | (66, 45) | Portrait Obsidian dock override: (81.2, 36.0); Mithril destination |
| `jade_tower` | (48.9, 64.2) | (40.5, 58.2) | absent | absent | Portrait-only entry |
| `volcano` | (72.0, 47.5) | (66.0, 43.0) | (64, 62) | (59, 58) | Obsidian home |
| `turquoise_temple` | (73.5, 72.4) | (71.5, 62.5) | absent | absent | Portrait-only entry |
| `east_isle` | absent | absent | (81, 42) | (79, 51) | Landscape-only entry |

The current game therefore has six entries in portrait mode, five in landscape mode, and seven distinct IDs across both configurations. The same stable ID can have different center and dock coordinates in each mode. Land-side island centers and water-side ship docks are separate concepts; do not substitute one for the other.

## 2. Canonical FK-MAP-021 geometry inventory

The frozen geometry source contains exactly:
- Continents: `continent_nw`, `continent_ne`, `continent_sw`, `continent_se`.
- Island features: `island_arch_w1`, `island_arch_w2`, `island_arch_w3`, `island_arch_w4`, `island_arch_e1`, `island_arch_e2`, `island_arch_e3`, `island_arch_e4`.

Its returned data shape contains `continents[]` and `islands[]`, but no gameplay `locations[]`, stable legacy destination IDs, port anchors, or water-side dock positions. None of the seven current gameplay IDs is directly present as an island feature ID. This is not a reason to rename/reassign IDs or change frozen geometry. The integration layer must add reviewed location records with the existing IDs and explicit parent-feature and dock mappings.

## 3. Current world snapshot contract

The current game writes `farakhkart_world_v2` from `persistWorldSnapshot()` with:
- `voyages[]`: stable destination `islandId`, destination center `islandXPct/islandYPct`, route polyline `routePct`, progress/trade progress, phase, health, and travel timing.
- `infantry[]`: `targetIslandId`, route `routePct`, progress, health and combat fields.
- Global resources, faction, level, and `lastSeenAt`.

The snapshot does **not** store `saveSchemaVersion`, `mapId`, `geometryVersion`, `coordinateVersion`, or the `currentMode` (portrait/landscape) used when those percentages were generated. The restore routine reconstructs voyages from `routePct` and destination percentages. It does not currently reconstruct the saved `infantry[]` collection; that is a separate restore-path gap, not something this coordinate adapter silently changes.

## 4. Migration blockers and safety rules

1. **Mode ambiguity:** because the snapshot omits the source display mode, a legacy route cannot be safely interpreted from the current viewport. The player may have rotated the device after the snapshot was written. Migration must require verified source-mode provenance or reject/skip that snapshot; never guess.
2. **Topology change:** do not stretch old portrait/landscape percentages directly into the canonical 2:1 geometry. Legacy-to-canonical mapping must be reviewed per stable destination and route point.
3. **ID preservation:** keep `golden_port`, `crystal_mine`, `emerald_city`, `jade_tower`, `volcano`, `turquoise_temple`, and `east_isle` as gameplay IDs. Add location records/aliases only through an explicit mapping table.
4. **Port/dock separation:** preserve land-side destination anchors and faction-specific water-side docks separately. In particular, retain the portrait Obsidian dock override for `emerald_city` unless a reviewed canonical mapping supersedes it.
5. **Atomicity:** keep the original v2 snapshot intact. Write v3 only after every required mapping and structural validation succeeds. Unknown or unmappable entities must not be silently placed elsewhere.
6. **Future saves:** new snapshots should explicitly record `saveSchemaVersion`, `mapId`, `geometryVersion`, `coordinateVersion`, and canonical WU coordinates. Persist enough source metadata for any still-supported legacy migration.

## 5. Adapter implementation in PR #7

`scripts/world-coordinates.mjs` provides pure normalized↔WU and percentage↔WU conversions for a 4096×2048 plane, plus a v2→v3 migration helper. The migration requires:
- a verified `sourceMode` (`portrait` or `landscape`);
- a reviewed `mapLegacyPoint` callback for each legacy route vertex;
- a reviewed `mapDestination` callback keyed by the existing stable destination ID;
- explicit canonical `mapId` and `geometryVersion`.

It preserves unknown fields, stable IDs, progress and unrelated percentage-valued fields; it rejects invalid mappings and does not mutate the source. It is not connected to `localStorage`, `persistWorldSnapshot()`, or `restoreWorldSnapshot()`.

## 6. Next implementation sequence

1. Add a canonical `locations[]`/mapping table for all seven legacy gameplay IDs, linked to reviewed FK-MAP-021 island/continent features.
2. Define separate land anchor and faction-specific dock positions for each applicable location.
3. Determine whether any legacy snapshots can be associated with their original mode from trustworthy external provenance. If not, leave those snapshots untouched and use a safe new-game fallback rather than guessing.
4. Extend tests with real, representative v2 fixtures for both modes, all stable IDs, docks, voyages and unmappable entities.
5. Only after the raster, overlay coordinate plane, route corridors and location/dock mappings are validated, wire v3 persistence/restore and WU-based gameplay movement.

**Guardrails:** FK-MAP-021 remains frozen. No aesthetic coastline/island edits, no renderer migration, no live-save conversion, no direct `main` edits, and no merge or production integration without explicit user approval.
