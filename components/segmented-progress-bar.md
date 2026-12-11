# SegmentedProgressBar

Reusable horizontal or vertical battery. The accepted [Bottom HUD battery layout](../gameplay/bottom-hud.layout.yaml) owns the segment count, dimensions, gap, cut and empty color. The [component layout](segmented-progress-bar.layout.yaml) references that geometry and swaps the axes for horizontal fills. Fill left to right or bottom to top respectively, including a partial final segment.

Reuse the [Bottom HUD](../gameplay/bottom-hud.md) health thresholds, critical pulse and reduced-motion behavior. XP remains static violet. The previews show [healthy horizontal fill](segmented-progress-bar.svg) and [critical vertical fill with reduced motion](segmented-progress-bar-vertical.svg).

See [UI layout workflow](../workflows/ui-layout.md). All dimensions are logical pixels.
