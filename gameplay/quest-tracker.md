# Quest Tracker

Show only while a quest is active. Anchor the right edge to the screen margin and align the bottom edge with the accepted Bottom HUD. If the full tracker cannot keep the minimum gap to the Bottom HUD, place it below the minimap, aligned to the same right edge. The [layout](quest-tracker.layout.yaml) owns the text column width, panel padding and gaps.

Preserve quest and navigation behavior. Show the quest title (Rajdhani Semibold), description (Inter) and objective (Inter, semantic quest amber) on the existing production petrol panel: standard surface with outline border, medium cut and inset padding (PO approved for WP9). Wrap text to the column and derive height from the visible lines, gaps and padding. No distance or MISSION heading. The [preview](quest-tracker.svg) illustrates a wrapped description, not a line limit. Verify longer quest text in the production showcase.

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
