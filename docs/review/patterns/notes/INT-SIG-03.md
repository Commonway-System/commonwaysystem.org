# INT-SIG-03 Signal (research notes)

Date: 2026-12-29. Depth: Full. Model: Claude Sonnet 5.6. Lead of family I2.

**What this file covers, and what ELM-TFS-14 covers.** INT-SIG-03 is the control decision and how the intersection is run: whether to signalize, warrants, alternatives, removal, timing, phasing, turns, crossings. ELM-TFS-14 is the hardware: signal heads, placement, backplates, controller, power, cost and life, at intersections and at midblock signals. ELM-PDS-15 is the walking heads, buttons and accessible signals.

## 1. Summary

1. Evidence backs "roundabout before signal" for injury crashes. Oregon uses a 78 percent cut in injury crashes of all severities for converting a signal to a roundabout [S4]; a 3-star factor from NCHRP 572 is 60 percent (injury crashes, urban, one or two lanes) [S5].
2. It does not support "signals are unsafe". Against stop control, a new signal cut angle crashes in one urban factor [S6] and all crashes in a rural one [S7]. The fair claim: signals are often installed where not needed, and then add delay, disobedience and rear-end crashes [S1, 4B.02].
3. Removing unwarranted signals has good but narrow evidence: all crashes down 24 percent in Philadelphia, on one-lane one-way streets [S8]; pedestrian crashes down about 25 percent at 199 low-volume intersections [S9].
4. A leading pedestrian interval (LPI) has a solid factor: 13 percent fewer pedestrian crashes, 105 sites [S10]. Without accessible signals it can mislead blind walkers [S1, 4I.06; S11].
5. Push-button operation hurts blind walkers. In one study, 19.5 percent began during the walk on button-actuated crossings against 71.7 percent where the walk came every cycle [S11]. This supports a walk every cycle.
6. Meeting a warrant never requires a signal, and alternatives, including a roundabout, should be considered even when one is met [S1, 4B.03, 4C.01].
7. The current page overstates two sources (GAO and the truck study) and its WSDOT policy name was not found in the chapter (section 7).

## 2. Does the page hold up?

- **Definition:** holds.
- **Status "situational":** holds. MUTCD treats a signal as useful where justified and harmful where not [S1, 4B.02].
- **Last resort:** supported for safety at sites where a roundabout fits and volumes suit it. WSDOT makes roundabouts the preferred control on state highways, while naming conditions that can rule them out (high volume, right of way, topography, context, modal priorities) [S3, 1300.05]. It also requires at least one warrant before a signal is even considered [S3, 1300.03(6)]. That is stricter than MUTCD, which lets an agency install an unwarranted signal with a documented study [S1, 4C.01].
- **"Roundabout or turbo-roundabout ... that is the default":** too short a list. All-way stop, two-way stop, hybrid beacon, rapid flashing beacon, turn restrictions, medians and curb extensions are listed alternatives [S1, 4B.03]. At low volume the choice is often a stop or yield, not a roundabout.
- **Density tiers:** reasonable as a drawing assumption (TYPICAL). No source ties signals to tiers.
- **Neighbors:** ELM-TFS-14 repeats the control decision; point it here. Protected intersection (INT-PRI-11) is often the form a retained signal should take. Railroad preemption belongs to INT-RGC-15.
- **Missing from the page:** when a signal is justified, signal removal, walking time, accessible signals, turns on red, cycle length, what to do if a signal stays.

## 3. Findings

### When to use it: warrants

