# Pattern research and rewrites: handoff

Every pattern outside the seven Collectors (105) was researched on 2026.12.29, Kevin locked all 161 decisions (D1 to D161, in `docs/decisions.md`), and **all 105 pages were rewritten the same day** (103 rewritten, two only checked: INT-GSW-16 and INT-OVP-17). 35 of them gained the five-column guidance table. The Collectors have their own handoff, `collector-buildout.md`.

**Git:** the research, decisions and first page changes were committed to local `main` on 2026.12.29 (`91ab5ba`), not pushed, along with three older commits; check `git log origin/main..HEAD` and `git status`. The changelog's 2026.12.29 entry covers the live page fixes only; add lines for `91ab5ba`'s page changes (badges, density tags, order of priority, page names, PROWAG wording) before publishing, and move the unpublished 2026.12.26 entries to the publish date. The repo is public, so a push makes the notes public.

## Where things are (`docs/review/patterns/`)

- `decisions-for-kevin.md`: 161 numbered decisions, D1 to D161. Section 2 (D1 to D35) holds the shared questions; section 3 the conflicts with `docs/decisions.md`; section 4 the rest, by family.
- `notes/<PATTERN-ID>.md`: one per pattern, 10 sections, with sources and gaps.
- `live-page-problems.md`: the checklist of wrong or outdated facts on live pages, with page paths and line numbers, in three groups: speeds that no longer match the decisions, plain corrections, and items to take to Kevin.
- `verification.md`: 43 checks against sources (36 confirmed; the 7 errors are corrected in the notes). Most other figures were not rechecked.
- `sources/`: NACTO and Dutch digests, and `cache.md` (manual addresses, and hosts that block automated reading).
- `README.md` (the researchers' brief and label meanings), `families.md`, `tracker.md` (rebuild with `make-tracker.py`).

- `rewrites/`: the writers' brief (`BRIEF.md`), a checker (`lint.py`) and one log per group (B1, L1 to L3, G1, I1 to I4, T1, P1, C1, A1, A2, S1, V1) saying what was rechecked, corrected and dropped, and what could not be opened.

## What is left

1. **Questions for Kevin** from the rewrites: all 25 answered 2026-12-29, in `docs/review/patterns/rewrites/questions-for-kevin.md`. One thing waits on him: a new Yield Street picture (`docs/review/patterns/yield-street-picture.md`).
2. **Retrofit Strategy pages:** the 11 with known conflicts, and four Collectors, were fixed on 2026.12.29. The same file lists what was found along the way.
3. **Pattern viewer drawings** exist only for Default Local, Boulevard, Stroad, three Collectors and the road diet.
4. The Collector decisions that came out of this work (D18, D33, D135, D142): apply them when building Collector Transit.

**Recheck before the related figure is published:** PROWAG's legal status, how Wisconsin and Minnesota count the 25,000 vehicles, FHWA's 55 mph path distance, the NCHRP 737 table, FHWA's newer crosswalk lighting guidance, the 2.4 in edge study, San Francisco's garage code, state stop-as-yield laws, NCHRP 1043, and the claim that the 10-20-30 tree rule was never proven.

**Suggested to Kevin, not decided:** moving the pattern decisions out of `docs/decisions.md` (about 79,000 characters, loaded in every session) into a file that loads only for pattern work.

## Things to know

- The Rural 55 mph arterial speed is on the pages but not in `docs/decisions.md`.
- Downloaded sources were kept in a temporary folder that won't last. Reopen them from the addresses in the notes.
- FHWA's safety site, rosap, mass.gov, TRB and the National Academies refused or timed out. Look for another agency's copy; never get past a bot check.
