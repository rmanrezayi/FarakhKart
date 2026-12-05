# New World Game Design — Direction 0.2

> Status: proposed direction for prototyping, not final lore or balance. The previous game is a reference for interaction patterns and proven systems only. Its story, names, factions, characters, art, card identities, and strategy are NOT carried forward.

## 1. Product principle

Build a new strategy game on FK-MAP-021. Reuse the useful interaction grammar from the previous game—map-first play, draggable cards, deck editing, contextual targeting, route previews, layered HUD, player settings, and responsive touch controls—while inventing a distinct world, narrative, factions, card set, economy, visual language, and victory model.

Do not reuse legacy character names, faction names, card names, portraits, illustrations, lore, or old faction color coding. Do not copy card art or character art. Do not treat legacy balance values as design requirements.

## 2. Working concept: MERIDIAN — The Shattered Currents

Working title only; naming and lore need creative review.

A planet-wide shift in ocean currents has opened previously unreachable sea lanes and exposed new strategic passages between four continents and eight islands. Independent expedition coalitions race to chart the world, establish safe harbors, secure rare materials, and connect a network of navigation beacons. The player is a fleet-and-settlement commander, not a pre-existing hero from the old game.

The conflict is not a simple good-versus-evil war. Rival coalitions have competing economic, exploration, and military doctrines. The map is a living strategic network: ports create reach, supply routes sustain armies, islands provide forward staging, and control of chokepoints changes what the player can safely do.

### Strategic fantasy
"I can read the world, plan a route, commit scarce orders, and turn a small expedition into a network that controls the sea."

### Three provisional doctrine archetypes
Names and art are not locked:
- **Surveyors:** superior reconnaissance, route information, and discovery rewards; weaker direct assault.
- **Foundry League:** stronger infrastructure, production, and defensive positions; slower expansion.
- **Free Captains:** faster naval mobility, raids, and opportunistic captures; fragile supply and weaker static defenses.

These are design archetypes for testing asymmetry, not final faction names or lore.

## 3. Core match loop

1. **Survey:** spend an order or deploy a scout to reveal unknown coastlines, resources, neutral sites, and enemy traces.
2. **Plan:** inspect route risk, travel time, supply reach, and likely enemy response. The game previews consequences before commitment.
3. **Commit:** drag an order card from the hand onto a legal map target—fleet, region, port, route, settlement, or enemy formation.
4. **Resolve:** fleets sail, units move, construction progresses, and opponents respond. The world remains readable while actions resolve.
5. **Secure:** land at a valid beachhead, contest a site, then occupy it. Arrival alone never grants instant ownership.
6. **Connect:** establish supply and trade links between friendly ports. Isolated outposts become vulnerable and less productive.
7. **Adapt:** draw/recycle cards, refit the deck, unlock new operations, and react to the opponent's strategy.

A match should produce meaningful choices even when the player has only a few cards. Every card should have a clear target, cost, timing, counterplay, and visible consequence.

## 4. Card system — new content, familiar interaction

Cards are **orders and operations**, not reskinned legacy units or spells. The old game's successful hand/deck interaction can be retained, but all card names, art, mechanics, costs, and synergies must be original.

Proposed card families:
- **Command:** move, escort, regroup, blockade, land, withdraw.
- **Recon:** survey a region, shadow a fleet, reveal a route hazard, plant a false signal.
- **Logistics:** establish a supply line, resupply, trade, repair, construct a harbor.
- **Tactics:** ambush, feint, screen, sabotage, counter-raid.
- **Development:** upgrade a port, improve production, research a doctrine.

Prototype hand: five visible cards as a starting usability hypothesis, with a deck builder for active and reserve cards. The exact hand size, draw cadence, costs, and deck size must be playtested; do not assume the old values are balanced for this game.

Card interaction requirements:
- Drag from hand to map; valid targets highlight and invalid targets explain why.
- Show cost, range, travel/resolve time, and risk before the player commits.
- Support tap-to-select then tap-target for touch accessibility.
- Allow cancel/undo before resolution where safe.
- Clearly distinguish a card being unavailable due to cost, cooldown, missing tech, or illegal target.
- Card detail view on tap/long-press; deck editor to swap active and reserve cards.
- The hand must not obscure the most important map action area on mobile.

