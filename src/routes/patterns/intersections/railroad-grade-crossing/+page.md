---
title: Railroad Grade Crossing
description: "A place where a street, sidewalk or path crosses railroad tracks at the same level."
patternId: INT-RGC-15
status: situational
date: 2026-09-25
image: /patterns/int-rgc-15-railroad-grade-crossing.png
llms: "A place where a street, sidewalk or path crosses railroad tracks at the same level. Close or separate crossings that aren't needed, but always keep a way across for people walking and biking; cross at 90 degrees, with track gaps of 3 inches at most on freight and main lines and 2.5 inches elsewhere."
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/int-rgc-15'

  const guidanceRows = [
    {
      label: 'Keep it or close it',
      cells: [
        { summary: 'Close or separate the ones not needed. Always keep a way across on foot and by bike.', content: ['Close one to cars only when they have another way nearby and fire and ambulance services agree. See ', { href: '/patterns/intersections/grade-separated-walk-bike-crossing/', label: 'Grade-Separated Walk and Bike Crossing' }, '.'] },
        { summary: 'Look at closing where crossings are close together.', content: ['The federal handbook\'s best candidates: more than four crossings per mile of track, on streets under 2,000 vehicles a day, with more than two trains a day. It asks for easy nearby routes for people walking.', { cite: 1 }] },
        { summary: 'Not researched.', content: [{ note: 'NACTO\'s Transit Street Design Guide covers bikes crossing rails in the street, and was not read. The street guide pages read say nothing on railroad crossings.' }] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide doesn\'t cover railroad crossings.', { cite: 2 }] },
        { summary: 'Crossings without lights or gates are nearly all gone.', content: ['By the end of 2025, 171 of 180 public crossings without active protection on the passenger network had been closed or given protection.', { cite: 3 }] },
      ],
    },
    {
      label: 'Angle',
      cells: [
        { summary: '90 degrees. Fix it below about 60.', content: ['Where the tracks cross at less than about 60 degrees, bend or widen the path so that wheels meet the rail squarely.'] },
        { summary: 'Right angle, straight and level.', content: ['The federal handbook: a right angle, with the walking path straight and level near the rails.', { cite: 1 }, ' Wisconsin: 90 degrees is best, not under 60, with the path widened where it can\'t be met.', { cite: 4 }] },
        { summary: 'Toward 90 degrees (streets).', content: ['Streets should meet as close to 90 degrees as possible. The page is about street intersections, not rails.', { cite: 5 }] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide doesn\'t cover railroad crossings.', { cite: 2 }] },
        { summary: 'City example, Utrecht: as close to a right angle as possible.', content: ['A path or street crosses the tracks as close to a right angle as possible.', { cite: 6 }] },
      ],
    },
    {
      label: 'Road height',
      cells: [
        { summary: 'Within 3 in of the rails, 30 ft out.', content: ['A crossing is humped if the road is more than 3 in above or below the top of the rails at 30 ft from them. A humped crossing gets a low clearance sign until it is fixed. See ', { href: '/patterns/elements/warning-sign/', label: 'Warning Sign' }, '.'] },
        { summary: '3 in at 30 ft for new crossings.', content: ['AASHTO\'s guideline, quoted in the federal handbook: level with the rails for 2 ft, then no more than 3 in higher or lower at 30 ft.', { cite: 1 }, ' Florida puts signs on humped crossings that stay.', { cite: 7 }] },
        { summary: 'Not researched.', content: [{ note: 'NACTO\'s Transit Street Design Guide covers bikes crossing rails in the street, and was not read. The street guide pages read say nothing on railroad crossings.' }] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide doesn\'t cover railroad crossings.', { cite: 2 }] },
        { summary: 'Not specified.', content: ['Utrecht\'s street handbook gives only the crossing angle.', { cite: 6 }] },
      ],
    },
    {
      label: 'Gap beside the rail',
      cells: [
        { summary: '3 in at most on freight and main lines, 2.5 in elsewhere.', content: ['The walking and biking surface is level with the top of the rails.'] },
        { summary: 'Same figures.', content: ['PROWAG: level with the rail, with a gap of 3 in at most on tracks under federal railroad rules and 2.5 in on others.', { cite: 8 }] },
        { summary: 'Not researched.', content: [{ note: 'NACTO\'s Transit Street Design Guide covers bikes crossing rails in the street, and was not read. The street guide pages read say nothing on railroad crossings.' }] },
        { summary: 'City guide, Montgomery County, Maryland: same figures.', content: ['2.5 in on lines without freight and 3 in on freight lines.', { cite: 9 }] },
        { summary: 'Not specified.', content: ['Utrecht\'s street handbook gives only the crossing angle.', { cite: 6 }] },
      ],
    },
    {
      label: 'Warning strips',
      cells: [
        { summary: '2 ft deep, at least 12 ft from the nearest rail.', content: ['Bumpy warning strips across the full width of the sidewalk or path, on both sides of the tracks. See ', { href: '/patterns/elements/detectable-warning-surface/', label: 'Detectable Warning Surface' }, '.'] },
        { summary: 'Required; at least 12 ft from the rail.', content: ['The federal sign manual requires them at sidewalk and path crossings. It says they should be 2 ft deep or more and at least 12 ft from the nearest rail.', { cite: 10 }, ' PROWAG allows 6 to 15 ft from the center of the nearest rail.', { cite: 8 }] },
        { summary: 'Not researched.', content: [{ note: 'NACTO\'s Transit Street Design Guide covers bikes crossing rails in the street, and was not read. The street guide pages read say nothing on railroad crossings.' }] },
        { summary: 'City guide, Montgomery County, Maryland: full width.', content: ['Full width of the path, where the crossing is not in a street.', { cite: 9 }] },
        { summary: 'Not specified.', content: ['Utrecht\'s street handbook gives only the crossing angle.', { cite: 6 }] },
      ],
    },
    {
      label: 'Gates for people walking and biking',
      cells: [
        { summary: 'Where many people walk or trains are fast.', content: ['Always with a way out, so nobody is trapped on the tracks.'] },
        { summary: 'Optional; needed at 80 mph or more.', content: ['Gates are optional at most crossings. They are needed where trains reach 80 mph or more, unless a review team decides otherwise. There should be an escape route.', { cite: 10 }] },
        { summary: 'Not researched.', content: [{ note: 'NACTO\'s Transit Street Design Guide covers bikes crossing rails in the street, and was not read. The street guide pages read say nothing on railroad crossings.' }] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide doesn\'t cover railroad crossings.', { cite: 2 }] },
        { summary: 'Gates alone don\'t stop every crash.', content: ['In 2025, all 15 serious crashes were at crossings with working protection, and in about half of them it had been deliberately ignored.', { cite: 3 }] },
      ],
    },
  ]
