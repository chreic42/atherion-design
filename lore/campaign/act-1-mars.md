# Act I – Mars / Albedo

## Overview

The player seeks answers about their transfer into a mechanical combat body and relies on the Operator for survival. Returning to a biological body is not a goal. Voss earns the player's trust while concealing his intentions. Aetherion initially does not know the player exists.

Target main-route playtime: 75–110 minutes (provisional).

## World layout

Albedo uses the approved C3 LibreTerrain layout at **450 × 325 m** (1:20 scale), with the mining settlement near its center. Rock masses frame the north and sides; the foreground remains open for camera visibility. The 250 × 250 m LibreTerrain technology showcase is not a reference for the campaign map. Do not enlarge the terrain or scale characters, buildings, camera settings or other gameplay assets.

| No. | Position | Location |
| --- | --- | --- |
| 1 | Northwest | Manufacturing Facility |
| 2 | North | Communications Outpost |
| 3 | Center | Mining Settlement |
| 4 | Southwest | Mining Dungeon I (Mining Complex) |
| 5 | Northeast | Mining Dungeon II (optional) |
| 6 | Southeast | Transfer Station |

Main quest route: 1 → 2 → 3 → 4 → 2 → 6. Mine II is optional.
The 2–3 leg returns through location 1 and the western ramp; there is no direct outpost-to-village route. Based on the reduced map and existing 6 m/s player movement, the terrain-only main-route walk is provisionally about 4–6 minutes, excluding combat, interactions and dungeon interiors. Replace this estimate with measured route lengths after paths and entrance positions are approved.

### Layout v0.3 (accepted)

**PO acceptance (2026-12-22):** the implemented terrain, layout, road network, building placements and integrated gates are the baseline for further gameplay development. [The v0.3 layout package](../../environments/mars/albedo/layout/README.md) records the approved starting layout and the approved implementation adjustments. The Godot scene parts are now the editable production layout; do not reimport the planning JSON after manual edits. This iteration approves neither new story roles nor dungeon destinations.

### Terrain and route design basis

- The main plateau is about **5 m above the lower plain**. The NW and NE secondary plateaus are about 10 m above the lower plain; the SW plateau is about 5 m above it and shares the western ramp. The northern outer highland rises to about 15 m above the lower plain, with variable side cliffs.
- Upper route: 1–2–5. No direct 2–3 path.
- Western ramp from 1 meets the path from 4 at a western junction before reaching the village.
- Eastern ramp from 5 meets the path from 6 at an eastern junction before reaching the village.
- The main lower road connects both junctions through the village, with west and east village entrances. Layout v0.3 also includes a secondary southern exploration loop, an upper cross-route and an optional crater crossing alongside the northern bypass.
- Village buildings primarily face south and may be integrated into the northern plateau edge; keep the foreground and central plaza open for camera visibility.
- Mine II is optional and may receive an optional quest; passing its entrance must not require entering it.
- Preserve the source's broad natural ramp landforms and their connectivity. The current extracted extents are approximately 31 × 52 m (NW), 36 × 65 m (NE), 51 × 127 m (combined western ramp and SW plateau) and 35 × 46 m (SE). These are terrain regions, not narrow paths; final traversable routes remain subject to gameplay validation.

### Basin footprint and boundaries (variant C3)

Supersedes the earlier 900 × 550 m basin and pentagonal greybox footprint.

