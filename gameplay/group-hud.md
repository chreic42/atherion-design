# Group HUD

Upper left. Show up to three other connected players in the same instance; hide when none are eligible or when [ConversationConsole](../components/conversation-console.md) is visible. No panel, local player, portrait, level or occupancy heading.

Each row is a name in Rajdhani Semibold and one horizontal [SegmentedProgressBar](../components/segmented-progress-bar.md). The [layout](group-hud.layout.yaml) owns the name size and spacing; size the row from the name line box and battery, not from an independent card height. PO-approved overflow: keep the name to one line, ellipsize at the battery width and retain the full name in its tooltip and accessibility label. Keep each row's geometry when an ally is downed and retain recognizable SYSTEM FAILURE status. The label in the [preview](group-hud.svg) illustrates that state; it is not a new glyph specification. Verify long names against the real font in the production showcase.

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
