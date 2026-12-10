# UI Components v1.0

All components inherit [Foundations](foundations.md) and [design tokens](../tokens/aetherion.tokens.json). Reuse production components in the standalone showcase. Concept images are illustrative; tokens take precedence.

| Component | Design contract |
|---|---|
| Surface | Full clipped fill, diagonal color gradient, constant 75% opacity, independent border and glow. |
| Dialog | Cut M, directional border highlight, title and close action where applicable. 24 px padding, fixed size across tabs and states, reserved single-line status area. |
| Panel | Cut S or M, muted outline. Surface panels 16 px padding; inset panels 12 px horizontal and 8 px vertical padding. |
| Button | Cut S, standard 40 px height, shared interaction states; glow only for emphasis. |
| Icon Button | Square base, Cut S, Material Symbols Sharp. |
| Toggle | Angular track and thumb, clearly distinguishable on/off states. |
| Tab | 40 px height, full-width row with equal-width tabs, active 16% state layer and active outline. |
| Select | Cut S, Sharp chevron, matching popup and selection states. |
| Item Slot | Cut S, 64 px with 8 px gap, rarity outline; selection remains distinguishable from rarity. |
| Tooltip | Cut M, restrained glow, readable item and ability details. |
| Progress Bar | Angular track and fill, semantic colors; HP uses approved thresholds. |
| Resource Indicator | Icon and value, no unnecessary surrounding frame. |
| Keycap | Cut XS, current binding label. |
| Divider | 1 px muted cyan, functional separation only. |

Use the 4 px spacing grid with the approved 2 px detail increment. No rounded controls, decorative lines without purpose, or independent component palettes. Preserve keyboard focus, disabled states, reduced motion and semantic meaning beyond color alone.

Showcase each applicable interaction state and rarity, with mock data independent of gameplay. Validate actual fonts, clipping, contrast, scale and transitions in Godot before visual approval. Component-specific dimensions remain subject to reference-dialog validation.
