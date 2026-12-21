# Act I – Mars / Albedo

## Overview

The player seeks answers about their transfer into a mechanical combat body and relies on the Operator for survival. Returning to a biological body is not a goal. Voss earns the player's trust while concealing his intentions. Aetherion initially does not know the player exists.

Target main-route playtime: 75–110 minutes (provisional).

## World layout

Albedo uses the playtested C3 basin on a **900 × 550 m** terrain, with the mining settlement at its center. Rock masses frame the north and sides; the foreground remains open for camera visibility. The 250 × 250 m LibreTerrain technology showcase is not a reference for the campaign map.

| No. | Position | Location |
| --- | --- | --- |
| 1 | Northwest | Manufacturing Facility |
| 2 | North | Communications Outpost |
| 3 | Center | Mining Settlement |
| 4 | Southwest | Mining Dungeon I (Mining Complex) |
| 5 | Northeast | Mining Dungeon II (optional) |
| 6 | Southeast | Transfer Station |

Main quest route: 1 → 2 → 3 → 4 → 2 → 6. Mine II is optional.

### Approved terrain and path layout

- Northern plateau **10 m above the southern plain**, covering roughly 55% of the map. Locations 1, 2 and 5 are on the plateau; 3, 4 and 6 are on the lower plain, shifted approximately 30–40 m south relative to the initial concept. The plateau edge follows this shift.
- Upper route: 1–2–5. No direct 2–3 path.
- Western ramp from 1 meets the path from 4 at a western junction before reaching the village.
- Eastern ramp from 5 meets the path from 6 at an eastern junction before reaching the village.
- The main lower road connects both junctions directly through the village, with west and east village entrances. No southern bypass or direct 4–6 path.
- Village buildings primarily face south and may be integrated into the northern plateau edge; keep the foreground and central plaza open for camera visibility.
- Mine II is optional and may receive an optional quest; passing its entrance must not require entering it.
- Ramps are natural terrain embankments approximately 10–12 m wide and 35–45 m long with gentle slopes (see the basin section below), subject to gameplay validation.

### Basin footprint and boundaries (variant C3)

Supersedes the rectangular basin and the pentagonal footprint for the redesigned overworld (v0.3).

- Broad, polygonal, approximately semicircular basin, approximately 900 m wide × 550 m deep relative to the gameplay camera (width prioritized over depth). The curved rear points to the top of the gameplay screen (map north) with the unchanged isometric gameplay camera.
- Outer contour of 8–12 straight boundary segments with slight asymmetry (greybox: 10 segments, about 912 × 546 m).
- Traversal distances between connected locations are approximately three times those of the first 300 × 200 m greybox. Entrances, roads, the village footprint, player movement and other gameplay elements are not scaled.
- High rear cliffs of approximately 30–40 m (greybox: 35 m) along the curved rear. Side walls fall progressively from the rear-cliff height at the plateau edge to approximately 2 m at the foreground.
- No outer terrain edge may be visible behind the rear cliffs during normal gameplay. A collision-free backdrop (outer ground and rock rims behind every non-foreground wall) continues the terrain beyond the playable area; it is excluded from navigation and the Sector Map extent.
- Low, impassable and predominantly straight foreground boundary (approximately 1.2 m) that keeps the camera view open.
- The +10 m plateau fills the rear of the basin up to a predominantly straight southern cliff edge.
- Reserve two future ramp corridors, approximately 10–12 m wide and 35–45 m long, descending from the plateau edge towards the western and eastern junctions. The increased rise requires a new traversal check (about 14° for a 40 m horizontal run). They are natural terrain embankments without kerbs: walkable talus flanks (about 22°) blend them into the plain, so their edges never trap the player. Everywhere else the plateau edge is a non-walkable 10 m cliff.
- The Manufacturing Facility and Mine II entrances sit in the rear walls. Mine II sits on the eastern rear wall, further down and to the right, well away from the Communications Outpost. The Communications Outpost stands free near the rear wall.
- Mine I is integrated into the left side wall and the Transfer Station into the right side wall, close to the right edge of the basin.
- A village footprint of approximately 100 × 50 m is reserved along the plateau edge, between the ramps. The main lower road runs through it from the west to the east junction.
- Static terrain is authored as an editable scene. The greybox uses flat-colored primitives: plain, plateau, ramps, walls, roads, village footprint and entrance accents each in a contrasting color.

### LibreTerrain base topography

Edit [albedo_c3.jlterrain](../../environments/mars/albedo/terrain/albedo_c3.jlterrain) in LibreTerrain. This pass contains relief only. The village, routes, ramp openings and dungeon sites below are reservations, not geometry. The two levels are intentionally disconnected.

- Use the original C3 depth, not the shortened foreground experiment. Map north is up. To convert the village plan coordinates below to centered LibreTerrain metres, keep X and add 51 m to map Z for Y. The 100 × 50 m village reserve spans X = −50…50, Y = 63…113. Keep both flanks clear.
- Frames 01–06 control the shelf, rear wall, west and east walls, side taper and southern lip. Edit the named polygon vertices, height and falloff in metres. The rear rises 35 m **above** the shelf; the sides taper toward 2 m and the foreground lip is 1.2 m. Frame 07 joins the walls by maximum before adding the shelf.
- Frames 08–12 apply the approved warp, hydraulic erosion, smoothing of the erosion delta and deposition, and material masks. Select Clamp (`n_0008`) to preview the final surface. Build Standard at 1024 × 1024 (0.880 × 0.538 m spacing) into a separate folder for one EXR32 heightfield, slope, deposition, convexity, noise and the manifest. Do not target the showcase rebuild paths.

### Village terrain integration (WP1 refinement, future pass)

- Keep the 100 × 50 m village footprint along the plateau edge, with the foreground, central road and both approaches unobstructed. Reserve three collision-free building sites along its rear edge; do not add buildings during the greybox pass. Keep each site north of the main road, with at least 6.5 m of clearance from its southern edge to the road edge.
- Bring the existing western and eastern ramps in to flank the village, forming a broad U with the plateau edge. Their gently curved centerlines run from approximately (−88, 12) to (−66, 52) and (88, 12) to (66, 52) in map coordinates. Each has an approximately 40 m projected run, an 11 m walkable surface and natural terrain flanks; retain openings in the plateau cliff at the ramp heads.
- Place the west and east road junctions at approximately (−58, 51) and (58, 51), beside their corresponding village entrances. The ramp feet meet these junctions, while the main road continues directly through the village between both entrances. Preserve the approved road topology and avoid artificial ramp kerbs.
- Keep both ramps traversable and navigable across the plain and plateau; the openings and terrain transitions must remain connected to the baked navigation mesh. Do not reduce the basin dimensions or alter the approved terrain heights.

### Navigation and greybox spawn

- A navigation mesh covers both terrain levels and both ramps. Click-to-move routes automatically around cliffs and uses the ramps.
- The navigation mesh is baked offline with the scene and can be rebaked in the editor after manual terrain edits.
- Launching the greybox directly (F6) spawns the player on the plateau, immediately outside the Manufacturing Facility entrance.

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

The three story facilities are handcrafted underground interiors accessed through existing reusable entrances in rock formations. The communications outpost has a small aboveground annex with satellite dish and antenna assets (#148, #149 in the game repository). Both mines use natural cave entrances and procedural interiors. Reuse the existing building and nature kits.

Story prerequisites gate access to relevant interiors. Exact path geometry, entrance coordinates and encounter placement remain open.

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
