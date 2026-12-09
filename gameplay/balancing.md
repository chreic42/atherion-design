# Balancing

Initial playtest baseline, not final balance. All numerical values are subject to validation.

## Character progression

| Act | Target level range |
| --- | --- |
| Mars | 1–10 |
| Europa | 10–17 |
| Earth | 17–25 |
| Space Station | 25–30 |

Campaign completion targets level 30; the final level cap is undecided.

| Level | Ability |
| --- | --- |
| 1 | Standard Attack, Dodge |
| 2 | Resonance Strike |
| 3 | Overhead Strike |
| 5 | Stomp |
| 8 | Plasma Overload |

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

Values may vary within a rarity. Exact ranges and stacking rules remain open.

## Base attribute targets

Fully upgraded hardware, without chips:

| Attribute | Level 1 | Level 10 | Level 20 | Level 30 |
| --- | ---: | ---: | ---: | ---: |
| Health | 100 | 190 | 290 | 390 |
| Armor | 10 | 28 | 48 | 68 |
| Damage | 20 | 38 | 58 | 78 |
| Critical Chance | 5% | 5% | 5% | 5% |
| Movement Speed (m/s) | 6 | 6 | 6 | 6 |
| Health Regeneration (HP/s) | 2 | 2 | 2 | 2 |

Initial armor damage reduction: Armor / (Armor + 100). Critical damage remains fixed at 150%; regeneration applies outside combat only.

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

XP curve and quest rewards, enemy strength and time to kill, chip values and stacking, hardware upgrade costs, fusion and material economy, firmware effects, loot probabilities, co-op scaling for 1–4 players, and endgame progression.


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

Quest XP is unaffected by level differences. Each eligible co-op participant receives full applicable enemy XP without splitting or last-hit requirements. Exact participation criteria remain open. Group difficulty is balanced separately.

Level-ups increase the hardware level cap, unlock abilities at defined milestones, and provide audiovisual feedback. No automatic attribute increases.

Validate XP budgets against actual encounter counts and quest rewards, particularly the Transfer Facility's target progression to level 3. Exact quest XP and endgame difficulty scaling remain open.
