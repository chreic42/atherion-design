# Inventory UI

Inventory manages equipment, collected items and resources using shared UI components. No paperdoll or separate equipment dialog.

## Structure

- Dialog title shoulder: Backpack icon and "Inventory". Close shoulder: standard close Icon Button only. ESC closes.
- Fixed dialog width `{layout.dialogWidth}`. Dimensions stay stable across selections and tab changes.

## Tabs

| Tab | Contents |
| --- | --- |
| Backpack | Uninstalled chips. 24 slots in a 6 × 4 grid. |
| Materials | Automatically stacked Scrap; no backpack slots consumed. |
| Quest Items | Quest items; no inventory capacity limit. |

Credits (resource amount) sit right-aligned in the free end of the tab row, below the close button. All tabs share one page area sized to the Backpack content. Materials shows Scrap; Quest Items shows collected quest items, or an empty state when none exist.

## Backpack

Left: six vertical equipment slots. Right: existing 6 × 4 backpack grid. Empty equipment slots show grey component shapes; occupied slots and backpack chips show generation color and Roman revision. Use tooltips for attributes; no detail panel, equip buttons, drag highlighting or dimming.

Drag and drop to equip, unequip, move or swap. Reject incompatible destinations and cancel outside the inventory. Operations are atomic and host-authoritative; preserve slot positions across save/load. Sorting and dropping items remain separate scope.

Final rendered reference remains pending; the accepted prototype defines current behavior.