</script>

A place where a street, sidewalk or path crosses railroad tracks at the same level.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" />

Compact, Urban, and Core are also possible wherever an active rail line crosses a public street. The pattern is most common near industrial or agricultural rail spurs, but it is not exclusive to them.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. City street guides say little about railroad crossings, and the Dutch cells come from one city handbook and one national safety report.

<GuidanceTable rows={guidanceRows} caption="Railroad Grade Crossing design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, city guides, and Dutch practice" />

## Design notes

### Fewer crossings, but always a way across

The safest crossing is the one that isn't there. Still, closing one can cut a neighborhood in two, and people then walk across the tracks where there is no crossing at all.

- Close or separate the crossings that aren't needed.
- People on foot get a link under or over the tracks, with an underpass first.
- Until that link opens, their crossing stays open, with proper warnings or gates.
- A commuter rail line keeps its existing crossings but gets no new ones. See [Freeway-scale Transit](/patterns/freeways/freeway-transit/).
- A new trail crossing at track level is a last resort. See [Rail-with-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/).

No town decides this alone. The railroad, the state and the town all have a say.

### Humped crossings

A long or low truck can get stuck on the tracks where the road rises sharply over them. The lasting fix is to rebuild the approaches.

Until then, warn drivers. The national sign manual says the Low Ground Clearance sign (W10-5) *should* go ahead of a crossing humped enough to catch a vehicle, and requires a plaque with it.<Citation index={11} /> The Commonway System asks for both at every humped crossing that can't be fixed yet, which is its own rule.

