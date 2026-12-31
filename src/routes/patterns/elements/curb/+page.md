---
title: "Curb"
description: "The raised edge between the roadway and the sidewalk, median or roadside, which holds water in the gutter and marks where vehicles belong."
patternId: ELM-CRB-01
status: recommended
date: 2026-08-31
image: /patterns/elm-crb-01-curb.jpeg
llms: "The raised edge between the roadway and the sidewalk, median or roadside, which holds water in the gutter and marks where vehicles belong. Corner radius is 10 ft, up to 15 ft, and 5 to 10 ft where two Local streets meet."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-crb-01'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The raised edge between the roadway and the sidewalk, median or roadside, which holds water in the gutter and marks where vehicles belong.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A curb gives people walking a space that drivers can see is not theirs, carries rainwater to drains, and gives blind people an edge to find. It does not stop a car: Washington State's design manual says curbs are not intended to redirect vehicles.<Citation index={1} />

## Key considerations

### Height and shape

| Where | Curb |
| --- | --- |
| Facing car traffic: sidewalks, medians and refuge islands | Upright, about 6 in<Citation index={1} /> |
| Edges a person biking might touch | Low and sloped |
| Where trucks or buses must drive over | Sloped or 4 in or less, so it can be mounted<Citation index={1} /> |
| Streets at 40 mph or more | Washington avoids curbs where markings can do the job<Citation index={1} /> |

Older national guidance gave curbs of 3.9 to 8.9 in (100 to 225 mm) on local streets and 5.9 to 8.9 in (150 to 225 mm) on collectors.<Citation index={2} /> Curbs can get in the way of snow plows.<Citation index={1} />

### Beside a bike lane

A curb a rider might touch is low and sloped; the side facing car traffic stays upright. A low or sloped curb lets people ride closer to it: NACTO allows 8 in of shy distance beside a curb under 6 in, against 10 in beside an upright 6 in one.<Citation index={3} /> Dutch guidance for 19 mph (30 km/h) through streets uses forgiving, sloped curbs beside bike lanes.<Citation index={4} />

No crash study settles sloped against upright. An Amsterdam study watched 14,502 people biking: between 0.02% (upright) and 0.76% (level) rode onto the sidewalk, with no near misses, and it says the safety of a rider striking a sloped curb is unknown.<Citation index={5} />

### Between a sidewalk and a raised bike lane

Where there is room, put a strip of planting, benches or bike racks between them. Where there isn't, make the bike lane lower than the sidewalk by at least 2.4 in, with a sloped face.

Wherever people need to cross that edge, as at crossings, bus stops, driveways and accessible parking, the two meet at the same level or a ramp joins them. There, a ribbed strip in a contrasting color marks the edge,<Citation index={6} /> never the bumpy domes used at curb ramps. This is the Commonway System's own rule: blind people need to find the edge along its whole length, but wheelchair users only need to cross it in certain places.

The 2.4 in (60 mm) figure comes from a 2009 London laboratory study, in which confidence in finding a curb fell at 60 mm or less and nobody missed one that high. A Scottish study that summarizes it was read; the original was not.<Citation index={7} /> That Scottish study also found curbs of 50 and 60 mm hard for wheelchair users to cross, and 25 mm curbs sometimes missed by blind and partially sighted people. A lower edge is easier on wheels and harder to find with a cane.

### Corner radius

A tight corner makes drivers turn slowly.

- **Normal:** 10 ft, up to 15 ft.<Citation index={8} />
- **Where two Local streets meet:** 5 to 10 ft.<Citation index={9} />
- **Larger** only for a named vehicle that really uses the corner. Where large trucks turn regularly, a low truck apron comes before a bigger radius.
- **Truck streets** such as [Industrial Collector](/patterns/collectors/industrial-collector/) <IdPill id="COL-IND-03" /> keep their own figures.
- **Main fire routes:** the fire department checks the corner.

At signals, a study of 299 intersections in three states modeled about 30% more pedestrian crashes at a 30 ft radius than at 10 ft, and 59% more at 70 ft.<Citation index={10} />

### Streets without curbs

Streets go curbless only where the street is meant for it: [Living Street](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" />, [Festival Street](/patterns/local-streets/festival-street/) <IdPill id="LOC-FES-08" />, [Pedestrian Street](/patterns/local-streets/pedestrian-plaza/) <IdPill id="LOC-PED-09" />, plazas and [Alley](/patterns/local-streets/alley/) <IdPill id="LOC-ALY-02" />. Main Street is not one of them; a block there that hosts regular events can be built as a Festival Street.

Each needs a clear walking path along the buildings with an edge people can feel and see, except an Alley, which relies on very low speed and little traffic. Without a curb, a blind person loses a familiar guide.<Citation index={11} /> Raised crossings and corners follow their own rules.

## Related patterns

<div class="cw-links">

- [Curb Extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" /> (clear corners)
- [Curb Ramp](/patterns/elements/curb-ramp/) <IdPill id="ELM-CRP-03" /> (the step down for wheels)
- [Curb Cut / Driveway Apron](/patterns/elements/curb-cut-driveway-apron/) <IdPill id="ELM-CCA-04" /> (the curb at a driveway)
- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" /> (where a crossing is level with the roadway)
- [Protected Bike Lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (curbs as protection)
- [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> (truck aprons at corners)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [WSDOT, *Design Manual*, Chapter 1239, Section 1239.05, "Curbs."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1239.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [FHWA, *Designing Sidewalks and Trails for Access*, Chapter 4, Table 4-1 (based on AASHTO, 1995).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/sidewalks/chap4b.cfm)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Design Controls for Bicycle Facilities."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/design-controls-for-bicycle-facilities/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [CROW, *Handreiking voorlopige inrichtingskenmerken GOW30* (May 2023), pages 12 to 14, from the city of Amersfoort, in Dutch.](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Janssen, B., Schepers, P., Farah, H. and Hagenzieker, M., "Behaviour of cyclists and pedestrians near right angled, sloped and levelled kerb types," *European Journal of Transport and Infrastructure Research* 18(4) (2018).](https://journals.open.tudelft.nl/ejtir/article/download/3254/3434)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [WSDOT, *Design Manual*, Chapter 1520, Section 1520.07(3), "Detectable Directional Strip."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1520.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Transport Scotland, *Kerb Heights, Phase 4* (Inclusive Kerbs study), "Discussion."](https://www.transport.gov.scot/publication/kerb-heights-phase-4/discussion/) It summarizes Childs et al., *Effective Kerb Heights for Blind and Partially Sighted People* (UCL, 2009), which was not read.
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Corner Radii."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/corner-radii/)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Slow Turns are Safe Turns."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/slow-turns-are-safe-turns/)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [FHWA, *Crash Modification Factor for Corner Radius, Right-Turn Speed, and Prediction of Pedestrian Crashes at Signalized Intersections*, FHWA-HRT-21-105.](https://www.fhwa.dot.gov/publications/research/safety/21105/21105.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [FHWA, *Accessible Shared Streets* (2017).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/accessible_shared_streets/)
