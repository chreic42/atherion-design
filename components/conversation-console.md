# Communication & Dialogue HUD

Current migration scope for aetherion#130, confirmed in PO review: reusable presentation for Operator, Aetherion, quest givers and other NPCs. This replaces the earlier portrait, modal-shoulder and transmission-timing proposals. No story or quest progression changes.

## Shared appearance

- Use the Bottom HUD / Minimap / Quest Tracker petrol gradient at `surface.opacity`, `color.outline`, `border.standard` and `cut.m`. No bevel, decorative separator, inner frame or outer glow.
- Compact wrapped Rajdhani SemiBold speaker header (`font.size.titleMedium`), Inter Regular message (`font.size.bodyMedium`), `color.text`. Optional three-bar communication signal in `color.outline`.
- Padding and gaps come from the [layout](conversation-console.layout.yaml). Height follows actual wrapped content, with no minimum portrait height or empty response area. No portraits now; a portrait can be introduced later by extending this component, not by reserving space.
- Both modes share the same content component and surface. Interactive responses use shared Standard buttons, vertically stacked, wrapped labels and normal keyboard/controller focus states.
- Fixed default widths are 544 px for passive communication and 640 px for interactive dialogue. At smaller logical viewport widths, use `min(defaultWidth, viewportWidth - 2 * margin)`. Speaker names, revealed message text and response options never change panel width; wrap them within the available content width. Only content height adapts.
- The layout file is the geometry authority. Generated SVG samples are schematic; actual font metrics and wrapping come from Godot.

## Passive communication

- Retain the current production top-left origin (16, 16) and fixed default width 544 px, responsively clamped to viewport margins. The top edge stays fixed during reveal and message replacement; additional lines grow downward.
- Speaker name or identifier and message only. Operator and Aetherion are speaker presets; Aetherion is not instantiated or contacted in Act 1.
- Preserve existing lifecycle: grapheme-safe reveal at 0.045 seconds per character by default, blinking cursor at 0.48 seconds, 2.5 seconds after reveal, then 0.3-second fade. Existing configuration and completion signal remain supported. Manual completion remains available to callers.
- Passive communication never requires input and passes pointer/wheel events to gameplay. Successive passive messages still replace the current message outside interactive dialogue.
- While interactive dialogue is open, freeze and hide any existing passive transmission and defer newly received passive messages in FIFO order. Resume the interrupted transmission afterwards, then drain deferred messages with the unchanged per-message lifecycle; no added inter-message gap.
- Replace Group HUD and hide Encounter HUD while a passive transmission is visible. Other HUD elements remain available. No movement/combat block.
- Extremely long passive messages can exceed viewport height: do not silently truncate or change timing. Splitting such messages and consolidated overflow review remain follow-up work.

## Interactive dialogue

- Horizontally centered modal panel, fixed default width 640 px, responsively clamped to viewport margins. Center vertically on opening, then retain that top edge throughout dialogue progression and response changes; height grows downward. Clamp height to the remaining space below that edge and scroll overflow. A viewport resize may re-establish centered placement. Same compact chamfered surface as passive mode; no dialog shoulders or portrait.
- Show speaker, complete dialogue text and one or more caller-provided response buttons immediately. No timeout, automatic choice or auto-dismiss. Accept, decline, ask, continue and end are response intents, not built-in quest operations.
- A response closes the current presentation and emits its stable identifier once. A caller may synchronously present the next message. End conversation is an explicit supplied response; ESC and backdrop clicks do not choose or dismiss anything.
- Focus the first response on opening; standard Tab/arrow navigation and confirmation select a focused response. Keep focus inside the modal. Long content/response lists scroll within the available viewport height.
- Dim the world with the existing gameplay modal backdrop and temporarily hide the gameplay HUD. Block local movement/combat, including polled ability/healing commands and pending local movement/attack actions, without pausing the world or changing scripted-control state.
- Restore the previous focus and HUD visibility when the dialogue ends; resume passive messages only after the response handler has had a chance to present the next dialogue.

## Scope and deferred work

This is a local presentation API, not a dialogue engine. Placeholder Operator/Aetherion presets contain identity and signal visibility only, not story content. NPC/quest integration, quest validation, group conversation synchronization, host-authoritative outcomes, disconnect ownership, voice/audio and avatar animation are deferred. Existing NPC quest interactions remain unchanged.

The older #130 acceptance items for changed reveal/reading timing, reduced-motion reveal, numeric shortcuts, portraits, synchronized Group scope and audio are not part of this migration. They must not be inferred from these previews. Final visual review, runtime overflow/focus checks and comprehensive testing follow the overall HUD migration; no screenshot baseline promotion yet.

Previews: [passive](conversation-console.svg), [interactive](conversation-console-dialogue.svg), [passive HUD placement](../gameplay/hud-layout-conversation.svg). See [UI layout workflow](../workflows/ui-layout.md).
