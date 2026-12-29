# INT-MUT-12 Median U-Turn: research notes (2026-12-29, Medium, family I4 lead, Sonnet 5.6)

Family I4: INT-MUT-12, INT-RCU-13, INT-DLT-14. Shared findings are stated here. Page numbers are PDF page numbers.

## Summary
1. All three are mainly car-capacity and car-progression designs. FHWA gives the main reason to choose a MUT as handling more major-road volume, especially through traffic, with 30 to 45% more throughput [S1 PDF p.126]. Under the Commonway position, that gain is a cost to weigh (induced travel), not a benefit.
2. The MUT safety case is real for unsignalized conversions and thin for signalized ones. Michigan (39 MUT sites, 56 reference): fatal and injury CMF 0.438 where the major road was undivided two-lane before, 0.686 where it was already a four-lane divided boulevard; property-damage crashes rose (CMF 1.325) in the second case [S3].
3. No pedestrian crash evidence. FHWA says a MUT may be safer to walk across but that there are no data either way [S1 PDF p.111].
4. It takes land: medians of 47 to 71 ft typical for large-truck U-turns without loons, against 28 ft for a conventional dual left [S1 PDF p.126].
5. Bikes are largely expected to leave the roadway and use crosswalks to turn left [S1 PDF p.112].

## Shared by the family: capacity, the roundabout default, and silence
- Capacity: MUT 30 to 45% more intersection throughput [S1]; see the RCUT and DLT files for theirs. These are operations estimates, much of it simulation, and none of the sources read counts induced travel.
- Locked positions that bite: roundabouts are the default and a signal is a last resort needing documented justification (docs/decisions.md). A signalized MUT or RCUT puts in several signals; a DLT adds signals and lanes. Added lanes are a cost.
- NACTO, city guides, Dutch: GAP for all three patterns (the digests carry nothing on these forms; not searched further).

## Does the page hold up?
- Definition: fine for a "full" MUT. A "partial" MUT keeps minor-road lefts at the main crossing and bans only major-road lefts [S1 PDF p.21].
- Status Situational: defensible as a retrofit of an existing wide divided road. Too generous if read as a reason to build a wide median.
- Tiers (Rural, Suburban): consistent with the sources (high-speed divided corridors [S1 PDF p.126]). Note FHWA treats it mainly as a corridor treatment, not a lone intersection.
- "Solves a real problem well on a wide, higher-speed divided road": supported for crashes at unsignalized sites; say it is unproven for people walking.
- Neighbors: RCUT is the same crossover with side-street through movement removed. Roundabout is the missing comparison and should be listed.

## Findings

### When to use it, and when not
- A Commonway PROPOSED: retrofit of an existing divided road with a median already wide enough, where a roundabout is documented as not workable. Never a reason to widen.
- B Federal/State: candidates are high-speed median-divided corridors with moderate left turns [S1 PDF p.126]. Suitable where lefts are under 0.2 of approach volume on all approaches, under 400 veh/lane with opposing through over 700 veh/lane, v/c over 0.8, or left x opposing through over 150,000 [S1 PDF p.126]. Not suitable with very high volumes (U-turn queues spill into through lanes), narrow medians, or unfamiliar drivers without good signing [S2 14.8.1].
- C NACTO, D city guide, E Dutch: GAP.

### Geometry
- A PROPOSED: no new through lanes; directional (one-way) crossovers.
- B: AASHTO spacing 400 to 600 ft from main intersection to crossover (SECONDARY) [S2 14.8.2; S1 PDF p.97]; Michigan DOT 660 ft plus or minus 100 (SECONDARY) [S1 PDF p.97]. Michigan corridor medians 60 to 100 ft [S1 PDF p.93]; typical need 47 to 71 ft, set by design vehicle [S1 PDF p.96]; right-of-way about 139 ft (four-lane) to 163 ft (eight-lane) [S1 PDF p.96]. One-way crossovers with deceleration and storage lanes are strongly advised [S1 PDF p.95]; where the median is narrow, a loon (paved bulb) takes the swing [S1; S2].
- C, D, E: GAP.

### Crash evidence by mode
- A PROPOSED: state the vehicle benefit with its before condition; state walking and biking as unproven.
- B, motor vehicle: unsignalized conversions [S3], see Summary 2 (abstract only). FHWA's summary of earlier work: crash rates 20 to 50% lower than conventional intersections (SECONDARY) [S1 PDF p.126]; 15 Michigan MUT sites against 30 conventional signalized ones had significantly lower rates (SECONDARY, cross-sectional) [S1 PDF p.122]. Vehicle conflict points 16 against 32, with left-turn crossing conflicts gone [S1 PDF p.122].
- B, cutting against: removing signals for median U-turns in Tehran raised crashes (CMF 1.132, empirical Bayes) [S4]. It is a different design (midblock openings, side-street through banned) in a different driving setting, so it is a caution, not a US factor. Adding access points and side streets near Michigan U-turns goes with more crashes (132 sites, 264 U-turns; side street +10.8% total each) [S5 PDF p.6].
- B, walking and biking: no empirical data [S1 PDF p.111].
- C, D, E: GAP.

### Walking and wheelchair access, including blind pedestrians
- A PROPOSED: median refuge of accessible width, crossings timed so most people finish in one stage or wait very little, accessible signals in the median.
- B: the major street is often crossed in two stages with a wait in the median; push buttons and signals are needed there too [S1 PDF p.110]. Fewer turning streams conflict with the walk [S1 PDF p.111; S2 14.8.3]. FHWA judges it no harder for people with vision or cognitive impairments than a conventional crossing, because the parallel traffic sound cue remains; this is judgment, not a study [S1 PDF p.111]. Right turns on red remain a conflict [S1 PDF p.111]. Crossings can be shorter without left-turn lanes [S2 14.8.3], but the wide median lengthens the total distance (DERIVED: median 60 to 100 ft plus lanes).
- C, D, E: GAP.

