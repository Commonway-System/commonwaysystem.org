# Corridor drawings: brief (2026-12-30)

`docs/decisions.md` wins over everything here. Then the pattern page's own text. Then `docs/review/patterns/notes/CDR-*.md` (research notes: proposals in them were NOT all accepted).

## Settled with Kevin, 2026-12-30

- One shared new view for the three long roads (Gateway, Step-Down, Transect): view kind `corridor-strip`, tab "Along the road", config `kind: 'corridor'`. Manual: `src/lib/viewer/corridor/types.ts`.
- Only versions that are real: no NACTO or Complete Streets version unless a source read gives a layout.
- Gateway: the reader switches between measures; the raised table is the default.
- Road-Adjacent Greenway: the reader switches between four road speeds.
- Character Transect: two example roads to switch between.
- Step-Down: a baseline and a Commonway version, on a Collector (default) or an Arterial, switchable.
- Transit Alignment Corridor: buses in their own lanes (default) or light rail, switchable.
- Corridor Retrofits are the next round, not this one.

## What each page shows

### Rural-to-Town Gateway, `cdr-rtg-02.ts`
Traffic enters town from the first stretch to the last.
- `baseline`, label "Signs only": the same road on both sides of the town line, a Reduced Speed Limit Ahead sign (page ref 4), then the lower limit. Nothing physical.
- `commonway`, facet `measure`: 
  - `table` (default): Rural Collector 45 mph, slowing zone at least 555 ft (45 to 20), a raised table with trees and a town sign on its own structure, Main Street at 20 mph with slowing features carrying on (200 to 250 ft apart; `at` distances must respect that or use a cut).
  - `roundabout`: 45 mph, at least 475 ft (45 to 30), one-lane roundabout where another Collector crosses, Default Collector at 30 mph in town.
  - `island`: same speeds as the roundabout; a low island that shifts drivers, with the page's four conditions; advice `discouraged`, note taken from the page ("one choice, not the standard").
- `dutch`: 60 km/h (37 mph) road to 30 km/h (19 mph) street with a raised table at the town boundary and a 30 sign (page ref 6). Streets from the Dutch versions of `col-ftm-02.ts` and `loc-mst-05.ts`. No length: none is sourced.
- People biking need a safe way past in every Commonway version.

### Density Step-Down / Step-Up, `cdr-dsd-01.ts`
Traffic leaves town from the first stretch to the last. Facet `road`: `collector` (30 to 45 mph) or `arterial` (35 to 55 mph).
- `baseline`, label "Widens early": lane added and lanes widened before the last buildings; sidewalk stops at the edge of town.
- `commonway`: no added lanes; the town street stays narrow to the last building or crossing; then marks 1 parking ends, 2 close trees and lights end, 3 curbs end; walking and biking space carries on. Lanes widen only where the higher speed is posted (Collector 11 ft at 45; Arterial 10 to 12 ft at 55).
- Collector parking is discouraged by the system: draw it on one side only and say it is there to show what ends first. The Arterial never has parking, so its order starts with trees: say so.
- In the country the walking and biking space is a path beside the road at the greenway table's distance (8 ft at 45 mph, 16.5 ft at 55). People on the other side need a safe crossing to reach it: on the Collector a raised crosswalk (30 mph, two lanes); on the Arterial follow the crossing rules in decisions.md.

### Character Transect, `cdr-ctr-03.ts`
Facet `road`: `towns` (default) or `city`.
- `baseline`, label "One street throughout": the rural road's lanes and shoulders carried through every place.
- `commonway`, `towns`: Rural Collector 45, gateway (raised table), Main Street 20, a gap under half a mile that stays at 20 with slowing features and open land, a second village Main Street at 20, gateway, Rural Collector 45. Reuse the Gateway page's pieces.
- `commonway`, `city`: Default Arterial at each density tier: Rural 55, Suburban 45, Compact 40, Urban 35, Core 30 (the Arterial page's table), with that page's lane widths, medians, tree rule and sidewalks. No lengths: say none was found for changes inside a town.

### Rail-with-Trail Corridor, `cdr-rwt-04.ts` (existing street drawing: cross-section and top down)
- One version, `commonway`. Facet `trains`: `ordinary` (25 ft from the track center to the trail's edge, fence between) or `high-speed` (50 ft, "may be needed").
- The track center to trail edge distance must come out exactly. Show the trail reaching the other side of the tracks at a nearby street crossing if the renderer can (`cross-street` with `carries`), never a new ground-level trail crossing.
- No version with a trail close to the tracks as a "minimum": the 2021 report found no agreed one. Say so in the description.

### Road-Adjacent Greenway, `cdr-rag-05.ts` (existing street drawing: cross-section and top down)
- `baseline`: Washington State's minimums (page ref 2: 3 ft up to 35 mph, 5 ft from 40). `commonway`: 6, 8, 10, 16.5 ft. Facet `speed`: `35`, `45` (label "40 to 45 mph"), `50`, `55` ("55 mph and up"). Default 45.
- `commonway` also shows a side street crossing set back from the road: use the page's table; it has no row for 50 mph, so say that and do not invent one (use 16.5 ft, which both rows on either side allow). At 35, setback at least the along-the-road distance.
- At 35 mph the example is in town beside a park or river with no driveways; at 45 and up it is outside town.
- No Dutch version: the Dutch source is a crash study, not a layout.

### Transit Alignment Corridor, `cdr-tac-06.ts` (network map)
- Facet `transit`: `bus` (stations half a mile apart) or `rail` (one mile apart, the Minneapolis-Saint Paul average).
- `baseline`, label "A block at a time": the transit lane has a gap at the worst spot and the stations miss the places people go. The page calls this the Commonway System's own judgment: say so.
- `commonway`, label default: lanes the whole way, stations in order at the places people go, homes and jobs close to stations, side streets and paths leading to each station, a signal crossing at each.
- The trip is a walk from a home to its station. A car route would mislead there; extend the map so a trip can be walking and biking only.

## Rules for every drawing

- Descriptions stand alone: they are the only form a screen reader or the text-only page gets. 80 to 160 words, short plain sentences, no em-dashes, Brand Guide voice (`/about/brand-guide/`). Say what is only typical. `cite` uses the page's own References; cite only what that source says. No new references without opening the source.
- Never invent a figure. A number is from a decision, the page, a source already on the page, or labeled typical.
- File header: what is sourced or decided, and what is only typical.
- Import widths from the street pages' data files or their helpers; export a helper rather than copying it.
- Every combination of facets must be drawn and described correctly.
- Ask of each finished drawing, as a first-time reader: can I tell what this is, what matters in it, and where it leads? Kevin rejected a drawing on this before.
- Look at every version at 1280 and 375, light and dark (`scripts/qa/viewer-shots.mjs`; add your page keys to PAGES with small edits, others edit it too).
- Mount: `<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" />` on one line, blank line after, plus the import. Do not change other page text.
- Run your own dev server on your own port (`pnpm exec vite dev --port <n>`), stop only your own processes. No commit, no build, no `pnpm install`, no subagents. Run `pnpm run check` at the end; errors in files that aren't yours: report them, don't fix them.
- Final report under 250 words: what you made, judgment calls, anything uncertain. Name the screenshots worth looking at.
