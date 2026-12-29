# ELM-BCS-16 Bicycle Signal · research notes · 2026-12-29 · Medium · claude-sonnet-5-6

Family E2; lead `INT-PRI-11.md` (phasing).

## Summary
1. Standard since the 11th MUTCD, **Chapter 4H** (not 9D). A bicycle face may show green only when no conflicting motor movement, including turns on red, is allowed [S1].
2. Only for riders in a designated bike lane or separate path, never for bikes sharing a general lane [S1].
3. New York: at fully split phase sites, crash rate per million cyclists fell from 4.3 to 2.0 after protected lanes went in (53 sites); but mixing zones ended lower (1.4) and the sites differ [S2].
4. Separating by time raises delay and can push riders to run reds [S2, S3].

## Does the page hold up?
Definition and **Situational** hold. The page's reference number is wrong (9D). "Leading bicycle interval... effective" has weak support.

## Findings
- **When to use (MUTCD):** option for a protected phase, leading or lagging interval, to carry a through lane right of a mandatory turn lane, contraflow, unusual movements; also at mid-block signals without parallel motor movements. Engineering study for new signals [S1].
- **Volume triggers:** NACTO: separate right-turn phase above about 2.5 turns per cycle (one-way bikeway) or 2 (two-way); left turns across a lane above about 2 (one-way) or 1 (two-way) [S4]. DDOT: dedicated phase when bikes over 50 and bikes times vehicles over 50,000 in the same peak hour; two-way lanes always separated from turns [S5, PDF pp. 62-63].
- **Placement and form:** bike symbols only, no circles or arrows; lens 4, 8 or 12 in; 4 in only as a near-side supplement; primary face 8 or 12 in; near-side face required beyond 120 ft, suggested beyond 80 ft; at least 3 ft from the vehicle face; bottom at least 7 ft off the sidewalk (4 to 8 ft for the 4 in near-side); R10-40 or R10-41 sign beside each face (not needed for 4 in near-side); flashing mode follows the vehicle signal [S1, 4H.01 to 4H.09].
- **Detection:** recall is more reliable than actuation; passive detection over 90% accurate; confirmation lights [S6].
- **Accessibility:** blind pedestrians need accessible pedestrian signals; bike-only buttons do not need them (NACTO, red indications page) [S7]. Audible confusion between bike and walk phases: **GAP**.
- **Dutch:** bike signal evidence **GAP** (dutch digest, topic 15). NACTO bike progression 12 to 15 mph [S8].

## Drawing inputs
| Item | Value | Status |
|---|---|---|
| Head | 8 in lenses, bike symbol facing left, vertical | SOURCED [S1] |
| Near-side supplement | 4 in, bottom 4 to 8 ft | SOURCED [S1] |
| Mounting | 7 ft or more; 3 ft from vehicle head | SOURCED [S1] |
| Sign | "Bicycle Signal" 12 by 21 in post-mounted | SOURCED [S1] |

## Evidence
- NYC 2000 to 2017, 184 intersections: see Summary; do not compare the designs head to head [S2].
- Portland State (simulation and video): leading and split leading intervals and exclusive phases add motor delay; split leading interval mitigated conflicts early but shifted risk to later in green; no link between conflicts and time since green [S3].
- NACTO cites protected left-turn crash reductions for motor traffic (FHWA 2008): not a bicycle signal result [S4].
- Crash study of the signal head itself, cost, life, snow on lenses: **GAP**.

## Built examples
Portland, OR (bike signal installations assessed in the PSU study) [S3]; New York fully split sites [S2].

## Corrections to the current page
- **Ref 1:** change "Chapter 9D" to **Chapter 4H**, "Bicycle Signal Faces" [S1]; 9D is guide signs. IA-16 history is supported (DDOT names IA-16) [S5]; "2013" not verified here.
- **Ref 2 (NACTO Bike Signal Design):** the digest's notes on that page cover heads, detection, recall and signs; no leading-interval guidance was captured (**GAP**). LBI is supported instead by NACTO's phasing pages [S9] and MUTCD 4H.01 [S1].
- "Distinguishable from the vehicle signal" is supported by the sign requirement and 3 ft separation [S1].
- Add the "no conflicting movement on bike green" standard.

## Sources
- [S1] PRIMARY, L. MUTCD 11th ed. Rev. 1, Chapter 4H. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf
- [S2] PRIMARY, E. NYC DOT, Cycling at a Crossroads (2018), PDF pp. 5, 20. https://www.nyc.gov/html/dot/downloads/pdf/cycling-at-a-crossroads-2018.pdf
- [S3] PRIMARY, E. Kothuri, Monsere, Nordback, NITC-RR-897 (2018). https://ppms.trec.pdx.edu/media/project_files/NITC-RR-897_Alternate_Signal_Control_Strategies_Reduce_Conflict_dq5GOc0.pdf
- [S4] PRIMARY, P. NACTO, Contextual Guidance for Phase Separation (address from digest). https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/signal-phasing-and-timing-strategies/contextual-guidance-for-phase-separation/
- [S5] PRIMARY, P. DDOT Bicycle Facility Design Guide v2 (2020). https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf
- [S6] PRIMARY, P. NACTO, Bike Signal Design. https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/signal-phasing-and-timing-strategies/bike-signal-design/
- [S7] PRIMARY, P. NACTO, Red Indications (address from digest). https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/red-indications/
- [S8] PRIMARY, P. NACTO USDG, Coordinated Signal Timing, from digest. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/coordinated-signal-timing/
- [S9] PRIMARY, P. NACTO USDG, Phasing Examples, from digest. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/phasing-examples/

## Gaps
Dutch practice; signal-specific crash evidence; cost and maintenance.

## Decisions for Kevin
1. **Turn-conflict trigger to publish:** (a) NACTO per-cycle turns; (b) DC's bikes times vehicles. Recommend (a): simpler and matches INT-PRI-11.
