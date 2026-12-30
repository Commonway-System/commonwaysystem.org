# Intersection drawings: brief for researchers (2026-12-30)

Goal: for each pattern in your group, one layout per version that a builder can draw without opening a source. Versions: `baseline` (US federal and state), `nacto`, `complete-streets` (a US city or county guide, labeled as one), `commonway`, `dutch`. Kevin asked for all five "where sourced": leave one out, and say why, only when no source gives a real layout.

**Most of it is already in the repo. Start there, in this order:**
1. `docs/decisions.md`: wins over everything. List every decision that touches your pattern; they define the `commonway` version. Never invent a Commonway number: if one is missing, use the page's, else ask (see Questions).
2. The page's own guidance table and References (`src/routes/patterns/intersections/<slug>/+page.md`).
3. `docs/review/patterns/notes/<ID>.md`, "Drawing inputs" and sources; `docs/review/patterns/rewrites/I*.md` (corrections); `docs/review/patterns/sources/{nacto,dutch}.md`; `docs/review/patterns/viewer-inputs/*.md` for street widths.
4. Only then the web, for what's still missing and matters to the picture. Budget: about 25 web calls for the whole group.

**Streets that meet (Kevin's choice: "the one each rule is about").** Reuse the strip lists already drawn in `src/lib/data/street-configs/` (`loc-def-01.ts`, `col-def-01.ts`, `col-dth-07.ts`, `art-def-01.ts`...) for the same version, so an intersection's legs match the street pages. Name the file and version.

**Source rules.** Never open nacto.org, crow.nl or the CROW Kennisbank. Never get past a bot check. A search snippet is not a source. Open a source and find the figure before calling it SOURCED. Mark every figure `SOURCED (page ref N, or URL + place)`, `DECISION`, `DERIVED (how)` or `TYPICAL` (drawing assumption, no source). Downloads only in your scratch folder. Put no personal details in any request.

**Output:** `docs/review/patterns/viewer-inputs/junctions/<group>.md`. For each pattern:
- The setting: legs (compass position), which street each is, posted speed, traffic control.
- One table, rows = parts, columns = the versions present: control; lanes on each leg at the junction; corner radius; crosswalks (width, distance back from the curb line, raised or not, markings); refuge islands; bike treatment and its path through the junction (setback, crossing width); sidewalk; stop or yield lines and their distance; signals and phases; islands, aprons, diameters; parking clearance; lights, signs; anything that makes this pattern recognizable.
- For big layouts: distances between the parts in ft, which movements are rerouted and the path each takes, in order.
- For the crossing slice: which leg is cut, where, and its strips.
- Two or three sentences per version saying what differs from the version below it.
- `Questions for Kevin`: only real decisions, each with 2 to 4 options and a recommendation. Not questions the decisions already answer.

Be compact: tables, not prose. Don't touch any other file, don't commit, don't spawn agents. Report back in under 150 words: versions left out and why, contradictions found on live pages, and your questions.
