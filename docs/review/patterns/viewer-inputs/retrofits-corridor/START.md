> **Done 2026-12-30.** Kevin's answers and the final widths are in `BRIEF.md` beside this file. Kept as the first proposal.

# Corridor retrofit drawings: where to start (written 2026-12-30)

Kevin chose these as the next batch. Nothing is built, and he has not agreed to anything below: it is a first proposal, made from the pages' descriptions, headings and target patterns, not from a full read. Ask him the questions first, as multiple choice with a recommendation, in rounds of up to four.

## The 12 pages (`src/routes/retrofits/corridor/`)

| ID | Page | Likely drawing (cross-section and top down unless noted) |
|---|---|---|
| RFT-CDR-02 | Five-plus lane reallocation | Before 5 or more lanes; after Default Arterial or Boulevard |
| RFT-CDR-03 | Lane diet | Same curbs, narrower lanes, freed width reused |
| RFT-CDR-04 | One-way to two-way conversion | Main Street, Downtown Thoroughfare or Arterial as the target |
| RFT-CDR-05 | Parking lane reallocation | A switch for what replaces the parking (bike lane, bus lane, parklet) |
| RFT-CDR-06 | Transit priority lane retrofit | Arterial Transit as the target; center or side could be a switch |
| RFT-CDR-07, 08, 09 | Protected bike lane by narrowing lanes, by removing a lane, by cutting parking | Three pages with one idea: use the same "before" street where the pages allow it |
| RFT-CDR-10 | Depaving, pavement to gravel | Rural Collector strips with `surface: 'gravel'`; check a travel lane can be gravel |
| RFT-CDR-11 | 2+1 road with cable barrier | The passing lane alternates, so the "Along the road" view (`corridor-strip`) may fit best |
| RFT-CDR-12 | Bridge deck reallocation | A cross-section on a bridge; check the street renderer can show a deck and railings |
| RFT-CDR-13 | Bridge replacement cross-section | The same bridge drawing, wider |

RFT-CDR-01 (road diet) is drawn already: `rft-cdr-01.ts`. The network ones are `rft-net-01.ts` to `-03.ts`. The Freeway cap and Freeway removal retrofits, and the four intersection ones, are separate later batches.

## Questions Kevin will probably need to settle

1. **What "after" shows:** the finished street the system recommends, a first low-cost step, or both as a switch. This matters because many retrofits start with paint and posts, which the decisions allow only as a temporary step.
2. **The road diet drawing already online.** Its "after" has 5 ft painted bike lanes and a center turn lane. `docs/decisions.md` calls both temporary at best (painted lanes: existing streets only, up to 25 mph and 3,000 vehicles a day; a center turn lane on an Arterial is a step toward a raised median). The description doesn't say so. Redraw it with this batch, or add a line?
3. Whether the three protected bike lane pages share one "before" street.
4. What stands in for each "before" street where the page gives no real example. A typical street, labeled typical, is what the Corridor drawings did.
5. How the two bridge pages are drawn.

## Before building

- Read each page and the matching lines in `docs/decisions.md` (search: protection for a bike lane, painted bike lanes, center turn lane, Arterial car lanes, lane width, parking, transit lanes, two-plus-one or cable barriers, bridge). There are no research notes for retrofits in `docs/review/patterns/notes/`, so sizes come from the pages, the decisions and the target patterns' own data files.
- Reuse strips from `src/lib/data/street-configs/`; never type a width again. A `before` and an `after` at the same curb-to-curb width is the point of most of these pages: compute both totals and check they match.
- `spans` on a street config can mark the freed width, or any distance the drawing is about.
- Mount with `retrofit` on the `PatternViewer`, `classification="corridor"`.

## What worked on Corridors

Two rounds of questions, one brief and data model written in the main session, Opus for new renderer code, Sonnet for data files, each with its own files and port. Review every picture as a first-time reader: is the number the page is about on the drawing? Copy the rules at the end of `../corridors/BRIEF.md` into the new brief. For checks, run `qa.mjs` once per mode in parallel and stop each when it prints its total.
