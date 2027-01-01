---
title: Driveway / Curb Cut
description: The place where a private driveway or parking entrance crosses the sidewalk to reach the street. This page covers whether to have one and where it goes.
patternId: INT-DCC-09
status: situational
date: 2026-08-29
image: /patterns/int-dcc-09-driveway-curb-cut.png
llms: The place where a private driveway or parking entrance crosses the sidewalk to reach the street, and how to decide whether to have one and where it goes. A side street or alley entrance comes first, and a new driveway sits at least 50 ft past a traffic signal.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-dcc-09'

  const guidanceRows = [
    {
      label: 'Whether to have one',
      cells: [
        { summary: 'Only where an alley, side street or shared entrance won\'t do.', content: ['Use an ', { href: '/patterns/local-streets/alley/', label: 'Alley' }, ', a side street or an entrance shared with neighbors first. Arterials take no new driveways: see ', { href: '/patterns/arterials/default/', label: 'Default (Standard Arterial)' }, '.'] },
        { summary: 'State example: size it for its use.', content: ['State example, Washington: as small as possible for the vehicle that uses it, and on some highways the state controls access.', { cite: 1 }] },
        { summary: 'Alleys take their place on main roads.', content: ['Alleys remove the need for driveways on main roads. Consider them in all new development.', { cite: 2 }] },
        { summary: 'City example: none on an arterial if another way in exists.', content: ['City guide, Los Angeles: no driveway on an arterial where homes, shops or public buildings can be reached from an alley or a smaller street.', { cite: 3 }, ' County guide, Montgomery County, Maryland: as few as possible, combined where possible.', { cite: 4 }] },
        { summary: 'Allowed on 30 km/h main streets.', content: ['Property entrances are allowed on 30 km/h (19 mph) main streets, as on local streets.', { cite: 5 }] },
      ],
    },
    {
      label: 'Distance from a corner',
      cells: [
        { summary: 'At least 50 ft past a signal; clear of other corners.', content: ['At least 50 ft past a traffic signal, and farther is better. No number before a signal, or at roundabouts and stop signs: keep clear of the corner and its crossings. A small corner lot with no other way in gets one narrow driveway as far from the corner as possible.'] },
        { summary: 'No distance. Study: 50 ft past a signal matters.', content: ['No required distance was found. A federal study of California signals found more crashes where driveways sit within 50 ft past the signal.', { cite: 6 }] },
        { summary: 'Not specified.', content: ['Not specified in the pages read.', { cite: 7 }] },
        { summary: 'City example: 150 ft on arterials, 75 ft elsewhere.', content: ['City guide, Los Angeles: as far from the intersection as possible. Where feasible, at least 150 ft on arterials and 75 ft on collector and local streets.', { cite: 3 }] },
        { summary: 'Not specified.', content: ['Not specified in the guide read.', { cite: 5 }] },
      ],
    },
    {
      label: 'How many, and how wide',
      cells: [
        { summary: 'One per property, no wider than its usual vehicle needs.', content: ['One per property, no wider than the vehicles that use it regularly need. The shape is on ', { href: '/patterns/elements/curb-cut-driveway-apron/', label: 'Curb Cut / Driveway Apron' }, '.'] },
        { summary: 'State example: narrow it where people walk or bike.', content: ['State example, Washington: where people walk and bike regularly, narrow the driveway or tighten its corners to the minimum the vehicle needs. 90 degrees to the street is best.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['Not specified in the pages read.', { cite: 7 }] },
        { summary: 'City example: homes 9 to 12 ft one lane, 18 to 20 ft two.', content: ['City guide, Los Angeles, off arterials: 9 to 12 ft for one lane and 18 to 20 ft for two lanes at homes; 10 to 12 ft and 18 to 24 ft at shops and apartments. At least 20 ft of full curb between driveways on the same lot.', { cite: 3 }] },
        { summary: 'Not specified.', content: ['Not specified in the guide read.', { cite: 5 }] },
      ],
    },
    {
      label: 'Sidewalk and priority',
      cells: [
        { summary: 'Sidewalk carries on, flat; drivers yield.', content: ['The sidewalk carries on across the driveway, flat and at its own level. Drivers yield to people walking and biking.'] },
        { summary: '4 ft clear, 2.1% side slope. State example: drivers stop first.', content: ['A clear path at least 4 ft wide that slopes sideways no more than 2.1%.', { cite: 8 }, ' State example, Washington: a driver leaving stops before the sidewalk and yields to people walking.', { cite: 9 }] },
        { summary: 'Sidewalk stays at its own level.', content: ['The sidewalk stays at its own level across driveways.', { cite: 7 }] },
        { summary: 'County example: same level, slope and material.', content: ['County guide, Montgomery County: the walking path keeps the sidewalk\'s level, slope and material through the driveway.', { cite: 4 }] },
        { summary: 'Drivers yield to everyone, by law.', content: ['Turning into or out of a driveway is a "special maneuver": the driver lets all other traffic go first.', { cite: 10 }] },
      ],
    },
    {
      label: 'Clear views',
      cells: [
        { summary: 'Nothing that hides people beside the opening.', content: ['No parked cars, hedges or walls that hide someone walking or biking. ', { href: '/patterns/collectors/industrial-collector/', label: 'Industrial Collector' }, ' sets its own distances for truck driveways.'] },
        { summary: 'State example: 155 ft at 25 mph, 250 ft at 35.', content: ['State example, Washington, along the street: 155 ft at 25 mph, 200 ft at 30 mph and 250 ft at 35 mph.', { cite: 1 }] },
        { summary: 'Clear zone of 5 to 10 ft at a quiet driveway.', content: ['On bikeways, nothing parked in the 5 to 10 ft before a low-use driveway, and 15 to 20 ft before a busier one with calmed turns.', { cite: 11 }] },
        { summary: 'County example: consider no parking within 20 ft.', content: ['County guide, Montgomery County: consider banning parking and other things that block views within 20 ft. Size the view for someone jogging at 5 mph, or biking at 15 mph on a shared path.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['Not specified in the guide read.', { cite: 5 }] },
      ],
    },
    {
      label: 'Bike lane',
      cells: [
        { summary: 'Carries on at its own level, with a green marking.', content: ['A protected bike lane carries on at its own level, with a ', { href: '/patterns/elements/green-pavement-conflict-marking/', label: 'green marking' }, ' where drivers cross it.'] },
        { summary: 'May carry on with lines; green allowed.', content: ['A bike lane may carry on through a driveway with solid or dotted lines, and green pavement may back the bike symbol.', { cite: 12 }] },
        { summary: 'Solid green across driveways.', content: ['Solid green across driveways.', { cite: 13 }] },
        { summary: 'Not specified.', content: ['Not specified in the two guides\' driveway sections.', { cite: 3 }, { cite: 4 }] },
        { summary: 'Riders go first, by law.', content: ['The driver\'s duty to let all other traffic go first covers people biking too.', { cite: 10 }] },
      ],
    },
  ]
</script>

The place where a private driveway or parking entrance crosses the sidewalk to reach the street. This page covers whether to have one and where it goes. [Curb Cut / Driveway Apron](/patterns/elements/curb-cut-driveway-apron/) <IdPill id="ELM-CCA-04" /> covers its shape.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Core is an edge case: access there usually comes from an alley or a shared entrance.

</div>

## Layered guidance across sources

The Commonway System column is the answer. The others show the sources behind it. City and county guides fill the Complete Streets column, each labeled.

<GuidanceTable rows={guidanceRows} caption="Driveway placement guidance by source, from the Commonway System answer through federal and state rules, NACTO, city and county guides, and Dutch practice" />

## Design notes

### Start with no driveway

Every driveway is a spot where cars cross the path of people walking and biking. The first question is whether the property can be reached another way: from an [Alley](/patterns/local-streets/alley/) <IdPill id="LOC-ALY-02" />, from a side street, or through an entrance shared with a neighbor.

More access points also go with more crashes. A Texas manual, drawing on national research, puts the crash rate about 30% higher at 20 access points a mile than at 10.<Citation index={14} /> No study was found that measures what closing driveways does for people walking or biking.

### Close to a corner

New driveways sit at least 50 ft past a traffic signal. That is the Commonway System's own rule. It rests on a federal study of California signals, which compared intersections with and without driveways that close:<Citation index={6} />

- With a driveway within 50 ft on one of the corners drivers reach after the signal, crashes were 33% higher.
- With driveways that close on both, 76% higher.

The same study found fewer crashes where driveways sat just before the signal, a result its authors call counterintuitive. That is why this page sets no number there. A driveway there still has to stay clear of the corner and its crossings.

Farther than 50 ft is better, and a side street or alley entrance comes first. A small corner lot with no other way in gets one narrow driveway, as far from the corner as it can go.

### Big entrances

A shopping center's entrance works like a street and gets treated like one. Washington State designs a driveway as an intersection above about 1,500 trips a day,<Citation index={1} /> and prefers a raised crosswalk there.<Citation index={15} />

### Leaving forward

Shops, apartments, truck sites and new homes on an Arterial need room to turn around, so nobody backs out across the sidewalk. The full rule is on [Curb Cut / Driveway Apron](/patterns/elements/curb-cut-driveway-apron/#forward-entry-no-public-backing) <IdPill id="ELM-CCA-04" />.

## Related patterns

<div class="cw-links">

- [Curb Cut / Driveway Apron](/patterns/elements/curb-cut-driveway-apron/) <IdPill id="ELM-CCA-04" /> (what shape the driveway takes)
- [Alley](/patterns/local-streets/alley/) <IdPill id="LOC-ALY-02" /> (moves this kind of access to the back)
- [Default (Standard Arterial)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (no new driveways, and what to do with existing ones)
- [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> (the same idea at a quiet side street)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01.24 (November 2026), Chapter 1340, "Driveways," Section 1340.03 and Exhibit 1340-3.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1340.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Green Alley."](https://nacto.org/publication/urban-street-design-guide/streets/green-alley/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Los Angeles Department of Transportation, *Driveway Design Guide* (March 2024), Sections V.A (number), V.C (intersections), V.J (spacing) and VI.B (width).](https://ladot.lacity.gov/sites/default/files/2026-04/driveway-design-guide-march-2024.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, Section 12, "Driveway Crossings."](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), characteristic G, property entrances. Published by the city of Amersfoort.](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [FHWA, *Safety Evaluation of Corner Clearance at Signalized Intersections*, summary, FHWA-HRT-17-085, Tables 1 and 2.](https://www.fhwa.dot.gov/publications/research/safety/17085/17085.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Sidewalk Design."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/sidewalks/sidewalk-design/)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302.2, "Continuous Clear Width," and Section R302.5, "Cross Slope."](https://www.access-board.gov/prowag/complete.html)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [Washington State, RCW 46.61.365, "Emerging from alley, driveway, or building."](https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.365)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [Netherlands, *Reglement verkeersregels en verkeerstekens 1990* (RVV), Article 54.](https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0004825/2026-07-01_0/xml/BWBR0004825_2026-07-01_0.xml)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Improve Visibility at Turn Conflicts."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/improve-visibility-at-turn-conflicts/)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9E.04, "Bicycle Lanes at Driveways."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Don't Give Up at the Intersection."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/dont-give-up-at-the-intersection/)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Texas DOT, *Access Management Manual*, "Effects on Safety," using indices from NCHRP Report 420 (1999).](https://www.txdot.gov/manuals/des/acm/chapter-1--access-management-general/section-2--the-benefits-of-access-management/effects-on-safety.html) The original report was not read.
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01.24 (November 2026), Section 1510.08(2)(a), "Radius Turnout Driveways."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
