---
title: Bike Highway
description: A Collector-scale Typology providing a physically separated bicycle path, distinct from Local's shared-roadway Bicycle Boulevard.
patternId: COL-BHG-04
status: recommended
date: 2026-08-29
image: /patterns/col-bhg-04-bike-highway-greenway.png
llms: A Collector-scale street typology providing a physically separated bicycle path, distinct from Local's shared-roadway Bicycle Boulevard.
---

<script>
  import viewerData from '$lib/data/street-configs/col-bhg-04'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedModalHierarchyCard } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'Bikeway width',
      cells: [
        { summary: '14 ft two-way; 15 or more above 400 riders an hour.', content: ['14 ft, two-way. 15 ft or more where over 400 people ride in the busiest hour.'] },
        { summary: 'Washington State: 12 ft, at least 10.', content: ['No US design for a bike highway was found. For a shared path, Washington State wants 12 ft and at least 10, with a 2 ft shoulder on each side.', { cite: 2 }] },
        { summary: '15 ft for up to 400 riders an hour.', content: ['For paths: 11 ft at about 50 riders in the busiest hour, 15 ft for up to 400, 20 ft above that.', { cite: 3 }] },
        { summary: 'City guides: 10 to 14 ft.', content: ['City guide, Minneapolis: 10 to 14 ft two-way, drawn at 12.', { cite: 4 }, ' City guide, Seattle: at least 10 ft.', { cite: 5 }] },
        { summary: '13.1 ft (4.00 m).', content: ['Province of Utrecht: 4.00 m (13.1 ft) two-way, with a 1.50 m (4.9 ft) clear verge wanted. Existing paths of 3.50 m are left as they are.', { cite: 7 }] },
      ],
    },
    {
      label: 'People walking',
      cells: [
        { summary: 'Own path in towns and suburbs.', content: ['A separate walking path in towns and suburbs, drawn 8 ft wide. In open country walkers may share.'] },
        { summary: 'No width or number found.', content: [{ note: 'No rule was found for when a bike route needs its own walking path.' }] },
        { summary: 'Separate where 30% or more walk, or on a through route.', content: ['Separate walkers where they are 30% or more of users, or where the path carries through bike travel, with an edge people can feel.', { cite: 3 }] },
        { summary: 'City and county guides: 6 to 8 ft, 6 ft apart.', content: ['City guide, Seattle: at least 6 ft, and 8 where very busy.', { cite: 5 }, ' County guide, Montgomery County, Maryland: a 6 ft strip between walkers and riders, 2 ft at least.', { cite: 6 }, ' Minneapolis draws only an edge people can feel.', { cite: 4 }] },
        { summary: 'Flanders: a 2.00 m strip beside the path.', content: ['No Dutch width was found. Flanders, in Belgium, draws a 2.00 m (6.6 ft) strip for walkers and other users beside its 4.00 m path.', { cite: 8 }] },
      ],
    },
    {
      label: 'Rider speed',
      cells: [
        { summary: 'About 20 mph.', content: ['Designed for about 20 mph, and slower at crossings.'] },
        { summary: 'Washington State: 15 mph or lower in town.', content: ['Washington State: 15 mph or lower in towns, up to 30 on rural paths.', { cite: 2 }] },
        { summary: 'No design speed used.', content: [{ note: 'No path design speed was taken from NACTO.' }] },
        { summary: 'No figure found.', content: [{ note: 'No path speed was found in the guides read.' }] },
        { summary: 'About 19 mph (30 km/h).', content: ['Province of Utrecht: a design speed of 30 km/h (19 mph).', { cite: 7 }] },
      ],
    },
    {
      label: 'Crossings',
      cells: [
        { summary: 'Path goes first at quiet streets; underpass at bigger roads.', content: ['A raised crossing with the path going first at quiet streets, where state law allows. An underpass wherever possible at bigger roads.'] },
        { summary: 'Case by case; islands where needed.', content: ['Washington State sets out crossing design case by case, including refuge islands.', { cite: 2 }] },
        { summary: 'Path users before cross traffic.', content: ['Put path users ahead of drivers on cross streets, and never make riders get off.', { cite: 3 }] },
        { summary: 'City guide: drivers don\'t get priority by default.', content: ['City guide, Seattle: priority should not automatically go to motor vehicles.', { cite: 5 }] },
        { summary: 'Priority where possible; separate levels preferred in Flanders.', content: ['Utrecht aims to give riders priority at crossings of equal streets and decides case by case at busier roads.', { cite: 7 }, ' Flanders prefers bridges or tunnels.', { cite: 8 }] },
      ],
    },
    {
      label: 'Lighting and upkeep',
      cells: [
        { summary: 'Lit in town; cleared of snow.', content: ['Lit from suburbs inward and at every crossing and underpass. Smooth asphalt, cleared of snow with the main roads, with a named owner.'] },
        { summary: 'Washington State: light by night use.', content: ['Washington State lights paths according to expected night use.', { cite: 2 }] },
        { summary: 'All paths lit, open all hours.', content: ['All paths are lit and open at all hours.', { cite: 3 }] },
        { summary: 'No figure found.', content: [{ note: 'No lighting rule was taken from the guides read.' }] },
        { summary: 'Posts only by rare exception (Flanders).', content: ['Flanders: lighting can help where a route is remote, and posts that block cars are a major cause of single-bike crashes, to be used only by rare exception.', { cite: 8 }] },
      ],
    },
  ]