### Queues near an intersection

Cars waiting at a nearby intersection can back up onto the tracks.

- A traffic signal within 200 ft of the tracks should be linked to the crossing, so it clears waiting cars before a train arrives.<Citation index={12} />
- That signal needs battery backup.<Citation index={1} /> Signals beside railroad crossings come first when a town adds it. See [Traffic Signal](/patterns/elements/traffic-signal/).
- A roundabout within 200 ft needs an engineering study.<Citation index={12} />
- Where the rail line runs through the middle of the intersection itself, a [signal](/patterns/intersections/signal/) is used instead of a roundabout.

### Sight lines

At a crossing without lights or gates, people have to see the train in time. How far depends on train speed and on how long they take to cross. The federal table runs from 105 to 715 ft of clear view along the track for a car, 255 to 1,783 ft for a long truck and 180 to 1,235 ft for a person walking, for trains from 10 to 70 mph.<Citation index={1} /> The railroad may ask for more.

### How strong the evidence is

Federal rules give each treatment a rating. Four-quadrant gates, which block both sides of the road, are rated 77 to 92% effective, and dividers that stop drivers going around the gate 75 to 80%.<Citation index={13} /> These ratings are set by regulation, not measured at the crossing in question.

The wider trend is not good. Crash rates at US crossings have risen in recent years and wiped out earlier gains.<Citation index={14} />

## Related patterns

<div class="cw-links">

- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (the link under or over the tracks)
- [Rail-with-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/) <IdPill id="CDR-RWT-04" /> (trails beside active tracks, and how they cross)
- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (for a nearby intersection linked to the crossing)
- [Industrial Collector](/patterns/collectors/industrial-collector/) <IdPill id="COL-IND-03" /> (where rail spurs and long trucks are common)
- [Rural Collector / Farm-to-Market Road](/patterns/collectors/rural-collector/) <IdPill id="COL-FTM-02" /> (rail spurs in farm country)
- [Freight Railroad](/patterns/transit/freight-railroad/) <IdPill id="TRN-FRR-03" /> (the line that crosses)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration and Federal Railroad Administration, *Highway-Rail Crossing Handbook*, Third Edition (2019), PDF pages 32 to 34, 41, 42, 48, 97, 121 and 143.](https://ntlrepository.blob.core.windows.net/lib/68000/68700/68755/FHWA-SA-18-040.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [City of Detroit, *Detroit Street Design Guide* (October 2021), PDF pages 60, 63, 77, 87 to 90 and 93.](https://detroitmi.gov/sites/detroitmi.localhost/files/2021-12/SFP_DesignGuide_20210930%20(3).pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Inspectie Leefomgeving en Transport (Netherlands), rail safety report for 2025 (in Dutch).](https://www.tweedekamer.nl/downloads/document?id=2026D61714)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Wisconsin Department of Transportation, *Bicycle Facility Design Handbook*, Section 2.7, PDF pages 34 to 36.](https://wisconsindot.gov/documents/projects/multimodal/bike/facility.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Complex Intersections."](https://nacto.org/publication/urban-street-design-guide/intersections/complex-intersections/)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte*, PDF page 27 (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Florida Department of Transportation, *FDOT Design Manual* (2024), Section 220, "Railroads."](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2024/2024fdm220rr.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R302.6.4 and R305.2.5.](https://www.access-board.gov/prowag/complete.html)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [Montgomery County (Maryland) Department of Transportation, *Accessible Design Guide*, Section 5.2.3.5, PDF page 26.](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 8E.04, detectable warnings, and Section 8E.09, pedestrian gates.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 8B.16, "Low Ground Clearance Grade Crossing Sign (W10-5)."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 8A.12, roundabouts near crossings, and Section 8D.09, traffic signals near crossings.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [49 CFR Part 222, Appendix A, "Approved Supplementary Safety Measures."](https://www.law.cornell.edu/cfr/text/49/appendix-A_to_part_222)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Congressional Research Service, *Freight Rail Safety Issues in the 119th Congress*, R47911 (August 2025), PDF page 4.](https://www.everycrsreport.com/files/2025-08-01_R47911_fc1876f79f813902ffcaed338a0f02695570149a.pdf)
