# Collector build-out: guidance tables and Pattern viewers

The handoff for finishing the seven Collector patterns. Research was done on 2026.12.26; the pages are next. Update the status table as each page ships, and move this file's contents to `history.md` when all seven are done.

**Git:** the 2026.12.26 work (Bike Highway rename and redirect, docs, research notes) is committed locally but was not pushed that day. Check `git log origin/main..HEAD`. The 2026.12.26 changelog entry has to move to the publish date.

## Status

| Pattern | Page | Guidance table | Viewer drawings | Research notes |
|---|---|---|---|---|
| Default, COL-DEF-01 | `default/` | done | done (`col-def-01.ts`) | none needed |
| Industrial, COL-IND-03 | `industrial-collector/` | done | done (`col-ind-03.ts`) | none; corrections below |
| **Downtown Thoroughfare, COL-DTH-07** | `downtown-thoroughfare/` | to build | to build | `downtown-thoroughfare.md` |
| Collector Transit, COL-CTR-05 | `collector-transit/` | to build | to build | `collector-transit.md` |
| Bike Highway, COL-BHG-04 | `bike-highway/` | to build | needs viewer work first | `bike-highway.md` |
| Multi-Use Trail / Greenway, COL-MUT-06 | `multi-use-trail-greenway/` | to build | needs viewer work first | `multi-use-trail-greenway.md` |
| Rural Collector, COL-FTM-02 | `rural-collector/` | **exists, needs revising** (2026.09.25, with errors) | needs viewer work first | `rural-collector.md` |

Pages are in `src/routes/patterns/collectors/`, notes in `docs/review/collectors/`. Suggested order is the table's order: Downtown and Transit need the smallest viewer additions, and the last three share the same missing pieces. Kevin hasn't been asked to approve the order beyond Downtown first.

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

**Not on the pages yet:** Downtown's page still has `speeds={[30]}` and says it follows the Collector default. The 20 and 15 mph rider speeds aren't stated on the two trail pages.

## Downtown Thoroughfare: start here

Open decisions, from section 11 of its notes:

- 3: keep the name, explain that NACTO's Downtown Thoroughfare is a 6 to 8 lane arterial, and cite NACTO's Downtown 2-Way Street instead (recommended).
- 4: parking "discouraged" instead of "typically retained", loading and accessible spaces first.
- 5: 6,000 vehicles a day as the normal ceiling, 9,000 as the documented limit.
- 6 to 11 and 13: Compact tier, signal exceptions, transit in the modal order, extra rows, labeled city guides in the Complete Streets column, café zone and loading bays in the viewer, and two-way conversion wording.

## Viewer work needed first

`src/lib/viewer/types.ts` has no types for these. Kevin likes the idea of adding strips (2026.12.26). Details are in each notes file's section 4.

- **Downtown:** café or dining zone; separate loading and accessible bays (section 4.4).
- **Transit:** boarding island with the bike lane behind it, stop details (section 4.5). Streetcar tracks can wait.
- **Bike Highway, Multi-Use Trail, Rural:** a path strip, grass or gravel verge, ditch, and a road crossing the path. `sideStrips()` in `geometry.ts` returns nothing on a drawing with no travel, turn or transit lane.

Every new drawn object has to work in all three styles and both themes.

## CROW material

The decision bars opening or scraping CROW's sites (crow.nl, the Kennisbank). Some notes were written before that and hold figures read there. They are marked **[K]** or "use pending"; **don't publish them** unless a permitted source gives the same figure.

Two CROW-written documents hosted elsewhere carry much of the Dutch column: the 30 km/h distributor road guide on Amersfoort's city site, and the 2021 CROW-Fietsberaad note on the Fietsersbond's site. They look allowed under the decision's wording, but Kevin hasn't confirmed these two by name. Ask before publishing from them.

## Corrections waiting on live pages (not made; Kevin to approve)

- **Industrial Collector, lane width, NACTO cell:** says NACTO's 10 ft advice doesn't apply because truck *volumes* exceed the threshold. The threshold is speed (35 mph or less) and the page is 30 mph. Keep 12 ft on the freight sources and rewrite the reason.
- **Industrial Collector, Dutch cell:** one-way cycle track of 2.00 m looks outdated: CROW raised its minimum from 2.00 to 2.30 m. That was read on CROW's own site before the decision, so find a permitted source first.
- **Rural Collector:** misquotes FHWA's path threshold (it is "6,000 or 7,000" a day); also the 4 ft shoulder, 2+1 advice and mini-roundabout scope.
- **2+1 road retrofit:** reference 1 is a dead link; the 77% and 51% figures are unverified.
- **One-way to two-way retrofit:** the Louisville figures rest on a working paper marked withdrawn.
- **Kennisbank links** on five live pages: Street Types, Default Collector, Industrial Collector, Grade-Separated Walk and Bike Crossing, Walk and Bike Overpass. They predate the decision. Keep or replace?

## Reading sources

- NACTO opens in Kevin's Chrome (Claude in Chrome). The Browser pane gets a security check that can't be cleared there.
- PDFs: `osascript -l JavaScript scripts/qa/pdftext.js FILE 1 5` for pages, or `FILE --find "words"` to search.
- SWOV was still blocked on 2026.12.26.
