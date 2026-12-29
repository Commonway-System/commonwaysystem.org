# Live page fixes: checklist

Wrong or outdated facts on live pages, found during the 2026-12-29 research. Rechecked against the page files on 2026-12-29 (line numbers are from that day). Tick an item when it's fixed. Paths are under `src/routes/patterns/` unless they say otherwise.

**How to work through it**
1. Read the page's notes (`notes/<PATTERN-ID>.md`, especially "Corrections to the current page") and its rules in `docs/decisions.md`. `docs/decisions.md` wins where they differ.
2. Open the source before writing a new figure or section number. The notes are research, not proof.
3. Group A follows locked decisions, and Group B is plain corrections. Show Kevin anything in Group C, or any fix that turns out to need judgment, before changing it.
4. Fix the wrong fact only. Full page rewrites are a later stage.
5. Text also sits in the frontmatter (`description`, `llms`); change it there too.
6. Then the standing accessibility check on each touched page, `pnpm run check`, and a line per change in the day's changelog entry.

## A. Speeds that no longer match the decisions

Each is `<SpeedLimitSection speeds={[...]}>` plus the sentence under it. Search the rest of the site (Guide tables, pattern cards, other pages) for the old figures too; only these five pages were checked.

- [ ] `local-streets/living-street-woonerf` line 36: shows 20, "no exceptions". Now 10 mph.
- [ ] `local-streets/alley` line 32: shows 20, "no exceptions". Now 10 mph.
- [ ] `local-streets/festival-street` line 32: shows 20, "no exceptions". Now 15 mph without curbs, 20 with them.
- [ ] Those three also need the design speed exception: where state law blocks the right limit, design for the lower speed anyway, post the lowest legal limit, add an advisory sign, and encourage the town to ask its state for the lower limit.
- [ ] `arterials/parkway` line 30: shows 55, 45, 40, 35. Now 45 at most, and lower through villages and busy stops. Line 31 also says freeway-style parkways belong to Freeway, which still holds.
- [ ] `arterials/scenic-highway-byway` line 32: shows 55. Now 45, or 55 only with wide shoulders or a separate path and a cleared or protected roadside; below 45 through villages and busy stops.

## B. Plain corrections

**Wrong statements**
- [ ] `elements/transit-boarding-island` lines 3, 8 and 15: "without crossing the bike lane at grade". Riders cross the bike lane to reach the island.
- [ ] `intersections/grade-separated-interchange` line 14: "eliminating at-grade conflict entirely". Ramp ends are intersections.
- [ ] `elements/detectable-warning-surface` line 26: "without exception". See the notes (ELM-DWS-10) for the exceptions.
- [ ] `intersections/railroad-grade-crossing` line 37: calls the W10-5 sign "required". MUTCD 8B.16 says "should"; only the W10-5P plaque that goes with it is required. The decision asks for the sign at every humped crossing that can't be fixed yet, as Commonway's own rule. "3 inches at 30 ft" is AASHTO's, quoted in the FHWA handbook, not FDOT's.
- [ ] `elements/rrfb` reference 3 (lines 26 and 44): used backwards. The study found lower yielding on wider crossings.
- [ ] `elements/pedestrian-safety-island-refuge` line 44: the 0.54 factor (CMF Clearinghouse 175) compares with marked crosswalks without a raised median, not "unmarked" ones.
- [ ] `elements/sharrow` line 43: misdescribes the Chicago study. It compares areas, not streets.

