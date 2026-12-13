# Multiplayer — v0.2

## Scope

Offline and private listen-server co-op for up to four players, using shared authoritative gameplay rules. One active shared instance per session. Direct IP/hostname, fixed port, no lobby, password, discovery, matchmaking or accounts. Offline needs no external services. Dedicated hosting and independent instance travel are optional post-Early-Access scope; item dropping, ally revival and pings are future ideas. No trading, chat, voice or host migration.

## Character ownership

Multiple local characters, each with exactly one own campaign. Create, select, rename and delete from the main menu; remember the last selected character. No artificial slot limit, classes or appearance editor. Creating a character never overwrites another; confirm deletion. Final UI preview requires PO approval (#116).

Character progression (identity, name, XP, level, inventory, equipment, credits, materials, unlocked abilities and durability) is separate from campaign state (quests, fog, doors, bosses and scene). Continue and Host use the selected character's own campaign; Join uses that character in the host's world without changing its own campaign state. Guest rewards carry back to offline play. No simultaneous use of the same character or legacy save migration before Early Access.

## Session and persistence

Host owns gameplay, rewards and world state. Persist character and campaign independently; host saves session world and participant progression. Guests persist authoritative character updates. Preserve newer valid progression on rejoin; retain both records if conflicts cannot safely be resolved, without automatic merging. Autosave every 60 seconds and at relevant progression events, transitions and orderly exit; retain three valid backups (#31/#63).

Late join and manual rejoin supported. Spawn near the first active teammate, or at the fixed instance respawn point if none is active. Leaving preserves progression; host exit ends the session. Connection loss returns clients to the menu with text feedback and permits a new Host/Join. No automatic reconnect. Pause offline only, not during co-op.

## Shared travel

Any player may initiate a valid portal transition. After initiator confirmation, all players travel to the same destination regardless of distance or combat. Incapacitated players are brought along and restored per [Death and respawn](death-and-respawn.md). Join during loading waits for destination readiness. Failed transitions give feedback and preserve progression; loading has a bounded timeout. No voting or ready check.

## Related rules

- [Death and respawn](death-and-respawn.md)
- [Balancing](balancing.md)
- [Loot and crafting](loot-and-crafting.md)
- [Group HUD](group-hud.md) and [Minimap](minimap.md): show allies, hide multiplayer-only HUD offline; simple join/leave notifications.
- [Fabricator](fabricator-ui.md): individual host-authoritative transactions.

Release validation: #114, full CI, offline campaign, two-player campaign and four-player gameplay.
