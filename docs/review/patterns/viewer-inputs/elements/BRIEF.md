# Element drawings: brief (2026-12-31)

`docs/decisions.md` wins over everything here, then the page's own text. "Rules for every drawing" in `../facilities/BRIEF.md` all apply, with its two "Traps" paragraphs. The manuals are the comments in `src/lib/viewer/cutaway/types.ts` and `src/lib/viewer/site/types.ts`.

## Settled with Kevin, 2026-12-31

1. **Pace:** the first ten (ELM-01 to ELM-10), Kevin looks, then the other 36 without stopping unless something needs him.
2. **Views:** the thing up close with its sizes, and the thing in place on a street. One tab where a second would add nothing.
3. **Versions:** `commonway` beside a typical US build (`baseline`, with its own label, called typical in its description). NACTO, Dutch or federal versions only where a source on the page gives a real layout.
4. **Signals, beacons and signs:** a new view, faces as a driver, rider or walker sees them, with buttons for each step. Nothing flashes or moves by itself; every step is also in words. Built after the first ten.

5. **After seeing the first ten, he liked them all,** and asked for a raised crosswalk switch on Crosswalk and Refuge, raised by default (facet `level`: `raised`, `flat`). Later drawings that show a Commonway crosswalk on a street of 30 mph or less with two or three lanes draw it raised too.

## Tabs

- "Up close": a `cutaway` (side view) or a close top-down (`close`, a second `SiteConfig` on the entry). Put first the one that shows what the page is about.
- "On the street": `site-plan` (`config`), a 60 to 120 ft piece of street or a corner.
- One description serves every tab of an entry. The tabs must agree on every size.

## The first ten

T = typical, not sourced: say so in the file header, and in the description when a reader could take it for a rule. Read the page and recheck every number there before drawing it.

| Page | Up close | On the street | Choices (facet) | Typical version |
|---|---|---|---|---|
| 01 Curb `elm-crb-01` | Side: sidewalk, sloped 2.4 in drop to the raised bike lane, a separating strip with a low sloped edge toward the bike lane and an upright 6 in face toward cars, lane | A corner, radius 10 ft | `corner`: `tight` (default), `truck` (10 ft radius with a low apron about 3 in high, never across a crosswalk or bike crossing) | Bike lane at street level against an upright 6 in curb, 30 ft corner radius (T) |
| 02 Curb Extension `elm-cbe-02` | Side across the street: person on the extension, parked car behind, driver | Corner, or midblock; depth 1 ft narrower than the parking lane; clear corner 20 ft at 25 mph or less; crossing distance measured | `place`: `corner` (default), `midblock` | No extension, cars parked close to the crosswalk (T), longer crossing measured |
| 03 Curb Ramp `elm-crp-03` | Side along the ramp: 4 ft landing, 1:12 slope (6 in rise, 6 ft run), 2 ft warning strip, 4 ft clear space | Corner with two ramps, each lined up with its crosswalk | `shape`: `straight` (default), `along`, `both` | One diagonal ramp aimed at the middle of the intersection (T) |
| 04 Driveway Apron `elm-cca-04` | Side along the driveway: lane, slope, flat sidewalk, driveway | The driveway across the sidewalk | `shape`: `strip` (default), `outer`, `bent`, in that order of preference | Sidewalk dips to the street (T) |
| 05 Wheel Stop `elm-whs-05` | Side: a car side on, stop 3 ft back and 4 in high, walkway clear | A few spaces beside a walkway, stops 6 ft long, 3 ft apart | `fix`: `stop` (default), `wider` "Wider walkway instead" (`advice: 'preferred'`) | No stop, the car's front hangs over the walkway (T) |
| 06 Vertical Speed Control `elm-vsc-06` | Side along the street with a car side on: the real shape, never stretched | 20 ft roadway with the feature | `kind`: `hump` (default, sinusoidal 3 in by 12 ft), `table` (22 ft), `cushion`, `crossing` (raised crosswalk, warning strips) | Per kind, what it replaces: round-topped hump; flat street; full-width hump on a bus route; flat crosswalk (T) |
| 07 Rumble Strip `elm-rms-07` | Side across the shoulder, with a magnified groove | Rural road: strip at the edge line, 4 ft or more of smooth shoulder, 12 ft gap after 40 to 60 ft | `type`: `standard` (default), `wavy` (near homes) | Unbroken strip down the middle of the shoulder, too little room left to ride (T) |
| 08 Crosswalk `elm-crw-08` | Close top-down: bars 12 to 24 in, gaps, 10 ft wide, clear of tire tracks | The crosswalk on a two-lane street with ramps, lights before it and no parking near it | none | Two thin lines, 6 ft wide (T) |
| 09 Refuge `elm-psi-09` | Side across: lanes, 8 ft island cut through at street level, two 2 ft warning strips, plain gap | Island 40 ft long with a nose past the crosswalk | `width`: `eight` (default), `ten` (bike route), `six` (existing street only) | The same crossing with no island (T), longest stretch measured |
| 10 Detectable Warning `elm-dws-10` | Close top-down of the domes at true size, or side with magnified domes 0.2 in high | Where it goes | `place`: `ramp` (default, 24 in), `island` (both edges, 24 in plain between), `raised` (36 in suggested) | The same spot with no strip (T) |

