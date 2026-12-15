# Balancing

Initial playtest baseline, not final balance. All numerical values are subject to validation.

## Character progression

| Act | Target level range |
| --- | --- |
| Mars | 1–10 |
| Europa | 10–17 |
| Earth | 17–25 |
| Space Station | 25–30 |

Campaign completion targets level 30; the initial character level cap is 30. See [Endgame](endgame.md).

| Level | Ability |
| --- | --- |
| 1 | Standard Attack, Resonance Strike, Dodge |
| 3 | Overhead Strike |
| 5 | Stomp |
| 12 | Plasma Overload |

Plasma Overload unlocks at level 12 in the current playtest baseline; validate pacing against the campaign.

## Chip progression

| Generation | Color | Firmware sockets |
| --- | --- | ---: |
| 1 | Green | 0 |
| 2 | Blue | 1 |
| 3 | Purple | 2 |
| 4 | Orange | 3 |

Generation does not modify base attributes. Revision I–V uses a provisional multiplicative factor of 1.25 per step, independent of generation. Rev I reference bonuses: Health +20, Armor +5, Damage +4. Each component grants its fixed attribute; bonuses stack additively. Revalidate these targets through playtesting. The existing v0.2 prototype still uses the former generation and revision scaling until implementation of #152.

## Base attribute targets

Historical character baseline targets, without chips; revalidate against the accepted prototype:

| Attribute | Level 1 | Level 10 | Level 20 | Level 30 |
| --- | ---: | ---: | ---: | ---: |
| Health | 100 | 190 | 290 | 390 |
| Armor | 10 | 28 | 48 | 68 |
| Damage | 20 | 38 | 58 | 78 |
| Critical Chance | 5% | 5% | 5% | 5% |
| Movement Speed (m/s) | 6 | 6 | 6 | 6 |
| Health Regeneration (% of maximum Health/s) | 2% | 2% | 2% | 2% |

Initial armor damage reduction: Armor / (Armor + 100). Critical damage remains fixed at 150%; passive regeneration starts five seconds after combat ends. Base regeneration is 2% of maximum Health per second ; future firmware modifiers remain open. No passive software effects are planned for Early Access. See [Maintenance](maintenance.md) for healing kits and repairs.

## Initial ability targets

| Ability | Damage multiplier | Cooldown |
| --- | --- | --- |
| Standard Attack | 100% | Animation |
| Resonance Strike | 75% | Animation |
| Overhead Strike | 250% | 5 s |
| Stomp | 100% | 8 s |
| Plasma Overload | 500% | 45 s |
| Dodge | — | 2 s |

Overhead Strike stuns; Stomp provides area control. Validate animation timing and area damage against single-target damage.

## Open balancing work

Open design details: exact quest rewards, loot probabilities and yields, repair costs, firmware numerical effects, and expedition scaling and rewards. All defined numerical baselines require playtest validation.


## XP progression

XP required from level L to L+1: 100 × (L + 1). Cumulative XP to reach L: 50 × (L - 1) × (L + 2). Level 30 requires 46,400 cumulative XP.

Target XP distribution for a typical playthrough: normal enemies 40%, elites and bosses 20%, main quests 30%, side quests and exploration 10%. No mandatory grinding; optional content may provide a level advantage.

| Enemy category | Base XP | XP per enemy level |
| --- | ---: | ---: |
| Weak | 5 | 1 |
| Standard | 10 | 2 |
| Strong | 20 | 4 |
| Elite | 50 | 10 |
| Miniboss | 100 | 20 |
| Act boss | 200 | 40 |

Enemy XP equals base XP plus XP per enemy level multiplied by enemy level.

### Campaign enemy levels

No automatic enemy level scaling during the campaign.

| Region | Enemy levels |
| --- | --- |
| Transfer Facility | 1–3 |
| Albedo Desert | 3–6 |
| Albedo Mines | 5–9 |
| Mars Transfer Station | 8–10 |
| Europa | 10–17 |
| Earth | 17–25 |
| Space Station | 25–30 |

