# Combat HUD

![Combat HUD concept](./combat-hud.png)

Retain the existing petrol HUD style and isometric gameplay perspective. Remove mana, skill points and the Resonance Matrix indicator.

## Layout

- Top center: target information when a target is active.
- Top right: minimap and quest tracker below it.
- Bottom left: abstract Operator/Aetherion communication display without revealing the Operator's identity.
- Bottom center: health bar, one healing kit slot to the left of the action bar, and the action bar.
- Bottom right: character level and XP progress.

## Action bar

| Left | Center | Right |
| --- | --- | --- |
| Q – Overhead Strike | Space – Dodge | LMB – Standard Attack |
| W – Stomp | | RMB – Resonance Strike |
| E – Plasma Overload | | |

Display the groups horizontally in the order Q, W, E, Space, LMB, RMB, separated by small gaps. Use consistent icon sizes and a subtle ultimate highlight for Plasma Overload. Display remaining cooldowns and dim unavailable abilities. Locked abilities are shown dimmed with a lock.

Show actual configured key bindings rather than hard-coded labels. The single healing kit slot displays its available count, uses Tab by default, shows remaining cooldown and dims when unavailable. See [Maintenance](maintenance.md) for healing kit rules. Retain health warnings at 35% and 20%. Show the hardware condition warning icon below 75% as defined in Maintenance; no permanent condition bar.

## Preview limitations

The concept image is a layout reference, not a gameplay screenshot. F1/F2 healing slots, the Operator portrait and third-person camera are incorrect; use the single Tab healing kit slot, abstract communication display and existing isometric camera instead. Example health, XP and level values are illustrative.
