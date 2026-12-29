# INT-MPC-08 Midblock Pedestrian Crossing · research notes · 2026-12-29 · Full · claude-sonnet-5-6

Family lead for I5. Holds the shared treatment-selection table (3.1) and crash table (3.2). ELM-CRW-08, ELM-RRF-17, ELM-PHB-18 and ELM-PSI-09 point here.

## 1. Summary

1. Paint alone is not a safety device. On two-lane roads it made no measurable difference; on multilane roads above about 12,000 vehicles a day, marked-only crosswalks had **more** pedestrian crashes than unmarked ones (1,000 matched pairs, 30 US cities) [S2].
2. The choice depends on lanes, median, volume and posted speed. FHWA publishes it as one table [S1, Table 1].
3. At 30 mph or less, 2 or 3 lanes and under 9,000 a day, a raised crosswalk is a candidate. On 4 or more lanes it never is; a signal-type device, refuge or road diet is [S1, Table 1].
4. Beacons and islands cut pedestrian crashes by roughly 30 to 55 percent against **untreated** sites. The source study could not split that by lanes or volume [S3].
5. A midblock crossing is harder for blind people to find, align with and time than a signalized one; a county guide names uncontrolled midblock crossings as a barrier [S9, ch. 11].
6. The current page's definition ("typically signalized or raised") is too narrow, and its one reference does not support the sentence about density and block length.

## 2. Does the page hold up?

- **Definition:** partly. Many correct midblock crossings are neither signalized nor raised: markings, signs, lighting and an island can be enough on a two-lane street [S1, Table 1].
- **Status (Recommended):** holds, if tied to the selection table. An unsupported midblock crosswalk on a wide, busy road should not count as the pattern.
- **Density tiers:** "Suburban is an edge case" is doubtful. Long blocks are a suburban condition too. A county guide sets midblock and signal spacing targets for suburban-type connectors and boulevards of 600 to 1,600 ft [S9, Table 13]. See decision 4.
- **Neighbors:** add Pedestrian Safety Island (ELM-PSI-09), RRFB (ELM-RRF-17), Traffic Signal (ELM-TFS-14). Uncontrolled Intersection (INT-UNC-07) and Raised Crossing patterns (I6 family) touch it.

## 3. Findings

### 3.1 Shared selection table (FHWA STEP, Table 1, printed p. 16) [S1]

Read from a rendered image of the page. For marked crossings with no signal or stop sign. Posted speed and daily traffic (AADT).

**Countermeasures:** 1 high-visibility markings, parking restriction, night lighting and warning signs · 2 raised crosswalk · 3 advance yield (stop) sign and line · 4 in-street crossing sign · 5 curb extension · 6 refuge island · 7 RRFB · 8 road diet · 9 pedestrian hybrid beacon (PHB).
`*` = should always be considered. `o` = 1 is needed but only together with other measures. Unmarked = candidate. 7 and 9 are never both installed.

