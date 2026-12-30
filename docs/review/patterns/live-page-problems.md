# Live page fixes: checklist

**Status, 2026-12-29: Groups A and B are fixed, each checked against its source. Group C is done too, each change approved by Kevin. Nothing on this list is open.**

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

- [x] `local-streets/living-street-woonerf` line 36: shows 20, "no exceptions". Now 10 mph.
- [x] `local-streets/alley` line 32: shows 20, "no exceptions". Now 10 mph.
- [x] `local-streets/festival-street` line 32: shows 20, "no exceptions". Now 15 mph without curbs, 20 with them.
- [x] Those three also need the design speed exception: where state law blocks the right limit, design for the lower speed anyway, post the lowest legal limit, add an advisory sign, and encourage the town to ask its state for the lower limit.
- [x] `arterials/parkway` line 30: shows 55, 45, 40, 35. Now 45 at most, and lower through villages and busy stops. Line 31 also says freeway-style parkways belong to Freeway, which still holds.
- [x] `arterials/scenic-highway-byway` line 32: shows 55. Now 45, or 55 only with wide shoulders or a separate path and a cleared or protected roadside; below 45 through villages and busy stops.

## B. Plain corrections

**Wrong statements**
- [x] `elements/transit-boarding-island` lines 3, 8 and 15: "without crossing the bike lane at grade". Riders cross the bike lane to reach the island.
- [x] `intersections/grade-separated-interchange` line 14: "eliminating at-grade conflict entirely". Ramp ends are intersections.
- [x] `elements/detectable-warning-surface` line 26: "without exception". See the notes (ELM-DWS-10) for the exceptions.
- [x] `intersections/railroad-grade-crossing` line 37: calls the W10-5 sign "required". MUTCD 8B.16 says "should"; only the W10-5P plaque that goes with it is required. The decision asks for the sign at every humped crossing that can't be fixed yet, as Commonway's own rule. "3 inches at 30 ft" is AASHTO's, quoted in the FHWA handbook, not FDOT's.
- [x] `elements/rrfb` reference 3 (lines 26 and 44): used backwards. The study found lower yielding on wider crossings.
- [x] `elements/pedestrian-safety-island-refuge` line 44: the 0.54 factor (CMF Clearinghouse 175) compares with marked crosswalks without a raised median, not "unmarked" ones.
- [x] `elements/sharrow` line 43: misdescribes the Chicago study. It compares areas, not streets.

**Wrong section numbers, titles and authors** (confirm each against the source text)
- [x] `elements/bench`, `drinking-fountain`, `trash-recycling-receptacle`: PROWAG R212 is passenger loading zones. Street furniture is R209. Bins aren't named there: cite R302.2 and R402.
- [x] `elements/pedestrian-signal` lines 42 and 43: MUTCD 4D.02 has no leading interval requirement; PROWAG R309 is transit stops, and signals are R306 to R308.
- [x] `elements/bicycle-signal` line 41: MUTCD Chapter 9D is guide and service signs. Bicycle signals are Chapter 4H.
- [x] `elements/buffered-bike-lane` line 42: buffered lanes are MUTCD 9E.06, not 9C.02.
- [x] `elements/curb-cut-driveway-apron` line 51: cross slope is PROWAG R302.5, not R304.
- [x] `elements/pedestrian-safety-island-refuge` line 45: wrong PROWAG section for islands (see notes).
- [x] `facilities/transit-platform` line 42 and `transit-shelter` line 41: wrong PROWAG clauses (see notes).
- [x] `intersections/driveway-curb-cut` line 43: cites PROWAG R302; check that it supports the sentence.
- [x] `collectors/default` line 213 and `collectors/industrial-collector` line 213 (reference 7): link to the old *proposed* PROWAG. Point to the final 2023 text.
- [x] `elements/pervious-strip`, `pervious-pavement`, `flow-through-planter`, `bioswale`: labeled *Urban Street Stormwater Guide*, but the links go to the *Urban Street Design Guide*.
- [x] `corridors/rural-to-town-gateway` reference 2: "FHWA-SA-16-079" is the wrong number (it is Iowa TR-630).
- [x] `elements/rumble-strip` line 42: the author list is wrong (see ELM-RMS-07).

**Working notes readers can see**
- [x] `intersections/uncontrolled` line 36: "made explicit by the sentence added to this page's own Design notes".
- [x] `collectors/rural-collector` line 173 and `arterials/boulevard` line 38: "open for correction".
- [x] Milder, in Related patterns: `intersections/roundabout` line 45, `local-streets/local-transit` line 54, `collectors/collector-transit` line 53, `arterials/one-way-street` line 57. The Roundabout line also calls a turbo-roundabout "the step up"; the decision says it isn't one.

## C. Look closer, then ask Kevin

