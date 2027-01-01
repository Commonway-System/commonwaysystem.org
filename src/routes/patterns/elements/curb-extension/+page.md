---
title: "Curb Extension"
description: "A stretch of curb pushed out into the parking lane or shoulder, which shortens the crossing and lets people waiting to cross see and be seen."
patternId: ELM-CBE-02
status: recommended
date: 2026-08-31
image: /patterns/elm-cbe-02-curb-extension.png
llms: "A stretch of curb pushed out into the parking lane or shoulder, which shortens the crossing and lets people waiting to cross see and be seen. No parked cars or parklets within 20 ft of a crossing at 25 mph or less, or 30 ft at 26 to 35 mph."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-cbe-02'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A stretch of curb pushed out into the parking lane or shoulder, which shortens the crossing and lets people waiting to cross see and be seen.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

On a street with parking, people step out from between parked cars onto a wide crossing. Pushing the curb out puts them where drivers can see them, shortens the walk across, tightens the turn at a corner and keeps cars from parking at the crosswalk.<Citation index={1} /><Citation index={2} />

## Key considerations

### Forms

- **At a corner or crossing:** the usual form, wherever there is parking along the curb.<Citation index={1} />
- **At the entrance to a quiet street** (a gateway).<Citation index={3} />
- **In the middle of a block,** narrowing the roadway from both sides (a pinchpoint) or from alternate sides so drivers weave (a chicane).<Citation index={1} />
- **At a bus stop** (a bus bulb), so the bus stops without pulling to the curb. See [Transit Boarding Island](/patterns/elements/transit-boarding-island/) <IdPill id="ELM-TBI-41" /> where a bike lane passes the stop.

A raised or extended corner also counts as a slowing feature on a 20 mph [Local street](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />.

### Size

| Part | Dimension |
| --- | --- |
| Depth | 1 to 2 ft narrower than the parking lane,<Citation index={3} /> and never wider than the parking lane or shoulder<Citation index={4} /> |
| Length along the curb | At least the crosswalk width, preferably to the stop line;<Citation index={3} /> long enough to cover the clear corner below<Citation index={4} /> |

Bike lanes carry on past the extension.<Citation index={4} /> In shoulders, federal small town guidance says not to build one where it gets in the way of biking.<Citation index={5} /> Trucks and fire engines must still be able to turn, and where large trucks must roll over the corner, a low apron keeps the turn tight for cars.<Citation index={4} />

### Clear corners

This applies on every street, with or without a curb extension. These are the Commonway System's own rules.

| What | Rule |
| --- | --- |
| Parked cars and parklets, 25 mph or less | None within 20 ft of a crossing |
| Parked cars and parklets, 26 to 35 mph | None within 30 ft of a crossing |
| Low bike racks protected by posts | May use that space where local law allows |
| [Bike-share stations](/patterns/facilities/bike-share-station/) | The same, with the kiosk and tall panels kept outside that space |
| Trees | As close as 5 ft from the corner (NACTO)<Citation index={6} /> |
| Other plants within 30 ft of the corner | Under 2 ft tall |

No study measuring the crash effect of this rule was found. NACTO recommends no parking within 20 to 25 ft of an intersection,<Citation index={6} /> and Washington State law bans it within 20 ft of a crosswalk, or 30 ft where there is a signal, sign or beacon.<Citation index={4} />

### What the evidence shows

The gains to claim are shorter crossings and better visibility, not that more drivers stop.

- **Crashes:** a study of 94 Philadelphia intersections with one extension each found about 13% fewer crashes than at 269 similar ones, but the likely range ran from 35% fewer to 18% more.<Citation index={7} /> At 266 New York City sites, people walking killed or seriously injured fell 45%, with no comparison sites.<Citation index={8} />
- **Stopping for people:** a Minnesota study found no significant change at corners without signals.<Citation index={9} />
- **Speed:** usually 1 to 2 mph lower, up to 5 mph where lanes are squeezed.<Citation index={10} />

### Trial versions in paint and posts

A trial in paint and posts may go anywhere except a signal corner where drivers turn right on green across people walking. There, go straight to concrete. A trial is fine there if that turn is banned or has its own signal phase.

The evidence for this is thin. At two Minnesota signals with post extensions, drivers stopping for people walking fell from 87% to 75% for the two combined, and neither site showed a clear change alone.<Citation index={9} />

### Drainage and snow

An extension interrupts the gutter, so drainage has to be designed: new inlets, a drain across it, or a small island with a 1 to 2 ft gap along the old gutter.<Citation index={1} /> Plantings can take in rainwater. Snow plowing needs a plan.<Citation index={10} />

## Related patterns

<div class="cw-links">

- [Curb](/patterns/elements/curb/) <IdPill id="ELM-CRB-01" /> (corner radius and curb shapes)
- [Crosswalk](/patterns/elements/crosswalk/) <IdPill id="ELM-CRW-08" /> (the usual partner at a corner)
- [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> (raised crossings)
- [Median Island](/patterns/elements/median-island/) <IdPill id="ELM-MDI-45" /> (narrowing from the middle)
- [Modal Filter / Point Closure](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> (closing a street to through cars)
- [Plaza / Parklet](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" /> (space for people in the same lane)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Curb Extensions."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/curb-extensions/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Institute of Transportation Engineers, *Unsignalized Intersection Improvement Guide*, Treatment 64, "Install Curb Extensions at the Crosswalk."](https://toolkits.ite.org/uiig/treatments/64%20Curb%20Extensions.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Gateway."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/curb-extensions/gateway/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [WSDOT, *Design Manual*, Chapter 1510, Sections 1510.10(5) and (6), with the parking setback note before them.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), "Curb Extensions."](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Visibility / Sight Distance."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/visibility-sight-distance/)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Hu, Ben-Amos and Guerra, "The Effects of Curb Extensions on Traffic Crashes and Injuries," *Transportation Research Record* (2026).](https://doi.org/10.1177/03611981261425971) Only the abstract was read.
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [New York City DOT, *Safety Treatment Evaluation (2005-2018)* (2022).](https://nyc.gov/html/dot/downloads/pdf/safety-treatment-evaluation-2005-2018.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Minnesota Department of Transportation, behavior study of temporary and permanent pedestrian infrastructure (2026), Tables 3.6 to 3.8.](https://www.lrl.mn.gov/docs/2026/other/261201.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [Pennsylvania Department of Transportation, Publication 383, *Traffic Calming Handbook* (July 2012), curb extensions.](https://www.franklintownship.us/sites/g/files/vyhlif5586/f/news/pub_383.pdf)