| Lanes | AADT | 30 mph or less | 35 mph | 40 mph or more |
|---|---|---|---|---|
| 2 | under 9,000 | 1* 2 4 5 6 | 1* 5 6 7 9 | 1o 5 6 7* 9* |
| 2 | 9,000-15,000 | 1* 4 5 6 | 1* 5 6 7 9 | 1o 5 6 7* 9* |
| 2 | over 15,000 | 1* 4 5 6 7 9 | 1o 5 6 7 9 | 1o 5 6 9* |
| 3, raised median | under 9,000 | 1* 2 3 4 5 | 1* 3* 5 7 9 | 1o 3* 5 7* 9* |
| 3, raised median | 9,000-15,000 | 1o 3 4 5 7 9 | 1o 3* 5 7* 9* | 1o 3* 5 7* 9* |
| 3, raised median | over 15,000 | 1o 3* 4 5 7 9 | 1o 3* 5 7* 9* | 1o 3* 5 9* |
| 3, no median | under 9,000 | 1* 2 3 4 5 6 7 9 | 1* 3* 5 6 7 9 | 1o 3* 5 6 9* |
| 3, no median | 9,000-15,000 | 1o 3 4 5 6 7 9 | 1o 3* 5 6 7* 9* | 1o 3* 5 6 9* |
| 3, no median | over 15,000 | 1o 3* 4 5 6 7 9 | 1o 3* 5 6 9* | 1o 3* 5 6 9* |
| 4+, raised median | under 9,000 | 1* 3* 5 7 8 9 | 1* 3* 5 7 8 9 | 1o 3* 5 8 9* |
| 4+, raised median | 9,000-15,000 | 1o 3* 5 7 8 9 | 1o 3* 5 7* 8 9* | 1o 3* 5 8 9* |
| 4+, raised median | over 15,000 | 1o 3* 5 7* 8 9* | 1o 3* 5 8 9* | 1o 3* 5 8 9* |
| 4+, no median | under 9,000 | 1* 3* 5 6 7 8 9 | 1o 3* 5 6* 7 8 9 | 1o 3* 5 6* 8 9* |
| 4+, no median | 9,000-15,000 | 1o 3* 5 6* 7 8 9 | 1o 3* 5 6* 7* 8 9* | 1o 3* 5 6* 8 9* |
| 4+, no median | over 15,000 | 1o 3* 5 6* 7* 8 9* | 1o 3* 5 6* 8 9* | 1o 3* 5 6* 8 9* |

FHWA adds: on multilane roads above 10,000 a day a marked crosswalk alone is typically insufficient [S1, p. 16]. MUTCD 11th lists a similar "add something more" test: 4+ lanes without refuge at 12,000+, with refuge at 15,000+, posted 40 mph+, mainly multiple-threat crashes, or sight lines that parking bans can't fix [S4, 3C.02 par. 06].

### 3.2 Shared crash table. Each factor keeps its own "before" condition

A CMF below 1 means fewer crashes. All are pedestrian crashes unless marked.

| Treatment | CMF | Compared with | Source, label |
|---|---|---|---|
| PHB | 0.453 | untreated unsignalized crossings | NCHRP 841 [S3], SECONDARY (database) |
| PHB plus advance yield lines | 0.432 | same | [S3] |
| Raised median, marked or not | 0.685 | same | [S3] |
| Advance yield/stop lines and signs | 0.75 | same | [S3] |
| RRFB | 0.526 | same | [S3] |
| RRFB, Oregon state highways | 0.481, **not significant** (6 crashes against 12.0 expected, p = 0.21) | own before period, EB | [S8] PRIMARY |
| PHB, Tucson, 21 sites | 0.31 DERIVED from -69% (total 0.71; severe 0.85, not significant) | own before period; 102 unsignalized intersections as reference | [S7] PRIMARY |
| High-visibility markings | 0.52 | parallel-line markings (New York) | Chen 2012 in [S1, p. 32] SECONDARY |
| Parking restriction on approach | 0.70 | not stated | Gan 2005 in [S1] SECONDARY |
| Raised crosswalk | 0.55 (vehicle crashes 0.70) | not stated | Elvik 2004 in [S1] SECONDARY |
| Overhead lighting | 0.77, **all injury crashes** | not stated | Harkey 2008 in [S1] SECONDARY |

NCHRP 841 used about 1,000 treatment and comparison sites in 14 cities, mostly multilane urban streets, mixing cross-sectional and before/after methods; the data did not allow splitting effects by lanes, volume or speed [S3]. The report itself was not readable (GAP).

