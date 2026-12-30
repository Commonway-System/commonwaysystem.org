---
title: "Parkway"
description: "A scenic Arterial through or beside parkland, with a wide planted median, few intersections and no driveways, at 45 mph or less."
patternId: ART-PKY-07
status: situational
date: 2026-08-31
image: /patterns/art-pky-07-parkway.png
llms: "A scenic Arterial through or beside parkland, with a wide planted median, few intersections and no driveways, at 45 mph or less. Old city parkways with side lanes are Boulevards, and freeway-style ones are Freeways."
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'

  import viewerData from '$lib/data/street-configs/art-pky-07'

  const guidanceRows = [
    {
      label: 'Speed',
      cells: [
        { summary: '45 mph at most. Lower in towns and at busy stops.', content: ['45 mph at most in Rural and Suburban places, 40 in Compact and 35 in Urban. Below 45 through villages and at busy stops.'] },
        { summary: 'Federal example: 45 mph.', content: ['On the Blue Ridge Parkway, the design speed and the limit are both 45 mph, except where a lower limit is set for safety.', { cite: 1 }] },
        { summary: '35 mph at most in cities.', content: ['35 mph at most for an urban arterial, with higher speeds possible outside built-up areas. It has no page on parkways.', { cite: 2 }] },
        { summary: 'City guide: 20 or 25 mph.', content: ['City guide, Minneapolis: 20 or 25 mph. Its parkways are slow roads on park land.', { cite: 3 }] },
        { summary: 'Closest road: 50 mph.', content: ['No Dutch parkway was found. The closest road, the N280 at Leudal, is designed for 50 mph (80 km/h).', { cite: 23 }] },
      ],
    },
    {
      label: 'Lanes and median',
      cells: [
        { summary: 'One lane each way, two at most, with a planted median.', content: ['As ', { href: '/patterns/arterials/default/', label: 'Default Arterial' }, ': one lane each way, two at most. The median is raised, or wide and planted.'] },
        { summary: 'Florida: 22 to 40 ft medians at 40 mph and up.', content: ['Florida: 22 ft medians at 40 to 45 mph. At 50 mph or more, 30 ft with curbs and 40 ft without.', { cite: 4 }] },
        { summary: 'No lane count. Refuge islands 6 ft or wider.', content: ['No lane count for this kind of road. Refuge islands are at least 6 ft wide, 8 to 10 ft preferred.', { cite: 5 }] },
        { summary: 'City guide: one 10 ft lane each way, 6 ft median.', content: ['City guide, Minneapolis: at most one 10 ft lane each way, often with a planted median 6 ft or wider.', { cite: 3 }] },
        { summary: 'One each way; more is possible.', content: ['The N280 at Leudal has one lane each way, a 9.8 ft (3.00 m) grass median and a tree row on each side.', { cite: 22 }, ' The closest road type is a 50 km/h (31 mph) distributor: one lane each way in the ideal layout, with a strip that can\'t be driven over between them.', { cite: 6 }] },
      ],
    },
    {
      label: 'Trucks and buses',
      cells: [
        { summary: 'Buses always. Truck limits only with another route.', content: ['Buses are always allowed. Heavy trucks are limited only where a parallel truck route exists, and local service trucks may always use the road.'] },
        { summary: 'New York bans both. A federal parkway asks for permits.', content: ['New York State bans trucks and buses from its parkways, where some bridges are as low as 6 ft 11 in.', { cite: 7 }, ' The George Washington Memorial Parkway requires a permit for commercial vehicles, and refuses it when another route reaches the destination.', { cite: 8 }] },
        { summary: 'Not specified.', content: ['No rule on trucks or buses on parkways in the pages read.'] },
        { summary: 'City guide: both mostly banned.', content: ['City guide, Minneapolis: public transit is prohibited with a few exceptions, and trucks are prohibited on most parkways.', { cite: 3 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch rule for trucks or buses on such a road was looked up.' }] },
      ],
    },
    {
      label: 'Walking and biking',
      cells: [
        { summary: 'A path on the park side, set back from the road.', content: ['A path through the park side, which may be two-way because it has its own right of way or runs where there are no driveways. On a side with buildings, a sidewalk and a one-way protected bike lane.'] },
        { summary: 'Federal example: a separate 18-mile trail.', content: ['The George Washington Memorial Parkway has no sidewalks and bans bikes from the roadway. The 18-mile Mount Vernon Trail runs beside it.', { cite: 9 }] },
        { summary: 'Protected above 25 mph or 6,000 vehicles a day.', content: ['A protected lane is the only all-ages choice above 25 mph or 6,000 vehicles a day.', { cite: 10 }] },
        { summary: 'City guide: a walking path and a separate bikeway.', content: ['City guide, Minneapolis: a 6 to 8 ft walking path, separate from the bikeway where possible, and a two-way bikeway.', { cite: 3 }] },
        { summary: 'Separate path or parallel road.', content: ['On a 50 km/h (31 mph) distributor: a separate bike path, a parallel road, or another route.', { cite: 6 }] },
      ],
    },
    {
      label: 'Driveways and entrances',
      cells: [
        { summary: 'No driveways, few intersections.', content: ['No private driveways, as on every Arterial, and few intersections. Scenic easements can protect the land alongside.'] },
        { summary: 'Early example: a few entrances only.', content: ['The Bronx River Parkway, finished in 1925, allowed entry at a few points, bridged its major intersections, and banned commercial signs and development along it.', { cite: 11 }] },
        { summary: 'Three or more crossing points a quarter mile is high conflict.', content: ['No spacing rule. Three or more crossing points in a quarter mile counts as high conflict.', { cite: 12 }] },
        { summary: 'City guide: limited access.', content: ['City guide, Minneapolis: few access points, and new driveways only where there is no alley or cross street.', { cite: 3 }] },
        { summary: 'Ideally none.', content: ['Ideally no property access on a 50 km/h (31 mph) distributor.', { cite: 6 }] },
      ],
    },
    {
      label: 'Trees',
      cells: [
        { summary: 'Existing trees stay unless crashes show a problem.', content: ['Existing trees stay unless crash records show a problem. Markings, shoulders or a barrier come before cutting. New trees at 40 mph or more are planted farther back, after a study of the roadside.'] },
        { summary: 'Washington: a clear zone at 40 mph and on rural roads.', content: ['Washington State keeps a clear zone at 40 mph or more and on rural roads at any speed. It also says removing trees may not be desirable on scenic highways, in parks and forests, or in built-up places, and asks for a look at crash reports first.', { cite: 13 }] },
        { summary: 'Clear zones don\'t apply in cities.', content: ['Clear zones don\'t apply in urban settings.', { cite: 14 }] },
        { summary: 'City guide: trees come first.', content: ['City guide, Minneapolis: street trees and planted strips, 6 ft or wider, are a priority.', { cite: 3 }] },
        { summary: 'One design: tree rows on both sides of most of the road.', content: ['The N280 design replants tree rows on both sides of most of the road, with gaps at bridges, power lines, a windmill and open country.', { cite: 23 }] },
      ],
    },
  ]
</script>

A scenic Arterial through or beside parkland, with a wide planted median, few intersections and no driveways, at 45 mph or less.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="arterial" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[45, 40, 35]} stacked>
45 mph at most, in Rural and Suburban places. That is below the usual Rural Arterial speed of 55. Compact and Urban places follow the Arterial baseline of 40 and 35 mph. The speed drops below 45 through villages and busy stops everywhere.

</SpeedLimitSection>
<ModalHierarchySection classification="arterial" rows={[{ tiers: ['transit', 'pedestrian', 'bicycle', 'vehicle', 'freight'] }]}>
Follows the Arterial base order. That is why buses are always allowed here, unlike on many older parkways.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

This table covers only what differs from [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/). Few sources have a rule for parkways, so some cells describe a real one instead. The Complete Streets column uses a city guide, labeled as one.

<GuidanceTable rows={guidanceRows} caption="Parkway design guidance by source, from the Commonway System through federal and state examples, NACTO, a Complete Streets city guide, and the closest Dutch road type" />

## Design notes

### Three roads, one name

"Parkway" has meant different things. This page covers only the third:

- **A city boulevard.** Eastern and Ocean Parkways in Brooklyn, planned in 1868, were 260 ft wide, with a center drive, side roads for local traffic, and tree-lined walks.<Citation index={11} /> Today that is a [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" />.
- **A road built like a freeway,** entered only by ramps. See [Default Freeway](/patterns/freeways/default/) <IdPill id="FRE-DEF-01" />.
- **A scenic road with street-level intersections.** This pattern.

The name gives a road no special status. FHWA's guide to classifying roads never mentions parkways,<Citation index={15} /> so a Parkway follows the rules of the [Default Arterial](/patterns/arterials/default/) <IdPill id="ART-DEF-01" />.

The badge is Situational / Discouraged because the pattern fits only where there is parkland or scenery to run through, and because scenery alone does not keep its speed down.

### Scenery doesn't slow drivers

On the southern George Washington Memorial Parkway in Virginia, lanes are typically 10 ft wide and the limit is 45 mph. In a speed study, at least half the drivers went over the limit at every location, and the fastest 15% were going 52 to 57 mph or more.<Citation index={9} /> Parts of that road have four lanes with only a painted line between the two directions.<Citation index={9} /> The National Park Service has since planned to cut the lanes from four to three, plus a turn lane.<Citation index={16} /> No published results were found.

A Parkway needs more than trees to hold its speed: one lane each way, a real median, and [roundabouts](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> where it meets other main roads.

### Trucks, buses and low bridges

Many parkways were built for cars alone. Banning buses would leave people without cars out, so the Commonway System allows them always. A truck limit needs a real alternative: a parallel truck route.

Where an old bridge is too low for a bus, say so plainly and put up a sign at the last place to turn off. New York reports that trucks and buses often hit low parkway bridges, causing serious crashes.<Citation index={7} /> Rebuilt and new bridges are high enough for buses.

### Path crossings

The weak point of a path beside a parkway is each side street. On the George Washington Memorial Parkway, turning drivers may not see people on the trail.<Citation index={9} /> [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" /> covers how far to set the path and its crossings from the road.

### Land

The scenery is protected by owning or controlling land, not by the road design. From 1935, the Blue Ridge Parkway aimed for 100 acres a mile, about 825 ft wide on average, plus 50 acres a mile in scenic easements, which limit what neighbors can build.<Citation index={11} />

No study was found that compares crashes on parkways with crashes on other Arterials.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (the rules a Parkway follows)
- [Scenic Highway/Byway](/patterns/arterials/scenic-highway-byway/) <IdPill id="ART-SCB-03" /> (protections that can sit on any rural road)
- [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" /> (city parkways with side lanes)
- [Default Freeway](/patterns/freeways/default/) <IdPill id="FRE-DEF-01" /> (parkways entered only by ramps)
- [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" /> (the path alongside)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [National Park Service, Blue Ridge Parkway, *Superintendent's Compendium*, speed limits under 36 CFR 4.21.](https://www.nps.gov/blri/learn/management/compendium-cfr-4-21.htm)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Design Speed."](https://nacto.org/publication/urban-street-design-guide/design-controls/design-speed/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Parkways" (city guide).](https://sdg.minneapolismn.gov/street-types-parkway.html)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 210, "Arterials and Collectors" (January 2026), Table 210.3.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm210arterialscollectors.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pedestrian Safety Islands."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/pedestrian-safety-islands/)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Municipality of Zeist (Netherlands), *Wegencategoriseringsplan*, Gemeenteblad 2025 no. 297319 (July 9, 2025), pages 3 and 17, in Dutch.](https://zoek.officielebekendmakingen.nl/gmb-2025-297319.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [New York State DOT, "New York State Parkways."](https://dot.ny.gov/divisions/operations/traffic/tsmo/parkways)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [National Park Service, George Washington Memorial Parkway, "Commercial Vehicle Use and Parking" (updated January 16, 2026), applying 36 CFR 5.6.](https://www.nps.gov/gwmp/planyourvisit/vehicles.htm)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [National Park Service and FHWA, *George Washington Memorial Parkway Traffic and Safety Context Sensitive Solutions Assessment* (2021), PDF pages 22, 29 and 36, congressional copy.](https://beyer.house.gov/uploadedfiles/gw_parkway_traffic_and_safety_context_sensitive_solution_assessment_final.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Designing Bikeways for All Ages and Abilities."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [National Park Service, *Blue Ridge Parkway*, National Historic Landmark nomination, pages 18 to 21 and 36, state-hosted copy.](https://www.hpo.nc.gov/nr-nominations//NC0001/open)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [NACTO, *City Limits* Quick Guide.](https://nacto.org/publication/city-limits-quick-guide/)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Chapter 1600, "Roadside Safety," Exhibit 1600-1.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1600.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Sidewalk Design."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-design/)
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [FHWA, *Highway Functional Classification: Concepts, Criteria and Procedures* (2023).](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [National Park Service, "South Parkway Safety Study: Frequently Asked Questions."](https://www.nps.gov/gwmp/learn/management/south-parkway-safety-study-frequently-asked-questions.htm)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [National Register of Historic Places, Merritt Parkway registration form (listed 1991).](https://npgallery.nps.gov/NRHP/GetAsset/NRHP/91000410_text)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, Figure 2.10.1, parkway typical cross section (city guide).](https://sdg.minneapolismn.gov/files/2.10A_Parkway.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Paths."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/paths/)
21. <span id="ref-21"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01.24, Chapter 1232, Exhibit 1232-2 (November 2026). A freeway figure.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1232.pdf)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [Provincie Limburg and Gemeente Leudal, *N280-West, wegvak Leudal*, concept final design presentation (April 10, 2018), slide 5, in Dutch.](https://www.n280verbindtleudal.nl/publish/pages/3224/presentatie_verkeersontwerp_n280-west_wegvak_leudal_10_april_2018.pdf)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [Provincie Limburg, N280-West zoning plan explanation, *PIP toelichting* (April 2022), PDF pages 17 to 22, in Dutch.](https://www.n280verbindtleudal.nl/publish/pages/6936/20220404-pli175-rap-pip-toelichting_pip_2_0.pdf)
