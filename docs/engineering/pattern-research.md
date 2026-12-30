# Pattern research and rewrites: finished

All 105 patterns outside the seven Collectors were researched, decided (D1 to D161, in `docs/decisions.md`) and rewritten on 2026.12.29, and **published on 2026.12.30** (`f1d4581`, v2026.12.30). 103 were rewritten and two only checked (INT-GSW-16, INT-OVP-17); 35 gained the five-column guidance table. Kevin's answers to the 25 follow-up questions are applied. The Collectors have their own handoff, `collector-buildout.md`.

## Where things are (`docs/review/patterns/`)

- `decisions-for-kevin.md`: 161 numbered decisions, D1 to D161. Section 2 (D1 to D35) holds the shared questions; section 3 the conflicts with `docs/decisions.md`; section 4 the rest, by family.
- `notes/<PATTERN-ID>.md`: one per pattern, 10 sections, with sources and gaps.
- `live-page-problems.md`: the checklist of wrong or outdated facts on live pages. All done; kept as a record.
- `verification.md`: 43 checks against sources (36 confirmed; the 7 errors are corrected in the notes). Most other figures were not rechecked.
- `sources/`: NACTO and Dutch digests, and `cache.md` (manual addresses, and hosts that block automated reading).
- `README.md` (the researchers' brief and label meanings), `families.md`, `tracker.md` (rebuild with `make-tracker.py`).

- `rewrites/`: the writers' brief (`BRIEF.md`), a checker (`lint.py`) and one log per group (B1, L1 to L3, G1, I1 to I4, T1, P1, C1, A1, A2, S1, V1) saying what was rechecked, corrected and dropped, and what could not be opened.

## What is left

1. **Yield Street picture,** waiting on Kevin: `docs/review/patterns/yield-street-picture.md` has the description and the steps once he saves it.
2. **References listed but never cited in the text:** five-plus lanes ref 2, parking lane ref 2, four-to-three refs 3 and 4 (Retrofits), Collector Default ref 31, Industrial Collector ref 34. Cite or remove; ask Kevin.
3. **Pattern viewer drawings** outside the Collectors: Default Local, Boulevard, Stroad, the road diet, and since 2026.12.30 Default Arterial, One-Way Street, Main Street, Yield Street, Bicycle Boulevard, Local Transit and Frontage Road (those seven with all five versions; research in `docs/review/patterns/viewer-inputs/`). The rest are listed by what they need in `.claude/rules/pattern-viewer.md`, "What is left to draw".
4. **Never tested by hand:** screen reader, and Largest text, high contrast and Simplified view by eye.

## Not confirmed at the original source

Try again if a page is reopened:

- The 2.4 in edge height: the original lab study was blocked (403). Read through a Scottish summary; the Curb page says so.
- NHTSA's stop-as-yield study (about 1 to 8% lower crash rates): blocked.
- NCHRP Report 737's slowing zone table: all 20 values were checked, but in a copy on a sign maker's server, because the official ones are blocked.
- BC Transit's stop distances (59 and 98 ft): one agency only; a second source is wanted.

Settled: NCHRP 1043 was read in Connecticut DOT's copy (it agrees with the truck apron decision, and says the 25,000 counts all traffic entering the roundabout), and FHWA's December 2024 crosswalk lighting guide was read. **PROWAG's legal status** was rechecked on 2026.12.30, unchanged; recheck it on the day of any push that touches those lines.

**Suggested to Kevin, not decided:** moving the pattern decisions out of `docs/decisions.md` (loaded in every session, and long) into a file that loads only for pattern work.

## Things to know

- Downloaded sources were kept in a temporary folder that won't last. Reopen them from the addresses in the notes.
- FHWA's safety site, rosap, mass.gov, TRB and the National Academies refused or timed out. Look for another agency's copy; never get past a bot check.
