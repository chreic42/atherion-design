# UI Components v1.0

All components inherit [Foundations](foundations.md) and [design tokens](../tokens/aetherion.tokens.json). Reuse production components in the standalone showcase. Concept images are illustrative; tokens take precedence.

| Component | Design contract |
|---|---|
| Surface | Full clipped fill, diagonal color gradient, constant 75% opacity on the background only, independent border and glow. Dialog backgrounds use 85%. |
| Dialog | Cut M on all outer corners, directional border highlight, subtle outer glow (`surface.dialogGlowIntensity`). Two raised shoulders of equal height (`layout.dialogShoulderHeight`) along the upper edge, joined to the lower top edge by 45-degree slopes: the left shoulder holds icon and title and follows the title width; the right shoulder holds a centered standard IconButton for closing. Its width is `layout.buttonHeight + 2 * layout.dialogPadding`; no special red close style. Dialog-specific status and actions sit in the body below, never in the title area. 24 px padding, fixed size across tabs and states, reserved single-line status area. |
| Panel | Cut S or M, muted outline. Surface panels 16 px padding; inset panels 12 px horizontal and 8 px vertical padding. |
| Button | Cut S on all four corners, standard 40 px height. Two variants: **Standard** uses the neutral petrol surface gradient (`surface.gradientStart` to `surface.gradientEnd`) with a subtle `color.outline` border; **Primary** uses a slightly brighter petrol gradient (`surface.emphasisGradientStart` to `surface.emphasisGradientEnd`) with the same subtle border. Both use `surface.opacity` and no glow, so a Primary button never looks focused or selected in Normal. Hierarchy comes from the variant only; Hover, Pressed, Focused and Disabled are shared and identical for both. A dialog does not require a Primary action. Action buttons may carry an optional trailing value (for example expected proceeds): label left in the control style, value right-aligned in the value style and its semantic color; the value dims with the disabled state. |
| Icon Button | Reusable native Button with the standard button appearance: square `layout.buttonHeight` (40 px), Cut S (4 px) on all four corners, visible background (`surface.opacity`) and border even in Normal. Center a Material Symbols Sharp icon using `icon.size.m` (24 px); derive equal padding from button and icon size. Reuse standard Normal, Hover, Pressed, Focused and Disabled styles and semantic colors. Provide an accessible name and tooltip. |
| Toggle | Angular track and thumb, clearly distinguishable on/off states. |
| Tab Control | Tabs represent pages. Left-aligned tabs sized to their label, not stretched. Cut S on the upper corners of each tab, no cuts on the lower corners. The selected tab (40 px) and the content page form one continuous surface and border without a separating line. Inactive tabs are recessed: `layout.tabRecess` lower, darker fill, muted outline, secondary text, tucked behind the page border. The page uses Cut S on its exposed outer corners and 16 px padding. |
| Select | Cut S, Sharp chevron, matching popup and selection states. |
| Item Slot | Cut S, 64 px with 8 px gap, rarity outline; selection remains distinguishable from rarity. |
| Tooltip | Cut M, restrained glow, readable item and ability details. |
| Progress Bar | Angular track and fill, semantic colors; HP uses approved thresholds. |
| Resource Indicator | Icon and value, no unnecessary surrounding frame. |
| Keycap | Cut XS, current binding label. |
| Divider | 1 px muted cyan, functional separation only. |

Use the 4 px spacing grid with the approved 2 px detail increment. No rounded controls, decorative lines without purpose, or independent component palettes. Preserve keyboard focus, disabled states, reduced motion and semantic meaning beyond color alone.

Showcase each applicable interaction state and rarity, with mock data independent of gameplay. Validate actual fonts, clipping, contrast, scale and transitions in Godot before visual approval. Component-specific dimensions remain subject to reference-dialog validation.
