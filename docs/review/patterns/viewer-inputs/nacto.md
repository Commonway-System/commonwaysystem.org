# NACTO column: Pattern viewer inputs (2026-12-30)

Owner: NACTO column only. Brief: `docs/review/patterns/viewer-inputs/BRIEF.md`.

## How this was compiled

- No web use. Everything comes from three places:
  1. `docs/review/patterns/sources/nacto.md`: a text digest of nacto.org pages, read 2026-12-29 (live pages, text only). Drawings and image-only dimensions were not captured. Line numbers below are of this file unless marked otherwise.
  2. `docs/review/collectors/collector-transit.md` and the other collector notes. They quote NACTO pages that Kevin's Chrome session read on 2026-12-26. Those are marked **CN** here (recorded, not re-read by this pass).
  3. `docs/review/patterns/notes/<ID>.md` for the seven streets. Used for what each page currently claims, not as a NACTO source.
- NACTO gives feet. The digest has no metric figures, so none are shown.
- Labels: SOURCED (NACTO states it), DERIVED (arithmetic shown), SUBSTITUTE (step 1: nearest NACTO equivalent under another name, which differs from our street, stated), SILENT (page read, says nothing), GAP (could not be read: image-only drawing, truncated text, or broken table). PRIMARY for NACTO pages; evidence tier is "precedent" unless a row says otherwise.
- The "Disagrees" lines are judged from the pattern notes, not from the live pages on our site.
- Source numbers S1 to S49 are in the list at the end. S-numbers are local to this file.
- Line numbers in the tables were checked against the digest. Some line ranges in the source list are the span of a section, estimated from its heading (for example S12, S13, S20, S25 and the Lane Width "about lines 144 to 148" note). Treat those as locators, not exact lines.

---

## 1. ART-DEF-01 Default Arterial (Urban 35 mph; Suburban 45 mph)

**Whole cross-section:** none. NACTO has no whole street for a one- or two-lane-each-way arterial with a raised median. Nearest whole street: Downtown 2-Way Street, 50 ft roadway in 80 ft right of way, interim drawing (line 120) [S7]. **SUBSTITUTE, step 1.** It has no raised median, and its strips are not broken down in the digest.

| Strip (curb to curb, left to right) | Width (ft) | Label | Source |
|---|---|---|---|
| Sidewalk clear | 6 desired minimum, 5 absolute; 8 desired next to moving traffic | SOURCED | [S10] Sidewalk Design, line 292 |
| Buffer, sidewalk to traffic | 2 (part of the 8 ft figure as written) | SOURCED | [S10] line 292 |
| Frontage and furniture zones | none | SILENT | [S9] Sidewalk Zones, line 223 |
| Protected bike lane, one-way, each side: lane | 5 min; 6 to 9 preferred | SOURCED | [S29] line 492 |
| Protected bike lane: rideable width | 6.5 to 7 min; 8 to 12.5 preferred | SOURCED | [S29] line 492 |
| Bike buffer | 2 min, 2 to 5 preferred; 3 or more above 25 mph | SOURCED | [S29] line 492; [S30] section at lines 500 to 504 |
| Travel lane, each direction | 10 up to 35 mph; one 11 ft lane each way only on truck or transit routes; over 11 "should not be used" | SOURCED | [S29] line 494; [S8] Lane Width, lines 140 to 142 |
| Raised median | width: none. Refuge island 6 min, 8 to 10 preferred, ideal 40 ft long (island, not median) | SILENT for median; SUBSTITUTE (step 1) for island | [S11] Pedestrian Safety Islands, line 349 |
| Center line | none (raised median) | SILENT | n/a |
| Crosswalk | striped at signals, at least as wide as the walkway; midblock stop line 20 to 50 ft back | SOURCED | [S12] line 334; [S13] line 341 |
| Parking | not part of this type. If added, parking lane 7 to 9 ft generally | SILENT for the type; SOURCED for the element | [S8] line 143 |
| Bus stop | none on this type | SILENT | see LOC rows |

- **Speed:** urban arterial target max 35 mph (line 412) [S14]. Suburban 45 mph: SILENT, because NACTO's guides are urban. *City Limits* risk matrix (read by screenshot): 35 only for low activity with low conflict; high activity gets 25 only with low conflict and 20 with moderate or high conflict [S48, digest lines 820 to 828].
- **Slowing features:** NACTO lists median, pinchpoint, chicane, speed hump and others with no effect sizes (line 420) [S18]. Speed hump: 3 to 4 in high, 12 to 14 ft wide, spacing max 500 ft for 25 to 35 mph (lines 190 to 197) [S15]. NACTO says humps suit mostly residential and low-speed streets (section "Vertical Speed Control Elements") [S25].
- **Center line:** SILENT (raised median).
- **Crossing:** see table. Pedestrian refuge islands ideally 40 ft long (line 349).
- **Total right of way:** none given for this type.

**Substitute note:** Downtown 2-Way Street (line 120, [S7]) is downtown, with bike lanes or cycle tracks and bus bulbs, and has no raised median. Use it for the overall shape only. Strip widths inside its drawing are GAP.

**Disagrees with the page (from the note, ART-DEF-01.md):**
- Lane width: the page's 12 ft at 50 to 55 mph is above NACTO's 11 ft limit (lines 141 to 142). That limit is written for urban streets, so the page's high-speed case is outside NACTO's scope. Not a direct conflict, but say so.
- Protected lane: the locked 7 ft sits below NACTO's preferred rideable width of 8 to 12.5 ft (line 492). NACTO's "rideable width" may not mean the same thing as our lane width. Needs a decision (question 1).
- Buffer: 3 ft above 25 mph matches NACTO (lines 500 to 504).

