# Junction and profile drawings: design (2026-12-30)

Two new renderers beside the street ones. The shared wiring is in: `ConfigEntry` has `config` (top-down), `section` (a StreetConfig the cross-section view cuts) and `profile`; `entryForView()` in `state.ts` hands each view its own; `diffEntries()` sends pairs to `diffStreets`, `diffJunctions` or `diffProfiles`; the stage registers `intersection-plan` and `profile`. An intersection page's views are `{ id: 'plan', label: 'Top down', kind: 'intersection-plan' }` first, then `{ id: 'section', label: 'Cross-section', kind: 'cross-section' }`.

## Rules for both (from `.claude/rules/pattern-viewer.md`, which holds the reasons)

- Data in feet, never hand-drawn artwork. Pure functions compile a config to shapes; the Svelte component only draws them. All SVG, prerendered; markup identical at build time and in the browser (no random, clock or DOM; seeds from `seedOf(id)`; ids prefixed with `$props.id()`).
- Lay out in real pixels from a ResizeObserver-measured box, with a sensible size before mount. Natural height from width in normal view, fitted to the box in full view.
- Reuse `src/lib/viewer/art/` (vehicles, people, trees, signs from above, arrows, bike symbols, text measuring) and the `--pvx-*` tokens. The three drawing styles, dark, high contrast and Simplified view all come from CSS on one markup: read "Drawing styles" at the end of the rule file and how the Plan renderer does it. No fixed hex. The same thing looks the same as on the street pages.
- Annotations: labels, dimensions, changes. "What changed" compares with the rung below: amber highlight plus numbered callouts, and the diff's list text in the house wording ("Added: ...", "10 ft to 15 ft").
- Labels at least 12 px at any width, never overlapping each other, never cut off. At 375 px drop the less important ones by a priority number rather than shrinking.
- Color never carries meaning alone. `role="img"`, `aria-label`, `aria-describedby` as the Plan renderer does.
- Right-hand traffic by default.

## Junctions (`src/lib/viewer/junction/`, `PatternViewerJunction.svelte`)

One renderer, one scene of typed shapes in feet (x east, y south, origin at the junction's center), three ways to make a scene:

1. **Legs:** three or four legs at any compass bearing, each a list of ordinary `Segment`s, so widths match the street pages. Corners with a radius per corner (curb line, sidewalk wrapping round), marked or unmarked crosswalks per leg (setback, width, raised, high-visibility bars or two lines), refuge islands, curb extensions, stop and yield lines and signs, signals (with bike and pedestrian heads), raised junction, continuous sidewalk (and bike lane) across a leg, conflict markings, turn lanes, bike boxes. **Protected corners:** corner island, set-back bike crossing beside the crosswalk, waiting space, pedestrian island, optional truck apron.
2. **Circles:** one-lane, two-lane, mini (island drivable) and turbo (spiral lanes with raised dividers) roundabouts: inscribed diameter, circulating width, truck apron, central island, splitter islands, entries that bend in, crosswalks set back and raised, a separate one-way bike path round the outside with its crossings, yield lines on the circle and, where asked, at the bike crossing for either side. A bikeway that passes under the whole thing (roadway raised) as a variant.
3. **Layouts:** big ones too wide for legs: roadways as ribbons along a centerline of points with rounded bends (lane lists, tapers), islands as polygons, crossovers and loons, signals, circles from kind 2 placed at ramp ends, bridge and underneath levels with a drawing order, distance breaks (a zigzag with the real distance written) so a 660 ft gap needn't be drawn at full length, and **movement paths**: a numbered arrow line for a rerouted turn, step by step.

Also: a few cars, people walking and people biking placed where the pattern puts them, showing who waits for whom (seeded, sparse, never in conflict). Computed dimensions worth showing: crossing distance on each leg, corner radius, diameter, setbacks. The compiler returns named `parts` (id, label, size, anchor) from what it really drew, and `diffJunctions` compares those, so the list can't disagree with the drawing. Layout configs may name their own parts.

## Profiles (`src/lib/viewer/profile/`, `PatternViewerProfile.svelte`)

A side view along a walking and biking path that goes under or over a road, water or rail line: original ground line, the path's line with ramps and landings (slope written on each), the road deck or roadbed cut across with its strips and vehicles in end view (reuse the section's art), structure depth, headroom, railings, people walking and biking to scale, how far the path and the road each move from ground level, ramp lengths. Vertical and horizontal scales stay equal unless the ramps don't fit; then shorten the flat and ramp stretches with a break mark and the real length written, never stretch the heights. Computed: total climb for a person, and ramp length.
