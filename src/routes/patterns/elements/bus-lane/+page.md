---
title: "Bus Lane"
description: "A lane kept for buses, marked in red and signed, so they can get past queued traffic."
patternId: ELM-BSL-47
status: recommended
date: 2027-01-01
image: /patterns/elm-bsl-47-bus-lane.png
llms: "A lane kept for buses, marked in red and signed, so they can get past queued traffic. Normally 11 ft wide, 12 ft against a curb or barrier. It is not a bike lane."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-bsl-47'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A lane kept for buses, marked in red and signed, so they can get past queued traffic.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A full bus can carry as many people as dozens of cars,<Citation index={1} /> yet in a shared lane it waits behind all of them. A bus lane lets it pass the queue, so trips get faster and arrival times steadier.

## Key considerations

### Where it goes

- **Arterial with its own transit lanes:** in the center of the street first. Side lanes are the exception. See [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" />.
- **Collector:** buses share the lane by default. Bus lanes come in from about 15 buses in the peak hour together with measured delay. See [Collector Transit](/patterns/collectors/collector-transit/) <IdPill id="COL-CTR-05" />.
- **Along the curb:** where there is no parking and few driveways or deliveries.
- **Offset from the curb:** beside a parking or loading lane that has to stay.<Citation index={2} />

The space comes from a car lane or a parking lane, never from widening. The [Transit priority lane retrofit](/retrofits/corridor/transit-priority-lane-retrofit/) <IdPill id="RFT-CDR-06" /> covers the change.

### Width

| Lane | Width |
| --- | --- |
| Normal | 11 ft |
| Against a curb or barrier, or beside an oncoming bus, with no buffer | 12 ft |
| Roads at 50 mph and up | 12 ft |

These are the widths on [Arterial Transit](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" />. A buffer comes before a wider lane.

### Color, signs and hours

The federal manual makes red pavement optional. Where it is used, it covers the full width, and only where general traffic may not drive, wait or stop. It can be dashed where cars may enter to turn. Signs set who may use the lane.<Citation index={3} /> The Commonway System paints full-time lanes red and letters them BUS ONLY, so color never carries the meaning alone.

A lane runs all day wherever buses do. Peak-hour-only lanes are a first step.

### Who else may use it

- **People biking:** a bus lane is not a bike lane. A new or rebuilt street gets a [Protected Bike Lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />. Washington, DC calls a shared bus and bike lane not preferred, used where space forces it.<Citation index={4} />
- **Taxis:** not by default. A town allows them only after a written check that buses aren't delayed. Emergency vehicles always may.
- **Right turns:** best kept off a curb lane. Where drivers must cross it, dash a short entry and let turns clear with the signal, never queue back up the lane.

These three rules are the Commonway System's own.

### Keeping it clear

A lane full of parked cars does little. In San Francisco, adding red paint along one street cut through-traffic violations by 48% to 55%.<Citation index={5} /> In Philadelphia, about 92% of drivers counted stayed out of the bus lanes. Cameras on buses in parts of the city ticket vehicles stopped in bus lanes and bus stops, and tickets per camera hour fell 41.6% in a year.<Citation index={1} /> Use cameras where state law allows them, and set out delivery space nearby.

### What the evidence shows

- **Queensland, Australia:** in congested peaks, curb lanes saved about 1 minute per kilometer (about 1.6 minutes a mile), and median lanes about 90 seconds (2.4 minutes a mile). Where traffic flows freely, the speed gain is minor, though reliability can still improve.<Citation index={6} />
- **Philadelphia, eight corridors:** bus travel time fell 5.3%, and speed between signals rose 13.6% on the four with earlier data. Three corridors changed by 1% or less.<Citation index={1} />
- **Montreal, one rapid bus line:** trips were about 4 minutes shorter, from lanes and boarding changes together. Yet running times became less predictable, not more.<Citation index={7} />

Most of these are before-and-after counts that can't separate the lane from other changes.

## Related patterns

<div class="cw-links">

- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (center lanes and stations)
- [Collector Transit](/patterns/collectors/collector-transit/) <IdPill id="COL-CTR-05" /> (when a Collector gets bus lanes)
- [Transit Signal Priority](/patterns/elements/transit-signal-priority/) <IdPill id="ELM-TSP-48" /> (the other half of getting buses through)
- [Transit Boarding Island](/patterns/elements/transit-boarding-island/) <IdPill id="ELM-TBI-41" /> (stops beside a bike lane)
- [Loading Zone](/patterns/facilities/loading-zone/) <IdPill id="FAC-LDZ-16" /> (so deliveries stay out of the lane)

</div>

## Getting there

<div class="cw-links">

- [Transit priority lane retrofit](/retrofits/corridor/transit-priority-lane-retrofit/) <IdPill id="RFT-CDR-06" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [City of Philadelphia, *Bus Lane Performance Evaluation Report* (December 2026).](https://www.phila.gov/media/20261229104833/Bus-Lane-Performance-Evaluation_FINAL_20261215.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide* (2016), "Offset Transit Lane."](https://nacto.org/publication/transit-street-design-guide/transit-lanes-transitways/transit-lanes/offset-transit-lane/)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 3H.07, red-colored pavement for public transit.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), Section 5.2, "Shared-use Bicycle/Transit Facility."](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [San Francisco Municipal Transportation Agency, *Red Transit Lanes Final Evaluation Report*, filed with the California Traffic Control Devices Committee (2017).](https://dot.ca.gov/-/media/dot-media/programs/safety-programs/documents/ctcdc/final-reports/2017-ctcdc-item-12-18-red-transit-lane-evaluation-report-sfmta-a11y.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Queensland Department of Transport and Main Roads, *Smarter Solutions Reference Guide* (October 2017), "Bus corridors (priority lane)."](https://www.tmr.qld.gov.au/_/media/busind/onq-project-management-framework/tools-and-techniques/worksheets-and-proformas/smarter-solutions---guide---october-2017.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Carvalho, T., and El-Geneidy, A., "Measuring the operational impacts of a new Bus Rapid Transit (BRT) in Montreal, Canada," *Journal of Public Transportation* 27 (2025).](https://tram.mcgill.ca/Research/Publications/BRT_operation_change.pdf)
