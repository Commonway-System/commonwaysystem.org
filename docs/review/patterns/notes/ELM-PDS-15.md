# ELM-PDS-15 Pedestrian Signal (research notes)

Date: 2026-12-29. Depth: Medium (element). Model: Claude Sonnet 5.6. Family I2.

Control decision, LPI crash evidence and exclusive phases are in `INT-SIG-03.md`. This file is the walking heads, buttons, detection and accessible signals.

## 1. Summary

1. **The current page has two legal errors.** PROWAG R309 covers transit stops, not accessible signals (those are R206, R306 to R308) [S2]. DOT adopted PROWAG into its ADA rules **for transit stops only**, not for street crossings in general [S3].
2. The page also says MUTCD 4D.02 has a leading-interval requirement. It does not: it requires pedestrian heads where an LPI is used. The LPI is optional [S1, 4D.02, 4I.06].
3. Countdowns are already mandatory where the clearance interval exceeds 7 s [S1, 4I.04]; FHWA found 9 percent fewer pedestrian crashes, 8 percent fewer total (two cities) [S4].
4. A walk every cycle (recall) served blind walkers far better than push buttons [S5].
5. PROWAG requires buttons or passive detection that sound and vibrate wherever pedestrian heads exist, under its guidelines [S2, R206.2].

## 2. Does the page hold up?

- **Definition:** holds. It omits sound and vibration, which are part of the device.
- **Status "recommended":** holds; stronger than that where a signal and crosswalk exist (required in the MUTCD cases, "should" otherwise) [S1, 4D.02].
- **Missing:** walk and clearance timing, buttons, accessible signals, mounting.
- **Neighbors:** ELM-TFS-14, ELM-PHB-18 and ELM-RRF-17 (push-button devices with their own rules), ELM-CCA curb ramps, detectable warnings.

## 3. Findings

**When.** Heads required with pedestrian or school warrant signals, LPI or exclusive phases, school crossings, or split phasing that would confuse; "should" at every marked signalized crosswalk; if crossing is banned, sign it [S1, 4D.02].

**Heads.** Symbols on a rectangular background [S1, 4I.02]. Bottom 7 to 10 ft above the sidewalk; visible from the start of the crossing; separate from vehicle heads on a shared pole [S1, 4I.03].

**Countdown.** Required where the clearance interval is over 7 s; optional below; digits at least 6 in (9 in if more than 100 ft away); shown only during the flashing hand [S1, 4I.04]. FHWA before-after, Charlotte and Philadelphia: total crashes -8 percent, rear-end -12 percent, pedestrian -9 percent (pedestrian result significant at 90 percent) [S4].

**Timing.**
- Walk at least 7 s [S2, R306.2]. Clearance at 3.5 ft/s; walk plus clearance should also cover 3 ft/s from the button or 6 ft behind the curb [S1, 4I.06]. PROWAG: clearance at 3.5 ft/s or slower measured from the button [S2].
- Extended button press or passive detection may add time; then up to 4 ft/s may be used [S1, 4I.06]. NACTO works at 2.5 to 3.5 ft/s [S6].
- At least 2 s steady hand before conflicting movements [S1, 4I.06].
- Median: if clearance only reaches the median, detectors and signals there are required [S1, 4I.06] [S2].

**Recall or button.** MUTCD allows either, or passive detection [S1, 4I.05]. PROWAG accepts pretimed operation that activates audible and vibrotactile signals [S2, R206.2]. Evidence, 2005: in Portland and Charlotte, 19.5 percent of button-actuated crossings began during the walk against 71.7 percent on recall; participants pressed the button on 16.3 percent of crossings in Portland and none in Charlotte [S5]. **PROPOSED:** recall in Compact, Urban and Core; buttons only where walkers are rare, with passive detection preferred.

**Buttons (when used).** 5 lb force at most, no twisting; within 5 ft of the crosswalk line farthest from the corner; 1.5 to 6 ft from the curb face (10 ft where forced); about 3.5 ft high; 10 ft apart on a corner; level surface; 4 ft clear route; pilot light only after actuation; sign required [S1, 4I.05]. PROWAG allows 1.5 to 10 ft from the curb [S2, R307.4].

**Accessible signals.** Audible and vibrating walk indications, tactile arrow, locator tone [S1, 4K.03, 4K.04] [S2, R307, R308]. Percussive tone 8 to 10 ticks a second, 880 Hz, when buttons are 10 ft or more apart; speech message only when closer. Volume at most 5 dBA over ambient, automatic adjustment to 100 dBA [S1, 4K.03] [S2, R308.4]. In flashing mode the locator tone stays on [S2, R307.8.4].

