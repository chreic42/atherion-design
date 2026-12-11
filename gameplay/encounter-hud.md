# Encounter HUD

Top center. Keep the existing nearest eligible boss selection, range, activation and live/dead behavior. Hide while [ConversationConsole](../components/conversation-console.md) is visible. Change the outer frame only: M cuts, standard petrol outline, surface gradient and restrained glow. Preserve the boss name, exact HP value, continuous HP bar and damage trail, boss-specific phase ticks and status text, and Factory Walker core-exposure treatment.

The [layout](encounter-hud.layout.yaml) records verified Godot geometry: `min(760, viewport width − 32)` wide, top offset 14, minimum height 94 with content sizing. Factory Walker measured **760 × 95** with one status line at logical widths 1280, 1097 and 960; at 640 it was **608 × 95**. Its 16 px bar measured 728 px wide in the full-width frame. The title can ellipsize; status may wrap to two lines. These existing offsets and typography are retained even where they do not use the new grid.

The [preview](encounter-hud.svg) uses sample Factory Walker HP and the existing 70% and 30% tick geometry. Glow calibration stays in the production showcase and is not part of the layout bounds. See the [overall HUD validation](hud-layout.md) for the high-scale collision that still requires a decision.

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
