---
title: Cul-de-sac
description: A short street that is a dead end for cars, with a walking and biking path through the end wherever there is somewhere to go.
patternId: LOC-CDS-03
status: situational
date: 2026-08-29
image: /patterns/loc-cds-03-cul-de-sac-2.png
llms: A short street that is a dead end for cars, with a walking and biking path through the end wherever there is somewhere to go. A new one is at most 500 ft long and serves about 25 homes, whichever comes first.
---

<script>
  import viewerData from '$lib/data/street-configs/loc-cds-03'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'Where it is allowed',
      cells: [
        { summary: 'Only where a through street doesn\'t fit.', content: ['Where land, water, rail or existing buildings rule out a through street, or where cars are kept out on purpose and walking and biking carry on.'] },
        { summary: 'State example: connect to neighbors.', content: ['Virginia: streets the state takes over have to connect to street ends left by neighboring developments.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['Its street design guide has no page on dead-end streets.'] },
        { summary: 'County code: only where a through street is blocked.', content: ['A county example, Clackamas County, Oregon: only where the land or what is already built prevents a through street.', { cite: 5 }] },
        { summary: 'City example: dead ends for cars, by plan.', content: ['A city example, Houten: each neighborhood is reached by car from one place on the ring road, while people walking and biking go straight across.', { cite: 6 }] },
      ],
    },
    {
      label: 'Length',
      cells: [
        { summary: '500 ft at most.', content: ['500 ft at most for a new one.'] },
        { summary: 'Model code: wider roads past 500 ft.', content: ['Model fire code, where adopted: a dead-end fire road can stay 20 ft wide up to 500 ft. From 501 to 750 ft it has to be 26 ft, and longer needs special approval.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['No length given.'] },
        { summary: 'Not specified.', content: ['Clackamas County\'s section on street connections gives no length.', { cite: 5 }] },
        { summary: 'Fire regions: 262 ft.', content: ['A regional example, the Brabant fire regions: a dead end with a turning place may be up to 80 m (262 ft) long, on a roadway at least 4.50 m (14.8 ft) wide.', { cite: 15 }] },
      ],
    },
    {
      label: 'Homes and traffic',
      cells: [
        { summary: 'About 25 homes.', content: ['About 25 homes, or about 250 vehicles a day.'] },
        { summary: 'State example: 250 vehicles a day.', content: ['New Jersey: 0 to 250 vehicles a day.', { cite: 2 }, ' The model fire code asks for a second way in above 30 one- or two-family homes, with an exception for homes with sprinklers.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['No number of homes given.'] },
        { summary: 'Not specified.', content: ['Clackamas County\'s section on street connections gives no number.', { cite: 5 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch limit was found.' }] },
      ],
    },
    {
      label: 'Turnaround',
      cells: [
        { summary: 'The smallest the fire department accepts.', content: ['The smallest shape the fire department accepts, needed on any dead end over 150 ft.'] },
        { summary: 'Model code: 96 ft circle or 120 ft hammerhead.', content: ['Model fire code, where adopted: beyond 150 ft, a 96 ft wide circle, a 120 ft hammerhead or a 60 ft "Y".', { cite: 1 }, ' New Jersey: a 40 ft turning radius.', { cite: 3 }] },
        { summary: 'Not specified.', content: ['No turnaround size given.'] },
        { summary: 'City guides: 70 ft circle.', content: ['City guide, Portland: a paved circle 70 ft across on streets of 300 ft or more, and typically 36 ft on shorter ones.', { cite: 7 }, ' City guide, Seattle: a 35 ft paved radius on a new street.', { cite: 14 }] },
        { summary: 'Fire regions: 10 m outer radius.', content: ['The Brabant fire regions set turning radii: at least 10 m (33 ft) outside, with 4.50 m (14.8 ft) of roadway. Drawn as a full circle, that is about 20 m (65.6 ft) across.', { cite: 15 }] },
      ],
    },
    {
      label: 'Path through the end',
      cells: [
        { summary: 'Always, where there is somewhere to go; 10 ft.', content: ['Always, where there is somewhere to go: another street, a school, a park, a shop or a bus stop. The path is 10 ft wide.'] },
        { summary: 'State example: a 10 ft easement.', content: ['New Jersey lets a town require a walkway easement at least 10 ft wide through blocks over 600 ft long.', { cite: 13 }, { note: ' That is land, not a paved width.' }] },
        { summary: 'Not specified.', content: ['No page on dead-end streets.'] },
        { summary: 'County code: 8 ft wide, every 330 ft at most.', content: ['A county example, Clackamas County, Oregon: an 8 ft hard surface on 15 ft of public land, straight, lit and visible, at most 330 ft apart, and reachable from dead ends.', { cite: 5 }] },
        { summary: 'City example: the direct route.', content: ['A city example, Houten: walking and biking get the quickest, most convenient routes between neighborhoods, and cars go around.', { cite: 6 }] },
      ],
    },
    {
      label: 'Parking',
      cells: [
        { summary: 'None in the turnaround.', content: ['None in the turnaround, so fire and garbage trucks can use it.'] },
        { summary: 'Not researched.', content: [{ note: 'No federal or state parking rule for turnarounds was read.' }] },
        { summary: 'Not specified.', content: ['No page on dead-end streets.'] },
        { summary: 'City guide: none.', content: ['City guide, Portland: no on-street parking in cul-de-sacs.', { cite: 7 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch rule was found.' }] },
      ],
    },
  ]
</script>

A short street that is a dead end for cars, with a walking and biking path through the end wherever there is somewhere to go.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" />

Compact is an edge case. Undeveloped, Rural, Urban, and Core are unlikely pairings.

</div>

:::warning
Cul-de-sac is Situational. It keeps through traffic off one street by making every car trip go around, and without a path through the end it does the same to people walking and biking. Denser places need the connection more.
:::

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
20 mph, designed and posted, as on the Local default.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle', 'vehicle', 'freight'] }]}>
The normal Local order without transit, since a dead-end street rarely carries a bus route.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

This table covers only what differs from [Default (Standard Local Street)](/patterns/local-streets/default/). The Complete Streets coalition publishes no dimensions, so that column uses city and county rules, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Cul-de-sac design guidance by source, from the Commonway System answer through model code and state examples, NACTO, city and county rules, and Dutch practice" />

## Design notes

Roadway, sidewalks, slowing features and driveways follow the [Default](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />.

### How long, and how many homes

A new cul-de-sac is at most 500 ft long and serves about 25 homes, whichever comes first.

- **500 ft** keeps the 20 ft roadway within the model fire code. Past that, the code asks for 26 ft.<Citation index={1} />
- **25 homes** is the Commonway System's own arithmetic: New Jersey's ceiling of 250 vehicles a day,<Citation index={2} /> at about 10 trips a home.

Longer ones that already exist can stay. Their first improvement is a path through the end.

### The path through

The path lets people walking and biking go on where cars stop. Make it 10 ft wide. Keep it straight, lit and in view of nearby homes, with a [Modal Filter](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> if cars might try it. Where streets don't connect, there should be a walking and biking link about every 330 ft.

An existing through street can become this pattern too, by closing one end to cars and leaving it open to everyone else.

### The turnaround

A circle big enough for a fire truck is a lot of paving. A hammerhead can use less, if the fire department and garbage service accept it. Planting in the middle of a circle has to leave their trucks room to turn.

In snowy places, plan where the snow goes. Rochester, Minnesota, which has 544 cul-de-sacs, calls them hard to plow, with little room to store snow.<Citation index={8} />

### What the evidence shows

- **Play:** in Melbourne, Australia, children aged 8 to 9 on cul-de-sacs had about 3.5 to 4 times the odds of playing in their own street (187 children).<Citation index={9} /> An Israeli study found that children in suburban cul-de-sac neighborhoods did not play outdoors more often than those in the inner city.<Citation index={10} />
- **Burglary:** one study of a large area found lower risk on cul-de-sacs, and higher risk on better-connected streets.<Citation index={11} /> A path through the end may give up some of that, which is why it should be overlooked and lit.
- **Crashes:** the record for whole neighborhoods is mixed. Across 24 California cities, more intersections in an area went with fewer crashes, but more connections between streets went with more.<Citation index={12} /> No study of single cul-de-sacs was found.

On a bridge, or where it passes under a rail viaduct, this pattern's sidewalks and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (the baseline for everything not covered here)
- [Grid](/patterns/network/grid/) <IdPill id="NET-GRD-01" /> (the connected network this pattern departs from)
- [Dendritic / Hierarchical](/patterns/network/dendritic-hierarchical/) <IdPill id="NET-DEN-02" /> (the network made of dead ends, acceptable only with walking and biking links)
- [Modal Filter / Point Closure](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> (closes one end to cars and keeps it open to everyone else)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [2021 Seattle Fire Code, Appendix D, table on dead-end fire roads and section on one- or two-family homes, which reprint the model International Fire Code with city changes.](https://seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf) The model code itself was not read, and the appendix applies only where a place adopts it.
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21 (September 2023 text), Section 5:21-4.19, daily traffic by street type.](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21-4.2, Table 4.3 (June 2007 supplement, from the New Jersey State Library).](https://dspace.njstatelib.org/server/api/core/bitstreams/4f5476ea-fc87-4f40-88cf-cef4ed65a4bd/content) The current edition's table was not read.
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Virginia, *Secondary Street Acceptance Requirements*, 24VAC30-92-60.](https://law.lis.virginia.gov/admincode/title24/agency30/chapter92/section60/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Clackamas County, Oregon, *Zoning and Development Ordinance*, Section 1007, "Roads and Connectivity."](https://www.clackamas.us/planning/zdo1007)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Hickman et al., "The discourse of cycling in Houten," *Journal of Urban Design* (2025), "Internal neighbourhood design," including interviews with the town's planners.](https://discovery.ucl.ac.uk/id/eprint/10203045/1/Hickman%20et%20al.%202025.%20The%20discourse%20of%20cycling%20in%20Houten.JUD.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation, *Development Review Manual: Creating Public Streets and Connections*, Table 3 (city guide).](https://www.portland.gov/transportation/documents/pbot-development-review-manual-creating-public-streets-and-connections/download)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [City of Rochester, Minnesota, "Snow and Ice Control."](https://www.rochestermn.gov/streets-parking-transit/winter-control-snow-removal/snow-ice-control/)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Veitch, Salmon and Ball, *International Journal of Behavioral Nutrition and Physical Activity* 7 (2010), article 11.](https://pubmed.ncbi.nlm.nih.gov/20181061/) Only the abstract was read.
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> ["Is the Grass Always Greener in Suburban Neighborhoods? Outdoors Play in Suburban and Inner-City Neighborhoods," a study in Rishon LeZion, Israel.](https://pmc.ncbi.nlm.nih.gov/articles/PMC5551197)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [Johnson and Bowers, "Permeability and Burglary Risk: Are Cul-de-Sacs Safer?," *Journal of Quantitative Criminology* 26 (2010), pages 89 to 111.](https://ojp.gov/ncjrs/virtual-library/abstracts/permeability-and-burglary-risk-are-cul-de-sacs-safer) Only the abstract was read.
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [Marshall and Garrick, "Does street network design affect traffic safety?," *Accident Analysis and Prevention* 43(3) (2011), pages 769 to 781, as summarized by the University of Notre Dame.](https://housingandcommunityregeneration.nd.edu/research/does-street-network-design-affect-traffic-safety/) The study itself was not read.
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21 (September 2023 text), Table 4.3 with note e, Illustration 1 and Sections 5:21-4.5(f) and 4.20.](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Streets Illustrated*, "Turn Arounds and Cul-de-Sacs," Figure F (city guide).](https://streetsillustrated.seattle.gov/design-standards/roadway-construction/turn-arounds-and-cul-de-sacs/)
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [Veiligheidsregio Brabant-Noord, Midden- en West-Brabant and Brabant-Zuidoost, *Beleidsregels Bereikbaarheid en Bluswatervoorziening* (January 2016), sections 2.3 and 2.5.3 (in Dutch).](https://lokaleregelgeving.overheid.nl/CVDR673032/1)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 120, residential street profile (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [City of Vancouver, Washington, Fire Marshal's Office, standard plan F-503.2.4, "Fire Apparatus Turn-Arounds."](https://www.cityofvancouver.us/wp-content/uploads/2023/06/turnarounddetail8-18-05.pdf) It cites the 2003 model fire code and may have been replaced.
