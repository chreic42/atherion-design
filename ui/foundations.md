# Aetherion UI Foundations v1.0

Approved design direction. [Design tokens](../tokens/aetherion.tokens.json) are the authoritative numeric values. Material Design 3 is the conceptual basis, adapted to a technical sci-fi game; this is not a claim of full Material compliance.

## Visual language
Deep Cyan / Abyss. Dark petrol surfaces, restrained cyan highlights, normal title casing, no decorative double slashes. No rounded corners. Use 45-degree cuts: XS 2 px for small details, S 4 px for controls and slots, M 8 px for panels and dialogs. No regular L cut.

Fill the entire clipped surface with a diagonal gradient from #102B34 (top left) to #050C10 (bottom right). Dialog background surfaces use a constant 85% opacity (`surface.dialogOpacity`); all other surfaces such as panels, tab pages, slots and buttons keep 75% (`surface.opacity`). All full-screen modal backdrops (dialogs, menus, System Failure) share one backdrop: the solid `surface.gradientEnd` color at 79% opacity (`surface.backdropOpacity`); while co-op revival keeps the world visible, the System Failure backdrop drops to 40% of that value. No alpha gradient. Text, icons and borders do not inherit surface opacity. Borders have an independent directional gradient; use 1 px standard and 2 px active. Glow is a separate restrained effect (25% intensity, `surface.glowIntensity`); the outer dialog glow is subtler (12%, `surface.dialogGlowIntensity`) but remains visible. Calibrate glow visually in Godot.

## Typography and layout
Rajdhani Semibold 600 for headings; Inter Regular 400 for body, Medium 500 for controls and values. Font sizes in tokens are initial reference sizes pending visual validation. Dialogs keep a fixed size and position across tabs and interaction states; reserve space for optional status and warning messages instead of resizing. Surface opacity applies to each surface background fill itself, never to its content, and is never inherited from a parent (no parent modulate or fade at rest).

### Layout grid
All layout dimensions follow an 8 px base grid with a 4 px subgrid. Spacing scale (`spacing.*`): 4, 8, 16, 24, 32, 48, 64 px; prefer these values and use 4 px only for fine adjustments. Components reference spacing and layout tokens instead of hardcoded values; when a value is missing, add a shared token rather than a component-specific number.

| Property | Value | Token |
|---|---|---|
| Dialog padding / column gap | 24 px | `layout.dialogPadding`, `layout.columnGap` |
| Panel padding / section gap | 16 px | `layout.panelPadding`, `layout.sectionGap` |
| Inset panel padding | 16 × 8 px | `layout.insetPaddingX`, `layout.insetPaddingY` |
| Component gap | 8 px | `layout.componentGap` |
| Item slot / slot gap | 64 / 8 px | `layout.slotSize`, `layout.slotGap` |
| Button and tab height | 40 px | `layout.buttonHeight`, `layout.tabHeight` |
| Icon button | 40 × 40 px | `layout.buttonHeight` |
| Dialog shoulder height / inactive tab recess | 24 / 4 px | `layout.dialogShoulderHeight`, `layout.tabRecess` |
| Leading control icon inset | 8 px | `layout.controlIconInset` |
| Control icon-to-label gap | 8 px | `layout.iconGap` |
| Section header icon / gap | 24 / 8 px | `icon.control`, `layout.iconGap` |
| Dialog title icon / gap | 32 / 8 px | `icon.title`, `layout.titleIconGap` |
| Resource amount icon / gap | 16 / 4 px | `icon.resource`, `layout.resourceIconGap` |
| Text-only button horizontal padding | 16 px | `layout.buttonPaddingX` |
| Text-only tab horizontal padding | 24 px | `layout.tabPaddingX` |

A 40 px control with a 24 px leading icon therefore has exactly 8 px above, below and left of the icon and 8 px between icon and label. The leading inset applies only to controls with a leading icon; text-only controls keep symmetric horizontal padding.

Exempt from the layout grid: typography (font sizes, line heights, baselines), border widths, icon stroke widths, glow effects, 45-degree cut sizes and optical corrections within icons. Vertical centering of text may produce non-grid offsets. Reference 1920 × 1080; validate smaller resolutions, ultrawide and UI scaling.

## Interaction
Interactive controls keep five technical states (Normal, Hover, Pressed, Focused, Disabled) but use four visual appearances:

