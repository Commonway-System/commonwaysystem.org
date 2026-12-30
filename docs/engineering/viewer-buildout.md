# Pattern viewer build-out: the remaining street patterns

The handoff for the next session, written 2026.12.30. **Kevin's goal:** complete the Pattern viewers for all the remaining Local, Collector, Arterial and Freeway patterns, the same way the last seven were done: research everything first, then draw every street in all five versions (Baseline, NACTO, Complete Streets, Commonway System, Dutch). When this is finished, move this file into `history.md`.

## What is left

**18 patterns have no drawings.** All have a page and research notes (`docs/review/patterns/notes/<ID>.md`, or `docs/review/collectors/` for Collectors).

| Group | Patterns | Viewer work needed first |
|---|---|---|
| Transit streets | Collector Transit COL-CTR-05, Arterial Transit ART-ATR-04 | Center and side platforms, center transit lanes, station crossings. Boarding islands already draw. |
| Shared and closed streets | Living Street LOC-LSW-06, Alley LOC-ALY-02, Festival Street LOC-FES-08, Pedestrian Street LOC-PED-09, School Street LOC-SCH-11 | Curbless surface, people in the roadway, a walking path with an edge people can feel, event stalls, open and closed states |
| Paths and rural roads | Shared-Use Path LOC-SUP-13, Bike Highway COL-BHG-04, Multi-Use Trail COL-MUT-06, Rural Collector COL-FTM-02, Scenic Highway ART-SCB-03, Parkway ART-PKY-07 | A path in its own right of way, verge, ditch, shoulder, rumble strip, a road crossing the path |
| Dead end | Cul-de-sac LOC-CDS-03 | Turning circle, and the walking and biking path through the end |
| Freeways | Default FRE-DEF-01, Expressway FRE-EXP-02, Beltway FRE-BLT-03, Freeway-scale Transit FRE-FTR-04 | Wide roadways, shoulders, median barrier, sound wall, rail in the median. **Most research needed:** the notes have no sourced lane, shoulder or median widths. |

**Three have only part of the five versions:** Default Local (Commonway only), Boulevard (Commonway only), Stroad (Baseline and Commonway). Ask Kevin whether to complete them too; "remaining" could mean either. The other three drawn Collectors have all five.

**Suggested order (not confirmed by Kevin):** the groups in the table's order. Each group shares one piece of viewer work, so finish that piece, then draw its patterns together. Collector Transit has its own checklist and unanswered questions in `collector-buildout.md`, and all four remaining Collectors also need their guidance table built or revised.

## The method that worked

1. **Research, one agent per version, not per street.** Each covers one column (baseline, nacto, complete-streets, dutch, commonway) for all the streets in the group. Copy `docs/review/patterns/viewer-inputs/BRIEF.md`, change the street list and known gaps, and put each group's files in its own subfolder. Sonnet is enough for most; use Opus for the Dutch column and the Commonway gaps.
2. **Prefer one real source with a whole cross-section** over a street stitched together from parts. Where nothing matches, take the closest related street and say so in the description. Good places: state design manuals (Florida, Texas, Oregon, Caltrans), Minneapolis's and Raleigh's street types, Dutch city handbooks (Utrecht) and council drawings on `repository.officiele-overheidspublicaties.nl`.
3. **Spot-check the figures at the source** before building. Then check them against `docs/decisions.md`, which wins.
4. **Ask Kevin the open questions one at a time,** each with the problem in plain words, the choices, their costs, and a recommendation. He asked for this format. Record each answer in `docs/decisions.md` at once.
5. **Renderer work in the main session,** before the builders start, since the shared files (`src/lib/viewer/**`, `PatternViewer*.svelte`) can't be edited by several agents at once.
6. **Build with Sonnet agents,** two or three streets each, with their own data files and pages. Start from `viewer-inputs/BUILD.md`.
7. **Review every version yourself,** cross-section and top-down: `viewer-shots.mjs` with page settings, then `scripts/qa/contact-sheet.py` to tile the pictures. The builders' reports missed real problems last time.

## Checks, kept fast

- `clicks.mjs` takes a group name. Run `search`, `agencies`, `viewer`, `media`, `dialog` and `nav` at the same time (44 checks in all: 10, 11, 10, 10, 1 and 2).
- Split `qa.mjs` into runs of two or three pages in parallel. Both scripts can hang while closing Chrome after they finish: wrap them in `perl -e 'alarm 100; exec @ARGV' node ...` and read the output file.
- Don't build while builders are using the dev server, and never run `check` and `build` together.

## Things to look at along the way

- **Fire trucks on Boulevard.** The 2026-12-30 rule adds a drivable edge where an Arterial has one general lane between raised edges. Boulevard's middle lanes are one 10 ft lane each way between planted medians, and neither its drawing nor its page has the edge yet. Stroad shows the same street. Arterial Transit may need it too, where buses can't be used to pass.
- **NACTO widths.** nacto.org shows a bot check, so whole-street widths for Downtown 1-Way, Neighborhood Main Street, Yield Street, Boulevard, Bike Boulevards and Enhanced Neighborhood Transit Street were not read from its drawings. Kevin can open those pages himself.
- **Questions the researchers left** are at the end of each file in `viewer-inputs/`. The ones about the seven streets were settled by how they were drawn or by Kevin's five answers (`commonway.md`). One still worth raising: NACTO now prefers wider protected bike lanes than the locked 7 ft (`nacto.md`, question 1).
- **Not tested on the new drawings:** a screen reader, the largest text size, and high contrast and Simplified view by eye.