</script>

A physically separated bicycle path operating at Collector scale, prioritizing continuous, higher-speed bicycle through-movement over other modes.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="collector" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Core is an edge case, since a separate path competes for limited right-of-way with other demands at the highest density tier.

</div>

## Modal hierarchy

<SpeedModalHierarchyCard>
<ModalHierarchySection classification="collector" rows={[{ tiers: ['bicycle', 'pedestrian'] }]}>
People biking come first and people walking second. Cars, trucks and buses are kept out. No posted motor vehicle speed applies, but the path has a design speed: about 20 mph.
</ModalHierarchySection>
</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column is the answer. The others show what it was built from. The Complete Streets coalition publishes no dimensions, so that column uses city and county guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Bike Highway design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets with city and county guides, and Dutch practice" />

## Design notes

A long route on its own land for getting from one district or town to another by bike, often along a rail line, river or freeway edge.<Citation index={1} /> A [Bicycle Boulevard](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> shares a calmed street with cars; this path doesn't.

What sets it apart from a [Multi-Use Trail / Greenway](/patterns/collectors/multi-use-trail-greenway/) <IdPill id="COL-MUT-06" /> is what the route is for. Here people biking come first, at a steady 20 mph. On the trail, walking and biking are equal, at about 15 mph.

As a planning guide, Bavaria, in Germany, expects at least 2,000 riders a day before it builds one.<Citation index={9} />

### People walking

In towns and suburbs, give walkers their own path. Otherwise they walk on the bikeway. In open country, where few walk, sharing is fine. Separate the two with a planted strip, or an edge people can feel and see, never paint alone.

### Crossings

- **Quiet streets:** a raised crossing, with the path going first. This fits streets of 30 mph or less with two or three lanes and under 9,000 vehicles a day.
- **Bigger roads:** an underpass wherever possible, with the road raised and the path level. A bridge only where an underpass won't work.
- **Where neither fits:** the crossing rules on [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> apply, with an island at least 10 ft wide. At 40 mph or more, a red light, a roundabout or an underpass.

### Beside a road

On its own land the path is two-way. Where the route joins a street with driveways or many side streets, it switches to one-way protected lanes on each side. Plan both ends of the change. Where it runs beside a road without them, keep this distance:

| Road speed | From the road |
| --- | --- |
| Up to 35 mph | 6 ft |
| 40 to 45 mph | 8 ft |
| 50 mph | 10 ft |
| 55 mph and up | 16.5 ft preferred, 10 ft at least |

The 8 and 10 ft steps are the Commonway System's own judgment. Where the distance doesn't fit, use a physical barrier. Crossings at side streets and driveways set back further; see [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" />.

### Access and surface

Connect every street the path meets, with no driveways across it. Posts are a last resort; see [Bollard](/patterns/elements/bollard/) <IdPill id="ELM-BOL-25" />. Use ordinary asphalt, not paving that drains. E-bikes that stop assisting at 20 mph belong here. Faster ones only where state law allows and walkers have their own path.

On a bridge, or where it passes under a rail viaduct, this pattern carries through: the bikeway and walking path keep their full widths. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

[Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> (explicitly distinguished on this page: shared calmed roadway vs. this pattern's physical separation), [Multi-Use Trail / Greenway](/patterns/collectors/multi-use-trail-greenway/) <IdPill id="COL-MUT-06" /> (the Collector-scale trail where walking and biking have equal priority), [Shared-Use Path](/patterns/local-streets/shared-use-path/) <IdPill id="LOC-SUP-13" />, [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" />, [Rail-With-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/) <IdPill id="CDR-RWT-04" />

## Getting there: Retrofit path options

<div class="cw-links">

- [Protected bike lane retrofit via lane-width reallocation](/retrofits/corridor/protected-bike-lane-width-reallocation/) <IdPill id="RFT-CDR-07" /> (for the one-way lanes beside a street with driveways)
- [Protected bike lane retrofit via lane removal](/retrofits/corridor/protected-bike-lane-lane-removal/) <IdPill id="RFT-CDR-08" /> (the same)
- [Protected bike lane retrofit via parking reduction](/retrofits/corridor/protected-bike-lane-parking-reduction/) <IdPill id="RFT-CDR-09" /> (the same)
- [Barrier-crossing / network reconnection retrofit](/retrofits/network/barrier-crossing-network-reconnection-retrofit/) <IdPill id="RFT-NET-03" />
- [Freeway cap](/retrofits/network/freeway-cap/) <IdPill id="RFT-NET-04" />
- [Bridge deck reallocation](/retrofits/corridor/bridge-deck-reallocation/) <IdPill id="RFT-CDR-12" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [CROW, *Design Manual for Bicycle Traffic*, English ed. (2016), Ch. 4.5 "Bicycle highways."](https://crowplatform.com/product/design-manual-for-bicycle-traffic/) Not rechecked, because of CROW's terms of use.
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1515, "Shared-Use Paths" (November 2026): 1515.04 (design speed, width, shoulders), 1515.05 (crossings) and 1515.07 (lighting).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1515.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Paths."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/paths/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, 2.11 "Trails" (city guide).](https://sdg.minneapolismn.gov/street-types-trail.html)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [City of Seattle, *Streets Illustrated*, "Neighborhood Greenways and Trail/Shared Use Path" (city guide).](https://streetsillustrated.seattle.gov/design-standards/bicycle/neighborhood-greenways)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Montgomery County, Maryland, *Complete Streets Design Guide* (2021), Figure 2-81, "Country Connectors," page 85 (county guide).](https://assets.montgomerycountymd.gov/files/dot-dte/resources/files/csdg/Montgomery-County-CSDG_Approved-2021.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Province of Utrecht, *Doorfietsroute Utrecht Lage Weide-Nieuwegein-Houten, Ontwerpnota VO* (2022), pages 8, 12 and 13, in Dutch.](https://geo.provincie-utrecht.nl/publiek/AGO/doorfietsroutes/Houten_LageWeide/Rapportage%20voorlopig%20ontwerp%20doorfietsroute%20Lage%20Weide-Nieuwegein-Houten.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Flanders, Agentschap Wegen en Verkeer, *Vademecum fietsvoorzieningen*, version 1.1 (2024), D.4 "Fietssnelwegen," in Dutch.](https://publicaties.vlaanderen.be/view-file/69560)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [Bavarian State Ministry of Housing, Building and Transport, "Radschnellwege," in German.](https://www.stmb.bayern.de/miniwebs/radverkehr/radschnellwege/index.php)
