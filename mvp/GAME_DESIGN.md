# FarakhKart — New World Gameplay Direction

## Design decision
The New World MVP must inherit the original FarakhKart rules, factions, characters, card-deck interaction, and battle HUD. The world geometry changes to FK-MAP-021; the game identity and core rules do not.

## Core scenario
The world is contested by two asymmetric factions:
- **Valinor (the light / defending faction):** protects the Gokern Tree, secures sea lanes, establishes ports, and extracts Mithril from the Emerald City mine.
- **Obsidian (the dark / attacking faction):** raids shipping, establishes ambushes, disrupts Mithril extraction, and pushes land forces toward Gokern.

The match revolves around three connected objectives:
1. **Hold the Gokern Tree / central command objective.** Its purity-versus-corruption state is a strategic campaign meter, not merely decoration.
2. **Control Mithril.** The Emerald City mine is the high-value economic objective; trade and extraction require a successful sea route and safe return to a friendly dock.
3. **Control the routes and islands.** Ports, landing sites, and the eight islands provide staging points, vision, resources, and attack angles. Capturing an island should require a real landing/occupation action, not instant ownership on arrival.

A match loop: choose a faction and its deck → scout the map → select or draw a sea/land route → dispatch ships or infantry → defend/raid/contest objectives → earn gold and Mithril → unlock higher-level cards and heroes → push toward the opponent's command objective. Victory is determined by control of the Gokern objective (or the agreed scenario timer/score condition), not by collecting every map marker.

## Legacy systems to preserve
- Factions: **Valinor** and **Obsidian**, with asymmetric decks and home-base identity.
- Five-card active hand/deck presentation, card information modal, costs, unlock levels, drag-and-drop targeting, and target validation.
- Sea-route choice (fast/risky, balanced, safe/long), drawn-route validation against water corridors, travel/return timing, cargo and rewards only on successful return.
- Land movement through valid land corridors and bridges; infantry-vs-infantry and infantry-vs-ship combat.
- Fog of war and **silent team vision**: spotting an enemy must not automatically reveal it to every teammate.
- Stealth ambush ships, island landing/capture, coastal artillery, HQ siege/support, defensive structures, and the DEV battle-scenario lab.
- Campaign progression, card unlocks, gold/Mithril economy, and Gokern purity/corruption meter.

## Canonical legacy cards and characters
**Valinor deck:** کشتی تجاری، استخراج متریل، سپر نوری، کشتی سراب، فانوس دیده‌بان، سیمرغ، گارد جاویدان، دژ نگهبان.

**Obsidian deck:** مروارید سیاه، بارج تاریک، گرداب ژرفا، کشتی کمین، طوفان تندر، هیولای ژرفا، جنگجوی تاریک، سپر سایه، برج نفرین.

**Named guardians/characters already present in the legacy game:** آرشام (guardian of the central land bridge), ناو سورن (northern sea guardian), and ناو اردوان (middle sea guardian). Preserve their identities and gameplay roles. Preserve legendary entities **سیمرغ** and **هیولای ژرفا** with their faction-specific unlock/activation rules.

## New map integration rules
- Use FK-MAP-021 exactly as approved: four continents and eight islands; do not reshape coastlines for aesthetic reasons.
- Rebuild gameplay locations as data attached to map coordinates: ports, docks, HQs, the Mithril objective, Gokern objective, bridges/land corridors, sea corridors, landing zones, and artillery sites.
- Keep stable gameplay IDs separate from display names and geometry IDs. Do not guess a legacy location's new coordinates. The mapping table must be reviewed against the SVG before activating combat or save migration.
- The current MVP's twelve clickable markers are scaffolding only. Arrival must not instantly grant ownership; capture should require a landing/occupation state and be contestable.

## UI direction
Retain the original visual language: dark navy/glass HUD, gold and mithril-cyan faction accents, compact resource/status header, full-screen pannable/zoomable map, layered unit/route/visibility overlays, bottom five-card tray with drag-and-drop, card detail modal, contextual action/toast feedback, and mobile-first touch behavior. Reuse the original interaction patterns rather than the current MVP's generic target-list-first layout. Adapt panel placement responsively without changing the rules.

## Delivery sequence
1. Restore the legacy HUD shell and faction selection/deck UI around FK-MAP-021 (without modifying the legacy production entry page).
2. Define and validate the new map location/corridor registry; explicitly map the Gokern and Mithril objectives before enabling combat.
3. Implement the first complete match loop: scouting, route selection, dispatch, landing, capture/contest, return, rewards, and save/load.
4. Reconnect the legacy cards, guardians, combat, fog-of-war, siege/support, and progression in tested slices.
5. Run desktop/mobile interaction tests and publish only the isolated preview branch. Keep `main` untouched and do not merge without the user's explicit approval.

## Current known gap
The standalone MVP currently uses a simplified four-resource/marker panel and instant capture-on-arrival logic. That is not faithful to the legacy rules. It is a prototype scaffold, not the final game design. The next implementation task is to replace that simplified loop with the legacy HUD/deck and objective-driven scenario above.
