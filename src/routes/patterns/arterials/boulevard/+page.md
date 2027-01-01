---
title: Boulevard
description: An Arterial with a center roadway for through traffic and a calm side lane on each edge, set apart by planted medians, where parking, deliveries and driveways go.
patternId: ART-BLV-02
status: recommended
date: 2026-08-29
image: /patterns/art-blv-02-boulevard-2.png
llms: An Arterial with a center roadway for through traffic and a calm side lane on each edge, set apart by planted medians, where parking, deliveries and driveways go. It generally needs more than 100 ft of width, and has not been shown to be safer than a Default Arterial.
---

<script>
  import viewerData from '$lib/data/street-configs/art-blv-02'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'Through lanes',
      cells: [
        { summary: 'As Default Arterial: one each way, two at most.', content: ['One lane each way up to about 20,000 vehicles a day, and two each way at most, not counting the side lanes. The same limit as ', { href: '/patterns/arterials/default/', label: 'Default Arterial' }, '.'] },
        { summary: 'No fixed number.', content: ['FHWA sets no number. Its road diet study puts the point where traffic starts to divert at about 20,000 vehicles a day, on three-lane roads.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['Its boulevard page gives no lane count, lane width, speed or volume.', { cite: 5 }] },
        { summary: 'City guide: not specified.', content: ['City guide, San Francisco: for streets with significant through traffic, with no lane count given.', { cite: 3 }] },
        { summary: 'One each way; more is possible.', content: ['One lane each way in the ideal layout of a 50 km/h (31 mph) distributor road, with more possible on longer, wider sections.', { cite: 6 }] },
      ],
    },
    {
      label: 'Side lanes',
      cells: [
        { summary: 'One-way, 20 mph, 14 ft clear for fire trucks.', content: ['One calm lane on each side, run as a ', { href: '/patterns/local-streets/frontage-service-road/', label: 'Frontage / Service Road' }, ' at 20 mph, one-way with the traffic beside it. 14 ft stays clear for fire trucks, which may include a median they can drive onto, with the fire department\'s written agreement.'] },
        { summary: 'Model fire code: 20 ft clear.', content: ['The model fire code asks for at least 20 ft.', { cite: 7 }] },
        { summary: 'Calmed, with trees and walking-scale lights.', content: ['Side lanes get traffic calming, walking-scale lights and trees.', { cite: 5 }] },
        { summary: 'City guide: walking first, 14 ft clear.', content: ['City guide, San Francisco: designed to put walking first and calm traffic. 14 ft clear for emergency access, which may include the walkable part of the median behind a curb that trucks can drive over.', { cite: 3 }] },
        { summary: 'A 19 mph access street.', content: ['A parallel road beside a 50 km/h (31 mph) road can run as a 30 km/h (19 mph) access street.', { cite: 8 }] },
      ],
    },
    {
      label: 'Where side lanes meet an intersection',
      cells: [
        { summary: 'They rejoin the main road first.', content: ['The side lane joins the main road before the intersection, and its drivers yield there. The sidewalk and the bike lane beside it carry on to the corner.'] },
        { summary: 'Not researched.', content: [{ note: 'No federal or state rule for boulevard side lanes was found.' }] },
        { summary: 'Usually stop signs; the known weak point.', content: ['Side lanes generally have stop signs. Where traffic leaves no gaps, drivers are made to turn, or signals are added. Poorly designed intersections can be confusing or unsafe.', { cite: 5 }] },
        { summary: 'City guide: either rejoin early or run to the corner.', content: ['City guide, San Francisco: two choices. Bring the side lane back early, which makes room for a large corner and discourages through driving. Or carry the side median to the corner as a refuge, which keeps traffic flowing in both.', { cite: 3 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch rule for this layout was found.' }] },
      ],
    },
    {
      label: 'Parking and loading',
      cells: [
        { summary: 'On the side lanes only.', content: ['None on the through lanes. The side lanes hold accessible spaces, drop-off and loading first, then short-stay parking.'] },
        { summary: 'Florida: allowed at 35 mph or less.', content: ['Florida allows street parking at 35 mph or less, with no separate rule for side lanes.', { cite: 9 }] },
        { summary: 'Extra parking possible on side lanes.', content: ['Side lanes can hold extra parking, back-in angled parking included.', { cite: 5 }] },
        { summary: 'City guide: either edge of the side lane.', content: ['City guide, San Francisco: on the median or the sidewalk edge of the side lane, parallel or angled.', { cite: 3 }] },
        { summary: 'Not on the main road; allowed on access streets.', content: ['None along a 50 km/h (31 mph) distributor. Access streets allow it, in bays or on the roadway.', { cite: 6 }] },
      ],
    },
    {
      label: 'Bike lanes',
      cells: [
        { summary: '7 ft one-way protected lane on each side.', content: ['A 7 ft one-way ', { href: '/patterns/elements/protected-bike-lane-cycle-track/', label: 'protected bike lane' }, ' on each side, next to the sidewalk.'] },
        { summary: '7 ft preferred, 5 ft minimum.', content: ['FHWA\'s separated bike lane guide: 7 ft preferred, 5 ft at the least.', { cite: 10 }] },
        { summary: 'A path in the median is possible, with care.', content: ['A shared path in the median is possible, but its crossings need careful design.', { cite: 5 }, ' On residential boulevards, a raised bike lane along the median avoids driveways and double parking.', { cite: 11 }] },
        { summary: 'City guide: bikes in both roadways.', content: ['City guide, San Francisco: describes bike lanes in both the through lanes and the side lanes.', { cite: 3 }] },
        { summary: 'Separate path or parallel road.', content: ['A separate bike path, a parallel road, or another route.', { cite: 6 }] },
      ],
    },
    {
      label: 'Total width',
      cells: [
        { summary: 'Generally over 100 ft.', content: ['Generally over 100 ft between property lines, from San Francisco\'s guide. A narrower street is better served by another pattern.'] },
        { summary: 'Not researched.', content: [{ note: 'No federal or state width for a boulevard was found.' }] },
        { summary: 'Drawn at 164 ft.', content: ['Its drawing shows a 116 ft roadway within 164 ft.', { cite: 5 }] },
        { summary: 'City guide: over 100 ft; 86 ft at the least.', content: ['City guide, San Francisco: generally more than 100 ft, though it could be as little as 86 ft.', { cite: 3 }] },
        { summary: 'Not researched.', content: ['No Dutch width for two side lanes was found. Utrecht drew about 111 ft (33.96 m) for the Socrateslaan, with one side lane,', { cite: 23 }, ' and has since ordered its side lanes removed.', { cite: 24 }] },
      ],
    },
  ]
</script>

An Arterial with a center roadway for through traffic and a calm side lane on each edge, set apart by planted medians, where parking, deliveries and driveways go.<Citation index={1} /> Octavia Boulevard in San Francisco is one.<Citation index={3} />

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="arterial" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case. Undeveloped and Rural are unlikely pairings.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[40, 35, 30]} stacked>
The through lanes follow the Arterial baseline: 40 mph in Compact places, 35 in Urban and 30 in Core. The side lanes are 20 mph.

</SpeedLimitSection>
<ModalHierarchySection classification="arterial" rows={[{ tiers: ['pedestrian', 'transit', 'bicycle', 'vehicle', 'freight'] }]}>
People walking come first because this street is built around its edges, where people walk, shop and live. This order is the Commonway System's own judgment.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

This table covers only what differs from [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/). The Complete Streets coalition publishes no dimensions, so that column uses a city guide, labeled as one.

<GuidanceTable rows={guidanceRows} caption="Boulevard design guidance by source, from the Commonway System through federal and state guidance, NACTO, a Complete Streets city guide, and Dutch practice" />

## Design notes

The [Default Arterial](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> has no driveways and no parking. That doesn't work where shops and front doors face the road and can't be reached from behind. A Boulevard solves it by giving access its own lanes. The through lanes still have no parking and no driveways, and lane widths, the raised center median, trees and crossings follow the Default.

The name is used loosely. An Arterial with trees and a wide median but no side lanes is a Default Arterial. The research on boulevards also describes a bigger street, with a fast center road generally at least four lanes wide.<Citation index={2} /> Here, two lanes each way is the most.

### What the safety evidence shows

A Boulevard has not been shown to be safer than a Default Arterial. The main study of these streets, from 1994, watched intersections in Paris and Barcelona and judged them not especially dangerous, but its authors say they began with a bias in favor of boulevards.<Citation index={12} />

The best American record is an old boulevard made calmer, not a new one. Queens Boulevard in New York already had side lanes when the city began adding protected bike lanes and islands in 2015. The city reports 68% fewer deaths and 35% fewer injuries on the finished sections.<Citation index={13} /> After the first year, the first section showed a smaller change: 14% fewer crashes, 4% fewer injuries, and 9% more injuries to people in cars.<Citation index={14} /> Neither count compares the street with similar ones.

Octavia Boulevard, which replaced a freeway in 2005, had 56 injury crashes at its Market Street corner by 2012, where drivers head for a freeway ramp.<Citation index={15} /> A Boulevard shouldn't end at a freeway.

### Corners

The corner is the hard part, because side lanes add a second set of turning cars. Bringing each side lane back into the main road early leaves one set. It also makes the side lane a poor shortcut, and frees space at the corner for trees, seating or a shorter crossing.

[Roundabouts](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> are the default where Arterials and Collectors meet, but they are untested on a Boulevard: no study or built example was found. Treat one as a careful design exercise.

### Side medians and side lanes

- **Fire trucks past the through lanes:** a 4 ft paved edge with a low, sloped curb on each side of the center median gives 14 ft clear beside the single 10 ft lane. It needs the fire department's written agreement, and 20 ft clear where local code says so. Using San Francisco's 14 ft side-lane figure here is the Commonway System's own choice.<Citation index={3} />
- **Medians:** San Francisco prefers 10 ft, with 6 ft for trees and planting and 4 ft for walking.<Citation index={3} />
- **Crossings:** a raised crossing over each side lane, from the sidewalk to the median.<Citation index={3} />
- **A 14 ft clear width** is hard to fit beside parked cars. A curb trucks can drive over, with firm paving behind it, lets the median help.
- **Double parking:** on the Grand Concourse in New York, bike lanes on the side roads were often blocked by double-parked cars, so the city moved them beside the median.<Citation index={16} /> A bike lane next to the sidewalk avoids this only if cars can't get into it.

### Buses

Ordinary buses run in the outer through lane and stop at the side median, as San Francisco's guide suggests. Buses in the side lane are slower, and take over what should be a calm place.<Citation index={3} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (the rules the through lanes follow)
- [Frontage / Service Road](/patterns/local-streets/frontage-service-road/) <IdPill id="LOC-FSR-04" /> (the same calm lane as a separate street)
- [Stroad (Commercial Arterial)](/patterns/arterials/stroad/) <IdPill id="ART-STD-05" /> (a Boulevard is one way to replace it)
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (where transit gets its own lanes)
- [Parkway](/patterns/arterials/parkway/) <IdPill id="ART-PKY-07" /> (the scenic road; some old city parkways are Boulevards)
- [Median Island](/patterns/elements/median-island/) <IdPill id="ELM-MDI-45" />

</div>

## Getting there: Retrofit path options

<div class="cw-links">

- [Five-plus lane reallocation](/retrofits/corridor/five-plus-lane-reallocation/) <IdPill id="RFT-CDR-02" />
- [Freeway removal](/retrofits/network/freeway-removal/) <IdPill id="RFT-NET-05" /> (where a city freeway comes out)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Jacobs, A., Macdonald, E., and Rofé, Y., *The Boulevard Book* (MIT Press, 2002).](https://mitpress.mit.edu/9780262100908/the-boulevard-book/) Cited for the general form of a boulevard; the book itself was not read.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Jacobs, A. B., Rofé, Y. Y., and Macdonald, E., "Guidelines for the Design of Multiple Roadway Boulevards," University of California Transportation Center, UCTC No. 500.](https://escholarship.org/uc/item/2qn5820b) Only the abstract was read. The widths in the drawing on this page were taken from the full paper and have not been rechecked.
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [City and County of San Francisco, *Better Streets Plan*, "Multi-way Boulevards" (city guide, archived).](https://sfbetterstreets.org/design-guidelines/street-types/multi-way-boulevards/)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [FHWA, *Evaluation of Lane Reduction "Road Diet" Measures on Crashes*, FHWA-HRT-10-053 (2010), page 1.](https://www.fhwa.dot.gov/publications/research/safety/10053/10053.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Boulevard."](https://nacto.org/publication/urban-street-design-guide/streets/boulevard/)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Municipality of Zeist (Netherlands), *Wegencategoriseringsplan*, Gemeenteblad 2025 no. 297319 (July 9, 2025), pages 3 and 17, in Dutch.](https://zoek.officielebekendmakingen.nl/gmb-2025-297319.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [2021 Seattle Fire Code, Appendix D, page D-1, which reprints the model International Fire Code's note on its 20 ft minimum.](https://seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf) The model code's own Section 503 was not read.
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF page 12, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 210, "Arterials and Collectors" (January 2026): Section 210.2.3 and Tables 210.2.1, 210.3.1 and 210.7.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm210arterialscollectors.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [FHWA, *Separated Bike Lane Planning and Design Guide* (2015), Chapter 5.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/separated_bikelane_pdg/page07.cfm)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Residential Boulevard."](https://nacto.org/publication/urban-street-design-guide/streets/residential-boulevard/)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [Jacobs, A. B., Rofé, Y. Y., and Macdonald, E. S., *Boulevards: A Study of Safety, Behavior, and Usefulness*, University of California Transportation Center (1994).](https://ideas.repec.org/p/cdl/uctcwp/qt2rq947j9.html) Only the abstract was read.
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [New York City DOT, press release on the finished Queens Boulevard redesign (November 12, 2024).](https://www.nyc.gov/html/dot/html/pr2024/complete-queens-boulevard-redesign.shtml)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [New York City DOT, Queens Boulevard briefing (January 2017), page 7: Roosevelt Avenue to 73rd Street.](https://www.nyc.gov/html/dot/downloads/pdf/queens-blvd-cb6-jan2017.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [Elinson, Z., The Bay Citizen, "San Francisco's Most Dangerous Intersection," republished by KQED (October 3, 2012).](https://www.kqed.org/news/77340/san-franciscos-most-dangerous-intersection) A news report; the city and police figures behind it were not read.
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [New York City DOT, *Grand Concourse, E 163rd St to E 171st St, Corridor Safety Improvements*.](https://www.nyc.gov/html/dot/downloads/pdf/x-grandconcourse-163-171.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="legal" /> [Florida DOT, *Design Manual*, Chapter 222, "Pedestrian Facilities" (January 2026), Table 222.2.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm222peds.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="legal" /> [Caltrans, *Highway Design Manual*, Chapter 300, Topic 310.2, "Outer Separation," page 300-48.](https://dot.ca.gov/-/media/dot-media/programs/design/documents/chp0300-a11y.pdf)
19. <span id="ref-19"></span><EvidenceChip tier="legal" /> [Texas DOT, *Roadway Design Manual*, Section 6.1.2, "Target Design Values."](https://www.txdot.gov/manuals/des/rdw/chapter-6--collectors--4r-/6-1-design-considerations/6-1-2-target-design-values.html)
20. <span id="ref-20"></span><EvidenceChip tier="legal" /> [Texas DOT, *Roadway Design Manual*, Section 4.10, "Cross-Sectional Elements."](https://www.txdot.gov/manuals/des/rdw/chapter-4--basic-design-criteria/4-10-cross-sectional-elements.html)
21. <span id="ref-21"></span><EvidenceChip tier="precedent" /> [New York City DOT, *Queens Boulevard, 74th Street to Eliot Avenue* (May 2016), slide 9.](https://nycdotprojects.info/sites/default/files/Queens%20Blvd%20-%2074th%20to%20Eliot%20-%20May%202016%20CB4_0.pdf)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [City of Raleigh, Unified Development Ordinance, Section 8.5.6, "Multi-Way Boulevard, Parallel Parking" (city code).](https://udo.raleighnc.gov/sec-856-major-streets)
23. <span id="ref-23"></span><EvidenceChip tier="precedent" /> [City of Utrecht, *Herinrichting Socrateslaan, Dwarsprofielen*, drawing 330.0145.DO.LEV.11 (June 29, 2022, marked concept), profile 4, in Dutch.](https://www.tenderned.nl/papi/tenderned-rs-tns/v2/publicaties/268009/documenten/8115681/content)
24. <span id="ref-24"></span><EvidenceChip tier="legal" /> [City of Utrecht, traffic order for the Socrateslaan, Gemeenteblad 2025 no. 37905 (January 2025), in Dutch.](https://zoek.officielebekendmakingen.nl/gmb-2025-37905.html)
