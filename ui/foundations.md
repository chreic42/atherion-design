# Aetherion UI Foundations v1.0

Approved design direction. [Design tokens](../tokens/aetherion.tokens.json) are the authoritative numeric values. Material Design 3 is the conceptual basis, adapted to a technical sci-fi game; this is not a claim of full Material compliance.

## Visual language
Deep Cyan / Abyss. Dark petrol surfaces, restrained cyan highlights, normal title casing, no decorative double slashes. No rounded corners. Use 45-degree cuts: XS 2 px for small details, S 4 px for controls and slots, M 8 px for panels and dialogs. No regular L cut.

Fill the entire clipped surface with a diagonal gradient from #102B34 (top left) to #050C10 (bottom right). Dialog background surfaces use a constant 85% opacity (`surface.dialogOpacity`); all other surfaces such as panels, tab pages, slots and buttons keep 75% (`surface.opacity`). No alpha gradient. Text, icons and borders do not inherit surface opacity. Borders have an independent directional gradient; use 1 px standard and 2 px active. Glow is a separate restrained effect (25% intensity, `surface.glowIntensity`); the outer dialog glow is subtler (12%, `surface.dialogGlowIntensity`) but remains visible. Calibrate glow visually in Godot.

## Typography and layout
Rajdhani Semibold 600 for headings; Inter Regular 400 for body, Medium 500 for controls and values. Font sizes in tokens are initial reference sizes pending visual validation. Balanced layout: 24 px dialog padding, 16 px panel padding and section gap, 12 × 8 px inset panel padding, 24 px column gap, 8 px component gap, 64 px item slot with 8 px slot gap, 40 px button and tab height, 24 px dialog shoulder height, 4 px inactive tab recess. Dialogs keep a fixed size and position across tabs and interaction states; reserve space for optional status and warning messages instead of resizing. Surface opacity applies to each surface background fill itself, never to its content, and is never inherited from a parent (no parent modulate or fade at rest). Spacing scale 2, 4, 8, 12, 16, 24, 32, 48 px.

Icon spacing: leading icons of 40 px controls such as buttons and tabs are 20 × 20 px (`icon.control`) with a 10 px leading and vertical inset (`layout.controlIconInset`) and a 10 px icon-to-label gap (`layout.iconGap`), so the icon has equal spacing on all four sides. The leading inset applies only to controls with a leading icon; text-only controls keep their symmetric horizontal padding. Section headers such as Backpack use a 20 px icon and the same 10 px gap. Dialog titles use a 24 px icon (`icon.title`) with a 12 px gap (`layout.titleIconGap`). Reference 1920 × 1080; validate smaller resolutions, ultrawide and UI scaling. Component-specific dimensions may be refined during reference design.

## Interaction
Enabled: standard outline. Hover: primary outline and 10% cyan state layer. Pressed and selected: 2 px primary outline and 16% cyan state layer. Focused: 2 px primary outline and distinct focus ring. Disabled: muted outline and text. State layers are separate from base surface opacity. Ensure keyboard focus is distinguishable from selection.
Motion XS/S/M/L: 100/150/200/300 ms. Prefer fades, no bounce or hover scaling. Pulse only meaningful indicators. Support reduced motion; actions must not wait for animations.

## Semantic colors
Use semantic aliases to shared cyan, blue, violet, amber, green, red and neutral families. Cyan HP above 35%, amber above 20% through 35%, red at or below 20%. No separate mana/energy resource. Durability is independent. Shield color does not introduce a new mechanic. Amber for credits and quest objectives; violet for experience; neutral for materials and durability. Rarity: common neutral, uncommon green, rare blue, epic violet, legendary amber. Do not rely on color alone for meaning.

## Iconography
Material Symbols Sharp, SVG, reference 24 px, weight 400, grade 0, default fill 0, selected fill 1 where meaningful. Sizes 12/18/24/36/48 px plus 20 px for control and section header icons (`icon.control`); optical size appropriate to rendered size where supported. Custom game-specific icons follow the same visual language; item and ability illustrations may be more detailed. Preserve upstream license notices.

Currency icon (custom, `credits_stack`): outline of three vertically stacked coins on the 24 px grid, drawn as three elliptical coin layers (top face plus two lower coin edges) with the Material Symbols weight 400 stroke (2 px at 24 px), sharp joins and no fill. It replaces the `CR` suffix wherever credits are shown.

## Validation and ownership
This repository owns design intent and tokens. Game resources should be generated from a pinned design revision; validate schema and drift in the implementation workflow. Use actual production views in an independent Godot UI showcase with mock data. Validate contrast over varied game backgrounds, layout and scaling, interaction states and reduced motion. Obtain visual product-owner approval before integrating the reference Fabricator into gameplay. Concept images are illustrative, not pixel-exact specifications.
