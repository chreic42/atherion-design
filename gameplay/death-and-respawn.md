# Death and respawn

Death does not remove XP, levels, credits, inventory, chips, firmware or quest progress. Final death reduces hardware condition by 10 percentage points; successful co-op revival causes no death-related wear. See the future maintenance specification for detailed wear rules.

## Checkpoints

Automatically activate Recovery Stations at area entrances, settlements and hubs, dungeon entrances, major dungeon sections and before act bosses. Do not place checkpoints after every enemy group.

## Solo

At death show SYSTEM FAILURE, the hardware wear consequence and a RESPAWN button. Respawn at the last activated checkpoint with full health. Reset the failed encounter completely; completed encounters remain completed.

## Co-op

At zero HP enter Downed for up to 30 seconds. Downed players cannot fight or use abilities. Another player can revive them in 3 seconds, restoring 30% health. On timeout, enter spectator mode and apply final-death wear. If surviving players win, restore dead players after the encounter. If all players are downed or dead, the encounter fails and the group respawns at the checkpoint; apply final-death wear once per defeated player. No repeated respawning into an ongoing boss fight.

## World state

Reset failed encounters, including boss health and phase. Preserve completed encounters, opened doors, quest progress and collected loot. Uncollected loot follows normal despawn rules. Do not grant already received one-time rewards again after a reset.

Campaign respawns are unlimited. Expedition-specific revival limits may be considered later. Exact spectator controls, post-victory restoration health and checkpoint presentation remain open.
