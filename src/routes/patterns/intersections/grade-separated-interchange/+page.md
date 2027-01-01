---
title: Grade-Separated Interchange
description: "A place where a freeway or expressway passes over or under another road, with ramps joining the two."
patternId: INT-GSI-10
status: situational
date: 2026-08-29
image: /patterns/int-gsi-10-grade-separated-interchange.png
llms: "A place where a freeway or expressway passes over or under another road, with ramps joining the two. In a city, ask first whether the highway can be removed, capped or turned into a street; if it stays, the first choice is teardrop roundabouts linked across a bridge over the highway."
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-gsi-10'

  const guidanceRows = [
    {
      label: 'Where it belongs',
      cells: [
        { summary: 'Between cities. In a city, only where one already exists.', content: ['Highways don\'t belong in cities. Ask first whether the highway can be removed, capped or turned into a city street. See ', { href: '/patterns/freeways/default/', label: 'Default (Freeway)' }, '.'] },
        { summary: 'At least 1 mile apart in urban areas.', content: ['Washington State: at least 1 mile apart in urban areas, 3 miles on rural Interstates and 2 miles on other rural highways.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['The pages read are about city streets and don\'t cover interchanges.', { cite: 2 }] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide doesn\'t cover interchanges.', { cite: 3 }] },
        { summary: 'Example, Maastricht: the highway went underground.', content: ['A 1.4 mile (2.3 km) tunnel took the A2 out of the city\'s streets in 2016, along with 80% of the traffic.', { cite: 4 }] },
      ],
    },
    {
      label: 'Shape of the ramp ends',
      cells: [
        { summary: 'Teardrop roundabouts, then a tight diamond.', content: ['Teardrop roundabouts linked across a bridge over the highway. Where they don\'t fit, a tight diamond with square corners. A diverging diamond only where few people walk. Not a single-point interchange. See ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, '.'] },
        { summary: 'Like a local street intersection.', content: ['Washington State: ramp ends should work like local street intersections, with roundabouts or walk phases that turning cars don\'t cross.', { cite: 5 }, ' South Carolina: a tight diamond\'s two signals sit 250 to 350 ft apart and run as one.', { cite: 21 }] },
        { summary: 'Compact intersections; one-lane roundabouts preferred.', content: ['Compact intersections,', { cite: 2 }, ' with one-lane roundabouts preferred over larger ones.', { cite: 6 }] },
        { summary: 'City guide, Detroit: smaller intersections.', content: ['Detroit: design features that make intersections smaller, to keep speeds safe.', { cite: 3 }] },
        { summary: 'Roundabout preferred where two main streets meet.', content: ['A roundabout is preferred where two distributor roads meet, then a priority intersection or a signal. CROW doesn\'t cover ramps.', { cite: 7 }, ' For ramps, a 1997 national study prefers a roundabout at each end.', { cite: 22 }] },
      ],
    },
    {
      label: 'Turning on and off the ramps',
      cells: [
        { summary: 'Right angles. No sweeping turn lanes.', content: ['Ramps meet the street at a right angle, with tight corners and no slip lanes.'] },
        { summary: 'Right angles preferred.', content: ['California: the best forms for walking and biking have ramps that meet the street at 90 degrees with a stop sign or signal. Fast, free-flowing ramps are the main barrier.', { cite: 8 }] },
        { summary: 'No slip lanes; tight corners.', content: ['Take out channelized right turns and keep corners tight.', { cite: 9 }] },
        { summary: 'City guide, Detroit: no slip lanes.', content: ['Detroit: remove channelized right-turn lanes.', { cite: 3 }] },
        { summary: 'Not specified.', content: ['The guides read don\'t cover ramps.', { cite: 7 }] },
      ],
    },
    {
      label: 'Crossing on foot',
      cells: [
        { summary: 'A safe crossing at every ramp, on both sides of the street.', content: ['At roundabouts: raised, and with a flashing beacon and refuge island too where there is more than one lane. At signals: a walk phase every cycle. See ', { href: '/patterns/intersections/midblock-crossing/', label: 'Midblock Crossing' }, '.'] },
        { summary: 'Multi-lane crossings need a treatment.', content: ['Across a roundabout leg or turn lane with two or more lanes, PROWAG calls for a signal, a beacon or a raised crossing.', { cite: 10 }] },
        { summary: 'Islands 8 to 10 ft wide; nobody stranded.', content: ['Islands 8 to 10 ft wide by preference and 6 ft at least.', { cite: 11 }, ' Signals timed so that people don\'t get stuck in the median.', { cite: 12 }] },
        { summary: 'City guide, Detroit: islands 8 to 10 ft wide.', content: ['Detroit: islands wherever there is more than one lane each way or a crossing over 40 ft long. They are 6 ft wide at least, and 8 to 10 ft for comfort.', { cite: 3 }] },
        { summary: 'Zebra crossing with a raised table or an island.', content: ['Zebra crossings are preferred, with a raised table or an island so people can cross in two steps. The guide covers 30 km/h (19 mph) main streets, not fast divided roads.', { cite: 7 }] },
      ],
    },
    {
      label: 'Signals',
      cells: [
        { summary: 'Short cycles, no turn on red.', content: ['Cycles of 60 to 90 seconds, a head start for people walking, sound and vibration, and no turn on red. See ', { href: '/patterns/intersections/signal/', label: 'Signal' }, '.'] },
        { summary: 'Single-point: up to four cycles to cross.', content: ['California warns that crossing a single-point interchange on foot can take up to four signal cycles.', { cite: 8 }] },
        { summary: '60 to 90 second cycles.', content: ['Cycles of 60 to 90 seconds. Cycles of 120 seconds or more make waits worse.', { cite: 12 }, { cite: 9 }] },
        { summary: 'City guide, Detroit: 30 second wait at most.', content: ['Detroit: people walking wait 30 seconds or less, walk phases come up without a button, and walkers get a 3 to 7 second head start.', { cite: 3 }] },
        { summary: 'City example, Utrecht: a signal or a roundabout.', content: ['On main distributor roads, intersections get a signal or a roundabout.', { cite: 13 }] },
      ],
    },
    {
      label: 'Biking',
      cells: [
        { summary: 'A one-way protected lane on each side.', content: ['Outside city centers, an underpass comes first where a bikeway meets an intersection above 25,000 vehicles a day. See ', { href: '/patterns/intersections/grade-separated-walk-bike-crossing/', label: 'Grade-Separated Walk and Bike Crossing' }, ' and ', { href: '/patterns/intersections/protected-intersection/', label: 'Protected Intersection' }, '.'] },
        { summary: 'Match the street on either side.', content: ['Washington State: the cross street keeps the character it has beyond the interchange.', { cite: 5 }] },
        { summary: 'A protected or dedicated intersection.', content: ['Protected or dedicated intersections at every major intersection with signals on a bike route.', { cite: 14 }] },
        { summary: 'City guide, Toronto: a two-way path is an option.', content: ['Toronto lists a two-way path on one side as an option where that side has fewer ramps to cross.', { cite: 15 }, ' The Commonway System discourages this.'] },
        { summary: 'Separate bike path on main streets.', content: ['A separate bike path on 50 km/h (31 mph) main streets.', { cite: 7 }] },
      ],
    },
  ]
</script>

A place where a freeway or expressway passes over or under another road, with ramps joining the two. The through roads no longer cross at the same level, but the ends of the ramps are still ordinary intersections, and people walking and biking have to get through them.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" />

Compact and Urban are edge cases. Core is an unlikely pairing.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. NACTO, city and Dutch street guides rarely cover interchanges, so several of their cells give a general rule for big intersections.

<GuidanceTable rows={guidanceRows} caption="Grade-Separated Interchange design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, city guides, and Dutch practice" />

## Design notes

### In a city, start with a different question

Can the highway be [removed](/retrofits/network/freeway-removal/), [capped](/retrofits/network/freeway-cap/) or turned into a city street? If so, the interchange goes away or shrinks. No new interchange is built in a city, and an existing one never gets extra highway lanes.

If the highway stays, choose the ramp ends in this order:

1. **Teardrop roundabouts**, one at each end of the bridge and linked across it, with the highway underneath.
2. **A tight diamond with square corners**, where teardrops don't fit.
3. **A diverging diamond**, only where few people walk. Cars cross to the left side of the bridge between two signals.

Single-point interchanges, where all the ramps meet at one large signal, are advised against.

A partial cloverleaf isn't on the list. In a city, its loops take more land and bring turning cars in on a long curve. It is for places outside town where a river, a railroad or a steep slope blocks one or more corners. That placing is the Commonway System's own.

### What the other shapes look like

**Diverging diamond.** Two signals, one at each side of the highway. At the first, the two directions of the street cross over each other, so traffic drives on the left across the bridge. At the second, they cross back. Drivers turning left onto the highway then never meet oncoming cars, and each signal needs only two phases.<Citation index={20} />

- In one Missouri design, the two signals are 550 ft apart.<Citation index={20} /> Texas bends the lanes on curves of 150 to 300 ft.<Citation index={23} />
- The streams cross at 40 degrees or more.<Citation index={20} /> A flatter angle makes it easier to enter the wrong side.<Citation index={23} />
- Lanes are about 15 ft wide, for speeds of 25 to 30 mph.<Citation index={20} />
- The path for walking runs along the outside, or down the middle. Either way it crosses ramps or car lanes in stages.<Citation index={20} />

**Single-point.** One big signal in the middle of the bridge, or under it. All four left turns pass through that one spot, each pair swinging past each other on wide curves around a small diamond-shaped island. It needs one long, costly bridge, and the wide pavement makes for long walks across.<Citation index={21} />

**Partial cloverleaf.** Loops in one, two or three corners replace some left turns. In the two most common layouts, two loops sit in opposite corners:

- **Type A:** the loops lead onto the highway.
- **Type B:** the loops lead off it.

With loops of 150 ft radius, the two street intersections end up about 700 ft apart.<Citation index={21} /> California's best version for walking brings every ramp in at a right angle with a stop sign or signal.<Citation index={8} /> Where one is built or rebuilt, the Commonway System asks for that version.

### Why teardrops come first

Carmel, Indiana, rebuilt a four-lane highway through town this way. It had carried 50,000 vehicles a day, with more than 200 crashes a year. The road was lowered by up to 20 ft and the cross streets now pass over it.<Citation index={16} />

Injury crashes at these double-teardrop roundabouts fell 84%, and all crashes 63%.<Citation index={17} /> Part of that drop comes from moving the highway underneath, not from the roundabouts alone: the comparison is with the ordinary intersections that were there before. The study covered two years before and two years after.

At 25 diamond interchanges in Missouri and Wisconsin, putting roundabouts at the ramp ends cut fatal and injury crashes by 65% where there had been stop signs and 41% where there had been signals.<Citation index={18} />

### What is known about the other shapes

- **Single-point:** a North Carolina study compared 9 of them with 69 diamonds. They had more than twice the crashes (139% more), and nearly three times the fatal and injury crashes. This compares different places, so other differences between them may play a part.<Citation index={19} /> California notes that the green light can be too short for a person biking to clear.<Citation index={8} />
- **Diverging diamond:** studies reviewed in the same report found about 41 to 63% fewer fatal and injury crashes than at diamonds.<Citation index={19} /> The original studies were not read. People walking often cross in two stages, and may have to cross fast ramp traffic.<Citation index={20} />
- **Partial cloverleaf:** in the North Carolina study, type A had about 9% more crashes than a diamond, and 17% more fatal and injury crashes. Type B had no clear difference in all crashes, but 27% more fatal and injury ones. Type AB, with one loop of each kind on the same side of the street, had about 9% fewer crashes and no clear difference in fatal and injury ones.<Citation index={19} /> A Delft University course warns of drivers entering the wrong way.<Citation index={24} />

No before-and-after crash results for walking or biking were found for any of these shapes. In the Missouri and Wisconsin study, crashes with people walking or biking at the ramps made up about a tenth of the fatal and injury crashes left after the change.<Citation index={18} />

### Walking and biking through

An interchange is often the only way across a freeway for a long distance, and one of the hardest places to walk.<Citation index={5} /> Every one in a city or town gets:

- a sidewalk and a one-way protected bike lane on both sides of the street, all the way through
- a safe crossing at every ramp
- the same street character inside the interchange as outside it

Where an existing bridge can't fit both, narrow or remove car lanes first. One wide path on a single side is only a temporary step. That order is the Commonway System's own advice.

### Between cities

Out of town, an interchange is a normal part of a [freeway](/patterns/freeways/default/), and the step up for an [expressway](/patterns/freeways/expressway/) intersection that can't be made safe another way. If people walk or bike along the cross street, it still carries them through.

## Related patterns

<div class="cw-links">

- [Default (Freeway)](/patterns/freeways/default/) <IdPill id="FRE-DEF-01" /> (where freeways belong, and where they don't)
- [Roundabout (Single / Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the rules for the teardrops at the ramp ends)
- [Turbo-Roundabout](/patterns/intersections/turbo-roundabout/) <IdPill id="INT-TRB-02" /> (the starting point where two very busy Arterials meet, before any interchange)
- [Freeway-to-Freeway Interchange](/patterns/intersections/freeway-to-freeway-interchange/) <IdPill id="INT-FFI-18" /> (where two freeways meet, and nothing stops)
- [Displaced Left-Turn](/patterns/intersections/displaced-left-turn/) <IdPill id="INT-DLT-14" /> (a street-level design sometimes built in place of an interchange)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (the underpass that comes first on busy bike routes)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Washington State Department of Transportation, *Design Manual*, Section 1360.02(3), interchange spacing.](https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1360.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Intersection Design Principles."](https://nacto.org/publication/urban-street-design-guide/intersections/intersection-design-principles/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Detroit, *Detroit Street Design Guide* (October 2021), PDF pages 60, 63, 77 and 93.](https://detroitmi.gov/sites/detroitmi.localhost/files/2021-12/SFP_DesignGuide_20210930%20(3).pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Rijkswaterstaat (Netherlands), "King Willem-Alexander Tunnel."](https://www.rijkswaterstaat.nl/en/projects/iconic-structures/king-willem-alexander-tunnel-a2n2)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Washington State Department of Transportation, *Design Manual*, Section 1510.13(2), pages 1510-51 and 1510-52.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Roundabouts and Circular Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/roundabouts-and-circular-intersections/)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF pages 12, 15 and 22, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [California Department of Transportation, *Complete Intersections: A Guide to Reconstructing Intersections and Interchanges for Bicyclists and Pedestrians* (2010), PDF pages 88 to 99.](https://dot.ca.gov/-/media/dot-media/programs/safety-programs/documents/ped-bike/f0018151-intersection-guide-bicycles-pedestrians-a11y.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Major Intersections."](https://nacto.org/publication/urban-street-design-guide/intersections/major-intersections/)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R306.4.2 and R306.5.](https://www.access-board.gov/prowag/complete.html)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pedestrian Safety Islands."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/pedestrian-safety-islands/)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Signal Cycle Lengths."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/signal-cycle-lengths/)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte*, PDF page 27 (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Design Strategies for Signalized Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/design-strategies-for-signalized-intersections/)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [City of Toronto, *On-Street Bikeway Design Guide*, Chapters 1 to 3, PDF page 19.](https://www.toronto.ca/wp-content/uploads/2026/12/8cba-TSOSBDGChapter-1-3.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [McBride, "Carmel, Indiana: Roundabout Interchange Corridor Complete...Almost," *ASPIRE* (Summer 2011), page 56.](https://www.aspirebridge.com/magazine/2011Summer/City_Sum11_Web.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="evidence" /> [Wang and Cicchino, "Safety Effects of Roundabout Conversions in Carmel, Indiana, the Roundabout City," *Journal of Safety Research* (May 2022).](https://www.iihs.org/topics/bibliography/ref/2235) Only the abstract was read.
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [Claros and others, "Are Roundabouts Safe and Economically Viable Replacing Conventional Diamond Interchange Ramp Terminals?" (2021), PDF page 11 for crash types.](https://topslab.wisc.edu/wp-content/uploads/2021/12/Are-Roundabouts-Safe-and-Economically-Viable-Replacing-Conventional-Diamond-Interchange-Ramp-Terminals.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="evidence" /> [Chakraborty, *Development of Crash Modification Factors for Comparing Standard Diamond Interchange to Other Common Interchange Designs*, draft final report for the North Carolina Department of Transportation, project 2023-19 (July 2025), PDF pages 17 to 19, 37 and 38.](https://connect.ncdot.gov/projects/research/RNAProjDocs/Interchange%20CMF%20Draft_Final_Report_Final.pdf)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Alternative Intersections/Interchanges: Informational Report*, FHWA-HRT-09-060 (2010), Chapter 7, PDF pages 241 to 258.](https://www.fhwa.dot.gov/publications/research/safety/09060/09060.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="precedent" /> [South Carolina Department of Transportation, *Roadway Design Manual*, Chapter 10 (February 2021), Sections 10.2.5, 10.2.6 and 10.2.10, pages 10.2-6, 10.2-7 and 10.2-11 to 10.2-13.](https://scdot.org/business/pdf/roadway/revisedChapters/Chapter%2010%20-%20Interchanges.pdf)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [DHV Milieu en Infrastructuur for Rijkswaterstaat, *Regionale stroomwegen: Verkenning duurzaam veilige inrichting* (November 1997), pages 22 and 23 (in Dutch).](https://open.rijkswaterstaat.nl/publish/pages/86510/verkenning_duurzaam_veilige_409195.pdf)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 14.10, "Diverging Diamond Interchange," pages 14-67 to 14-71.](https://www.txdot.gov/content/dam/txdotoms/des/rdw/rdw.pdf)
24. <span id="ref-24"></span><EvidenceChip tier="precedent" /> [Delft University of Technology, course CTB1420, *Geometrisch ontwerp* lecture slides (2017), slide 46 (in Dutch).](https://ocw.tudelft.nl/wp-content/uploads/3.1-Geometrisch-ontwerp-duurzaam-veilig-2017.pdf) Course slides, not a national standard.
