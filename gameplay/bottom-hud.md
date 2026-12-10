# Bottom HUD

![Bottom HUD reference](bottom-hud.png)

## Layout
- Compact centered continuous petrol surface with a flat action area and symmetrical raised shoulders. Use shared UI foundations, tokens, chamfers and restrained glow.
- Left shoulder: health and healing charges. Right shoulder: level, XP and durability.
- No horizontal HP or XP bars, MP or skill-point indicators.

## Health and healing
- Vertical battery with exactly 10 equal segments, bottom-up fill including partial segments. Integer HP percentage above. Use semantic health colors: cyan above 35%, amber above 20% through 35%, red at or below 20%.
- Four healing capsules in a 2×2 grid; green available, muted petrol consumed. Shared keycap reflects current healing binding. No redundant charge count.
- Exact HP values in tooltip only.

## Actions
- Three groups in order: Q/W/E, Space, LMB/RMB (default bindings). Equal 48×48 logical px slots, 8 px within groups, 24 px between groups, 4 px chamfers. Separate by spacing, no additional group frames.
- Preserve existing ability and dodge icons and individual colors. Overlapping bottom keycaps reflect actual bindings.
- Ready: normal icon; active: cyan highlight; unavailable: dimmed; locked: dimmed with lock and unlock level in tooltip. Keep slot positions stable.
- Radial clockwise cooldown starting at 12 o'clock; dark remaining sector, thin cyan boundary and centered remaining time. Whole seconds at or above 10 seconds, one decimal below. Keycaps remain unaffected. No ready flash.

## Level, XP and durability
- Prominent level number with LVL label. Violet vertical XP battery with exactly 10 equal segments and partial fill. Exact XP values in tooltip only.
- Durability below level: repair icon and percentage only, no separate panel or bar. Hidden at 100%; use semantic durability colors (same thresholds as health). Level position remains stable.

## Reference interpretation
The image is a composition reference, not a pixel-exact specification. Written requirements and shared design tokens take precedence (including segment count, group spacing, compact scale and restrained glow). Credits, minimap, quest display and environment shown are contextual only and outside this scope. Preserve gameplay and multiplayer behavior.