- The authoritative LibreTerrain crop is a rectangular **450 m wide × 325 m deep** footprint. Map north is toward the top of the gameplay screen with the unchanged 42° isometric camera.
- The dimensions are 1.5× the initial 300 × 200 m greybox in width and 1.625× in depth. Entrances, roads, village buildings, player movement and other gameplay assets are not scaled.
- The northern outer highland is about 15 m above the lower plain and about 10 m above the main plateau. Side cliffs vary with the source terrain; the southern drop is about 5.6 m below the lower plain. Do not retain the former 30–40 m rear-cliff target.
- No outer terrain edge may be visible behind the rear cliffs during normal gameplay. A collision-free backdrop (outer ground and rock rims behind every non-foreground wall) continues the terrain beyond the playable area; it is excluded from navigation and the Sector Map extent.
- Low, impassable and predominantly straight foreground boundary (approximately 1.2 m) that keeps the camera view open.
- The main plateau fills the northern part of the basin at about +5 m; the NW and NE secondary plateaus reach about +10 m. Preserve the western composite ramp, eastern ramp and both secondary ramps at their source positions.
- The northern depression is about 2.5 m below the main plateau, with no elevated rim. Keep its floor accessible along the NW (about 11 o'clock) and SE (about 4 o'clock) approaches.
- The Manufacturing Facility and Mine II entrances sit in the rear walls. Mine II sits on the eastern rear wall, well away from the Communications Outpost. The outpost sits north of the upper road with its rear fitted into the cliff and its door facing south.
- Mine I is integrated into the left side wall and the Transfer Station into the right side wall, close to the right edge of the basin.
- A village footprint of approximately 100 × 50 m is reserved near the plateau edge. The current topographic cutout has an approximately 41 × 13 m enclosed core, opening south; the surrounding lower terrain provides the broader reserve. Confirm building clearances against the unscaled approved assets before placement. The main lower road runs through the village from the west to the east junction.
- Static terrain is authored as an editable scene. The greybox uses flat-colored primitives: plain, plateau, ramps, walls, roads, village footprint and entrance accents each in a contrasting color.

### LibreTerrain base topography

The authoritative relief source is [`terrain/albedo.jlterrain`](../../terrain/albedo.jlterrain) in the design repository. Treat it as read-only during game integration. The 1:20 crop is source Y = −4500…+2000 m; local map Z in game metres is `(source Y + 1250) × 0.05`. The village, routes and dungeon sites below are reservations, not new terrain geometry.

- The current crop has 1024 × 1024 source resolution and about 0.44 m game-space sample spacing. The C3 rebuild exports to `world/terrain/albedo_c3_landscape_1024/`, then runs layout extraction and procedural geometry generation. Do not edit the source graph, add export-only nodes to it, or target the Showcase rebuild paths.

### Village terrain integration

- Keep the 100 × 50 m village reservation along the plateau edge, with the foreground, central road and both approaches unobstructed. Layout v0.3 places four approved buildings along the northern cliff, preserving their original dimensions and an open plaza.
- Fit the western and eastern routes to the existing terrain ramps; do not move or reshape the approved landforms to meet the superseded 900 × 550 m coordinates above. The route corridors, junctions and village entrances are to be placed after terrain acceptance.
- Keep both ramps traversable and navigable across the plain and plateau; the openings and terrain transitions must remain connected to the baked navigation mesh. Do not reduce the basin dimensions or alter the approved terrain heights.

### Navigation and prototype spawn

- The simplified terrain navigation mesh covers both terrain levels and both ramps. Combat and enemies can use it; manual ground clicks in C3 steer directly and respect terrain collision and authored movement boundaries.
- The C3 rebuild bakes the terrain NavMesh offline. Authored buildings and boundaries are preserved separately and are not carved into that bake.
- Launching the C3 scene directly (F6) spawns the player on the lower plain near the southern ramp approaches. Facility-adjacent spawn placement is deferred until entrance locations are approved.

Greybox reference: `res://scenes/albedo_overworld_greybox.tscn` in the game repository (F6-playable).

### Sector Map

Applies to all levels, not only Albedo.

- The Sector Map automatically fits the entire current level into its viewport. The extent is derived from the complete level bounds (static level geometry), not from a fixed world-space radius or the player position.
- The aspect ratio is preserved; the level is centered with minimal padding.
- Player, party and objective markers remain at their correct positions. Fog-of-war and hidden interior rooms behave unchanged.
- The Sector Map and the Minimap are aligned with the gameplay camera in every level: the top of the map matches the top of the gameplay screen. The orientation is derived from the gameplay camera, not configured per level.
- No zoom or panning controls.