| Appearance | States | Visual |
|---|---|---|
| Normal | Normal | Standard outline, variant surface. |
| Hover | Hover | Primary outline and 10% cyan state layer. |
| Pressed / Focused | Pressed, Focused | 2 px primary outline, 16% cyan state layer, primary icon color. |
| Disabled | Disabled | Muted outline, text and icon. |

Focused uses exactly the Pressed appearance: no additional focus ring, focus outline or focus glow. The focus appearance replaces the current state style instead of being drawn on top of it, so a focused control looks identical to Pressed even while it is also hovered or pressed. Keyboard and controller focus stays visible through this appearance; mouse interaction does not leave controls highlighted merely because they retain technical focus (focus is shown only when it was moved by keyboard or controller). This applies to buttons, icon buttons, tabs, selects, toggles and item slots. Persistent selection (selected tab, selected item slot, checked options) is a separate state with its own treatment and is never expressed through the focus appearance. State layers are separate from base surface opacity.
Motion XS/S/M/L: 100/150/200/300 ms. Prefer fades, no bounce or hover scaling. Pulse only meaningful indicators. Support reduced motion; actions must not wait for animations.

## Semantic colors
Use semantic aliases to shared cyan, blue, violet, amber, green, red and neutral families. Cyan HP above 35%, amber above 20% through 35%, red at or below 20%. No separate mana/energy resource. Durability is independent. Shield color does not introduce a new mechanic. Durability uses the same threshold scale as HP (cyan above 35%, amber above 20% through 35%, red at or below 20%) in progress bars and status indicators. Amber for credits and quest objectives; violet for experience; blue for shield; muted blue-grey for salvage parts; neutral for materials. Rarity: common neutral, uncommon green, rare blue, epic violet, legendary amber. Do not rely on color alone for meaning.

## Iconography
Material Symbols Sharp, SVG, reference 24 px, weight 400, grade 0, default fill 0, selected fill 1 where meaningful. Optical size appropriate to rendered size where supported. Custom game-specific icons follow the same visual language; item and ability illustrations may be more detailed. Preserve upstream license notices.

| Usage | Size | Token |
|---|---|---|
| Small / resource icon | 16 px | `icon.size.s`, `icon.resource` |
| Standard control icon (buttons, tabs, section headers) | 24 px | `icon.size.m`, `icon.control` |
| Dialog title icon | 32 px | `icon.size.l`, `icon.title` |
| Large icon (item slot content) | 48 px | `icon.size.xl` |

Custom design-system icons are canonical assets in [`ui/icons`](icons/) (24 × 24 viewBox, white stroke tinted at runtime, no fill). The game consumes them through the pinned design-revision sync; do not maintain independent copies. Approved item icons are canonical assets in [`ui/icons/items`](icons/items/) (128 × 128 viewBox, light stroke tinted with the item rarity color at runtime, no fill): `chip.svg` represents component chips as an electronic IC with a chamfered corner and core, distinct from the Salvage Parts resource icon. The game sync copies them into its item icon folder; item icons not yet listed here remain game-owned until they are approved.

- Credits (`credits_stack.svg`): outline of three vertically stacked coins, drawn as three evenly spaced elliptical coin layers (top face plus two lower coin edges) with the Material Symbols weight 400 stroke (2 px at 24 px), sharp joins. The visible stack matches the Salvage Parts icon's height, including the stroke. Used for the credits resource and, at control size and color, for the Sell action.
- Salvage Parts (`salvage_parts.svg`, variant D1a): minimalist microchip with a centered 12 × 12 unit square body, two pins on each side, no internal details, 2 px stroke with rounded caps and joins. It represents the resource only; the Salvage action keeps its own icon.

## Validation and ownership
This repository owns design intent and tokens. Game resources should be generated from a pinned design revision; validate schema and drift in the implementation workflow. Use actual production views in an independent Godot UI showcase with mock data. Validate contrast over varied game backgrounds, layout and scaling, interaction states and reduced motion.

The UI Showcase opens at 1920 ? 1080 with a 150% UI scale. 1920 ? 1080 at 150% is the reference for visual design reviews and the primary screenshot baseline. Available UI scales are 100, 125, 150, 175 and 200%; additional captures cover 1280 ? 720, 2560 ? 1440, 3440 ? 1440 (ultrawide), 100% and 200% and representative backgrounds. Showcase scaling multiplies the fit to the 1920 ? 1080 reference; all tokens remain logical px and the 8 px / 4 px grid is unchanged. Obtain visual product-owner approval before integrating the reference Fabricator into gameplay. Concept images are illustrative, not pixel-exact specifications.