**Still missing:**
- Whole cross-section for a 1 to 2 lane each way arterial with raised median. Probable page, unverified: USDG "Medians", `https://nacto.org/publication/urban-street-design-guide/street-design-elements/medians/`. Open it and read its widths and median section.
- Protected lane with a raised or sidewalk-level edge. Digest says that part of the page was truncated (line 500 section, "Not read: raised and sidewalk-level lanes"). Open `https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/separating-protected-bike-lanes/` and read to the end. **GAP.**
- Sidewalk buffer and furniture-zone widths. Digest says silent (line 223). Check the drawings on `https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-zones/`. **GAP** until then.
- Suburban 45 mph: no NACTO page. Confirm NACTO's scope on the UBDG "About the Guide" page, `https://nacto.org/publication/urban-bikeway-design-guide/about-the-guide/` (read as CN, rural-collector.md line 450). Expect: no answer.

---

## 2. ART-OWS-06 One-Way Street (Urban arterial, 25 mph)

**Whole cross-section:** Downtown 1-Way Street, 46 ft roadway in 86 ft right of way (line 111) [S6]. **SUBSTITUTE, step 1.** It is a one-way downtown street that narrows with cycle tracks and transit lanes. The page itself is **SILENT on lane widths and speed** (lines 113 to 115).

| Strip (left to right, one-way flow) | Width (ft) | Label | Source |
|---|---|---|---|
| Left contraflow bike lane (against traffic) | one-way lane: 6.5 to 7 min, 8 to 12.5 rideable preferred. Two-way protected lane: 13 min, 8 absolute for short segments | SOURCED for two-way; SILENT for one contraflow lane alone | [S29] line 492; two-way at line 841 (digest section 7b) |
| Left buffer, or parking buffer | 2 min; 3 min beside parking; 3 or more above 25 mph | SOURCED | [S30] lines 500 to 504 |
| Left-side bus conflict | "left-side raised or parking-buffered cycle track avoids bus conflicts" | SOURCED (no width) | [S6] line 113 |
| Travel lanes (one-way) | 10 urban; 11 on transit or truck routes | SOURCED | [S8] lines 140 to 141 |
| Curbside bus lane | 10 to 12 including gutter; 11 preferred below 25 mph; 12 if buses are beside it | SOURCED | [S39] Curbside Transit Lane, line 749 |
| Offset bus lane (alternative) | 10 to 11; may narrow to 9 at stops | SOURCED | [S38] Offset Transit Lane, section lines 740 to 745 |
| Bus lane beside an opposing bus | 11 to 12 | SOURCED | [S37] Vehicle Widths and Buffers, line 775 |
| Right bike lane: lane | 5 min; 6 to 9 preferred | SOURCED | [S29] line 492 |
| Right bike lane: rideable | 6.5 to 7 min; 8 to 12.5 preferred | SOURCED | [S29] line 492 |
| Right bike buffer | 2 min; 3 beside parking | SOURCED | [S30] lines 500 to 504 |
| Right sidewalk | 8 next to moving traffic, with 2 ft buffer; through zone 8 to 12 downtown and commercial | SOURCED (8 ft, line 292); SUBSTITUTE step 1 (8 to 12, line 220) | [S10] line 292; [S9] line 220 |
| Frontage and furniture zones | none | SILENT | [S9] line 223 |
| Parking | not on this type. If added, 7 to 9 generally; up to 15 where loading | SOURCED for element | [S8] line 143 |
| Center line | none on one-way | SILENT | n/a |
| Crosswalk | striped at signals, at least as wide as the walkway; advance stop bar at least 8 ft before it; refuge islands 6 min | SOURCED | [S12] lines 334 to 335; [S11] line 349 |
| Signal head start | 3 to 7 s, up to 10 s for long crossings | SOURCED | [S24] Phasing Examples, digest lines 384 to 392 |
| Bus stop: side boarding island | 8 ft wide, 5 ft long per door; island 9 ft or more (8 without amenities); bike lane can narrow to 5 to 6 ft at the stop | SOURCED | [S43] line 679; [S33] lines 848 to 849 |
| Bus stop: boarding bulb | 5 by 8 ft per accessible door; 10 ft clear beside crosswalk; typically 6 to 8 ft out | SOURCED | [S44] lines 685 to 692 |

- **Speed:** 25 mph on the page. *City Limits* gives 25 only for high activity with low conflict; 20 for high activity with moderate conflict (lines 820 to 828) [S48]. Progression at or below target speed, 15 to 20 mph downtown (lines 401 to 405) [S23].
- **Slowing features:** none specified for this type in NACTO's pages read. Signal timing is the tool named (line 401 onward).
- **Center line:** SILENT (one-way).
- **Crossing:** signalized crossings striped; head start (above). Bus stops: far-side preferred with transit lanes (line 655) [S40].
- **Total right of way:** 86 ft (line 111).

**Substitute note:** Downtown 1-Way (46 ft roadway, 86 ft right of way) is the nearest whole one-way street. Our street is an Urban arterial at 25 mph. NACTO's page does not give its lane widths. Use the strip rows above, not the drawing total.

