# Gameplay HUD

Review at 1920 × 1080 and 150%: 1280 × 720 logical px. The [overall layout](hud-layout.layout.yaml) references each view instead of restating its dimensions. Compute the logical viewport as in the showcase: divide the physical viewport by the fit to the 1920 × 1080 reference times the selected UI scale, then round to whole logical pixels.

| Region | View and visibility |
| --- | --- |
| Bottom center | [Bottom HUD](bottom-hud.md), centered on its action area, with its existing visibility and geometry. The reserved matrix area is out of scope. |
| Upper right | [Minimap](minimap.md), retaining its existing map and modal behavior. |
| Lower right | [Quest Tracker](quest-tracker.md) while a quest is active; fall back below the minimap if the minimum gap to the Bottom HUD cannot be kept. |
| Upper left | [Group HUD](group-hud.md) with eligible allies; [ConversationConsole](../components/conversation-console.md) replaces it during Transmission. Modal Dialogue and Decision are centered and hide all other HUD elements for participating players. |
| Upper center | [Encounter HUD](encounter-hud.md) when an eligible boss is visible and no ConversationConsole is shown. |

Leave the lower left free. The [reference preview](hud-layout.svg) shows a party, an encounter and an active quest; the [transmission preview](hud-layout-conversation.svg) shows the mutual exclusion. The Bottom HUD is represented by its accepted contour, without internal artwork. The previews are not new UI designs.

## Responsive validation

- `node scripts/render-gameplay-hud.mjs` regenerates the previews. Add `--check` to verify the checked-in outputs. The script checks normal and transmission fixtures at six showcase resolutions and all five UI scales. The displayed sample text heights are checked against the bundled Godot Rajdhani and Inter fonts; font fallbacks in an SVG viewer can differ.
- At 150% the reference tracker has exactly 16 logical px of clearance from the Bottom HUD. At 175% the 16:9 tracker uses the under-minimap fallback. At 200% the [responsive preview](hud-layout-200.svg) uses the approved centered Encounter HUD constraint: 592 px wide with 16 px clearance to the minimap and 44 px to the narrower Group HUD. The minimap stays at its approved upper-right anchor rather than moving down.
- The [Encounter HUD](encounter-hud.md#approved-responsive-exception) defines the symmetric-clearance calculation for asymmetric neighbors, including absent neighbors. All six resolutions and five scales fit the sample states. Repeat validation with wrapped status, long quest text, long ally names and response-heavy conversations in the production showcase. The [interactive conversation preview](../components/conversation-console-dialogue.svg) now shows the portrait-free shared panel with response buttons. Runtime overflow/focus validation remains pending.

The current communication migration preserves the production passive origin at (16, 16), fixed default width 544 and existing timing. Interactive dialogue uses fixed default width 640, centered on opening, with a stable top edge throughout progression and downward-only content growth. Both widths shrink only to fit smaller logical viewports. Both modes use the same compact petrol surface, not dialog shoulders. See the [communication specification](../components/conversation-console.md) for the confirmed local-input and deferred-message policy; group synchronization and NPC integration remain deferred.

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
