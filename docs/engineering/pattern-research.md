# Pattern research: handoff

Every pattern outside the seven Collectors (105) was researched on 2026.12.29. Kevin answered all 161 decisions the same day: **D1 to D161 are locked**, recorded in `docs/decisions.md` and marked ANSWERED in `decisions-for-kevin.md`. Next is page work. Some live pages changed as decisions locked (badges, density tags, order of priority, page names, PROWAG wording); no guidance table or Pattern viewer was changed. The Collectors have their own handoff, `collector-buildout.md`.

**Git:** everything was committed to local `main` on 2026.12.29 but not pushed, along with three older unpushed commits; check `git log origin/main..HEAD`. The changelog has no entry for this work yet, so add one before publishing. The repo is public, so a push makes the notes public.

## Where things are (`docs/review/patterns/`)

- `decisions-for-kevin.md`: 161 numbered decisions, D1 to D161. Section 2 (D1 to D35) holds the shared questions; section 3 the conflicts with `docs/decisions.md`; section 4 the rest, by family.
- `notes/<PATTERN-ID>.md`: one per pattern, 10 sections, with sources and gaps.
- `live-page-problems.md`: errors on live pages. Fixed so far: PROWAG's legal status, the Downtown Thoroughfare 47% sentence, one Midblock Crossing citation, and working notes on Yield Street, Main Street and Frontage Road. Check each of the others with Kevin first.
- `verification.md`: 43 checks against sources (36 confirmed; the 7 errors are corrected in the notes). Most other figures were not rechecked.
- `sources/`: NACTO and Dutch digests, and `cache.md` (manual addresses, and hosts that block automated reading).
- `README.md` (the researchers' brief and label meanings), `families.md`, `tracker.md` (rebuild with `make-tracker.py`).

## Next session: page work

1. Rewrite pages from the locked decisions, a family at a time. Where a note's proposal and `docs/decisions.md` differ, `docs/decisions.md` wins; many answers changed the proposal.
2. Fix `live-page-problems.md` items on a page while rewriting it.
3. Before a figure goes on a page, open its source and check it. Weak, secondhand and abstract-only sources are labeled in the notes, and several decisions name what to recheck.
4. Rules that say "the page says..." are part of the decision: carry the caveat onto the page.
5. Decisions that also touch the Collectors include the bike lane beside a boarding island (D18), bus thresholds (D33), bike lane protection (D135) and island width (D142). Apply them when building Collector Transit.
6. Recheck before publishing: PROWAG's status, how Wisconsin and Minnesota count the 25,000 vehicles, FHWA's 55 mph path distance, the NCHRP 737 table, FHWA's newer crosswalk lighting guidance, the 2.4 in edge study, San Francisco's garage code, state stop-as-yield laws, NCHRP 1043, and that the 10-20-30 tree rule was never validated.

## Fix first

- **PROWAG's legal status:** corrected on 16 pages on 2026.12.29. Recheck it on the day of publishing.
- **Working notes visible to readers** on Uncontrolled.
- **Speeds on live pages** still show the old figures for Living Street, Alley, Festival Street, Parkway and Scenic Highway (D10, D11).

## Things to know

- The Rural 55 mph arterial speed is on the pages but not in `docs/decisions.md`.
- Downloaded sources were kept in a temporary folder that won't last. Reopen them from the addresses in the notes.
- FHWA's safety site, rosap, mass.gov, TRB and the National Academies refused or timed out. Look for another agency's copy; never get past a bot check.