**Disagrees with the page (from the note, ART-OWS-06.md):**
- Speed: 25 mph. NACTO's matrix gives 20 for high activity with moderate conflict. The page needs its conflict level stated (three or more crossing points per quarter mile counts as high conflict, *City Limits* Quick Guide, digest lines 781 to 789).
- Contraflow width: NACTO's two-way protected lane is at least 13 ft (line 841). The locked decision uses 12 ft for the discouraged two-way fallback. Check which width the page means for a contraflow lane (question 2).
- Right bike lane: 7 ft is below NACTO's preferred rideable 8 ft (line 492). Same issue as ART-DEF-01.

**Still missing:**
- Whole street with contraflow lane, bus lane and bike lanes both sides at 25 mph. No match in the digest. Read the rest of `https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/` (the digest cut it off at line 498; the two-way and contraflow figures at lines 839 to 845 come from a second pass). Probable separate page, unverified: `https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/contraflow-bike-lanes/`. **GAP** until read.
- Drawing labels for Downtown 1-Way (sidewalk, bike lane, bus lane). Image-only. Open `https://nacto.org/publication/urban-street-design-guide/streets/downtown-1-way-street/` and read the drawing caption. **GAP.**
- Contraflow signal phasing: the digest notes "contextual guidance for phase separation" (line 560) but has no body text. Open `https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/signal-phasing-and-timing-strategies/contextual-guidance-for-phase-separation/`.

---

## 3. LOC-MST-05 Main Street (small-town or neighborhood shopping street, 20 mph)

**Whole cross-section:** Neighborhood Main Street, 64 ft roadway in 94 ft right of way (line 86) [S3]. **SOURCED for the two totals.** The strips inside the drawing are GAP.

| Strip (left to right) | Width (ft) | Label | Source |
|---|---|---|---|
| Sidewalk clear | 8 to 12 downtown and commercial through zone; 5 to 7 residential. Page itself: SILENT on sidewalk | SUBSTITUTE, step 1 (commercial range) | [S9] line 220; [S10] line 292 (6 desired, 5 absolute) |
| Frontage and furniture zones | none | SILENT | [S9] line 223 |
| Buffer zone (parking, bike parking, bike lanes, parklets) | width none | SILENT | [S9] line 222 |
| Parking lane | 7 to 9 generally; up to 15 where loading or double parking | SOURCED | [S8] line 143 |
| Bike buffer and bike lane | drawing keeps a 6 ft island by tapering the bike buffer (line 86). Constrained lane: 6 to 7 preferred, 4 min at curb; 3 ft parking buffer; lane plus buffer min 5 ft beside parking; buffered total 7 to 9 | SOURCED for element; not drawn on the page | [S28] Constrained Bike Lanes, lines 485 to 487 |
| Travel lane | 10 at 35 mph or less; 9 where transit or trucks are rare | SOURCED for element; page SILENT on lane width (line 88) | [S28] line 486 |
| Center | two lanes or a two-way left-turn lane: "nearly half" less crash risk, citing a 1999 study | SOURCED (precedent; study cited by NACTO) | [S3] line 85 |
| Refuge island | 6 min; 8 to 10 preferred; ideal refuge 40 ft long | SOURCED for element | [S11] line 349 |
| Crosswalk | midblock stop lines 20 to 50 ft back; always striped; raised at parks, schools and local street crossings | SOURCED | [S13] lines 341 to 344 |
| Bus stop | SILENT on this page. Near-side pull-out set back 15 ft from crosswalk (line 659) | SILENT for the page; SOURCED for the element | [S40] line 659 |

- **Speed:** page is SILENT ("see City Limits", line 88). *City Limits*: two-lane downtown two-way streets, 20 mph (pp. 50 and 55), recorded in `docs/review/collectors/downtown-thoroughfare.md`, not re-read here [S49, CN].
- **Slowing features:** speed table 22 ft long, 3 to 3.5 in high, may be a raised crossing (lines 200 to 203) [S17]. NACTO wants target speed at 20 or less for slowing features "unless otherwise desired" (section "Vertical Speed Control Elements") [S25]. Conventional curb extensions where parking exists (section "Curb Extensions") [S19].
- **Center line:** two-way left-turn lane or two lanes, per above.
- **Total right of way:** 94 ft (line 86).

**Disagrees with the page (from the note, LOC-MST-05.md):**
- Reference 1 (NACTO Neighborhood Main Street) is attached to a density claim it does not support (note line 184). It is a citation problem, not a figure problem. Move it to a design sentence (crossings, parking, speed).
- No figure found that contradicts the page's 20 mph. NACTO's own matrix gives 20 for high activity with moderate conflict.

**Still missing:**
- Strip widths inside the Neighborhood Main Street drawing (sidewalk, parking, bike buffer). Image-only. Read the drawing caption at `https://nacto.org/publication/urban-street-design-guide/streets/neighborhood-main-street/`. **GAP.**
- Furniture and frontage zone widths on Sidewalk Zones. Digest says SILENT (line 223). Drawings may hold numbers: `https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-zones/`.
- Main Street speed in the City Limits PDF, pp. 49 to 50. Recheck the 20 mph directly (carried from a collector note, not re-read): `https://nacto.org/wp-content/uploads/NACTO_CityLimits_SinglePages-1.pdf`.

---

## 4. LOC-YLD-07 Yield Street (two-way, parking both sides, one shared lane)

**Whole cross-section:** Yield Street, 30 ft roadway in 45 ft right of way (line 35) [S2]. **SOURCED for the totals.** The strips inside the drawing are GAP.

