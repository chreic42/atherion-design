# Inventory UI

Inventory manages collected items and resources, not equipped hardware. It reuses the Fabricator dialog styling and shared components: Dialog, Tab Control, Backpack Grid, Item Slot and Icon Button. No equipment paperdoll, character attributes, filters, equipment comparison or equip/unequip actions.

## Structure

- Dialog title shoulder: Backpack icon and "Inventory". Close shoulder: standard close Icon Button only. ESC closes.
- Fixed dialog width `{layout.dialogWidth}`. Dimensions stay stable across selections and tab changes.

## Tabs

| Tab | Contents |
| --- | --- |
| Backpack | Collected items. 24 slots in a 6 × 4 grid. |
| Materials | Automatically stacked crafting and upgrade materials; no backpack slots consumed. Empty for now. |
| Quest Items | Quest items; no inventory capacity limit. Empty for now. |

Credits (resource amount) sit right-aligned in the free end of the tab row, below the close button. All tabs share one page area sized to the Backpack content. Materials and Quest Items stay completely empty for now.

## Backpack

- Left: Backpack Grid without a heading or icon; a right-aligned row above the grid shows occupied / total slots and a ghost Sort Icon Button.
- Right, separated by a vertical divider: selected item details with icon (rarity-colored), name (rarity-colored, emphasized with semibold heading font at `{font.size.headlineMedium}`), rarity and category, attribute rows and sale value. Without a selection, show a short hint centered horizontally and vertically in the details area. Overflowing details scroll inside the column instead of growing the dialog.
- Clicking a slot selects it; clicking the selected slot clears the selection. Slots are rarity-neutral (see the Item Slot component).

## Deferred

- Sorting, drag-and-drop rearrangement and dropping items need host-authoritative inventory operations. The Sort button stays disabled until they are implemented.
- Chip and firmware representation and hardware compatibility follow the [Equipment system](equipment-system.md) once hardware replaces the current equipment. Chip and firmware configuration is available only at the engineer; salvage only at KAI-7.
