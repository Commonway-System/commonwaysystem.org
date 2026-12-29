# ELM-PHB-18 Pedestrian Hybrid Beacon · research notes · 2026-12-29 · Medium · claude-sonnet-5-6

Selection table and crash factors: INT-MPC-08 sections 3.1 and 3.2.

## 1. Summary

1. Strongest crossing evidence in the family: CMF 0.453 against untreated crossings (0.432 with advance yield lines) [S1]; Tucson before/after 69 percent fewer pedestrian crashes, 29 percent fewer total, severe down 15 percent but not significant [S2].
2. It can be used below signal warrants, or where pedestrian warrants are met but no signal is wanted [S3, 4J.01].
3. It needs a marked crosswalk, pedestrian signal heads, stop lines and actuation; at least two beacon faces per major approach [S3, 4J.02].
4. MUTCD volume curves have a floor of 20 pedestrians an hour [S3, Fig. 4J-1, 4J-2].
5. It is legally a stop control, unlike the RRFB.

## 2. Does the page hold up?

- Definition and sequence hold [S3, 4J.03].
- "Situational" holds.
- The 2009-to-11th renumbering note (4F to 4J) was not re-checked; the 11th edition chapter is 4J.
- Neighbors fit; add Midblock Crossing.

## 3. Findings

**When to use**
- Consider it when signal warrants are not met but gaps are inadequate, approach speeds are too high, or delay is excessive; study volume, speed, width, gaps, walking speed and delay [S3, 4J.01 par. 05].
- Curves differ for 35 mph or less and above 35 mph, by crosswalk length (34, 50, 72, 100 ft). The pedestrian threshold may drop by up to half where the 15th percentile walking speed is under 3.5 ft/s. With a waiting median, each direction may be counted separately [S3].
- If a signal is warranted and chosen, install a signal instead [S3, 4J.01 par. 04].
- FHWA table: the only signal-type device listed in every cell at 40 mph or more, marked "always consider" there [S4, Table 1].
- NACTO: use red where drivers don't yield, several lanes must be crossed, or two undivided lanes exceed 30-35 mph. Half signals (side street stop-controlled, major street signalized) drew about one third the violations of hybrid beacons in NACTO's account, compliance 99 against 97 percent [S5].
- Dutch: SILENT in what was read; Dutch practice uses full signals. Not verified.

**Design** [S3, 4J.02]
- Three sections: two red side by side over one yellow.
- Parking and sight obstructions prohibited at least 100 ft ahead and 20 ft past, or curb extensions.
- Above 35 mph, or poor visibility, both faces overhead; multilane at 35 or less, one per side with a median or at least one overhead.
- At a minor street, the minor street gets STOP signs.
- No bicycle signal faces on a PHB.
- Coordinate with nearby signals.

**Operation** [S3, 4J.03]
Dark, flashing yellow, steady yellow, steady red (walk), alternating flashing red (clearance, drivers may go after stopping when clear), dark.

**Accessibility**
- PROWAG treats PHB crossings like signalized ones: accessible walk indication and push button [S6, R306.3, R307]; button within 5 ft of the ramp or crosswalk edge and 1.5 to 10 ft from the curb [S6, R307.4]. Clearance timed at 3.5 ft/s or slower, walk 7 s minimum [S6, R306.2; applies to traffic signals with pedestrian indications, and MUTCD applies pedestrian signal rules to PHB].
- Roundabout multilane legs may use it [S6, R306.4.2].

**Delay, cost, outage, maintenance**
- Delay to drivers is shorter than at a signal because they may proceed during flashing red [S3, 4J.03]. No measured delay figure read.
- Unfamiliar drivers: compliance evidence in NACTO's figure above; independent study not read.
- Cost and life: **GAP.** FHWA's report compares it with signals but no cost was confirmed.

## 4. Drawing inputs

| Element | Value | Basis |
|---|---|---|
| Faces | 2 red over 1 yellow, at least 2 per approach | SOURCED [S3] |
| Mounting | mast arm above 35 mph or multilane without median | SOURCED [S3] |
| No parking | 100 ft before, 20 ft after | SOURCED [S3] |
| Stop line | each major approach; 40 ft before crosswalk | line SOURCED; distance TYPICAL |
| Pedestrian heads and buttons | both ends; button per PROWAG | SOURCED [S3][S6] |

## 5. Evidence

- Tucson, 21 treatment sites, reference group of 102 unsignalized intersections, empirical Bayes: total -29 percent (significant), pedestrian -69 percent (significant), severe -15 percent (not significant) [S2]. One city, many sites at minor-street intersections.
- NCHRP 841: 0.453 pedestrian; 0.432 pedestrian and 0.82 all crashes with advance lines [S1].

## 6. Built examples

Tucson, AZ, the 21 evaluated sites (study published 2010) [S2].

## 7. Corrections to the current page

1. Reference 1: chapter 4J and warrants are right. It is "guidance to consider", not a warrant in the strict sense.
2. Reference 2 matches: 21 treatment sites, 102 unsignalized reference intersections, 29 and 69 percent [S2]. Add that severe crashes did not change significantly.
3. "At a location that does not have enough pedestrian volume to justify constant signal timing": it may also be used where a signal warrant **is** met [S3].
4. "Signs... well before the crossing": the CROSSWALK STOP ON RED sign is an option, not required [S3].

## 8. Sources

- [S1] E. CMF Clearinghouse study 487 (NCHRP 841). https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=487 . SECONDARY.
- [S2] E. FHWA-HRT-10-042 (2010). https://www.fhwa.dot.gov/publications/research/safety/10042/10042.pdf . PRIMARY.
- [S3] L. MUTCD 11th, Rev. 1, ch. 4J. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf . PRIMARY.
- [S4] E. FHWA STEP guide. https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf . PRIMARY.
- [S5] P. NACTO Urban Bikeway Design Guide, Red Indications. https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/red-indications/ . Address rebuilt from digest.
- [S6] L. PROWAG. https://www.access-board.gov/prowag/complete.html . PRIMARY.

## 9. Gaps

Cost, service life, snow and power outage behavior (check MUTCD 4J and 4D next time); crash results outside Tucson by lane count.

## 10. Decisions for Kevin

1. **PHB and the "signal is a last resort" rule:** see INT-MPC-08 decision 1.
2. **Where it sits against a road diet on 4+ lanes:** (a) PHB as an equal option; (b) lane reduction first, PHB where lanes stay. Evidence: [S4] lists both. Recommend (b), consistent with "added lanes are a cost".
3. **Half signal:** mention as an alternative? NACTO reports better compliance [S5], and it is a traffic signal. Recommend a one-line mention, no endorsement.

## Added 2026-12-29: half signals (D118, left off the page)

MUTCD 11th Edition, Revision 1, Section 4A.08 (Standard, read directly): "STOP signs shall not be used in conjunction with any highway traffic signal operation," except where an approach always flashes red, or a minor street or driveway within or next to the signal has "an extremely low potential for conflict". Section 4J.02 requires STOP signs on the minor street at a hybrid beacon. How the cities that run half signals are permitted to: GAP.
