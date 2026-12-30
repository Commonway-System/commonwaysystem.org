---
title: Pedestrian Street
description: A Local street kept for people walking, with no general traffic. Deliveries come at set hours, and emergency vehicles can always get in.
patternId: LOC-PED-09
status: situational
date: 2026-08-29
image: /patterns/loc-ped-09-pedestrian-only-street-plaza.png
llms: A Local street kept for people walking, with no general traffic. Deliveries come at set hours, and emergency vehicles can always get in. Marked Situational, and tried for at least one season before it becomes permanent.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/loc-ped-09'

  const guidanceRows = [
    {
      label: 'Where it fits',
      cells: [
        { summary: 'Streets already full of people walking.', content: ['Streets that already draw many people on foot, with homes, jobs, students or visitors close by and someone to run the street. Not a rescue for an empty main street.'] },
        { summary: 'Not researched.', content: [{ note: 'No federal guidance on where to use one was looked at.' }] },
        { summary: 'Often better kept as a shared street.', content: ['Notes that many US pedestrian malls of the 1960s to 1980s failed. Its shared commercial street keeps slow car access and set loading hours instead.', { cite: 1 }] },
        { summary: 'City guide: consider a shared street.', content: ['City guide, New York: consider a shared street instead where many people walk, few cars pass and cars aren\'t needed in the daytime.', { cite: 2 }] },
        { summary: 'City example: common, but can be empty at night.', content: ['City practice, Amsterdam: car-free shopping streets are an accepted type, but can be dead and feel unsafe in the evening.', { cite: 3 }] },
      ],
    },
    {
      label: 'Trial closure',
      cells: [
        { summary: 'At least one season before it becomes permanent.', content: ['At least one season, including part of the slow season. Newly built streets are exempt.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Test with car-free hours first.', content: ['Test with car-free hours or temporary materials first.', { cite: 1 }, ' A pedestrian street is one of its types of temporary closure.', { cite: 4 }] },
        { summary: 'City program: closures on a schedule.', content: ['City program, New York: partners apply to run full closures on set days and hours.', { cite: 5 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'Allowed outside busy hours, slowly.', content: ['Allowed outside busy hours, slowly and giving way to people walking. At busy times, people walk their bikes. A main bike route goes on a parallel street with its own lanes.'] },
        { summary: 'Signs can bar bikes, or exempt them.', content: ['The federal sign manual sets no rule on whether to allow bikes. It has a No Bicycles sign for streets that exclude them,', { cite: 6 }, ' and an EXCEPT BICYCLES plaque for streets that let them in.', { cite: 7 }] },
        { summary: 'Bikes give way; a main route needs its own bikeway.', content: ['In shared spaces bikes give way to people walking, and a major bike route needs its own detectable bikeway.', { cite: 8 }] },
        { summary: 'Not researched.', content: [{ note: 'No city guide on this point was read.' }] },
        { summary: 'City example: no riding 11:00 to 18:00 on the busiest streets.', content: ['City example, Gouda: riders are guests across the whole area. On the busiest shopping streets, riding is barred from 11:00 to 18:00.', { cite: 9 }] },
      ],
    },
    {
      label: 'Deliveries and other vehicles',
      cells: [
        { summary: 'Deliveries at set hours, at walking pace.', content: ['Deliveries early in the day, at walking pace. Emergency vehicles at any time. Accessible drop-off and parking on every cross street.'] },
        { summary: 'ROAD CLOSED signs allow for authorized vehicles.', content: ['The federal ROAD CLOSED sign is for roads closed to all but authorized vehicles.', { cite: 7 }] },
        { summary: 'Loading in the morning and evening.', content: ['Loading in the morning and evening of a closure day.', { cite: 4 }] },
        { summary: 'City program: emergency lane always clear.', content: ['City program, New York: a full closure keeps an emergency lane clear at all times.', { cite: 5 }] },
        { summary: 'City example: 5:00 to 11:00 and 18:00 to 20:00.', content: ['City example, Gouda: loading from 5:00 to 11:00 and 18:00 to 20:00, with an earlier morning end on some days from April to October.', { cite: 9 }] },
      ],
    },
    {
      label: 'Clear space and accessibility',
      cells: [
        { summary: '20 ft for fire trucks; a 6 ft path along the buildings.', content: ['20 ft kept clear for fire trucks and deliveries, and a clear path at least 6 ft wide along the buildings with an edge people can feel and see.'] },
        { summary: '4 ft minimum route; warning strips at crossings.', content: ['PROWAG: a clear route at least 48 in wide, warning strips where a level walkway meets a crosswalk, and at least 5% of tables accessible.', { cite: 10 }, ' FHWA suggests a 6 ft path on shared streets.', { cite: 11 }] },
        { summary: 'Edges people can detect.', content: ['Shared spaces need detectable edges for blind people.', { cite: 8 }] },
        { summary: 'City guides: 14 to 20 ft clear.', content: ['City guide, San Diego: at least 20 ft unobstructed for fire access.', { cite: 12 }, ' City guide, San Francisco: a 14 ft clear path, which may bend, through a permanently closed street.', { cite: 22 }, ' City guide, Seattle: a 6 ft walking path on each side of a curbless street.', { cite: 21 }, ' County guide, Montgomery County, Maryland: a walking path of 10 ft, and 6 ft at least, on each side of a curbless street.', { cite: 13 }] },
        { summary: 'City example: 4 m (13.1 ft) clear.', content: ['City example, Utrecht: shop displays are allowed in the city center pedestrian area only where 4 m (13.1 ft) stays clear, with a display zone 0.5 m (1.6 ft) deep at the shopfront.', { cite: 23 }] },
      ],
    },
  ]
</script>

A Local street kept for people walking, with no general traffic. Deliveries come at set hours, and emergency vehicles can always get in. A street is a way through, lined with doors; a place to stay is a [Plaza](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" />.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Compact fits mainly in college and visitor towns. Undeveloped, Rural, and Suburban are unlikely pairings.

</div>

:::warning
Pedestrian Street carries Situational status. Many American pedestrian malls failed and were reopened to cars. It works where many people already walk and someone runs the street, and it needs a trial first.
:::

## Modal hierarchy

<SpeedModalHierarchyCard>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle'] }]}>
Bicycle ranks second, outside busy hours. There is no speed limit to post, because general traffic is excluded. Delivery and emergency vehicles that are let in go at walking pace, except in an emergency.
</ModalHierarchySection>
</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first: it is the answer. The other columns show the sources behind it, with city and county examples labeled as such.

<GuidanceTable rows={guidanceRows} caption="Pedestrian Street design guidance by source, from the Commonway System answer through federal guidance, NACTO, city guides and programs, and Dutch practice" />

## Design notes

### The American record

Many American pedestrian malls failed. The American Planning Association counted some 200 built since the late 1960s and about 30 still open in 2008.<Citation index={14} /> Counts differ with the definition: a 2020 study lists 140 built from 1959 to 1985.<Citation index={15} />

The ones that lasted tend to be in mild climates, near universities and in growing cities.<Citation index={15} /> A second study adds population density, tourism, nearby beaches and sunny days.<Citation index={16} /> The 2020 study's author argues that many failed because cities built them to save shops, without asking whether the place suited them.<Citation index={15} />

### Try it first

A trial closure of at least one season comes before a permanent one, and includes part of the slow season. Before and during it, the town measures people walking, shop sales, deliveries and traffic on nearby streets. Newly built streets are exempt.

### Someone has to run it

A Pedestrian Street needs a named operator with a yearly budget before it is built. Church Street Marketplace in Burlington, Vermont, cost about $1 million a year in 2018 for its four blocks, paid mostly by fees on the street's businesses. That covers a staff of five, events, snow and trash.<Citation index={17} />

### Deliveries and access

Cross streets stay open. In Burlington they give delivery vehicles a way in, which the planning association calls vital to a pedestrian mall.<Citation index={14} /> They also hold the accessible parking and drop-off, because people who can't walk far lose the door-to-door ride when a street closes. No standard for the distance was found.

The closure points at each end follow the same rules as on [Festival Street](/patterns/local-streets/festival-street/) <IdPill id="LOC-FES-08" />, and the findable walking path the same rules as on [Living Street](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" />.

### Biking

The town sets the busy hours and posts them at the entrances. Anyone using a bike or trike as a mobility aid may ride at any time.

A study filmed riders in three English town centers. As crowds grew, more people got off and the rest slowed down, though a small group, mostly young men, kept riding fast. Most of the 300 people interviewed on foot said bikes didn't bother them, yet at two of the three sites most still wanted bikes kept out for part of the day.<Citation index={18} /> The authors warn that police records may miss many crashes between walkers and riders.<Citation index={18} />

### Shop sales

Closing a street doesn't reliably raise sales. A study of card spending in Madrid, Barcelona and Valencia found no overall effect. In Valencia, restaurants and cafes gained where there were already many of them and lost where there were few.<Citation index={19} />

No crash study of a permanent pedestrian street was found.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its walking space and its closure to cars continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Festival Street](/patterns/local-streets/festival-street/) <IdPill id="LOC-FES-08" /> (closes for events only)
- [Living Street / Woonerf](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> (keeps a little slow traffic)
- [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> (the usual answer for a shopping street)
- [Plaza / Parklet](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" /> (a place to stay, not a way through)
- [Modal Filter / Point Closure](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> (blocks cars at one point)

</div>

## Getting there: Retrofit path options

[Superblock retrofit](/retrofits/network/superblock-retrofit/) <IdPill id="RFT-NET-02" /> applies *within* a multi-block area; this is one of the two typical results for its interior streets.

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, "Commercial Shared Street," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/streets/commercial-shared-street/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [New York City DOT, *Street Design Manual*, "Shared Street" (city guide).](https://www.nycstreetdesign.info/geometry/shared-street)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Amsterdam, *Puccinimethode: Handboek Rood*, version 4 (2024), PDF pages 32 to 35 (in Dutch).](https://openresearch.amsterdam/image/2024/5/7/puccinimethode_handboek_rood_i.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, "Temporary Street Closures," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/interim-design-strategies/temporary-street-closures/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [New York City DOT, "Open Streets" (city program).](https://www.nyc.gov/html/dot/html/pedestrians/openstreets.shtml)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9B.08, "Selective Exclusion Signs," and Section 2B.63, "ROAD CLOSED Sign."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.63, "ROAD CLOSED Sign," and Section 9B.02, "EXCEPT BICYCLES Regulatory Plaque."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [NACTO, "Shared Spaces," *Urban Bikeway Design Guide*, 3rd Edition (2025).](https://nacto.org/publication/urban-bikeway-design-guide/bikeways-on-low-speed-low-volume-streets/shared-spaces/)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [City of Gouda, traffic decision on the city center pedestrian area, *Gemeenteblad* 2025, no. 137536 (in Dutch).](https://zoek.officielebekendmakingen.nl/gmb-2025-137536.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R205.2 (detectable warnings), Section R209.4 (tables) and Section R302.2 (clear width).](https://www.access-board.gov/prowag/complete.html)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [FHWA, *Accessible Shared Streets*, FHWA-HEP-17-096 (2017): curbless and shared streets (PDF pages 6 to 7), detectable edges (pages 14 to 21), comfort zones and gateways (pages 24 to 30).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/accessible_shared_streets/fhwahep17096.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [City of San Diego, *Street Design Manual*, Chapter 5, fire access.](https://sandiego.gov/sites/default/files/2024-12/sdmu-ch5.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Montgomery County Planning (Maryland), *Curbless & Shared Streets Design Guide* (October 2024): street types and widths (PDF pages 29 to 37) and emergency access (pages 56 to 57).](https://montgomeryplanning.org/wp-content/uploads/2024/10/241022_Shared-Streets_Final.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [American Planning Association, Great Places in America: Church Street Marketplace, Burlington, Vermont (2008).](https://planning.org/greatplaces/spaces/2008/churchstreetmarketplace.htm)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [Amos, "Understanding the Legacy of Pedestrian Malls," *Journal of the American Planning Association* 86(1) (2020).](https://ideas.repec.org/a/taf/rjpaxx/v86y2020i1p11-24.html) Only the abstract was read.
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Matuke, Schmidt and Li, "The rise and fall of the American pedestrian mall," *Journal of Urbanism* 14(2) (2021).](https://ideas.repec.org/a/taf/rjouxx/v14y2021i2p129-144.html) Only the abstract was read.
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [Katie Jickling, on the Church Street Marketplace budget and fees, *Seven Days* (November 21, 2018).](https://www.sevendaysvt.com/news/marketplace-futures-how-burlington-aims-to-reorganize-downtown-23424679)
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [Transport Research Laboratory, *Cycling in vehicle restricted areas*, TRL583 (2003), PDF pages 5, 7, 11 to 12 and 16.](https://www.trl.co.uk/uploads/trl/documents/TRL583.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="evidence" /> [Yoshimura et al., "Street pedestrianization in urban districts," *Cities* (2022), authors' copy, PDF pages 11 to 13.](https://senseable.mit.edu/papers/pdf/20211028_Yoshimura-etal_StreetPedestrianization_Cities.pdf)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [New Jersey DOT and Pennsylvania DOT, *Smart Transportation Guidebook* (March 2008), PDF page 46 (main street dimensions).](https://nj.gov/transportation/community/mobility/pdf/smarttransportationguidebook2008.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="precedent" /> [City of Seattle, *Streets Illustrated*, Section 2.17, "Curbless Deviations" (city guide).](https://streetsillustrated.seattle.gov/street-type-standards/curbless-deviations/)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [City of San Francisco, *Better Streets Plan* (2010), "Pedestrian-Only Streets," printed page 168 (PDF page 182).](https://archives.sfplanning.org/BetterStreets/docs/Better-Streets-Plan_Final-Adopted-10-7-2010.pdf)
23. <span id="ref-23"></span><EvidenceChip tier="legal" /> [City of Utrecht, *Nadere regel uitstallingen*, in force April 1, 2024, Article 1 (display zone) and Article 4 (clear space) (in Dutch).](https://lokaleregelgeving.overheid.nl/CVDR702126/1)