- MUTCD requires an engineering study. Nine warrants: eight-hour, four-hour and peak-hour volume; pedestrian volume; school crossing; coordinated system; crash experience; road network; near a grade crossing. A signal should not go in unless a factor is met and the study shows it will improve safety or operation [S1, 4C.01].
- Eight-hour volume, 100 percent columns, vehicles per hour for each of 8 hours (read from a scrambled text layer; check the PDF table): condition A, major street 500 (one lane each way) or 600 (two or more), with minor approach 150 or 200 by minor lanes; condition B (heavy main street), major 750 or 900, minor 75 or 100. A 70 percent set applies above 40 mph or in towns under 10,000 [S1, Table 4C-1].
- School crossing: at least 20 schoolchildren in the highest hour, plus a gap test; less than 300 ft from the next signal is a limit [S1, 4C.06].
- Crash warrant: alternatives tried and failed, plus 5 angle and pedestrian crashes in 1 year (four legs) or 6 in 3 years, plus 80 percent volumes [S1, 4C.08, Tables 4C-2, 4C-3].
- Pedestrian warrant: hourly curves (4 hours or peak hour). Curve values are in figures and were not extracted (GAP) [S1, 4C.05].
- Road network warrant: 1,000 entering vehicles in the peak hour on two major routes [S1, 4C.09]. This one can justify signals to shape traffic flow, which sits poorly with "last resort".
- A signal installed on projected volumes should be restudied within a year and removed if unjustified [S1, 4C.01].
- A-E by source: **Commonway (PROPOSED):** documented study, roundabout and stop-control tested first. **Federal/State:** as above [S1] [S3]. **NACTO:** timing guidance only; at local streets stop or yield may beat signals [S12]. **Complete Streets / city:** Toronto warns signals do not solve everything and can raise rear-end crashes [S13]. **Dutch:** in CROW's GOW30 guide, signals at main-road junctions only if capacity needs them, in principle without turn lanes; roundabout preferred [S14].

### Removal

- MUTCD: consider removal when the signal is no longer justified. Steps: pick the replacement control, clear sight lines, tell the public, flash or cover the heads at least 90 days with stop signs in place, then remove if data confirm. Poles and cabinet may stay during the trial [S1, 4B.05].
- Philadelphia, one-lane one-way streets (not major arterials), before-after: CMF 0.76 all crashes; 0.76 angle and turning; pedestrian 0.82; rear-end 0.71 [S8]. A review of the same research reports about 25 percent fewer pedestrian crashes at 199 low-volume urban intersections converted to multiway stop [S9, SECONDARY].
- Do not apply these to two-way or multilane streets.

### Alternatives and crash evidence by mode

| Change | Before condition | Result | Source |
|---|---|---|---|
| Roundabout | Signal | Injury crashes, all severities, -78% (Oregon) | [S4] |
| Roundabout | Signal, urban, 1-2 lanes | Injury crashes -60% (CMF 0.40, 3 stars) | [S5] |
| Multiway stop | Unwarranted signal, one-way streets | All crashes -24% | [S8] |
| New signal | Stop control, urban | Fatal and injury angle crashes CMF 0.66 (standard error 0.45, so weak) | [S6] |
| New signal | Stop control, rural | All crashes CMF 0.56 | [S7] |

- **Bikes:** SILENT in the crash factors read. CROW-based guidance treats signals as reducing bike-motor crashes on large junctions by lowering speed differences, but warns they delay cyclists [S15, SECONDARY].
- **Pedestrians at high-speed sites:** a review reports signals sharply reduced conflicts where fast intersections previously had none [S9, SECONDARY, conflicts not crashes]. This cuts against "last resort" on wide, fast roads, where the better Commonway answer is usually to slow and narrow the road first (PROPOSED).

### Cycle length and waiting

- NACTO: 60 to 90 seconds; minimum walk 7 s; few phases [S16]. Toronto: short cycles of 60 to 90 s preferred [S13].
- Dutch (CROW 2007 as quoted by TRL): average cyclist wait under 15 s is good, over 20 s poor; maximum wait under 90 s in town, under 100 s outside; cycles of 120 s are not acceptable where cyclists are concerned [S15, SECONDARY, older edition].
- Fixed-time preferred downtown and in walkable areas; actuation mainly suburban and rural [S12]. Coordination plus long cycles can mean 80 s or more of delay and noncompliance [S12].
- Coordinated timing: set progression at or below target speed [S16]. MUTCD lists progression at a definite speed as a signal advantage [S1, 4B.02].
- **PROPOSED:** 60 to 90 s, shorter where possible; progression at the design speed (locked: design speed equals posted speed).

### Walking

