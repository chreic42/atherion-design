# Act I – Mars / Albedo

## Overview

The player seeks answers about their transfer into a mechanical combat body and relies on the Operator for survival. Returning to a biological body is not a goal. Voss earns the player's trust while concealing his intentions. Aetherion initially does not know the player exists.

Target main-route playtime: 75–110 minutes (provisional).

## World layout

A 250 × 250 m explorable Martian rock basin with the mining settlement at its center. Rock masses frame the north and sides; the foreground remains open for camera visibility.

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

- Northern plateau approximately 3 m above the southern plain, covering roughly 55% of the map. Locations 1, 2 and 5 are on the plateau; 3, 4 and 6 are on the lower plain, shifted approximately 30–40 m south relative to the initial concept. The plateau edge follows this shift.
- Upper route: 1–2–5. No direct 2–3 path.
- Western ramp from 1 meets the path from 4 at a western junction before reaching the village.
- Eastern ramp from 5 meets the path from 6 at an eastern junction before reaching the village.
- The main lower road connects both junctions directly through the village, with west and east village entrances. No southern bypass or direct 4–6 path.
- Village buildings primarily face south and may be integrated into the northern plateau edge; keep the foreground and central plaza open for camera visibility.
- Mine II is optional and may receive an optional quest; passing its entrance must not require entering it.
- Ramp slope 10–15%, length approximately 20–30 m and width 6–8 m are initial design targets, subject to gameplay validation.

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