| Strip (left to right) | Width (ft) | Label | Source |
|---|---|---|---|
| Sidewalk clear | none given for Yield | SILENT on Yield. SUBSTITUTE, step 1: residential through zone 5 to 7 | [S9] line 220; [S10] line 292 (5 absolute) |
| Planting or furnishing | none given | SILENT | [S9] line 222 |
| Parking lane, each side | 7 to 9 generally | SOURCED for element | [S8] line 143 |
| Parking both sides, total street | 24 to 28 ft at most (with parking both sides, works best); 16 ft if one side only | SOURCED | [S2] line 34 |
| Travelled way between parked cars | 10 (at 24 total) to 14 (at 28 total) with 7 ft parking each side | DERIVED: 24 minus 14; 28 minus 14 | arithmetic on [S2] line 34 and [S8] line 143 |
| Driveway | sidewalk material and grade continue across | SOURCED (no width) | [S2] line 36 |
| Center line | dashed or none on low- and medium-volume two-way streets | SOURCED | [S8] Lane Width, section "Lane Width" (about lines 144 to 148) |
| Crosswalk | Yield page SILENT. Pinchpoints on low-volume streets need no marked crosswalk unless over 2,000 to 3,000 vehicles a day | SILENT for Yield; SOURCED for pinchpoint | [S19] Pinchpoint, section lines 168 to 172 |

- **Speed:** "low expected speeds," with no number (line 32). Shared Spaces: 10 mph or less, as low as 5 (section "Shared Spaces") [S32]. The 10 to 20 mph figure in the note is from UBDG Bike Boulevards (line 463), labeled as a cross-reference: SUBSTITUTE, step 1.
- **Slowing features:** speed hump spacing max 500 ft at 25 to 35 mph (lines 190 to 197) [S15]; UBDG typical 150 to 300 ft (line 603) [S31]. Yield page is SILENT on passing gap spacing (line 39).
- **Fire access:** SILENT (line 39).
- **Total right of way:** 45 ft (line 35).

**Disagrees with the page (from the note, LOC-YLD-07.md):**
- One-side parking at 16 ft: NACTO allows it (line 34). The page says it should not be used because it leaves too little room for a fire truck. That is a judgment call. Keep it, but say NACTO allows 16 ft and why we don't (question 3). The page's reason is not NACTO's.
- The note says the current image shows no gaps, "the condition NACTO advises against." NACTO says to keep parking at 40 to 60 percent or less occupied and to stagger it (line 33). It does not mention "no gaps." Quote NACTO's wording, not the note's.
- Width 26 ft: consistent with NACTO's 24 to 28 ft range.

**Still missing:**
- Strip widths inside the Yield Street drawing (sidewalk, planting, parking). Image-only: `https://nacto.org/publication/urban-street-design-guide/streets/yield-street/` (read the drawing caption). **GAP.**
- Passing gap length and fire access width. NACTO is SILENT on both (line 39). No probable page found in the digest. Likely none in NACTO. Say so on the page.

---

## 5. LOC-BBG-12 Bicycle Boulevard (quiet street that is a main bike route)

**Whole cross-section:** none. NACTO's Bike Boulevards page gives thresholds, not a street. Nearest whole street: Neighborhood Street, 30 ft roadway in 50 ft right of way (line 24) [S1]. **SUBSTITUTE, step 1.** Its page recommends left-side bike lanes, which a Bicycle Boulevard does not use.

| Strip (left to right) | Width (ft) | Label | Source |
|---|---|---|---|
| Sidewalk clear | 5 to 7 residential through zone; 6 desired, 5 absolute | SUBSTITUTE, step 1; SOURCED for the general minimum | [S9] line 220; [S10] line 292 |
| Parking lane | 7 to 9 generally | SOURCED for element | [S8] line 143 |
| Sharrow position (from curb) | 4 or more without parking; 12 to 14 with parking | SOURCED | [S27] Bike Boulevards, line 464 |
| Motor space threshold | 24 or more two-way, 15 or more one-way | SOURCED | [S27] line 463 |
| Motor lane by lane width | table: 9 ft lane 11 (sharrow from curb?) / 4; 10 ft lane 12 / 5; 11 ft or more 13 / 6 | SOURCED numbers, column labels unclear in the digest | [S27] line 464 |
| Center line | none; remove any existing | SOURCED | [S27] line 464 |
| Crosswalk and crossing aids | RRFB, hybrid beacon, half or full signal, crossing islands at major crossings; refuge island 6 min | SOURCED | [S27] line 466; [S11] line 349 |
| Stop signs | face the cross street; all-way only if warranted | SOURCED | [S27] line 466 |
| Bus stop | SILENT | SILENT | n/a |

- **Speed:** AA&A target 20 mph; outer limit 25 mph at the 95th percentile (lines 460 to 461) [S27].
- **Volume:** AA&A target 500 a day and 50 an hour; workable to 2,000 if the 95th percentile is 20 or less; generally worthwhile at 3,000 or less (lines 460 to 461). Two-way totals.
- **Slowing features:** humps and cushions 150 to 300 ft typical, max 500 ft; 3 to 4 in high; cushions about 7 ft wide with 4 ft gaps (line 603) [S31]. Chicanes and pinch points, which must be wider than the parking lane to work (line 604). Diverters (line 605).
- **Center line:** none.
- **Total right of way:** none for this type.