- Pedestrian heads are required when the signal rests on the pedestrian or school warrant, with an LPI or exclusive phase, and at school crossings; otherwise "should" at every marked crosswalk [S1, 4D.02].
- Timing: MUTCD clearance at 3.5 ft/s; walk plus clearance should also allow 3 ft/s from the button; at least 2 s buffer before conflicting traffic [S1, 4I.06]. PROWAG: clearance at 3.5 ft/s or slower from the button, walk at least 7 s [S17, R306.2]. See ELM-PDS-15.
- **LPI:** FHWA study of Chicago, New York and Charlotte: CMF 0.87 pedestrian crashes (also 0.87 total, 0.86 injury). Chicago 0.81 significant, New York 0.91 not significant, Charlotte unreliable [S10]. Oregon uses a larger figure, 37 percent for pedestrian and bike crashes [S4]; prefer the FHWA study. MUTCD: optional; at least 3 s; consider banning turns across the crosswalk during it; walk then at least LPI plus 7 s [S1, 4I.06]. NACTO: 3 to 7 s, up to 10 s [S18].
- **Exclusive phase (all vehicles stopped):** New York, pedestrian crashes CMF 0.49 with multiple-vehicle crashes CMF 1.10 (one study, 55 to 60 rating points) [S19]. Oregon uses up to 35 percent [S4]. A review reports about half the pedestrian crash risk against standard signals, without controls for all differences [S9, SECONDARY]. Costs: longer cycles and waits; blind walkers can mistake it for a traffic gap [S11]. **PROPOSED:** use where turning volumes and walkers are both heavy (a school, a station), not as the norm.
- **Blind walkers:** see summary 5 and ELM-PDS-15.

### Turns

- **No turn on red:** Oregon: 9 percent fewer crashes of all types and severities; may move conflicts to green [S4]. Washington, DC pilot: failures to yield to pedestrians on red down 92 percent (behavior, not crashes; some sites got worse) [S20, SECONDARY]. MUTCD says consider it where sight lines are poor, there is an exclusive walk or bike phase, many walkers conflict (children, older or disabled people), or more than three turn-on-red crashes in 12 months [S1, 2B.60]. California 2011 to 2022: turn-on-red yield violations are a small share of intersection crashes (477 pedestrian collisions, 4 deaths) [S21, slides].
- **PROPOSED:** no turn on red by default in Compact, Urban and Core. This extends the Downtown Thoroughfare decision; see Decisions.
- **Protected left turns:** FHWA study (148 sites, Chicago, New York, Toronto): vehicle-vehicle injury crashes down (significant only in Toronto, under 5 percent); **no significant effect on pedestrian crashes overall**; may help above about 5,500 pedestrians a day [S10]. NACTO cites larger FHWA 2008 reductions [S18]. Use the newer, weaker result. Protected phases lengthen the cycle [S18].
- **Turning vehicles:** GAO found larger vehicles more likely than cars to be turning in fatal pedestrian crashes (heavy trucks at least 12 times the odds); it did not analyze cyclists [S22]. IIHS: large driver-side blind zones raised left-turn pedestrian crash risk 70 percent (about 4,500 crashes, seven states) and it suggests a walking head start and curb extensions [S23].

### Bicycles

- Signal timing and detection on bikeways must be reviewed for cyclists; separate bicycle faces are optional [S1, 4D.03] (see ELM-BCS-16).
- NACTO: protected or dedicated intersections at all major signalized crossings of bikeways; separate turns [S24].

### Large vehicles, buses, emergency, outage

- Preemption for emergency and rail, priority for transit [S1, 4F.18 to 4F.20]; far-side stops with priority [S25].
- Signals can fail with power or detectors [S3, 1300.03(6)]. Toronto: dark signals act as an all-way stop [S26].
- Night flash: Oregon uses a 48 percent cut in all crashes for replacing late-night flash with normal operation [S4].

### Delay, cost, maintenance

- Signals raise capacity over stop control [S3] and can cause excessive delay when unjustified [S1, 4B.02].
- Toronto: $180,000 to $250,000 (Canadian dollars, inferred from the city publisher; page undated) per new signal [S13]. Ongoing retiming and power: see ELM-TFS-14.

### If a signal stays (PROPOSED)

Fixed time with a walk every cycle; 60 to 90 s; LPI with accessible signals; no turn on red; protected intersection where bikeways meet; curb extensions; crosswalks on every leg; retroreflective backplates; battery backup; restudy every few years and remove if unwarranted.

## 4. Drawing inputs

| Item | Value | Basis |
|---|---|---|
| Far-side heads | 40 to 180 ft beyond stop line | SOURCED [S1, 4D.08] |
| Heads over road | bottom at least 15 ft | SOURCED [S1, 4D.09] |
| Walk clearance, 44 ft curb to curb | 12.6 s at 3.5 ft/s | DERIVED |
| Walk interval | 7 s minimum | SOURCED [S17] |
| LPI | 3 to 7 s | SOURCED [S18] |
| Stop line setback, corner radius | see INT-PRI-11 | TYPICAL here |

