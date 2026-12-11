# Encounter HUD

Top center. Keep the existing nearest eligible boss selection, range, activation and live/dead behavior. Hide while [ConversationConsole](../components/conversation-console.md) is visible. Change the outer frame only: M cuts, standard petrol outline, surface gradient and restrained glow. Preserve the boss name, exact HP value, continuous HP bar and damage trail, boss-specific phase ticks and status text, and Factory Walker core-exposure treatment.

The [layout](encounter-hud.layout.yaml) retains the normal 760 px maximum width, top offset 14, minimum height 94 and content sizing. Factory Walker previously measured **760 × 95** with one status line; its full-width bar measured 728 × 16. The title can ellipsize; status may wrap to two lines. Preserve font sizes and bar height. Existing typography and internal spacing remain exceptions to the new grid.

## Approved responsive exception

Keep the frame centered on the viewport, not centered between its neighbors. Let `L` be the visible Group HUD's right edge plus the neighbor clearance, or the viewport margin when absent. Let `R` be the visible Minimap's left edge minus the clearance, or viewport width minus the margin when absent. Width is `min(760, 2 * min(viewportWidth/2 - L, R - viewportWidth/2))`. Use actual visible bounds and keep at least 16 logical px to each neighbor and 24 px to an unoccupied viewport edge. Do not hide allies or the minimap or reduce fonts to make room.

At 960 logical px with the 116 px Group HUD and 144 px Minimap, width is **592 px**, positioned at x=184..776. This corrects the former 612 px example: even the whole free interval is only 620 px and is asymmetric about the viewport center. PO explicitly approved the symmetric-clearance correction. At 640 logical px the same fixtures leave 272 px; test legibility and report failures rather than silently scaling text down.

The [preview](encounter-hud.svg) uses sample Factory Walker HP and the existing 70% and 30% tick geometry. Glow calibration stays in the production showcase and is not part of the layout bounds. See the [overall HUD validation](hud-layout.md) for responsive examples. Conversation suppression remains dependent on the deferred ConversationConsole integration.

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
