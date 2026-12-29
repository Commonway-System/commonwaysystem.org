# FAC-THS-03: Transit Hub / Station. Researched 2026-12-29. Depth: medium. Model: Sonnet 5.6

Current page: `src/routes/patterns/facilities/transit-hub-station/+page.md`. Shelters: FAC-TSH-01. Platforms: FAC-TPL-02.

## 1. Summary

1. Transfers carry a measured cost: walking time, waiting, level changes and station condition all shape it (Boston, London) [S1, S2].
2. WMATA caps walking at 500 ft from the farthest bus bay to the rail entrance, 600 ft for drop-off, 1,500 ft for park and ride [S3].
3. WMATA ranks station access: people walking first, then bikes, then buses, drop-off, park and ride last [S3]. This fits Commonway's order.
4. Sawtooth bays are the usual design where many routes meet; WMATA uses 70 ft bays for standard buses [S3, S4].
5. Zuid-Holland grades hubs as small (several lines of one mode, many transfers) and large (rail plus another mode) with a facility list for each [S5].
6. The one cited report (TCRP 153) covers **rail** station access, and was not read.

## 2. Does the page hold up?

- **Definition:** fair but broad: it mixes a bus transfer center with a rail station. The two have different owners and rules.
- **Status Recommended:** a facility "where patterns converge" is descriptive; docs/decisions.md says descriptive patterns show no badge. Check whether this one should.
- **Overlaps:** FAC-PNR-06 is auto access; FAC-SBP-10 and FAC-BSS-09 are elements within a hub. No merge.
- "Restrooms, retail, bike parking that a simple stop never requires": Zuid-Holland lists bike parking as a minimum at ordinary stops too [S5]. Soften "never".

## 3. Findings

**Siting and catchment.** Zuid-Holland classes hubs by rail plus another mode, transfer volume and longer walking distances [S5]. Catchment for buses is about a quarter mile: 75 to 80% of riders walked that far or less in older North American studies [S6, carried]. WMATA's chart marks quarter and half mile as 5 and 10 minute walks at 4.5 ft per second [S3].

**Size and capacity.** Bays: about one berth per six buses an hour, no more than two to three routes per berth; travel aisle at least 15 ft so a bus can pass one in a bay [S3]. Sawtooth bays take less curb than straight ones [S3] and let buses arrive and leave in any order; a straight platform needs more length or width to pass [S4]. Angled bays needing back-outs are banned by WMATA [S3]. Platform walkway at least 6 ft for one or two bays, 8 for three or four, 10 for five, 12 for six [S3].

**Layout.** Consolidating bays in a compact group reduces transfer walking; lining them along one side suits few buses [S4]. VTA: off-street centers usually give shorter transfers and a better setting; keep buses from going out of their way; use signal priority [S7].

**Access by mode.**
- **Walking:** direct, connected paths, no dead ends, no crossing parking lots; WMATA targets a directness coefficient of 1.2 and allows midblock crossings where intersections are over 400 ft apart [S3].
- **Bikes:** parking well lit and in sight of staff, covered where possible [S3]; NACTO wants short-term racks within 50 ft of the entrance [S8]. Dutch stations have over 325,000 unguarded spaces [S9, via digest]. WSDOT: bike parking near the boarding area, separated from cars, direct from the street [S4].
- **Buses:** see bays above. **Drop-off** nearer the entrance than short-stay parking [S3].
- **Park and ride:** last priority; accessible spaces close to the boarding area [S3, S4]. Evidence on park and ride is in FAC-PNR-06 (digest: the Dutch meta-analysis finds mixed effects) [S9].

**Accessibility.** ADA 810 covers rail platforms and signs, including tactile station identification and matching visual to audible announcements [S10]. PROWAG R309 covers stops in the right-of-way [S11]. Accessibility is WMATA's first priority in every mode [S3].

**Security and lighting.** Good sight lines, lighting, cameras and call points at major stops (WSDOT quoting AASHTO 2014) [S4, SECONDARY]. Women who feel unsafe perceive waits as much longer (FAC-TSH-01 has the figures) [S12].

**Comfort and waiting.** Shelter and benches at minimum; toilets and food at large hubs [S5].

**Wayfinding.** Where several routes meet, label each bay clearly [S4]; ADA requires visual and tactile station names on each platform [S10]. A source on coordinated multi-agency signage was not read: GAP.

**Operations and cost.** Transit agencies usually lead design [S4]. Hub cost: GAP.

**Effect on streets around it.** WMATA: connect the hub paths to surrounding sidewalks without passing through parking [S3]. VTA notes on-street centers use public right-of-way [S7].

## 4. Drawing inputs

