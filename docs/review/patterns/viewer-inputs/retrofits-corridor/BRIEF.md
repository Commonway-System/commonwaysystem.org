# Corridor retrofit drawings: brief (2026-12-30)

`docs/decisions.md` wins over everything here. Then the page's own text. Read `.claude/rules/pattern-viewer.md` (long: search it) and the comments in `src/lib/viewer/types.ts` first. Copy the shape of `src/lib/data/street-configs/rft-cdr-01.ts`.

## Settled with Kevin, 2026-12-30

- Where a retrofit has a real paint stage, a switch: facet `stage`, label "After", options `first` "First step" and `finished` "Finished street", default `finished`. It applies to `after` only. Give `first` no advice rating; its description says it is temporary.
- The road diet drawing already online is redrawn in this batch.
- The three protected bike lane pages (07, 08, 09) and the road diet (01) share one 40 ft street, curb to curb, and one finished street. No curbs move.
- Bridges: a typical Collector bridge with a real deck, railings and water below. Missoula's figures stay in the page text.
- Five-plus lanes: a switch, five lanes to a Default Arterial and seven lanes to a Boulevard.
- One-way conversion: a switch, Downtown Thoroughfare (default) or Main Street.
- Parking reallocation: a switch between bike lanes, a bus lane and a parklet.
- Transit lanes: side lanes first then center lanes on an Arterial, and a Collector version too.

## The shared 40 ft street: `src/lib/data/street-configs/_retrofit-40.ts` (builder B writes it, exports helpers)

5 ft sidewalks outside it, lawns as in rft-cdr-01 unless parking is drawn (then buildings).
- Finished: `bk-l` 7 | `bf-l` 3 | `ln-l` 10 | `ln-r` 10 | `bf-r` 3 | `bk-r` 7 = 40. The 3 ft strip is a continuous concrete curb: `buffer`, `level: 'sidewalk'`, `surface: 'concrete'`, label "Concrete curb". No turn lane.
- First step for 07, 08, 09: the same widths, with a painted buffer and bendable posts (`bollard`, spacing 10, label "Bendable post"). Bendable posts only mark the edge and don't stop a car.
- Text: paint or posts are a temporary step; the Commonway System accepts them only up to 25 mph and 3,000 vehicles a day. Above that, go straight to the curb. The finished street is a 30 mph Collector. An Arterial needs a raised median, which doesn't fit in 40 ft.

## Each page

