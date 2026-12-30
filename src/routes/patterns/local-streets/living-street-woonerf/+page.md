---
title: Living Street / Woonerf
description: A quiet Local street, usually without curbs, where people walking, biking and driving share one space and drivers are guests who go 10 mph or less and give way.
patternId: LOC-LSW-06
ratings:
  - status: recommended
    where: on quiet home streets
  - status: situational
    where: on busy shopping streets
date: 2026-08-29
image: /patterns/loc-lsw-06-living-street-woonerf.png
llms: A quiet Local street, usually without curbs, where people walking, biking and driving share one space and drivers are guests who go 10 mph or less and give way. Up to 1,000 vehicles a day.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/loc-lsw-06'

  const guidanceRows = [
    {
      label: 'Speed',
      cells: [
        { summary: '10 mph.', content: ['10 mph, designed and posted. A finished street passes when 85 of 100 drivers go 15 mph or slower.'] },
        { summary: '5 to 15 mph. Washington State allows a 10 mph limit.', content: ['FHWA: shared streets are generally designed for 5 to 15 mph.', { cite: 1 }, ' State example, Washington: since 2025, a city may set 10 mph on a street it has designated as shared.', { cite: 2 }] },
        { summary: '10 mph or less.', content: ['Typically 10 mph or less, and as low as 5.', { cite: 3 }] },
        { summary: 'County and city guides: 5 mph.', content: ['County guide, Montgomery County, Maryland: a 5 mph target, though state law allows no posted limit below 15.', { cite: 4 }, ' City guide, New York: drivers are encouraged to go 5 mph.', { cite: 5 }] },
        { summary: '15 km/h (9 mph), by law.', content: ['15 km/h (9 mph) is the legal limit inside a signed erf, the Dutch term for this kind of street.', { cite: 6 }] },
      ],
    },
    {
      label: 'Traffic volume',
      cells: [
        { summary: 'Up to 1,000 vehicles a day.', content: ['1,000 vehicles a day at most. Through traffic is taken off the street before the curbs are.'] },
        { summary: 'Low, with no number.', content: ['FHWA calls low volumes essential and gives no number.', { cite: 1 }] },
        { summary: '1,000 a day, 60 in the peak hour.', content: ['1,000 vehicles a day or fewer, and 60 or fewer in the peak hour.', { cite: 3 }] },
        { summary: 'City study: about 1,000 to 1,500 a day.', content: ['City study, Minneapolis: under 100 cars an hour, or roughly 1,000 to 1,500 a day. It allows 2,000 to 3,000 where very many people walk.', { cite: 7 }] },
        { summary: 'No through car traffic.', content: ['City practice, Amsterdam: no through car traffic.', { cite: 8 }, { note: ' No national number was found.' }] },
      ],
    },
    {
      label: 'Shared space',
      cells: [
        { summary: 'One undivided space, at least 12 ft clear.', content: ['One undivided space with no lanes and no center line. At least 12 ft stays clear along the whole street, with open areas of 20 by 50 ft for fire crews.'] },
        { summary: 'Not specified. State example: 16 ft lane.', content: ['FHWA\'s guide describes the shared zone and gives no width.', { cite: 1 }, ' State example, New Jersey: its neighborhood street, not a shared one, has a 16 ft traveled way between two 7 ft parking lanes.', { cite: 17 }] },
        { summary: 'Drawn at 20 to 22 ft in a 30 ft street.', content: ['Its drawings show a 20 ft shared way on a home street', { cite: 9 }, ' and 22 ft on a shopping street,', { cite: 10 }, ' both in a 30 ft right of way.'] },
        { summary: 'County guide: 18 ft two-way, 12 ft one-way.', content: ['County guide, Montgomery County, Maryland: 18 ft by default and 16 ft at least for two-way traffic, 12 ft for one-way.', { cite: 4 }, ' City guide, Seattle: an 11 ft travel lane between two 7 ft flex zones on a curbless neighborhood street.', { cite: 18 }] },
        { summary: 'City examples: a 15.7 ft road in one project.', content: ['City practice, Amsterdam: the type suits streets over 18 m (59 ft) from building to building. Lanes under 8 m (26 ft) are treated as alleys.', { cite: 8 }, ' City project, Waddinxveen (2024): a 15.7 ft (4.80 m) shared road in a street 39 ft (11.95 m) wide.', { cite: 19 }] },
      ],
    },
    {
      label: 'Walking path along the buildings',
      cells: [
        { summary: 'At least 6 ft on each side, wherever it fits.', content: ['Straight, clear and at least 6 ft wide on each side, with an edge people can feel and see. Nothing is parked or placed in it.'] },
        { summary: 'At least 6 ft.', content: ['FHWA: a walking-only "comfort zone" at least 6 ft wide, straight and without barriers, on both sides where space allows.', { cite: 1 }] },
        { summary: 'Optional, 3 to 5 ft.', content: ['An optional clear path of 3 to 5 ft, discouraged on narrow shared streets.', { cite: 9 }, ' Edges should be detectable for blind people.', { cite: 3 }] },
        { summary: 'County guide: 8 ft, 6 ft at least.', content: ['County guide, Montgomery County, Maryland: 8 ft by default and 6 ft at least, on each side.', { cite: 4 }] },
        { summary: 'People may walk anywhere.', content: ['By law, people may walk across the full width of an erf.', { cite: 6 }, { note: ' No Dutch rule for a separate path was found.' }, ' One city project, Waddinxveen, draws a 6.4 ft (1.95 m) walking strip along one side, with no detectable edge.', { cite: 19 }] },
      ],
    },
    {
      label: 'Slowing features',
      cells: [
        { summary: 'About every 100 ft.', content: ['A bend, narrowing or raised surface about every 100 ft, and a clear entrance at each end.'] },
        { summary: 'Entrances, raised crossings, narrowing.', content: ['FHWA: gateways at the ends, with surface changes, raised crossings and trees or posts that narrow the view.', { cite: 1 }] },
        { summary: 'Bends made with planting and parking.', content: ['Alternating planting and parking to make drivers weave.', { cite: 9 }] },
        { summary: 'County guide: shifts and bends; few posts.', content: ['County guide, Montgomery County, Maryland: slight sideways shifts and bends. Posts are discouraged, because they divide people into separate areas and can hurt someone who hits one.', { cite: 4 }] },
        { summary: 'City example: no long straights; about 50 m.', content: ['City practice, Amsterdam: the driving line weaves, with straight stretches of about 50 m (164 ft).', { cite: 8 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'Shares the space and gives way to people walking.', content: ['No separate bike lane. People biking share the space and give way to people walking. A main bike route goes on another street.'] },
        { summary: 'State example: bikes yield to walkers, drivers to both.', content: ['State example, Washington: on a shared street, drivers yield to people walking and biking, and people biking yield to people walking.', { cite: 2 }] },
        { summary: 'Bikes yield; a main route needs its own bikeway.', content: ['Bikes yield to people walking and drivers yield to everyone. A major bike route needs its own detectable bikeway.', { cite: 3 }] },
        { summary: 'City guide: not on a main bike route.', content: ['City guide, New York: for streets that are not major through routes for drivers or people biking.', { cite: 5 }] },
        { summary: 'The 9 mph limit covers bikes too.', content: ['The 15 km/h (9 mph) limit applies to drivers, a word that in Dutch traffic law covers everyone except people walking.', { cite: 6 }] },
      ],
    },
    {
      label: 'Parking',
      cells: [
        { summary: 'Marked bays only, never in the walking path.', content: ['Only in marked bays, outside the walking path. Bays that switch sides help make the bends.'] },
        { summary: 'Set apart by an edge people can detect.', content: ['FHWA: parking is set off from walking space by a detectable edge, with room to use a wheelchair ramp.', { cite: 1 }] },
        { summary: 'Alternating bays that make bends.', content: ['Parking alternates with planting to form bends.', { cite: 9 }] },
        { summary: 'County guide: one side at a time.', content: ['County guide, Montgomery County, Maryland: 7 ft bays, 13 ft for accessible spaces, on one side at a time.', { cite: 4 }] },
        { summary: 'Marked places only, by law.', content: ['Motor vehicles may park only in places marked for it.', { cite: 6 }] },
      ],
    },
  ]
</script>

A quiet Local street, usually without curbs, where people walking, biking and driving share one space. Drivers are guests: they go 10 mph or less and give way to people on foot or bike. The layout holds them to it, not signs alone.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case. Undeveloped and Rural are unlikely pairings.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[10]}>
10 mph, half the usual Local limit, because people walking and biking share the same space as cars.

Where state law doesn't allow a 10 mph limit, design the street for 10 mph anyway, post the lowest limit the law allows, add an advisory sign showing 10 mph, and ask the state to allow the lower limit.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle', 'vehicle', 'transit', 'freight'] }]}>
Vehicle ranks third as a guest: drivers yield to people on foot or bike.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first: it is the answer. The other columns show the sources behind it, with city and county guides labeled as such.

