---
title: "Median U-Turn (MUT)"
description: "An intersection on a wide divided road where drivers can't turn left directly: they go past it, make a U-turn through an opening in the median, and come back."
patternId: INT-MUT-12
status: situational
date: 2026-09-03
image: /patterns/int-mut-12-median-u-turn.png
llms: "An intersection on a wide divided road where drivers can't turn left directly: they go past it, make a U-turn through an opening in the median, and come back. Only for existing roads already wide and divided, with written reasons why a roundabout won't work and no widening."
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-mut-12'

  const guidanceRows = [
    {
      label: 'Where it fits',
      cells: [
        { summary: 'Only on an existing wide, divided road.', content: ['A retrofit of a road that is already wide and divided, with written reasons why a roundabout won\'t work. Not for new roads, and not where many people cross on foot or by bike. See ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, '.'] },
        { summary: 'High-speed divided roads with moderate left turns.', content: ['High-speed divided highways with heavy through traffic and moderate left turns, usually along a whole corridor.', { cite: 1 }, ' Texas adds that a narrow median or very high volumes may rule it out.', { cite: 2 }] },
        { summary: 'Compact intersections; one-lane roundabouts preferred.', content: ['Intersections as compact as possible.', { cite: 3 }, ' A one-lane roundabout is preferred even where forecasts suggest more lanes.', { cite: 4 }, ' The pages read don\'t cover this design.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide doesn\'t cover this design, though the city has many of them.', { cite: 5 }] },
        { summary: 'Roundabout preferred where two main streets meet.', content: ['A roundabout is preferred where two distributor roads meet, then a priority intersection or a signal.', { cite: 6 }, ' The guide doesn\'t cover this design.'] },
      ],
    },
    {
      label: 'Road and median width',
      cells: [
        { summary: 'No widening.', content: ['No widening of the road or the median, and no new through lanes.'] },
        { summary: 'Median typically 47 to 71 ft.', content: ['A median 47 to 71 ft wide lets large trucks turn. A narrower one needs a paved bulb on the far side, called a loon.', { cite: 1 }] },
        { summary: 'Change signal timing before widening.', content: ['Limit turn lanes, use signal timing instead of widening, and design with induced demand in mind.', { cite: 3 }] },
        { summary: 'City guide, Detroit: smaller intersections.', content: ['Detroit: design features that make intersections smaller, to keep speeds safe.', { cite: 5 }] },
        { summary: 'City example, Utrecht: weigh each lane against crossing.', content: ['When Utrecht sets the number of waiting lanes, how easily people walking and biking can cross is part of the decision.', { cite: 7 }] },
      ],
    },
    {
      label: 'Traffic signals',
      cells: [
        { summary: 'Written reasons first, then a short cycle that serves walking.', content: ['A version with signals needs the same written reasons as any signal. It then runs as a protected intersection: a walk phase every cycle, 60 to 90 second cycles, a head start for people walking, and sound and vibration. See ', { href: '/patterns/intersections/signal/', label: 'Signal' }, '.'] },
        { summary: 'Two phases and short cycles.', content: ['With no left-turn phase, two-phase signals and short cycles are possible.', { cite: 1 }] },
        { summary: '60 to 90 second cycles.', content: ['Cycles of 60 to 90 seconds. Cycles of 120 seconds or more make waits worse.', { cite: 8 }, { cite: 9 }] },
        { summary: 'City guide, Detroit: 30 second wait at most.', content: ['Detroit: people walking wait 30 seconds or less, walk phases come up without a button, and walkers get a 3 to 7 second head start.', { cite: 5 }] },
        { summary: 'City example, Utrecht: a signal or a roundabout.', content: ['On main distributor roads, intersections get a signal or a roundabout.', { cite: 7 }] },
      ],
    },
    {
      label: 'Crossing on foot',
      cells: [
        { summary: 'Straight across, with an island at least 8 ft wide.', content: ['A straight crossing with a refuge island at least 8 ft wide, and treatments chosen by speed and lanes. At 40 mph or more that means a red light, a roundabout or an underpass. See ', { href: '/patterns/intersections/midblock-crossing/', label: 'Midblock Crossing' }, '.'] },
        { summary: 'One step or two.', content: ['The walk signal may cover the whole road, or each half with a wait in the median.', { cite: 2 }] },
        { summary: 'Islands 8 to 10 ft wide; nobody stranded.', content: ['Islands 8 to 10 ft wide by preference and 6 ft at least.', { cite: 10 }, ' Signals timed so that people don\'t get stuck in the median.', { cite: 8 }] },
        { summary: 'City guide, Detroit: islands 8 to 10 ft wide.', content: ['Detroit: islands wherever there is more than one lane each way or a crossing over 40 ft long. They are 6 ft wide at least, and 8 to 10 ft for comfort.', { cite: 5 }] },
        { summary: 'Zebra crossing with a raised table or an island.', content: ['Zebra crossings are preferred, with a raised table or an island so people can cross in two steps. The guide covers 30 km/h (19 mph) main streets, not fast divided roads.', { cite: 6 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'Separate space, never through the U-turn.', content: ['The bike lane continues through as a protected intersection, and riders turn left in two steps. They are never sent into the U-turn opening. See ', { href: '/patterns/intersections/protected-intersection/', label: 'Protected Intersection' }, '.'] },
        { summary: 'Left turns by crosswalk or in two steps.', content: ['FHWA advises designing for most riders to turn left by the crosswalks.', { cite: 1 }, ' Texas prefers a two-stage turn box.', { cite: 2 }] },
        { summary: 'A protected or dedicated intersection.', content: ['Protected or dedicated intersections at every major intersection with signals on a bike route.', { cite: 11 }] },
        { summary: 'City guide, Detroit: corner islands or two-step turn boxes.', content: ['Detroit: a protected intersection with corner islands. Where that can\'t be built, two-stage turn boxes.', { cite: 5 }] },
        { summary: 'City example, Utrecht: the bike path gets its own signal.', content: ['Where a signal controls the crossing of a main road, the bike paths are signalized too.', { cite: 7 }] },
      ],
    },
    {
      label: 'Right turns',
      cells: [
        { summary: 'No turn on red in Suburban places and denser.', content: ['No turn on red in Suburban, Compact, Urban and Core places, unless an exception is written down. No slip lanes.'] },
        { summary: 'Turns on red are a remaining conflict.', content: ['Once left turns are gone, right-turning drivers, including those turning on red, are the main conflict with people crossing.', { cite: 1 }] },
        { summary: 'No slip lanes; tight corners.', content: ['Take out channelized right turns and keep corners tight.', { cite: 9 }] },
        { summary: 'City guide, Detroit: no slip lanes.', content: ['Detroit: remove channelized right-turn lanes, and restrict turns on red where walkers get a head start.', { cite: 5 }] },
        { summary: 'Not specified.', content: ['The guides read say nothing on slip lanes or turning on red.', { cite: 6 }] },
      ],
    },
  ]
</script>

An intersection on a wide divided road where drivers can't turn left directly: they go past it, make a U-turn through an opening in the median, and come back. Also called a Michigan left.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

The Overview illustration is based on a [photo published by the Federal Highway Administration](https://www.fhwa.dot.gov/publications/research/safety/09057/) (FHWA-HRT-09-057, Figure 1) and changed.

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" />

Compact is an edge case. Urban and Core are unlikely pairings.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. NACTO, city and Dutch sources rarely cover this design, so most of their cells give their general rule for big intersections.

<GuidanceTable rows={guidanceRows} caption="Median U-Turn design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, a city guide, and Dutch practice" />

## Design notes

### What it is for

Mainly, it moves more cars. FHWA gives that as a primary reason to choose it, and estimates 30 to 45% more traffic through the intersection.<Citation index={1} /> The Commonway System counts added capacity as a cost to weigh, not a benefit, because it tends to bring more driving. See [Induced Demand](/guide/induced-demand/).

It can also prevent serious crashes. With left turns gone, so are most of the conflicts that cause head-on and side crashes. That is why it is allowed at all.

### When it is allowed

A [roundabout](/patterns/intersections/roundabout/) is the default where bigger roads meet. This design is an exception to it, and only when all of these are true. The list is the Commonway System's own rule:

- The road already exists, and is already wide and divided.
- The written reasons show why a roundabout won't work there.
- Nothing is widened to fit it.
- Few people cross on foot or by bike.
- If it has traffic signals, the reasons any [signal](/patterns/intersections/signal/) needs are written down too.

The case is strongest on a fast rural highway without signals. On a fast four-lane rural highway, a U-turn design may be the practical fix.

### Typical dimensions

| Part | Dimension |
| --- | --- |
| Main intersection to U-turn opening | 400 to 600 ft (AASHTO); 660 ft, give or take 100 ft (Michigan)<Citation index={1} /> |
| Median, for large trucks to turn | 47 to 71 ft, or narrower with a loon<Citation index={1} /> |
| Extra distance for a left turn | About 800 to 1,300 ft, worked out from the spacing above |

A partial version bans left turns only from the main road and leaves the side road's in place.<Citation index={1} />

### What the evidence shows

- **Without signals:** a Michigan study of 39 of these intersections and 56 others found 56% fewer fatal and injury crashes where the main road had been two undivided lanes, and 31% fewer where it was already a four-lane divided road. On the divided roads, crashes with damage only were about a third higher.<Citation index={12} />
- **With signals:** FHWA's 2010 summary of older studies gives 20 to 50% fewer crashes than at conventional intersections.<Citation index={1} /> No recent before-and-after study of versions with signals was found.
- **People walking and people biking:** unproven. FHWA says crossing may be safer because fewer streams of traffic cut across, then says there is no data to support or reject that.<Citation index={1} />
- **A figure to read with care:** Indiana's page on this design gives an 81% drop in fatal and injury crashes.<Citation index={13} /> It may not describe the version on this page, since the state groups several designs together.

### Walking

Fewer turning drivers cut across the walk signal, but the road is wide. If the median is 60 ft across, that is 60 ft more to walk, often with a second wait in the middle. The wait needs its own button and walk signal, and the island needs to be easy for a blind person to find.

FHWA expects the crossing to be no harder for blind people than an ordinary one, because the sound of traffic beside them is a similar cue.<Citation index={1} /> That is a judgment, not a test.

### Biking

Large trucks swing wide in the U-turn and can cross into a bike lane.<Citation index={1} /> That is why riders get their own way through.

### Homes and businesses

Drivers can no longer turn left out of driveways, and access between the intersection and the U-turns is limited.<Citation index={2} />

## Related patterns

<div class="cw-links">

- [Roundabout (Single / Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the default, ruled out in writing before this is used)
- [Restricted Crossing U-Turn](/patterns/intersections/restricted-crossing-u-turn/) <IdPill id="INT-RCU-13" /> (goes further: side road traffic can't cross straight over either)
- [Displaced Left-Turn](/patterns/intersections/displaced-left-turn/) <IdPill id="INT-DLT-14" /> (another way to move more left-turning cars, and harder on walking)
- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (the rules for any version with traffic signals)
- [Median Island](/patterns/elements/median-island/) <IdPill id="ELM-MDI-45" /> (what stops the direct left turns)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Median U-Turn (MUT) retrofit](/retrofits/intersection/median-u-turn-mut-retrofit/) <IdPill id="RFT-INT-02" /> (converts an existing intersection)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Alternative Intersections/Interchanges: Informational Report*, FHWA-HRT-09-060 (2010), Chapter 3, PDF pages 93 to 127.](https://www.fhwa.dot.gov/publications/research/safety/09060/09060.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 14.8, "Median U-Turn Intersection (MUT)."](https://www.txdot.gov/manuals/des/rdw/chapter-14--alternative-intersections-and-intercha/14-8-median-u-turn-intersection--mut-.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Intersection Design Principles."](https://nacto.org/publication/urban-street-design-guide/intersections/intersection-design-principles/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Roundabouts and Circular Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/roundabouts-and-circular-intersections/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [City of Detroit, *Detroit Street Design Guide* (October 2021), PDF pages 60, 63, 77, 87 to 90 and 93.](https://detroitmi.gov/sites/detroitmi.localhost/files/2021-12/SFP_DesignGuide_20210930%20(3).pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF pages 15 and 22, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte*, PDF page 27 (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Signal Cycle Lengths."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/signal-cycle-lengths/)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Major Intersections."](https://nacto.org/publication/urban-street-design-guide/intersections/major-intersections/)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pedestrian Safety Islands."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/pedestrian-safety-islands/)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Design Strategies for Signalized Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/design-strategies-for-signalized-intersections/)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [Kay, Gates, Savolainen and Mahmud, "Safety Performance of Unsignalized Median U-Turn Intersections," *Transportation Research Record* (2022), entry in the federal CMF Clearinghouse.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=655) Only the abstract was read.
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Indiana Department of Transportation, "Median U-turns."](https://www.in.gov/indot/traffic-engineering/median-u-turn/)
