# NET-GRD-01 Grid

Research notes, 2026-12-29. Depth: Medium. Model: Sonnet 5.6.

## Summary

1. **Small blocks and more connections are not the same thing for safety.** In 24 California cities (over 230,000 crashes, 11 years), more intersections per area went with fewer crashes at every severity, but higher street connectivity (and more lanes on major streets) went with **more** crashes [S1, SECONDARY summary of the abstract]. The page treats connectivity as a plain strength.
2. **Unfiltered grids have weak or contrary crash evidence for cars.** In San Antonio each extra intersection went with slightly more older-driver crashes (+0.4% total, +0.2% killed or seriously injured), while each mile of arterial went with about +9% [S2]. Calgary pedestrian crashes were **more severe** on loops and lollipops than on the grid (2003-2005) [S3].
3. **Grids shorten trips and support walking.** Pooled elasticities: intersection density 0.39 for walking, 0.23 for transit, -0.12 for driving distance [S4]. Small effects each, and correlational.
4. **Filtered grid (superblock, low traffic neighborhood) has the best recent evidence.** London: injuries inside down 35%, killed or seriously injured down 37%, no overall change on boundary roads (2012-2024) [S5]; no change in fire response times [S6].
5. **Cities set block and spacing limits, not a single standard.** Portland: 530 ft streets, 330 ft walk and bike links [S10]. Dublin, Ohio: 500 ft blocks, 1,750 ft perimeter [S12].
6. **A grid builds more street.** One Ottawa study: 16% more road length, about 15% more asphalt; cheaper per home only because the plan held 71% more homes [S14].

## Does the page hold up?

- **Definition:** sound. "Perpendicular" and "rectangular" describe the textbook form; neighboring NET-ORG-04 covers irregular connected networks.
- **Status (Recommended):** supportable for walking, cycling, transit access, travel and emergency coverage; **not** supportable as "safer for everyone" on an unfiltered grid. See decision 1.
- **Density tiers:** none on the page; block size targets could vary by context as city codes do [S11].
- **Overlaps:** NET-DEN-02 (contrast), ELM modal filter (Point Closure), Living Street, Pedestrian Plaza. Superblock/Cellular is named as a modifier but has no page. See decision 3.

## Findings

### Connectivity measures and adopted thresholds

| Who | Rule | Source |
|---|---|---|
| Portland, OR (city, citing City Code 17.88) | Max 530 ft between streets, 330 ft between walk/bike accessways | [S10] |
| Clackamas County, OR | Spacing tied to Metro Code 3.08.110(E) | [S13] |
| Raleigh, NC | Max block **perimeter** by zone: downtown 2,000 ft; mixed use 2,500 to 3,000 ft; R-10 2,500 ft; low-density residential 3,000 to 8,000 ft by lot size; also max dead-end length (300 to 1,000 ft in those rows) | [S11] |
| Dublin, OH (Bridge Street districts) | Length/perimeter: 500/1,750 ft typical; 300/1,000 transition; 200/800 historic | [S12] |
| Virginia (state roads acceptance, amended 2024) | At least two external connections; one more for each further 200 homes or 2,000 vehicles/day; connect to neighbors' stub streets; waivers for rivers, rail, freeways, steep slopes | [S9] |
| LEED ND 2009 (rating system) | Infill test: 140 intersections per sq mi within 1/2 mile | [S15] |