### 3.3 When to use it, and spacing
- **A PROPOSED:** where people want to cross and the nearest controlled or marked crossing is a real detour, or at a bus stop, park, school or trail. In Urban and Core, aim for crossings no more than about 300 ft apart (matches Downtown Thoroughfare); Compact about 400 ft; Suburban about 600 ft (DERIVED from [S9, Table 13] ranges).
- **B:** MUTCD requires an engineering study before marking an uncontrolled crosswalk, with lanes, median, distance to other controlled crossings, demand, transit stops, volume, speed, geometry and lighting [S4, 3C.02 par. 04]. No spacing number. Washington DOT: consider with high demand on long blocks, conflicts, a single point to channel people to, adequate sight lines and community commitment [S10, 1510.10(3)].
- **C:** use on real desire lines and count latent demand; no spacing or warrant number [S11].
- **D:** coalition SILENT (no dimensions, per decisions.md). City/county guide: target spacing of protected crossings 400 ft downtown, 600 ft town center boulevard, 600 to 1,200 ft neighborhood connector, 800 to 1,600 ft boulevard [S9, Table 13].
- **E:** a zebra is allowed only on 30 and 50 km/h (19 and 31 mph) roads in built-up areas. The town flow chart drops it where another crossing is within 100 m (328 ft) unless demand justifies it, needs "many" walkers (over 100 a day, or 50 children or older people), and on 30 and 50 km/h distributor segments rejects it above 1,500 car units an hour (375 in a peak quarter). On 30 km/h access streets it gives a zebra above 400 an hour, or above 200 with many walkers [S12, pp. 3-4]. The CROW thresholds come second hand.

### 3.4 Lanes, speed and volume limits
- **A PROPOSED:** follow 3.1, with design speed equal to posted speed (locked). No midblock crosswalk across 4 or more lanes without a signal or PHB, a refuge, or a road diet. At 40 mph or more, a PHB or signal, not paint or flashers alone.
- **B:** table 3.1. Crosswalks at midblock must be at least 6 ft wide, 8 ft where posted 40 mph or more [S4, 3C.03].
- **C:** SILENT on volume and speed warrants [S11].
- **E:** no zebra above 50 km/h; where possible one lane each way per stage; maximum stripe-run (kerb to kerb or island) 3.75 m (12.3 ft) per lane, some towns use 5.5 m (18 ft) overall [S12, pp. 5-6].

### 3.5 Geometry, sight lines and visibility
- **A PROPOSED:** ladder or continental markings; curb extensions where there is parking; no parking 20 ft before the crossing at 25 mph or less, 30 ft at 26 to 35 mph; island where the street is over one lane each way.
- **B:** parking setback 20 ft (25 mph or less), 30 ft (26 to 35), or bulb out; bus stops past the crossing, not before [S1, pp. 18-19]. Advance yield line 20 to 50 ft ahead on uncontrolled multilane approaches, with the R1-5 sign; no parking between line and crosswalk [S4, 3B.19, 2B.19].
- **C:** stop lines 20 to 50 ft back, daylight, always stripe, islands for two-stage crossing, raise at parks, schools, waterfronts and local street crossings [S11].
- **E:** clear sight 50 m (164 ft) on 30 km/h roads, 100 m (328 ft) on 50; the walker must be visible 1 m before the curb; legal ban on stopping within 5 m (16 ft); crossing set 5 m from a junction [S12].

### 3.6 Walking, wheelchair and blind access
- **A PROPOSED:** ramps or raised table, detectable warnings both ends, island cut-through, straight perpendicular alignment, a tactile guide strip to the crossing where used by blind people, and an audible message with any beacon.
- **B:** marked midblock crosswalk legally creates the crosswalk [S4, 3C.01]. PROWAG: accessible route through the whole crosswalk and island; cross slope may not exceed street grade at midblock [S5, R302.5.2.4]; accessible push buttons where signalized or PHB [S5, R307; S4, 4J.02]. MUTCD: an audible device **should** be used with RRFBs [S4, 4L.02].
- **D:** county guide asks for ladder markings, directional ramps, and a guide strip or audible beaconing for heading; warns that uncontrolled midblock crossings give no audible cue [S9, ch. 11].
- **E:** dropped kerbs at least 1.2 m (3.9 ft), 1:10, contrasting material; 2 m (6.6 ft) clear waiting space [S12, p. 5].
- Blind pedestrians' own experience at uncontrolled beacon crossings: GAP (no study found).

