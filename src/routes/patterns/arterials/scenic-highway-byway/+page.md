---
title: Scenic Highway / Byway
description: An Arterial through open country whose scenery, history or natural character is worth protecting.
patternId: ART-SCB-03
status: recommended
date: 2026-08-29
image: /patterns/art-scb-03-scenic-highway-byway.png
llms: An Arterial through open country whose scenery, history or natural character is worth protecting. It is 45 mph with one lane each way, or 55 mph only with wide shoulders or a separate path and a cleared or protected roadside, and slower through villages and busy stops.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/art-scb-03'

  const nactoSilent = { summary: 'Not specified.', content: ['Not specified. NACTO\'s guides cover city streets, not roads through open country.'] }
  const cityGuideSilent = { summary: 'Not specified.', content: ['Not specified. The Complete Streets coalition publishes no dimensions, and city street guides don\'t cover open-country roads.'] }

  const guidanceRows = [
    {
      label: 'Speed',
      cells: [
        { summary: '45 mph; 55 only with protections.', content: ['45 mph at most. 55 mph only with wide shoulders or a separate path, and a roadside that is cleared or protected. Below 45 through villages and busy stops.'] },
        { summary: 'Maryland: match design speed to the posted speed.', content: ['Maryland\'s byway guide asks for a design speed close to the posted speed, and lists lowering it as one answer to a safety problem.', { cite: 2 }] },
        nactoSilent,
        cityGuideSilent,
        { summary: '80 km/h (50 mph); 60 (37 mph) where that isn\'t safe.', content: ['Busier country roads are usually 80 km/h (50 mph). 60 km/h (37 mph) is used more and more where 80 isn\'t safe. The usual signs are a narrow roadway, trees close to the road and many driveways.', { cite: 3 }] },
      ],
    },
    {
      label: 'Travel lanes',
      cells: [
        { summary: 'One each way: 11 ft, or 12 ft at 55 mph.', content: ['One lane each way. 11 ft at 40 to 45 mph and 12 ft at 50 to 55.'] },
        { summary: '10 to 12 ft. Maryland: try a parallel route before widening.', content: ['Typical widths are 10 to 12 ft on minor arterials and 11 to 12 ft on other principal arterials.', { cite: 4 }, ' Maryland: before adding room for more traffic, ask whether a parallel road can carry it.', { cite: 2 }] },
        nactoSilent,
        { summary: 'County guide: 11 ft on a rural arterial.', content: ['Boulder County, Colorado draws one 11 ft lane each way on a rural Minor Arterial. It is not a scenic road standard.', { cite: 15 }] },
        { summary: 'One each way, no passing.', content: ['One lane each way, with no passing at 60 or 80 km/h.', { cite: 3 }, ' The Waaldijk, a scenic road on a river dike, has one 4.20 to 4.60 m (13.8 to 15.1 ft) strip of asphalt that cars, bikes and walkers share.', { cite: 16 }] },
      ],
    },
    {
      label: 'Walking and biking space',
      cells: [
        { summary: 'Paved shoulder or a separate path.', content: ['A paved shoulder or a separate path. At 55 mph one of the two is required.'] },
        { summary: '7 ft shoulder on a minor arterial at 55 mph.', content: ['Recommended minimum paved shoulders: 7 ft on a minor arterial with up to 6,000 vehicles a day at 55 mph, and 8 ft on a principal arterial with up to 8,500 a day at 65 mph.', { cite: 5 }, ' Maryland prefers at least 4 ft, and allows a waiver where widening would harm the byway.', { cite: 2 }] },
        nactoSilent,
        { summary: 'County guide: 5 ft shoulders and an 8 ft path.', content: ['Boulder County\'s rural Minor Arterial has a 5 ft shoulder on each side and an 8 ft shared use path on one side.', { cite: 15 }] },
        { summary: 'A separate bike path.', content: ['A separate bike path, at 60 and at 80 km/h.', { cite: 3 }] },
      ],
    },
    {
      label: 'Trees beside the road',
      cells: [
        { summary: 'Existing trees stay unless crash records show a problem.', content: ['Existing trees stay unless crash records show a problem. Markings, shoulders or a barrier come before cutting.'] },
        { summary: 'Washington State: check crash reports before cutting.', content: ['Washington State asks designers to deal with trees over 4 in thick near the road, but says cutting may not be right on a scenic highway. There it says to check whether trees are making crashes worse.', { cite: 6 }] },
        nactoSilent,
        cityGuideSilent,
        { summary: 'Clear strip: 2.5 m at 60 km/h, 6 m at 80.', content: ['A strip clear of fixed objects: 2.5 m (8 ft) at 60 km/h, and 6 m (20 ft), or at least 4.5 m (15 ft), at 80 km/h.', { cite: 3 }] },
      ],
    },
    {
      label: 'Roadside barriers',
      cells: [
        { summary: 'Few, and in a quiet finish.', content: ['Only where a lower speed, moving the hazard or making it break away won\'t do. Wood or weathered steel suits the setting better than bright metal.'] },
        { summary: 'Maryland: weathered steel, box beam or steel-backed timber.', content: ['Maryland advises against standard bright guardrail on byways, and suggests weathered steel, box beam or steel-backed timber.', { cite: 2 }] },
        nactoSilent,
        cityGuideSilent,
        { summary: 'As few as possible; wood preferred at 60 km/h.', content: ['As few as possible, with wood preferred on 60 km/h roads.', { cite: 3 }] },
      ],
    },
    {
      label: 'Stopping and parking',
      cells: [
        { summary: 'None on the roadway or shoulder; marked pull-outs.', content: ['None on the roadway or shoulder. Marked pull-outs and overlooks sit clear of both.'] },
        { summary: 'Signs may ban shoulder parking near attractions.', content: ['The federal sign manual says an "Emergency Parking Only" sign may be used where scenic attractions tempt drivers to stop on the shoulder.', { cite: 7 }] },
        nactoSilent,
        cityGuideSilent,
        { summary: 'No parking at 80 km/h.', content: ['None at 80 km/h, and preferably none at 60.', { cite: 3 }] },
      ],
    },
  ]
