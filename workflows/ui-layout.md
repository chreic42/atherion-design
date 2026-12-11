# UI layout specification workflow

Approved direction. Applies to new and revised UI layouts; migrate existing views incrementally.

- `<view>.md`: behavior, states, accessibility and requirements.
- `<view>.layout.yaml`: authoritative component hierarchy, logical sizes, padding, gaps, alignment, anchors, cuts and token references.
- `<view>.svg`: deterministic, scale-accurate preview generated from layout and tokens; never independently edited.
- `<view>.png`: optional illustrative game-context concept, not a geometry source.

Use the existing 1920 × 1080 reference, 8 px grid and 4 px subgrid. Resolve shared token references from tokens/aetherion.tokens.json; use XS/S/M cuts rather than arbitrary corner radii. Reuse component specifications. Add shared tokens for missing reusable values. Derive container dimensions from children, padding and gaps unless an explicit constraint is required. Specify sizing mode, alignment, anchors, overflow, text metrics and state-dependent geometry wherever needed for unambiguous layout. Preserve stable geometry across states. Do not infer measurements from concept images.

Keep YAML small and declarative, independent of Godot. Do not build a general-purpose UI language or runtime layout engine. Start with Bottom HUD; agree the minimal schema and missing dimensions before declaring the layout approved. Generate SVG from the same resolved values and validate against the production showcase. A schematic preview may omit game art but must identify placeholders. Validate scaling and actual font metrics in Godot.

Workflow: concept → layout specification → deterministic preview → PO approval → implementation → showcase and regression validation. Resolve contradictions explicitly; do not silently override behavior or tokens. Tickets link to the authoritative files. Keep #123 scope unchanged; the upgrade matrix belongs to #127.