- Slopes and heights are true to scale. Where a height is too small to read, use the `detail` inset; never stretch.
- The street around it comes from `loc-def-01` or `col-def-01` where the page allows, so an Element never contradicts a street page.
- Citations: the page's own References, by its numbers.

## The other 36

Read each page first; its text and `docs/decisions.md` win over this table. The typical version is always labeled typical.

| Page | Tabs | Commonway, and choices | Typical version |
|---|---|---|---|
| 11 Regulatory Sign | faces; side at the roadside | A few common signs; bottom at least 7 ft where people walk, 5 ft rural (`place`: `town`, `rural`); design first, then sign | Sign clutter on one stretch |
| 12 Warning Sign | faces; side | Sign plus the physical change it warns of | Sign alone |
| 13 Guide Sign | faces; side | Walking and biking wayfinding, and the driver's sign (`who`) | Signs for drivers only |
| 14 Traffic Signal | faces with steps; corner top-down | Yellow reflective borders, steps in order, walk phase and head start | No borders, no head start |
| 15 Pedestrian Signal | faces with steps; corner | Walk, countdown, don't walk; button with sound and vibration | No countdown |
| 16 Bicycle Signal | faces with steps; corner | Bike green only when no car may turn across; own phase | Bikes follow the car signal |
| 17 RRFB | faces with steps; street top-down | One lane each way, 35 mph or less, with an island; two beacons per direction | Sign without lights |
| 18 Pedestrian Hybrid Beacon | faces with the page's five steps, drivers and walkers side by side; street top-down | Four-lane street, stop line, clear sight space | Paint alone across four lanes |
| 19 Bioswale | side with soil; street | 2 to 8 ft bottom, 4:1 sides, 6 in of water at most, curb cuts, underdrain | Grass strip and a pipe drain |
| 20 Stormwater Planter | side with soil; street | `base`: `open`, `lined`; raised edge, 3 ft step-out strip beside parking | Plain planter that holds no street water |
| 21 Pervious Strip | side; street | As the page says | Paved strip |
| 22 Pervious Pavement | side with layers; street | Parking lane; layers and stone storage; never the clear path or bike lane | Ordinary asphalt to a drain |
| 23 Traffic Barrier | side; roadside | `type`: guardrail with lower rail, concrete, cable; rural or highway only | Guardrail without a lower rail |
| 24 Crash Cushion | side along the road; top-down | `end`: buried in a slope first, terminal, cushion. No product names or look-alikes | Bare blunt end |
| 25 Bollard | side; path top-down | One or three across a path, 5 ft clear for bikes, reflective | Two posts, or gaps under 4 ft |
| 26 Street Light | side with light cone; crosswalk top-down | Light at least 10 ft before the crosswalk, about 20 lux on the person at 5 ft up; shielded, 3000 K at most | Light over or behind the crosswalk |
| 27 Pedestrian-scale Lighting | side; street | 12 to 20 ft tall, aimed down, even light, clear of tree crowns | Tall road lights only |
| 28 Street Tree | side; street | Soil by tree size (`size`: 600, 1,000, 1,500 cu ft), clearances | Tree in a 4 by 4 ft pit |
| 29 Tree Pit / Trench | side with soil; street | `form`: open strip, trench under paving, single pit | Small single pit |
| 30 Landscaped Buffer | side; street | 4 ft, 6 ft for large trees; soil volume shown | Sidewalk against the curb |
| 31 Bench | side; street | 18 in high with a back, 30 by 48 in wheelchair space, beside the walking path, shade | No seat, or one in the path |
| 32 Trash Receptacle | side; street | At a bus stop, out of the walking path | In the walking path |
| 33 Drinking Fountain | side; plaza or trailhead | Spouts at two heights, 36 in at most for the low one, bottle filler | One high spout |
| 34 Conventional Bike Lane | street `section` and `plan` | Existing street only, up to 25 mph and 3,000 a day, a temporary step; then protected | The street without it |
| 35 Buffered Bike Lane | same | Same rule, with the buffer | Conventional lane |
| 36 Advisory Bike Lane | same | Narrow street, no center line; experimental | The street without it |
| 37 Protected Bike Lane | same | `kind`: raised, continuous curb, rigid posts in a 3 ft strip; 7 ft | Bendable posts or paint |
| 38 Green Conflict Marking | close top-down; street | Green only at conflict points, with symbol; Dutch red where a source gives it | No marking at the driveway |
| 39 Sharrow (Avoid) | close; street | Finished Bicycle Boulevard only: center of the lane, every 100 to 250 ft | Sharrow standing in for a bike lane on a busy street |
| 40 Bike Rack | side; street | Holds the frame at two points; spacing and clearances from decisions; cargo bike space | Wave rack against a wall |
| 41 Transit Boarding Island | street top-down; side | 10 ft island, bike lane behind, two raised crossings, 8 by 5 ft clear space | Stop where riders step into the bike lane |
| 42 Bike Box | intersection or corner top-down | As the page says; Situational | No box |
| 43 Two-Stage Turn Box | same, with a numbered route | As the page says | Left turn across traffic lanes |
| 44 Modal Filter | street top-down; side | 5 ft gaps for bikes, 4 ft for walking only, fire access | Open to through cars |
| 45 Median Island | street top-down; side | Two ratings: `use`: controlling turns (Recommended), slowing local traffic (Situational) | No median |
| 46 Traffic Circle / Mini-Roundabout | corner top-down | `kind`: `mini` (Recommended), `circle` (Situational), crosswalk places per decisions; reuse `int-*` parts | Two-way stop |

