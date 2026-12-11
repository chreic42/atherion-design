# ConversationConsole

Use the shared portrait slot, AetherionAvatar, petrol surfaces, Rajdhani speaker title and wrapped monospace message. No tabs or empty reserved response area.

## Presentation

- Transmission: existing 464 logical px upper-left panel; replaces Group HUD and hides Encounter HUD. Other HUD elements remain visible. Movement and combat remain available.
- Dialogue and Decision: centered modal, preferred width 640 logical px, standard dialog shoulders and dimmed world. Hide all other gameplay HUD elements for participating players. Block their movement and combat; do not pause the world.
- Keep the 96 px portrait; place text and optional responses to its right. Content-sized height. Dialogue uses Continue; Decision uses vertically stacked numbered answers below the message. Responses appear after reveal. No automatic choice or deadline.
- Respect viewport margins and supported UI scales; validate wrapping, overflow and keyboard focus before implementation approval.

## Interaction and timing

- Default reveal speed: 25 characters/s, centrally configurable. Reduced motion reveals immediately.
- Transmission auto-dismisses after sufficient reading time: at least five seconds after reveal, longer for long messages. Queue successive messages with a short configurable gap (initially one second).
- Click or confirmation during reveal completes text; subsequent confirmation advances Dialogue. Enter confirms; mouse or number keys select Decision responses.
- ESC dismisses Transmission or exits optional NPC conversations; mandatory story conversations and decisions cannot be aborted.

## Multiplayer

Personal scope affects only the initiating player. Group scope presents the same conversation to all group members; the initiating player controls advancement and choices, with synchronized results. No voting. Host validates shared progression. Proposed disconnect fallback: host takes control; confirm during validation.

## Future voice and avatar

Prepare optional localized audio per message. Without audio use the default reveal speed; with audio coordinate reveal and dismissal with playback. Full English and potentially German voice acting is deferred until shortly before Early Access; no runtime AI dependency. Preserve existing avatar animation, including alternating bright/dark ring segments and pulsing. Advanced emotional expression is deferred (#132).

See [layout](conversation-console.layout.yaml) and [UI layout workflow](../workflows/ui-layout.md). The existing [transmission preview](conversation-console.svg) remains valid; modal deterministic previews and responsive validation are pending.
