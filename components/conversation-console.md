# ConversationConsole

The [layout](conversation-console.layout.yaml) owns the frame width, padding, portrait slot and column gap. Derive the text width from the remaining space (320 logical px at the specified width). Use a speaker portrait or the centered [AetherionAvatar](aetherion-avatar.md). Use standard petrol framing and surface gradient, Rajdhani Semibold for the title, and monospace for the wrapped message. This is a content-sized HUD panel, not a fixed-height menu dialog; place optional responses below the text with no reserved empty space or tabs.

Transmission auto-dismisses; dialogue requires confirmation; a decision waits for selection. Click reveals the full text; mouse or number keys select responses; Enter confirms. Reduced motion reveals text immediately. Movement remains free for transmissions; interactive dialogue stops movement and combat actions. These modes and their visibility are separate from the pending multiplayer rules.

**Pending PO:** the reveal speed of 35 characters/s and five-second post-reveal delay are proposals, not approved defaults. Ownership, voting, ties and timeouts for shared multiplayer decisions remain open. Response-heavy examples still need a fit, overflow and focus check at 200% once the interaction is agreed. The [generated preview](conversation-console.svg) shows only transmission; it sets no response styling, timing or behavior.

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