- **Connectivity ratio** (Charlotte usage): street segments divided by intersections plus cul-de-sacs and dead ends; 1.00 (one cul-de-sac) to 2.00 (perfect grid) [S8]. Definitions differ between places (link-to-node counts in [S16]), so a page that quotes a number must say how it is counted.
- Virginia dropped its numeric connectivity index after 2009 in favor of the connection rules above (history seen only in search results: **GAP**, don't cite).
- Current Oregon Metro 3.08.110 text: **GAP** (address returned 404); [S10] and [S13] stand in.
- **NACTO** (digest): **GAP** on grid and block size.
- **Dutch:** no grid spacing, block size or intersection density standard read (**SILENT** in what was read). The model is hierarchy: through traffic on distributors, access areas calmed [S17].

### Crash evidence

- **For:** [S1] intersection density. A companion paper by the same authors compared safer and less safe California cities: 101 to 114 intersections per sq mi in the safer groups against 63 in the less safe; link-to-node 1.25 to 1.39 against 1.29 [S16]. Descriptive, not controlled, and the connectivity gap is small.
- **Against:** [S1] connectivity; [S2] intersections; [S2] also reports earlier work (Marks 1957; Ben-Joseph 1995) finding fewer crashes in cul-de-sac areas than in grids, and warns those counted only local streets, so crashes may have moved to arterials.
- [S2] also: more local and collector street per 100 acres went with 11.7% fewer older-driver crashes (13.7% fewer killed or serious). Arterials and strip and big-box uses dwarf intersections.
- [S3] pedestrian severity favors the grid (abstract only). A companion Calgary study reported to find loops safer for all crashes was not opened: **GAP**. It matters, because it cuts against the grid.
- **Unbundling (Dutch):** cities that separate car routes from bike routes had lower cyclist death and injury odds, and car trips averaged 20% longer than bike trips; municipality level, correlational [S17].
- Dumbaugh and Rae's 2009 journal article (JAPA 75(3)) not opened; [S2] is the authors' institute report on older road users.

### Travel and health

- Elasticities [S4]: intersection density: driving distance -0.12, walking 0.39, transit 0.23. Share of four-way intersections: driving -0.12, walking -0.06, transit 0.29. The text of that file says doubling intersection density goes with 44% more walking while its table shows 0.39: use the table only after checking the published article (**GAP**).
- Health, 24 California cities: intersection density went with less obesity (block group) and less obesity, diabetes, high blood pressure and heart disease (city level) [S18, abstract summary]. The same work is reported to link wide major streets to worse outcomes (search only, **GAP**). Correlation, not cause.

### Emergency response

- Charlotte DOT study of fire stations: connectivity ratio explained much of the variation in area reachable within 2.5 road miles (R² 0.69); station areas ran from 8.0 to 14.1 sq mi; better connectivity means fewer stations per household [S8]. City staff slides, not peer reviewed.
- London filtered areas (72 schemes, 2020): no evidence fire response times changed, inside or on boundary roads (first engine -14 s inside against -11 s elsewhere, p=0.4). Delays from calming measures rose but were offset by less traffic delay [S6]. Ambulance times: **GAP**.

### Through traffic: superblocks and filters

- **Barcelona:** Poblenou superblock is 3 x 3 blocks, interior traffic calmed; Sant Antoni uses 6 mph (10 km/h) streets [S7]. Sant Antoni NO2 down 25%, PM10 down 17%, noise down; Horta showed no significant pollutant change; some Poblenou residents thought pollution rose on surrounding streets [S7].
- Poblenou was first met with widespread protest [S19]. One air model found about 17% lower pollution inside offset by increases around, assuming all traffic reroutes rather than disappears [S19, secondary].
- **London low traffic neighborhoods:** injuries [S5]. Boundary traffic: a review of 46 schemes found no systematic change, with large variation, about half up and half down [S20, secondary for Thomas and Aldred 2024, which returned 403]. Waltham Forest car and van registrations down 6% after two years [S21].
- **Amsterdam Weesperstraat** six-week closure (2023): 9,500 fewer cars a day in the pilot area, traffic shifted elsewhere by an unconfirmed amount, not made permanent [S17].

### Pavement and land cost

- Ottawa test site, conventional curvilinear against a modified grid New Urbanist plan [S14]: 16% more road length and about 15% more road surface; local road cost per meter C$505 against C$518 (narrower by 1.6 ft / 0.5 m); total first cost per home C$29,263 against C$34,564 (-16%). The saving comes from 71% more homes and more non-residential land; the grid itself added road. One theoretical study, mid-1990s.
- Land share in right-of-way, grid against alternatives: **GAP**.

### Retrofit

- Connect stubs when neighbors develop (Virginia requires it for new additions [S9]); add walk and bike accessways where streets can't go through [S10]; filter an existing grid with point closures, diagonal diverters and planters, keeping emergency and walk and bike passage [S5][S6][S7].

## Drawing inputs

| Item | Value | Mark |
|---|---|---|
| Block, walkable example | about 300 x 300 ft (perimeter 1,200 ft) | TYPICAL |
| Very fine grid (Portland downtown) | 200 ft block spacing | SOURCED, secondary mention [S2] |
| Max street spacing / walk-bike link | 530 ft / 330 ft | SOURCED [S10] |
| Superblock | 3 x 3 blocks | SOURCED [S7] |
| Superblock side length | about 1,300 ft (400 m) | TYPICAL (no primary read) |
| Filtered interior speed | 6 mph (10 km/h) in Barcelona; 20 mph or lower elsewhere | SOURCED [S7] / TYPICAL |

Show filtered and unfiltered states, with walk, bike and emergency passage through the filters.

## Evidence

See Findings: safety is mixed for the plain grid and positive for filtered areas; access and fire coverage favor connection; the grid costs more street; health associations are favorable only.

## Built examples

1. Barcelona, Poblenou (2016) and Sant Antoni superblocks [S7].
2. London, 72 low traffic neighborhoods, March to September 2020 [S6].
3. Portland, OR: standing 530/330 ft spacing rule [S10].

## Corrections to the current page

- **Ref 1** (Southworth and Ben-Joseph, pp. 105-107) and **Ref 2** (Marshall, pp. 83-96): books not opened here: **GAP**, unverified. "Bilateral" B-type and the chapter title need a check against the book. No page reference was disproven.
- "One of the most common and longest-documented": not checked.
- "Route choice... not forced onto a small number of bottleneck routes": reasonable, but the page cites no study.
- "More total pavement" than hierarchical layouts: supported by [S14] (one case); add the citation. "More blocks and intersections" follows from geometry.
- "Preserving... emergency access" with superblocks: true only if filters are passable; cite [S6].
- Add the safety trade-off: [S1][S2].
- Superblock bullet says it preserves the grid's connectivity for walking and cycling: consistent with [S7].

## Sources

- [S1] SECONDARY, E. Notre Dame summary of Marshall and Garrick, "Does street network design affect traffic safety?", AAP 43(3), 2011, 769-781. https://housingandcommunityregeneration.nd.edu/research/does-street-network-design-affect-traffic-safety/ (Key findings).
- [S2] PRIMARY, E. Dumbaugh et al., Texas Transportation Institute UTCM report (project 11-03-67). https://utcm.tti.tamu.edu/publications/final_reports/Dumbaugh_11-03-67.pdf (pp. 1-2, 16, 27-28; PDF pp. 13, 18, 29-30).
- [S3] ABSTRACT ONLY, E. Rifaat, Tay, de Barros, "Urban Street Pattern and Pedestrian Traffic Safety", J. of Urban Design 17(3), 2012. https://ideas.repec.org/a/taf/cjudxx/v17y2012i3p337-352.html
- [S4] PRIMARY (appendix or draft file of the article), E. Ewing and Cervero, "Travel and the Built Environment", 2010. https://ptod.lib.utah.edu/docs/A.pdf (summary tables; PDF p. 21 for text).
- [S5] ABSTRACT ONLY, E. Furlong et al., LTN injuries 2012-2024, Injury Prevention, 2025. https://researchonline.lshtm.ac.uk/id/eprint/4676732
- [S6] ABSTRACT ONLY, E. Goodman et al., LTNs and fire response times, Findings, 2021. https://researchonline.lshtm.ac.uk/id/eprint/4674971/
- [S7] PRIMARY, E. Agencia de Salut Publica de Barcelona, Superblocks results report, 2021. https://www.aspb.cat/wp-content/uploads/2021/10/English-ASPB_salut-carrers-resultsreport-Superblocks.pdf (PDF pp. 5-6, 12, 37, 47).
- [S8] PRIMARY, P. D. Pleasant, Charlotte DOT, emergency responder perspective, slides. https://www.cnu.org/sites/default/files/Emergency_Responder_Perspective_Pleasant.pdf (slides 10-16).
- [S9] PRIMARY, L. 24VAC30-92-60, Virginia. https://law.lis.virginia.gov/admincode/title24/agency30/chapter92/section60/ (subsection C).
- [S10] PRIMARY, L. Portland TRN 1.09, Design Standards for Public Streets, III Connectivity. https://www.portland.gov/policies/transportation/streets-sidewalks/trn-109-design-standards-public-streets
- [S11] PRIMARY, L. Raleigh UDO Sec. 8.3.2, Blocks. https://udo.raleighnc.gov/sec-832-blocks
- [S12] PRIMARY, L. Dublin, OH, Code 153.060 Table A. https://dublinohiousa.gov/dev/dev/wp-content/uploads/2017/08/153.060-Lots-and-Blocks.pdf
- [S13] PRIMARY, L. Clackamas County ZDO 1007. https://www.clackamas.us/planning/zdo1007
- [S14] PRIMARY, E. CMHC, Socio-Economic Series 26, Infrastructure Costs (Ottawa-Carleton), pp. 1-3. https://bac-lac.wayback.archive-it.org/web/20061211031559/http://dsp-psd.pwgsc.gc.ca/Collection/NH18-23-26E.pdf
- [S15] SECONDARY (government-hosted copy), P. LEED 2009 ND excerpt. https://luc.hawaii.gov/wp-content/uploads/2015/10/Appendix-A2.-LEED-2009-for-Neighborhood-Development_Part4.pdf
- [S16] PRIMARY, E. Marshall and Garrick, "Why bike-friendly cities are safer for all road users", paper posted by CNU. https://www.cnu.org/sites/default/files/marshallw_cnu18.pdf (network table).
- [S17] Via shared digest `sources/dutch.md`, topics 1, 9, 10 (its NL1 and NL12: Schepers et al. 2013, EJTIR 13(3), https://journals.open.tudelft.nl/ejtir/article/download/3000/3187/8330 ; NOS 2024, https://nos.nl/artikel/2508610-amsterdamse-weesperstraat-blijft-open-voor-auto-s). Not reopened by this researcher.
- [S18] ABSTRACT ONLY, E. Marshall, Piatkowski, Garrick 2014, J. Transport and Health 1(4), Notre Dame summary. https://housingandcommunityregeneration.nd.edu/research/community-design-street-networks-and-public-health/
- [S19] PRIMARY review, E. Barcelona superblock review, 2024, UAB repository (sections 3.2-3.5). https://ddd.uab.cat/pub/artpub/2024/307639/307639.pdf
- [S20] PRIMARY for its own study, SECONDARY for Thomas and Aldred, E. Verlinghieri et al. 2025. https://researchonline.lshtm.ac.uk/id/eprint/4676915/1/Verlinghieri-etal-2025-Can-mixed-methods-help.pdf
- [S21] SECONDARY, E. Aldred, LTN impacts slides, April 2024. https://think.aber.ac.uk/wp-content/uploads/sites/27/2024/04/Aldred_LTN_impacts_April_2024.pdf (slide 10).

## Gaps

- Full text: Marshall and Garrick 2011 (SWOV record showed a bot check, left alone), Thomas and Aldred 2024, Dumbaugh and Rae JAPA, Calgary all-crash study, published Ewing and Cervero tables.
- Official Barcelona dimensions and traffic counts; ambulance response; land in right-of-way; maintenance by network type; other state DOT rules; current Metro code; both page books.

## Decisions for Kevin

1. **What should "Recommended" recommend?**
   - A. Keep the plain grid as Recommended, add the trade-off note.
   - B. Recommend a **fine-grained grid, fully connected for walking and biking, with through car traffic filtered inside cells** (superblock logic). Plain grid stays described as the base.
   - C. Drop to Situational.
   - Evidence: [S1][S2] against unfiltered connectivity; [S3][S4][S8] for the grid; [S5][S6][S7] for filtering (London and Barcelona, not grids in every case). **Recommend B.**
2. **Publish a number?**
   - A. Spacing limits as a range from codes: streets about 500 to 600 ft, walk and bike links about 330 ft.
   - B. Intersection density (about 100 or more per sq mi; LEED uses 140 for infill).
   - C. No numbers.
   - Evidence: [S10][S12] agree near 500 to 530 ft. Density figures come from unlike methods. **Recommend A with 530 ft and 330 ft, naming Portland.**
3. **Superblock/Cellular: own page or section here?** A section here (with links to Point Closure) or a new NET modifier page. Permanent IDs make a new page harder to undo. **Recommend a section here.**