### 3.7 Cyclists, large vehicles, buses, emergency vehicles
- A crosswalk is not a bike crossing. Path and trail crossings use their own marking and W11-15 sign [S4, 3C.02 support, 4L.01].
- FHWA: raised crosswalks are generally avoided on truck routes, emergency routes and arterials; handle drainage [S1, p. 19].
- Washington DOT allows raised crosswalks to 35 mph and three continuous lanes [S10, 1510.10(7)], looser than FHWA's 30 mph.
- Unsignalized crossing at a transit stop: add enhancement or a signal; put the stop past the crossing [S11].

### 3.8 Delay, cost, maintenance
- Delay: a 2001 FHWA study of raised crosswalks, islands and bulbouts found they usually did not change average pedestrian waiting time significantly [S13].
- Cost: **GAP.** The guides read give no unit costs.
- Snow and marking life: **GAP** (see 9).

## 4. Drawing inputs

| Element | Value | Basis |
|---|---|---|
| Crosswalk width | 6 ft minimum, 8 ft at 40 mph+; draw 10 ft | SOURCED [S4]; 10 ft TYPICAL |
| Longitudinal bars | 12-24 in wide, gaps 12-60 in, no more than 2.5 x bar width | SOURCED [S4, 3C.06] |
| Yield line | 20-50 ft before crosswalk (multilane) | SOURCED [S4] |
| No parking before crosswalk | 20 ft / 30 ft by speed | SOURCED [S1] |
| Refuge island | 6 ft minimum, 8-10 ft preferred | SOURCED [S1][S11] |
| Cut-through clear width | 5 ft minimum | SOURCED [S5, R302.2.1] |
| Luminaire | at least 10 ft before the crosswalk, each approach | SOURCED [S6] |
| Raised table height | 4 in US (level with curb) | TYPICAL; Dutch passing-speed-30 plateau 0.12 m (4.7 in) SOURCED [S12] |

## 5. Evidence

- **Marked vs unmarked:** see summary 1. Older walkers were over-represented in crashes [S2]. A case-control study of 282 sites where someone 65+ was struck and 564 controls (six Washington and California cities, 1995-1999) found risk 2.1 times higher at marked crosswalks, nearly all of it (3.6 times) where no signal or stop sign stopped traffic [S14]. It covers intersections, older people only.
- **Speed and yielding (treatment against matched control sites, not before/after):** two Durham raised crosswalks had median speeds 4.0 to 12.4 mph lower; one with an overhead flasher had 79.2 percent of walkers given way against 31.4 percent. A Maryland raised crosswalk without a flasher showed no significant difference in speed or yielding (1.2 against 1.0 percent) [S13]. So raising alone does not guarantee yielding.
- **Night:** 20 lux (DERIVED 1.9 footcandles) vertical at 5 ft allowed adequate detection; measured under rural conditions, more may be needed where lit or with glare [S6].
- **Against the pattern:** every uncontrolled crossing relies on drivers yielding; a marked one can give false confidence on wide roads [S2]. Grade separation is only for places no street-level design can fix (locked).

## 6. Built examples

- Towerview Drive, Durham, NC: raised crosswalk with overhead flasher; result in 5 [S13, published 2001].
- Circle Boulevard, Corvallis, OR: midblock crosswalk with a cut-through refuge island on a five-lane arterial (before/after site; its island result was not extracted) [S13].
- Tucson, AZ: 21 PHB sites [S7].

## 7. Corrections to the current page

1. Reference 1 (Zegeer 2002) is about marked against unmarked crosswalks. It does not support "concentrate at higher density, where longer blocks...". Nothing on block length or density was found in the 2005 full report [S2]. Move it to a sentence on markings not being enough, and give spacing its own source.
2. The reference link is rosap, which refuses automated reads. An open FHWA copy of the fuller 2005 report (HRT-04-100) is at [S2].
3. "Typically signalized or raised" overstates.
4. "Pedestrian Hybrid Beacon... most often used to control this crossing type" has no source. Soften.

## 8. Sources