**Disagrees with the page (from the note, LOC-BBG-12.md):**
- The page's 2,000 maximum and 1,000 target are stricter than NACTO's 3,000 outer limit (line 460). Not a contradiction. NACTO's all-ages target is 500, which the page does not mention. The note already recommends adding it.
- Slowing features every 200 to 250 ft (locked) sit inside NACTO's 150 to 300 typical range (line 603). Consistent.

**Still missing:**
- Total width and a drawing for a Bicycle Boulevard. Image-only. Read the drawing captions at `https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/bike-boulevards/`. **GAP.**
- Meaning of the offset table on line 464 (which column is the sharrow offset). Same page, drawing or table. **GAP** until read.
- Crossing a bigger street with at least 50 chances an hour: not in NACTO's digest. Probable page, unverified: the UBDG crossing-aid section, `https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/`. Expect a GAP.

---

## 6. LOC-LTR-10 Local Transit (local street with a bus route)

**Whole cross-section:** Enhanced Neighborhood Transit Street, 38 ft curb to curb in 62 ft right of way (line 769) [S35]. Lane and parking breakdown: GAP (drawing only). Also **CN:** Neighborhood Transit Street with Bike Lane, 50 ft roadway (`docs/review/collectors/collector-transit.md` line 406) [S36, SECONDARY, recorded not re-read].

| Strip (left to right) | Width (ft) | Label | Source |
|---|---|---|---|
| Sidewalk clear | none on Enhanced page; residential 5 to 7 | SILENT on page; SUBSTITUTE, step 1 | [S9] line 220 |
| Planting | none | SILENT | [S9] line 222 |
| Parking | priced parking named, no width | SILENT (width) | [S35] lines 767 to 773 |
| Bike lane, protected | 5 min; 6 to 9 preferred; buffer 2 min | SOURCED for element | [S29] line 492; [S30] lines 500 to 504 |
| Bike lane at a stop | 5 to 6 ft possible; tapers 3:1 | SOURCED | [S33] line 849 |
| Travel lane | one 11 ft lane each way on bus routes; 10 ft at 35 mph or less "still supports transit" | SOURCED | [S8] line 141; UBDG via CN `collector-transit.md` line 47 |
| Bus lane beside curb or opposing bus | 11 to 12 | SOURCED | [S37] line 775 |
| In-lane stop, far side preferred | 10 ft clear from crosswalk or curb return; 5 ft curb per door; bulbs or islands 6 to 10 | SOURCED | [S41] lines 665 to 666 |
| In-lane platform length | table broken on NACTO's page | GAP | [S41] |
| Side boarding island | 8 ft wide by 5 ft long per door; island 9 ft or more (8 without amenities); near-level 9.5 to 12 in | SOURCED | [S43] line 679; [S33] line 848 |
| Bike channel at island | width SILENT in text read | SILENT | [S43] line 683 |
| Island length, one 40 ft bus | 35 near-side, 55 for 60 ft, 80 for 80 ft, 115 for 120 ft; midblock 45 / 65 / 90 / 130 | SOURCED | [S33] line 850 |
| Boarding bulb | 5 by 8 ft per door; 4 ft clear path; typically 6 to 8 ft out | SOURCED | [S44] lines 685 to 692 |
| Pull-out stop | near-side 15 ft from crosswalk; bus zone 100 ft (40 ft bus) near-side | SOURCED | [S40] line 659; [S45] pull-out lengths |
| Platform height | near-level 8 to 11 in; curb 4 to 6 in; ramp rules | SOURCED | [S42] line 671 |
| Stop spacing | 800 ft local | SOURCED | [S46] lines 699 to 706 |

- **Speed:** no number in the digest for neighborhood transit streets. Speed cushions "sized for buses to straddle" (line 773) [S35]. Cushions optional on bus routes with driver coordination (speed cushion page) [S16].
- **Slowing features:** cushion gap size: SILENT (cushion page).
- **Crossing:** midblock needs a signal or a calmed crossing; last resort where neither is possible (line 658) [S40]. An unsignalized crossing at a transit stop needs an enhancement or an actuated signal (section "Midblock Crosswalks") [S13].
- **Frequency:** a shared space may degrade at 10 to 12 buses an hour (lines 762 to 766) [S47]. NACTO's protected-lane guide cites bus headways of 4 minutes or less (CN `collector-transit.md` line 435) [S29, recorded].
- **Total right of way:** 62 ft (line 769).

**Disagrees with the page (from the note, LOC-LTR-10.md):**
- Stop set-back: the page sets 59 ft (BC Transit) against "NACTO's 10 ft minimum." NACTO's 10 ft is a clearance from the crosswalk for in-lane stops (line 665). It is not a rule about a stopped bus blocking sight lines. NACTO's nearest figure to the page's case is the 15 ft near-side pull-out set-back (line 659), which the page does not cite (question 5).
- Platform height: the locked 8 to 11 in matches NACTO's Platform Height page (line 671). NACTO's own side-island page says 9.5 to 12 in (line 679), and its UBDG boarding-island page says 3 to 6 in (line 848). The inconsistency is NACTO's, and the page should say so (question 4).
- Stop spacing: NACTO's 800 ft local figure (line 701) sits against its own 1,200 to 1,400 ft local-only corridor figure (line 702). Same page, two numbers. Say so if the page cites either.