</script>

An Arterial through open country whose scenery, history or natural character is worth protecting. The federal byways program recognizes roads like this, and can pay for walking and biking paths, shoulders and overlooks along them.<Citation index={1} /> Maryland's byway guide warns that widening the road, cutting trees and changing its curves often destroy that character, and usually make people drive faster.<Citation index={2} />

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="arterial" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" />

Suburban is an edge case. Compact, Urban, and Core are unlikely pairings.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[45, 55]} stacked>
45 mph is the normal speed. 55 mph is only for a road with wide shoulders or a separate path, and a roadside that is cleared or protected. The speed drops below 45 through villages and busy stops.

</SpeedLimitSection>
<ModalHierarchySection classification="arterial" rows={[{ label: 'On the road:', tiers: ['vehicle', 'bicycle', 'pedestrian', 'transit', 'freight'] }, { label: 'At overlooks and in villages:', tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
Between stops, the road is for driving through the landscape. At overlooks and in villages, people get out and walk, so walking and biking come first.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first: it is the answer. NACTO's guides and the city street guides cover towns, so most of the outside guidance here comes from states, a county and Dutch practice on country roads.

<GuidanceTable rows={guidanceRows} caption="Scenic Highway / Byway design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets, and Dutch practice" />

## Design notes

### A set of protections

"Byway" is a title given to a road, not a shape of road. Of Maryland's 19 state byways, by length, about a third are Arterials, half are Collectors and the rest are Local roads.<Citation index={2} /> The protections on this page suit any rural road worth keeping as it is, whether or not it has the title. A quieter road starts from [Rural Collector / Farm-to-Market Road](/patterns/collectors/rural-collector/) <IdPill id="COL-FTM-02" /> and adds them.

Protecting the road also means protecting the land beside it. Federal policy from 1995 asked for a corridor plan before a road could become a national byway: a strategy for new building, including tools such as zoning and easements, a review of the road's crash record, and a say for the public.<Citation index={8} /> Later changes to that policy were not checked. Under federal law, states with a byway program can't allow new billboards that break the national rules along byways on Interstates and main federal-aid highways.<Citation index={9} />

### Speed

The usual rural Arterial speed is 55 mph. A scenic road is set lower because its curves, close trees and old walls are part of what is being kept, and because visitors slow down, look around and stop. Maryland warns that widening the road and clearing its edges usually raises speeds, and so widens the gap between locals and sightseers.<Citation index={2} /> That is design guidance, not a measured result.

A lower sign alone won't hold the speed on a long straight road. A Dutch guide for country roads makes the same point.<Citation index={3} /> Entering a village, use [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) <IdPill id="CDR-RTG-02" />.

### Trees

Trees give the road its character, and they can kill a driver who runs off it. In 2024, 43% of the people killed in US crashes with fixed objects were in crashes with trees.<Citation index={10} /> Slower traffic lowers that risk without cutting anything. Where crash records show a problem spot, brighter markings, a wider shoulder or a barrier come first.

[Traffic Barrier](/patterns/elements/traffic-barrier/) <IdPill id="ELM-TRB-23" /> covers barriers, including the lower rail that protects motorcyclists. It matters here: on the Blue Ridge Parkway in 2023, about one crash in five involved a motorcycle.<Citation index={11} />

### Walking and biking

Byway money from the federal government can pay for walking and biking paths, shoulders and overlooks.<Citation index={1} /> People come to a scenic road to ride it and to get out and walk.

- **On a shoulder:** grass shoulders look better but can't be ridden. Any rumble strip needs regular gaps and a smooth width beside it. See [Rumble Strip](/patterns/elements/rumble-strip/) <IdPill id="ELM-RMS-07" />.
- **On a separate path:** [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" /> says how far the path sits from the road.
- **At overlooks, trailheads and villages:** walking and biking come first, speeds drop, and the crossings go here. [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> says what each one needs.

The trade-off is real. Every foot of new pavement makes the road look wider, and Maryland allows its shoulder rule to be waived on narrow byways for that reason.<Citation index={2} />

### Overlooks and villages

Scenery makes people stop, so give them somewhere to do it. A pull-out sits clear of the shoulder, with a good view of the road both ways. No sourced dimensions for pull-outs were found.

Where two bigger roads meet, start from a [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" />. Through a town, the byway follows that town's own street pattern, often a [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" />.

### What isn't known

No study was found that compares crashes on designated byways with crashes on similar roads. A title can also bring traffic the road wasn't built for. Federal law allows safety money for exactly that.<Citation index={1} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Rural Collector / Farm-to-Market Road](/patterns/collectors/rural-collector/) <IdPill id="COL-FTM-02" /> (the quieter country road; it can carry the same protections)
- [Parkway](/patterns/arterials/parkway/) <IdPill id="ART-PKY-07" /> (a scenic road built as one, in its own strip of parkland)
- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (the ordinary Arterial, 55 mph in Rural places)
- [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) <IdPill id="CDR-RTG-02" /> (where the road enters a village)
- [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" /> (a separate path beside the road)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [23 U.S.C. § 162, National Scenic Byways Program.](https://www.law.cornell.edu/uscode/text/23/162)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Maryland State Highway Administration, *Context Sensitive Solutions for Maryland Byways* (2008), pages 3 and 9 to 14.](https://www.roads.maryland.gov/OED/CSS-3.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Goudappel, *GOW60 Gereedschapskist*, version 5.1 (2026), pages 3, 16 and 17, a consultant's toolkit that draws on CROW recommendations (in Dutch).](https://www.goudappel.nl/sites/goudappel_nl/files/2026-08/GOW60%20Gereedschapskist%20versie%205.1%20als%20spreads.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [FHWA, *Highway Functional Classification: Concepts, Criteria and Procedures*, 2023 Edition, Table 3-5.](https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), Table 3-1, page 3-5.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual*, Section 1600.03(2)(a), "Trees," and Exhibit 1600-3, design clear zone distances.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1600.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.55, "Emergency Restriction Signs."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [FHWA, National Scenic Byways Program interim policy, *Federal Register* 60, no. 96, May 18, 1995, section 9, from New Jersey DOT's copy.](https://nj.gov/transportation/community/scenic/pdf/federaregisterinterimpolicy051895.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [23 U.S.C. § 131(s), "Scenic Byway Prohibition."](https://www.law.cornell.edu/uscode/text/23/131)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Insurance Institute for Highway Safety, "Fatality Facts 2024: Collisions with fixed objects and animals."](https://www.iihs.org/topics/fatality-statistics/detail/collisions-with-fixed-objects-and-animals)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [National Park Service, "Blue Ridge Parkway launches Rule the Ridge": 83 of about 394 crashes in 2023.](https://www.nps.gov/blri/learn/news/blue-ridge-parkway-launches-rule-the-ridge.htm)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [National Park Service, *Park Road Standards* (1984), Table 10, page 29.](https://npshistory.com/publications/transportation/park-road-standards-1984.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [Minnesota Statutes 160.04, "Width of Roads."](https://www.revisor.mn.gov/statutes/cite/160.04)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [Clackamas County, Oregon, Figure 5-2c, "Typical Rural Collector Cross Section" (amended March 2014).](https://dochub.clackamas.us/documents/drupal/1fae84b7-64a4-42fe-8818-d20c267ec19b)
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [Boulder County, Colorado, *Multimodal Transportation Standards* (July 2012), page A-3, Minor Arterial drawing.](https://assets.bouldercounty.gov/wp-content/uploads/2019/10/multimodaltransstds_bookmarked.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [Megaborn for Waterschap Rivierenland, *Gastvrije Waaldijk, verkeerskundig onderzoek*, draft 2.0 (January 2022) (in Dutch).](https://cuatro.sim-cdn.nl/waterschaprivierenland/uploads/verkeerskundig_onderzoek_gvwd.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [North Carolina DOT, *Roadway Design Manual*, Chapter 9, "Right of Way" (July 2007), page 1.](https://connect.ncdot.gov/projects/Roadway/Roadway%20Design%20Manual/09.%20Right%20of%20Way.pdf)
