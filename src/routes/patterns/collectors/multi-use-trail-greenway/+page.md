---
title: Multi-Use Trail / Greenway
description: An off-street Collector Typology shared by pedestrians and bicyclists under roughly equal priority, longer-distance and often a destination in its own right.
patternId: COL-MUT-06
status: recommended
date: 2026-08-31
image: /patterns/col-mut-06-multi-use-trail-greenway-2.png
llms: A Collector street typology for an off-street path shared by pedestrians and bicyclists under roughly equal priority, longer-distance and often a destination in its own right, such as a rail-trail or linear park path.
---

<script>
  import viewerData from '$lib/data/street-configs/col-mut-06'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedModalHierarchyCard } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'Width',
      cells: [
        { summary: '12 ft; 14 where busy, 10 where tight.', content: ['12 ft shared. 14 ft where it is busy but not yet split, and 10 ft in tight spots.'] },
        { summary: 'Washington State: 12 ft, at least 10.', content: ['Washington State: 12 ft desirable and 10 ft at least.', { cite: 1 }] },
        { summary: '15 ft for up to 400 riders an hour.', content: ['11 ft at about 50 riders in the busiest hour, 15 ft for up to 400, 20 ft above that. At least 10 ft can suit very quiet paths.', { cite: 2 }] },
        { summary: 'City guides: 10 to 14 ft.', content: ['City guide, San Diego: 10, 12 or 14 ft for light, moderate or heavy use.', { cite: 4 }, ' City guide, Seattle: at least 10 ft, 12 to 14 where use is high.', { cite: 3 }] },
        { summary: '9.8 ft (3.00 m) beside a footpath.', content: ['One town drawing, Zeewolde: a 3.00 m (9.8 ft) bike path with a separate footpath.', { cite: 5 }] },
      ],
    },
    {
      label: 'When to split walkers from riders',
      cells: [
        { summary: 'Above 300 people in the busiest hour.', content: ['Above 300 people in the busiest hour, or about 200 where half or more walk. The 200 is the Commonway System\'s own estimate.'] },
        { summary: 'No number found.', content: [{ note: 'No number for splitting was found in Washington State\'s chapter.' }] },
        { summary: 'Where 30% or more walk.', content: ['Where 30% or more of users walk, on through routes, or where many older people, children or disabled people are expected.', { cite: 2 }] },
        { summary: 'City guides differ.', content: ['City guide, Seattle: consider splitting above 300 people in the busiest hour.', { cite: 3 }, ' City guide, San Diego: usually no need, even on busy paths.', { cite: 4 }] },
        { summary: 'Split in the drawing read.', content: ['The Zeewolde drawing gives walkers a footpath. It states no number.', { cite: 5 }] },
      ],
    },
    {
      label: 'Width once split',
      cells: [
        { summary: 'Biking 12 ft, walking 8 ft.', content: ['A 12 ft bike path, a planted strip and an 8 ft walking path (6 ft at least).'] },
        { summary: 'No split widths found.', content: [{ note: 'No split widths were taken from Washington State.' }] },
        { summary: 'Edge that can be felt.', content: ['Separate walkers and riders with an edge people can feel and see.', { cite: 2 }] },
        { summary: 'City guides: walking 5 to 8 ft, biking 10.', content: ['City guide, Seattle: at least 6 ft for walking and 10 ft for biking.', { cite: 3 }, ' City guide, San Diego: at least 15 ft in all, 10 for wheels and 5 for walking.', { cite: 4 }] },
        { summary: 'Footpath 4.9 ft (1.50 m).', content: ['Zeewolde: a 1.50 m (4.9 ft) footpath beside the 3.00 m bike path, with flush edging and no planting between.', { cite: 5 }] },
      ],
    },
    {
      label: 'Design speed',
      cells: [
        { summary: 'About 15 mph.', content: ['About 15 mph, slower at crossings through gentle curves. Never speed bumps.'] },
        { summary: 'Washington State: 15 mph or lower in town.', content: ['Washington State: 15 mph or lower in towns, up to 30 on rural paths.', { cite: 1 }] },
        { summary: 'No design speed used.', content: [{ note: 'No path design speed was taken from NACTO.' }] },
        { summary: 'No figure found.', content: [{ note: 'No path speed was found in the city guides read.' }] },
        { summary: 'Not specified.', content: [{ note: 'The drawing read gives no speed.' }] },
      ],
    },
    {
      label: 'Crossings',
      cells: [
        { summary: 'Trail goes first at quiet streets; underpass at bigger roads.', content: ['The trail goes first at quiet Local and Collector streets, on a raised crossing, where state law allows. An underpass wherever possible at bigger roads.'] },
        { summary: 'Case by case; splitter islands keep cars off.', content: ['Washington State designs crossings case by case, and prefers a splitter island to posts for keeping cars out.', { cite: 1 }] },
        { summary: 'Path users before cross traffic.', content: ['Put path users ahead of drivers on cross streets, and never make riders get off.', { cite: 2 }] },
        { summary: 'City guide: drivers don\'t get priority by default.', content: ['City guide, Seattle: priority should not automatically go to motor vehicles.', { cite: 3 }] },
        { summary: 'Not specified.', content: [{ note: 'The drawing read shows no crossing.' }] },
      ],
    },
    {
      label: 'Shoulders and lighting',
      cells: [
        { summary: '2 ft shoulders; lit from suburbs inward.', content: ['2 ft clear on each side, one side in stone dust for runners. Lit in suburban and denser places, and at every crossing and entrance.'] },
        { summary: 'Washington State: 2 ft; light by night use.', content: ['Washington State: unpaved shoulders at least 2 ft, and lighting according to night use.', { cite: 1 }] },
        { summary: '2 ft; all paths lit.', content: ['At least 2 ft clear each side. All paths are lit and open at all hours.', { cite: 2 }] },
        { summary: 'City guide: 3 to 5 ft, at least 2.', content: ['City guide, San Diego: a graded shoulder of 3 to 5 ft, 2 ft at least.', { cite: 4 }] },
        { summary: '3.3 ft (1.00 m) verges.', content: ['Zeewolde: a 1.00 m (3.3 ft) verge on each side.', { cite: 5 }] },
      ],
    },
  ]
