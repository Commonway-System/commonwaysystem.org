---
title: "Restricted Crossing U-Turn (RCUT)"
description: "An intersection on a divided highway where side road drivers can't go straight across or turn left: they turn right, then make a U-turn through an opening in the median."
patternId: INT-RCU-13
status: situational
date: 2026-09-03
image: /patterns/int-rcu-13-restricted-crossing-u-turn.png
llms: "An intersection on a divided highway where side road drivers can't go straight across or turn left: they turn right, then make a U-turn through an opening in the median. Also called a J-turn or superstreet. Only for existing divided roads, with written reasons why a roundabout won't work; the strong crash results are for rural sites without signals."
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-rcu-13'

  const guidanceRows = [
    {
      label: 'Where it fits',
      cells: [
        { summary: 'Only on an existing wide, divided road.', content: ['A retrofit of a road that is already wide and divided, with written reasons why a roundabout won\'t work. Not where many people cross on foot or by bike. See ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, '.'] },
        { summary: 'Divided highways with light side road traffic.', content: ['High-speed divided highways where the side road brings less than about a fifth of the traffic.', { cite: 1 }, ' Texas adds rural four-lane highways, and says it may not suit a side road with many left turns or a spot with several private driveways.', { cite: 2 }] },
        { summary: 'Compact intersections; one-lane roundabouts preferred.', content: ['Intersections as compact as possible.', { cite: 3 }, ' A one-lane roundabout is preferred even where forecasts suggest more lanes.', { cite: 4 }, ' The pages read don\'t cover this design.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide doesn\'t cover this design.', { cite: 5 }] },
        { summary: 'Roundabout between main streets; no connection on through roads.', content: ['A roundabout is preferred where two distributor roads meet, then a priority intersection or a signal.', { cite: 6 }, ' A 1997 study for regional through roads would instead replace a street-level junction with a crossing over or under and no connection, for people walking and biking and for farm traffic.', { cite: 17 }, ' Neither covers this design.'] },
      ],
    },
    {
      label: 'Road and median width',
      cells: [
        { summary: 'No widening.', content: ['No widening of the road or the median, and no new through lanes.'] },
        { summary: 'Median typically 40 to 70 ft.', content: ['A median 40 to 70 ft wide lets large trucks turn. A narrower one needs a paved bulb on the far side, called a loon.', { cite: 1 }] },
        { summary: 'Change signal timing before widening.', content: ['Limit turn lanes, use signal timing instead of widening, and design with induced demand in mind.', { cite: 3 }] },
        { summary: 'City guide, Detroit: smaller intersections.', content: ['Detroit: design features that make intersections smaller, to keep speeds safe.', { cite: 5 }] },
        { summary: 'City example, Utrecht: weigh each lane against crossing.', content: ['When Utrecht sets the number of waiting lanes, how easily people walking and biking can cross is part of the decision.', { cite: 7 }] },
      ],
    },
    {
      label: 'Traffic signals',
      cells: [
        { summary: 'Written reasons first, then a short cycle that serves walking.', content: ['A version with signals needs the same written reasons as any signal. It then runs as a protected intersection: a walk phase every cycle, 60 to 90 second cycles, a head start for people walking, and sound and vibration. See ', { href: '/patterns/intersections/signal/', label: 'Signal' }, '.'] },
        { summary: 'Two phases; each direction runs on its own.', content: ['Where signals are needed they have two phases, and each direction of the main road is timed separately.', { cite: 1 }] },
        { summary: '60 to 90 second cycles.', content: ['Cycles of 60 to 90 seconds. Cycles of 120 seconds or more make waits worse.', { cite: 8 }, { cite: 9 }] },
        { summary: 'City guide, Detroit: 30 second wait at most.', content: ['Detroit: people walking wait 30 seconds or less, walk phases come up without a button, and walkers get a 3 to 7 second head start.', { cite: 5 }] },
        { summary: 'City example, Utrecht: a signal or a roundabout.', content: ['On main distributor roads, intersections get a signal or a roundabout.', { cite: 7 }] },
      ],
    },
    {
      label: 'Crossing on foot',
      cells: [
        { summary: 'An underpass beside the side road.', content: ['At 40 mph or more a crossing needs a red light, a roundabout or an underpass, so these roads get an underpass beside the side road. On a slower road, a straight crossing with a refuge island at least 8 ft wide may do. See ', { href: '/patterns/intersections/midblock-crossing/', label: 'Midblock Crossing' }, '.'] },
        { summary: 'Usually one long diagonal.', content: ['The usual crossing is a diagonal through the median, longer than an ordinary one, and it links only one pair of opposite corners.', { cite: 1 }, ' Texas says the design suits places where few people cross the main road.', { cite: 2 }] },
        { summary: 'Islands 8 to 10 ft wide; nobody stranded.', content: ['Islands 8 to 10 ft wide by preference and 6 ft at least.', { cite: 10 }, ' Signals timed so that people don\'t get stuck in the median.', { cite: 8 }] },
        { summary: 'City guide, Detroit: islands 8 to 10 ft wide.', content: ['Detroit: islands wherever there is more than one lane each way or a crossing over 40 ft long. They are 6 ft wide at least, and 8 to 10 ft for comfort.', { cite: 5 }] },
        { summary: 'Zebra crossing with a raised table or an island.', content: ['Zebra crossings are preferred, with a raised table or an island so people can cross in two steps. The guide covers 30 km/h (19 mph) main streets, not fast divided roads.', { cite: 6 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'A separate way under the road.', content: ['Riders crossing the main road share the underpass with people walking. They are never sent into the U-turn opening. See ', { href: '/patterns/intersections/grade-separated-walk-bike-crossing/', label: 'Grade-Separated Walk and Bike Crossing' }, '.'] },
        { summary: 'Cross as a pedestrian.', content: ['Texas prefers that side road riders cross as people walking do.', { cite: 2 }, ' North Carolina designed a 10 ft shared path through the median at one site.', { cite: 1 }] },
        { summary: 'A protected or dedicated intersection.', content: ['Protected or dedicated intersections at every major intersection with signals on a bike route.', { cite: 11 }] },
        { summary: 'City guide, Detroit: corner islands or two-step turn boxes.', content: ['Detroit: a protected intersection with corner islands. Where that can\'t be built, two-stage turn boxes.', { cite: 5 }] },
        { summary: 'City example, Utrecht: the bike path gets its own signal.', content: ['Where a signal controls the crossing of a main road, the bike paths are signalized too.', { cite: 7 }] },
      ],
    },
  ]
</script>

An intersection on a divided highway where side road drivers can't go straight across or turn left: they turn right, then make a U-turn through an opening in the median. Also called a J-turn, a superstreet or a reduced conflict intersection.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" />

Suburban is an edge case, where few people walk. Compact, Urban, and Core are unlikely pairings.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. NACTO, city and Dutch sources rarely cover this design, so most of their cells give their general rule for big intersections.

<GuidanceTable rows={guidanceRows} caption="Restricted Crossing U-Turn design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, a city guide, and Dutch practice" />

## Design notes

### What it is for

It takes away the most dangerous move on a divided highway: crossing all the lanes at once from a side road. Drivers look at traffic from one direction at a time.<Citation index={12} /> That helps everyone, and long trucks most, because the median of an ordinary highway often has no room for them to wait.<Citation index={12} />

FHWA gives a second reason: moving more cars. Its simulations showed 15 to 30% more traffic getting through when side road traffic was light.<Citation index={1} /> The Commonway System counts added capacity as a cost, not a benefit. See [Induced Demand](/guide/induced-demand/).

### When it is allowed

A [roundabout](/patterns/intersections/roundabout/) is the default where bigger roads meet. This design is an exception to it, and only when all of these are true. The list is the Commonway System's own rule:

- The road already exists, and is already wide and divided.
- The written reasons show why a roundabout won't work there.
- Nothing is widened to fit it.
- Few people cross on foot or by bike.
- If it has traffic signals, the reasons any [signal](/patterns/intersections/signal/) needs are written down too.

A fast four-lane rural highway with a record of side road crashes is where this may be the practical fix.

### Typical dimensions

| Part | Dimension |
| --- | --- |
| Side road to U-turn opening | 400 to 800 ft<Citation index={2} />; Minnesota's range from 350 to 2,100 ft<Citation index={13} /> |
| Median, for large trucks to turn | 40 to 70 ft, or narrower with a loon<Citation index={1} /> |
| Extra travel for side road drivers | About 1 minute, measured in Maryland<Citation index={14} /> |

### What the evidence shows

The strong results are for rural sites without signals.

- **Minnesota:** at 25 sites, crashes that killed or seriously injured someone fell 69%, and no serious side crashes were left. Rear-end crashes doubled (up 103%), and the total number of crashes didn't clearly change.<Citation index={13} /> Many early sites were picked because they had bad crash records, and those tend to improve somewhat on their own.
- **Maryland:** 44% fewer crashes on two rural corridors that had stop signs before.<Citation index={14} />
- **Kentucky:** the state reports 82% fewer injuries across its sites, from simple before-and-after counts.<Citation index={15} />

With signals, the case is weak. Across 11 sites in four states, crashes fell 15% and injury crashes 22%, but neither result was statistically firm, and three sites got worse.<Citation index={16} />

No crash study of people walking or people biking was found.

### Walking

The diagonal path puts moving traffic on both sides of a person in the median. FHWA calls the traffic movements counterintuitive for blind people.<Citation index={1} /> Railings, curbs and warning strips can mark the way, and accessible signals are needed where there are signals. A straight crossing at a U-turn opening or between intersections is often simpler.

These roads are fast. At 40 mph or more, a crossing needs a red light, a roundabout or an underpass, as set out on [Midblock Crossing](/patterns/intersections/midblock-crossing/).

### Emergency vehicles

A fire engine on the side road takes the long way around too. FHWA says the design isn't the right one where emergency vehicles often need to cross or turn left there.<Citation index={1} />

## Related patterns

<div class="cw-links">

- [Roundabout (Single / Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the default, ruled out in writing before this is used)
- [Median U-Turn](/patterns/intersections/median-u-turn/) <IdPill id="INT-MUT-12" /> (the milder version: side road traffic can still cross straight over)
- [Expressway](/patterns/freeways/expressway/) <IdPill id="FRE-EXP-02" /> (the road type where these are most often used)
- [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> (the far more expensive step up)
- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (the rules for any version with traffic signals)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Restricted Crossing U-Turn (RCUT) retrofit](/retrofits/intersection/restricted-crossing-u-turn-rcut-retrofit/) <IdPill id="RFT-INT-03" /> (converts an existing intersection)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Alternative Intersections/Interchanges: Informational Report*, FHWA-HRT-09-060 (2010), Chapter 4, PDF pages 129 to 190.](https://www.fhwa.dot.gov/publications/research/safety/09060/09060.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 14.6, "Restricted Crossing U-Turn Intersection (RCUT)."](https://www.txdot.gov/manuals/des/rdw/chapter-14--alternative-intersections-and-intercha/14-6-restricted-crossing-u-turn-intersection--rcut.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Intersection Design Principles."](https://nacto.org/publication/urban-street-design-guide/intersections/intersection-design-principles/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Roundabouts and Circular Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/roundabouts-and-circular-intersections/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [City of Detroit, *Detroit Street Design Guide* (October 2021), PDF pages 60, 63, 77, 87 to 90 and 93.](https://detroitmi.gov/sites/detroitmi.localhost/files/2021-12/SFP_DesignGuide_20210930%20(3).pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF pages 15 and 22, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte*, PDF page 27 (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Signal Cycle Lengths."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/signal-cycle-lengths/)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Major Intersections."](https://nacto.org/publication/urban-street-design-guide/intersections/major-intersections/)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pedestrian Safety Islands."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/pedestrian-safety-islands/)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Design Strategies for Signalized Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/design-strategies-for-signalized-intersections/)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [Wisconsin Department of Transportation, "Restricted Crossing U-Turn (RCUT) Intersections."](https://wisconsindot.gov/Pages/safety/safety-eng/rcut.aspx)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [Minnesota Department of Transportation, *Traffic Safety Evaluation at Reduced Conflict Intersections in Minnesota*, MN 2021-22 (August 2021), PDF pages 9 to 18.](https://www.dot.mn.gov/trafficeng/safety/docs/reduced-conflict-intersection-safety-eval-2021.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, *Field Evaluation of a Restricted Crossing U-Turn Intersection*, FHWA-HRT-11-067 (June 2012), PDF pages 3, 47 and 50.](https://www.fhwa.dot.gov/publications/research/safety/hsis/11067/11067.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [Kentucky Transportation Cabinet, "Reduced Conflict U-Turn," SAFERoads Solutions, before-and-after crash counts.](https://transportation.ky.gov/saferoadsolutions/Pages/RCUT.aspx)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, *Safety Evaluation of Signalized Restricted Crossing U-Turn Intersections*, FHWA-HRT-17-082 (December 2017), PDF pages 9, 42, 47 and 55.](https://www.fhwa.dot.gov/publications/research/safety/17082/17082.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [DHV Milieu en Infrastructuur for Rijkswaterstaat, *Regionale stroomwegen: Verkenning duurzaam veilige inrichting* (November 1997), PDF pages 22 and 23 (in Dutch).](https://open.rijkswaterstaat.nl/publish/pages/86510/verkenning_duurzaam_veilige_409195.pdf)
