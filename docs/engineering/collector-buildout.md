# Collector build-out: guidance tables and Pattern viewers

The handoff for finishing the seven Collector patterns. Research was done on 2026.12.26; the pages are next. Update the status table as each page ships, and move this file's contents to `history.md` when all seven are done.

**Git:** the 2026.12.26 work (Bike Highway rename and redirect, research notes, the Downtown Thoroughfare build, docs) is committed locally on `main` and was not pushed. Check `git log origin/main..HEAD`. The 2026.12.26 changelog entry has to move to the publish date.

**Shared decisions:** all 161 pattern decisions were locked on 2026.12.29, and several also cover Collectors. Before building, read them in `docs/decisions.md`: the bike lane beside a boarding island (D18), bus thresholds (D33), bike lane protection (D135) and boarding island width (D142). They override older proposals in this file and in the Collector research.

## Status

| Pattern | Page | Guidance table | Viewer drawings | Research notes |
|---|---|---|---|---|
| Default, COL-DEF-01 | `default/` | done | done (`col-def-01.ts`) | none needed |
| Industrial, COL-IND-03 | `industrial-collector/` | done | done (`col-ind-03.ts`) | none; corrections below |
| Downtown Thoroughfare, COL-DTH-07 | `downtown-thoroughfare/` | done | done (`col-dth-07.ts`) | `downtown-thoroughfare.md` |
| **Collector Transit, COL-CTR-05** (next) | `collector-transit/` | to build | to build | `collector-transit.md` |
| Bike Highway, COL-BHG-04 | `bike-highway/` | to build | needs viewer work first | `bike-highway.md` |
| Multi-Use Trail / Greenway, COL-MUT-06 | `multi-use-trail-greenway/` | to build | needs viewer work first | `multi-use-trail-greenway.md` |
| Rural Collector, COL-FTM-02 | `rural-collector/` | **exists, needs revising** (2026.09.25, with errors) | needs viewer work first | `rural-collector.md` |

Pages are in `src/routes/patterns/collectors/`, notes in `docs/review/collectors/`. Suggested order is the table's order: Downtown and Transit need the smallest viewer additions, and the last three share the same missing pieces. Kevin confirmed Collector Transit is next (2026.12.26); the order after that isn't confirmed.

## How the notes are laid out

Every file has the same 11 sections: 1 summary, 2 what the pattern is, **3 findings by row (the table)**, **4 drawing inputs (the viewer)**, 5 evidence, 6 pattern topics, 7 built examples, 8 corrections to the current page, 9 sources, 10 gaps, **11 decisions for Kevin**.

- Row letters: A Commonway (always **PROPOSED** until Kevin agrees), B Federal / State, C NACTO, D Complete Streets, E Dutch.
- Widths: SOURCED has a source; TYPICAL is a drawing choice and must not be cited as guidance. DERIVED is arithmetic.
- "Silent" means the source was read and says nothing. "Gap" means it couldn't be read or found. Keep them apart in the table.
- SECONDARY and ABSTRACT ONLY sources need the unsourced flag or a note (`docs/decisions.md`, Sources).
- `[S#]` numbers are local to each file. Pages need their own reference numbers.
- The notes are a second-hand record. Reopen a source before publishing a figure that matters; the agents' first drafts did contain mistakes.

## Steps for each pattern

1. Read the notes file and the current page. Bring Kevin the open items in section 11 **one at a time**, with the recommendation. Lock answers in `docs/decisions.md` when they set a rule, and mark them DECIDED in the notes.
2. Write the table (`.claude/rules/patterns.md`, GuidanceTable) and fix the page text from section 8. Add every source used to References with its tier.
3. Write `src/lib/data/street-configs/<id>.ts` from section 4 (`.claude/rules/pattern-viewer.md`, the "adding drawn views" recipe; copy `col-ind-03.ts`). NACTO and Complete Streets rungs start from Baseline and change only what that source says.
4. Check: `pnpm run check`, both views in light and dark and at 375px, all three drawing styles (`viewer-shots.mjs`), `qa.mjs`, and `clicks.mjs`.
5. Add the changelog lines, update the status table here, and recheck Related Media endorsement.

## Settled already (don't reopen)

In `docs/decisions.md`, dated 2026-12-26: Downtown Thoroughfare is 20 mph; two-way paths only in their own right of way or beside rural roads outside towns; Bike Highway and Multi-Use Trail differ by role, priority and design speed (about 20 and 15 mph); CROW's own sites are off limits.

**Not on the pages yet:** the 20 and 15 mph rider speeds aren't stated on the two trail pages.

## Collector Transit: start here

**Kevin's intent (2026-12-29):** the page shows what a Collector looks like when it has transit. It is not a step on an upgrade ladder. Any bus or volume number is secondary guidance (`docs/decisions.md`).

The page today is a stub: no table, no drawings, one reference that doesn't support its sentence (section 8 of the notes). Open decisions, from section 11 of its notes, with the notes' recommendations:

