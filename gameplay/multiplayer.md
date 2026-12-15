# Multiplayer — v0.2

## Scope

Offline and private listen-server co-op for up to four players, using shared authoritative gameplay rules. One active shared instance per session. Direct IP/hostname, fixed port, no lobby, password, discovery, matchmaking or accounts. Offline needs no external services. Dedicated hosting and independent instance travel are optional post-Early-Access scope; item dropping, ally revival and pings are future ideas. No trading, chat, voice or host migration.

## Character ownership

Multiple local characters, each with one own campaign. Use the approved [character management layout](../ui/character-management.svg) (#116). The Active Character dropdown shows name and level and switches directly. An equally high Users icon button opens the 440 design px Manage Characters dialog: a scrollable list with individual delete actions and a final ghost row for Create Character. There is no rename action, class selection, appearance editor or artificial slot limit.

Create opens a name dialog prefilled with Hannes (nonblank, up to 20 characters) and selects the new character. Delete requires confirmation naming the character and warning that its campaign will also be deleted. Deleting the active character selects the next row, wrapping at the end; deleting the last leaves the selection empty and disables gameplay actions. Remember the selection across restarts.

The main menu is character-based (#146): Continue, New Character, Host Game, Join Game, Settings, Exit. There is no New Game action. Continue is always the primary action; it resumes the selected character's campaign or starts its first campaign if none exists. New Character opens the create dialog directly. An existing campaign can never be restarted or reset from the menu. Without a selected character, Continue, Host and Join are disabled and New Character takes focus. If a campaign cannot start, the menu stays open with a dialog stating the reason and that save files were not changed; characters saved by an incompatible pre-release version are listed but cannot be loaded and are left untouched (#145).

Character progression (stable identity independent of name, XP, level, inventory, permanent hardware, credits, Scrap, unlocked abilities and durability) is separate from campaign state (quests, fog, doors, bosses and scene). Continue and Host use the selected character's own campaign; Join uses that character in the host's world without changing its own campaign state. A guest without a personal campaign can join and retain rewards without acquiring the host's campaign. Guest rewards carry back to offline play. The Squad HUD and campaign nameplates use the same character name. No simultaneous use of the same character or legacy save migration before Early Access.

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
