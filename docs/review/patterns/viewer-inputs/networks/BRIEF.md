# Network maps: brief (2026-12-30)

Seven drawings with one new view kind, `network-map` ("Map"): the four Network patterns and three Network retrofits. The manual for the data is `src/lib/viewer/network/types.ts`. `docs/decisions.md` wins over everything here.

## Settled with Kevin, 2026-12-30

- Only versions that are real: no NACTO or Complete Streets version of any network.
- Each map shows one sample trip, with the car route and the walking and biking route drawn at once, each with its distance measured from the drawing. The text says it is an example drawing, not a study result.
- Organic / Irregular has two versions: as it is, then block-by-block changes.
- Low traffic neighborhood, superblock and barrier-crossing retrofits get before and after maps. Freeway cap and freeway removal wait.

## What each map shows

| Page | Versions | Content |
|---|---|---|
| Grid, NET-GRD-01 | `baseline` "Plain grid"; `commonway` | Same streets in both: 330 ft apart one way and 530 ft the other, so both spacing figures are met, with Collectors at the edge. Commonway: one 3 by 3 block superblock (`cell`), filters or one-ways so no car can cut across but every block can still be reached, living streets inside. Spans show 530 and 330 ft. |
| Dendritic, NET-DEN-02 | `baseline` "Dead ends, no links"; `commonway`; `dutch` "Houten" | Local dead ends feed Collectors, which feed an Arterial. Home and school are close in a straight line and far by street. Commonway adds paths about every 330 ft where streets don't connect. Dutch: a simplified Houten, neighborhoods reached by car only from a ring road, bike paths straight across; labeled simplified, larger scale. |
| Radial, NET-RAD-03 | `baseline` "Spokes only"; `commonway` | A small city. Matches the page's arithmetic: two places 3 mi from the center, a quarter turn apart, 6 mi by way of the center. Commonway adds walking, biking and transit links between the spokes (about 4.2 mi direct). No ring road for cars. |
| Organic, NET-ORG-04 | `baseline` "As it is"; `commonway` "Block by block" | Old irregular center, curved uneven streets, a square, `rows`. Then a fire route kept 20 ft clear, some blocks as Living Streets, one Pedestrian Street. Nothing is widened or straightened. |
| Low traffic neighborhood, RFT-NET-01 | `before`, `after` | Slightly irregular grid between bigger roads; a cut-through driven today; scattered filters stop it. Every address still reached by car. |
| Superblock, RFT-NET-02 | `before`, `after` | Grid's 3 by 3 superblock, reused from the Grid data. |
| Barrier crossing, RFT-NET-03 | `before`, `after` | A freeway cuts a neighborhood in two; the only crossing is far off. After: one walking and biking underpass, and one path joining two dead ends. |

## Rules

- Never type a distance in a description: call `measureNetwork()`.
- Descriptions stand alone (they are the text alternative): what joins, the two trips and their distances, what cars can't do, what is typical and not sourced. Short sentences, plain words, no em-dashes, Brand Guide voice. `cite` uses the page's own References.
- Add a reference only for a source actually opened, with the figure found in it.
- File header: what is sourced or decided, and what is only typical.
- Check: can a car still reach every street? Does the walking route really use the new link? Do ids match between versions?
- Look at every version at 1280 and 375, light and dark, before finishing.
- No commit, no `pnpm run build`, no subagents. Stop only your own processes.

## For the builders

- Engine notes: `.claude/rules/pattern-viewer.md`, "Network maps". Copy a finished file, such as `net-grd-01.ts` or `rft-net-03.ts` (the temporary sample page is deleted). Views: `[{ id: 'map', label: 'Map', kind: 'network-map' }]`.
- One data file per page, `src/lib/data/street-configs/<id-lowercased>.ts`, default-exporting `ViewerData`. Mount: `<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="network" />` on one line with a blank line after, plus the import. Keep `retrofit` on Retrofit pages.
- `measureNetwork()` must report no `problems` and no `unreachable` in any version.
- Superblock: filters mid-block on the four street pieces around the middle block. Cars can then turn around one corner of the superblock (which saves no distance) but can't cross it; say so in the text. Choose a trip inside it where the car has to go around the outside and walking goes straight through, so the two distances differ in the Commonway version and match in the plain grid. Barcelona's Poblenou (3 by 3 blocks) is Grid's reference 4; block sizes here are not Barcelona's.
- Radial: put both places exactly 3 mi from the center on straight spokes a quarter turn apart; Commonway's link between them is direct, so the numbers match the page text (6 mi and about 4.2 mi). Ordinary local streets are left out of a city-scale map: say so.
- Filters mean cars can't pass, but fire crews may: say which open for them only as the page does (agreed with the fire department).
- Keep each version's place labels, and enough street names or kinds to follow the text. A trip plate must not hide what the map is about.
- Write for a reader who can't see the map: 80 to 160 words per version.
- Add your pages' keys to `PAGES` in `scripts/qa/viewer-shots.mjs` (small targeted edits; another builder edits it too).
