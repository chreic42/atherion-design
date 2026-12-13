# Death and respawn

## v0.2 recovery rules

At zero HP show SYSTEM FAILURE with a Reboot action. The incapacitated player cannot move, fight or use healing kits. Camera control remains available. Reboot is individual and host-authoritative in co-op. Other players continue playing, even if all players are incapacitated. No countdown, ally revival, spectator phase or automatic party reset.

Each instance defines a fixed respawn point: Transfer Facility starting area, Albedo village, dungeon entrance. Future instances define their own point. No checkpoint activation is required.

Reboot restores full HP and at least two healing kits, and reduces hardware condition by 10 percentage points, clamped to zero. Preserve XP, levels, credits, inventory, chips, firmware and quest progress. Do not reset enemies, bosses, encounters or world interactions. Uncollected loot follows normal expiry.

Offline and co-op use the same recovery rules. Shared travel also brings incapacitated players to the destination and restores them according to the normal recovery rules (#82/#84).

Ally revival is an optional future concept, not a release requirement.
