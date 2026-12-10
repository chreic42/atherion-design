# Fabricator UI

Hannes provides Sell, Salvage and Repair services. Hardware upgrades belong to the Engineer. Equipment management belongs to Inventory.

## Layout

- Compact centered dialog using the shared UI foundations and components. Fixed width (`layout.dialogWidth`) and height; size and position stay identical across tabs, filters, selections, empty and waiting states.
- Header: icon and title in the left dialog shoulder, standard square IconButton with a 24 px close icon centered in the right shoulder. Shoulder width follows button size plus twice the dialog padding; shoulder geometry and equal heights stay unchanged. No status or actions in the title area.
- Status row below the title: credits and salvage parts on the left; durability and the adjacent Repair all button including cost on the right (shared button style).
- Durability: cyan above 35%, amber above 20% through 35%, red at or below 20%.
- Shared tab control with left-aligned Sell and Salvage tabs; the selected tab and the content page form one surface.
- Left (dominant): shared Inventory backpack component, 24 square 64 px slots with 8 px gap in a 6 × 4 grid, occupied slot count. No pagination.
- Right (narrower action column filling the remaining width): rarity filter and vertically arranged single and bulk action buttons for the active tab. Expected proceeds are shown as trailing values inside these buttons; no separate proceeds panels. Sell, Sell all, Salvage and Salvage all all use the Standard button variant with equal visual priority; the Fabricator has no Primary action.
- Bottom of the page: reserved single-line status area for warnings and host messages; empty when there is nothing to report, never collapsing.
- No paperdoll, equipment actions, weapon slots, character statistics or permanent item details. Use shared item tooltips.

## Actions

- Sell / Sell all: exchange eligible items for credits.
- Salvage / Salvage all: irreversibly convert eligible items into salvage parts.
- Bulk actions apply to all eligible items matching the active filter. Show affected counts and proceeds (inside the action buttons) before execution.
- Repair all: repair hardware; show cost on the status row button.
- Disable unavailable actions. Exclude quest items, installed chips and registered firmware.
- Buyback is a possible future extension, not part of the current scope.

Stackable materials belong in the Inventory Materials tab, not the backpack. Exact prices, salvage yields and repair costs remain open.

## Visual reference

![Fabricator layout reference](./fabricator.ui.png)

The image is a layout reference only and predates the dialog shoulders, page tabs and in-button proceeds. Use square slots, restrained glow, 85% dialog background opacity, compact dimensions and proceeds as trailing values of the single and bulk action buttons. Omit decorative dividers and placeholder materials. The written specification and design tokens take precedence. Follow [UI foundations](../ui/foundations.md) and [components](../ui/components.md).
