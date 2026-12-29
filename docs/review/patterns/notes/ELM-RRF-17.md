# ELM-RRF-17 RRFB · research notes · 2026-12-29 · Medium · claude-sonnet-5-6

Selection table and crash factors: INT-MPC-08 sections 3.1 and 3.2.

## 1. Summary

1. CMF 0.526 for pedestrian crashes against untreated crossings, mostly multilane urban streets [S1].
2. The one state before/after found gives 0.481 but on 6 crashes, not statistically significant [S2].
3. Yielding at RRFB sites ranges from 19 to 98 percent; it is **lower on wider crossings**, and higher with a median refuge, at midblock and (in the subset with volume counts) with beacons both sides and overhead [S3].
4. The current page says the yielding research shows particular effectiveness at multilane crossings. It shows the opposite tendency. **Fix this first.**
5. An RRFB warns; it does not require a stop. Where a stop is needed, use a PHB or signal.

## 2. Does the page hold up?

- Definition holds; "irregularly-flashing" matches the fast pattern (75 sequences a minute) [S4, 4L.03].
- "Recommended" is too broad. FHWA's table gives it as a candidate only in some cells, and never at 40 mph with over 15,000 a day on two lanes, or on 4+ lanes at 40 mph [S5, Table 1]. See decision 1.
- Neighbors fit. Add Midblock Crossing and Safety Island.

## 3. Findings

**When to use and when not**
- Only to supplement a pedestrian, school or trail warning sign at a marked, uncontrolled crosswalk. Not on approaches with yield, stop, signal or PHB control, except at roundabouts and channelized turn lanes [S4, 4L.01].
- FHWA candidate cells: two lanes at 35 mph, "always consider" at 40+ up to 15,000; multilane at 30-35 mph in several cells; not at 40+ on 4+ lanes [S5].
- PHB and RRFB are not both installed at one crossing [S5].
- NACTO: prefer red (PHB or signal) over RRFB where there is more than one lane each way; use red where drivers don't yield, or undivided two-lane above 30-35 mph [S6]. NACTO also lists RRFB as an option where crossings are infrequent, passive or fixed operation preferred to push buttons [S7].
- MUTCD states no volume or speed warrant in chapter 4L [S4].
- Dutch: SILENT in what was read (no Dutch RRFB equivalent found).

**Design and operation** [S4, 4L.02, 4L.03]
- Two yellow rectangles at least 5 in wide by 2 in high, gap at least 7 in, within the sign width.
- On the sign post; with post signs, at least one assembly on each side of the approach; on divided roads the left one should be on the median.
- Dark until actuated; restarts on each call; duration based on pedestrian clearance time, consider adding time to confirm drivers yield.
- Night dimming allowed if glare.
- Push button needs the "wait for gap in traffic" sign (R10-25).
- An audible message device **should** be used; an optional small confirmation light.

**Accessibility**
- The audible message is guidance, not required in MUTCD. PROWAG lists a pedestrian-actuated RRFB as one acceptable treatment at multilane roundabout crossings and multilane channelized turn lanes [S8, R306.4.2, R306.5]; buttons there follow R307.
- Blind users cannot tell whether drivers have yielded from the flashing. Evidence on this: GAP.

**Cyclists, large vehicles:** bikes may actuate; no effect on vehicle geometry.

**Night, maintenance, snow, cost, life:** lighting as INT-MPC-08. Cost, power failures, service life: **GAP** (the figures seen were search summaries of pages that refuse automated reads).

## 4. Drawing inputs

| Element | Value | Basis |
|---|---|---|
| Indication | 5 x 2 in minimum, 7 in gap | SOURCED [S4] |
| Placement | below the W11-2 sign, above the arrow plaque | SOURCED [S4] |
| Count | two-way two-lane: both sides, facing each approach; add median posts where divided | SOURCED [S4] |
| Sign size, post height | see E7 signs family | not researched |
| Advance yield lines | 20-50 ft, multilane | SOURCED [S4, 3B.19] |

## 5. Evidence

- NCHRP 841: 0.526, vehicle-pedestrian, urban and suburban minor arterials; effects could not be split by lanes or volume [S1].
- Oregon state highways, empirical Bayes: total crashes 0.723 (340 observed, 468.9 expected), pedestrian 0.481 (6 vs 12.0; p = 0.21) [S2]. The total-crash drop is surprising for a warning device; treat with care.
- Texas A&M: 128 site-periods, more than 10,000 staged daytime crossings. Speed limit was not significant in the main model; wider crossings yielded less, and the authors suggest there is a width beyond which another device is needed [S3].

## 6. Built examples

Oregon state highway installations (evaluated as a group) [S2]. Texas, Washington and North Carolina study sites, including Kirkland and Federal Way, WA and Chapel Hill and Cary, NC (summer 2015) [S3].

## 7. Corrections to the current page

1. **Reference 3 is used backwards.** "Underlying its particular effectiveness at multilane crossings": the report found lower yielding at wider crossings [S3]. Replace with: works best on shorter crossings and with a refuge.
2. Reference 2: figure 0.53 is confirmed (0.526) [S1]. The link is a catalog page that was not readable; cite the CMF Clearinghouse record and add "compared with untreated crossings".
3. Reference 1: cite Chapter 4L. "Formerly IA-21" was not checked against the MUTCD text read; the TTI report confirms interim approval preceded it [S3].
4. "Lower-volume crossings" is not what the crash study sampled (mostly multilane arterials).
5. "For cyclists or pedestrians" holds [S4, 4L.01].

## 8. Sources

- [S1] E. CMF Clearinghouse study 487 (NCHRP 841). https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=487 . SECONDARY.
- [S2] E. Oregon DOT before-and-after study. https://www.oregon.gov/odot/Programs/ResearchDocuments/HighwaySafetyImprovementProgramBeforeAndAfter.pdf . PRIMARY.
- [S3] E. Fitzpatrick et al., Will You Stop for Me?, TTI-CTS-0010 (2016). https://static.tti.tamu.edu/tti.tamu.edu/documents/TTI-CTS-0010.pdf . Ch. 5. PRIMARY.
- [S4] L. MUTCD 11th, Rev. 1, ch. 4L and 3B.19. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf . PRIMARY.
- [S5] E. FHWA STEP guide, Table 1. https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf . PRIMARY.
- [S6] P. NACTO Urban Bikeway Design Guide, Red Indications. https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/red-indications/ . Address rebuilt from digest.
- [S7] P. NACTO USDG, Midblock Crosswalks. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/midblock-crosswalks/ . Read via digest.
- [S8] L. PROWAG. https://www.access-board.gov/prowag/complete.html . PRIMARY.

## 9. Gaps

Cost, service life, snow and solar reliability; blind-pedestrian use; how long yielding gains last.

## 10. Decisions for Kevin

1. **Status.** (a) Keep Recommended with limits; (b) Situational. Evidence: candidate only in part of FHWA's table; yielding varies widely. Recommend (b).
2. **Commonway width limit.** (a) Follow FHWA's table; (b) NACTO's line: not alone where more than one lane must be crossed in one direction [S6]. Recommend (b) for new design, FHWA's table as the retrofit floor. It does pull against FHWA cells that list RRFB on multilane roads.
