# ELM-STL-26 Street Light · research notes · 2026-12-29 · Medium · claude-sonnet-5-6

Lead file for the lighting family (with ELM-PSL-27).

## Summary

1. Lighting is associated with fewer night crashes, but the trials are weak. A Cochrane review (17 before-after studies, high-income countries) found total crash rate ratios of 0.45 against area controls and 0.68 against daytime controls, and judged study quality poor [S1].
2. Where the light lands on a crosswalk matters more than how much light there is overall. FHWA's midblock study: aim for 20 lux vertical at 5 ft, with the luminaire at least 10 ft before the crosswalk on each approach, not directly over it [S3].
3. Turning lights down or off is not shown to be harmful: 62 local authorities in England and Wales, 2000-2013, found no change in night collisions from switch-off, part-night or dimming [S2].
4. Crime falls modestly with better lighting (14% across 17 studies in the meta-analysis; property crime 12%, violent crime not significantly) [S6].
5. In 2022, 78% of US pedestrian deaths happened in the dark [S7]. "Dark" is not the same as "unlit", so this is context, not proof that a light would have helped.
6. The page's one reference (IES RP-8) is paywalled and nobody on this project has read it.

## Does the page hold up?

- Definition: fine.
- Status "recommended": reasonable at crossings and intersections. Weaker as a blanket statement for every street: county guidance makes segment lighting optional on rural and yield streets [S5].
- "Uniformity matters more than peak brightness" and the glare bullet: not contradicted, but the page cites nothing for them. State manuals give uniformity ratios alongside levels [S4][S5].
- Density tiers: the need varies with street type and activity, not only density [S5].
- Missing: crosswalk placement, dimming, color temperature, poles as roadside hazards and sidewalk obstacles.

## Findings

**Where to light and how much**
- Federal law-level guidance: MUTCD is not a lighting design standard. It does say street lighting never counts as sign illumination [S8, 2A.21] and names roadway lighting among the measures to try where a disproportionate number of crashes happen at night [S8, alternatives to stop and signal control]. IES and AASHTO books: GAP (paywalled).
- Oregon DOT intersection averages: collector 0.8 to 1.8 footcandles (uniformity 3.5:1), local 0.6 to 1.3 fc (6:1) [S4, Sec. 11.1 tables].
- Montgomery County DOT: lighting at intersections required on most street types; sidewalk lighting "recommended" on neighborhood and yield streets; the roadway between intersections is optional on neighborhood, yield, rural and alley streets. Sidewalk average 0.9 fc downtown and town center, 0.5 fc neighborhood, with higher security values (1.2 fc) [S5, Tables 20-21].
- NACTO: light all intersections [S9].
- Complete Streets coalition: SILENT on levels (no dimensions published, see docs/decisions.md).
- Dutch: Utrecht pole heights 33 to 39 ft (10 to 12 m) on main distributors, 26 ft (8 m) distributors, 13 to 20 ft (4 to 6 m) residential and stay areas [S10, p. 50]. The CROW GOW30 guide wants lit streets with low poles, expecting them to signal a place to stay and slow drivers (an expectation, not a measured result) [S11, sec. D]. Lux levels (NPR 13201): GAP.

**Crosswalks**
- FHWA 2008: 20 vertical lux at 5 ft gave adequate detection distance at midblock crosswalks; two luminaires, one on each side ahead of the crosswalk, on two-way streets without a median; 30 vertical lux suggested (not tested) at intersections [S3]. A newer FHWA update exists: GAP (host blocked).
- Oregon: poles 15 to 30 ft before an unsignalized marked crosswalk with 40 ft mounting; midblock minimum 1.5 fc vertical; at roundabouts 10 to 30 ft before [S4, 11.2, 11.5.2].
- Washington: at roundabouts put luminaires on the upstream side of each crosswalk and light from the outside in [S12, 1320.08].

**Source type, color and dimming**
- Oregon uses LED on all new installations it maintains [S4]. White light aided face recognition in FHWA's study discussion [S3].
- Color temperature and wildlife: see ELM-PSL-27.
- Dimming and part-night: no collision change (dimming rate ratio 1.00, 0.91 to 1.10; part-night 0.95, 0.84 to 1.07; switch-off 0.97, 0.82 to 1.15, only 5 authorities). White light showed no change nationally but 1.30 (1.03 to 1.65) in London [S2]. Only 62 of 174 authorities supplied data.

**Poles**
- Washington: 6 ft minimum lateral offset for street light poles (state highways) [S13]. Oregon: slip-base (breakaway) poles may sit in the clear zone, fixed-base poles only outside it or behind barrier; 30 ft from the travel lane on highways; mounting typically 40 ft [S4, 5.0].
- In town, poles must leave the accessible route clear and follow protrusion limits [S14, R402]. Utrecht sets poles 1.6 to 2.6 ft from the sidewalk edge, in line with trees [S10].

## Drawing inputs

