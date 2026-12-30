# Junction inputs, group `big` (2026-12-30): MUT, RCUT, DLT, Interchange

## Common to all four
- **Coordinates:** feet, origin at the junction center, x east, y south (as `ENGINE.md`). Right-hand traffic. Use `layout` scenes with distance breaks (write the real distance).
- **Marks:** SOURCED (ref) / DECISION / DERIVED (how) / TYPICAL.
- **Sources:** [F] FHWA-HRT-09-060, https://www.fhwa.dot.gov/publications/research/safety/09060/09060.pdf (PDF page numbers). [TX6] TxDOT RDM 14.6. [MN] MnDOT RCI Best Practices 2016 (notes INT-RCU-13 S4). [SC] SCDOT Roadway Design Manual ch. 10, https://scdot.org/business/pdf/roadway/revisedChapters/Chapter%2010%20-%20Interchanges.pdf sec. 10.2.4-10.2.5. [K] https://roundabout.kittelson.com/Roundabouts/Details/2009. [A] ASPIRE, Summer 2011, p. 56. [DHV] https://open.rijkswaterstaat.nl/publish/pages/86510/verkenning_duurzaam_veilige_409195.pdf PDF pp. 22-23. [W] WSDOT DM 1510.13. [RAB] `notes/INT-RAB-01.md` "Drawing inputs". Detroit and NACTO: as cited on the pages; NACTO values from `sources/nacto.md`.
- **Versions**

