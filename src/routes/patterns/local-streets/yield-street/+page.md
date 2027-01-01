---
title: Yield Street
description: A quiet two-way street with parking on both sides and one shared lane between, so a driver pulls into a gap to let an oncoming car pass.
patternId: LOC-YLD-07
status: recommended
date: 2026-08-29
image: /patterns/loc-yld-07-yield-street-2.png
llms: A quiet two-way street with parking on both sides and one shared lane between, so a driver pulls into a gap to let an oncoming car pass. It is 26 ft curb to curb and carries at most 1,000 vehicles a day.
---

<script>
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/loc-yld-07'

  const guidanceRows = [
    {
      label: 'Roadway width',
      cells: [
        { summary: '26 ft with parking on both sides; 28 ft at most.', content: ['26 ft curb to curb with parking on both sides: two 7 ft parking lanes and one shared 12 ft lane. 28 ft at most.'] },
        { summary: 'State guide: 28 ft with parking on both sides.', content: ['Oregon: 28 ft with parking on both sides, or 24 ft with parking on one.', { cite: 2 }, ' FHWA, for small towns: 12 to 20 ft for the shared travel area. At 15 ft or less, cars need places to pull over.', { cite: 3 }] },
        { summary: '24 to 28 ft with parking on both sides.', content: ['24 to 28 ft with parking on both sides, and as little as 16 ft with parking on one.', { cite: 1 }] },
        { summary: 'City guides: 25 to 26 ft.', content: ['City guides. Seattle: 25 ft, as two 7 ft parking lanes and an 11 ft lane.', { cite: 4 }, ' Portland: 26 ft with two parking lanes, in lower-density zones.', { cite: 5 }] },
        { summary: 'No such type; closest is 3.50 to 5.00 m.', content: ['The Dutch sources read describe no street of this type. Their ideal shared roadway is 5.80 m (19 ft), wide enough for two trucks to pass at walking pace.', { cite: 6 }, ' The closest street found is Utrecht\'s standard residential street, with parking on one side: a shared roadway of 3.50 to 5.00 m (11.5 to 16.4 ft).', { cite: 14 }, ' The town of Aalsmeer puts a slowing feature about every 75 m (246 ft) on 30 km/h streets, 100 m (328 ft) at most.', { cite: 15 }] },
      ],
    },
    {
      label: 'Traffic volume (vehicles per day)',
      cells: [
        { summary: 'Up to 1,000.', content: ['Up to 1,000, half of the Default\'s ceiling. A busier street uses the Default.'] },
        { summary: 'State guide: under 1,000.', content: ['Oregon: under 1,000 a day, a 12 to 14 ft clear lane is enough if there are frequent places to pull over.', { cite: 2 }] },
        { summary: 'Not specified.', content: ['Asks for low expected speeds and gives no volume.', { cite: 1 }] },
        { summary: 'City guide: low to medium.', content: ['City guide, Seattle: low to medium volume, without a number.', { cite: 4 }] },
        { summary: 'No number.', content: ['Utrecht says its 3.50 m (11.5 ft) roadway suits light traffic, without a number.', { cite: 14 }] },
      ],
    },
    {
      label: 'Parking',
      cells: [
        { summary: 'No more than 60% full.', content: ['No more than 60% full at the busiest time.'] },
        { summary: 'State guide: curb parking not the main supply.', content: ['Oregon: provide enough other parking that the curb is not the main supply, so gaps stay open.', { cite: 2 }] },
        { summary: '40 to 60% full or less, staggered.', content: ['Best where 40 to 60% or less of the curb is in use and homes have plenty of parking of their own. Staggered parking works better.', { cite: 1 }] },
        { summary: 'City guide: on site or off alleys.', content: ['City guide, Seattle: parking on site or reached from alleys, noting that curb demand may be high.', { cite: 4 }] },
        { summary: 'One side, in the closest match.', content: ['Utrecht\'s closest street has parallel parking on one side only, 2.00 m (6.6 ft) wide.', { cite: 14 }] },
      ],
    },
    {
      label: 'Passing gaps',
      cells: [
        { summary: '20 ft clear, at least every 300 ft.', content: ['A gap with 20 ft clear at least every 300 ft, planned and marked rather than left to chance. Make it about 40 ft long. The length is borrowed: Queensland asks for a gap of two parking spaces, 12 m (39 ft), on a two-way street with parking on one side,', { cite: 16 }, ' and IPWEAQ sets passing places at 10 m (33 ft) at least.', { cite: 17 }] },
        { summary: 'Every 200 to 300 ft.', content: ['FHWA, for small towns: pull-outs every 200 to 300 ft where the travel area is 15 ft or narrower, and openings 16 to 20 ft wide for fire trucks at the same spacing.', { cite: 3 }, ' Oregon: driveways usually leave enough gaps.', { cite: 2 }] },
        { summary: 'Not specified.', content: ['Recommends staggered parking, without a spacing for gaps.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['City guide, Seattle: no gap spacing on its page for this street type.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['The Utrecht and Aalsmeer pages read give no gap spacing or length.', { cite: 14 }, { cite: 15 }] },
      ],
    },
    {
      label: 'Fire access',
      cells: [
        { summary: '12 ft clear, with fire department agreement.', content: ['At least 12 ft clear everywhere, plus the 20 ft gaps, and the fire department\'s written agreement every time.'] },
        { summary: 'Model code: 20 ft.', content: ['The model fire code asks for at least 20 ft.', { cite: 7 }, ' Some states let local street standards decide instead, as Oregon does after the fire department is consulted.', { cite: 8 }] },
        { summary: 'Not specified.', content: ['Its page for this street type gives no fire access width.', { cite: 1 }] },
        { summary: 'City example: 18 ft for one way plus parking.', content: ['City example, Seattle: new one-way streets with parking need at least 18 ft.', { cite: 9 }] },
        { summary: 'City example: 3.25 m plus clearance.', content: ['A city example, Utrecht, for emergency routes: 3.25 m (10.7 ft) of roadway with 0.5 m (1.6 ft) clear on each side.', { cite: 10 }] },
      ],
    },
    {
      label: 'Signs and markings',
      cells: [
        { summary: 'No center line; few signs.', content: ['No center line and no lane markings. A two-way traffic sign where the street is new or confusing.'] },
        { summary: 'None needed; a two-way sign if confusing.', content: ['FHWA, for small towns: no markings are needed and no center line should be drawn. A two-way traffic sign (W6-3) helps if there is confusion.', { cite: 3 }] },
        { summary: 'Few signs; mark two-way where new.', content: ['Minimal signs and striping. Sign two-way travel at transitions or where the street is new.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['City guide, Seattle: no signs or markings on its page for this street type.', { cite: 4 }] },
        { summary: 'No center line, in the closest match.', content: ['Utrecht\'s closest street is drawn with no center line.', { cite: 14 }, { note: ' No Dutch guidance for yield streets as a type was found.' }] },
      ],
    },
  ]
</script>

A quiet two-way street with parking on both sides and one shared lane between, so a driver pulls into a gap to let an oncoming car pass.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Urban fits where traffic stays at or below 1,000 vehicles a day and no more than 60% of the parking is full. Rural is an edge case. Undeveloped and Core are unlikely pairings.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
20 mph, designed and posted, as on the Local default.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
Follows the normal Local order.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

This table covers only what differs from [Default (Standard Local Street)](/patterns/local-streets/default/). The Complete Streets coalition publishes no dimensions, so that column uses city guides, each labeled as one.

<GuidanceTable rows={guidanceRows} caption="Yield Street design guidance by source, from the Commonway System answer through federal and state guidance, NACTO, city guides, and Dutch practice" />

## Design notes

The test between the two basic Local streets is simple. On a [Default](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />, two cars can pass slowly without pulling over. On a Yield Street they can't. Sidewalks, corners and everything else not covered here follow the Default.

### When it works

The Recommended badge depends on four conditions, all together:

- Traffic is 1,000 vehicles a day or less.
- No more than 60% of the parking is full.
- There are regular gaps to pull into.
- The fire department has agreed in writing.

A street that can't meet them is better built as a Default. So is one where residents have nowhere else to park, because a full curb leaves no gaps.

### Width

| Curb to curb | Parking | Clear lane with 7 ft parking | Result |
| --- | --- | --- | --- |
| 28 ft | Both sides | 14 ft | The most allowed; least slowing |
| 26 ft | Both sides | 12 ft | The normal street |
| 24 ft | Both sides | 10 ft | No room to spare for a fire truck |
| 16 ft | One side | 9 ft | Too narrow for a fire truck |

NACTO accepts the last two.<Citation index={1} /> The Commonway System doesn't, because a fire truck is about 10 ft wide from mirror to mirror and needs room beside it to work.<Citation index={2} />

### Fire trucks, deliveries and garbage collection

The lane is blocked whenever a truck stops in it, so the gaps have to be real. Driveways, hydrants, crossings and marked no-parking stretches can all make one.

Seattle shows what happens when a street is too narrow. On one side of 14th Avenue West, a roadway about 15 ft wide, fire trucks had trouble getting through. In 2026 the city announced a six-month trial that lets only cars under 62 in wide park there, to keep 9.5 ft clear.<Citation index={9} />

### Biking

People biking share the lane. A driver has no room to pass safely in 12 ft and waits behind, which suits short blocks and little traffic.

### Does it slow traffic?

A little. Narrow streets with parked cars tend to be slower, but width doesn't hold 20 mph by itself, so the Default's slowing features every 200 to 250 ft still apply.

- Around San Francisco Bay, average speeds on nearly 50 streets differed by about 4 mph between the narrowest and the widest. Narrow streets with full curbs slowed drivers most.<Citation index={11} />
- In the UK, parking on both sides cut speeds by about 1.5 to 5 mph. The authors call the safety effect unclear, because parked cars also hide people crossing.<Citation index={12} />
- In Auckland, New Zealand, dense curb parking went with 8 times the odds of a child being hit (190 injured children).<Citation index={13} />

No study was found of crashes on yield streets as a type, so this publication doesn't call them safer.

On a bridge, or where it passes under a rail viaduct, this pattern's sidewalks and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (the baseline, where two cars can pass)
- [Living Street / Woonerf](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> (goes further: people walking share the whole roadway)
- [Curb Extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" /> (keeps corners clear and the street narrow when no cars are parked)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Yield Street."](https://nacto.org/publication/urban-street-design-guide/streets/yield-street/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [State of Oregon, *Neighborhood Street Design Guidelines* (November 2000), pages 5, 11 to 12 and 16 to 20, from New Jersey DOT's copy.](https://nj.gov/transportation/works/njfit/pdf/neighstreet.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), "Yield Roadway," pages 2-5 to 2-6.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Streets Illustrated*, "Neighborhood Yield" street type (city guide).](https://streetsillustrated.seattle.gov/street-type-standards/neighborhood-yield/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Portland Bureau of Transportation, *Development Review Manual: Creating Public Streets and Connections*, Table 1 (city guide).](https://www.portland.gov/transportation/documents/pbot-development-review-manual-creating-public-streets-and-connections/download)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), PDF page 19, as published by the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [2021 Seattle Fire Code, Appendix D, page D-1, which reprints the model International Fire Code's note on its 20 ft minimum.](https://seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf) The model code's own Section 503 was not read.
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Oregon Revised Statutes 368.039, local road standards and fire codes.](https://oregon.public.law/statutes/ors_368.039)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, "14th Ave W Emergency Vehicle Access Project" (updated September 9, 2026).](https://www.seattle.gov/transportation/projects-and-programs/current-projects/14th-ave-w-safety-improvements)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 47, emergency routes (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [J. Daisa and J. Peers, "Narrow Residential Streets: Do They Really Slow Down Speeds?," pages 2 to 5, from the city of Golden Valley, Minnesota.](https://www.goldenvalleymn.gov/DocumentCenter/View/507/Narrow-Residential-Streets-Do-They-Really-Slow-Down-Speeds-PDF)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [I. York et al., *The Manual for Streets: Evidence and Research*, TRL Report 661 (2007), Table 5.1 (PDF page 20) and summary.](https://assets.publishing.service.gov.uk/media/5a79e60ced915d6b1deb426a/manualforstreetsevidence.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [I. Roberts et al., "Effect of environmental factors on risk of injury of child pedestrians by motor vehicles: a case-control study," *BMJ* 310 (1995), pages 91 to 94.](https://pmc.ncbi.nlm.nih.gov/articles/PMC2548498) Only the abstract was read.
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 123, standard residential street (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [Gemeente Aalsmeer, *LIOR 2024*, PDF page 64, speed measures on 30 km/h streets (in Dutch).](https://www.aalsmeer.nl/sites/aalsmeer/files/2024-12/LIOR%20Aalsmeer%202024.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [Economic Development Queensland, Practice Note 11, "Parking analysis plans," page 2.](https://www.edq.qld.gov.au/wp-content/uploads/2025/11/practice-note-11-parking-analysis.pdf)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [IPWEAQ, *Street Design Manual: Walkable Neighbourhoods* (2020), page 102.](https://dsdmipprd.blob.core.windows.net/general/street-design-manual.pdf)
