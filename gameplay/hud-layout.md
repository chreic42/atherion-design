# Gameplay HUD

1920×1080 reference, 150% showcase scale. Bottom HUD bottom center, minimap top right, quest bottom right, conversation or group top left, encounter top center. Conversation replaces group; encounter and conversation mutually exclusive. Group only multiplayer with allies; encounter only active boss; quest only active quest. Lower left free. Avoid overlaps at all supported scales; quest fallback below minimap. Preserve existing encounter geometry; responsive edge cases to validate in showcase.

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