**Still missing:**
- In-lane platform length table. Broken on NACTO's page (line 663 to 668). Try the Transit Street Design Guide PDF, file name unknown, or the stop-placement page `https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/stop-placement-intersection-configuration/`. **GAP.**
- Lane and parking breakdown for Enhanced Neighborhood Transit Street: drawing only. `https://nacto.org/publication/transit-street-design-guide/transit-streets/two-way-streets/enhanced-neighborhood-transit-street/`. **GAP.**
- Neighborhood Transit Street with Bike Lane, read directly (only recorded in CN): `https://nacto.org/publication/transit-street-design-guide/transit-streets/two-way-streets/neighborhood-transit-street-with-bike-lane/`.
- Bike channel width at side islands: drawing labels on `https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-configurations/side-boarding-island-stop/`. **GAP.**
- Bus stop set-back from an unsignalized crossing when a stopped bus blocks passing: NACTO SILENT in the digest. Probable page, unverified: TSDG "Stop Placement" PDF. Expect none.

---

## 7. LOC-FSR-04 Frontage (service) road, calm access lane beside an arterial

**Whole cross-section:** Boulevard, 116 ft roadway in 164 ft right of way (line 93) [S4]. Multiway: a central throughway with frontage (access) roads on each side. Lane widths, speeds and volumes: SILENT (line 98). Also Residential Boulevard, 80 ft roadway in 110 ft right of way (line 103) [S5]. **No whole frontage road in NACTO's digest.** The 116 ft total contains the access road, so it cannot be split: **GAP.**

| Strip (left to right) | Width (ft) | Label | Source |
|---|---|---|---|
| Sidewalk clear | 6 desired, 5 absolute; 8 next to moving traffic | SUBSTITUTE, step 1 (Boulevard silent) | [S10] line 292 |
| Buffer, sidewalk to access lane | 2 ft buffer next to moving traffic | SUBSTITUTE, step 1 | [S10] line 292 |
| Access lane | Boulevard SILENT on lane width (line 98). General urban lane 10 | SILENT on page; SUBSTITUTE, step 1 | [S8] line 140 |
| Parking, extra (back-in possible) | width none on Boulevard. Parking lane 7 to 9 generally | SILENT on page; SUBSTITUTE, step 1 | [S4] line 95; [S8] line 143 |
| Bike lane (if any) | Residential Boulevard: raised cycle track along the median avoids driveways and double parking (line 104). Protected lane 5 min, 6 to 9 preferred; buffer 2 min | SUBSTITUTE, step 1 for width; SOURCED for element | [S5] line 104; [S29] line 492 |
| Median or strip between access lane and main road | width none. Median separates through and access lanes; median shared-use path needs careful crossing design (line 96). Refuge island 6 min, 8 to 10 preferred | SILENT for width; SUBSTITUTE for island | [S4] line 96; [S11] line 349 |
| Through lanes | Boulevard SILENT (line 98). General 10 ft | SILENT on page; SUBSTITUTE | [S8] line 140 |
| Crossing | frontage roads generally stop-controlled; where cross traffic leaves no gaps, force turns or signalize with the throughway | SOURCED | [S4] line 94 |

- **Speed:** design speed for urban collector or local, max 30 mph (line 412) [S14]. Boulevard SILENT on speeds (line 98).
- **Slowing features:** traffic calming, pedestrian lighting and trees on frontage roads (line 95). Speed cushions and curb extensions where transit uses them (line 95) [S4].
- **Entry from main road:** NACTO's general rule is to remove slip lanes at junctions (section "Intersection Design Principles") [S22].
- **Fire access:** SILENT (Boulevard, Residential Boulevard).
- **Total right of way:** 164 ft (Boulevard, line 93); 110 ft (Residential Boulevard, line 103).

**Substitute note:** the Boulevard total contains through lanes and access roads. Use the strip rows above for the access lane, not the total.

**Disagrees with the page (from the note, LOC-FSR-04.md):**
- Locked decision: "Frontage Road and Boulevard side lanes keep 14 ft clear for fire trucks." NACTO is SILENT on fire access for Boulevards, so NACTO gives no basis for 14 ft. Label it as Commonway's own.
- Entry rule (cross street or tight raised entry) agrees with NACTO's advice to remove slip lanes (section "Intersection Design Principles") [S22]. Consistent.

**Still missing:**
- Drawing labels for the Boulevard cross-section: access-lane width, median width, planting. Image-only. `https://nacto.org/publication/urban-street-design-guide/streets/boulevard/`. **GAP.**
- Access-road lane width and multiway detail. Probable page, unverified: `https://nacto.org/publication/urban-street-design-guide/streets/multiway-boulevard/`. Check whether it exists before citing.
- Median width. Probable page, unverified: USDG "Medians", `https://nacto.org/publication/urban-street-design-guide/street-design-elements/medians/`.
- Fire access on access roads: expect none in NACTO. Say so.

---

## Source list (NACTO column)

All are NACTO pages, PRIMARY, read on nacto.org on 2026-12-29 via `docs/review/patterns/sources/nacto.md` unless marked. Evidence tier: precedent for dimensions and design rules; the crash figures NACTO cites inside its pages are noted where used.

