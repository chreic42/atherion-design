# Gameplay HUD

Review at 1920 × 1080 and 150%: 1280 × 720 logical px. The [overall layout](hud-layout.layout.yaml) references each view instead of restating its dimensions. Compute the logical viewport as in the showcase: divide the physical viewport by the fit to the 1920 × 1080 reference times the selected UI scale, then round to whole logical pixels.

| Region | View and visibility |
| --- | --- |
| Bottom center | [Bottom HUD](bottom-hud.md), centered on its action area, with its existing visibility and geometry. The reserved matrix area is out of scope. |
| Upper right | [Minimap](minimap.md), retaining its existing map and modal behavior. |
| Lower right | [Quest Tracker](quest-tracker.md) while a quest is active; fall back below the minimap if the minimum gap to the Bottom HUD cannot be kept. |
| Upper left | [Group HUD](group-hud.md) with eligible allies; [ConversationConsole](../components/conversation-console.md) replaces it while visible. |
| Upper center | [Encounter HUD](encounter-hud.md) when an eligible boss is visible and no ConversationConsole is shown. |

Leave the lower left free. The [reference preview](hud-layout.svg) shows a party, an encounter and an active quest; the [transmission preview](hud-layout-conversation.svg) shows the mutual exclusion. The Bottom HUD is represented by its accepted contour, without internal artwork. The previews are not new UI designs.

## Responsive validation

- `node scripts/render-gameplay-hud.mjs` regenerates the previews. Add `--check` to verify the checked-in outputs. The script checks normal and transmission fixtures at six showcase resolutions and all five UI scales. The displayed sample text heights are checked against the bundled Godot Rajdhani and Inter fonts; font fallbacks in an SVG viewer can differ.
- At 150% the reference tracker has exactly 16 logical px of clearance from the Bottom HUD. At 175% the 16:9 tracker uses the under-minimap fallback; the Encounter HUD and minimap have only 0.5 px between their frames. At 200% the [diagnostic preview](hud-layout-200.svg) highlights the preserved Encounter HUD rectangle overlapping the minimap by 68 × 85 px and the Group HUD by 40 × 85 px on a 960 px logical viewport. The minimap collision also occurs without allies if the boss remains visible. Ultrawide fits both sample states at 200%. Red outlines are diagnostics, not a UI treatment.
- **PO decision required:** choose a collision policy for large-scale encounter layouts. The current Godot minimap moves down when it overlaps a boss frame; retaining that behavior is an option for the right side, not an approved rule for the revised anchors. It would not resolve the Group HUD collision. Repeat validation with wrapped status, long quest text, long ally names and response-heavy conversations in the production showcase. This check does not establish an overflow policy for those cases.

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
