---
title: Alley
description: A narrow back street, designed for 10 mph, that reaches the rear or side of buildings, where people walking come first and service vehicles always have access.
patternId: LOC-ALY-02
status: recommended
date: 2026-08-29
image: /patterns/loc-aly-02-alley.png
llms: A narrow back street, designed for 10 mph, that reaches the rear or side of buildings, where people walking come first and service vehicles always have access. New alleys get 20 ft of public land.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/loc-aly-02'

  const guidanceRows = [
    {
      label: 'Speed',
      cells: [
        { summary: '10 mph.', content: ['10 mph, held by the design. Finished alleys are measured: 85 of 100 drivers at or under 15 mph.'] },
        { summary: 'Not researched.', content: [{ note: 'No federal or state speed for alleys was found.' }] },
        { summary: '5 to 10 mph.', content: ['5 to 10 mph, as an option for shared streets and alleys.', { cite: 2 }] },
        { summary: 'City guide: no speed limit given.', content: ['City guide, San Diego: no speed limit given, but curves must allow the sight distance a driver needs at 15 mph.', { cite: 4 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch speed for alleys was found.' }] },
      ],
    },
    {
      label: 'Width',
      cells: [
        { summary: '20 ft for new alleys. Narrower old ones stay.', content: ['20 ft of public land for new alleys. Narrower old ones stay: one-way with about 10 ft clear, and walking and handcarts only below that.'] },
        { summary: 'State example: 18 ft two-way, 9 ft one-way.', content: ['New Jersey: 18 ft of paving for two-way alleys and 9 ft for one-way.', { cite: 5 }, ' In 22 ft and 11 ft of public land.', { cite: 14 }, ' Florida, traditional neighborhoods: at least 12 ft of paving in 20 ft.', { cite: 18 }] },
        { summary: 'Drawings only: 20 and 28 ft.', content: ['No minimum. The commercial alley drawing shows a 10 ft path in 20 ft of public land; the green alley shows 14 ft in 28 ft.', { cite: 1 }, { cite: 6 }] },
        { summary: 'City guides: 20 ft.', content: ['City guides. Los Angeles: 20 ft, or 30 ft beside industrial land.', { cite: 3 }, ' San Diego: 20 ft, paved full width.', { cite: 4 }, ' Portland: 20 ft for two-way alleys with 18 ft for driving, and 12 ft for one-way with 10 ft for driving.', { cite: 7 }, ' Seattle: a 20 ft commercial alley.', { cite: 15 }] },
        { summary: 'Back paths: at least 4.9 ft.', content: ['A city example, Den Helder: a back path, for walking, bikes and bins, is at least 4.9 ft (1.50 m).', { cite: 17 }, { note: ' No Dutch width for service alleys was found.' }] },
      ],
    },
    {
      label: 'Walking and biking',
      cells: [
        { summary: 'Open to both, on one shared surface.', content: ['Open to people walking and biking, on one shared surface without curbs.'] },
        { summary: 'Not researched.', content: [{ note: 'No federal or state rule for sharing an alley was found.' }] },
        { summary: 'Shared or walking only; good bike links.', content: ['Alleys can be shared or walking only, and make good low-speed bike links. Signs and posts make clear who may use them.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['City guides, Los Angeles and San Diego: nothing on sharing the alley itself.', { cite: 3 }, { cite: 4 }] },
        { summary: 'City example: rear paths best avoided.', content: ['A city example, Utrecht: better not to build paths behind homes, because they give burglars a way in.', { cite: 8 }] },
      ],
    },
    {
      label: 'Where it meets the street',
      cells: [
        { summary: 'The sidewalk runs across, level.', content: ['The sidewalk runs straight across at its own level, and drivers leaving the alley stop before it.'] },
        { summary: 'State example: sidewalk unbroken, drivers stop.', content: ['Washington State: an alley does not break the sidewalk, and drivers coming out must stop before crossing it.', { cite: 9 }] },
        { summary: 'Raise the opening to sidewalk level.', content: ['Raise the alley opening to sidewalk level, and add rumble strips and warning signs where views are poor.', { cite: 6 }] },
        { summary: 'City guide: curb ramps on both sides.', content: ['City guide, San Diego: curb ramps on both sides of the opening. Alleys should not open onto streets of four or more major lanes.', { cite: 4 }] },
        { summary: 'Not researched.', content: [{ note: 'No Dutch guidance specific to alleys was found.' }] },
      ],
    },
    {
      label: 'Paving and drainage',
      cells: [
        { summary: 'Slope to the center, then to the street.', content: ['Pave flush to the edges and slope to a center line that drains to the street. Paving that drains suits alleys with few trucks and a cleaning plan.'] },
        { summary: 'Not researched.', content: [{ note: 'No federal or state paving rule for alleys was read.' }] },
        { summary: 'Paving that drains, light in color.', content: ['Paving that drains and reflects heat. Sweeping and plowing may be harder, so use materials that stand up to plows.', { cite: 1 }] },
        { summary: 'City guide: slope first.', content: ['City guide, Chicago: slope every alley to its center and on to the street. Add paving that drains, with underdrains where soil drains slowly.', { cite: 10 }] },
        { summary: 'City example: a drain under the path.', content: ['A city example, Den Helder: new and renewed back paths on city land get a drain pipe, with gullies at most 82 ft (25 m) apart.', { cite: 17 }] },
      ],
    },
    {
      label: 'Gates',
      cells: [
        { summary: 'A last resort.', content: ['A last resort, run by residents, and never on a walking or biking link people need.'] },
        { summary: 'Not researched.', content: [{ note: 'No federal or state rule was read.' }] },
        { summary: 'Not specified.', content: ['Its alley pages say nothing about gates.', { cite: 1 }, { cite: 6 }] },
        { summary: 'Not specified.', content: ['City guides, Los Angeles and San Diego: nothing about gates on their alley pages.', { cite: 3 }, { cite: 4 }] },
        { summary: 'City example: closing rear paths is an option.', content: ['A city example, Utrecht: where a path behind homes exists, closing it to people who don\'t live there is one solution.', { cite: 8 }] },
      ],
    },
  ]
</script>

A narrow back street that reaches the rear or side of buildings, for garages, deliveries, garbage collection and utilities. People walking come first, and service vehicles always have access.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case. Undeveloped and Rural contexts are unlikely to carry a purpose-built alley.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[10]}>
10 mph, half the usual Local limit, because people walking share a narrow space with trucks and cars.

Where state law doesn't allow a 10 mph limit, design the street for 10 mph anyway, post the lowest limit the law allows, add an advisory sign showing 10 mph, and ask the state to allow the lower limit.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'freight', 'bicycle', 'vehicle', 'transit'] }]}>
People walking come first, as on every Local street. Service vehicles come second, ahead of their usual last place, because service access is what an alley is for, and that access is guaranteed. NACTO treats alleys as places that can be shared, walking only, or low-speed bike links, and keeps truck access where vehicles are allowed.<Citation index={1} /><Citation index={6} />

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

This table covers only what differs from [Default (Standard Local Street)](/patterns/local-streets/default/). The Complete Streets coalition publishes no dimensions, so that column uses city guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Alley design guidance by source, from the Commonway System answer through state examples, NACTO, city guides, and Dutch practice" />

## Design notes

An alley keeps garages, trash bins and deliveries off the street in front, so the main street needs fewer driveways.<Citation index={1} /> Putting service vehicles second doesn't raise their speed.

### Holding 10 mph

A new alley 20 ft wide is as wide as a [Default](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> roadway, so it needs humps, planters or bends to hold 10 mph. Humps alone aren't enough: they need closer spacing than on a 20 mph street, and other features with them. See [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" />.

A new 20 ft alley may have planters on alternating sides that leave 14 ft clear, with humps between them. No source was found for planters in alleys; this is the Commonway System's own judgment. An alley that homes rely on for fire access keeps the full 20 ft clear, with humps only. The drawing's 4 ft center drain follows one Texas city's standard alley.<Citation index={16} />

A finished alley has to pass a speed test: 85 of 100 drivers at or under 15 mph. If it fails, add more slowing features, not just signs. The pass mark is the Commonway System's own.

An alley has no separate walking path, so very low speed and little traffic are what protect people who can't see or hear a car coming.

### Old, narrow alleys

An old alley under 20 ft is worth keeping. With about 10 ft clear it runs one-way. Below that it is for walking and handcarts only. The 10 ft line is the Commonway System's judgment, though Portland, Oregon uses the same width for driving in its one-way alleys.<Citation index={7} />

### Trucks and fire access

- Leave room for the garbage truck that really uses the alley. A dead-end alley needs a place to turn around.<Citation index={11} />
- Where homes depend on the alley for fire access, keep the full 20 ft clear and ask the fire department.
- No parking that blocks the way. Portland bans it in alleys altogether.<Citation index={7} />

### Gates

A gate ends walking and biking through an alley, so it is a last resort. All of these have to be true:

- Burglary is a proven problem, and other fixes were tried first.
- Residents run the gate.
- The alley isn't a walking or biking link people need.
- Residents, fire crews, utilities and garbage collection can all get in.
- The gate is reviewed every few years.

The evidence is about burglary in the UK only. A review found six studies with comparison areas, and burglary fell more where alleys were gated. The result held, though smaller, after adjusting for studies that may be missing.<Citation index={12} />

### Lighting

Aim warm, low lights down at the alley. NACTO calls good lighting essential,<Citation index={1} /> but it isn't proven to cut crime: in one Chicago neighborhood, reported nighttime offenses in alleys rose 40% in the six months after lights were made brighter, against 19% in a similar area without the change. The authors think more people noticing and reporting is the likelier reason.<Citation index={13} /> See [Pedestrian-Scale Lighting](/patterns/elements/pedestrian-scale-lighting/) <IdPill id="ELM-PSL-27" />.

No study of crashes in alleys was found.

On a bridge, or where it passes under a rail viaduct, this pattern's shared surface and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (the normal Local order, which this pattern changes by moving service vehicles up to second)
- [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/) <IdPill id="INT-DCC-09" /> (whether a property needs a driveway on the street in front, or can use the alley)
- [Curb Cut / Driveway Apron](/patterns/elements/curb-cut-driveway-apron/) <IdPill id="ELM-CCA-04" /> (the shape of the crossing where the alley meets the sidewalk)
- [Pervious Pavement](/patterns/elements/pervious-pavement/) <IdPill id="ELM-PVP-22" /> (paving that drains, and where not to use it)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Green Alley."](https://nacto.org/publication/urban-street-design-guide/streets/green-alley/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Design Speed."](https://nacto.org/publication/urban-street-design-guide/design-controls/design-speed/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Los Angeles Bureau of Engineering, street design manual, Section E 513, "Widths" (revised 1970; city guide).](https://completestreetdesignmanual.engineering.lacity.gov/e-500-design-criteria-special-street-components-and-projects/e-510-alleys/e-513-widths)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of San Diego, *Street Design Manual*, Chapter 2, Section 2.2, "Alleys" (city guide).](https://www.sandiego.gov/sites/default/files/2024-12/sdmu-ch2.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21-4.2, Table 4.3 (June 2007 supplement, from the New Jersey State Library).](https://dspace.njstatelib.org/server/api/core/bitstreams/4f5476ea-fc87-4f40-88cf-cef4ed65a4bd/content) The current edition's table was not read.
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Commercial Alley."](https://nacto.org/publication/urban-street-design-guide/streets/commercial-alley/)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation, *Development Review Manual: Creating Public Streets and Connections*, Table 4, "Alleys" (city guide).](https://www.portland.gov/transportation/documents/pbot-development-review-manual-creating-public-streets-and-connections/download)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 117, paths behind homes (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Section 1510.08(2), "Sidewalks at Driveways."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [City of Chicago, *The Chicago Green Alley Handbook* (2010), from an EPA web archive (city guide).](https://19january2017snapshot.epa.gov/sites/production/files/2015-11/documents/green_alley_handbook_2010.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [Los Angeles Bureau of Engineering, street design manual, Section E 514, "Alley Termination" (city guide).](https://completestreetdesignmanual.engineering.lacity.gov/e-500-design-criteria-special-street-components-and-projects/e-510-alleys/e-514-alley-termination)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [A. Sidebottom et al., "Gating Alleys to Reduce Crime: A Meta-Analysis and Realist Synthesis," *Justice Quarterly* 35(1), 2018.](https://discovery.ucl.ac.uk/id/eprint/1540036/1/Bowers_6-7-2018_Gating%20All.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [E. Morrow and S. Hutton, *The Chicago Alley Lighting Project: Final Evaluation Report* (2000), PDF pages 8 to 13.](https://www.csu.edu/cerc/researchreports/documents/ChicagoAlleyLightingProject2000_000.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21-4.2, Table 4.3 (text through September 2023), PDF page 55.](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [City of Seattle, *Streets Illustrated*, Section 2.16, "Commercial Alley" (city guide).](https://streetsillustrated.seattle.gov/street-type-standards/commercial-alley/)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [City of New Braunfels, Texas, standard drawing ST-024, "Alley, Zero Lot Line/Townhouse" (July 2008).](https://www.newbraunfels.gov/DocumentView.aspx?DID=1089)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [Gemeente Den Helder, *Leidraad Inrichting Openbare Ruimte 2023-2024*, requirement 4.4-3, PDF pages 85 to 86 (in Dutch).](https://zoek.officielebekendmakingen.nl/gmb-2023-507248.pdf)
18. <span id="ref-18"></span><EvidenceChip tier="legal" /> [Florida DOT, *Florida Greenbook* (2023), Chapter 19, alleys, pages 19-14 to 19-15.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/floridagreenbook/2023/2023floridagreenbook.pdf) Not reopened on 2026.12.30.
