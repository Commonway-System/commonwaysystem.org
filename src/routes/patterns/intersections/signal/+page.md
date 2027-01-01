---
title: Signal
description: An intersection where red, yellow and green lights take turns letting people through. It is a last resort in the Commonway System, and needs written reasons why a roundabout won't work.
patternId: INT-SIG-03
status: situational
date: 2026-08-29
image: /patterns/int-sig-03-signal.png
llms: An intersection where red, yellow and green lights take turns letting people through. It is a last resort in the Commonway System, and needs written reasons why a roundabout won't work. Any signal that stays is a protected intersection with a walk phase every cycle, cycles of about 60 to 90 seconds and no turn on red.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-sig-03'

  const guidanceRows = [
    {
      label: 'When a signal is allowed',
      cells: [
        { summary: 'Last resort: one federal warrant met, plus written reasons.', content: ['A new signal must meet at least one federal warrant and have written reasons why a ', { href: '/patterns/intersections/roundabout/', label: 'Roundabout' }, ' won\'t work. Three exceptions to the warrant are listed under Design notes.'] },
        { summary: 'After a study. Meeting a warrant doesn\'t require one.', content: ['An engineering study is required, and a signal should not go in unless at least one of nine warrants is met. Meeting one doesn\'t mean a signal is required.', { cite: 2 }, ' State example, Washington: failing every warrant rules a signal out.', { cite: 1 }] },
        { summary: 'Stop or yield signs may work better on local streets.', content: ['Stop or yield signs may work better than a signal where local streets meet.', { cite: 7 }] },
        { summary: 'City guide: does not say when.', content: ['City guide, Toronto: covers how signals should serve people walking and biking, not when to install one.', { cite: 9 }] },
        { summary: 'Only where capacity needs one.', content: ['Where 30 km/h distributor roads meet, a roundabout is preferred, and signals are used only if capacity needs them.', { cite: 11 }] },
      ],
    },
    {
      label: 'Walk phase',
      cells: [
        { summary: 'Every cycle, with sound and vibration.', content: ['Every cycle, without pressing a button. Automatic detection may replace it where few people walk. Sound and vibration for blind people, always.'] },
        { summary: 'At least 7 seconds of walk, as a rule.', content: ['The walk light should last at least 7 seconds.', { cite: 2 }, ' The accessibility guideline asks for sound and vibration wherever there is a walk signal.', { cite: 10 }] },
        { summary: 'At least 7 seconds; automatic in walkable areas.', content: ['At least 7 seconds.', { cite: 6 }, ' Fixed timing is recommended downtown and in walkable, low-speed areas, so the walk light comes on its own.', { cite: 7 }] },
        { summary: 'City guide: fewer push buttons.', content: ['City guide, Toronto: automatic walk signals where many people walk, such as downtown and main streets.', { cite: 9 }] },
        { summary: 'Crossing time at 3.9 ft a second or slower.', content: ['Law: the time to finish crossing is based on 1.20 m (3.9 ft) a second at most.', { cite: 12 }] },
      ],
    },
    {
      label: 'Cycle length',
      cells: [
        { summary: 'About 60 to 90 seconds.', content: ['About 60 to 90 seconds, so nobody waits long.'] },
        { summary: 'No fixed number found.', content: ['No fixed cycle length was found in the sections read.', { cite: 2 }] },
        { summary: '60 to 90 seconds.', content: ['60 to 90 seconds.', { cite: 6 }] },
        { summary: 'City guide: 60 to 90 seconds preferred.', content: ['City guide, Toronto: 60 to 90 seconds preferred.', { cite: 9 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch figure was found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'Head start for people walking',
      cells: [
        { summary: 'Always.', content: ['Always. People walking start a few seconds before cars turn.'] },
        { summary: 'Optional; at least 3 seconds if used.', content: ['Optional. If used, at least 3 seconds.', { cite: 2 }] },
        { summary: '3 to 7 seconds, up to 10.', content: ['3 to 7 seconds, and up to 10 where many people walk or the crossing is long.', { cite: 8 }] },
        { summary: 'City guide: 5 seconds.', content: ['City guide, Toronto: describes a five-second head start.', { cite: 9 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch rule was found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'Turns on red',
      cells: [
        { summary: 'Not allowed in Suburban, Compact, Urban or Core places.', content: ['Not allowed in Suburban, Compact, Urban or Core places, unless an exception is written down.'] },
        { summary: 'Consider a ban where turns conflict with walking.', content: ['Consider a ban where many people walk, where sight lines are poor, or where people walking or biking have their own phase.', { cite: 2 }] },
        { summary: 'Not researched.', content: [{ note: 'No position was found in the NACTO pages read.' }] },
        { summary: 'City guides: banned across bikeways.', content: ['City guide, District of Columbia: banned where the turn crosses a bike facility.', { cite: 13 }, ' City guide, Toronto: used for safety reasons at some signals.', { cite: 9 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch rule was found in a source this publication can use.' }] },
      ],
    },
    {
      label: 'Separate green for biking',
      cells: [
        { summary: 'A separate phase where turns are heavy, a head start elsewhere.', content: ['A separate phase above about 2.5 right turns or 2 left turns a cycle across a one-way bike lane, or 2 right and 1 left across a two-way one. That is about 100 to 150 right-turning cars an hour. It comes up automatically. Below those counts, a head start for bikes is enough. On a less busy Arterial, the outer lane turns right only, so turning cars can wait. On a busier one, a short right-turn pocket keeps both through lanes but makes the crossing about 10 ft longer.'] },
        { summary: 'No turn count.', content: ['No count. A green bike light must never show while a car movement that crosses it is allowed, turns on red included.', { cite: 2 }] },
        { summary: 'The same counts.', content: ['Above about 2.5 right turns a cycle across a one-way bikeway, or 2 across a two-way one. Above 2 left turns a cycle across one opposing lane, or 1 with a two-way bikeway.', { cite: 14 }] },
        { summary: 'Not specified.', content: ['No count in the city guides read.', { cite: 9 }, { cite: 13 }] },
        { summary: 'City example: bike paths get signals too.', content: ['City example, Utrecht: where a walking crossing is on a main road, the bike paths beside it have signals too.', { cite: 15 }] },
      ],
    },
  ]
</script>

An intersection where red, yellow and green lights take turns letting people through. It is a last resort in the Commonway System, and needs written reasons why a roundabout won't work.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

The Overview illustration is based on a [photo by Lynxano](https://commons.wikimedia.org/wiki/File:Tunney%27s_protected_intersection.jpg), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed.

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case: there is usually room for a [roundabout](/patterns/intersections/roundabout/), so a new signal is a last resort. A signal that stays there is rebuilt as a [protected intersection](/patterns/intersections/protected-intersection/). Undeveloped and Rural are unlikely pairings.

</div>

:::note
A signal is not banned, but it is never the starting choice. Washington State also prefers roundabouts on its highways, and drops a signal from consideration if it meets no federal warrant.<Citation index={1} /> A warrant is a minimum test of traffic, crossings or crashes. The federal manual says that passing one doesn't mean a signal is required.<Citation index={2} />
:::

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. The Complete Streets column uses city guides, because the coalition publishes no dimensions.

<GuidanceTable rows={guidanceRows} caption="Traffic signal guidance by source, from the Commonway System answer through federal and state guidance, NACTO, city guides, and Dutch practice" />

## Design notes

### Why it is the last resort

A signal can't slow a driver who has a green light, and it fails when the power does. The federal manual warns that an unneeded signal can bring more delay, more people ignoring it and more crashes, especially rear-end ones.<Citation index={2} />

Replacing a signal with a roundabout cut injury crashes by about 60% in a national study.<Citation index={3} /> Results vary: at 12 Wisconsin sites, fatal and injury crashes fell 15% and total crashes rose 29%.<Citation index={4} />

### When one is allowed

A new signal needs a warrant and written reasons. State rules come first where they are stricter. Three cases may go ahead without a warrant, each with a written study:

- The signal is mainly there to protect people walking or biking.
- It is at a tight downtown corner on a [Downtown Thoroughfare](/patterns/collectors/downtown-thoroughfare/), where even a mini-roundabout won't fit.
- A transit or rail line runs through the intersection in its own lanes or tracks.

Coordinated signals already on a major Arterial, above 25,000 vehicles a day through the intersection, may stay. On a Collector or smaller Arterial they should probably become [roundabouts](/patterns/intersections/roundabout/).

Never put a signal at a roundabout or where two Local streets meet. A [Pedestrian Hybrid Beacon](/patterns/elements/pedestrian-hybrid-beacon/) is a crossing device with its own rules.

### How every signal should run

Every signal, kept or new, is a [protected intersection](/patterns/intersections/protected-intersection/) and runs for people walking first. The one exception is a transit or rail line in its own lanes or tracks through the intersection, where transit goes first. The walk phase, sound and vibration stay.

The automatic walk phase matters most for blind people. In a study in Portland and Charlotte, blind participants started crossing during the walk light 72% of the time where it came every cycle, and 20% of the time where they had to find and press a button.<Citation index={16} />

Where signals along a street are timed together, NACTO sets the timing at or below the speed the street is meant for, so driving faster only means meeting a red light.<Citation index={23} /> For the lights, borders and backup power, see [Traffic Signal](/patterns/elements/traffic-signal/).

### What the evidence shows

- **Head start:** pedestrian crashes fell 13% at 105 sites in three cities. The result was clear in Chicago, not in New York or Charlotte.<Citation index={5} />
- **No turn on red:** Oregon credits it with 9% fewer crashes of all kinds, and warns that conflicts may move to the green light.<Citation index={17} />
- **Separate left-turn phase:** no overall change in pedestrian crashes was found.<Citation index={5} />
- **Separate bike phase:** the turn counts in the table are guidance, not crash results. New York's evidence is mixed: fully separate phases had a larger drop in bike crashes than shared turn lanes, but the sites differed and riders face longer waits.<Citation index={18} />

### Taking a signal out

Where a signal is no longer justified, the federal manual says to flash or cover it for at least 90 days with stop signs in place, then remove it if the results hold up.<Citation index={2} /> On one-lane, one-way streets in Philadelphia, removing unneeded signals cut all crashes by 24%.<Citation index={19} /> That result doesn't carry over to two-way or wider streets.

## Turning-maneuver risk to people walking and biking

In fatal pedestrian crashes, larger vehicles were more likely than cars to be turning; heavy trucks had at least 12 times the odds.<Citation index={20} /> A semitrailer turning right also has a blind zone along its inner side.<Citation index={21} /> This applies at every signal, and most of all on an [Industrial Collector](/patterns/collectors/industrial-collector/).

The Insurance Institute for Highway Safety suggests two fixes.<Citation index={22} /> It didn't test them in that study.

<div class="cw-tiles">

- **Head start.** Called a leading pedestrian interval. People walking are already in the crosswalk, and easier to see, when cars start to turn. It needs sound and vibration, or blind people start late.
- **Curb extensions.** They shorten the crossing and put people waiting where drivers can see them. See [Curb Extension](/patterns/elements/curb-extension/).

</div>

## Related patterns

<div class="cw-links">

- [Roundabout (Single / Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the first choice where two Collector or Arterial streets meet)
- [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> (the layout every signal should have)
- [Turbo-Roundabout](/patterns/intersections/turbo-roundabout/) <IdPill id="INT-TRB-02" /> (the starting point for two very busy Arterials)
- [Traffic Signal](/patterns/elements/traffic-signal/) <IdPill id="ELM-TFS-14" /> (the equipment)
- [Pedestrian Signal](/patterns/elements/pedestrian-signal/) <IdPill id="ELM-PDS-15" /> (the walk light, its timing, sound and vibration)
- [Median U-Turn](/patterns/intersections/median-u-turn/) <IdPill id="INT-MUT-12" />
- [Restricted Crossing U-Turn](/patterns/intersections/restricted-crossing-u-turn/) <IdPill id="INT-RCU-13" />
- [Displaced Left-Turn](/patterns/intersections/displaced-left-turn/) <IdPill id="INT-DLT-14" /> (these three move left turns away from the main intersection, and their signals need the same written reasons)
- [Transit Signal Priority](/patterns/elements/transit-signal-priority/) <IdPill id="ELM-TSP-48" /> (where a bus or train gets help at the signal)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1300, "Intersection Control Evaluation," Sections 1300.03(6) and 1300.05.](https://wsdot.wa.gov/publications/manuals/fulltext/m22-01/1300.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 2B.60, 4B.02, 4B.03, 4B.05, 4C.01, 4H.01 and 4I.06.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, countermeasure 223, converting a signalized intersection to a modern roundabout (Rodegerdts et al., NCHRP Report 572, 2007).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=223) The original study was not read.
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [University of Wisconsin TOPS Laboratory, *Safety Evaluation of Wisconsin Roundabouts: Phase 3*, Executive Summary (2016).](https://topslab.wisc.edu/wp-content/uploads/2021/12/Safety-Evaluation-of-Wisconsin-Roundabouts-Phase-3-Executive-Summary.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Goughnour, E. et al., *Safety Evaluation of Protected Left-Turn Phasing and Leading Pedestrian Intervals on Pedestrian Safety*, FHWA-HRT-18-044 (2018).](https://www.fhwa.dot.gov/publications/research/safety/18044/18044.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Street Design Guide*, "Signal Cycle Lengths."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/signal-cycle-lengths/)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Street Design Guide*, "Fixed vs. Actuated Signalization."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/fixed-vs-actuated-signalization/)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Street Design Guide*, "Phasing Examples."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/phasing-examples/)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [City of Toronto, *Complete Streets Guidelines*, Chapter 9, "Street Design for Intersections" (2017).](https://www.toronto.ca/wp-content/uploads/2017/11/9873-Chapter-9.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R206.2.](https://www.access-board.gov/prowag/complete.html)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (2023), Table 3 (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [Netherlands, *Regeling verkeerslichten*, national traffic signal regulation (consolidated 2019, in Dutch).](https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0009151/2019-07-01_0/xml/BWBR0009151_2019-07-01_0.xml)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [District Department of Transportation, *Bicycle Facility Design Guide*, Version 2 (2020), Section 4.3.4.](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Bikeway Design Guide*, "Contextual Guidance for Phase Separation."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/signal-phasing-and-timing-strategies/contextual-guidance-for-phase-separation/)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [City of Utrecht, *Handboek Openbare Ruimte* (2023 file), page 27 (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Barlow, J. et al., "Blind Pedestrians and the Changing Technology and Geometry of Signalized Intersections: Safety, Orientation, and Independence," *Journal of Visual Impairment and Blindness* 99(10) (2005).](https://files.eric.ed.gov/fulltext/EJ720652.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [Oregon Department of Transportation, *Crash Reduction Factor Manual*, page 198, "Prohibit Right Turn on Red."](https://www.oregon.gov/odot/Engineering/ARTS/CRF-Manual.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [New York City Department of Transportation, *Cycling at a Crossroads: The Design Future of New York City Intersections* (2018).](https://www.nyc.gov/html/dot/downloads/pdf/cycling-at-a-crossroads-2018.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, countermeasure 332, "Remove unwarranted signal" (Persaud et al., 1997).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=332) The original study was not read.
20. <span id="ref-20"></span><EvidenceChip tier="evidence" /> [U.S. Government Accountability Office, *Pedestrian and Cyclist Safety: DOT Should Take Steps to Address Risks Related to Limited Driver Visibility*, GAO-26-107954 (2026).](https://www.gao.gov/products/gao-26-107954)
21. <span id="ref-21"></span><EvidenceChip tier="evidence" /> [Wang, Q. et al., "Exploring the Influencing Factors and Formation of the Blind Zone of a Semitrailer Truck in a Right-Turn Collision," *Sustainability* 14(16), 9805 (2022).](https://doi.org/10.3390/su14169805)
22. <span id="ref-22"></span><EvidenceChip tier="evidence" /> [Insurance Institute for Highway Safety, "Vehicles with big blind zones spell danger to pedestrians during left turns" (November 19, 2025).](https://www.iihs.org/news/detail/vehicles-with-big-blind-zones-spell-danger-to-pedestrians-during-left-turns)
23. <span id="ref-23"></span><EvidenceChip tier="legal" /> [NACTO, *Urban Street Design Guide*, "Coordinated Signal Timing."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/traffic-signals/coordinated-signal-timing/)
24. <span id="ref-24"></span><EvidenceChip tier="precedent" /> [Montgomery County (Maryland) Planning, *Complete Streets Design Guide*, Version 1.2 (2024), Sections 6.3, 6.9 to 6.13 (city guide).](https://montgomeryplanning.org/wp-content/uploads/2024/05/Montgomery-County-Complete-Streets-Design-Guide_v1.2.pdf)
25. <span id="ref-25"></span><EvidenceChip tier="precedent" /> [Montgomery County (Maryland) Planning, *Bicycle Facility Design Toolkit* (May 2018), page 23.](https://montgomeryplanning.org/wp-content/uploads/2018/05/Appendix-B-PB-Final-5.3.18.pdf)
26. <span id="ref-26"></span><EvidenceChip tier="precedent" /> [City of Raleigh, Unified Development Ordinance, Section 8.5.6, "Avenue 4-Lane, Divided" (city code).](https://udo.raleighnc.gov/sec-856-major-streets)
