# Minimap

Upper right. The [layout](minimap.layout.yaml) defines the square map inset, padding, cuts and outline; the outer size is the inset plus both sides of padding. No title, footer or key hint. Use a 160 × 160 logical pixel map inset (176 × 176 outer frame with existing padding). Fill the square inset with the existing 6:5 render using centered aspect-preserving cropping, without stretching or changing the underlying map camera coverage. Project markers consistently into the cropped render bounds and clip outside the inset. Preserve the local player and quest markers, Fog of War and world map behavior.

Show same-instance allies on the minimap and world map as small petrol diamonds, consistent with ally identification in Aetherion #87 and smaller than the local marker. Replace the diamond with a recognizable SYSTEM FAILURE symbol when downed. Ally markers are visible independently of Fog of War, without revealing terrain. Hide ally markers offline; no ally names, health, direction indicators or screen-edge markers. Other-instance markers remain deferred to Aetherion #115. The [preview](minimap.svg) uses schematic terrain and representative marker artwork, not production assets or positions.

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
