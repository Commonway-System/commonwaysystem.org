# Viewer inputs, second round: brief for researchers (2026-12-30)

Read `BRIEF.md` in this folder first. Its Rules, "When a column has no direct equivalent", Labels and Output format all apply here. This file replaces its street list, gaps and file names. `dutch.md`, `baseline.md` and the others beside it show finished examples.

Write one file per task: `<group>/<column>.md` in this folder. Columns: `baseline` (US federal and state), `nacto`, `complete-streets` (US city guides, labeled as such), `dutch`, `commonway`.

**Start from what exists.** Each pattern's notes (`docs/review/patterns/notes/<ID>.md`, or `docs/review/collectors/`) already have a "Drawing inputs" section 4, often with widths marked TYPICAL. Your job is to replace the TYPICAL ones with a real source, and to find ONE real street or standard drawing with a complete cross-section for your column. Don't repeat what the notes already source; point to it.

**Scope: only what a drawing needs.** Strips edge to edge with widths, speed, surface, crossing, and the objects that make this street recognizable. Not the evidence for the pattern.

## Groups

| Group | Patterns (page under `src/routes/patterns/`) | What the drawing must show |
|---|---|---|
| `transit` | ART-ATR-04 Arterial Transit; ART-BLV-02 Boulevard (all but Commonway, which is drawn in `src/lib/data/street-configs/art-blv-02.ts`); LOC-DEF-01 Default Local (same, `loc-def-01.ts`). Collector Transit COL-CTR-05 is already researched: only confirm the section 4.1 widths for your column at their source. | Center transit lanes, separators, platforms (width, length, height) and the station crossing; a Boulevard's side lanes and side medians; an ordinary local street |
| `shared` | LOC-LSW-06 Living Street; LOC-ALY-02 Alley; LOC-FES-08 Festival Street; LOC-PED-09 Pedestrian Street; LOC-SCH-11 School Street; LOC-CDS-03 Cul-de-sac | Shared zone, clear walking path and its edge, parking and planting bays; alley drain and clear width; stalls, fire lane and closure posts; school barrier and sign; turning circle diameter, island, roadway and the path through the end |
| `paths` | LOC-SUP-13 Shared-Use Path; ART-SCB-03 Scenic Highway; ART-PKY-07 Parkway. COL-BHG-04 Bike Highway, COL-MUT-06 Multi-Use Trail and COL-FTM-02 Rural Collector are already researched: only fill their TYPICAL widths and confirm the sourced ones for your column. | Path, shoulders, verge, ditch, swale; markings; how a road crosses the path; rumble strip; Parkway's median, lanes, shoulders and roadside |
| `freeways` | FRE-DEF-01 Default Freeway; FRE-EXP-02 Expressway; FRE-BLT-03 Beltway; FRE-FTR-04 Freeway-scale Transit | Lanes, inside and outside shoulders, median width and barrier, clear zone, sound wall, right of way, speed; for transit, the track or busway envelope, platform, fences and barriers |

Budget: about 45 tool calls. Final report back: under 150 words.
