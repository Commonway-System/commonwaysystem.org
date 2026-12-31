# Corridor drawings: where to start (written 2026-12-30)

**Built the same day; `BRIEF.md` here has what was settled. Kept as a record.** Nothing was built when this was written. Kevin has not agreed to anything below; it is a first proposal, made from the six pages' summaries and headings, to turn into multiple-choice questions with a recommendation each (his preferred format).

## The six pages and what might draw them

| Page | What a reader needs to see | Likely drawing |
|---|---|---|
| Rail-with-Trail Corridor, CDR-RWT-04 | Distance from the nearest track, the barrier | Existing cross-section and top down (`path`, `fence`, `transit-lane` with `variant: 'rail'`); check it can draw a railroad outside a street |
| Road-Adjacent Greenway, CDR-RAG-05 | Distance from the road by speed, set-back crossings at side streets | Existing cross-section and top down; the speed could be a choice (35, 40 to 45, 50, 55 mph) |
| Rural-to-Town Gateway, CDR-RTG-02 | The slowing zone (425 to 920 ft), then a physical and a visual measure at the edge of town | A long top down view: a new strip view, or an extension of the junction `layout` form |
| Density Step-Down / Step-Up, CDR-DSD-01 | The order in which a street changes leaving town | The same long view |
| Character Transect, CDR-CTR-03 | One road through several kinds of places, a street pattern for each stretch | The same long view, much longer, with breaks |
| Transit Alignment Corridor, CDR-TAC-06 | A line with stations in order, walking routes, homes and jobs near stations | The network map (`network-map`), with a transit way and stations |

So two may need no new drawing code, one may fit the network map, and three share one new "along the road" view. Check this against the pages and the renderers before relying on it.

## Questions Kevin will probably need to settle

1. Which versions each page gets. The rule on intersections and networks: only versions a source or decision gives a real layout for.
2. How to draw the three long roads: one new view for all three (recommended), or separate drawings.
3. Whether road speed is a choice on Road-Adjacent Greenway.
4. Whether to include any corridor Retrofits in the same round.

## Before building

- Read each page, its notes in `docs/review/patterns/notes/CDR-*.md`, and the corridor lines in `docs/decisions.md` (search: greenway, gateway, slowing zone, Leaving town, half a mile, active railroad, Transit Alignment Corridor).
- The notes have no "Drawing inputs" table, unlike the Network ones, so sizes have to come from the page text and decisions.
- Two figures carry a "recheck before publishing" note in `docs/decisions.md`: FHWA's 55 mph path distance and the NCHRP Report 737 slowing-zone table. See whether the page rewrites already did it (`docs/review/patterns/rewrites/`).

## What worked on Networks

Ask the questions first, write the data model (`types.ts`) and one brief in the main session, one Opus agent for any new renderer, then Sonnet agents for the data files, each with its own files and dev server port. Review every picture and description against each other. Checks to run: axe on every version (one process per mode), high contrast with the largest text, Simplified view, `scrollWidth` at 320 and 375px, and `clicks.mjs viewer`. `qa.mjs` and `viewer-shots.mjs` may not exit when done.