</script>

An off-street path shared by pedestrians and bicyclists under roughly equal priority, similar to Shared-Use Path but longer-distance and often a destination in its own right, such as a rail-trail or linear park path.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="collector" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Undeveloped contexts are an unlikely pairing.

</div>

## Modal hierarchy

<SpeedModalHierarchyCard>
<ModalHierarchySection classification="collector" rows={[{ tiers: [['pedestrian', 'bicycle']] }]}>
People walking and biking share top priority, with no ranking between them. Cars, trucks and buses are kept out. No posted motor vehicle speed applies, but the trail has a design speed: about 15 mph.
</ModalHierarchySection>
</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column is the answer. The others show what it was built from. The Complete Streets coalition publishes no dimensions, so that column uses city and county guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Multi-Use Trail / Greenway design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets with city and county guides, and Dutch practice" />

## Design notes

A long trail that is often the destination itself, such as a rail-trail or a river park path. It is longer than a [Shared-Use Path](/patterns/local-streets/shared-use-path/) <IdPill id="LOC-SUP-13" />, and walking and biking are equal here, unlike on a [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" />. Name it, sign it and give it benches and water.

### Walkers and riders

One shared trail works at modest use. Above 300 people in the busiest hour, give walkers their own path; 300 is Seattle's point to consider it.<Citation index={3} /> A trail with two paths is still this pattern while the two are equal. Separate them with a planted strip or an edge people can feel, never paint alone. The evidence on shared paths is weak; see [Shared-Use Path](/patterns/local-streets/shared-use-path/) <IdPill id="LOC-SUP-13" />.

### Crossings

- **Quiet streets:** a raised crossing, with the trail going first, on streets of 30 mph or less with two or three lanes and under 9,000 vehicles a day.
- **Bigger roads:** an underpass wherever possible, with the road raised and the trail level. Otherwise follow [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" />.
- **Railroads:** see [Rail-With-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/) <IdPill id="CDR-RWT-04" />.

### Beside a road

| Road speed | From the road |
| --- | --- |
| Up to 35 mph | 6 ft |
| 40 to 45 mph | 8 ft |
| 50 mph | 10 ft |
| 55 mph and up | 16.5 ft preferred, 10 ft at least |

The 8 and 10 ft steps are the Commonway System's own judgment. Where the distance doesn't fit, use a physical barrier. See [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" />.

### Who the trail is for

A popular trail can raise land prices. Along the lower-priced western part of Chicago's 606 trail, a model put homes right beside it at 33.6% more than homes a mile away after 2012, against 5.1% before.<Citation index={6} /> That is one trail. Where neighbors could be priced out, plan for that from the start.

On a bridge, or where it passes under a rail viaduct, this pattern carries through: the trail keeps its full width and shoulders. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Shared-Use Path](/patterns/local-streets/shared-use-path/) <IdPill id="LOC-SUP-13" />
- [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" />
- [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" />
- [Rail-With-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/) <IdPill id="CDR-RWT-04" />
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" />

</div>

## Getting there: Retrofit path options

[Barrier-crossing / network reconnection retrofit](/retrofits/network/barrier-crossing-network-reconnection-retrofit/) <IdPill id="RFT-NET-03" /> commonly takes this form where it crosses a highway, rail line, or disconnected cul-de-sac pattern.

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1515, "Shared-Use Paths" (November 2026): 1515.04 (design speed, width, shoulders), 1515.05 (crossings), 1515.07 (lighting) and 1515.08 (posts and islands).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1515.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Paths."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/paths/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Seattle, *Streets Illustrated*, "Neighborhood Greenways and Trail/Shared Use Path" (city guide).](https://streetsillustrated.seattle.gov/design-standards/bicycle/neighborhood-greenways)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of San Diego, *Street Design Manual*, 2024 Edition, Chapter 4, 4.2.1, "Class I Multi-use Paths/Shared-use Facilities" (city guide).](https://sandiego.gov/sites/default/files/2024-12/sdmu-ch4.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Gemeente Zeewolde, contract drawing DP01, *Aanleg fietspad en parkeerplaats Bergkwartier* (2020), sections 2-2 to 4-4, in Dutch.](https://www.roelofsgroep.nl/wp-content/uploads/2021/02/SI01-D01-21107203-nln-DP01-01_Zeewolde_dwarsprofiel.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Institute for Housing Studies at DePaul University, *Measuring the Impact of the 606* (2016), Figure 9.](https://ihs-website-v2-production.s3.amazonaws.com/filer_public/2016/10/31/ihs_measuring_the_impact_of_the_606_technical_paper.pdf)