| Item | Value | Mark |
|---|---|---|
| Sawtooth bay, 40 ft bus | 70 ft long, 6 ft indent | SOURCED [S3]; articulated: 96 ft (value printed as '96, read as 96) |
| Travel aisle past bays | 15 ft minimum | SOURCED [S3] |
| Platform walk, 3 to 4 bays | 8 ft | SOURCED [S3] |
| Farthest bay to entrance | 500 ft maximum | SOURCED [S3] |
| Bike parking | covered, within 50 ft of entrance | SOURCED [S8] |
| Crosswalks on site | raised, between platforms and entrance | TYPICAL |
| Shelter, seating | per FAC-TSH-01 | SOURCED |

## 5. Evidence

- **Transfers:** Boston subway (MIT thesis, 2003): walking and waiting time, level change and concessions explain most of the penalty; station condition and the streets outside (sidewalks, land use, open space) matter too [S1]. London Underground, 17 major stations and 303 transfer movements: transfer cost is large and very uneven between stations and platforms [S2].
- **Waiting:** see FAC-TSH-01.
- **Ridership from building a hub:** no before/after study of a transit center found (one search). GAP.
- **Safety:** crash evidence for hubs: GAP.

## 6. Built examples

None with a documented evaluation was found. Zuid-Holland names Heinenoord bus station (small hub) and Rotterdam Centraal (large hub) as category examples only [S5].

## 7. Corrections to the current page

1. Reference 1 (TCRP 153, "Circulation, multimodal transfer, and amenity mix planning for higher-order stations"): the NAP page refused a script (403) and the report was **not read**. A search listing says it covers access to commuter, heavy and light rail stations, not bus transit centers, and nothing read shows it sets a threshold between stop and hub. Keep, but confirm in a browser and narrow the claim to rail station access.
2. The sentence it supports ("this pattern exists to mark that threshold") is editorial; a report cannot support it.
3. Add access priority, walking distance and bay layout.

## 8. Sources

- [S1] E. Zhan Guo, MIT master's thesis on transfer penalty (2003), abstract. https://dspace.mit.edu/entities/publication/ad561cce-aa56-4951-89a0-ed5c2b342cca. ABSTRACT ONLY.
- [S2] E. Guo and Wilson, *Transportation Research Part A* 45 (2011), 91-104. https://econpapers.repec.org/RePEc:eee:transa:v:45:y:2011:i:2:p:91-104. ABSTRACT ONLY.
- [S3] L (agency). WMATA, *Station Site and Access Planning Manual*, chapters 1-2 (date not read; references run to 2003), copy hosted by BART. https://analytics.bart.gov/sites/default/files/docs/WMATA%20Station%20Site%20and%20Access%20Planning%20Manual.pdf. PRIMARY. Walking distances read from Figure 2-2.
- [S4] L (state). WSDOT Design Manual 1730 (November 2026), 1730.04 and 1730.05. https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1730.pdf. PRIMARY.
- [S5] P. Province of Zuid-Holland, *Haltevisie* (August 2022), pp. 5, 10-11. https://www.zuid-holland.nl/publish/library/55/haltevisie_zuid-holland_publicatie.pdf. PRIMARY, in Dutch.
- [S6] P. TCRP Report 165 (2013), p. 4-18. https://nap.nationalacademies.org/catalog/24766. PRIMARY, carried from Collector Transit notes.
- [S7] P (agency). Santa Clara VTA, bus stop and passenger facility standards, "Transit Center". https://www.vta.org/media/13331. PRIMARY.
- [S8] P. NACTO, *Transit Street Design Guide*, "Bike Parking". https://nacto.org/publication/transit-street-design-guide/station-stop-elements/bike-parking/ (address from digest). PRIMARY, via digest.
- [S9] E. NS annual report 2025, "Stations in Nederland", via shared Dutch digest (which also holds the park and ride studies). https://nsjaarverslag.nl/jaarverslag-2025/prestaties-wat-we-hebben-gedaan/stations-in-nederland. PRIMARY (operator's figures).
- [S10] L. 2010 ADA Standards, 810. https://www.ada.gov/assets/pdfs/2010-design-standards.pdf. PRIMARY.
- [S11] L. US Access Board, PROWAG, R309. https://www.access-board.gov/prowag/complete.html. PRIMARY.
- [S12] E. Fan, Guthrie and Levinson, CTS 16-01 (2016). https://cts-d10resmod-prd.oit.umn.edu/pdf/cts-16-01.pdf. PRIMARY.

## 9. Gaps

- TCRP 153 (NAP refused; the TRB copy was not retried after onlinepubs timed out; a BART link returned a web page, not the report).
- Before/after evidence for any transit center; hub cost; crash evidence; multi-agency wayfinding standards.
- Dutch national guidance on transfer walking distance (one search; regional documents only).

## 10. Decisions for Kevin

1. **Scope:** (a) one pattern for bus transfer centers and rail stations; (b) bus centers only, rail stations left to the transit corridor patterns. **Recommend (a)**, noting the rules differ.
2. **State a walking cap from bay to entrance?** WMATA's 500 ft is one agency's rule. **Recommend** "as short as possible, 500 ft at most" (PROPOSED).
3. **Access order** walk, bike, bus, drop-off, park and ride. **Recommend adopting it** (matches the system's priorities).

## Added 2026-12-29: second source for the 500 ft walk (D93)

Not found. Text searches of LA Metro's *Transfers Design Guide* (2018, https://libraryarchives.metro.net/DB_Attachments/Transfer%20Design%20Guide.pdf) and BART's *Multimodal Access Design Guidelines* (2017, https://www.bart.gov/sites/default/files/docs/BART%20MADG%20042117.pdf) show both say to minimize the walk, with no limit found. LA Metro draws a transfer zone of "500 feet +", which is a description, not a limit. Auckland Transport refused a script (403); New Zealand's NZTA link returned a web page, not the guide.