```mermaid
flowchart TD
    A["1 Manufacturing Facility"] --- B["2 Communications Outpost"]
    B --- E["5 Mining Dungeon II (optional)"]
    A --- W((West junction))
    E --- R((East junction))
    W --- C["3 Mining Settlement"]
    C --- R
    W --- D["4 Mining Dungeon I"]
    R --- F["6 Transfer Station"]
```

### Work packages

**WP1 – Albedo Overworld Greybox:** Create a separate playable level, retaining the existing Albedo level unchanged. Establish terrain, plateau, ramps, rock formations, all five facility/mine entrance or exit placeholders, approved paths and a reserved village footprint including both approaches and the northern rock edge. Reuse existing assets. Validate traversal, collision, navigation and visibility with the actual gameplay camera. No village buildings, NPCs, quests or enemies required for this pass.

**WP2 – Albedo Village:** Add buildings, central plaza and energy tower, Fabricator, technical infrastructure, NPCs and interaction areas. Integrate buildings with the plateau edge where suitable. Minor terrain adjustments are allowed. Validate both entrances, through-road, camera visibility and access to services.

Story facility interiors and procedural cave kit/generator remain separate work packages.

The three story facilities are handcrafted underground interiors accessed through existing reusable gates integrated into the cliffs. The communications outpost has a small aboveground annex with satellite dish and antenna assets (#148, #149 in the game repository). Both mines reuse the industrial gate (approved for layout v0.3) and have procedural interiors. Reuse the existing building and nature kits.

Story prerequisites gate access to relevant interiors. Overworld encounters were placed in v0.3 WP4 (see below).

### C3 v0.3 implementation (accepted)

The separate F6 scene implements layout v0.3: twelve unscaled gates set into the cliffs (Manufacturing, Transfer, both mines and eight unassigned future entrances), four village buildings and the Communications Outpost fitted into the northern cliffs, and 20 editable spline roads. At acceptance all gates were closed and inactive; no entrance triggers travel until its Act I destination and return gate are ready.

At acceptance two robot squads exercised combat on the western plateau and the eastern lower approach; v0.3 WP4 replaced them with the authored encounters below. The Fabricator's open canopy/work area and Hannes model, standalone energy tower, dish and antenna, and compatible story and procedural mining interiors remain outstanding. No substitute assets were added. The named NPCs were added in v0.3 WP3 with the approved generic NPC model.

### v0.3 campaign link: Transfer Facility ↔ G01

C3 is the campaign's Albedo overworld. The playable Transfer Facility exit (shown in game as the exit to Albedo) leads through the approved G01 Manufacturing Facility gate. The player arrives on the G01 apron facing the overworld. G01 is the only active gate: after the first arrival it leads back into the Transfer Facility exit foyer without repeating the awakening, intro or boss progression. All other gates stay closed and inactive.

- Arriving in Albedo starts 1.B.1 Lost Contact (see below). The retired v0.2 objectives "Reach Albedo Village" and "Talk to the Fabricator" were replaced in v0.3 WP3; existing saves migrate to 1.B.1.
- The earlier Albedo Settlement level is no longer on the campaign route. It stays loadable only for existing saves and direct playtesting; characters saved there continue in C3 at the village.
- The playable Mining Dungeon and dungeon generator are deferred to v0.3.1.

### v0.3 story progression (WP3)

**PO acceptance (2026-12-23):** accepted for the v0.3.0 release. The quest dialogues are accepted for this release but are provisional and need narrative refinement in a future version.

Assigned quest identifiers (see [quest system](quest-system.md)):

| Quest | Name | Objectives |
| --- | --- | --- |
| `1.B.1` | Lost Contact | `1.B.1.1` Reach the Communications Outpost. `1.B.1.2` Inspect the access terminal. |
| `1.C.1` | The Missing Technician | `1.C.1.1` Reach the Mining Settlement. `1.C.1.2` Speak to Johann. |
| `1.D.1` | Into the Mine | `1.D.1.1` Reach the Mining Complex I entrance. |

- After the Factory Walker is defeated, the Operator uploads the outpost coordinates and warns that contact may be lost outside. Operator transmissions do not continue in Albedo.
- The outpost's external terminal (reusing the existing wall terminal prop) reports system status OPERATIONAL, access DENIED, responsible technician Andrea, assigned location Mining Settlement, and downloads the settlement coordinates. The outpost stays locked.
- Johann (central plaza), Hannes (near the workshop) and Willi (near the residential buildings) stand outdoors in the protected settlement. All three reuse the approved generic NPC model with their own names and dialogue. Hannes and Willi are optional; each NPC has a short repeat line. Andrea is not in the village.
- Johann's conversation completes 1.C.1, rewards every connected character once (400 credits, 350 XP) and marks the Mining Complex I entrance (G09) on the map.
- Reaching the approach in front of the closed G09 gate concludes the v0.3 story with a one-time "To be continued" message and a Continue Exploring action. The gate stays closed; exploring, combat and saving continue. The completed milestone is saved for v0.3.1.
- Early exploration is allowed: inspecting the terminal or speaking to Johann also completes the corresponding approach objective, but later locations never skip earlier quests.
- In co-op the host owns all milestones; each player's conversations open only on their own machine.

### v0.3 overworld encounters (WP4)

**PO acceptance (2026-12-23):** accepted for the v0.3.0 release.

Albedo C3 holds 42 authored encounters with 245 robots, made only of the existing Service, Scarab, Assault and Turret units. There are no new enemy types, bosses or minibosses. Levels are threat ratings from the region plan; the game has no enemy-level system yet.

| Region | IDs | Encounters | Enemies | Level | Notes |
| --- | --- | ---: | ---: | --- | --- |
| Manufacturing Facility exterior | MF-01–04 | 4 | 20 | 3 | Stationary groups beside the G01 road; nothing engages at the arrival. |
| Northern main road and Communications Outpost | NR-01–06 | 6 | 35 | 3–4 | NR-06 patrols. |
| Northwest plateau | NW-01–04 | 4 | 25 | 4 | NW-04 patrols. |
| Crater and surrounding area | CR-01–04 | 4 | 25 | 4 | CR-04 patrols. |
| Western ramp | WR-01–04 | 4 | 20 | 3–4 | WR-02 and WR-04 patrol. |
| Southwest and Mining Complex I | SW-01–05 | 5 | 30 | 4–5 | SW-03 and SW-05 patrol. |
| Northeast plateau | NE-01–05 | 5 | 30 | 5 | NE-04 patrols. |
| Eastern ramp and Transfer Station | ER-01–05 | 5 | 30 | 5–6 | ER-02, ER-04 and ER-05 patrol; ER-04 is the group nearest the village. |
| Southern plain | SP-01–05 | 5 | 30 | 4–6 | SP-01, SP-03 and SP-05 patrol. |

- Groups have 5–7 robots and mix melee, ranged and heavy units; higher levels field more Assault and Turret robots. 28 groups are stationary and 14 patrol out and back along one route. Encounters sit on, beside and away from the roads, with quiet stretches between them.
- The Mining Settlement is enemy-free: no spawn or patrol enters it, pursuers give up at its edge and an enemy-only perimeter keeps robots out.
- Encounters appear when a player comes within about 80 m, before they are visible, and are removed again beyond about 125 m unless they are fighting. Defeated robots stay defeated and wounded survivors stay wounded while the player is away. Cleared groups return after the existing out-of-sight delay. Encounters are not saved: after Continue or a level change, the overworld starts again with full groups.
- In co-op the host controls all encounters, and every player keeps the encounters around them active.
- The [encounter overview](../../environments/mars/albedo/layout/Albedo_C3_Encounters_v03.png) shows the implemented positions, patrol routes and IDs.

## A – Manufacturing Facility

The player awakens in a mechanical combat body in the reconfiguration bay. The Operator communicates through local infrastructure, explains the transfer and claims this was the only available body. In reality Voss deliberately selected it. Security systems attack the player; Voss describes this as a malfunction and guides the escape.

Defeat the flying security drone (boss 1). Before departure, Voss supplies the communications outpost coordinates. Contact is lost outside the facility.

## B – Communications Outpost (first visit)

Reach the outpost. Its external terminal reports that the station is operational but requires an access card. It identifies the responsible technician, Andrea, and provides the settlement coordinates. The player cannot enter yet.

## C – Mining Settlement

The former mining colony is largely self-reliant. Most residents are mechanical humans. The settlement is neither an organized resistance base nor explicitly loyal to OmniX.

- [Johann](../../characters/act-01/johann.md): settlement leader. Explains that Andrea disappeared while investigating power disruptions at the mine.
- [Hannes](../../characters/act-01/hannes.md): fabricator; trade, repair and salvage.
- [Willi](../../characters/act-01/willi.md): elderly biological human who deliberately refuses mechanization; optional conversation.
- [Andrea (Andi)](../../characters/act-01/andrea.md): communications and power technician.
- Other residents are unnamed ambient characters without dialogue.

Johann and the player share an interest in finding Andrea: the settlement needs its power supply restored, and the player needs her access card. Hannes and Willi are independent of mandatory quest progression.

## D – Mining Complex

The active mine supplies power to the settlement. Automated security units have become hostile. Find Andrea alive and unharmed in a protected maintenance area. She has identified an automatic safety shutdown and cannot complete her work while the security units block access.

Andrea prepares the restart while the player secures the central power facility and defeats the heavy industrial security robot (boss 2). Andrea restores power. No escort mission is required.

The security systems are technically functional but have received new instructions of unknown origin. This is the first subtle contradiction of Voss's malfunction explanation. The actual source remains undisclosed.

Andrea gives the player her communications access card and returns independently to the settlement, where she remains available for interaction.

## E – Communications Outpost (second visit)

Use Andrea's access card, enter the compact station and defeat its stationary defense system (boss 3). Restore contact with Voss.

Voss attributes the incidents to a potentially compromised AI and introduces the name Aetherion. He claims it is no longer under his control and poses a danger. He directs the player to Europa, supplies the Transfer Station coordinates and access credentials, and explains that a receiving body is prepared there.

The activated outpost enables ongoing Operator communication outside the station.

## F – Transfer Station

Enter with Voss's credentials. Fight through automated security and defeat the advanced humanoid combat droid guarding the transfer chamber (boss 4, act boss). It should feel like a peer of the player's combat body.

Allow the player to return to the settlement before committing to the transfer; a direct shortcut is proposed. Warn explicitly that physical inventory will not transfer. The player may sell or salvage items beforehand.

Transfer the player's consciousness to a prepared mechanical combat body on Europa. The old body is deactivated. Fade to black and transition to Act II.

## Progression and transfer

- XP, levels, level-gated abilities and digital credits persist.
- Physical inventory does not transfer; Europa provides a new body and basic supplies.
- Albedo supports loot, inventory, healing charges, trading, salvage and repairs.
- Chip installation and firmware upgrades are unavailable on Albedo: Hannes lacks the specialization for advanced combat bodies. Introduce these systems through a specialist on Europa.
- Exact hardware progression and transfer rules for later acts remain to be defined.

## Boss structure

| Boss | Location | Design direction |
| --- | --- | --- |
| 1 | Manufacturing Facility | Flying security drone; introductory mechanics |
| 2 | Mining Complex | Heavy industrial security robot; armor and ground attacks |
| 3 | Communications Outpost | Stationary defense system; ranged attacks and area control |
| 4 | Transfer Station | Advanced humanoid combat droid; mobile, player-like combat |

Three intermediate bosses and one larger act boss. Detailed names, mechanics and encounter layouts remain open.

## Open details

Exact dialogue, memory loss details, security instruction origin, optional quests, rewards, dungeon layouts, station history, transfer UI and later-act inventory handling. Earlier mandatory medicinal fungi, missing miner and Albedo upgrade tutorial concepts are superseded by this outline.
