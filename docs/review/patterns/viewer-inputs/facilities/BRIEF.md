# Facilities drawings: brief (2026-12-30)

`docs/decisions.md` wins over everything here. Then the pattern page's own text. Then `docs/review/patterns/notes/FAC-*.md` (research notes; proposals in them were NOT all accepted).

## Settled with Kevin, 2026-12-30

- A new looking-down site plan for places beside a street, plus a cut-through side view.
- Versions: `commonway` beside a typical US build (`baseline`, with its own label, called typical in the description), and NACTO, Dutch or federal versions only where a source gives a real layout. No source, no version.

## The two views

- `site-plan`, tab "Top down", `config` (manual: `src/lib/viewer/site/types.ts`).
- `cutaway`, tab "Side view", `cutaway` on the same entry (manual: `src/lib/viewer/cutaway/types.ts`).
- One description serves both views of an entry. All ten pages have a top-down view. All have a side view except Surface Parking Lot, Park-and-Ride and Transit Hub.

`views: [{ id: 'plan', label: 'Top down', kind: 'site-plan' }, { id: 'side', label: 'Side view', kind: 'cutaway' }]`. Transit Platform, Transit Shelter and Parking Garage put the side view first, because height is what they are about.

## What each page shows

Numbers marked T are typical: say so in the file header, and in the description when a reader could take them for a rule.

### Bike Parking Corral, `fac-bpc-08.ts` (street about 70 ft long)
- `baseline`, label "Racks on the sidewalk": the same block with cars parked in both spaces and a few U racks taking room on the sidewalk.
- `commonway`, facet `speed`: `slow` (default, "25 mph or less"): one 20 ft parking space, 6 ft deep corral in a 7 ft parking lane, at least 8 bikes, wheel stop at both ends, flexible reflective posts beside traffic, 2 ft clear between bikes and moving traffic (work the depth out so the 2 ft is real: angle or lane width, and say which). `fast` ("Above 25 mph"): the racks sit in a curb extension at sidewalk height.
- Riders walk in from the sidewalk. Keep it at least 20 ft from the crosswalk if one is drawn (the corner option is described on the page, not drawn).
- Side view: sidewalk, corral with a bike side on, post, 2 ft, travel lane with a car.

### Bike-Share Station, `fac-bss-09.ts` (street about 90 ft long)
- `commonway`, facet `place`: `street` (default): in an 8 ft parking lane near a crosswalk, docks low, posts and wheel stops about 3 ft from the ends, at least 3 ft from the crosswalk, kiosk at the end farthest from the crosswalk and more than 20 ft from it. `sidewalk`: 6 ft walking space left clear, 6 ft clear behind the bikes.
- `baseline`, label "Placed without rules" (T): kiosk beside the crosswalk, station narrowing the sidewalk below 6 ft. Describe it as an example of what goes wrong, not a standard.
- About 14 docks in 42 ft (New York's example drawing, in the notes; the page doesn't cite it, so call it typical).
- Side view: bike in dock, post, lane, sidewalk.

### Plaza / Parklet, `fac-plz-07.ts`
- Facet `kind`: `parklet` (default) or `plaza`. Ratings differ on the page: parklets situational, plazas recommended.
- `commonway` parklet: 7 ft deck in an 8 ft parking lane (1 ft buffer), 34 ft long in a 40 ft pair of spaces, 3 ft gap at each end, a solid barrier (heavy planters) at the end facing traffic, wheel stops and reflective posts at both ends, one 3 ft opening for firefighters, no crossing within 20 ft. No bike lane next to the sidewalk on this street.
- `nacto` parklet: only if its 4 ft gap and one parking space from the corner (page ref 6) make a real difference in the drawing; otherwise leave it out.
- `commonway` plaza: at least 2,000 sq ft of leftover roadway at an odd corner or a closed block; double white line with planters behind it, a 6 ft clear path with an edge people can feel, seats, shade, bike racks, warning strips at crosswalks, no parking inside.
- `baseline`, label "Before": two parked cars (parklet); the same corner as open asphalt (plaza).
- Side view for the parklet only is fine: deck level with the curb, 6 by 6 in drain channel, railing (3 ft NACTO, 42 in San Francisco), planter, 1 ft buffer. If a facet value has no side view, say so to the reviewer; the viewer needs one for every entry it lands on, so give the plaza a simple one.