- Reuse finished drawings: search the street configs for the same thing before drawing it (bike lanes, boarding islands, circles, filters).

## Learned from the first ten (2026-12-31)

- Review caught, so check first: a parked car on top of an extension, a crosswalk that stops short of a curved curb (negative `inset` lengthens it), a label or marker over a person or a number, a description opening with "The same ...", a strip drawn wider in one tab than the other, a claim changed from the page's wording.
- Label only what the page is about. "Crosswalk", "Curb ramp" and "Sidewalk" crowd out what matters on a phone.
- Put people in every plan, using the thing. Keep two measurements at least 15 ft apart along the street, or they collide on a phone.
- Still weak: the refuge island looks flat from the side (its raised ends are not drawn behind the cut), and a smooth and a round-topped hump look alike at true scale.

## Learned from the other 36 (2026-12-31)

- Signal corners reuse the `int-*` junction drawings; a corner built by hand put people outside the crosswalk.
- A stop line is `{ type: 'marked', solid: true }`. A height people know in inches takes `inches: true`. A `bin` takes `size`.
- Check that a label's dot lands on the thing it names: a repeated or long piece can put it on a car or the sidewalk.
- Signs and signals were checked against the MUTCD (11th Edition, December 2023 text; Revision 1, December 2025, was not read).
- Still weak: concrete and cable barriers are plain shapes from above, rigid and bendable posts look alike, no knee room under the fountain, and Bicycle Signal carries 18 change numbers, crowded on a phone.
- Kevin, 2026-12-31: small signal corners get the raised or flat switch, raised by default. It is a facet with `view: 'street'`, so it shows only on the tab it changes. Bike Box and Two-Stage Turn Box stay flat: the box sits where the ramp would go.

## Working rules

- One owner per file. Page builders don't touch `src/lib/viewer/**` or `src/lib/theme/**`: report what the shared code can't do.
- On the page: import plus `data={viewerData}` on the existing `<PatternViewer ... />` line, one line, blank line after. No other text changes; quote any contradiction in the report.
- Own dev server on the given port (`pnpm exec vite dev --port <n> --strictPort`); stop only your own. No commit, push, build, `pnpm install`, subagents or changelog.
- Look at every version and tab at 1280 and 375, light and dark (`scripts/qa/viewer-shots.mjs --path=...`), and once in Ink and Print. As a first-time reader: what is this, what matters, does anything collide or get cut off?
- End with `pnpm run check`, and read the console for the checker's own warnings.
- Report under 250 words: what you made, judgment calls, anything uncertain or not checked, screenshot paths.