**Wrong section numbers, titles and authors** (confirm each against the source text)
- [ ] `elements/bench`, `drinking-fountain`, `trash-recycling-receptacle`: PROWAG R212 is passenger loading zones. Street furniture is R209. Bins aren't named there: cite R302.2 and R402.
- [ ] `elements/pedestrian-signal` lines 42 and 43: MUTCD 4D.02 has no leading interval requirement; PROWAG R309 is transit stops, and signals are R306 to R308.
- [ ] `elements/bicycle-signal` line 41: MUTCD Chapter 9D is guide and service signs. Bicycle signals are Chapter 4H.
- [ ] `elements/buffered-bike-lane` line 42: buffered lanes are MUTCD 9E.06, not 9C.02.
- [ ] `elements/curb-cut-driveway-apron` line 51: cross slope is PROWAG R302.5, not R304.
- [ ] `elements/pedestrian-safety-island-refuge` line 45: wrong PROWAG section for islands (see notes).
- [ ] `facilities/transit-platform` line 42 and `transit-shelter` line 41: wrong PROWAG clauses (see notes).
- [ ] `intersections/driveway-curb-cut` line 43: cites PROWAG R302; check that it supports the sentence.
- [ ] `collectors/default` line 213 and `collectors/industrial-collector` line 213 (reference 7): link to the old *proposed* PROWAG. Point to the final 2023 text.
- [ ] `elements/pervious-strip`, `pervious-pavement`, `flow-through-planter`, `bioswale`: labeled *Urban Street Stormwater Guide*, but the links go to the *Urban Street Design Guide*.
- [ ] `corridors/rural-to-town-gateway` reference 2: "FHWA-SA-16-079" is the wrong number (it is Iowa TR-630).
- [ ] `elements/rumble-strip` line 42: the author list is wrong (see ELM-RMS-07).

**Working notes readers can see**
- [ ] `intersections/uncontrolled` line 36: "made explicit by the sentence added to this page's own Design notes".
- [ ] `collectors/rural-collector` line 173 and `arterials/boulevard` line 38: "open for correction".
- [ ] Milder, in Related patterns: `intersections/roundabout` line 45, `local-streets/local-transit` line 54, `collectors/collector-transit` line 53, `arterials/one-way-street` line 57. The Roundabout line also calls a turbo-roundabout "the step up"; the decision says it isn't one.

## C. Look closer, then ask Kevin

- [ ] GAO-26-107954 on `intersections/signal`, `intersections/protected-intersection` and `collectors/industrial-collector`: it compares vehicle types' odds of turning in fatal **pedestrian** crashes only. No cyclist finding, and no share of crashes from turning vehicles. Read each sentence that cites it, and reword or find another source.
- [ ] `intersections/protected-intersection` reference 1 (Falbo): check that its sentence claims only what the source says.
- [ ] Knightdale, NC link (404 on 2026-12-29) on `elements/curb-cut-driveway-apron` line 55 and `collectors/industrial-collector` line 223. Confirm in a browser. Never swap a link silently.
- [ ] `intersections/railroad-grade-crossing` line 40: "inter-track fencing" as a crossing treatment; check it against the source.
- [ ] `intersections/displaced-left-turn` line 49: a US patent with a legal-source chip. Other "Legal" chips also looked doubtful during the research.
- [ ] `arterials/boulevard` line 71: a 2002 book can't support Octavia Boulevard, which opened in 2005. Needs another source.
- [ ] `arterials/scenic-highway-byway`, `arterials/arterial-transit` and `corridors/transit-alignment-corridor`: each page's only citation doesn't support its sentence. Needs new sources.
- [ ] `local-streets/alley`: does it get the finished-street speed test (85 of 100 drivers at or under 15 mph, as on a Living Street)? The decision doesn't name Alley.
- [ ] `/retrofits/corridor/two-plus-one-road-cable-barrier/` (RFT-CDR-11): additions, not errors. Motorcyclists (Sweden's injury risk down 40 to 50% with cable, secondhand; a Dutch study still ranks a protected guardrail safer for riders; both in ELM-TRB-23), safe crossings and a separate path or wide shoulder, and "could the road run slower instead?" as the first question.

Each notes file has more under "Corrections to the current page".

## Already fixed (2026-12-29)

- PROWAG's legal status, on 16 pages. DOT adopted it for transit stops in the public right-of-way and GSA for federal property; DOJ, which covers ordinary streets, had not. Evidence: `notes/ELM-CRP-03.md`. **Recheck on the day of publishing.**
- Downtown Thoroughfare's 47% sentence, one Midblock Crossing citation, and commuter rail on Freeway-scale Transit.
- Working notes on Yield Street, Main Street and Frontage Road.