## 5. Strategic systems

### Economy
Start with three readable resources, subject to balance tests:
- **Supplies:** sustain fleets, expeditions, and occupation forces.
- **Materials:** construct and upgrade ports, defenses, and infrastructure.
- **Credits:** recruit, trade, and pay for major operations.

A separate regenerating **Command** meter can limit how many orders are issued in a short window. Do not add a fourth/fifth economic resource until playtests prove a real strategic need.

### Territory and logistics
- Four continents and eight islands form the macro geography.
- Every strategic site has a stable ID, land/sea anchor, owner, production, vision, and valid approach routes.
- Ports extend naval reach; connected ports create supply corridors.
- Land forces must use validated land corridors; ships must use validated sea corridors.
- A capture requires landing/occupation and can be contested. A fleet merely passing a site does not capture it.
- A disconnected site has reduced production and is vulnerable to blockade.
- Neutral sites create early-game expansion decisions; high-value sites should have multiple viable approaches.

### Information
- Use layered fog: unexplored, explored-but-stale, and currently visible.
- Recon should provide actionable information, not just reveal pretty map art.
- Enemy traces can be approximate when out of vision; do not expose hidden unit state through shared UI or logs.
- Teammate vision sharing, if multiplayer is added, should be an explicit game rule and setting.

### Combat
- MVP combat should resolve through unit matchup, position, preparation, supply, and a small amount of uncertainty.
- Preview likely outcome bands and losses before commitment; avoid false precision.
- Keep counters legible: escort counters raiders, scouting counters ambush, blockade pressures ports, coastal defense counters landings.
- No instant win from a single card. Every powerful operation needs cost, warning, or counterplay.

## 6. Victory and match pacing

Prototype three alternative victory paths:
1. **Network control:** hold and connect a required number of strategic ports/beacons.
2. **Economic ascendancy:** reach a target trade/income score while maintaining supply routes.
3. **Expedition prestige:** discover and secure enough high-value sites.

Military domination remains possible, but should not be the only viable strategy. Victory paths must force opponents to respond rather than allow passive point farming.

Initial test target: a short 12–18 minute match against AI on the existing map, with a clear tutorialized first 3 minutes. This is a hypothesis, not a final session-length promise.

## 7. Interface: preserve interaction grammar, invent the visual identity

Carry forward useful UX patterns only:
- Map-first full-screen play with pan, pinch zoom, and clear reset/fit controls.
- Compact top HUD for resources, command capacity, match state, and alerts.
- Bottom card hand with drag/drop and tap-to-target fallback.
- Contextual selection panel for the chosen site, fleet, unit, or route.
- Route preview and risk comparison before dispatch.
- Deck builder with active hand and reserve collection.
- Settings and profile access without covering the map.
- Event log/notification center for important outcomes.
- Responsive layout and accessible touch target sizes.

Reinvent all visual identity:
- New title/logo, typography, palette, icons, card frames, map markers, unit silhouettes, effects, sound, and illustration direction.
- Do not use the legacy navy/gold/cyan faction palette as an automatic default.
- Visual direction candidate: premium nautical cartography mixed with clean tactical instrument design—distinctive coast/sea materials, clear strategic overlays, and original iconography. Validate this against alternative directions before commissioning a large asset set.

## 8. Settings to carry as capabilities, not old styling

The previous game exposes useful settings categories. Rebuild them with new naming and visual design:
- Background music toggle and volume.
- Sound effects toggle and volume.
- Haptic feedback toggle.
- Unit/route label visibility.
- Visual-effects quality level (high/reduced).
- Player display name and avatar/profile controls.
- Developer/test mode gated separately from normal player settings.

Add only when useful: colorblind-friendly overlays, reduced motion, text scale, camera sensitivity, and language selection. Settings must persist locally and be validated on desktop and mobile.

## 9. MVP scope — build the fun before the empire