## 5. Evidence

- Safety: section 3 table, LPI, phases, turns.
- Speed: coordination can set a corridor speed [S16]; a signal does nothing for speed on green (reasoning, no source).
- Access: walking and wheelchair access depends on time and accessible signals.
- Health: SILENT in sources read.

## 6. Built examples

- Philadelphia, signal removal on one-way streets, studied 1997 [S8].
- Chicago and New York, LPI installations in the FHWA study, 2018 [S10].
- Washington, DC, no-turn-on-red pilot from 2018, 100 intersections [S20].

## 7. Corrections to the current page

1. **Ref 1 (WSDOT 1300):** the chapter says roundabouts are the preferred control on state highways and calls for an Intersection Control Evaluation [S3]. A policy named "Roundabout First" did not appear in the chapter text. Reword to "WSDOT's preference for roundabouts". "Burden-of-proof" is Commonway's framing, not WSDOT's.
2. **Ref 2 (MUTCD 4C):** the page cites it for the last-resort model. 4C says a warrant does not require a signal and alternatives should be considered; it does not call signals a last resort, and permits unwarranted ones with a study. Narrow the sentence.
3. **Ref 3 (GAO) and ref 4 (Wang):** the sentence says turning vehicles are a disproportionate share of fatal pedestrian **and cyclist** crashes, rising with size. GAO compared vehicle types' odds of turning, for pedestrians only [S22]. Wang is a semitrailer right-turn test and simulation, abstract read [S27]; it gives no crash shares. Proposed: "In fatal pedestrian crashes, larger vehicles are more likely than cars to have been turning (GAO). Truck blind zones make right turns dangerous for cyclists (Wang)."
4. **Ref 5 (IIHS):** supports the head start and curb extensions as suggestions; it did not test them. Cite FHWA 2018 for the LPI effect [S10].
5. The LPI tile says "several seconds": fine; add that accessible signals are needed.

## 8. Sources

