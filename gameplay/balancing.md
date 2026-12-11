# Balancing

Initial playtest baseline, not final balance. All numerical values are subject to validation.

## Character progression

| Act | Target level range |
| --- | --- |
| Mars | 1–10 |
| Europa | 10–17 |
| Earth | 17–25 |
| Space Station | 25–30 |

Campaign completion targets level 30; the initial character and hardware level cap is 30. See [Endgame](endgame.md).

| Level | Ability |
| --- | --- |
| 1 | Standard Attack, Dodge |
| 2 | Resonance Strike |
| 3 | Overhead Strike |
| 5 | Stomp |
| 12 | Plasma Overload |

Plasma Overload unlocks at level 12 in the current playtest baseline; validate pacing against the campaign.

## Hardware progression

Hardware level is capped by character level. Each component unlocks chip sockets at hardware levels 1, 5, 10, 20 and 30, for five sockets per component and twenty total during the campaign. Firmware slots are independent.

## Initial chip rarity targets

| Rarity | Color | Relative strength |
| --- | --- | --- |
| Common | Gray | 100% |
| Uncommon | Green | 125% |
| Rare | Blue | 150% |
| Epic | Purple | 180% |
| Legendary | Orange | 220% |

Values may vary within a rarity. Initial ranges and stacking rules are defined in Chip balance below.

## Base attribute targets

Fully upgraded hardware, without chips:

| Attribute | Level 1 | Level 10 | Level 20 | Level 30 |
| --- | ---: | ---: | ---: | ---: |
| Health | 100 | 190 | 290 | 390 |
| Armor | 10 | 28 | 48 | 68 |
| Damage | 20 | 38 | 58 | 78 |
| Critical Chance | 5% | 5% | 5% | 5% |
| Movement Speed (m/s) | 6 | 6 | 6 | 6 |
| Health Regeneration (% of maximum Health/s) | 2% | 2% | 2% | 2% |

Initial armor damage reduction: Armor / (Armor + 100). Critical damage remains fixed at 150%; passive regeneration starts five seconds after combat ends. Base regeneration is 2% of maximum Health per second plus flat HP/s bonuses from regeneration chips. Firmware may enable specific in-combat healing effects. See [Maintenance](maintenance.md) for healing kits and repairs.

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

Open design details: exact quest rewards, loot probabilities and yields, repair costs, firmware numerical effects, co-op participation and remaining respawn details, and expedition scaling and rewards. All defined numerical baselines require playtest validation.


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

Quest XP is unaffected by level differences. Each eligible co-op participant receives full applicable enemy XP without splitting or last-hit requirements. Exact participation criteria remain open. Group difficulty is defined in Co-op balance below.

Level-ups increase the hardware level cap, unlock abilities at defined milestones, and provide audiovisual feedback. No automatic attribute increases.

Validate XP budgets against actual encounter counts and quest rewards, particularly the Transfer Facility's target progression to level 3. Exact quest XP and endgame difficulty scaling remain open.


## Enemy balance

Targets for an average equipped solo player at the same level. Enemy health and damage multipliers reference fully upgraded player base attributes without chips.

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


## Chip balance

Common reference values: Health +20, Armor +5, Damage +4, Critical Chance +2 percentage points, Movement Speed +0.2 m/s, Health Regeneration +1 HP/s, Dodge Distance +5%, individual Ability Cooldown Reduction 5%. Apply rarity multipliers defined above and an initial random variation of ±15%.

Chips have no item level or level requirement. Multiple chips with the same attribute are allowed; bonuses stack additively. Apply the following caps to final bonuses: Critical Chance 100% total, Movement Speed +50%, Dodge Distance +100%, cooldown reduction 50% per ability. Health, Armor, Damage and Health Regeneration have no explicit caps. Hardware compatibility remains mandatory.

| Rarity | Mars | Europa | Earth | Space Station |
| --- | --- | --- | --- | --- |
| Common | Frequent | Frequent | Regular | Regular |
| Uncommon | Regular | Frequent | Frequent | Frequent |
| Rare | Rare | Regular | Frequent | Frequent |
| Epic | Very rare | Rare | Regular | Regular |
| Legendary | Extremely rare | Very rare | Rare | Rare |

All rarities can drop in every act. Exact probabilities remain open. Support defensive, damage and mobility builds through chip selection and complementary firmware. Validate early high-rarity drops, stacking and stat caps in playtests.


