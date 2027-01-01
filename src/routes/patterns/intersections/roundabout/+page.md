---
title: Roundabout (Single / Multi-Lane)
description: A circular intersection where drivers slow down, yield on the way in and travel one way around a center island. It is the default where two Collector or Arterial streets meet.
patternId: INT-RAB-01
status: recommended
date: 2026-08-29
image: /patterns/int-rab-01-roundabout-2.png
llms: A circular intersection where drivers slow down, yield on the way in and travel one way around a center island. It is the default where two Collector or Arterial streets meet, with one lane as the normal form (up to about 25,000 vehicles a day entering) and a raised crossing on every leg.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-rab-01'

  const guidanceRows = [
    {
      label: 'Where to use it',
      cells: [
        { summary: 'The default where two Collector or Arterial streets meet.', content: ['The starting choice wherever a Collector or Arterial meets another Collector or Arterial. The exceptions are listed under Design notes.'] },
        { summary: 'An alternative to weigh before a signal.', content: ['The federal manual lists a roundabout among the alternatives to consider before a signal.', { cite: 18 }, ' State example, Washington: roundabouts are the preferred control on state highways.', { cite: 22 }] },
        { summary: 'Desirable on bikeways; not close to signals.', content: ['Desirable on bikeways. Not close to a signal, where waiting traffic can back up into the circle.', { cite: 9 }] },
        { summary: 'Not specified.', content: ['Not specified in the city and county guides read.', { cite: 10 }] },
        { summary: 'Preferred where two distributor roads meet.', content: ['The preferred form where 30 km/h (19 mph) distributor roads meet each other or a 50 km/h (31 mph) one. A priority junction or signals come after it.', { cite: 11 }] },
      ],
    },
    {
      label: 'Lanes and daily traffic',
      cells: [
        { summary: 'One lane, up to about 25,000 vehicles a day entering.', content: ['One lane. Two or more need written reasons. Above 25,000 vehicles a day, a new or rebuilt meeting of two Arterials starts from a ', { href: '/patterns/intersections/turbo-roundabout/', label: 'Turbo-Roundabout' }, '.'] },
        { summary: 'State examples: one lane up to 25,000; two lanes up to 45,000.', content: ['State examples, Wisconsin and Minnesota: a one-lane roundabout with four legs up to about 25,000 vehicles a day, and two lanes up to about 45,000.', { cite: 6 }, { cite: 7 }, ' These are planning figures. Close to the line, a detailed study decides.'] },
        { summary: 'One lane, even where forecasts suggest more.', content: ['Prefer one lane even where forecasts suggest more. Many oversized roundabouts were later made smaller.', { cite: 9 }] },
        { summary: 'Not specified.', content: ['Not specified in the city and county guides read.', { cite: 10 }] },
        { summary: 'Not specified.', content: ['Not specified in the guide for 30 km/h distributor roads.', { cite: 11 }] },
      ],
    },
    {
      label: 'Distance across the whole circle',
      cells: [
        { summary: 'As small as the vehicles that really use it allow.', content: ['No single number. The smallest size that lets buses through in the lane and semis through with the trailer on the apron.'] },
        { summary: 'State examples: about 80 to 165 ft for one lane.', content: ['State examples for one lane: Washington 80 to 150 ft,', { cite: 5 }, ' Wisconsin 120 to 160 ft', { cite: 6 }, ' and Minnesota 130 to 165 ft.', { cite: 7 }, ' For two lanes, Minnesota gives 150 to 200 ft.', { cite: 7 }] },
        { summary: '65 to 120 ft for one lane; more for large trucks.', content: ['65 to 120 ft for one lane, where large vehicles only go straight through. 90 to 120 ft for city buses and 120 to 180 ft for large semis.', { cite: 9 }] },
        { summary: 'Not specified.', content: ['Not specified in the city and county guides read.', { cite: 10 }] },
        { summary: 'At least about 105 ft, for the safety of people biking.', content: ['A radius of at least 16 m, or about 105 ft across, because larger ones had fewer bike crashes.', { cite: 12 }, { note: ' From a 2019 CROW memo about priority for people biking.' }] },
      ],
    },
    {
      label: 'Large trucks',
      cells: [
        { summary: 'Cab in the lane, trailer on a 12 ft apron.', content: ['A semi\'s cab stays in the lane and its trailer may roll over a truck apron about 12 ft wide and 3 in high. Buses, delivery trucks and garbage trucks clear without it.'] },
        { summary: 'Same practice across the United States.', content: ['The national guide calls this common practice, and says buses shouldn\'t need the apron.', { cite: 1 }, ' State examples: at least 12 ft wide in Wisconsin,', { cite: 6 }, ' 3 in high in Washington.', { cite: 5 }] },
        { summary: 'Size by truck: 120 to 180 ft across for large semis.', content: ['Gives overall sizes by truck type, up to 180 ft across for the largest semis with one lane.', { cite: 9 }, { note: ' Its apron details were not read.' }] },
        { summary: 'Not specified.', content: ['The county guide lists truck aprons as a way to slow drivers, without dimensions.', { cite: 10 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch apron dimensions were found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'Crossings for people walking',
      cells: [
        { summary: 'Raised on every leg, with a refuge island.', content: ['Raised on every leg, at every roundabout. The refuge island is at least 8 ft wide, or 10 ft where a main bike route crosses. With two or more lanes, each crossing is raised and has a flashing beacon and a refuge island, all three. Never a red light.'] },
        { summary: 'Extra treatment only where a crossing has two or more lanes.', content: ['The accessibility guideline asks for a raised crossing, a flashing beacon, a hybrid beacon or a signal on any part of a crossing with two or more lanes.', { cite: 17 }, ' The national guide lists raised crossings as an option on any leg.', { cite: 1 }] },
        { summary: 'Raised crossings preferred on right-turn bypasses.', content: ['Raised crossings are preferred where a right-turn lane bypasses the circle.', { cite: 9 }, { note: ' The rest of its crossing advice was not read.' }] },
        { summary: 'County guide: raised crossings and tactile guidance.', content: ['County guide, Montgomery County, Maryland: slow drivers with raised crossings and similar measures, consider flashing beacons, mark the way to each crossing with ribbed paving, and involve people with vision disabilities in the design.', { cite: 10 }] },
        { summary: 'The same priority rule as for biking.', content: ['People walking and biking always get the same rule at one roundabout: either both go first or neither does.', { cite: 12 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'A separate one-way path around the circle, or an underpass.', content: ['Under the roundabout first, a bike bridge second, and a separate one-way path around it third. Never a bike lane in the circle.'] },
        { summary: 'No bike lanes in the circle.', content: ['The federal manual bars bike lanes in the circle of a roundabout, and allows separated lanes outside it.', { cite: 18 }] },
        { summary: 'Protected bike lanes around it.', content: ['Roundabouts should typically have protected bike lanes.', { cite: 9 }] },
        { summary: 'Not specified.', content: ['Not specified in the city and county guides read.', { cite: 10 }] },
        { summary: 'A separate one-way path, not a lane in the circle.', content: ['The figures compare 0.56 bike crashes per roundabout with a separate path and 0.77 with a lane in the circle, from 2015 to 2018. Two-way paths are advised against.', { cite: 12 }] },
      ],
    },
    {
      label: 'Who goes first where a bike path crosses a leg',
      cells: [
        { summary: 'In town, drivers yield. Outside town, riders yield.', content: ['In town, drivers yield, at a raised crossing about 20 ft from the circle. Outside town, riders yield, about 33 ft out, with a refuge island.'] },
        { summary: 'Crossing at least 20 ft from the circle.', content: ['Crosswalks and bike crossings sit at least 20 ft from the circle.', { cite: 18 }, ' Who yields depends on state law.'] },
        { summary: 'Not researched.', content: [{ note: 'This part of its roundabout page was not read.' }] },
        { summary: 'Not specified.', content: ['Not specified in the city and county guides read.', { cite: 10 }] },
        { summary: 'Riders first in town, though it had more crashes.', content: ['Riders usually have priority in town, with the crossing no more than 5 to 6 m (16 to 20 ft) out.', { cite: 12 }, ' Belgian guidance, from Flanders: riders first in town, and outside town riders yield about 10 m (33 ft) out.', { cite: 13 }] },
      ],
    },
  ]
</script>

A circular intersection where drivers slow down, yield on the way in and travel one way around a center island. It is the default where two Collector or Arterial streets meet.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Rural is an edge case. Undeveloped is an unlikely pairing.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. The Complete Streets column uses city and county guides, because the coalition publishes no dimensions.

<GuidanceTable rows={guidanceRows} caption="Roundabout design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, city and county guides, and Dutch practice" />

## Design notes

### Why it is the default

A roundabout makes every driver slow down, and it removes the left turns across traffic that cause head-on and side crashes at speed.<Citation index={1} /> Across 44 studies, replacing another kind of intersection with a roundabout cut fatal crashes by about 65% and injury crashes by about 40%.<Citation index={3} /> At 24 American intersections, injury crashes fell 76%.<Citation index={2} />

Those gains are in injuries, not in all crashes. At 56 Wisconsin roundabouts, fatal and injury crashes fell 41% with one lane and 26% with more lanes, but total crashes rose 4% and 37%.<Citation index={4} />

### Where it is not the default

- **Transit or rail through the middle.** Where a line runs through the intersection in its own lanes or tracks, use a [signal](/patterns/intersections/signal/).
- **An all-way stop that already works well.** Leave it alone unless the site gives a reason to change it.
- **A tight downtown corner** on a [Downtown Thoroughfare](/patterns/collectors/downtown-thoroughfare/), where even a mini-roundabout won't fit. Use a [protected intersection](/patterns/intersections/protected-intersection/) with a signal.
- **Coordinated signals on a major Arterial**, meaning more than 25,000 vehicles a day through the intersection. They may stay, rebuilt as protected intersections. Coordinated signals on a Collector or smaller Arterial are not an exception and should probably become roundabouts.

Local streets follow other rules. A Local street meeting a Collector gets a [continuous sidewalk](/patterns/intersections/continuous-sidewalk/) or a raised crossing. Where two Local streets meet, see [Neighborhood Traffic Circle / Mini-Roundabout](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/).

### The 25,000 line

This counts all vehicles entering from every leg in a day, at an intersection with four legs.<Citation index={8} /> With three legs, the limit is about three-quarters of that.<Citation index={1} /> The extra traffic in a forecast may never arrive, so the national guide suggests considering one lane first, with room to add another later.<Citation index={1} />

More than one lane makes crossing harder. In Minnesota, crashes involving people walking or biking averaged 0.047 a year at each one-lane roundabout, 0.115 at each larger one and 0.118 at each city signal. The study didn't adjust for how many people walked or biked.<Citation index={15} /> The national guide says it is not yet possible to tell whether roundabouts are safer for people walking or biking than other intersections.<Citation index={1} />

### Raised crossings on every leg

This is the Commonway System's own rule. On main bus and fire routes, the raised crossing is a long flat table with a top at least 24 ft long. On main fire routes, the fire department has to agree.

FHWA generally avoids raised crossings on truck routes, emergency routes and arterials.<Citation index={19} /> The best-known injury figure for them, 30% fewer injury crashes, comes from two-lane local streets.<Citation index={20} />

Raising a crossing doesn't by itself solve access for blind people, who listen for gaps in traffic that a roundabout makes hard to hear. At two one-lane roundabouts in North Carolina, a trained guide had to step in on 1.0% and 3.9% of crossings by blind participants.<Citation index={16} /> A strip of planting or other edge between the sidewalk and the circle leads people to the crossing.<Citation index={17} />

### Biking around it

The first choice is a bike path under the roundabout, with the roadway raised and the path lowered so both share the change in height. A bike bridge is second. Outside city centers, these come first wherever a bikeway meets an intersection above 25,000 vehicles a day. Every other roundabout gets a separate one-way path around the circle, as do big ones where neither fits and all those in city centers.

Roundabouts can be worse for biking. At 95 in Flanders, Belgium, injury crashes involving bikes rose 29% overall and 48% in built-up areas. An earlier Flemish study had found injury crashes for everyone down 34%.<Citation index={14} />

Giving riders priority has a cost too. In Dutch towns, roundabouts with a separate path averaged 0.73 bike crashes per site over four years where riders had priority and 0.18 where they yielded. Those figures aren't adjusted for traffic.<Citation index={12} /> The Commonway System still gives riders priority in town, at raised crossings, to keep biking direct. Signs and markings must match state law.

## Freight-priority streets

On an [Industrial Collector](/patterns/collectors/industrial-collector/) or other truck street, the center island gets a truck apron: a low, sloped ring that a trailer can roll over.

- About 12 ft wide and 3 in high, in a contrasting color, built for heavy wheels.<Citation index={5} /><Citation index={6} />
- Buses, delivery trucks and garbage trucks get around without touching it.
- The fire department checks the design.

Size the circle for trucks that really use the street, from vehicle counts. Larger intersections tend to have more crashes, confuse more drivers, take more land and make crossings longer.<Citation index={21} />

## Related patterns

<div class="cw-links">

- [Turbo-Roundabout](/patterns/intersections/turbo-roundabout/) <IdPill id="INT-TRB-02" /> (the better form where one lane isn't enough, because drivers don't change lanes inside the circle)
- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (the last resort, and never combined with a roundabout)
- [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> (what every signal that stays should become)
- [Neighborhood Traffic Circle / Mini-Roundabout](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) <IdPill id="ELM-NTC-46" /> (the smaller forms, for slower streets)
- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (part of the crossing on each leg)
- [Industrial Collector](/patterns/collectors/industrial-collector/) <IdPill id="COL-IND-03" /> (a truck street that relies on the apron rules above)
- [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" /> (roundabouts on a street with side lanes are untested)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Signal-to-roundabout conversion](/retrofits/intersection/signal-to-roundabout-conversion/) <IdPill id="RFT-INT-01" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Transportation Research Board, *Guide for Roundabouts*, NCHRP Research Report 1043 (2023), Sections 7.2, 8.6.1, 9.7.1, 10.4 and 10.8. Supersedes NCHRP Report 672.](https://www.nationalacademies.org/publications/27069)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Retting, R. et al., "Crash and injury reduction following installation of roundabouts in the United States," *American Journal of Public Health* (2001).](https://www.iihs.org/topics/bibliography/ref/1248) Only the abstract was read.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Elvik, R., "Road safety effects of roundabouts: A meta-analysis" (2017), in the CMF Clearinghouse.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=510) Only the abstract was read.
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [University of Wisconsin TOPS Laboratory, *Safety Evaluation of Wisconsin Roundabouts: Phase 3*, Executive Summary (2016).](https://topslab.wisc.edu/wp-content/uploads/2021/12/Safety-Evaluation-of-Wisconsin-Roundabouts-Phase-3-Executive-Summary.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1320, "Roundabouts" (November 2026).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1320.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Wisconsin Department of Transportation, *Facilities Development Manual*, FDM 11-26, "Roundabouts," Table 8.1 for daily traffic.](https://wisconsindot.gov/rdwy/fdm/fd-11-26.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Minnesota Department of Transportation, *Roundabout Design and Selection Guide*, 2026RIC07 (2026), Table 1.](https://mdl.mndot.gov/_flysystem/fedora/2026-03/2026RIC07.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Missouri Department of Transportation, *Engineering Policy Guide*, 905.3, "Transportation Impact Analysis" (the same planning figures, stated as total daily traffic entering from all legs).](https://epg.modot.org/index.php/905.3_Transportation_Impact_Analysis)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Bikeway Design Guide*, "Roundabouts and Circular Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/roundabouts-and-circular-intersections/)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [Montgomery County (Maryland) Department of Transportation, *Accessible Design Guide*, Section 11.3.2.](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (2023), Table 3 (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [CROW, memo on priority for people biking at roundabouts (December 9, 2019), published by the Dutch government (in Dutch).](https://zoek.officielebekendmakingen.nl/blg-916940.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Flemish Agency for Roads and Traffic, *Vademecum fietsvoorzieningen*, Section 4.6.4 (2017, in Dutch).](https://wegenenverkeer.be/sites/default/files/uploads/documenten/bijlage%205%20PN%20vademecum%20fietsvoorzieningen.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Daniels, S. et al., on converting intersections to roundabouts and the effect on injury crashes involving bikes (Hasselt University, Belgium), World Road Congress, Paris (2007).](https://proceedings-paris2007.piarc.org/ressources/files/3/IP121-Daniels-E.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [Wagner, M. et al., *Traffic Safety Evaluation of Pedestrians and Bicyclists at Roundabouts in Minnesota*, Minnesota Department of Transportation, Report 2023-36 (October 2023), Table 3.9.](https://www.lrl.mn.gov/docs/2026/other/260542.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Schroeder, B. et al., "Working Concept of Accessibility: Performance Measures for Usability of Crosswalks by Pedestrians with Vision Impairments," *Transportation Research Record* 2140 (2010).](https://pmc.ncbi.nlm.nih.gov/articles/PMC2906779)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R306.4.](https://www.access-board.gov/prowag/complete.html)
18. <span id="ref-18"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 3C.09, 4B.03 and 9E.05.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072 (2018), pages 19 and 20.](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf)
20. <span id="ref-20"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, countermeasure 137, "Install raised pedestrian crosswalks" (Elvik and Vaa, 2004).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=137) The original study was not read.
21. <span id="ref-21"></span><EvidenceChip tier="legal" /> [Wisconsin Department of Transportation, *Facilities Development Manual*, FDM 11-25, on the costs of larger intersections.](https://wisconsindot.gov/rdwy/fdm/fd-11-25.pdf)
22. <span id="ref-22"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1300, "Intersection Control Evaluation," Section 1300.05.](https://wsdot.wa.gov/publications/manuals/fulltext/m22-01/1300.pdf)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [Montgomery County (Maryland) Planning Department and Department of Transportation, *Complete Streets Design Guide*, Version 1.2 (2024), Chapter 6.](https://montgomeryplanning.org/wp-content/uploads/2024/05/Montgomery-County-Complete-Streets-Design-Guide_v1.2.pdf)