<GuidanceTable rows={guidanceRows} caption="Living Street design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, city and county guides, and Dutch practice" />

## Design notes

The idea has several names. *Woonerf* is Dutch, and Britain built "home zones." NACTO has a Residential Shared Street<Citation index={9} /> and a Commercial Shared Street.<Citation index={10} /> American planners were writing about adapting it to suburbs by 1995.<Citation index={11} />

### Home streets and shopping streets

The pattern is recommended on quiet home streets and situational on busy shopping streets. In 2018 the UK government asked towns to pause new curbless schemes where many people and vehicles mix, such as main shopping streets. It left out streets in new residential areas and existing home streets with very little traffic.<Citation index={12} />

A shopping street with more than 1,000 vehicles a day keeps its curbs as a [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" />, or closes to cars as a [Pedestrian Street](/patterns/local-streets/pedestrian-plaza/) <IdPill id="LOC-PED-09" />.

### Slowing drivers

Paving alone doesn't do it. In seven English home zones, average speeds fell from 19.2 to 14.5 mph, and the share of drivers above 20 mph fell from 42% to 12%. The streets with a fully shared surface averaged about 9 to 14 mph. Special "max speed 10" signs made little difference.<Citation index={13} />

That is why slowing features come about every 100 ft, closer than on other Local streets. The spacing is the Commonway System's own, and tighter than Amsterdam's. So is the speed test in the table; a street that fails gets more slowing features, not just signs. See [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> for raised features.

### A path blind people can find

A curb tells a blind person where the cars are. Without one, a person can walk into the driving area by mistake. In a 2010 UK survey of 500 people with sight loss, 7% of those who had used a shared surface reported an incident there and 42% a near miss.<Citation index={14} />

So a Living Street needs a findable walking path along the buildings on each side, wherever it fits. FHWA's guide covers how to make one:<Citation index={1} />

- **Edge:** a surface or planting that differs from the path in both feel and color. FHWA found the ribbed pattern used on one US street was not reliably detectable.
- **Bumpy warning strips:** only where a crossing meets the driving area, never as a guide along the path.
- **Ends:** where the shared space meets an ordinary street, a warning strip lines up with a marked crosswalk.

PROWAG, the federal accessibility guideline, also calls for warning strips where a level walkway meets a crosswalk.<Citation index={15} /> See [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" />.

Where the path doesn't fit, the street needs even less traffic, lower speeds and clearly marked ends.

### Where curbless streets belong

Curbless streets are only for places built for them: Living Street, Festival Street, Pedestrian Street, plazas and Alley. Each needs a clear walking path along the buildings with an edge people can feel and see. An Alley is the exception: it relies on very low speed and little traffic.

### Entrances

Drivers should know at once that they have entered a different kind of street. Where a Living Street meets a Collector, a [Continuous Sidewalk](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> across its mouth does this.

### Fire access

A Living Street may use 12 ft clear, instead of the usual 20 ft, if it has open areas of 20 by 50 ft where crews can work. The fire department agrees in writing every time. This rests on one source, Montgomery County, Maryland;<Citation index={4} /> no second one has been found yet. The normal rule is on [Default](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />.

### What the evidence shows

- **Crashes:** thin and mixed. English home zones had 29% fewer crashes in one simple before-and-after count. It covered only 140 crashes and didn't correct for streets being picked because of bad crash records.<Citation index={16} /> A review of 18 shared spaces, mostly Dutch and British, found crash rates neither consistently higher nor lower than on ordinary streets.<Citation index={14} />
- **Too much traffic:** on one US street that stayed fairly busy after conversion, most people on foot avoided the shared part.<Citation index={1} />
- **Dutch experience:** Amsterdam calls the results very mixed and says the idea has largely been dropped as a way to lay out whole districts.<Citation index={8} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its shared space, walking path and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (the ordinary Local street, with sidewalks)
- [Yield Street](/patterns/local-streets/yield-street/) <IdPill id="LOC-YLD-07" /> (keeps curbs and sidewalks; drivers give way to each other)
- [Festival Street](/patterns/local-streets/festival-street/) <IdPill id="LOC-FES-08" /> (often curbless too, but an ordinary street between events)
- [Pedestrian Street](/patterns/local-streets/pedestrian-plaza/) <IdPill id="LOC-PED-09" /> (no general traffic at all)
- [Alley](/patterns/local-streets/alley/) <IdPill id="LOC-ALY-02" /> (also shared, but built for service)

</div>

## Getting there: Retrofit path options

[Superblock retrofit](/retrofits/network/superblock-retrofit/) <IdPill id="RFT-NET-02" /> applies *within* a multi-block area; this is one of the two typical results for its interior streets.

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FHWA, *Accessible Shared Streets*, FHWA-HEP-17-096 (2017): curbless and shared streets (PDF pages 6 to 7), detectable edges (pages 14 to 21), comfort zones and gateways (pages 24 to 30).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/accessible_shared_streets/fhwahep17096.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Washington State, Engrossed Senate Bill 5595, Chapter 300, Laws of 2025, "Shared Streets."](https://lawfilesext.leg.wa.gov/biennium/2025-26/Htm/Bills/Session%20Laws/Senate/5595.SL.htm)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, "Shared Spaces," *Urban Bikeway Design Guide*, 3rd Edition (2025).](https://nacto.org/publication/urban-bikeway-design-guide/bikeways-on-low-speed-low-volume-streets/shared-spaces/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Montgomery County Planning (Maryland), *Curbless & Shared Streets Design Guide* (October 2024): street types and widths (PDF pages 29 to 37) and emergency access (pages 56 to 57).](https://montgomeryplanning.org/wp-content/uploads/2024/10/241022_Shared-Streets_Final.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [New York City DOT, *Street Design Manual*, "Shared Street" (city guide).](https://www.nycstreetdesign.info/geometry/shared-street)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Netherlands, *Reglement verkeersregels en verkeerstekens 1990* (traffic rules, in Dutch), Article 1 and Articles 44 to 46.](https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0004825/2026-07-01_0/xml/BWBR0004825_2026-07-01_0.xml)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Shared Streets Study*, traffic volume (PDF page 9).](https://www.minneapolismn.gov/media/-www-content-assets/documents/Shared-Streets-Study.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [City of Amsterdam, *Puccinimethode: Handboek Rood*, version 4 (2024), PDF pages 32 to 35 (in Dutch).](https://openresearch.amsterdam/image/2024/5/7/puccinimethode_handboek_rood_i.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, "Residential Shared Street," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/streets/residential-shared-street/)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [NACTO, "Commercial Shared Street," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/streets/commercial-shared-street/)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [Ben-Joseph, E. (1995), "Changing the Residential Street Scene: Adapting the Shared Street (Woonerf) Concept to the Suburban Environment," *Journal of the American Planning Association* 61(4).](https://www.tandfonline.com/doi/abs/10.1080/01944369508975661) The paper could not be opened. It is listed for its subject only.
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [UK ministers' letter to local authorities on shared space (September 28, 2018).](https://assets.publishing.service.gov.uk/media/5bc7398de5274a36388e6f27/ministerial-letter-about-shared_space.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [Transport Research Laboratory, *Pilot home zone schemes: summary of the schemes*, TRL654 (2006), PDF pages 7 to 8 and 63 to 64.](https://www.trl.co.uk/uploads/trl/documents/TRL654.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Transport Scotland, *Inclusive Design in Town Centres and Busy Street Areas*, Appendix A, literature review.](https://www.transport.gov.scot/publication/inclusive-design-in-town-centres-and-busy-street-areas/appendix-a-literature-review/) It reports the review of 18 shared spaces (Edquist and Corben, 2012) and the 2010 survey. The originals were not read.
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R205.2.2, "Blended Transitions."](https://www.access-board.gov/prowag/complete.html)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, "Implement home zone design in residential neighborhoods," from Biddulph (2010).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=2836) The original study was not read.
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21-4.2, Table 4.3 (text through September 2023), PDF pages 55 to 56.](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [City of Seattle, *Streets Illustrated*, Section 2.17, "Curbless Deviations," neighborhood curbless graphic (city guide).](https://streetsillustrated.seattle.gov/street-type-standards/curbless-deviations/)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [Gemeente Waddinxveen, *Reconstructie Otto-erf en Woubrechterf*, cross-sections, sheet 13, cross-section 7 (January 12, 2024, in Dutch).](https://www.tenderned.nl/papi/tenderned-rs-tns/v2/publicaties/332237/documenten/10365895/content)
