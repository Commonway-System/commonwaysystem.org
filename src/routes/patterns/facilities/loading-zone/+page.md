---
title: "Loading Zone"
description: "A marked stretch of curb kept for trucks and vans to load and unload, so deliveries don't block travel lanes, bike lanes or sidewalks."
patternId: FAC-LDZ-16
status: recommended
date: 2027-01-01
image: /patterns/fac-ldz-16-loading-zone.png
llms: "A marked stretch of curb kept for trucks and vans to load and unload, so deliveries don't block travel lanes, bike lanes or sidewalks. About 40 ft long, up to 50 ft, with short time limits."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-ldz-16'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A marked stretch of curb kept for trucks and vans to load and unload, so deliveries don't block travel lanes, bike lanes or sidewalks.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A delivery driver with nowhere to stop still has to deliver. The truck ends up in a travel lane, a bike lane or a bus stop. A study of curb use around five buildings in Seattle found that 41% of commercial vehicles parked somewhere they weren't allowed to, and more often near shops.<Citation index={1} />

The Commonway System puts loading ahead of general parking, along with bus stops, accessible spaces and drop-off.

## Key considerations

### Where it goes

- Near the businesses it serves, at the end of a block so a truck can pull straight in, clear of bus stops.<Citation index={2} /> No closer to a crossing than the [clear corner distance](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" />.
- On a side street or in an [alley](/patterns/local-streets/alley/) <IdPill id="LOC-ALY-02" /> where that keeps trucks off a busy street with a bike lane.
- Never in a bike lane, bus lane or sidewalk. [Arterials](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> have no curb parking or loading.
- One city's test for a new zone: no loading space off the street, nearby parking often more than 65% full, and at least four deliveries a day.<Citation index={2} />

### Size

| Part | Dimension |
| --- | --- |
| Standard length | 40 ft, longer only where longer trucks come regularly (Providence, Rhode Island)<Citation index={2} /> |
| Upper guide for commercial loading | Up to 50 ft<Citation index={3} /> |
| Curb ramp | One at the zone, for hand trucks (the Commonway System's own rule) |

Where only vans come, a shorter zone can work. Full-size semi-trailers often don't fit at the curb at all; San Francisco reports that most of its curb loading zones can't take them.<Citation index={4} /> Deliveries that large belong off the street, in an alley or at quieter hours. [Industrial Collector](/patterns/collectors/industrial-collector/) <IdPill id="COL-IND-03" /> has its own loading lane.

### A level way to the door

A hand truck needs a ramp at the zone and a clear route across the sidewalk without lifting over a curb. Boxes are not stacked in the walking path.

Beside a [protected bike lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />, the zone sits outside the bike lane, and drivers cross it at a marked, level place where they can see riders. The bike lane keeps its width. NACTO allows narrowing it at loading spots when a wide buffer is added; the Commonway System does not.<Citation index={3} />

### Time, price and booking

- **Time limit:** 30 minutes at most, as in Providence.<Citation index={2} /> It is a loading space, not parking.
- **Price:** charging or permits keep spaces turning over. Washington, DC, sells permits and lets drivers pay at the zone. Its earlier trial on K Street, with meters and stepped-up enforcement, measurably improved travel times for all modes.<Citation index={5} /> The trial can't show how much was price and how much enforcement.
- **Booking:** still unproven. In a Philadelphia trial of bookable zones, bookings captured only about 2% of the activity at the curb, about the same share that hand enforcement checks caught.<Citation index={6} />
- **Enforcement:** a zone full of parked cars doesn't work. Plan who checks it before the signs go up.

## Related patterns

<div class="cw-links">

- [Pick-Up and Drop-Off Zone](/patterns/facilities/pick-up-drop-off-zone/) <IdPill id="FAC-PDZ-18" /> (the same idea for people)
- [Neighborhood Delivery Hub](/patterns/facilities/neighborhood-delivery-hub/) <IdPill id="FAC-NDH-17" /> (moving parcels to smaller vehicles)
- [Main Street](/patterns/local-streets/main-street/) <IdPill id="LOC-MST-05" /> (where curb space is contested)
- [Downtown Thoroughfare](/patterns/collectors/downtown-thoroughfare/) <IdPill id="COL-DTH-07" /> (loading before parking)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Urban Freight Lab, University of Washington, *The Final 50 Feet of the Urban Goods Delivery System: Tracking Curb Use in Seattle* (January 2019), finding 4. Sponsored by the Seattle Department of Transportation.](https://depts.washington.edu/toolkit/sites/default/files/toolkit_downloads/Final-50-Feet-Tracking-Curb-Use-in-Seattle_0.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [City of Providence, *Commercial Loading Zones: Process and Standard* (April 2022).](https://www.providenceri.gov/commercial-loading-zones-process-and-standard_april2022/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Curbside Activity."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/curbside-activity/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Primer for Improved Urban Freight Mobility and Delivery*, "Loading Zone Designation."](https://ops.fhwa.dot.gov/publications/fhwahop18020/lz_designation.htm)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Commercial Loading Zone Management Program, Washington, D.C.* (FHWA-HOP-17-022, March 2017).](https://ops.fhwa.dot.gov/publications/fhwahop17022/fhwahop17022.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [City of Philadelphia, Smart Loading Zones pilot evaluation report.](https://phila.gov/media/20250106140146/Pilot-Eval-Report-_Final.pdf)
