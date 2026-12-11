# Bottom HUD

![Generated Bottom HUD reference](bottom-hud.svg)

[Authoritative layout](bottom-hud.layout.yaml). Regenerate with `node scripts/render-bottom-hud.mjs` from repository root. YAML uses JSON-compatible syntax. The older PNG is illustrative only.

## Layout
- Compact centered continuous petrol surface with a flat action area and raised shoulders with 45° transitions above and below; right shoulder is 16 px wider in the matrix variant. Center the action area, not the outer contour. Use shared UI foundations, tokens, chamfers and restrained glow.
- Left shoulder: health, durability and healing charges. Right shoulder: level and XP; hardware matrix only in #127. For #123 reserve the matrix area without rendering slots, preserving the approved contour.
- No horizontal HP or XP bars, MP or skill-point indicators.

## Battery geometry
- HP and XP use ten separate 32 × 8 logical px segments with XS cuts and 4 px gaps. Total segment area: 32 × 116 logical px. Partial fill is supported.

## Health and healing
- Vertical battery with exactly 10 equal segments, bottom-up fill including partial segments. No permanent HP number. Use semantic health colors: cyan above 35%, amber above 20% through 35%, red at or below 20%.
- All filled HP segments use the same current health-state color. Preserve the existing temporary damage indication as a separate layer.
- Critical health (20% or less): all filled HP segments pulse synchronously, 800 ms per cycle, 30–100% brightness, fast rise and slower decay. Healthy and Low remain static. Frame remains static; reduced motion disables the pulse. Validate warning visibility in the showcase.
- Healing capsules use configured capacity (initial four, maximum six in this layout), two individually centered rows (2+2, 3+2, 3+3); hide unconfigured slots; green available, muted petrol consumed. Shared keycap reflects current healing binding. No redundant charge count.
- Exact HP values in tooltip only.
- Durability beside the health battery and above the healing capsules: shield icon only, permanently visible including 100%. Exact durability in tooltip. Icon uses muted petrol-grey above 35%, amber above 20% through 35%, red at or below 20%. No label, bar, separate panel or glow. Preserve HUD dimensions.

## Actions
- Three groups in order: Q/W/E, Space, LMB/RMB (default bindings). Equal 48×48 logical px slots, 8 px within groups, 24 px between groups, 4 px chamfers. Separate by spacing, no additional group frames.
- Preserve existing ability and dodge icons and individual colors. Overlapping bottom keycaps reflect actual bindings.
- Ready: normal icon; active: cyan highlight; unavailable: dimmed; locked: use the dimmed disabled state, replacing the ability icon with a centered lock and a caption directly below it (e.g. `LVL6`, no space). Both remain inside the existing slot. Keep the keycap visible. Read the required level from progression configuration; restore the normal ability icon and state automatically when unlocked. The tooltip retains the ability description and unlock requirement. Keep slot positions stable.
- Radial clockwise cooldown starting at 12 o'clock; dark remaining sector, thin cyan boundary and centered remaining time. Whole seconds at or above 10 seconds, one decimal below. Keycaps remain unaffected. No ready flash.

## Level and XP
- Prominent level number with LVL label. Violet vertical XP battery with exactly 10 equal segments and partial fill. No pulse. Exact XP values in tooltip only.

## Hardware matrix (#127 only)
- Four unlabeled rows: Head, Torso, Legs, Weapon. Slot count follows progression configuration; five is the preview count, not a verified gameplay limit. Fully filled petrol active, amber available, dark petrol locked. No outlines, glow or animation. Provide accessible state details and tooltips.
- Maintain 16 px between firmware and XP; grow right shoulder outward if configured count requires it. Durability-induced hardware failures are an open gameplay idea, not a requirement.

## Reference interpretation
The generated SVG is the geometry reference; action icons and preview state are illustrative. Actual font metrics and dynamic keycap widths must be validated in Godot. Written requirements and shared design tokens take precedence (including durability placement, segment count, group spacing, compact scale and restrained glow). Credits, minimap, quest display and environment shown are contextual only and outside this scope. Preserve gameplay and multiplayer behavior.