| Pattern | baseline | nacto | complete-streets | commonway | dutch |
|---|---|---|---|---|---|
| MUT | yes | alternative: protected intersection | alternative (Detroit): protected intersection | yes | **out**: CROW GOW30 (roundabout preferred) is for 30 km/h streets; no Dutch layout found for this road |
| RCUT | yes | **out**: city-street guides, nothing for a rural highway | **out**: Detroit silent, urban guide | yes | alternative: no connection [DHV] |
| DLT | yes | alternative: protected intersection | alternative (Detroit): protected intersection | yes | **out**: as MUT |
| Interchange | yes | thin: one-lane roundabouts at ramp ends (general rule on the page) | **out**: no US city/county interchange layout found (Detroit silent; Toronto isn't US) | yes | yes: roundabout at each ramp end [DHV] |

- **Label the alternatives on screen:** "What this guide would build here instead". The NACTO and Detroit pages don't cover MUT or DLT; they name protected intersections for signalized junctions on bike routes.
- **Protected-intersection numbers** (share the INT-PRI-11 drawing): corner curb radius 10-15 ft, turn speed 10 mph or less, effective radius under 18 ft (NACTO, SOURCED); NACTO setback 10 ft typical; Commonway setback 14-16 ft, truck apron only where large trucks turn regularly, refuges ≥8 ft (DECISION).

## INT-MUT-12 Median U-Turn

**Decisions:** existing wide divided road only, roundabout ruled out in writing, no widening, no new through lanes, few walk/bike; signals need a warrant plus written reasons and are then protected (walk every cycle, 60-90 s, head start, APS, countdown, no turn on red from Suburban up, bike phase above ~2.5 right turns/cycle, yellow backplates); ladder crosswalks ≥10 ft; refuges ≥8 ft; corner radius 10-15 ft; 7 ft one-way bike lanes; no slip lanes (page); U-turn designs mainly add car capacity.

**Setting:** E-W major = Suburban Arterial, 45 mph, two lanes each way, existing 60 ft median (Michigan typical, [F] p.92). N-S minor = Collector, one lane each way, 30 mph (TYPICAL). Signals at the main junction and at both U-turns.

**Legs (strips from property line to median)**

| Version | E and W legs (file) | N and S legs (file) |
|---|---|---|
| baseline | sw 6, planting 8, painted bike 5 + buffer 2, lanes 11+11; median **60** (`art-def-01.ts` baseline suburban, two) | sw 4, lane 12 (`col-def-01.ts` baseline, no parking) |
| commonway | sw 6, planting 8, raised bike 7, lanes 11+11; median **60** (`art-def-01.ts` commonway suburban, two) | sw 6, raised bike 7, planting 4, lane 10 (`col-def-01.ts` commonway, bikes by sidewalk, no parking) |
| nacto | `art-def-01.ts` nacto: sw 8, planting 6, bike 7, buffer 3, one 10 ft lane; median 15.5 | `col-def-01.ts` nacto, no parking |
| complete-streets | `art-def-01.ts` complete-streets (Raleigh), two lanes, median 17 | `col-def-01.ts` complete-streets, no parking |

Baseline and commonway half-width to back of sidewalk: 73 ft both (DERIVED). Lanes: EB y=+30..+52, WB y=-52..-30.

**Layout (baseline and commonway)**

| Part | Value | Mark |
|---|---|---|
| Junction to each U-turn opening | 660 ft (±100), x=±660 | SOURCED [F] p.97, fig 53; AASHTO 400-600 |
| U-turn opening | one-way, 30 ft wide, 5 ft nose radii; east one serves EB→WB, west one WB→EB | SOURCED [F] p.95, fig 56 |
| Left bay before each opening | 250 ft + 50 ft taper, 12 ft wide, cut from the median beside the inside lane: EB bay x=+345..+645, y=+18..+30; mirror west | SOURCED [F] fig 58; width TYPICAL |
| If two openings sit back to back | ≥100 ft apart (150 desirable) | SOURCED [F] fig 56 |
| Loon | none at 60 ft (47-71 ft is enough for large trucks, [F] p.96). Narrower median only: paved bulb on the far shoulder, outer radius ~150 ft, inner ~40 ft, 50 ft tapers; depth ~12 ft | SOURCED fig 58; depth TYPICAL |
| Median at main junction | no left bays; 24 ft gap for the side street's through lanes (30 commonway incl. markings) | DERIVED |
| Right turns at main junction | at the corner; no separate or channelized lane | SOURCED [F] p.95 (Michigan rarely channelizes); DECISION |

**Junction table (main junction)**

| Part | baseline | commonway | nacto / complete-streets |
|---|---|---|---|
| Control | two-phase signal, no left arrows | two-phase protected-intersection signal; bike phase for the right turns | protected signal |
| Lefts | banned all four legs; "no left turn" signs | same | allowed, conventional |
| Corner radius | 30 ft TYPICAL | 10-15 ft; apron if trucks turn often | 10-15 ft |
| Crosswalks | 10 ft, 4 ft behind curb line, two lines TYPICAL, not raised | 10 ft ladder, set out with the bike crossing | 10 ft ladder |
| Median refuge (across major) | full 60 ft median, push button | 60 ft median, cut-through 10 ft wide, APS button | ≥8 ft (median as listed) |
| Bikes | lane ends at junction; left turns by crosswalk | continues; corner islands, crossing setback 14-16 ft; two-step lefts; **never into the U-turn bay** | corner islands, setback 10 ft (NACTO) |
| Stop lines | 4 ft before crosswalk TYPICAL | same; bike stop line ahead of cars | same |
| At each U-turn | signal, stop line in opening; "U-turn" signs | signal with the same timing; bike lane runs straight past outside the through lanes | none |

**Rerouted movements**
1. EB left (to north): through junction eastbound → inside lane → bay at x=+345 → stop at +660 → U-turn into WB → move right → right turn north at junction.
2. WB left (to south): mirror, U-turn at x=-660, right turn south.
3. NB left (to west): right turn east at junction → cross to inside lane → bay → U-turn at x=+660 → WB straight through junction.
4. SB left (to east): right turn west → bay → U-turn at x=-660 → EB straight through.
Through and right turns unchanged. A left turn adds about 1,320 ft (DERIVED).

**Crossing slice:** east leg at its crosswalk, south to north: the E-leg strips above mirrored about the 60 ft median.

**Differences:** commonway vs baseline: raised 7 ft bike lanes carried through a protected junction, tight corners, no turn on red, same median and openings, no widening. nacto/CS: no U-turns at all; ordinary left turns at a compact protected junction.

## INT-RCU-13 Restricted Crossing U-Turn

**Decisions:** as MUT, plus Expressway order (close; roundabout; U-turn design on open rural stretches with written reasons; interchange last); at 40+ mph a crossing needs a red light, roundabout or underpass; crossings straight across a refuge; underpass 16 ft (`fre-exp-02.ts`).

**Setting:** E-W = rural four-lane divided highway, 55 mph, existing 60 ft median. N-S = rural collector (`col-ftm-02.ts`), stop controlled, no signals.

| Version | Highway strips, median outward (`fre-exp-02.ts`) | Side road (`col-ftm-02.ts`) |
|---|---|---|
| baseline | grass median 60 total incl. 8 ft inside shoulders; lanes 12+12; outside shoulder 10; grass 30 (the file's baseline has a 40 ft median; 60 drawn so no loon) | 11 ft lanes, 4 ft gravel shoulders, ditches |
| commonway | 8 inside shoulder, 44 grass with cable barrier, 8; lanes 12+12; shoulder 12; clear grass 18; rumble strips | 11 ft lanes, 6.5 ft paved + 5.5 gravel shoulders |
| dutch | two ~10.1 ft lanes, 7.2 ft guardrail median unbroken, paved strips and verges | passes under; no ramps |

Highway lanes: EB y=+30..+54, WB y=-54..-30. Side road: SB x=-11..0, NB x=0..+11.

| Part | baseline | commonway | dutch |
|---|---|---|---|
| Junction to U-turn | 600 ft, x=±600 (TxDOT 400-800 SOURCED [TX6]; NC minimum 800 [F] p.141; 600 TYPICAL) | same | none |
| U-turn opening | one-way, 30 ft; bay 12 x 250 ft + 50 taper (TYPICAL, as MUT fig 58); yield sign | same; cable barrier breaks here | none |
| Loon | none at 60 ft. Narrower: outer radius 100 ft (NCDOT, [F] p.142), depth ~12 ft TYPICAL | none (no widening) | none |
| Main-road lefts | direct, from a 12 ft median bay, through an S-shaped channel between two islands | same | none |
| Left-turn island (NCDOT fig 96, [F] p.143) | each island: 90 ft long, noses 15 and 20 ft past center, 4 ft nose offset, outer radius 100 ft, inner 20 ft; bays 12 ft | same | unbroken median |
| Side-road approach | right only: raised triangular splitter, tip 10 ft from through lane ([F] fig 96), stop sign | same splitter, tight right turn | ends in no junction |
| Crossover spacing from private access | ≥100 ft each side [TX6] | same | n/a |
| Walking | none drawn (page's "Z" option: see Q1) | per Q1: 16 ft underpass at x=+80, 10 ft path, ramps both sides | underpass or bridge for walking, biking, farm traffic [DHV] |
| Bikes | main road on shoulder; side road turns right only | through path via underpass; never in U-turn bay | separate path under |
| Lights, signs | "Right turn only", "U-turn" guide signs, lighting at openings TYPICAL | same, designed first | guardrail |

**If Kevin picks the at-grade "Z" path:** crosswalk across each side-road leg at y=±66; across WB lanes at x=+45; diagonal through median to x=-45; across EB lanes (NE-to-SW, [F] p.159-160 fig 111). Path ≥6 ft, channelizing island ≥18 ft [MN]; detectable surfaces and rails.

**Rerouted movements**
1. SB left (to east): right turn west → left lane → bay → U-turn at x=-600 → EB past junction.
2. SB through (to south): as 1, then right turn south at junction.
3. NB left (to west): right turn east → U-turn at x=+600 → WB past junction.
4. NB through (to north): as 3, then right turn north.
Highway lefts: EB to north and WB to south turn directly at the junction. Side-road extra travel about 1,200 ft plus turns (DERIVED).

**Crossing slice:** commonway: along the underpass at x=+80, south to north: grass 18, shoulder 12, lanes 12+12, shoulder 8, median 44, then mirrored; underpass beneath. Baseline: the same line at x=+45. Dutch: its own profile at the underpass.

**Differences:** commonway vs baseline: wider paved shoulders, cable barrier, a walk and bike way under the road. Dutch: no junction at all; the side road is not connected.

## INT-DLT-14 Displaced Left-Turn

**Decisions:** Suburban only, few walk, in place of something bigger; warrant plus written reasons; protected intersection; 60-90 s; no turn on red; no slip lanes (page); crossing on every leg, refuges ≥8 ft; never riders in crossover lanes; max two general lanes each way; badge Situational / Discouraged.

**Setting:** two Suburban Arterials, 45 mph, two through lanes each way (`art-def-01.ts` suburban, two, baseline or commonway: lanes 11, median 22). Full DLT, all four legs, five signals. North leg is given; rotate it 90° for the others.

**Along the north leg** (distance from the cross street's near curb, about y=-90; [F] p.31 fig 8)

| Part | Distance | Mark |
|---|---|---|
| Displaced lane, storage to main stop line | 0 to 325 ft | SOURCED fig 8 |
| Crossover (SB lefts cross NB through), own signal | 325 to 575 ft (250 ft long, about 12°) | DERIVED: fig 8 shows 125 ft and crossing 300-400 ft out [F] p.33; 250 keeps LADOTD's 10-15° for this 55 ft shift |
| Left bay in the median before crossover | 575 to 925 ft (350 ft) | SOURCED fig 8 |
| Taper | 925 to 1,075 ft (150 ft) | SOURCED fig 8 |
| Curve radii at crossover | 150-200 ft | SOURCED [F] p.33 |
| Left turn at main junction | radius 90 ft | SOURCED fig 8 |

**Across the north leg near the junction, west to east** (baseline; bike, planting, sidewalk outside both ends)

| Strip | x from → to | ft | Mark |
|---|---|---|---|
| SB right-turn lane (to west) | -45 → -33 | 12 | TYPICAL |
| Island | -33 → -27 | 6 | SOURCED [F] p.64 |
| SB through x2 | -27 → -5 | 22 | street file |
| Median | -5 → +5 | 10 | SOURCED [F] p.64 |
| NB through x2 (departing) | +5 → +27 | 22 | street file |
| Island | +27 → +37 | 10 | SOURCED [F] p.64 |
| SB displaced left | +37 → +52 | 15 | SOURCED up to 15, [F] p.33 |
| Separator | +52 → +64 | 12 | SOURCED Baton Rouge [F] p.35 |
| Right turns from the west-bound cross street (to north) | +64 → +76 | 12 | TYPICAL; own 300 ft merge lane [F] p.64 |

Curb to curb 121 ft against 66 ft on the plain Arterial (DERIVED). Upstream of the crossover: median 22, SB -33..-11, bay -11..+1, NB +11..+33.

| Part | baseline | commonway | nacto / complete-streets (instead) |
|---|---|---|---|
| Signals | main + 4 crossovers, two-phase, 60-90 s [F] pp.38-40 | same, protected: head start, APS, countdown, no turn on red | one protected signal |
| Right turns | channelized, triangular islands, radius 75 ft TYPICAL | no slip lanes: turn at the corner on their own green, radius 15 ft (apron if trucks) | corner, 10-15 ft |
| Crosswalks | 10 ft, all four legs, in stages: right lane, island, through, median, through, island, left lane, island | 10 ft ladder, straight line, refuges widened to ≥8 ft (the 6 ft island becomes 8) | ladder, ≥8 ft median refuge |
| Bikes | 5 ft painted lane beside right-turn lane, crossing it | 7 ft raised lane at the curb past the crossovers; corner islands, setback 14-16 ft, two-step lefts | protected corners, setback 10 ft (NACTO) |
| Stop lines | crossovers: both conflicting flows; main: 4 ft before crosswalk | same | main only |
| Other | overhead lane signs; no U-turns at main junction; driveways right-in, right-out [F] p.35 | same | ordinary left-turn bays |

**Rerouted movements** (all four lefts; example SB to east): median bay 575-925 ft north → signal → cross NB lanes at 575-325 ft → run south on the far side of NB traffic → main junction, turn left east on the same green as N-S through. NB, EB, WB rotate the same way. Cross-street right turns into the north leg stay outside the displaced lane. Through movements unchanged.

**Crossing slice:** north leg at its crosswalk (about 20 ft beyond the corner): the west-to-east table plus sidewalks.

**Differences:** commonway vs baseline: same lanes and crossovers; no slip lanes, raised protected bike lanes and corners, bigger refuges. nacto/CS: no crossovers, far smaller.

## INT-GSI-10 Grade-Separated Interchange

**Decisions:** highways don't belong in cities, only existing ones; remove/cap/turn into a street first; then teardrops linked over the highway, then tight diamond, then diverging diamond; no single-point; no added highway lanes; sidewalk and one-way bike lane on both sides, safe crossing at every ramp; narrow car lanes first; raised crossing on every roundabout leg ~20 ft out, refuges ≥8 ft (10 on a main bike route), flat table ≥24 ft on bus/fire routes, apron ~12 ft x 3 in; drivers yield to bikes in town; one-lane default (two lanes: written reasons + beacon + island); underpass first for bikes above 25,000/day outside city centers (sample street is below).

**Setting:** existing N-S city freeway, 55 mph, lowered ~20 ft (Carmel: up to 20, SOURCED [A]); E-W city street = Urban Arterial, 35 mph, crossing on a bridge.

**Highway (all versions, `fre-def-01.ts` builtSide, two lanes):** barrier x=-1..+1; inside shoulder 12; lanes 12+12 (x=13..37); outside shoulder 12 (to 49); grass 21 (to 70); wall 2. Mirror. Dutch: keep the same existing highway (TYPICAL).

| Version | City street strips (`art-def-01.ts`) | Deck width |
|---|---|---|
| baseline | urban, two lanes: sw 6, planting 6, painted bike 5 + 2, lanes 10+10, median 15.5 | 93.5 ft (planting becomes barrier strip on deck, TYPICAL) |
| commonway | urban, one lane: sw 8, planting/buffer 6, raised bike 7, lane 11, drivable edge 3, median 10 | 80 ft (fits inside the baseline deck: lanes came out) |
| nacto | nacto: sw 8, planting 6, bike 7, buffer 3, lane 10, median 15.5 | 83.5 ft |
| dutch | dutch: sidewalk, 6.9 ft bike paths, 9.8 ft lanes and median | file widths |

**Layout** (x = distance from highway centerline)

| Part | baseline: tight diamond | commonway: teardrops | nacto | dutch: "bril" (spectacles) |
|---|---|---|---|---|
| Ramp ends at x= | ±150 (300 apart; tight urban diamond 250-350 [SC]) | centers ±150 | ±150 | ±150 |
| Shape | two square signal junctions, one controller [SC] | raindrop circles, point toward each other; no circulating road across the point | round one-lane roundabouts | round one-lane roundabouts |
| Outside diameter | n/a | 120 ft ([RAB]; Carmel's two-lane ones are 150 [K]) | 110 ft TYPICAL (NACTO 65-120) | 105 ft (Dutch minimum, [RAB]) |
| Circle / apron | n/a | circulating 16, entry 17, apron 12, center 88 incl. apron [RAB] | 16 / 12 | 16 / 12 TYPICAL |
| Tip / link | n/a | tip at x=±65; link over bridge: one 11 ft lane each way, median 10 | ordinary bridge section | ordinary bridge section |
| Corner radius | 40 ft TYPICAL, no slip lanes [W] | entry/exit 50 ft TYPICAL | 50 TYPICAL | 40 TYPICAL |
| Crosswalks | 10 ft, at curb line across each ramp and street leg | raised, ladder, 10 ft, 20 ft back from circle, every leg | 10 ft, 20 ft back | raised, 16-20 ft back |
| Refuge | median 15.5 | splitters ≥8 ft | 8 ft | 8 ft TYPICAL |
| Bikes | painted lanes cross ramp turns | one-way 7 ft path each side, straight across the bridge, raised crossing of each ramp beside the crosswalk; bikes have priority | same, protected (NACTO) | red paths, priority in town, 16-20 ft from circle |
| Lines/signs | stop lines 4 ft back; turn bays side by side on bridge | yield lines; shark's teeth at bike crossings; no signals | yield lines | shark's teeth |

**Ramps (all):** one lane 16 ft, shoulders 4 inside / 8 outside (TYPICAL). Leave the highway's outside lane 900 ft before the bridge centerline and rejoin 900 ft after (TYPICAL, use a distance break); run at x≈±150 near the ends; rise 20 ft at 5% = 400 ft (DERIVED). NB off-ramp in the SE quadrant, NB on NE, SB off NW, SB on SW. Carmel's raindrops have 3 approaches each [K].

**Movements** (teardrop; nothing is rerouted except by shape)
1. NB off → east: up SE ramp → yield → around east circle → exit east.
2. NB off → west: up → yield → around east circle (north side) → link west over bridge → through west teardrop → exit.
3. Street eastbound → NB on: around west circle → link → east circle → exit to NE ramp.
4. Street eastbound → SB on: west circle → first exit south to SW ramp.
SB mirrors. Through street traffic passes both circles. No U-turn at the pointed side within one circle: go to the other teardrop.

**Walking:** each sidewalk crosses one ramp at each teardrop; to change sides, cross a street leg.

**Crossing slice:** cut the bridge at x=0, looking east: the deck strips above, parapets 1.5 ft TYPICAL, highway strips 20 ft below, structure depth 4 ft TYPICAL.

**Differences:** nacto vs baseline: signals become small roundabouts, protected bikes. commonway: teardrops, one lane per direction, raised crossings. dutch: same idea, smaller circles, red paths.

## Questions for Kevin
1. **RCUT: how does the Commonway drawing get people across the 55 mph highway?** The page's table offers a path through the median, but its own rule says 40 mph or more needs a red light, roundabout or underpass. (a) Underpass beside the side road (**recommended**: meets the rule, matches the Expressway drawing). (b) "Z" path with a signal or hybrid beacon. (c) Draw no crossing and say there's none.
2. **MUT: signals?** (a) Signalized, protected corners (**recommended**: it is what a Suburban setting looks like). (b) Unsignalized rural version, where the crash evidence is. (c) Both.
3. **DLT: full (four legs) or partial (two)?** (a) Full, as FHWA draws it (**recommended**: what the page describes). (b) Partial on one Arterial, smaller.
4. **NACTO and city-guide columns on MUT and DLT:** (a) Show the protected intersection they'd build instead, labeled so (**recommended**). (b) Leave them out, since neither guide covers the design.

## Problems on live pages
- **RCUT page:** "separate path through the median" (Biking) and "Straight across" (Crossing on foot) conflict with the 40 mph rule on the same page.
- **MUT retrofit page** (`/retrofits/intersection/median-u-turn-mut-retrofit/`): description and lede say it reroutes left *and through* movements from the minor road. That is the RCUT; a MUT reroutes left turns only.
- **For the DLT page to consider:** its no-slip-lanes rule draws right turns at the corner, which NCDOT 2020-29 found 15.6% worse in crashes, while right-turn lanes beside the displaced lefts did 29.6% better. The page reports this but doesn't say why the rule holds.