| Item | Value | Status |
|---|---|---|
| Mounting height, main road | 30 to 40 ft | SOURCED [S4] |
| Mounting height, Dutch distributor | 26 ft | SOURCED [S10] |
| Pole ahead of crosswalk | 10 to 30 ft before, each approach | SOURCED [S3][S4] |
| Vertical light point | 5 ft above road | SOURCED [S3] |
| Pole spacing, local street | about 100 ft | TYPICAL |
| Arm length | 6 ft | TYPICAL |

## Evidence

- Crashes: CMF 0.881 for night crashes from adding intersection lighting where none existed (Minnesota, cross-sectional, 38,437 crashes) [S15]. CMF 0.62 for night crashes from "provide intersection illumination" (meta-analysis, no before condition stated on the record) [S16]. Two different comparisons; don't merge.
- Speed: SILENT/GAP. Lit roads could raise speeds (a mechanism Cochrane's summary raises but does not measure) [S1].
- Crime: above [S6]. UK switch-off and dimming study found no overall crime effect [S2].
- Cost and energy: GAP for a reliable per-pole or per-mile figure (searched; only project estimates and vendor pages). Snow: lighting cannot fix visibility in heavy snowfall, and standing snow reflects light [S17, secondary]. Service life: GAP. Solar: GAP.

## Built examples

- England and Wales: 62 local authorities' switch-off, part-night and dimming programs, studied 2000-2013 [S2].

## Corrections to the current page

- [1] ANSI/IES RP-8-25: a store listing; the text was not read, and whether "-25" is the current edition was not checked here. The sentence it supports (night crash reduction and mounting height, spacing and output) needs an open source: [S1] for crashes, [S3][S4] for placement and levels.
- Related patterns list has a placeholder line ("relevant Segment patterns").

## Sources

- [S1] Beyer and Ker, "Street lighting for preventing road traffic injuries", Cochrane CD004728, 2009. E. ABSTRACT ONLY (3-page abstract and summary). https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD004728.pub2/pdf/CDSR/CD004728/CD004728_abstract.pdf
- [S2] Steinbach et al., J Epidemiol Community Health 69(11), 2015. E. PRIMARY (read through a page summary). https://pmc.ncbi.nlm.nih.gov/articles/PMC4680141
- [S3] FHWA-HRT-08-053, Informational Report on Lighting Design for Midblock Crosswalks, 2008. E. PRIMARY. https://www.fhwa.dot.gov/publications/research/safety/08053/08053.pdf
- [S4] Oregon DOT, Traffic Lighting Design Manual (pages dated November 2026), ch. 4, 5, 11. L. PRIMARY. https://www.oregon.gov/odot/Engineering/Documents_TrafficStandards/Lighting-Design-Manual.pdf
- [S5] Montgomery County DOT, Accessible Design Guide, ch. 16. P. PRIMARY. https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf
- [S6] Swedish National Council for Crime Prevention (Brå), review by Welsh, Farrington and Douglas, summary page. E. PRIMARY summary only. https://bra.se/english/publications/archive/2021-12-21-effectiveness-of-street-lighting-in-preventing-crime-in-public-places
- [S7] NHTSA DOT HS 813 590, Pedestrians: 2022 Data. E. PRIMARY. https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813590
- [S8] MUTCD 11th Ed. Rev. 1. L. PRIMARY. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf
- [S9] NACTO, Conventional Crosswalks (digest). P. PRIMARY via digest. https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/conventional-crosswalks/
- [S10] City of Utrecht, Handboek Openbare Ruimte, p. 50 (digest). P. PRIMARY via digest. https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf
- [S11] CROW, GOW30 guide, 2023, hosted by the city of Amersfoort. P. PRIMARY. https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf
- [S12] WSDOT Design Manual 1320. L. PRIMARY. https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1320.pdf
- [S13] WSDOT Design Manual 1600. L. PRIMARY. https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1600.pdf
- [S14] US Access Board, PROWAG. L. PRIMARY. https://www.access-board.gov/prowag/complete.html
- [S15] CMF Clearinghouse ID 4462 (Donnell, Porter, Shankar 2010). E. SECONDARY (database record). https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=4462
- [S16] CMF Clearinghouse ID 433 (Elvik and Vaa 2004). E. SECONDARY. https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=433
- [S17] City of Alexandria, Pedestrian Lighting Improvements Study, 2024, literature review. P. SECONDARY. https://alexandriava.gov/sites/default/files/2024-09/Task%204%20-%20City%20of%20Alexandria%20Pedestrian%20Lighting%20Improvements%20Study%20%28Final%20Report%29%20%281%29.pdf

## Gaps

IES RP-8 and AASHTO lighting guide (paywalled); FHWA lighting handbook and updated crosswalk report (highways.dot.gov blocked); Dutch NPR 13201 lux levels; cost, service life, solar; speed effect of lighting; rural segment lighting evidence.

## Decisions for Kevin

1. **Crosswalk lighting rule.** Options: (a) state "light the face of the person crossing: pole before the crosswalk on each approach, about 20 lux vertical" as the Commonway position; (b) leave it to standards. Recommend (a) [S3][S4].
2. **Dimming.** Options: (a) say late-night dimming is acceptable and keep crossings at full level; (b) say nothing. Recommend (a); the collision evidence shows no change [S2], and the crossing exception is a judgment, not tested.