### Bicycle handling
- A PROPOSED: separated path through the median with its own crossing; never send riders into the U-turn crossover.
- B: left-turning riders use crosswalks in two stages or ride through the U-turn; the indirect route adds distance, and U-turning trucks off-track into bike space. FHWA advises designing for most left turns to use crosswalks, with shared-use paths [S1 PDF pp.111-112]. TxDOT prefers a two-stage turn-queue box [S2 14.8.3].
- C, D, E: GAP.

### Out-of-direction travel
- DERIVED from the 660 ft Michigan spacing: a rerouted left turn goes about 660 ft past and 660 ft back, about 1,300 ft extra. At 400 ft spacing, about 800 ft.

### Large vehicles, buses, emergency vehicles
- B: crossovers 30 ft wide let cars queue two abreast; trucks need the full width [S1 PDF p.95]. Transit is unlikely to be much affected [S1 PDF p.112]. Emergency vehicle handling: SILENT in the MUT passages read. Snow: GAP for MUT (see RCUT file).

### Delay, cost, maintenance, business access
- Two signal phases, short cycles and good progression are possible [S1 PDF p.126; S2 14.8.6]. Minor-road delay grows with longer crossover spacing [S2 14.8.2].
- Cost: FHWA lists higher right-of-way and construction cost as disadvantages [S1 PDF p.93]; no dollar figure for MUT (GAP).
- Business: driveway left turns can be removed and access is restricted between the crossing and the U-turns [S2 14.8.4]. Wider medians may cost some retailers business, especially pass-by ones such as gas stations; perceptions beforehand tend to be worse than results (SECONDARY, NCHRP 420) [S1 PDF p.98].
- Maintenance and life: GAP.

## Drawing inputs
| Item | Value | Mark |
|---|---|---|
| Main crossing to crossover | 660 ft (range 400 to 600 AASHTO) | SOURCED [S1] |
| Median width | 60 ft | SOURCED (low end of Michigan range) [S1] |
| Crossover width | 30 ft | SOURCED [S1] |
| Lane width | 12 ft (FHWA's right-of-way assumption; Commonway would likely draw 11) | SOURCED [S1]; 11 is TYPICAL |
| Refuge, signals | two-stage crossing with median push button | SOURCED [S1] |

## Built examples
- Michigan: used extensively as a corridor treatment ("Michigan lefts") [S1 PDF p.93].
- Indiana: INDOT builds MUT variants; its page's 81% fatal and injury reduction is for seven RCUT-type sites, not MUTs [S6].

## Corrections to the current page
- Ref 1 (INDOT): supports the conflict-point reduction and left-turn removal [S6]. It does not speak to signal cycle length.
- Ref 2 (FHWA Aging Population Handbook, highways.dot.gov): GAP, blocked; not checked. It supports the cycle and conflict-point sentence on the page; [S1] or [S2] can carry it instead. It is also tagged "legal", though a handbook is guidance.
- "From both the major and minor approaches": add that partial versions exist.
- "Solves a real problem well": add that pedestrian safety has no data.

## Sources
- [S1] PRIMARY, P (federal informational guidance, not a standard). FHWA, Alternative Intersections/Interchanges: Informational Report, FHWA-HRT-09-060 (2010). https://www.fhwa.dot.gov/publications/research/safety/09060/09060.pdf, ch.3.
- [S2] PRIMARY, L (state manual). TxDOT Roadway Design Manual 14.8. https://www.txdot.gov/manuals/des/rdw/chapter-14--alternative-intersections-and-intercha/14-8-median-u-turn-intersection--mut-.html
- [S3] ABSTRACT ONLY, E. Kay, Gates, Savolainen, Mahmud, "Safety Performance of Unsignalized Median U-Turn Intersections," TRR (2022), abstract on FHWA CMF Clearinghouse. https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=655
- [S4] ABSTRACT ONLY, E. Azizi and Sheikholeslami, J. Transportation Engineering 139(1) (2013). https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=326
- [S5] PRIMARY, E. NCDOT research project 2024-02, final report (FHWA/NC/2024-02, July 2025), Michigan U-turn data. https://connect.ncdot.gov/projects/research/RNAProjDocs/RP2024-02_Final%20Report.pdf, executive summary.
- [S6] PRIMARY, P. Indiana DOT, Median U-Turn page. https://www.in.gov/indot/traffic-engineering/median-u-turn/

## Gaps
NCHRP Report 948 (walking and biking at these forms; nap.edu would not serve the page). Michigan State dissertation on signalized MUT safety, incl. walking and biking (403). FHWA MUT Informational Guide and Aging Handbook (highways.dot.gov blocked). Michigan DOT's own design guide. Cost, snow for MUT, service life. NACTO, city, Dutch.

## Decisions for Kevin
1. Family position on capacity. Options: (a) keep all three Situational and say plainly on each that they mainly add car capacity, which the publication counts as a cost; (b) mark all three Discouraged. Recommend (a) for MUT and RCUT (they have severe-crash evidence), with a sharper rule for DLT (see that file).
2. When MUT is allowed. Options: (a) only as a retrofit on an already wide divided road, roundabout ruled out in writing, no widening; (b) also for new construction. Recommend (a).
3. Signalized against unsignalized. Options: (a) one page, evidence split; (b) treat signalized as needing the signal justification from the locked rule. Recommend both: split the evidence and require the justification.