- **S1** NACTO, *Urban Street Design Guide* (2013), Neighborhood Street. https://nacto.org/publication/urban-street-design-guide/streets/neighborhood-street/ (lines 22 to 28). Precedent.
- **S2** NACTO, USDG, Yield Street. https://nacto.org/publication/urban-street-design-guide/streets/yield-street/ (lines 30 to 39). Precedent.
- **S3** NACTO, USDG, Neighborhood Main Street. https://nacto.org/publication/urban-street-design-guide/streets/neighborhood-main-street/ (lines 81 to 88). Precedent; the 1999 crash figure is NACTO's citation.
- **S4** NACTO, USDG, Boulevard. https://nacto.org/publication/urban-street-design-guide/streets/boulevard/ (lines 90 to 98). Precedent.
- **S5** NACTO, USDG, Residential Boulevard. https://nacto.org/publication/urban-street-design-guide/streets/residential-boulevard/ (lines 100 to 106). Precedent.
- **S6** NACTO, USDG, Downtown 1-Way Street. https://nacto.org/publication/urban-street-design-guide/streets/downtown-1-way-street/ (lines 108 to 116). Precedent.
- **S7** NACTO, USDG, Downtown 2-Way Street. https://nacto.org/publication/urban-street-design-guide/streets/downtown-2-way-street/ (lines 117 to 124). Precedent; interim drawing.
- **S8** NACTO, USDG, Lane Width. https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/ (lines 138 to 147). Precedent.
- **S9** NACTO, USDG, Sidewalk Zones. https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-zones/ (lines 217 to 223). Precedent.
- **S10** NACTO, USDG, Sidewalk Design. https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-design/ (lines 290 to 296). Precedent.
- **S11** NACTO, USDG, Pedestrian Safety Islands. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/pedestrian-safety-islands/ (lines 346 to 350). Precedent.
- **S12** NACTO, USDG, Conventional Crosswalks. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/conventional-crosswalks/ (lines 332 to 336). Precedent.
- **S13** NACTO, USDG, Midblock Crosswalks. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/midblock-crosswalks/ (lines 338 to 345). Precedent.
- **S14** NACTO, USDG, Design Speed. https://nacto.org/publication/urban-street-design-guide/design-controls/design-speed/ (lines 409 to 416). Precedent.
- **S15** NACTO, USDG, Speed Hump. https://nacto.org/publication/urban-street-design-guide/street-design-elements/vertical-speed-control-elements/speed-hump/ (lines 190 to 197). Precedent.
- **S16** NACTO, USDG, Speed Cushion. https://nacto.org/publication/urban-street-design-guide/street-design-elements/vertical-speed-control-elements/speed-cushion/ (lines 205 to 211). Precedent.
- **S17** NACTO, USDG, Speed Table. https://nacto.org/publication/urban-street-design-guide/street-design-elements/vertical-speed-control-elements/speed-table/ (lines 198 to 204). Precedent.
- **S18** NACTO, USDG, Speed Reduction Mechanisms. https://nacto.org/publication/urban-street-design-guide/design-controls/design-speed/speed-reduction-mechanisms/ (line 420). Precedent.
- **S19** NACTO, USDG, Pinchpoint. https://nacto.org/publication/urban-street-design-guide/street-design-elements/curb-extensions/pinchpoint/ (lines 168 to 172). Precedent.
- **S20** NACTO, USDG, Gateway (curb extension). https://nacto.org/publication/urban-street-design-guide/street-design-elements/curb-extensions/gateway/ (digest section "Gateway", lines 153 to 160). Precedent.
- **S21** NACTO, USDG, Visibility and Sight Distance. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/visibility-sight-distance/ (lines 360 to 366). Precedent.
- **S22** NACTO, USDG, Intersection Design Principles. https://nacto.org/publication/urban-street-design-guide/intersections/intersection-design-principles/ (section 4). Precedent.
- **S23** NACTO, USDG, Coordinated Signal Timing. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/coordinated-signal-timing/ (lines 401 to 405). Precedent.
- **S24** NACTO, USDG, Phasing Examples (LPI, split phasing). https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/phasing-examples/ (lines 383 to 392). Precedent.
- **S25** NACTO, USDG, Vertical Speed Control Elements. https://nacto.org/publication/urban-street-design-guide/street-design-elements/vertical-speed-control-elements/ (section 2, around lines 183 to 189). Precedent.
- **S26** NACTO, *Urban Bikeway Design Guide*, 3rd ed. (2025), AA&A facility selection. https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/ (lines 443 to 447). Precedent.
- **S27** NACTO, UBDG, Bike Boulevards. https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/bike-boulevards/ (lines 458 to 466). Precedent.
- **S28** NACTO, UBDG, Constrained (conventional and buffered) Bike Lanes. https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/constrained-bike-lanes/ (lines 480 to 488). Precedent.
- **S29** NACTO, UBDG, Designing Protected Bike Lanes (includes the Two-Way and Contraflow section). https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/ (lines 490 to 498; 839 to 845). Precedent. Digest says line 498 was truncated; lines 839 to 845 come from a second pass.
- **S30** NACTO, UBDG, Separating Protected Bike Lanes. https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/separating-protected-bike-lanes/ (lines 500 to 507). Precedent. Raised and sidewalk-level sections not read.
- **S31** NACTO, UBDG, Vehicle Speed and Volume Management. https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/vehicle-speed-and-volume-management/ (lines 599 to 607). Precedent.
- **S32** NACTO, UBDG, Shared Spaces. https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/shared-spaces/ (section "Shared Spaces", lines 609 to 615). Precedent.
- **S33** NACTO, UBDG, Boarding Islands (2025). https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/transit-stops/boarding-islands/ (lines 846 to 853). Precedent. Conflicts with S42 and S43 on platform height.
- **S34** NACTO, UBDG, Curbside Activity. https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/curbside-activity/ (lines 859 to 863). Precedent. Read but not used in rows above.
- **S35** NACTO, *Transit Street Design Guide* (2016), Enhanced Neighborhood Transit Street. https://nacto.org/publication/transit-street-design-guide/transit-streets/two-way-streets/enhanced-neighborhood-transit-street/ (lines 767 to 773). Precedent.
- **S36** NACTO, TSDG, Neighborhood Transit Street with Bike Lane. https://nacto.org/publication/transit-street-design-guide/transit-streets/two-way-streets/neighborhood-transit-street-with-bike-lane/ **SECONDARY**: recorded in `docs/review/collectors/collector-transit.md` line 406 (read by Kevin's Chrome, 2026-12-26). Not in the digest. Precedent.
- **S37** NACTO, TSDG, Vehicle Widths and Buffers. https://nacto.org/publication/transit-street-design-guide/transit-lanes-transitways/lane-design-controls/vehicle-widths-buffers/ (lines 773 to 776). Precedent.
- **S38** NACTO, TSDG, Offset Transit Lane. https://nacto.org/publication/transit-street-design-guide/transit-lanes-transitways/transit-lanes/offset-transit-lane/ (lines 740 to 745). Precedent.
- **S39** NACTO, TSDG, Curbside Transit Lane. https://nacto.org/publication/transit-street-design-guide/transit-lanes-transitways/transit-lanes/curbside-transit-lane/ (lines 746 to 751). Precedent.
- **S40** NACTO, TSDG, Stop Placement and Intersection Configuration. https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/stop-placement-intersection-configuration/ (lines 653 to 661). Precedent.
- **S41** NACTO, TSDG, Platform Length: In-Lane Stops. https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/platform-length-in-lane-stops/ (lines 663 to 668). Precedent. Length table broken on NACTO's page.
- **S42** NACTO, TSDG, Platform Height. https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/platform-height/ (lines 669 to 675). Precedent.
- **S43** NACTO, TSDG, Side Boarding Island Stop. https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-configurations/side-boarding-island-stop/ (lines 676 to 684). Precedent.
- **S44** NACTO, TSDG, Boarding Bulb Stop. https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-configurations/boarding-bulb-stop/ (lines 685 to 692). Precedent.
- **S45** NACTO, TSDG, Platform Length: Pull-Out Stops. https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/platform-length-pull-out-stops/ (lines 693 to 698). Precedent.
- **S46** NACTO, TSDG, From Stops to Stations. https://nacto.org/publication/transit-street-design-guide/transit-system-strategies/network-strategies/from-stops-to-stations/ (lines 699 to 706). Precedent. The 800 ft and 1,200 to 1,400 ft figures are on the same page.
- **S47** NACTO, TSDG, Shared Transit Street. https://nacto.org/publication/transit-street-design-guide/transit-streets/one-way-streets/shared-transit-street/ (lines 760 to 766). Precedent.
- **S48** NACTO, *City Limits Quick Guide* (2020). https://nacto.org/publication/city-limits-quick-guide/ (lines 781 to 831; risk matrix 820 to 828). Precedent; the matrix was read from a screenshot in the digest.
- **S49** NACTO, *City Limits* (2020), PDF. https://nacto.org/wp-content/uploads/NACTO_CityLimits_SinglePages-1.pdf. **SECONDARY** here: pp. 49 to 50 recorded in `docs/review/collectors/downtown-thoroughfare.md` (CN), not re-read. Precedent.