- [x] GAO-26-107954 on `intersections/signal`, `intersections/protected-intersection` and `collectors/industrial-collector`: it compares vehicle types' odds of turning in fatal **pedestrian** crashes only. No cyclist finding, and no share of crashes from turning vehicles. Read each sentence that cites it, and reword or find another source. *Checked on GAO's page, 2026-12-29: confirmed. Fixed with Kevin's approval, 2026-12-29: "In fatal pedestrian crashes, larger vehicles were more likely than cars to be turning; heavy trucks had at least 12 times the odds." Wang (the truck study) supports blind zones only.*
- [x] `intersections/protected-intersection` reference 1 (Falbo): check that its sentence claims only what the source says. *Checked 2026-12-29: it doesn't. The site calls its own design "exploratory and experimental" and doesn't show a "well-documented failure mode". Reworded with Kevin's approval, 2026-12-29.*
- [x] Knightdale, NC link (404 on 2026-12-29) on `elements/curb-cut-driveway-apron` line 55 and `collectors/industrial-collector` line 223. Confirm in a browser. Never swap a link silently. *Confirmed dead in the Browser pane, 2026-12-29. The whole-ordinance file dated 2026-08-19 is dead too. The town renames these files at each amendment; its ordinance page, https://www.knightdalenc.gov/unified-development-ordinance, stays put and lists the current Chapter 7 (`07-development-standards-111826.pdf`), which still has the rule (page 2). Both pages now link to the ordinance page, with Kevin's approval, 2026-12-29.*
- [x] `intersections/railroad-grade-crossing` line 40: "inter-track fencing" as a crossing treatment; check it against the source. *2026-12-29: the cited FRA report opens in the Browser pane and has a section on fencing (3.13, page 40), not read yet; the Handbook (p. 121) also lists fencing. "Inter-track" is unconfirmed. Changed to "fencing" with Kevin's approval, 2026-12-29.*
- [x] `intersections/displaced-left-turn` line 49: a US patent with a legal-source chip. *Replaced with FHWA-HRT-09-060 with Kevin's approval, 2026-12-29; the claim that it costs more than the U-turn designs is gone (no source).* Other "Legal" chips also looked doubtful during the research.
- [x] `arterials/boulevard` line 71: a 2002 book can't support Octavia Boulevard, which opened in 2005. *Fixed with Kevin's approval, 2026-12-29: Octavia now cites San Francisco's Better Streets Plan (reference 3), which names it; the book is cited for the general form only and marked as not read.*
- [x] `arterials/scenic-highway-byway`: its only citation didn't support its sentence. *New opening with Kevin's approval, 2026-12-29: 23 U.S.C. 162 and Maryland's byway guide.*
- [x] `arterials/arterial-transit`: its only citation didn't support its sentence. *New Design notes with Kevin's approval, 2026-12-29: 49 U.S.C. 5309, EMBARQ 2012 p. 30, and NACTO for left turns. NACTO's Center Transitway page showed a bot check in both browsers that day, so the reference links to the whole guide and rests on our earlier notes.*
- [x] `corridors/transit-alignment-corridor`: its only citation didn't support its sentence. *Fixed with Kevin's approval, 2026-12-29: the claim is labeled as Commonway's judgment, NACTO is removed, and the Twin Cities, UC Berkeley (abstract only) and Bay Area sources are added.*
- [x] `/retrofits/intersection/displaced-left-turn-dlt-retrofit/` lines 43, 69 and 76: the same patent and the same unsupported claim (costs more than the U-turn designs) as the Displaced Left-Turn pattern page. Same fix made with Kevin's approval, 2026-12-29.
- [x] `local-streets/alley`: does it get the finished-street speed test (85 of 100 drivers at or under 15 mph, as on a Living Street)? The decision doesn't name Alley. *Kevin: yes, 2026-12-29. Added to the page and to `docs/decisions.md`.*
- [x] `/retrofits/corridor/two-plus-one-road-cable-barrier/` reference 1 (Vadeby, VTI slides on trafikverket.se): dead link, 404 in curl and the Browser pane, 2026-12-29. *Replaced with Kevin's approval, 2026-12-29, by Stigson, Kullgren and Andersson, The Vision Zero Handbook (2022), PDF p. 13: deaths down about 79% (Carlsson 2009, not read) and deaths and serious injuries down 50% (Vadeby 2016, read for the Rural Collector notes, S48). The 77, 51 and 63% figures are gone.*
- [x] `/retrofits/corridor/two-plus-one-road-cable-barrier/` (RFT-CDR-11): additions, not errors. *All three added with Kevin's approval, 2026-12-29.* Motorcyclists (Sweden's injury risk down 40 to 50% with cable, secondhand; a Dutch study still ranks a protected guardrail safer for riders; both in ELM-TRB-23), safe crossings and a separate path or wide shoulder, and "could the road run slower instead?" as the first question.

Each notes file has more under "Corrections to the current page".

## Already fixed (2026-12-29)

- PROWAG's legal status, on 16 pages. DOT adopted it for transit stops in the public right-of-way and GSA for federal property; DOJ, which covers ordinary streets, had not. Evidence: `notes/ELM-CRP-03.md`. **Recheck on the day of publishing.**
- Downtown Thoroughfare's 47% sentence, one Midblock Crossing citation, and commuter rail on Freeway-scale Transit.
- Working notes on Yield Street, Main Street and Frontage Road.