Do not attempt the full feature catalogue in one pass. The first complete playable slice should include:
- One player vs one lightweight AI opponent.
- The approved map, with reviewed strategic anchors and corridors.
- One starting port per side, 4–6 neutral strategic sites, and 2–3 resource sites.
- Three resources plus Command meter.
- 10–12 original order cards across at least three families.
- 3 unit types: scout, fleet/transport, and land force.
- Explore → plan route → issue card → travel → land → contest/capture → supply/return.
- One clear victory path plus one alternative score path in the first prototype.
- Save/load, pause, speed control, tutorial prompts, and match settings.

Only after this loop is fun should we add more units, cards, doctrines, campaign progression, multiplayer, or elaborate effects.

## 10. Technical constraints and map integration

- Keep FK-MAP-021 geometry unchanged.
- Keep the existing HTML image + DOM/SVG overlay + CSS transform renderer; no Canvas/WebGL rewrite.
- Build a new map registry with stable gameplay IDs, separate land anchors and docks, and explicit route corridors.
- Validate all anchors against actual land/water geometry. Never infer a dock from a visual marker or use the legacy portrait/landscape percentages as canonical world coordinates.
- Keep the new MVP isolated from the legacy root game and legacy save data.
- Use deterministic simulation rules where practical so automated tests can replay matches.
- Test real interactions in browser; syntax-only tests do not prove gameplay.

## 11. Research references and design takeaways

- **Stormbound:** card deployment can create board-position pressure and meaningful hand/deck choices. Borrow the clarity of card-to-board targeting, not its art, factions, or lane rules. https://store.steampowered.com/app/790600/Stormbound/
- **Warcana:** deckbuilding can structure a real-time strategy/base-defense loop. Its official overview makes the relationship between deck, base, and staged action explicit. Borrow the idea that deck choices shape strategic identity; avoid copying its horde/base-defense structure. https://www.team17.com/games/warcana
- **Northgard:** expansion, economy, and multiple victory paths create distinct strategic commitments. The Game Developer design interview is useful for understanding how expansion pacing supports varied victory conditions. https://www.gamedeveloper.com/design/crafting-the-multiple-victory-states-of-the-rts-i-northgard-i-
- **Bad North:** island-scale tactical readability and consequential landing/position choices. Borrow clarity and readable island encounters, not its Vikings, art, or squad rules. https://ninjutsugaming.com/en/reviews/bad-north/
- **GDC — Race for the Galaxy:** multi-use cards, resource conversion, and luck mitigation are relevant to designing a card system with more than one viable use. https://www.youtube.com/watch?v=JcyyeAww2wc
- **Community design discussion:** hidden information and multi-use cards can create meaningful uncertainty, but card choices must not become the only source of fog of war. https://www.reddit.com/r/tabletopgamedesign/comments/1wx84sb/design_discussion_emulating_the_starcraft/
- **Community RTS discussion:** map control is strategically useful when scouting gives information and control denies resources or routes. https://www.reddit.com/r/RealTimeStrategy/comments/dq4ltn/what_is_a_rts_that_rewards_map_exploration_and/

## 12. Open design questions for external review

1. Is a real-time command-card strategy game the best fit, or would pause-and-plan / short simultaneous phases produce better mobile depth?
2. Are three victory paths understandable and mutually viable on this geography?
3. Is a five-card hand enough meaningful choice without excessive cognitive load?
4. Which three resources are truly necessary? Can logistics and command capacity create depth without resource bloat?
5. What is the smallest AI opponent that creates readable counterplay?
6. Which visual direction is distinctive and readable at phone scale?
7. What should the first 10 minutes teach, and what should remain hidden until later?

## 13. Non-goals for this milestone

- No legacy lore, characters, faction names, card names, art, portraits, or faction color coding.
- No full multiplayer/backend until the single-player core loop is fun and deterministic.
- No full 4X tech tree, dozens of resources, or large unit catalogue in the first MVP.
- No cosmetic map edits to FK-MAP-021.
- No merge to main or production integration without explicit user approval.