## Hardware upgrades

| Component | Level 1 attributes | Increase per upgrade |
| --- | --- | --- |
| Head | 3 Armor | +0.5 Armor |
| Torso | 100 Health, 4 Armor | +10 Health, +1 Armor |
| Legs | 3 Armor | +0.5 Armor |
| Weapon | 20 Damage | +2 Damage |

For each component, upgrading to level L costs 50 × L credits, L Mechanical Parts and L Electronic Parts. No material quality tiers or rare mandatory materials for normal upgrades. Costs are identical across components. Upgrading all four components from level 1 to 30 costs 92,800 credits and 1,856 of each material.

Provide Upgrade +1 and Upgrade Max actions. Upgrade Max upgrades the selected component as far as character level and available resources permit. Costs are the sum of individual upgrades, without discounts or penalties. Preview costs before upgrading. Upgrades always succeed, preserve installed chips and firmware, immediately unlock milestone sockets and cannot be reversed. Balance campaign rewards to avoid mandatory grinding.


## Loot economy

Use credits, Mechanical Parts and Electronic Parts as the initial economy. Target net obtainable resources from a normal campaign route at approximately 130% of hardware upgrade requirements, including sales and salvage. Reserve the surplus for repairs and fusion.

| Act | Target level | Credits budget | Budget per material type |
| --- | ---: | ---: | ---: |
| Mars | 10 | 14,040 | 281 |
| Europa | 17 | 25,480 | 510 |
| Earth | 25 | 44,720 | 894 |
| Space Station | 30 | 36,400 | 728 |

Budgets are provisional and rounded. Credits and materials come from enemies, containers and quests; materials also from salvage, credits also from sales. Damaged hardware and electronic assemblies drop from enemies and containers. Chips may additionally be recovered through salvage; firmware may also be quest rewards.

Small drones favor Electronic Parts, large drones Electronic Assemblies, mining robots Mechanical Parts, combat droids Damaged Hardware. Elites have increased chip drop chances; minibosses and act bosses favor high-quality chips and may drop firmware.

Salvage damaged hardware primarily into Mechanical Parts and electronic assemblies primarily into Electronic Parts, both with a chance of recovering functional chips. Salvage chips and unregistered firmware into Electronic Parts. Sell and Salvage should both remain viable choices.

Credits and materials enter their respective balances on pickup, without backpack slots. Chips, unregistered firmware and salvageable components occupy backpack slots; quest items are separate. Higher rarity drops receive more prominent audiovisual feedback. Exact drop rates, yields and prices remain open.

## Chip fusion

See [Loot and crafting](loot-and-crafting.md) for deterministic three-to-one rarity upgrades, two-to-one hybrid fusion at 75% per attribute, and credit costs. Validate resource consumption and build strength through playtests.

## Firmware

See [Firmware](firmware.md) for the initial twelve functional modules. Numerical effects and internal cooldowns remain open.


## Co-op balance

| Players | Regular enemy health | Regular enemy count | Boss health | Enemy damage |
| --- | ---: | ---: | ---: | ---: |
| 1 | 100% | 100% | 100% | 100% |
| 2 | 160% | 115% | 180% | 100% |
| 3 | 220% | 130% | 260% | 100% |
| 4 | 280% | 145% | 340% | 100% |

Scaling uses the player count in the instance at encounter start and remains fixed until the encounter ends. Dead players still count; joins and disconnects affect subsequent encounters. Increased enemy counts apply only to regular groups. Boss mechanics must support solo play. Region levels remain fixed; no player level downscaling.

Loot is personal and visible only to its recipient. Credits, materials, chips and firmware are individually awarded or rolled. Eligible players receive full applicable XP without splitting. Quest progression is shared and rewards individual. Preserve existing quest reward eligibility rules.

In co-op, reaching zero health enters a Downed state for up to 30 seconds. Another player can revive the downed player in 3 seconds, restoring 30% health. All players defeated means encounter failure. See [Death and respawn](death-and-respawn.md) for timeout, spectator and encounter reset rules.

All scaling factors are provisional playtest targets. Validate combined health and enemy-count scaling, revive mechanics and reward economy.

## Endgame

See [Endgame](endgame.md) for expedition tiers and horizontal progression. Exact tier scaling and rewards remain open.
