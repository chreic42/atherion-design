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

Left: Character Stats. Center: six vertical equipment slots. Right: existing 6 × 4 backpack grid. Empty equipment slots show grey component shapes; occupied slots and backpack chips show generation color and Roman revision. Use tooltips for attributes; no detail panel, equip buttons, drag highlighting or dimming.

Drag and drop to equip, unequip, move or swap. Center the drag preview under the cursor at all supported UI scales. Double-click a backpack chip to equip or swap it; double-click an equipped chip to unequip if space is available. Reject incompatible destinations and cancel outside the inventory. Operations are atomic and host-authoritative; preserve slot positions across save/load. Sorting and dropping items remain separate scope.

## Character Stats

Show effective total maximum Health, Armor, Damage, Critical Chance (%), Health Regeneration (% of maximum HP/s), and Movement Speed (m/s), including level, equipped chips and firmware. Update immediately after confirmed equipment changes. Left-align labels and right-align values. No paperdoll, bars, extra panel frames or footer. Use vertical separators, existing detailed chip artwork, tabs and Credits. Preserve the 6 × 4 grid and validate the dialog at 100–200% UI scaling.

![Approved conceptual inventory reference](inventory-stats.png)

Written requirements take precedence over the illustrative image; retain existing chip artwork and shared UI styling.
