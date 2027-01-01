---
title: Shared-Use Path
description: A short, local path away from the roadway, shared by people walking and biking as equals, that links streets, schools, parks and stops.
patternId: LOC-SUP-13
status: recommended
date: 2026-08-31
image: /patterns/loc-sup-13-shared-use-path-2.png
llms: A short, local path away from the roadway, shared by people walking and biking as equals, that links streets, schools, parks and stops. It is 10 ft wide, or 12 ft where busy, and splits walkers from riders above 300 people in the busiest hour.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedModalHierarchyCard } from '$lib/theme/components'

  import viewerData from '$lib/data/street-configs/loc-sup-13'

  const guidanceRows = [
    {
      label: 'Width',
      cells: [
        { summary: '10 ft; 12 ft where busy.', content: ['10 ft for a short local link and 12 ft where it is busy. 8 ft only for a short, tight spot.'] },
        { summary: 'FHWA: 10 to 12 ft. Washington State: 12, at least 10.', content: ['FHWA\'s small-town guide: 10 to 12 ft, 12 to 14 ft for heavy use, and 8 ft only where traffic is low or for short lengths.', { cite: 1 }, ' Washington State: 12 ft desirable and 10 ft at least.', { cite: 2 }] },
        { summary: 'At least 10 ft at low use, wider with more bikes.', content: ['At least 10 ft for about 25 people walking and up to 75 biking an hour. By bikes in the busiest hour: 11 ft for 50, 15 ft for up to 400, 20 ft above that.', { cite: 3 }] },
        { summary: 'City guides: 10 to 12 ft, up to 14.', content: ['City guide, San Diego: 12 ft preferred and 10 ft where use is low, with 2 ft shoulders.', { cite: 12 }, ' City guide, Minneapolis: 10 to 12 ft preferred.', { cite: 4 }, ' City guide, Seattle: 12 to 14 ft where use is high and 30% or more of people are walking.', { cite: 5 }] },
        { summary: 'One city design: 11.5 ft.', content: ['Alphen aan den Rijn drew an 11.5 ft (3.50 m) two-way path with 3.3 ft (1.00 m) verges.', { cite: 13 }, ' A Dutch note says a bike path that a few people walk on should be wider, and that how much wider still needs research.', { cite: 6 }] },
      ],
    },
    {
      label: 'When to split walkers from riders',
      cells: [
        { summary: 'Above 300 people in the busiest hour.', content: ['Above 300 people in the busiest hour, or about 200 where half or more are walking.'] },
        { summary: 'No number.', content: ['Washington State widens the path beyond 12 ft where many people walk and bike.', { cite: 2 }, ' No number for splitting was found.'] },
        { summary: 'Where 30% or more are walking.', content: ['Where 30% or more of users walk, on commuter routes, or where many older people, children or disabled people are expected.', { cite: 3 }] },
        { summary: 'City guide: consider above 300 an hour.', content: ['City guide, Seattle: consider splitting above 300 people in the busiest hour, after crashes, or where sight lines are poor.', { cite: 5 }] },
        { summary: 'In town, always a separate footway.', content: ['A Dutch note advises a footway beside every bike path inside towns.', { cite: 6 }] },
      ],
    },
    {
      label: 'Width once split',
      cells: [
        { summary: 'Walking 6 ft, biking 10 ft.', content: ['At least 6 ft for walking and 10 ft for biking, with an edge between them that people can feel and see.'] },
        { summary: '4 ft floor for walking.', content: ['No split widths were found. Nothing may narrow the walking route below 4 ft.', { cite: 7 }] },
        { summary: 'Edge that can be felt.', content: ['Walkers and riders are separated by an edge that can be felt.', { cite: 3 }, { note: ' No split walking width was found.' }] },
        { summary: 'City guide: walking 6 to 8 ft, biking 10 ft.', content: ['City guide, Seattle: at least 6 ft for walking, 8 ft where very many people walk, and at least 10 ft for biking, with strips that can be felt between them.', { cite: 5 }] },
        { summary: 'Not specified.', content: ['The Dutch note gives no width for the footway.', { cite: 6 }] },
      ],
    },
    {
      label: 'Path design speed',
      cells: [
        { summary: '15 mph at most; 10 in parks and near schools.', content: ['15 mph at most. 10 mph through parks, near playgrounds and schools, and before crossings. Gentle curves do the slowing, never speed bumps. No motor vehicle speed applies.'] },
        { summary: 'Washington State: 15 mph or lower in town.', content: ['Washington State: 15 mph or lower in towns and cities, and on busy paths. 10 mph in parks. No speed bumps to slow bikes.', { cite: 2 }] },
        { summary: 'No path speed found.', content: [{ note: 'No design speed for shared paths was found.' }] },
        { summary: 'No figure found.', content: [{ note: 'No path speed was found in the city guides read.' }] },
        { summary: 'No speed bumps.', content: ['The Dutch note advises against speed bumps on bike paths. It gives no speed.', { cite: 6 }] },
      ],
    },
    {
      label: 'Clear space beside and above',
      cells: [
        { summary: '2 ft each side, 10 ft overhead.', content: ['2 ft clear on each side, beyond the paved width, and 10 ft overhead.'] },
        { summary: '2 ft each side; 10 ft overhead.', content: ['FHWA\'s small-town guide: 2 ft on each side.', { cite: 1 }, ' Washington State: 10 ft of clear height.', { cite: 2 }] },
        { summary: '2 ft; 1 ft where tight.', content: ['2 ft clear of objects, or 1 ft where space is tight.', { cite: 3 }] },
        { summary: 'City guide: 2 ft.', content: ['City guide, Minneapolis: 2 ft on each side.', { cite: 4 }] },
        { summary: 'One city design: 3.3 ft verges.', content: ['Alphen aan den Rijn drew 3.3 ft (1.00 m) of clear verge beside its path.', { cite: 13 }, { note: ' No height clearance was taken from the Dutch sources read.' }] },
      ],
    },
    {
      label: 'Where links are needed',
      cells: [
        { summary: 'About every 330 ft where streets don\'t connect.', content: ['About every 330 ft where streets don\'t connect.'] },
        { summary: 'Oregon county: every 330 ft, 8 ft wide.', content: ['Clackamas County, Oregon: where links are required, no more than 330 ft apart, each with an 8 ft hard surface in 15 ft of public land.', { cite: 8 }] },
        { summary: 'Not specified.', content: ['The page on paths gives no spacing.', { cite: 3 }] },
        { summary: 'City rule: every 330 ft.', content: ['City rule, Portland: walking and biking links no more than 330 ft apart where a street isn\'t possible.', { cite: 9 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch spacing for short links was looked up.' }] },
      ],
    },
    {
      label: 'Lighting and hours',
      cells: [
        { summary: 'Lit, and open at all hours.', content: ['Lit and open at all hours, with a named owner before it opens.'] },
        { summary: 'By expected night use. Oregon county: lit.', content: ['Washington State: by how many people use it at night.', { cite: 2 }, ' Clackamas County, Oregon: links are lit, and who owns and maintains them is settled before approval.', { cite: 8 }] },
        { summary: 'Lit, and open 24 hours.', content: ['All paths are lit. A path counts as part of the bike network only if it is open 24 hours a day.', { cite: 3 }] },
        { summary: 'No figure found.', content: [{ note: 'No lighting rule for paths was taken from the city guides read.' }] },
        { summary: 'Lighting guides riders in the dark.', content: ['The Dutch note treats lighting as a way to guide riders in the dark.', { cite: 6 }] },
      ],
    },
  ]
</script>

A short, local path away from the roadway, shared by people walking and biking as equals, that links streets, schools, parks and stops.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Undeveloped and Rural contexts are unlikely to carry a purpose-built shared-use path.

</div>

## Modal hierarchy

<SpeedModalHierarchyCard>
<ModalHierarchySection classification="local" rows={[{ tiers: [['pedestrian', 'bicycle']] }]}>
People walking and biking come first together, with no ranking between them. Being equal doesn't mean sharing one strip at any volume: busy paths are split. No posted motor vehicle speed applies here, but the path still has a design speed: 15 mph at most, and 10 mph through parks, near playgrounds and schools, and before crossings. The 15, and the 10 in parks, come from Washington State;<Citation index={2} /> the other 10 mph places are the Commonway System's own choice.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column is the answer. The others show what it was built from. The Complete Streets coalition publishes no dimensions, so that column uses city guides and rules, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Shared-Use Path design guidance by source, from the Commonway System answer through federal and state baseline, NACTO, Complete Streets with city guides, and Dutch practice" />

## Design notes

This is the short local version of a path. A longer route that is a destination in itself is a [Multi-Use Trail / Greenway](/patterns/collectors/multi-use-trail-greenway/) <IdPill id="COL-MUT-06" />.

### Where it belongs

Its most useful job is a shortcut where streets don't connect, such as through the end of a cul-de-sac or between a neighborhood and a school. The target is a link about every 330 ft, the figure Portland uses.<Citation index={9} />

A two-way path fits in three places:

- in its own land, away from a road
- beside a rural road outside towns, with planned crossings at both ends
- in town, beside a road with no driveways and few cross streets, such as along a river, park or campus, with every crossing set back and raised

Beside a street full of driveways, a path like this is discouraged. Sidewalks and one-way protected bike lanes do that job. For the distance between a path and a road, see [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" />.

### Width

| Situation | Paved width |
| --- | --- |
| Short local link | 10 ft |
| Busy path | 12 ft |
| Short, tight spot | 8 ft |
| Split path | 6 ft for walking, 10 ft for biking |

NACTO is stricter in one place. It calls paths under 11 ft inadequate, though it accepts 10 ft at low use.<Citation index={3} />

### Splitting walkers from riders

Above 300 people in the busiest hour, give walkers and riders their own space. That number is Seattle's, where it is a point to consider splitting.<Citation index={5} /> Where half or more of the people are walking, split at about 200, which is the Commonway System's own estimate. The same numbers apply to a Multi-Use Trail.

Separate them with a planted strip, or a small sloped drop with the bike side lower. Where both must be level, use a ribbed strip in a contrasting color, never the bumpy domes that mark a street crossing. Paint alone isn't enough: in a German study of 371 km (231 miles) of paths, those split only by a change of surface had the worst crash rates, worse than shared paths. The rates came from only 55 crashes on 16 km, so this is a hint, not proof.<Citation index={10} />

### Ends and crossings

- **Crossings:** each one suits the street's speed, lanes and traffic. See [Midblock Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" />.
- **Keeping cars out:** posts are a last resort, because riders hit them. Washington State prefers to split the path around a small island at the entrance.<Citation index={2} /> If posts are needed, use one or three, never two; see [Bollard](/patterns/elements/bollard/) <IdPill id="ELM-BOL-25" />.
- **Slowing bikes:** curves before a crossing, never speed bumps.

### Accessibility

The whole width of the path counts as the walking route, so it has to be firm, smooth and clear from edge to edge. Along a street, the slope is 5% at most, or as steep as the street itself.<Citation index={7} /> PROWAG is law today for transit stops and federal property, not yet for ordinary streets.

### Surface

Use ordinary asphalt or concrete. Paving that lets water through is left out because it makes the ride bumpy. Put a bench about every 330 ft on longer paths; see [Bench](/patterns/elements/bench/) <IdPill id="ELM-BCH-31" />.

### Evidence

The safety evidence for shared paths is weak. In a study of 690 injured riders in Toronto and Vancouver, paved shared paths looked slightly safer than a major street with parked cars, but the difference could be chance. Protected bike lanes did far better, at about one-ninth the risk of that street.<Citation index={11} /> No crash study of short local links was found.

On a bridge, or where it passes under a rail viaduct, this pattern carries through: the path keeps its full width, plus the clear space on each side. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Multi-Use Trail / Greenway](/patterns/collectors/multi-use-trail-greenway/) <IdPill id="COL-MUT-06" /> (longer, and a destination in itself)
- [Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> (a bike route on the street instead of off it)
- [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" /> (a path beside a road)
- [Cul-de-sac](/patterns/local-streets/cul-de-sac/) <IdPill id="LOC-CDS-03" /> (where a path through the end matters most)
- [Dendritic / Hierarchical](/patterns/network/dendritic-hierarchical/) <IdPill id="NET-DEN-02" /> (the street layout that needs these links most)

</div>

## Getting there: Retrofit path options

[Barrier-crossing / network reconnection retrofit](/retrofits/network/barrier-crossing-network-reconnection-retrofit/) <IdPill id="RFT-NET-03" /> commonly takes this form where it crosses a highway, rail line, or disconnected cul-de-sac pattern. A [Freeway cap](/retrofits/network/freeway-cap/) <IdPill id="RFT-NET-04" /> often carries one across a freeway at ground level.

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), PDF pages 67 to 71, "Shared Use Path."](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1515, "Shared-Use Paths" (November 2026): 1515.04 (design speed, width, clearances), 1515.05 (crossings), 1515.07 (lighting) and 1515.08 (posts and islands).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1515.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Paths."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/paths/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Shared Use Paths" (city guide).](https://sdg.minneapolismn.gov/design-guidance-bikeways-shared-use-paths.html)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [City of Seattle, *Streets Illustrated*, "Neighborhood Greenways and Trail/Shared Use Path" (city guide).](https://streetsillustrated.seattle.gov/design-standards/bicycle/neighborhood-greenways)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CROW-Fietsberaad, *Ontwerpaanbevelingen fietspad van de toekomst*, discussion note (2021), hosted by the Fietsersbond, PDF pages 18 to 19 (footways and lighting) and 22 (posts), in Dutch.](https://files.fietsersbond.nl/wp-content/uploads/sites/30/2021/08/23202054/5.5.-Discussienotitie-Ontwerpaanbevelingen-fietspad-van-de-toekomst-versie-1.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R302.2.2 (shared use path width and obstructions) and R302.4 (grade).](https://www.access-board.gov/prowag/complete.html)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Clackamas County, Oregon, *Zoning and Development Ordinance*, Section 1007.04, "Accessways."](https://www.clackamas.us/planning/zdo1007)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [City of Portland, Oregon, TRN 1.09, *Design Standards for Public Streets*, "Connectivity."](https://www.portland.gov/policies/transportation/streets-sidewalks/trn-109-design-standards-public-streets)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [J. Gerlach, University of Wuppertal, lecture slides 23 to 25, reporting crash research on 371 km of paths (2019), in German.](https://transzent.uni-wuppertal.de/fileadmin/transzent/Fuss_Rad_gem_Norbahntr_Ger.pdf) The original study was not read.
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [K. Teschke et al., "Route Infrastructure and the Risk of Injuries to Bicyclists: A Case-Crossover Study," *American Journal of Public Health* 102, no. 12 (2012), Table 3.](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333/)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [City of San Diego, *Street Design Manual* (2024), Chapter 4.2.1, "Class I Multi-use Paths/Shared-use Facilities," Tables 4-1 and 4-2 (city guide).](https://sandiego.gov/sites/default/files/2024-12/sdmu-ch4.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Gemeente Alphen aan den Rijn, *VO Ontwerpnotitie Ziendeweg* (August 9, 2021), PDF page 7, section DP-6, preliminary design, in Dutch.](https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2024-21830/1/bijlage/exb-2024-21830.pdf)