| Page | Before | After |
|---|---|---|
| 01 road diet | as online: four 10 ft lanes | `first`: today's After (5 ft painted lanes, center turn lane), said to be temporary; `finished`: the shared street. Keep cite [4] for what FHWA gives |
| 07 narrow the lanes | two 12 ft lanes, two 8 ft paved shoulders | shared, both stages |
| 08 remove lanes | four 10 ft lanes. Say one lane goes in each direction | shared, both stages |
| 09 cut parking | two 12 ft lanes, 8 ft parking both sides | shared, both stages. Say parking on one side doesn't fit in 40 ft (7+3+7+3+8+10+10 = 48) |
| 05 parking | the same before as 09 | facet `use`: `bikes` (default, finished shared street), `bus` (one 12 ft bus lane against the curb, two 10 ft lanes, 8 ft parking kept on the other side = 40; bus lane in the direction that loses more time), `parklet` (a wooden-deck-like platform in two parking spaces; posted 25 mph or less and measured; solid barrier such as planters at the end facing traffic, wheel stops, reflective posts, 2 ft or whatever `docs/decisions.md` says from traffic; both lanes and other parking stay). No `stage` here; say which start as trials |
| 03 lane diet | 62 ft: four 12 ft lanes and a 14 ft center turn lane, 5 ft sidewalks at the curb | `first`: four 10 ft lanes, 12 ft turn lane, 5 ft painted buffer each side. `finished`: four 10 ft lanes, 10 ft raised median, 6 ft planted strip each side = 62. Say plainly: 12 ft is freed, not enough for protected bike lanes both sides (20 ft with their curbs); for those a lane must go (link nothing, name the page). Lane count unchanged |
| 02 five-plus | facet `road`. `five` (default): five 12 ft lanes = 60 ft (middle one a turn lane), 8 ft sidewalks. `seven`: seven 12 ft lanes = 84 ft, plus 6 ft sidewalks and 16 ft grass each side = 128 | `five` `finished`: 7 ft raised bike lane, 4 ft planted strip, 11 ft lane, 3 ft drivable edge, 10 ft median, mirrored = 60 (default arterial's 35 mph). `five` `first`: 11 ft lanes, 12 ft center turn lane, 7 ft bike lanes, 6 ft buffers with a movable concrete barrier = 60 (this road is too fast and busy for paint alone). `seven` `finished`: import `multiwayBoulevard` (128 ft); curbs move, so say this one is a full rebuild. `stage` for `seven`: finished only |
| 04 one-way | 80 ft: 10 ft walk, 4 ft planted strip, 8 ft parking, three 12 ft lanes all one way, 8 ft parking, 4, 10 | facet `street`: `downtown` = Downtown Thoroughfare with loading (`curb: loading`, 80 ft), `main` = Main Street `quiet-both` with dining on (80 ft). Import both. `stage` `first` for `downtown` only: same 52 ft between curbs, paint, signs, posts: two 11 ft lanes, 7 ft bike lanes, 8 ft loading lane on one side, the rest buffers (at least 3 ft beside parked vehicles). The page says a short demonstration isn't realistic: respect that |
| 06 transit | facet `road`. `arterial` (default): seven 12 ft lanes = 84 (middle one a turn lane), 8 ft walk and 7 ft planted strip each side = 114. `collector`: four 12 ft lanes, 6 ft planted strips, 6 ft walks = 72 | `arterial` `first`: outer lanes painted red for buses, two general lanes each way and the turn lane stay; no bike lanes yet, and say so. `arterial` `finished`: Arterial Transit, center, one general lane (114). `collector` `finished` only: 6 ft walk, 7 ft raised bike lane, 6 ft strip, two 10 ft general lanes, one 11 ft bus lane, 9 ft strip, 7 ft bike lane, 6 ft walk = 72; bus lane one way, in the direction that loses more time; boarding island 10 ft takes the 9 ft strip and part of the bike lane (never under 5 ft). Say buses share the lane by default; a bus lane comes from about 15 buses in the peak hour plus measured delay |
| 10 depaving | Rural Collector, paved: from `col-ftm-02` (its narrow `space: none` config, or its baseline) | the same widths with gravel lanes, no center or edge lines (nothing can be painted on gravel). No `stage`. No speed claim beyond the page's |
| 11 2+1 | see below | see below |
| 12 bridge deck | 40 ft roadway: two 12 ft lanes, two 8 ft shoulders, 5 ft walks at the edges | `first`: shared 40 ft layout with posts; `finished`: same with a concrete barrier in the 3 ft buffer. Say an engineer checks the deck can carry it. Bridge railings 54 in (4.5 ft) where people bike |
| 13 bridge replacement | narrow: two 12 ft lanes, 2 ft shoulders, no walks = 28 ft between railings | Default Collector carried across: 6 ft walk, 7 ft raised bike lane, 3 ft barrier, 10 ft lanes, mirrored = 52. No `stage` |

### 11, 2+1 road
Source: Colorado DOT report CDOT-2020-05, page ref [5] (printed pages 11 and 12, PDF pages 28 and 29), read 2026-12-30:
- Its proposed cross-section is 48 ft: 4 ft shoulder, 12 ft single lane, 6 ft median with cable barrier, two 11 ft lanes, 4 ft shoulder.
- Several two-lane roads it studied are 44 ft: 12 ft lanes, 10 ft shoulders (PDF pages 113, 131). Sweden converted roads about 42.7 ft (13 m) wide.
- Passing lanes preferably half a mile to a mile, never under a quarter mile. Opening (diverging) taper 100 ft. Closing (merging) taper 10 ft of length per mph: 550 ft at 55 mph, right lane dropped, then a second shift of the same length moves traffic over.
- The barrier runs the whole way, with permanent openings for emergency and maintenance vehicles where the passing lanes open. People walking and biking aren't covered.
Drawing: two views. `section` + `plan` as a street at a passing section, and `strip` ("Along the road", `corridor-strip`). Put them in the order that reads best (Along the road tells the story; default to it if it is clear). Before: 44 ft two-lane road. After: 48 ft, the extra passing lane alternating, continuous cable barrier (`guardrail` item stands in; label "Cable barrier"), plus a separate 10 ft path 16.5 ft from the road (decision, 55 mph). A crossing for people: at 40 mph or more a red light, roundabout or underpass; in the drawing leave it out and say so, or show it if simple. Compact tapers: use `length` cuts, never draw them as if to scale.
Also correct the page text: it says the barrier separates traffic only "through the sections where the center lane is not open for passing" (Overview, and the `llms` line says "between passing sections"). The barrier is continuous. Small, plain edits only, cited to [5].

## Rules for every drawing

- Descriptions stand alone: they are the only form a screen reader or the text-only page gets. 50 to 140 words, short plain sentences, no em-dashes, Brand Guide voice (`/about/brand-guide/`). Say what is only typical ("a typical street, not a real one"). End with the width that stays the same. `cite` uses the page's own References; cite only what that source says. No new references.
- Never invent a figure. A number is from a decision, the page, a source already on the page, this brief, or labeled typical.
- Compute totals in code and check before and after match where they should.
- File header: what is sourced or decided, and what is only typical.
- Import strips from the target pattern's data file; export a helper rather than copying it (small edits; other agents may edit too).
- Stable segment ids between before and after, so "What changed" reads well: a lane that stays keeps its id, a lane that goes has its own id. Read the "What changed" list and make sure it says what the page is about, briefly.
- Every facet combination drawn and described correctly. A facet that only applies to `after` must be disabled, not broken, on `before`.
- Freed width: use `spans` if it makes the one number the page is about visible.
- Ask of each finished drawing, as a first-time reader: can I tell what this is, what changed, and why?
- Look at every version, section and plan, at 1280 and 375, light and dark (`scripts/qa/viewer-shots.mjs --path=/route/?config=before` etc., own `--out` folder in the scratchpad; don't edit PAGES).
- Mount: add `data={viewerData}` to the existing `<PatternViewer ... />` line plus the import. Change no other page text unless this brief says so.
- Your own dev server on your own port (`pnpm exec vite dev --port <n>`); stop only your own processes. No commit, no build, no `pnpm install`, no subagents, no edits to files outside your list (except exporting a helper). Run `pnpm run check` at the end; errors in others' files: report, don't fix.
- Final report under 200 words: what you made, judgment calls, anything uncertain, screenshots worth looking at (full paths).