---

## Questions only Kevin can answer

1. **Protected bike lane width: is the locked 7 ft a lane width or a rideable width?** NACTO's preferred rideable width is 8 to 12.5 ft, and its minimum is 6.5 to 7 ft (line 492). **Recommendation:** keep 7 ft as the drawn lane width, and show NACTO's 8 ft on the NACTO rung, labeled "rideable width."
2. **Two-way and contraflow bike lane: 12 ft or 13 ft?** NACTO's two-way minimum is 13 ft, with 8 ft as the absolute minimum for short segments (line 841). The locked fallback is 12 ft. **Recommendation:** keep 12 ft for the locked discouraged fallback, show 13 ft on the NACTO rung, and draw the one-way contraflow lane at the one-way figures (6.5 to 7 ft minimum), labeled as such.
3. **Yield Street one-side parking at 16 ft: forbid or allow?** NACTO allows 16 ft (line 34). The page says it should not be used, for a fire truck reason NACTO does not give. **Recommendation:** keep the page's stricter line, and say on the page that NACTO allows 16 ft and why Commonway does not.
4. **Which bus platform height does the NACTO rung cite?** NACTO gives three figures: 4 to 6 in curb and 8 to 11 in near-level (line 671); 9.5 to 12 in for a side island (line 679); 3 to 6 in for a UBDG boarding island (line 848). **Recommendation:** cite the Platform Height page (8 to 11 in), which matches the locked decision, and footnote the other two as NACTO's own disagreement.
5. **Local Transit stop set-back from an unsignalized crossing: what does the NACTO rung show?** The page compares BC Transit's 59 ft with "NACTO's 10 ft minimum," but NACTO's 10 ft is an in-lane clearance from a crosswalk (line 665), and its near-side pull-out rule is 15 ft (line 659). **Recommendation:** keep BC Transit's 59 ft as one agency's figure, reword the NACTO comparison to name the 15 ft pull-out rule, and show that rule on the NACTO rung.

Note on ART-OWS-06 for Kevin, not a question: the page's 25 mph conflicts with NACTO's *City Limits* matrix, which gives 20 for high activity with moderate conflict (lines 820 to 828). Check the page's conflict rating before publishing.