**Wayfinding evidence.** A 56-person study in Charlotte and Portland: ordinary US accessible signals had not helped find crosswalks; a revised audible beaconing design improved four wayfinding measures, though alignment stayed at 65 percent [S7].

**LPI and blind walkers.** Without accessible signals they wait through it and start as traffic moves [S5]; MUTCD warns of the same [S1, 4I.06].

**Legal status, US.** MUTCD binds signal design. PROWAG is an Access Board guideline; DOT's December 2024 rule adopts it for transit stops, effective January 17, 2025, with enforcement paused to March 20, 2025 [S3] [S8]. Whether DOJ or other agencies have adopted it for street crossings since was not confirmed (GAP). Do not call PROWAG R307 binding at ordinary crossings.

**Cost and life.** GAP. Visibility at night: heads are lit indications; no separate source. Snow: SILENT.

## 4. Drawing inputs

| Item | Value | Basis |
|---|---|---|
| Head bottom height | 8 to 9 ft drawn (7 to 10 allowed) | DERIVED from [S1] |
| Button height | 3.5 ft | SOURCED [S1] |
| Button to curb face | 1.5 to 6 ft | SOURCED [S1] |
| Button to crosswalk line | 5 ft max | SOURCED |
| Countdown digits | 6 in | SOURCED |
| Head box size | about 16 by 18 in | TYPICAL |

## 5. Evidence

Safety: countdown [S4]; LPI in INT-SIG-03. Access: recall and beaconing studies [S5] [S7].

## 6. Built examples

Countdown signals in Charlotte and Philadelphia [S4]; beaconing signals tested in Charlotte and Portland [S7].

## 7. Corrections to the current page

1. **Ref 1:** "Section 4D.02's leading pedestrian interval requirement" is wrong. 4D.02 requires heads when an LPI is provided; the LPI is optional (4I.06). The 2009 to 11th edition renumbering (4E to 4I) was not checked against the 2009 text; drop it or verify.
2. **Ref 1 as used:** it is cited for "document its own timing and placement considerations", a reason to have the page; cite it for head height (4I.03) instead.
3. **Ref 2, two errors:** "Section R309, accessible pedestrian signal requirements" should be R306 to R308 (R309 is transit stops). "Adopted into DOT's ADA regulations effective January 17, 2025" is true only for transit stops and shelters. It is also cited for walking speeds: R306.2 is the right section; the URL should be https://www.access-board.gov/prowag/complete.html (the page's technical.html address was not opened).
4. "Accommodate a range of walking speeds": add the figures.
5. "Countdown displays ... should be the default": already required above 7 s of clearance.
6. "Should be provided at every signalized crossing where pedestrian activity is legal": MUTCD says "should" for marked crosswalks; fine if stated as Commonway's position for all legal crossings.

## 8. Sources

- [S1] L. PRIMARY. MUTCD 11th Ed. Rev. 1, sections cited. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf
- [S2] L. PRIMARY. US Access Board, PROWAG, R206, R306 to R309. https://www.access-board.gov/prowag/complete.html
- [S3] L. PRIMARY. US DOT final rule, 89 FR 102800, December 18, 2024. https://www.govinfo.gov/content/pkg/FR-2024-12-18/html/2024-29990.htm
- [S4] E. PRIMARY. FHWA-HRT-19-045, Safety Evaluation of Pedestrian Countdown Signals, 2019. https://www.fhwa.dot.gov/publications/research/safety/19045/19045.pdf
- [S5] E. PRIMARY. Barlow, Bentzen and Bond, JVIB 99(10), 2005. https://files.eric.ed.gov/fulltext/EJ720652.pdf
- [S6] P. PRIMARY via digest. NACTO, Signal Cycle Lengths. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/signal-cycle-lengths/
- [S7] E. PRIMARY. Barlow, Scott and Bentzen, Audible Beaconing with Accessible Pedestrian Signals, 2009 (PubMed Central copy). https://pmc.ncbi.nlm.nih.gov/articles/PMC2901122/
- [S8] L. PRIMARY. DOT notice of enforcement discretion, 90 FR 9846, February 19, 2025. https://www.govinfo.gov/content/pkg/FR-2025-02-19/html/2025-02811.htm

## 9. Gaps

PROWAG adoption by DOJ or others after March 2025; device cost and life; Dutch accessible signal rules (the Dutch digest gives only head height 7.2 ft and button height 4.1 ft); countdown evidence on driver speeds.

## 10. Decisions for Kevin

1. **Walk every cycle (recall) as the Commonway default in Compact, Urban and Core?** Options: recall; buttons; passive detection. Evidence [S5]. Recommend recall, passive detection where walkers are rare.
2. **Accessible signals at every signalized crossing, whether or not a rule currently requires it?** Recommend yes; say plainly that PROWAG is not yet binding for most crossings.