### Transit Platform, `fac-tpl-02.ts` (side view first)
- `commonway`, facet `type`: `bus-high` (default, "Bus, nearly level"): 8 to 11 in, bus stops in its lane against a straight platform with no parked cars. `bus-curb` ("Bus, curb height"): 4 to 6 in, where buses can't pull in close. `rail` ("Train, level"): level with the train floor, gap at most 3 in and height difference at most 5/8 in.
- Warning strip 24 in deep along the edge; boarding area 8 by 5 ft; the `detail` inset shows edge, gap and floor. Which edges need the strip: the page says an unprotected boarding edge of a raised platform.
- `baseline`, label "Ordinary curb stop" (T): a pole in the grass, no boarding area, bus behind parked cars.
- Drawn 9.5 in for `bus-high` is typical within the range: say the range, not the drawn figure.

### Transit Shelter, `fac-tsh-01.ts` (side view first)
- `commonway`, facet `weather`: `hot` (default, "Hot places": open sides, shade tree beside it, clear of the doors, boarding area, walk and sight line) or `cold` ("Cold or windy places": the winter wind side blocked). No door in either.
- 5 by 11 ft shelter (T), at least 5 ft of sidewalk clear, 2 ft from the curb face to any part, 30 by 48 in wheelchair space inside joined to the boarding area, seat, clear panels. Prefer behind the sidewalk; draw that.
- `baseline`, label "Pole and no seat" (T).
- `nacto` (4 ft deep shelter 1 ft from the curb, page ref 5) is a real layout: draw it if it fits a clear 5 ft walk.

### Secure Bike Parking / Bike Station, `fac-sbp-10.ts`
- `commonway`, facet `kind`: `station` (default: a watched room beside a station entrance, two-level racks that help lift, 5 to 10% of spaces for cargo and odd-sized bikes at ground level, a staffed desk, 8 ft aisle between racks), `cage` (a room in a garage or beside homes, card door) or `lockers` (block of lockers, 22 sq ft each).
- `baseline`, label "Open racks" (T): the same bikes at open racks, unwatched.
- `dutch` only if the page's ref 4 gives a layout beyond the 5 to 10% figure; otherwise leave it out.
- Side view: two-level racks either side of an aisle; lockers side on.

### Surface Parking Lot, `fac-spl-04.ts` (site about 240 by 200 ft)
- `baseline`, label "Lot in front" (T): the lot between the street and the shop, no walking route, end islands only, two driveways.
- `commonway`, facet `place`: `behind` (default) or `beside`. Building at the sidewalk with a door on the street; the same number of spaces as the baseline; 9 by 18 ft spaces, 24 ft aisles; planted strips running the length of the rows with trees sized to shade half the parking area (add up the crowns and say the drawn share is at 15 years, a target); a raised walking route from the lot to a door and to the sidewalk; accessible spaces (8 ft with a 5 ft aisle, one van space) nearest the door on a route that doesn't pass behind parked cars; one driveway, flat sidewalk across it, at least 50 ft past a signal if one is drawn (don't draw one).
- Accessible count follows the page's federal rule (1 for up to 25 spaces; for 26 to 50 it is 2: check it at the source or keep the lot at 25 or fewer).

### Park-and-Ride, `fac-pnr-06.ts` (site about 400 by 240 ft)
- `baseline`, label "Lot first" (T): a sea of parking between the street and the platform, buses and bikes at the edge.
- `commonway`: end-of-line station; closest to the platform are accessible spaces, drop-off, bus stops and bike parking; other car spaces farther out, with trees and one direct raised walkway. Measure the walk from the farthest space (the page: no more than 1,500 ft, Washington, DC).
- It is not in a walkable center: draw open land or trees around it, not shops.

### Parking Garage / Structure, `fac-pgs-05.ts` (side view first, about 130 ft)
- `baseline`, label "Garage to the sidewalk" (T): sloped floors, parking at the ground floor against the sidewalk behind an open wall.
- `commonway`: shops along the sidewalk with parking behind, flat floors, 15 ft at the ground floor and 10 ft above (one Houston project, page ref 3), homes or offices possible later. Side view: 3 parking levels above.
- Top down: the building at street level: shops along the street, one exit across a flat sidewalk, stairs and elevator by the street, bike room.
- Flat floors are advice, not a requirement; they cost more and drain worse.

