---
title: Protected Intersection
description: A Dutch-style intersection with raised corner islands and crossings set back from the car lanes, so drivers turn slowly and can see people walking and biking before they cross their path.
patternId: INT-PRI-11
status: recommended
date: 2026-08-31
image: /patterns/int-pri-11-protected-intersection.png
llms: A Dutch-style intersection with raised corner islands and crossings set back from the car lanes (14 to 16 ft is the aim), so drivers turn slowly and can see people walking and biking before they cross their path. Every intersection that keeps or gets a traffic signal should be built this way.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-pri-11'

  const guidanceRows = [
    {
      label: 'Where to use it',
      cells: [
        { summary: 'Every intersection that keeps or gets a traffic signal.', content: ['Every intersection that keeps or gets a traffic signal. A ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, ' is still the first choice where two Collector or Arterial streets meet.'] },
        { summary: 'Allowed with or without a signal.', content: ['State example, Washington: with or without a signal, on one leg or more.', { cite: 5 }, ' State example, Texas: one of the ways to carry a separated bike lane through an intersection.', { cite: 6 }] },
        { summary: 'All major signalized intersections on bikeways.', content: ['A protected intersection, or a simpler version with the bike lane kept separate up to the corner, at all major signalized intersections on bikeways. Space and money can rule it out.', { cite: 3 }] },
        { summary: 'City guide: instead of a bike box.', content: ['City guide, District of Columbia: may replace a bike box or a two-stage turn box.', { cite: 8 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch guidance on this layout was found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'Setback, from the car lane to the bike crossing',
      cells: [
        { summary: 'Aim for 14 to 16 ft, within 6 to 20 ft.', content: ['Aim for 14 to 16 ft. Never more than 20 ft on a tight corner, and less than 10 ft only where space is short. At a tight downtown corner, 10 ft with the full sidewalk is the normal answer.'] },
        { summary: 'State examples: 6 to 16.5 ft in Texas; 19.5 ft preferred in Florida.', content: ['State examples: Texas gives 6 to 16.5 ft.', { cite: 6 }, ' A Florida draft prefers 19.5 ft, within 6 to 25 ft.', { cite: 7 }] },
        { summary: 'Typically 10 ft.', content: ['Typically 10 ft.', { cite: 3 }] },
        { summary: 'City guide: 10 to 26 ft, by corner radius.', content: ['City guide, Ottawa: 3 to 6 m (10 to 20 ft) at a tight corner, rising to 6 to 8 m (20 to 26 ft) at a wide one.', { cite: 4 }] },
        { summary: 'Evidence for 2 to 5 m, at corners without signals.', content: ['At corners without signals, bike paths set back 2 to 5 m (6.6 to 16 ft) had fewer crashes.', { cite: 9 }] },
      ],
    },
    {
      label: 'Corner island',
      cells: [
        { summary: 'A real raised island, not paint.', content: ['A raised island with an upright curb on the side facing cars.'] },
        { summary: 'State example: a standard upright curb.', content: ['State example, Texas: a standard upright curb. Posts or rubber curbs are accepted on an existing street.', { cite: 6 }] },
        { summary: 'Concrete preferred.', content: ['Concrete is preferred.', { cite: 10 }] },
        { summary: 'City guide: at least 3.3 ft wide, 6 in high.', content: ['City guide, Ottawa: at least 1.0 m (3.3 ft) wide, with a 150 mm (6 in) curb.', { cite: 4 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch dimensions were found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'Turning speed and corner radius',
      cells: [
        { summary: '10 ft, up to 15 ft.', content: ['A 10 ft corner radius, up to 15 ft. Larger only for a named vehicle that really uses the corner.'] },
        { summary: 'Not specified.', content: ['The federal manual does not cover this layout.', { cite: 11 }] },
        { summary: 'Turns at 10 mph or less.', content: ['Turns at 10 mph or less, with a corner radius of 10 to 15 ft.', { cite: 10 }] },
        { summary: 'City guide: smaller turns.', content: ['City guide, District of Columbia: the design must make car turns tighter. No radius is given.', { cite: 8 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch figure was found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'Truck apron at the corner',
      cells: [
        { summary: 'Allowed where large trucks turn regularly.', content: ['Allowed where large trucks turn regularly, about 3 in high at the back edge, and never across a crosswalk or bike crossing. Elsewhere, a normal tight corner.'] },
        { summary: 'State example: optional, at least 3 in high at the back.', content: ['State example, Washington: optional, and at least 3 in high where it meets the upright curb. Bike stop lines, warning strips and signal equipment go behind it.', { cite: 12 }] },
        { summary: 'Raised areas large vehicles can drive over.', content: ['A lower area 2 to 3 in high that large vehicles may drive over, outside the walking and biking paths.', { cite: 10 }] },
        { summary: 'City guides differ.', content: ['City guide, Ottawa: allowed, but not across a bike path or crosswalk.', { cite: 4 }, ' City guide, Seattle: does not support truck aprons as a standard practice.', { cite: 13 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch figure was found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'When turning cars and bikes get separate green lights',
      cells: [
        { summary: 'Above about 2.5 right turns or 2 left turns a cycle.', content: ['Above about 2.5 right turns or 2 left turns in each signal cycle across a one-way bike lane.'] },
        { summary: 'No turn count.', content: ['No count. A green bike light must never show while a car movement that crosses it is allowed, turns on red included.', { cite: 11 }] },
        { summary: 'The same counts.', content: ['Above about 2.5 right turns a cycle across a one-way bike lane, or 2 across a two-way one. Above 2 left turns a cycle across one opposing lane.', { cite: 14 }] },
        { summary: 'City guide: no right turn on red across a bikeway.', content: ['City guide, District of Columbia: right turns on red are banned where they cross a bike facility.', { cite: 8 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch threshold was found in a source this publication can use.' }] },
      ],
    },
  ]
</script>

A Dutch-style intersection with raised corner islands and crossings set back from the car lanes, so drivers turn slowly and can see people walking and biking before they cross their path.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

It is typical in Suburban places because every traffic signal kept there should be rebuilt this way. For a new intersection there, start with a [roundabout](/patterns/intersections/roundabout/). Undeveloped and Rural are unlikely pairings.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. The Complete Streets column uses city guides, because the coalition publishes no dimensions.

<GuidanceTable rows={guidanceRows} caption="Protected intersection design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, city guides, and Dutch practice" />

## Design notes

### How it works

At an ordinary intersection, the bike lane ends or runs right beside turning cars. Here it bends away from the street before the corner. The parts, in the order a turning driver meets them:

- **Corner island.** A raised curb that makes drivers turn slowly and keeps cars off the bike lane.
- **Waiting space.** Room for people biking to stop ahead of the cars, at least 6 ft long.<Citation index={5} />
- **Setback crossing.** The bike crossing sits back from the car lane, beside the crosswalk. By the time drivers reach it, they face it more squarely.
- **Pedestrian island.** A place to stand between the bike lane and the car lanes, which shortens the walk across the street.

The design came to American streets from Dutch practice, through a 2014 concept by Nick Falbo.<Citation index={1} />

### How far to set it back

Agencies differ: 10 ft at NACTO, up to 16.5 ft in Texas, 19.5 ft preferred in a Florida draft. The Commonway System's aim of 14 to 16 ft falls inside most of their ranges. At a tight downtown corner, 14 ft would take walking space beside the buildings, so 10 ft with the full sidewalk is the normal answer there. The other choices are cutting the building corner back or narrowing the sidewalk.

More is not always better. On a tight corner, Ottawa's guide says the benefit falls beyond 20 ft, because drivers may speed up again before the crossing.<Citation index={4} />

### Signals

Where there is a signal, it runs by the rules on [Signal](/patterns/intersections/signal/): a walk phase every cycle, short cycles, a head start for people walking, and no turn on red. The drawing opens on raised crossings, which slow drivers and suit streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day. The corner island slows turning cars but doesn't stop them, so busy turns get their own light. See [Bicycle Signal](/patterns/elements/bicycle-signal/).

### Access for blind people and wheelchair users

People walking cross the bike lane first, then the car lanes. Mark that first crossing like a crosswalk, with [tactile warning strips](/patterns/elements/detectable-warning-surface/) at each edge of the street and bike lane, and signals that people can hear and feel. A straight walking line is easier to follow than a bent one.

No study of how blind people use these intersections was found. Falbo's concept lists access for disabled people as an open question.<Citation index={1} />

### What the evidence shows

No crash study of a complete protected intersection was found. The support is indirect:

- **Comfort.** In a study of 277 people watching video clips, protected intersections and separate bike signals felt the most comfortable.<Citation index={2} />
- **Setback.** At 540 Dutch corners without signals, a bike path set back 2 to 5 m (6.6 to 16 ft) had about 45% fewer crashes of the kind studied.<Citation index={9} />
- **Conflicts.** The same American study found that bending the bike lane away from the street brought the most conflicts between bikes and turning cars, but at the lowest speeds.<Citation index={2} />

Why the corner matters: an older Dutch study found bike paths had 59% fewer crashes than bike lanes between intersections, but 50% more at them.<Citation index={15} />

## Turning trucks

In fatal pedestrian crashes, larger vehicles were more likely than cars to be turning; heavy trucks had at least 12 times the odds.<Citation index={16} /> A semitrailer turning right also has a blind zone along its inner side.<Citation index={17} />

Where large trucks turn regularly, a truck apron lets the corner stay tight for everyone else. It is a low ramp that a truck's rear wheels can roll over, in a contrasting color and texture. Bike stop lines, warning strips and signal poles sit behind it, out of the trailer's path. No crash study of corner aprons was found.

A stop line set farther back helps, and a separate bike signal phase helps more, because it keeps trucks and bikes from moving at the same time.<Citation index={13} />

## Related patterns

<div class="cw-links">

- [Roundabout (Single / Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the first choice where two Collector or Arterial streets meet)
- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (when a signal is allowed, and how it must run)
- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (what leads into each corner)
- [Bicycle Signal](/patterns/elements/bicycle-signal/) <IdPill id="ELM-BCS-16" /> (the separate light where turns are heavy)
- [Two-Stage Turn Queue Box](/patterns/elements/two-stage-turn-queue-box/) <IdPill id="ELM-TSQ-43" /> (not needed here, since the corner already gives riders a place to wait)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Falbo, Nick, "Protected Intersections for Bicyclists," ProtectedIntersection.com (2014).](http://www.protectedintersection.com/)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [National Institute for Transportation and Communities, Project 987 brief, on bike comfort and conflicts at protected intersections.](https://ppms.trec.pdx.edu/media/project_files/987_Project_Brief_-_Protected_Intersections.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Bikeway Design Guide*, "Design Strategies for Signalized Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/design-strategies-for-signalized-intersections/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of Ottawa, *Protected Intersection Design Guide* (2021), Table 5.1 and Chapter 5.](https://www.nchca.ca/wp-content/uploads/2021/09/PIDG-Full-Document_Final_reduced.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1310, "Intersections," Section 1310.03(2).](https://wsdot.wa.gov/publications/manuals/fulltext/m22-01/1310.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Texas Department of Transportation, *Roadway Design Manual*, Section 18.5, "Intersections and Crossings."](https://www.txdot.gov/manuals/des/rdw/chapter-18-bicycle-facilities-/18-5-intersections-and-crossings.html)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Florida Department of Transportation, draft design criteria DDC 218, protected intersections (a draft for review).](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/review/ddc-218-pi.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [District Department of Transportation, *Bicycle Facility Design Guide*, Version 2 (2020), Sections 4.1.1.4 and 4.3.4.](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Schepers, J.P. et al., "Road Factors and Bicycle-Motor Vehicle Crashes at Unsignalized Priority Intersections," *Accident Analysis and Prevention* 43(3) (2011), in the CMF Clearinghouse.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=259) Only the abstract and the listed results were read.
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Bikeway Design Guide*, "Slow Turns are Safe Turns."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/slow-turns-are-safe-turns/)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 4H.01.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1510, "Pedestrian Facilities," Section 1510.10(6).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Seattle Streets Illustrated, 3.11 "Freight."](https://streetsillustrated.seattle.gov/design-standards/freight/)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Bikeway Design Guide*, "Contextual Guidance for Phase Separation."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/signal-phasing-and-timing-strategies/contextual-guidance-for-phase-separation/)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [Schepers, P. et al., "Road safety and bicycle usage impacts of unbundling vehicular and cycle traffic in Dutch urban networks," *European Journal of Transport and Infrastructure Research* 13(3) (2013), citing Welleman and Dijkstra (1988).](https://journals.open.tudelft.nl/ejtir/article/download/3000/3187/8330) The original study was not read.
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [U.S. Government Accountability Office, *Pedestrian and Cyclist Safety: DOT Should Take Steps to Address Risks Related to Limited Driver Visibility*, GAO-26-107954 (2026).](https://www.gao.gov/products/gao-26-107954)
17. <span id="ref-17"></span><EvidenceChip tier="evidence" /> [Wang, Q. et al., "Exploring the Influencing Factors and Formation of the Blind Zone of a Semitrailer Truck in a Right-Turn Collision," *Sustainability* 14(16), 9805 (2022).](https://doi.org/10.3390/su14169805)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [Montgomery County (Maryland) Planning, *Complete Streets Design Guide*, Version 1.2 (2024), Sections 6.3, 6.9 to 6.13 (city guide).](https://montgomeryplanning.org/wp-content/uploads/2024/05/Montgomery-County-Complete-Streets-Design-Guide_v1.2.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [Montgomery County (Maryland) Planning, *Bicycle Facility Design Toolkit* (May 2018), page 23.](https://montgomeryplanning.org/wp-content/uploads/2018/05/Appendix-B-PB-Final-5.3.18.pdf)
20. <span id="ref-20"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *Street Design Guide*, "Downtown Core" (city guide).](https://sdg.minneapolismn.gov/street-types-downtown-core.html)
