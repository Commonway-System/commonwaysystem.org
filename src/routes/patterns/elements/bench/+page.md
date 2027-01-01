---
title: "Bench"
description: "A seat placed beside a walking route, plaza or bus stop, so people who can't walk far without resting can still make the trip."
patternId: ELM-BCH-31
status: recommended
date: 2026-08-31
image: /patterns/elm-bch-31-bench.png
llms: "A seat placed beside a walking route, plaza or bus stop, so people who can't walk far without resting can still make the trip. About every 160 ft on main walking streets and routes to transit, and every 330 ft on trails."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-bch-31'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A seat placed beside a walking route, plaza or bus stop, so people who can't walk far without resting can still make the trip.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

For many people, a street without seats is a street they can't use. In a London study quoted in UK guidance, about 30% of people with an impairment who could walk at all managed no more than 50 m (164 ft) without stopping or severe discomfort.<Citation index={1} />

## Key considerations

### Spacing

- **Main walking streets and routes to transit:** about every 160 ft. UK guidance says no more than 50 m (164 ft) apart.<Citation index={1} />
- **Trails and paths:** about every 330 ft, from the UK's 100 m for countryside paths.<Citation index={1} /> Montgomery County, Maryland, goes further: an accessible bench at least every 200 ft on shared-use paths.<Citation index={2} />
- **Bus stops:** a seat wherever there is room. See [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" />.

### Size and position

Benches go beside the walking path, never in it.

| Part | Dimension |
| --- | --- |
| Seat height | About 18 in; federal building standards use 17 to 19 in<Citation index={3} /> |
| Seat depth | 20 to 24 in<Citation index={3} /> |
| Back | Yes, for support |
| Armrests, where used | About 8 in above the seat, and the same along the whole row<Citation index={1} /> |
| Clear space for a wheelchair | 30 by 48 in at the end of the bench, at half or more of the benches in each group and at every bench at a transit stop<Citation index={4} /> |
| From the sidewalk's walking path | 3 ft, joined by paving<Citation index={2} /> |
| From the roadway, at a bus stop | 5 ft<Citation index={2} /> |

The seat sizes come from rules for buildings and their sites, not streets. The Commonway System borrows them.

### Comfort

- Shade where possible, a view of the street, and some distance from noise and exhaust.<Citation index={2} />
- A color that stands out from the paving, for people with low vision, and a seat that drains.<Citation index={1} />

### Benches that stop people lying down

The Commonway System recommends against a bench designed only to stop people lying down. That is a statement of values. An exception is made in writing, and shows the problem, what else was tried, and why this is better than not doing it. Armrests that help people sit and stand are welcome.

Research here is thin. At least one scholar finds the case against these designs hard to defend and asks for more evidence.<Citation index={5} />

## Related patterns

<div class="cw-links">

- [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" /> (seating while waiting)
- [Plaza / Parklet](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" /> (places built for sitting)
- [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" /> (the shade)
- [Trash / Recycling Receptacle](/patterns/elements/trash-recycling-receptacle/) <IdPill id="ELM-TRR-32" /> (a common companion)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [UK Department for Transport, *Inclusive Mobility* (December 2021): walking distances (PDF page 26), seating (page 31), seat design (page 102) and countryside paths (page 124).](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1044542/inclusive-mobility-a-guide-to-best-practice-on-access-to-pedestrian-and-transport-infrastructure.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, Sections 7.2.3.3.2 (seating), 8.2.3.7 (shared-use paths) and 17.2.3.4.2 (transit stops).](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Section 903, "Benches."](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R209.6, "Benches," and Section R404, "Clear Spaces."](https://www.access-board.gov/prowag/complete.html)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Karl de Fine Licht, "Hostile Urban Architecture: A Critical Discussion of the Seemingly Offensive Art of Keeping People Away," *Etikk i Praksis* 11(2) (2017).](https://research.chalmers.se/en/publication/253746) Only the abstract was read.