| Enemy levels below player | XP multiplier |
| --- | ---: |
| 0–2 (or enemy above player) | 100% |
| 3–4 | 75% |
| 5–6 | 50% |
| 7–9 | 25% |
| 10+ | 10% |

Quest XP is unaffected by level differences. Each eligible co-op participant receives full applicable enemy XP without splitting or last-hit requirements. For v0.2, the Co-op balance rules below take precedence. Group difficulty is defined in Co-op balance below.

Level-ups unlock abilities at defined milestones and provide audiovisual feedback. Final character attribute scaling remains open.

Validate XP budgets against actual encounter counts and quest rewards, particularly the Transfer Facility's target progression to level 3. Exact quest XP and endgame difficulty scaling remain open.


## Enemy balance

Targets for an average equipped solo player at the same level. Enemy health and damage multipliers reference player base attributes without chips.

| Category | Time to kill | Health | Damage |
| --- | --- | ---: | ---: |
| Weak | 1–2 s | 30% | 25% |
| Standard | 3–5 s | 100% | 50% |
| Strong | 6–10 s | 200% | 75% |
| Elite | 15–25 s | 400% | 100% |
| Miniboss | 30–60 s | 1000% | 125% |
| Act boss | 90–180 s | 2500% | 150% |

Enemies use the same attribute and damage calculation principles as players. Attack timing, armor, range, area damage and mechanics determine actual difficulty. Time-to-kill targets take precedence over provisional stat multipliers.

### Encounter composition

| Encounter | Typical composition |
| --- | --- |
| Small | 3–5 weak enemies |
| Normal | 4–6 standard enemies |
| Mixed | 3–5 standard and 1–2 strong enemies |
| Hard | 4–6 standard and 1 elite enemy |
| Miniboss | Miniboss with optional adds |
| Boss | Individually designed encounter |

Telegraph dangerous attacks and allow avoidance. Weak enemies may become one-hit kills with improved equipment. Elites and bosses require distinct mechanics, not merely more health. Bosses reward movement and deliberate ability use. Do not automatically scale enemies to player equipment. Validate actual combat pacing through playtests; co-op scaling is defined below.


## Chip drops and economy

Provisional prototype chip probabilities: ordinary 8%, elite 25%, boss 100%.

| Generation | Transfer Facility | Albedo / unrestricted |
| --- | ---: | ---: |
| 1 | 80% | 65% |
| 2 | 18% | 25% |
| 3 | 2% | 9% |
| 4 | 0% | 1% |

All drops are Rev I; component selection initially uniform. F10 controls tuning and prototype revision selection. No Gen 4 in Transfer Facility, including guaranteed rewards. Validate early progression and duplicate drops.

Credits and Scrap remain the general economy resources. Previous hardware upgrade budgets are obsolete. Fusion recipes are defined in the equipment specification. Scrap costs, firmware prices, salvage yields and campaign resource budgets remain open. See [Loot and crafting](loot-and-crafting.md).

## Firmware and software

Firmware bonuses and acquisition are defined in [Firmware](firmware.md) and remain subject to balancing. Software is limited to narrative automatic ability unlocks; see [Software](software.md).

## Co-op balance (v0.2)

| Players | Enemy and boss maximum HP | Enemy count | Enemy damage |
| --- | ---: | ---: | ---: |
| 1 | 100% | 100% | 100% |
| 2 | 175% | 100% | 100% |
| 3 | 250% | 100% | 100% |
| 4 | 325% | 100% | 100% |

Retain encounter-start scaling; membership changes do not rescale an active encounter. Host effective tuning values apply to all clients. No automatic enemy level scaling.

Each connected participating player within 30 m of a defeated enemy receives full base XP exactly once, including incapacitated players. No damage contribution requirement or XP splitting. No level-difference XP penalty in v0.2. Loot quality and probabilities remain unchanged; see [Loot and crafting](loot-and-crafting.md). Quest progression is shared and rewards individual.

See [Death and respawn](death-and-respawn.md) for recovery. Validate all values through playtests.

## Endgame

See [Endgame](endgame.md) for expedition tiers and horizontal progression. Exact tier scaling and rewards remain open.