- **The first question is already answered:** no Kennisbank figures ([S17]); CROW's GOW30 guide ([S8]) is allowed from Amersfoort's copy.
- 1: 11 ft lanes, against 10 ft on Default. Downtown Thoroughfare already allows 11 ft as an exception on frequent bus routes.
- 2 and 3: buses in mixed traffic by default; bus lanes from about 15 buses in the peak hour plus measured delay.
- 4 to 6: an in-lane boarding island 10 ft wide (8 ft minimum) as the default stop, saying what blind and low-vision riders' groups object to; stops where riders step into the bike lane highly discouraged; the 7 ft bike lane narrowing to 5 ft beside an island, which is **an exception to a locked decision**.
- 7 and 8: near-side stops at one-lane signals; roundabout-first kept on bus routes, or not. Kevin's downtown answer (a protected intersection with a signal at tight corners with frequent buses) bears on this but was locked for Downtown Thoroughfare only, so ask.
- 9 to 11: transit stays first in the modal order; 30 mph only; stops 1,000 to 1,300 ft apart.
- 12 to 14: extra rows, "designated" for "dedicated", streetcars later. Extra rows are allowed by the table's own rules, so 12 needn't be asked.

Keep it consistent with Downtown Thoroughfare's Transit row (buses stop in the lane, bike lane behind the platform). Its drawings say floating stops aren't drawn; revisit that once this pattern adds a boarding island.

## What worked on Downtown Thoroughfare (done 2026.12.26)

- **Decisions:** one question dialog per decision, each with the evidence and a recommendation. Kevin's own words changed three of the answers.
- **Then two subagents at once:** one built the viewer parts and data file from an exact spec (widths, choices, citation numbers), one rechecked every figure against its source. The main session wrote the page meanwhile.
- **The recheck found real errors in the notes,** so do it before publishing each page. Where Downtown's page and notes differ, the page is right: the 40% loading figure, Minneapolis bike lane widths, GOW30's bike facilities, NACTO's Downtown 2-Way Street. Not used, because the PDFs were blocked: [S36], [S37], [S51].
- **Findings that carry over:** FHWA's crossing table never lists raised crosswalks for four or more lanes, at any volume. GOW30's 6,000 and 10,000 limits and its bike lane widths are for bike lanes painted on the roadway, not cycle tracks.
- **Blocked to scripts on 2026.12.26:** rosap.ntl.bts.gov PDFs, mdl.mndot.gov, fhwa.dot.gov (errors). Look for another agency's copy and say which was read.
- `col-dth-07.ts` is the newest data file to copy: a `CITE` table at the top holds every reference number, so renumbering is one edit.
- Build and QA: run the `qa.mjs` calls in parallel, a few pages each, without a bare `wait` in a shell that also has other background jobs.

## Viewer work needed first

`src/lib/viewer/types.ts` has no types for these. Kevin likes the idea of adding strips (2026.12.26). Details are in each notes file's section 4.

- **Downtown:** done 2026.12.26 (`frontage-zone` strip, `bays` on a parking strip).
- **Transit (next):** boarding island with the bike lane behind it, stop details (section 4.5). `raised-crosswalk` and `detectable-edge` are drawn since 2026.12.26. Streetcar tracks can wait.
- **Bike Highway, Multi-Use Trail, Rural:** a path strip, grass or gravel verge, ditch, and a road crossing the path. `sideStrips()` in `geometry.ts` returns nothing on a drawing with no travel, turn or transit lane.

Every new drawn object has to work in all three styles and both themes.

## CROW material

The decision bars opening or scraping CROW's sites (crow.nl, the Kennisbank). Some notes were written before that and hold figures read there. They are marked **[K]** or "use pending"; **don't publish them** unless a permitted source gives the same figure.

Two CROW-written documents hosted elsewhere carry much of the Dutch column: the 30 km/h distributor road guide on Amersfoort's city site, and the 2021 CROW-Fietsberaad note on the Fietsersbond's site. Kevin confirmed the first by name on 2026.12.26. Ask before publishing from the second.

## Corrections waiting on live pages (not made; Kevin to approve)

- **DONE 2026.12.29 (sentence reworded, Clearinghouse entry added as a source).** **Downtown Thoroughfare, before it is published (page committed, not pushed as of 2026.12.29):** the "Oregon credits ... 47% fewer crashes" sentence. Oregon's manual takes the number from CMF Clearinghouse 5234, a study of signalized corridors in Shanghai. Reword it.
- **Industrial Collector, lane width, NACTO cell:** says NACTO's 10 ft advice doesn't apply because truck *volumes* exceed the threshold. The threshold is speed (35 mph or less) and the page is 30 mph. Keep 12 ft on the freight sources and rewrite the reason.
- **Industrial Collector, Dutch cell:** one-way cycle track of 2.00 m looks outdated: CROW raised its minimum from 2.00 to 2.30 m. That was read on CROW's own site before the decision, so find a permitted source first.
- **Rural Collector:** misquotes FHWA's path threshold (it is "6,000 or 7,000" a day); also the 4 ft shoulder, 2+1 advice and mini-roundabout scope.
- **DONE 2026.12.29 (source and figures replaced).** **2+1 road retrofit:** reference 1 was a dead link; the 77% and 51% figures were unverified.
- **One-way to two-way retrofit:** the Louisville figures rest on a working paper marked withdrawn, and the page doesn't mention that Oregon DOT and FHWA sources favor one-way on crashes, as Downtown Thoroughfare now does.
- **Kennisbank links** on five live pages: Street Types, Default Collector, Industrial Collector, Grade-Separated Walk and Bike Crossing, Walk and Bike Overpass. They predate the decision. Keep or replace?

## Reading sources

- NACTO opens in Kevin's Chrome (Claude in Chrome). The Browser pane gets a security check that can't be cleared there.
- PDFs: `osascript -l JavaScript scripts/qa/pdftext.js FILE 1 5` for pages, or `FILE --find "words"` to search.
- SWOV was still blocked on 2026.12.26.