- [S1] L/E. FHWA, Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations, FHWA-SA-17-072 (July 2018). https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf . PRIMARY (its CMF list quotes others).
- [S2] E. Zegeer et al., Safety Effects of Marked Versus Unmarked Crosswalks at Uncontrolled Locations, Final Report, FHWA-HRT-04-100 (2005). https://www.fhwa.dot.gov/publications/research/safety/04100/04100.pdf . Abstract, p. 23. PRIMARY.
- [S3] E. FHWA CMF Clearinghouse, study 487 (NCHRP Report 841, 2017). https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=487 . SECONDARY.
- [S4] L. MUTCD 11th Edition, Revision 1 (Dec. 2025). https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf . PRIMARY.
- [S5] L. US Access Board, PROWAG. https://www.access-board.gov/prowag/complete.html . PRIMARY.
- [S6] E. FHWA, Informational Report on Lighting Design for Midblock Crosswalks, FHWA-HRT-08-053 (2008). https://www.fhwa.dot.gov/publications/research/safety/08053/08053.pdf . PRIMARY. A 2024 update (FHWA-SA-24-025) exists and was not read.
- [S7] E. Fitzpatrick and Park, Safety Effectiveness of the HAWK Pedestrian Crossing Treatment, FHWA-HRT-10-042 (2010). https://www.fhwa.dot.gov/publications/research/safety/10042/10042.pdf . PRIMARY.
- [S8] E. Oregon DOT, safety improvement before-and-after study (RRFB, rumble strips, stop conversion). https://www.oregon.gov/odot/Programs/ResearchDocuments/HighwaySafetyImprovementProgramBeforeAndAfter.pdf . pp. ii, 39-40. PRIMARY.
- [S9] P. Montgomery County DOT, Accessible Design Guide. https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf . Ch. 11, Table 13. PRIMARY.
- [S10] P. WSDOT Design Manual M 22-01, ch. 1510. https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf . PRIMARY.
- [S11] P. NACTO Urban Street Design Guide, Midblock Crosswalks. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/midblock-crosswalks/ . Read via project digest.
- [S12] L/P. Gemeente Leudal, Beleidskader zichtbare zebra's, Gemeenteblad 2026 nr. 156730. https://zoek.officielebekendmakingen.nl/gmb-2026-156730.pdf . PRIMARY for town policy; SECONDARY for the national rules and CROW figures it quotes.
- [S13] E. Huang and Cynecki, traffic calming measures and pedestrian and motorist behavior, FHWA-RD-00-104 (2001). https://www.fhwa.dot.gov/publications/research/safety/00104/00104.pdf . PRIMARY.
- [S14] E. Koepsell et al., JAMA 288:2136-43 (2002). https://pubmed.ncbi.nlm.nih.gov/12413373/ . ABSTRACT ONLY.

## 9. Gaps

- NCHRP 841 report itself (publisher page blocked): sample per treatment, confidence intervals.
- Unit costs; snow clearing of raised crosswalks and islands; marking service life (one search each; the pages found were blocked or not opened).
- Lighting update FHWA-SA-24-025 (blocked host).
- Dutch refuge width; Dutch crash evidence on zebras (SWOV blocked).
- Blind pedestrians at uncontrolled beacon crossings.

## 10. Decisions for Kevin

1. **Does the "signal is a last resort" rule cover the PHB at midblock?** Options: (a) no, it is a crossing device used by table 3.1; (b) yes, needs written justification. Evidence: PHB has the largest pedestrian crash reduction here [S3][S7]; MUTCD allows it below signal warrants [S4, 4J.01]; the locked rule speaks of intersection control. Recommend (a), saying so on the page.
2. **Commonway selection rule.** Options: (a) adopt table 3.1 as is; (b) 3.1 plus stricter lines: nothing across 4+ lanes without signal/PHB, refuge or road diet, and no paint-or-flasher-only at 40 mph+. Recommend (b).
3. **Raised crosswalk ceiling:** FHWA 30 mph, 2-3 lanes, under 9,000 [S1]; Washington 35 mph [S10]. Recommend FHWA's.
4. **Density chips:** keep Suburban as edge case, or make it typical at signal gaps? Recommend typical.
5. **Spacing targets** (3.3 A): state numbers, or "where the detour is real"? Recommend numbers, labeled as Commonway's.
