---
title: "Hillside Stairs and Public Elevators"
description: "Public stairs, elevators and outdoor escalators that carry a walking route up a slope too steep or too long for a sidewalk."
patternId: FAC-HSE-15
status: recommended
date: 2027-01-01
image: /patterns/fac-hse-15-hillside-stairs-public-elevators.png
llms: "Public stairs, elevators and outdoor escalators that carry a walking route up a slope too steep or too long for a sidewalk. Stairs are kept as public streets, lit and maintained, and a step-free way up is always provided."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-hse-15'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A public way up a hill on foot: stairs, elevators or outdoor escalators that join streets a sidewalk can't.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

On a hill, two streets a few hundred feet apart can be a long walk from each other by road. A public stair cuts the walk to minutes and can put a bus stop, school or shop within reach. Seattle has more than 500 public stairways, many serving schools, parks and bus stops.<Citation index={1} />

Stairs alone leave out wheelchair users and many others. US guidelines say stairs and escalators are never part of the accessible route.<Citation index={2} />

## Key considerations

### Treat a stair as a street

Give it a name, put it on maps, light it, inspect it and clear it of leaves and snow. Seattle inspects its stairways and repairs or rebuilds them.<Citation index={1} /> Keep stairs open at all hours, like any street.

### Steps, landings and rails

| Part | Dimension |
| --- | --- |
| Riser (step height) | 4 to 7 in;<Citation index={2} /> about 6 in (150 mm) suits most people<Citation index={3} /> |
| Tread (step depth) | At least 11 in;<Citation index={2} /> about 12 in (300 mm) is better<Citation index={3} /> |
| Steps in one flight | 12 at most, 3 at least<Citation index={3} /> |
| Landing between flights | At least 1,200 mm (about 4 ft); about 6 ft (1,800 mm) is better<Citation index={3} /> |
| Width between handrails | At least 1,200 mm (about 4 ft); add a center rail above about 6 ft (1,800 mm)<Citation index={3} /> |
| Handrails | Both sides, 34 to 38 in high, continuous<Citation index={2} /> |
| Step edge marking | A contrasting stripe at least 1 in wide<Citation index={2} /> |

Every step in a flight is the same size, with no open risers.<Citation index={2} /> Warn blind people at the top and bottom with a textured surface, and avoid curved stairs.<Citation index={3} /> Put a bench on landings of long climbs. Use warm, shielded [walking-scale lights](/patterns/elements/pedestrian-scale-lighting/) <IdPill id="ELM-PSL-27" /> that stay on.

### A bike channel

A narrow ramp beside the steps lets people push a bike up. It helps, but it does not suit cargo bikes or many riders, so UK guidance counts it as inclusive only where another way serves everyone.<Citation index={4} /> Place it so it does not get in the way of the handrail.

### Always a step-free way

The Commonway System's own rule: every hillside stair route has a step-free way between the same two places, signed at both ends and about as direct. In order of preference:

1. A sidewalk or path that meets the grade rule. US guidelines allow no more than 5%, or, for a sidewalk beside a steeper street, the street's own grade.<Citation index={2} />
2. A public elevator, which also takes strollers and carts. It follows the federal elevator standards.<Citation index={2} />
3. A frequent bus or on-demand ride up the hill.

Keep the accessible way near the stairs, not hidden far off. Federal building and site rules say this for indoor and outdoor circulation alike.<Citation index={5} />

### Escalators

Outdoor escalators move many people who can walk, but not wheelchair users.

- **Hong Kong.** The Central to Mid-Levels system made about 99,000 pedestrian trips a day in late 2024. It runs one way at a time: down in the morning peak, up the rest of the day.<Citation index={6} /> The government reported in 2015 that it eased demand on transit but had not led many drivers to stop driving.<Citation index={7} />
- **Medellín, Colombia.** Six outdoor escalator sections climb the hillside neighborhood of Comuna 13. The city reports about 25,000 people a month use them.<Citation index={8} />

Escalators need stairs beside them, and they suit only busy climbs where someone will maintain them.

### Breakdowns, hours and money

A lift or escalator that is out of service cuts the route for the people who need it most. In Vitoria-Gasteiz, Spain, four hillside installations of moving ramps, escalators and elevators in the old town were all working at once on only about 22% of the 623 days from January 2021 to September 2022, a local news site reported. Some stoppages lasted only hours.<Citation index={9} />

Before building a machine, name who maintains it, stock spare parts, set a repair time, and plan a replacement ride. Post outages at both ends and online. US governments must keep required accessible features working, though short interruptions for repair are allowed.<Citation index={10} /> Machines run at least as long as the transit serving the hill.

## Related patterns

<div class="cw-links">

- [Funicular](/patterns/transit/funicular/) <IdPill id="TRN-FUN-06" /> (a longer, steeper climb on rails)
- [Urban Cable Car](/patterns/transit/urban-cable-car/) <IdPill id="TRN-UCC-05" /> (where the barrier is a river or valley)
- [Bench](/patterns/elements/bench/) <IdPill id="ELM-BCH-31" /> (rests along the way)
- [Pedestrian-scale Lighting](/patterns/elements/pedestrian-scale-lighting/) <IdPill id="ELM-PSL-27" /> (lighting the climb)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, "Stairway Maintenance Program."](https://www.seattle.gov/transportation/projects-and-programs/programs/bridges-stairs-and-other-structures/stairway-maintenance-program)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R203.9, R213, R302.4, R408 and R409.](https://www.access-board.gov/prowag/complete.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [UK Department for Transport, *Inclusive Mobility* (December 2021): steps and stairs (pages 45 to 47) and lighting (page 122).](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1044542/inclusive-mobility-a-guide-to-best-practice-on-access-to-pedestrian-and-transport-infrastructure.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [UK Department for Transport, *Cycle Infrastructure Design*, Local Transport Note 1/20 (2020), paragraphs 10.8.25 and 10.8.26.](https://assets.publishing.service.gov.uk/media/5ffa1f96d3bf7f65d9e35825/cycle-infrastructure-design-ltn-1-20.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Section 206.3 and its advisory note.](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Hong Kong Transport Department, "Central to Mid-Levels Escalator and Walkway System."](https://www.td.gov.hk/en/transport_in_hong_kong/pedestrians/hillside_escalator)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Government of Hong Kong, written reply on hillside escalator links and elevator systems (December 2015).](https://www.info.gov.hk/gia/general/201512/16/P201512160340_print.htm)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [City of Medellín, notice that all six sections of the Comuna 13 escalators are operating (in Spanish).](https://www.medellin.gov.co/es/sala-de-prensa/noticias/en-completa-normalidad-operan-los-seis-tramos-de-las-escaleras-electricas-de-la-comuna-13/)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [Gasteiz Hoy, "485 días con las rampas y ascensores del Casco Viejo parados" (2022, in Spanish).](https://www.gasteizhoy.com/485-dias-rampas-ascensores-casco-viejo-parados/)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [28 CFR § 35.133, "Maintenance of accessible features."](https://www.law.cornell.edu/cfr/text/28/35.133)
