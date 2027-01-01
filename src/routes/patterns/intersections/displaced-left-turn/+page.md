---
title: "Displaced Left-Turn (DLT)"
description: "A big signalized intersection where left-turning cars cross to the far side of oncoming traffic at an earlier signal, so they can turn while through traffic keeps moving."
patternId: INT-DLT-14
status: situational
date: 2026-09-03
image: /patterns/int-dlt-14-displaced-left-turn.png
llms: "A big signalized intersection where left-turning cars cross to the far side of oncoming traffic at an earlier signal, so they can turn while through traffic keeps moving. Also called a continuous flow intersection. Built to move more cars, with conflicting crash evidence, and hard on walking."
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-dlt-14'

  const guidanceRows = [
    {
      label: 'Where it fits',
      cells: [
        { summary: 'Rarely. A roundabout comes first.', content: ['A roundabout is the default, and this design needs the same written reasons as any signal. It suits only a Suburban Arterial where few people walk. See ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, ' and ', { href: '/patterns/intersections/signal/', label: 'Signal' }, '.'] },
        { summary: 'Suburban or urban arterials at or over capacity.', content: ['Arterials at or beyond capacity, with heavy and balanced left-turn and through traffic.', { cite: 1 }, ' Texas adds that limited land or nearby driveways may rule it out.', { cite: 2 }] },
        { summary: 'Compact intersections; one-lane roundabouts preferred.', content: ['Intersections as compact as possible.', { cite: 3 }, ' A one-lane roundabout is preferred even where forecasts suggest more lanes.', { cite: 4 }, ' The pages read don\'t cover this design.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide doesn\'t cover this design.', { cite: 5 }] },
        { summary: 'Roundabout preferred where two main streets meet.', content: ['A roundabout is preferred where two distributor roads meet, then a priority intersection or a signal.', { cite: 6 }, ' The guide doesn\'t cover this design.'] },
      ],
    },
    {
      label: 'Size and lanes',
      cells: [
        { summary: 'Added lanes are a last option.', content: ['Pricing, transit, bikes, walking and a connected street network come first. Any forecast has to include induced travel.'] },
        { summary: 'Almost an acre larger.', content: ['With displaced turns on all four approaches, almost an acre more than an ordinary intersection.', { cite: 1 }] },
        { summary: 'Change signal timing before widening.', content: ['Limit turn lanes, use signal timing instead of widening, and design with induced demand in mind.', { cite: 3 }] },
        { summary: 'City guide, Detroit: smaller intersections.', content: ['Detroit: design features that make intersections smaller, to keep speeds safe.', { cite: 5 }] },
        { summary: 'City example, Utrecht: weigh each lane against crossing.', content: ['When Utrecht sets the number of waiting lanes, how easily people walking and biking can cross is part of the decision.', { cite: 7 }] },
      ],
    },
    {
      label: 'Traffic signals',
      cells: [
        { summary: 'Written reasons first, then a short cycle that serves walking.', content: ['This design always has signals, so it needs the same written reasons as any signal. It then runs as a protected intersection: a walk phase every cycle, 60 to 90 second cycles, a head start for people walking, and sound and vibration. See ', { href: '/patterns/intersections/signal/', label: 'Signal' }, '.'] },
        { summary: 'Up to five signals working together.', content: ['One at the main intersection and one at each crossover, up to five in all.', { cite: 1 }] },
        { summary: '60 to 90 second cycles.', content: ['Cycles of 60 to 90 seconds. Cycles of 120 seconds or more make waits worse.', { cite: 8 }, { cite: 9 }] },
        { summary: 'City guide, Detroit: 30 second wait at most.', content: ['Detroit: people walking wait 30 seconds or less, walk phases come up without a button, and walkers get a 3 to 7 second head start.', { cite: 5 }] },
        { summary: 'City example, Utrecht: a signal or a roundabout.', content: ['On main distributor roads, intersections get a signal or a roundabout.', { cite: 7 }] },
      ],
    },
    {
      label: 'Crossing on foot',
      cells: [
        { summary: 'Straight crossings on every leg, with islands at least 8 ft wide.', content: ['A crossing on every leg, with refuge islands at least 8 ft wide and a walk phase every cycle. See ', { href: '/patterns/intersections/midblock-crossing/', label: 'Midblock Crossing' }, '.'] },
        { summary: 'Crosswalks with islands, often in stages.', content: ['Crosswalks can go on all four legs, often crossed in stages from island to island. Accessible signals are recommended.', { cite: 1 }] },
        { summary: 'Islands 8 to 10 ft wide; nobody stranded.', content: ['Islands 8 to 10 ft wide by preference and 6 ft at least.', { cite: 10 }, ' Signals timed so that people don\'t get stuck in the median.', { cite: 8 }] },
        { summary: 'City guide, Detroit: islands 8 to 10 ft wide.', content: ['Detroit: islands wherever there is more than one lane each way or a crossing over 40 ft long. They are 6 ft wide at least, and 8 to 10 ft for comfort.', { cite: 5 }] },
        { summary: 'Zebra crossing with a raised table or an island.', content: ['Zebra crossings are preferred, with a raised table or an island so people can cross in two steps. The guide covers 30 km/h (19 mph) main streets, not fast divided roads.', { cite: 6 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'Separate space through the whole intersection.', content: ['A protected intersection. Riders are never mixed into the crossover lanes. See ', { href: '/patterns/intersections/protected-intersection/', label: 'Protected Intersection' }, '.'] },
        { summary: 'Bike lanes continue; a path for others.', content: ['Texas continues bike lanes through and suggests a ramp to a shared-use path for less experienced riders.', { cite: 2 }] },
        { summary: 'A protected or dedicated intersection.', content: ['Protected or dedicated intersections at every major intersection with signals on a bike route.', { cite: 11 }] },
        { summary: 'City guide, Detroit: corner islands or two-step turn boxes.', content: ['Detroit: a protected intersection with corner islands. Where that can\'t be built, two-stage turn boxes.', { cite: 5 }] },
        { summary: 'City example, Utrecht: the bike path gets its own signal.', content: ['Where a signal controls the crossing of a main road, the bike paths are signalized too.', { cite: 7 }] },
      ],
    },
    {
      label: 'Right turns',
      cells: [
        { summary: 'No turn on red in Suburban places and denser.', content: ['No turn on red in Suburban, Compact, Urban and Core places, unless an exception is written down. No slip lanes.'] },
        { summary: 'Often a separate lane; no turn on red.', content: ['Right turns often get their own lane beside an island. FHWA advises a tight turn and narrow lanes, or a signal.', { cite: 1 }, ' Texas bans right turns on red.', { cite: 2 }, ' Where people cross two or more turning lanes, PROWAG calls for a signal, a beacon or a raised crossing.', { cite: 12 }] },
        { summary: 'No slip lanes; tight corners.', content: ['Take out channelized right turns and keep corners tight.', { cite: 9 }] },
        { summary: 'City guide, Detroit: no slip lanes.', content: ['Detroit: remove channelized right-turn lanes, and restrict turns on red where walkers get a head start.', { cite: 5 }] },
        { summary: 'Not specified.', content: ['The guides read say nothing on slip lanes or turning on red.', { cite: 6 }] },
      ],
    },
  ]
</script>

A big signalized intersection where left-turning cars cross to the far side of oncoming traffic at an earlier signal, so they can turn while through traffic keeps moving. Also called a continuous flow intersection.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" />

All other tiers are unlikely pairings.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. NACTO, city and Dutch sources rarely cover this design, so most of their cells give their general rule for big intersections.

<GuidanceTable rows={guidanceRows} caption="Displaced Left-Turn design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, a city guide, and Dutch practice" />

## Design notes

### What it is for

It exists to move more cars. FHWA's main reason to choose it is higher volume, with 10 to 25% more traffic getting through and 50 to 85% less delay for drivers at a full version.<Citation index={1} /> At low volumes, or where turning and through traffic are unbalanced, an ordinary intersection did better.<Citation index={1} />

The Commonway System counts added capacity as a cost, because it tends to bring more driving. See [Induced Demand](/guide/induced-demand/). The honest use for this design is in place of something bigger: it costs less than a [grade-separated interchange](/patterns/intersections/grade-separated-interchange/) and is faster to build.<Citation index={1} />

### How it works

Drivers turning left cross over at a signal about 300 to 400 ft before the main intersection.<Citation index={1} /> They then drive on the far side of oncoming traffic, so they can turn left at the main intersection while traffic in both directions has a green light.<Citation index={13} /> A partial version does this on two approaches instead of four.

### Land and cost

It takes more land than an ordinary intersection, and in one federal example building it cost nearly 30% more.<Citation index={1} /> Nearby driveways may lose their left turns, and U-turns at the intersection may have to go. In Baton Rouge, Louisiana, $1 million of a $4.4 million project went to a frontage road to make up for lost access.<Citation index={1} />

### What the evidence shows

The crash studies conflict.

- **For:** a North Carolina study of 16 sites found 12% fewer crashes and 14% fewer fatal and injury crashes. The kind of right turn mattered most. Crashes fell 30% where right-turning cars had their own lane running beside the displaced left turns, and rose 16% where they turned at the corner as usual.<Citation index={14} />
- **Against:** the same report describes an earlier study of these intersections that found 11% more crashes and 22% more fatal and injury crashes. A smaller study of five sites also found increases, though its comparison sites weren't sound.<Citation index={14} /> The original studies were not read.
- **People walking and people biking:** the North Carolina study had too few of these crashes to say anything.<Citation index={14} />

The right-turn lanes that did best for drivers are one more thing to cross on foot.

### Walking and biking

This is the design's weak side. Traffic comes from directions people don't expect. Going to the opposite corner takes four stages: a right-turn lane, one street, the other street, then another right-turn lane.<Citation index={1} /> FHWA says it can be hard for people with low vision or cognitive disabilities, and recommends accessible signals and marked paths.<Citation index={1} />

Bus stops have to sit well back from the crosswalks, which makes changing buses a longer walk.<Citation index={1} />

### When the power goes out

Five linked signals can't easily be directed by hand. Battery or generator backup should be planned from the start, along with a way through for fire engines, such as curbs they can drive over.<Citation index={1} />

## Related patterns

<div class="cw-links">

- [Roundabout (Single / Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the default, ruled out in writing first)
- [Turbo-Roundabout](/patterns/intersections/turbo-roundabout/) <IdPill id="INT-TRB-02" /> (the starting point where two very busy Arterials meet)
- [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> (how any signalized intersection should treat walking and biking)
- [Median U-Turn](/patterns/intersections/median-u-turn/) <IdPill id="INT-MUT-12" /> (moves left turns with U-turns instead)
- [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> (bigger and more expensive)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Displaced Left-Turn (DLT) retrofit](/retrofits/intersection/displaced-left-turn-dlt-retrofit/) <IdPill id="RFT-INT-04" /> (converts an existing intersection)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Alternative Intersections/Interchanges: Informational Report*, FHWA-HRT-09-060 (2010), Chapter 2, PDF pages 28 to 88.](https://www.fhwa.dot.gov/publications/research/safety/09060/09060.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 14.7, "Displaced Left-Turn Intersection (DLT)."](https://www.txdot.gov/manuals/des/rdw/chapter-14--alternative-intersections-and-intercha/14-7-displaced-left-turn-intersection--dlt-.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Intersection Design Principles."](https://nacto.org/publication/urban-street-design-guide/intersections/intersection-design-principles/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Roundabouts and Circular Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/roundabouts-and-circular-intersections/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [City of Detroit, *Detroit Street Design Guide* (October 2021), PDF pages 60, 63, 77, 87 to 90 and 93.](https://detroitmi.gov/sites/detroitmi.localhost/files/2021-12/SFP_DesignGuide_20210930%20(3).pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF pages 15 and 22, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte*, PDF page 27 (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Signal Cycle Lengths."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/signal-cycle-lengths/)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Major Intersections."](https://nacto.org/publication/urban-street-design-guide/intersections/major-intersections/)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pedestrian Safety Islands."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/pedestrian-safety-islands/)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Design Strategies for Signalized Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/design-strategies-for-signalized-intersections/)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R306.5, "Channelized Turn Lanes."](https://www.access-board.gov/prowag/complete.html)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> ["Unconventional Arterial Intersection Designs under Connected and Automated Vehicle Environment: A Survey," preprint, Section 2.](https://arxiv.org/abs/1811.03074)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [North Carolina Department of Transportation, project 2020-29, final report on continuous flow intersection safety, FHWA/NC/2020-29 (August 2022), PDF pages 3 to 6, 20 to 22, 43 to 47 and 52.](https://connect.ncdot.gov/projects/research/RNAProjDocs/2020-29%20Final%20Report.pdf)
