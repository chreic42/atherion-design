# Maintenance

## Hardware condition

Use one shared hardware condition value from 0 to 100%. No permanent damage or random hardware failures.

Final death reduces condition by 10 percentage points (see [Death and respawn](death-and-respawn.md)). Successful revival adds no death-related wear. Damage taken reduces condition by one percentage point per cumulative amount of damage equal to maximum Health. Movement, abilities and dodging cause no wear.

| Condition | Status | Hardware base attribute multiplier |
| --- | --- | --- |
| 75–100% | Operational | 100% |
| 50–<75% | Worn | 100% |
| 25–<50% | Damaged | 90% |
| 0–<25% | Critical | 75% |

Only hardware base Health, Armor and Damage are affected. Chips and firmware remain fully functional. The character remains playable at zero condition.

## Repair

KAI-7 and other fabricators offer Repair All, restoring condition to 100% for credits only. Initial cost: missing condition percentage points × average hardware level × 2 credits. Upgrades, body transfers and respawns do not repair hardware.

## Presentation

Show exact condition in Systems and Fabricator. No permanent HUD condition bar. Show the permanent small shield icon defined in [Bottom HUD](bottom-hud.md), with condition-dependent color and exact condition in its tooltip.

All numerical values are initial playtest targets. Validate repair costs against the campaign economy. Rounding and current-health adjustment when maximum Health changes remain open.

## Healing kits

New characters start with four healing kits; initial maximum capacity is four. The HUD supports future capacities up to six. Each kit instantly restores 40% of maximum Health and has a 10-second cooldown. Default binding is Tab, configurable. Kits can be used in combat but not while Downed or at full Health.

Kits drop occasionally from enemies and regularly from supply containers. Automatically pick up within the configured loot radius only when capacity is available. Kits occupy no backpack slots. Healing kits may also be purchased from vendors; price and stock remain open. No automatic replenishment at Recovery Stations or on respawn.

## Passive regeneration

See [Balancing](balancing.md) for base regeneration and chip bonuses. Healing kits and regeneration restore Health only, not hardware condition. Respawn restores Health according to the respawn rules without repairing hardware. Repair All restores condition, not Health directly; current-health adjustment when maximum Health changes remains open.