### Transit Hub / Station, `fac-ths-03.ts` (site about 400 by 240 ft)
- `commonway`: a rail platform and station entrance, four sawtooth bays (70 ft, 6 ft indent, 8 ft clear walkway along 3 or 4 bays, page ref 2) with buses pulling out forward, shelters and seats, secure bike parking and bike share by the entrance, accessible drop-off near it, general drop-off farther, no park-and-ride lot. Route 1: farthest bay to the entrance, measured (target 500 ft at most). Route 2: from the street sidewalk to the entrance, the shortest of all. Route 3: bike path to the bike parking.
- `baseline`, label "Buses across the street" (T): bays along a straight curb across a road or lot from the entrance, a crossing in between, a car drop-off closest to the door.
- Zuid-Holland's guide (page ref 1) has no measured layout: no Dutch version.

## Rules for every drawing

- Descriptions stand alone: they are the only form a screen reader or the text-only page gets. 80 to 160 words, short plain sentences, no em-dashes, Brand Guide voice (`src/routes/about/brand-guide/`). Say what is only typical. `cite` uses the page's own References; cite only what that source says, and only for something the description says. No new references without opening the source.
- Never invent a figure. A number is from a decision, the page, a source already on the page, or labeled typical.
- File header: what is sourced or decided, and what is only typical.
- Street strips come from the street pages' own data files (`loc-mst-05`, `loc-def-01`, `loc-ltr-10`, `col-def-01`, `art-atr-04`) or their widths with a comment naming the page.
- Every combination of facets must be drawn and described correctly. Put `advice`/`note` on a facet option only where the page rates it.
- Lawful scenes: nobody parks on a crosswalk, nobody walks behind a reversing car as the main route, trees never on a driving aisle or in a bus door.
- As a first-time reader: can I tell what this is, what matters in it, and where it leads? Kevin rejected a drawing on this before.
- Look at every version of both views at 1280 and 375, light and dark, in the Muted style, and once each in Ink and Print (`scripts/qa/viewer-shots.mjs`; add your page keys to PAGES with small edits, others edit it too).
- Mount: `<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />` on one line, blank line after, plus `import viewerData from '$lib/data/street-configs/<id>'` as the script's first line. Do not change other page text; report anything on the page that contradicts the drawing.
- Do not change the renderers. If the model can't say something, report it or find another honest way to show it.
- Run your own dev server on your own port (`pnpm exec vite dev --port <n>`), stop only your own processes. No commit, no build, no `pnpm install`, no subagents. Run `pnpm run check` at the end; errors in files that aren't yours: report them, don't fix them.
- Final report under 250 words: what you made, judgment calls, anything uncertain. Name the screenshots worth looking at.

## Working from the builders' examples

Both renderers are finished. Start from their test configs, which draw well but were not checked against the pages: copy the layout, recheck every number.

- Top down: `/private/tmp/claude-501/s/890793481346/scratchpad/site/route/examples.ts` (corral, parklet, bike station, lot before and after, hub); screenshots in `site/final/`.
- Side view: `/private/tmp/claude-501/s/890793481346/scratchpad/cutaway/examples.ts` (T12 is wrong on purpose); screenshots in `cutaway/final/`.

Traps, top down: strips of a street running along y go through `upDown()` in `site/plan.ts`; islands in a lot are `planting` or `walk`, never `grass`; a sawtooth row draws its own asphalt and platform teeth, 16 ft deep; rack `full` counts bikes, two per rack; a `room` inside a `building` is hidden by the roof (leave the building out or put the room beside it); phones show about five labels, so set `rank` with care.

Traps, side view: `x` counts from the drawing's edge; a `floor` ground piece goes under a building, as wide as it; a bus is 8.5 ft wide, a train 8.8, so `x` sets the gap; a `detail` radius of 1 to 1.5 ft works best and both ends of its measurements must be inside it; every parking floor of a garage has the same slope; use `shortLabel` on narrow pieces.

The top-down and side views of one entry must agree: same widths, same things, same order.
