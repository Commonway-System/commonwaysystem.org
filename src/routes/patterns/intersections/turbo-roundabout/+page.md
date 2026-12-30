---
title: Turbo-Roundabout
description: A roundabout with two or more lanes where drivers pick their lane before they enter and low dividers keep them in it. It is the better form where one lane can't do the job.
patternId: INT-TRB-02
status: situational
date: 2026-08-29
image: /patterns/int-trb-02-turbo-roundabout.png
llms: A roundabout with two or more lanes where drivers pick their lane before they enter and low dividers keep them in it. It is the better form where one lane can't do the job, such as two Arterials meeting above 25,000 vehicles a day, and it carries about as much traffic as other multi-lane roundabouts.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-trb-02'

  const silent = { summary: 'Not specified.', content: ['Its roundabout page does not cover turbo-roundabouts.', { cite: 6 }] }
  const cityGap = { summary: 'Not researched.', content: [{ note: 'No city guide covering turbo-roundabouts was found.' }] }
  const guidanceRows = [
    {
      label: 'Where to use it',
      cells: [
        { summary: 'Only where one lane can\'t do the job, with written reasons.', content: ['New or rebuilt meetings of two Arterials above 25,000 vehicles a day start from a turbo-roundabout. Anywhere else, one lane is the default and more lanes need written reasons. See ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, '.'] },
        { summary: 'Where demand needs more than one lane.', content: ['May be considered wherever a roundabout is possible, particularly where traffic needs more than one lane.', { cite: 1 }] },
        silent, cityGap,
        { summary: 'Developed for two lanes without lane changes.', content: ['The Dutch designer developed it to give a roundabout two lanes without drivers changing lanes inside the circle.', { cite: 2 }] },
      ],
    },
    {
      label: 'Distance across the whole circle',
      cells: [
        { summary: 'No number set.', content: ['The smallest size that fits the trucks and buses that really use it.'] },
        { summary: '155 to 215 ft.', content: ['About 155 to 215 ft, from international practice. The inside lane is 14 to 16 ft wide and the outside lane 13 to 14.5 ft.', { cite: 1 }] },
        silent, cityGap,
        { summary: 'Same range, reported by FHWA.', content: ['FHWA\'s range is drawn from Dutch and other international designs.', { cite: 1 }, { note: ' The Dutch national guide was not opened.' }] },
      ],
    },
    {
      label: 'Lane dividers',
      cells: [
        { summary: 'Raised, low, sloped and lit. Flat where big trucks or plows are regular.', content: ['Raised, low, sloped, lit and easy to see. Flat ones, such as textured strips or double lines, only with a written reason based on truck counts or plowing needs.'] },
        { summary: 'Low and mountable, or flat alternatives.', content: ['A raised divider that trucks can roll over. Alternatives are textured paving, rumble strips or a double white line.', { cite: 1 }] },
        silent, cityGap,
        { summary: 'Raised.', content: ['Raised dividers are the Dutch form. Poland, Germany and Canada have also built turbos without them.', { cite: 1 }] },
      ],
    },
    {
      label: 'Crossings for people walking',
      cells: [
        { summary: 'On every leg: raised, with a flashing beacon and a refuge island.', content: ['All three, on every leg. Never a red light.'] },
        { summary: 'Extra treatment where a crossing has two or more lanes.', content: ['The accessibility guideline asks for a raised crossing, a flashing beacon, a hybrid beacon or a signal on any part of a crossing with two or more lanes.', { cite: 5 }, ' FHWA otherwise treats walking crossings as at any roundabout, at least 20 ft from the circle.', { cite: 1 }] },
        silent, cityGap,
        { summary: 'Not researched.', content: [{ note: 'No Dutch rule for walking at turbo-roundabouts was found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'An underpass first, then a bridge, then a separate one-way path.', content: ['Outside city centers, an underpass comes first above 25,000 vehicles a day, then a bike bridge. Where neither fits, and at every other turbo-roundabout, a separate one-way path runs outside the circle.'] },
        { summary: 'No bike lanes in the circle.', content: ['The federal manual bars bike lanes in the circle of a roundabout.', { cite: 7 }, ' FHWA\'s primer leaves the choice of bike facility to the setting.', { cite: 1 }] },
        { summary: 'Protected bike lanes at roundabouts in general.', content: ['Roundabouts should typically have protected bike lanes. Turbo-roundabouts are not mentioned.', { cite: 6 }] },
        cityGap,
        { summary: 'Separate paths outside the circle.', content: ['Separate paths are recommended, with an offset gap in each island so riders cross in two stages.', { cite: 1 }, { note: ' Read in FHWA\'s primer, not in a Dutch source.' }] },
      ],
    },
  ]
</script>

A roundabout with two or more lanes where drivers pick their lane before they enter and low dividers keep them in it. It is the better form where one lane can't do the job.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" />

Rural and Urban are edge cases. Undeveloped, Compact and Core are unlikely pairings.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. Few American sources cover this design, so many cells are empty.

<GuidanceTable rows={guidanceRows} caption="Turbo-roundabout design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, city guides, and Dutch practice" />

## Design notes

### What it is for

On an ordinary two-lane roundabout, drivers can change lanes inside the circle and cut across each other. On a turbo-roundabout they can't: they choose a lane on the way in, and the outside lane has to leave.<Citation index={1} /> That is the reason to choose it.

It is not a step up in capacity. FHWA expects it to carry about as much as other multi-lane roundabouts.<Citation index={1} /> If one lane is enough, build a one-lane [roundabout](/patterns/intersections/roundabout/) instead.

Some approaches can't make a U-turn at a turbo-roundabout.<Citation index={1} /> That matters on an Arterial with a raised median, where drivers rely on the next intersection to turn back.

### What the evidence shows

- **Injury crashes:** down 76% at seven Dutch sites, in a study by the design's inventor.<Citation index={1} /><Citation index={2} /> That compares each site with the intersection it replaced. The inventor found no significant difference from American two-lane roundabouts.<Citation index={2} />
- **United States:** no crash study exists yet. The one in Hollister, California, opened in 2024 where two highways carry about 24,100 and 15,400 vehicles a day. Video there showed more near misses from behind, nearly all with speed differences under 20 mph, and less than half as many of the riskiest ones.<Citation index={3} />
- **Built examples:** Jacksonville, Florida, has one on a road with about 33,000 vehicles a day. It cost about $4 million.<Citation index={4} />

### Lane dividers

Raised dividers are the normal kind, because they keep drivers in their lane. In Poland, sites with raised dividers had fewer crashes, and 4% of the crashes injured someone, against 7% at sites without them. The Polish results were read through FHWA's guide, not in the original.<Citation index={1} />

They have two drawbacks. Raised dividers and aprons are a concern for motorcyclists, who were in 21 of 46 fatal American roundabout crashes from 2005 to 2013.<Citation index={1} /> And a large American semi can't stay in its lane on a circle of reasonable size, so its trailer would keep rolling over the divider.<Citation index={1} /> Where semis or snowplows are regular, dividers may need to be flat. The written reason for that is the Commonway System's own rule.

### Walking and biking

Two lanes are harder to cross than one, because a car that stops can hide another that doesn't. That is why every leg gets a raised crossing, a flashing beacon and a refuge island together.

Most turbo-roundabouts on a bike route outside a city center are busy enough for the underpass rule on [Roundabout](/patterns/intersections/roundabout/). Where bikes cross at street level instead, they cross beside people walking, using the same raised crossing, beacon and island, one direction of traffic at a time.

No crash study of people walking or people biking at turbo-roundabouts was found.

## Related patterns

<div class="cw-links">

- [Roundabout (Single / Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the default, and the page that holds the rules for lanes, crossings and biking)
- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (the last resort, even at these volumes)
- [RRFB](/patterns/elements/rrfb/) <IdPill id="ELM-RRF-17" /> (the flashing beacon used on every leg)
- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (the island on every leg)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (the first choice where a bike route meets a busy turbo-roundabout)

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Signal-to-roundabout conversion](/retrofits/intersection/signal-to-roundabout-conversion/) <IdPill id="RFT-INT-01" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FHWA, *Turbo Roundabouts: Informational Primer*, FHWA-SA-20-019 (2020), read in a full reprint by a training company.](https://www.cedengineering.com/userfiles/C02-079%20-%20Turbo%20Roundabouts%20-%20US.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Fortuijn, L.G.H., *Turborotonde en turboplein*, doctoral thesis, Delft University of Technology, by the design's inventor (in Dutch, with an English summary).](https://repository.tudelft.nl/record/uuid:e01364ce-78de-465b-a8c8-39e28a4585dd) See also his [article "Turbo Roundabouts: Design Principles and Safety Performance," *Transportation Research Record* 2096 (2009).](https://doi.org/10.3141/2096-03) The article was not read.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Shetty, V. et al., *Investigating the Conversion of a Signalized Intersection to a Turbo Roundabout*, Mineta Transportation Institute, Project 2233 (March 2025).](https://transweb.sjsu.edu/sites/default/files/2233-Pande-Intersection-Safety-Traffic-Operations-Roundabout.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [WJCT News, "They call it a 'turbo roundabout'; drivers may call it confusing" (February 10, 2022).](https://news.wjct.org/first-coast/2022-02-10/they-call-it-a-turbo-roundabout-drivers-may-call-it-confusing)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R306.4.2.](https://www.access-board.gov/prowag/complete.html)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Bikeway Design Guide*, "Roundabouts and Circular Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/roundabouts-and-circular-intersections/)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9E.05.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