- [S1] L. PRIMARY. FHWA, MUTCD 11th Edition with Revision 1, December 2025, sections cited. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf
- [S3] L. PRIMARY. Washington State DOT, Design Manual 1300, Intersection Control Type, 1300.03(6) p. 1300-8, 1300.05 p. 1300-15. https://wsdot.wa.gov/publications/manuals/fulltext/m22-01/1300.pdf
- [S4] L. PRIMARY for Oregon's factors, SECONDARY for studies behind them. Oregon DOT, Crash Reduction Factor Manual, PDF pp. 78 (roundabout), 174 (night flash), 214 (no turn on red), 230 (LPI), 280 (exclusive phase). https://www.oregon.gov/odot/Engineering/ARTS/CRF-Manual.pdf
- [S5] E. PRIMARY (database entry). CMF Clearinghouse 223 (Rodegerdts et al., NCHRP 572, 2007). https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=223
- [S6] E. PRIMARY (entry). CMF Clearinghouse 317 (McGee et al., NCHRP 491, 2003). https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=317
- [S7] E. PRIMARY (entry). CMF Clearinghouse 325 (Harkey et al., 2008). https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=325
- [S8] E. PRIMARY (entries). CMF Clearinghouse 329 to 332 (Persaud et al., Accident Analysis and Prevention 29, 1997). https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=332 (and ?facid=329, 330, 331)
- [S9] E. PRIMARY for the review, SECONDARY for its studies. Retting, Ferguson and McCartt, American Journal of Public Health 93(9), 2003. https://pmc.ncbi.nlm.nih.gov/articles/PMC1447993/
- [S10] E. PRIMARY. Goughnour et al., Safety Evaluation of Protected Left-Turn Phasing and Leading Pedestrian Intervals, FHWA-HRT-18-044, 2018, executive summary. https://www.fhwa.dot.gov/publications/research/safety/18044/18044.pdf
- [S11] E. PRIMARY. Barlow, Bentzen and Bond, Journal of Visual Impairment and Blindness 99(10), 2005. https://files.eric.ed.gov/fulltext/EJ720652.pdf
- [S12] P. PRIMARY via digest. NACTO, Urban Street Design Guide, Fixed vs. Actuated Signalization. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/fixed-vs-actuated-signalization/
- [S13] P. PRIMARY. City of Toronto, Traffic Lights page https://www.toronto.ca/services-payments/streets-parking-transportation/traffic-management/traffic-signals-street-signs/types-of-traffic-signals/traffic-lights/ and Complete Streets Guidelines ch. 9 (2017) https://www.toronto.ca/wp-content/uploads/2017/11/9873-Chapter-9.pdf
- [S14] L/P. PRIMARY via digest. CROW, GOW30 guide, 2023, hosted by the city of Amersfoort, Table 3 p. 22. https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf
- [S15] E. SECONDARY. Knight and Millard, TRL PPR716 (literature review for Transport for London), PDF pp. 5 and 15. https://www.trl.co.uk/Uploads/TRL/Documents/TfL%20Cycling%20trials/PPR716%20-%20Literature%20review%20looking%20at%20Dutch%20style%20signalised%20junctions.pdf
- [S16] P. PRIMARY via digest. NACTO, Signal Cycle Lengths, Signalization Principles, Coordinated Signal Timing (same guide). https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/signal-cycle-lengths/
- [S17] L. PRIMARY. US Access Board, PROWAG R306.2. https://www.access-board.gov/prowag/complete.html
- [S18] P. PRIMARY via digest. NACTO, Phasing Examples. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/phasing-examples/
- [S19] E. PRIMARY (entries). CMF Clearinghouse 4117 and 4118 (Chen, Chen and Ewing). https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=4117
- [S20] P. SECONDARY (quoting Wolfgram et al., ITE Journal 92(5), 2022). DC Council committee report on B24-0673, PDF p. 36. https://lims.dccouncil.gov/downloads/LIMS/48835/Committee_Report/B24-0673-Committee_Report1.pdf
- [S21] E. PRIMARY slides. Appleyard and Pande, Mineta Transportation Institute presentation, 2025. https://transweb.sjsu.edu/sites/default/files/MTIResearchSnaps_RTOR.pdf
- [S22] E. PRIMARY. US GAO, GAO-26-107954, 2026. https://files.gao.gov/assets/gao-26-107954.pdf
- [S23] E. PRIMARY. IIHS news release, November 19, 2025. https://www.iihs.org/news/detail/vehicles-with-big-blind-zones-spell-danger-to-pedestrians-during-left-turns
- [S24] P. PRIMARY via digest. NACTO, Design Strategies for Signalized Intersections (bikeway guide; address from digest). https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/design-strategies-for-signalized-intersections/
- [S25] P. PRIMARY via digest. NACTO, Urban Street Design Guide, Major Intersections. https://nacto.org/publication/urban-street-design-guide/intersections/major-intersections/
- [S26] P. PRIMARY. City of Toronto, Signal Power Outages. https://www.toronto.ca/services-payments/streets-parking-transportation/traffic-management/traffic-signals-street-signs/traffic-signals-in-toronto/signal-power-outages
- [S27] E. ABSTRACT ONLY. Wang et al., Sustainability 14(16), 9805, 2022. https://doi.org/10.3390/su14169805

## 9. Gaps

- MUTCD warrant curves (figures) and a clean check of Table 4C-1.
- SWOV blocked; no Dutch signal crash study read; CROW cycle and waiting figures are from the 2007 edition, secondhand.
- Recent US cost figure for a new signal; only Toronto.
- Crash effect of signals on cyclists.
- Removal evidence on two-way or multilane streets.
- Persaud 1997 full paper.

## 10. Decisions for Kevin

1. **No turn on red everywhere there is a signal?** Options: (a) default in Compact, Urban and Core, with documented exceptions; (b) only the current Downtown Thoroughfare case; (c) case by case (MUTCD). Evidence: 9 percent all-crash factor, better yielding [S4] [S20]; risk shifts to green [S4]. Recommend (a), paired with an LPI.
2. **Require a warrant before a signal (WSDOT) or allow a documented study without one (MUTCD)?** Recommend WSDOT's rule for Commonway, with a named exception for protected bike or pedestrian crossings where no warrant counts them.
3. **State the if-a-signal-stays package on this page?** Recommend yes; it extends the locked exception's conditions (walk every cycle, short cycles, head start, no turn on red) to all signals.
4. **Name other alternatives beside roundabouts?** The locked line says roundabouts are the default control. At low volume, stop or yield control is usually the real alternative [S1, 4B.03]. Recommend keeping the lock and adding one line that says so.
