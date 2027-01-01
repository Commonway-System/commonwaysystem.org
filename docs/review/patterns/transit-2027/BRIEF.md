# New pages, 2027.01: brief for every writer

You research, decide and write finished pages of the Commonway System, a street-design guidebook. Kevin approved the list and asked for the whole project to be completed without stopping. You own only the files named in your task.

## Read first, in this order

1. `docs/decisions.md`. It wins over everything. Find every decision that touches your pages.
2. `docs/review/patterns/rewrites/BRIEF.md`: everything in it applies (voice, sources, blocked sites, markdown traps, length, references, log), except where this file differs. Its CACHE paths: see `docs/review/patterns/sources/cache.md`; if a file is gone, fetch the source again.
3. Sample pages: `src/routes/patterns/elements/bench/+page.md` (Element and Facility pages), `src/routes/patterns/freeways/freeway-transit/+page.md` (TRN pages), `src/routes/patterns/intersections/grade-separated-interchange/+page.md` (INT pages).

## The pages (IDs are permanent; don't change them)

| ID | Title | Route under /patterns/ |
| --- | --- | --- |
| TRN-MET-01 | Metro Line | transit/metro-line |
| TRN-IHR-02 | Intercity and High-Speed Rail | transit/intercity-high-speed-rail |
| TRN-FRR-03 | Freight Railroad | transit/freight-railroad |
| TRN-FER-04 | Ferry Route | transit/ferry-route |
| TRN-UCC-05 | Urban Cable Car | transit/urban-cable-car |
| TRN-FUN-06 | Funicular | transit/funicular |
| TRN-ODT-07 | On-Demand and Disability Transit | transit/on-demand-disability-transit |
| FAC-MST-11 | Metro Station | facilities/metro-station |
| FAC-ITS-12 | Intercity Train Station | facilities/intercity-train-station |
| FAC-FTM-13 | Ferry Terminal | facilities/ferry-terminal |
| FAC-IBS-14 | Intercity Bus Station | facilities/intercity-bus-station |
| FAC-HSE-15 | Hillside Stairs and Public Elevators | facilities/hillside-stairs-public-elevators |
| FAC-LDZ-16 | Loading Zone | facilities/loading-zone |
| FAC-NDH-17 | Neighborhood Delivery Hub | facilities/neighborhood-delivery-hub |
| FAC-PDZ-18 | Pick-Up and Drop-Off Zone | facilities/pick-up-drop-off-zone |
| FAC-SVP-19 | Shared Vehicle Parking | facilities/shared-vehicle-parking |
| FAC-EVC-20 | Electric Vehicle Charging | facilities/electric-vehicle-charging |
| FAC-APA-21 | Airport Access | facilities/airport-access |
| INT-FFI-18 | Freeway-to-Freeway Interchange | intersections/freeway-to-freeway-interchange |
| INT-WLX-19 | Wildlife Crossing | intersections/wildlife-crossing |
| ELM-BSL-47 | Bus Lane | elements/bus-lane |
| ELM-TSP-48 | Transit Signal Priority | elements/transit-signal-priority |
| ELM-WZR-49 | Work Zone Walking and Biking Route | elements/work-zone-walk-bike-route |

Guide pages: /guide/what-makes-good-transit/, /guide/freight-network/, /guide/pricing-managing-traffic/, /guide/emergencies-weather/, /guide/traffic-calming/, /guide/hoofdnet-plusnet/.

Link to any of these where useful, even if the file isn't written yet. They all will be.

## What a new page looks like

- Frontmatter: `title`, `description`, `patternId`, `status` (`recommended`, `situational`, `avoid`), `date: 2027-01-01`, `llms`. No `image:` yet; it is added last.
- FAC and ELM: `## Why this pattern exists`, `## Key considerations` (`###` subheads), `## Related patterns`, `## References`. 400 to 800 words of body.
- TRN: one-sentence definition; `Typical at` density line as on freeway-transit; `## Layered guidance across sources` with a `GuidanceTable`; `## Design notes`; `## Related patterns`; `## References`. 600 to 1,200 words besides the table.
- INT: as the existing intersection pages, with the standard five columns.
- On TRN pages, and on Metro Station and Intercity Train Station, NACTO and Complete Streets say nearly nothing, so pass your own `columns`: `[{ label: 'Commonway System', highlight: true }, { label: 'Federal / State rules' }, { label: 'US agency practice' }, { label: 'Practice abroad' }, { label: 'Dutch practice' }]`. 5 to 8 rows. Name the agency or country in each cell.
- Viewer: put `<PatternViewer image={fm.image} title={fm.title} classification="..." />` (one line; `transit`, `facility`, `intersections` or `element`) where the samples have it, with NO `data` prop and NO viewerData import. The drawing agent adds those.

## Deciding

Kevin decides content calls, but asked not to be stopped. So: choose the position the evidence and `docs/decisions.md` best support, write it on the page, label it "the Commonway System's own" where no source sets it, and list it in your notes under "Calls for Kevin" with a one-line reason. Never contradict a decision. Order of priority is always walking first, people with disabilities planned for throughout. Never invent a number: a figure is sourced, or from a decision, or called Commonway's own judgment with a reason.

## Research

- Primary sources, opened and read. Use WebSearch (load it with ToolSearch "select:WebSearch") to find them, then open the document itself with curl or WebFetch. A search snippet is not a source. Wikipedia is a lead only.
- Use the best the world offers, not only US practice: transit agencies' design criteria, TCRP/NAP reports, FTA, FRA, EU TSIs, UITP, peer-reviewed studies. Look for evidence against as well as for.
- At least two sources behind any rule that isn't a decision, or say it rests on one.
- No product or vendor sources. No text copied; quotes only when short and needed.
- Work efficiently: fetch several documents in parallel, grep them, print small ranges.

## Your notes file

`docs/review/patterns/transit-2027/notes/<ID>.md`, short:
1. **Figures:** each number on the page, its source and page or section.
2. **Not read in full / not confirmed.**
3. **Calls for Kevin:** positions you chose, one line each with why.
4. **Drawing inputs:** what the Pattern viewer should show so a first-time reader gets the point: views, the versions (`commonway` beside a typical US or typical poor version; others only where a source gives a real layout), any choices within Commonway (facets), and every dimension, marked sourced, decided or typical.
5. **Picture idea:** one sentence on what a featured image must show, and what would be wrong in it.

## Finish

Run `python3 docs/review/patterns/rewrites/lint.py <your pages>` and fix what it reports. Don't run the build, dev server or `pnpm run check`; don't edit the sidebar, Pattern Index, changelog or roadmap; no git commands that change anything; no subagents; no browser panes. Report in under 200 words: pages done, the calls that matter most, anything not confirmed, and changes needed in files you don't own.

CACHE for this project: `/private/tmp/claude-501/s/786961000510/scratchpad/cache/txt/` (MUTCD, PROWAG, ADA 2010, WSDOT and others, listed in `sources/cache.md`).
