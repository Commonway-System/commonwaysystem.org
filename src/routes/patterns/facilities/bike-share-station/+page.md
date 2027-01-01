---
title: "Bike-Share Station"
description: "A fixed place where riders in a shared-bike program pick up and return bikes, usually with docks that hold them."
patternId: FAC-BSS-09
status: situational
date: 2026-08-31
image: /patterns/fac-bss-09-bike-share-station.png
llms: "A fixed place where riders in a shared-bike program pick up and return bikes, usually with docks that hold them. As a target, stations are about 1,000 ft apart at most across the whole area served."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-bss-09'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A fixed place where riders in a shared-bike program pick up and return bikes, usually with docks that hold them.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

The Overview illustration is based on a [photo by Euan Fisk](https://commons.wikimedia.org/wiki/File:3rd_%26_H_St_NW_Bikeshare_Station_%2813487658835%29.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Shared bikes are useful only when a station is a short walk from where a trip starts and ends. A model built on Paris data found that each extra meter of walking to a station lowered the chance of using it by about 0.2%, more beyond 300 m (984 ft), and estimated that almost 80% of use came from within that distance.<Citation index={1} />

## Key considerations

### Spacing

As a target, stations are about 1,000 ft apart at most, across the whole area served. NACTO puts that at about 28 stations per square mile, and says to change the size of stations, not the spacing, to suit each neighborhood.<Citation index={2} />

A place that can't afford full coverage serves a smaller area well instead of scattering stations. That is the Commonway System's own advice. The evidence here is from dense cities such as Paris and New York.

NACTO also argues that thin coverage in low-income neighborhoods gives the people there a poor service.<Citation index={2} />

### Where it goes

- Near transit stops and visible from them, in an area well served by bike lanes.<Citation index={3} />
- Where crews and service vehicles can reach it to move bikes and make repairs, on firm, level ground.<Citation index={3} />
- Clear of hydrants, bus stops and loading docks, with no station plate over a utility cover.<Citation index={3} />
- Stations are lower than parked cars, and New York approves them as a way to keep the space near crossings open to view.<Citation index={3} />

### Near a corner

[Clear corners](/patterns/elements/curb-extension/) keep parked cars at least 20 ft from a crossing, or 30 ft at 26 to 35 mph. A station may use that space, as New York allows, on these terms:

- The docks are low and protected by posts, and local law allows it.
- The kiosk and any tall map panel go at the end farthest from the crossing, outside the 20 or 30 ft, so they don't block the view.
- The station stays at least 3 ft from the crosswalk.

The kiosk rule is the Commonway System's own. No study of the effect on crashes was found.

### Size

| Part | Dimension |
| --- | --- |
| Station in a parking lane | Lane 8 ft wide or more; angled docks for narrower lanes<Citation index={3} /> |
| Room behind the bikes to pull them out | 1 to 3 ft; at least 3 ft toward a raised curb<Citation index={3} /> |
| Gap to curb cuts | 2 to 3 ft, common practice<Citation index={3} /> |
| Gap to crosswalks | At least 3 ft, the top of the 2 to 3 ft common practice<Citation index={3} /> |
| Walking space left on a sidewalk | At least 6 ft; 7 ft where busy (Boston)<Citation index={4} /> |

In the street, wheel stops about 3 ft from the end of a station, used with flexible posts, protect it where cars park alongside.<Citation index={3} />

### Bikes without docks

Dockless bikes belong in marked parking areas, never in the walking space. That is the Commonway System's advice. The spacing evidence above comes from bikes with docks.

### Safety

Comparing cities with and without bike share, the arrival of a program went with a lower risk of cycling injury. Per distance ridden, shared-bike riders were also less likely to crash, fatally or not, than riders on their own bikes.<Citation index={5} /> That is a link, not proof of the cause.

## Related patterns

<div class="cw-links">

- [Secure Bike Parking / Bike Station](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" /> (guarded parking for riders' own bikes)
- [Bike Parking / Rack](/patterns/elements/bike-parking-rack/) <IdPill id="ELM-BPR-40" /> (racks for short stops)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (a common place for a station)
- [Shared Vehicle Parking](/patterns/facilities/shared-vehicle-parking/) <IdPill id="FAC-SVP-19" /> (parking for shared scooters and cars)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Ashish Kabra, Elena Belavina and Karan Girotra, "Bike-Share Systems: Accessibility and Availability," *Management Science* 66 (2020).](https://econpapers.repec.org/RePEc:inm:ormnsc:v:66:y:2020:i:9:p:3803-3824) Only the abstract was read.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Walkable Station Spacing is Key to Successful, Equitable Bike Share* (2015), copy hosted by Little Rock, Arkansas.](https://www.littlerock.gov/media/6921/nacto_walkable-station-spacing.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Bike Share Station Siting Guide*, copy hosted by Little Rock, Arkansas.](https://www.littlerock.gov/media/2440/nacto-bike-share-siting-guide_final.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of Boston, *Bike Parking Guidelines*, Version 2.1 (2022), bikeshare station clearances.](https://www.boston.gov/sites/default/files/file/2022/02/Bike%20Parking%20Guidelines_v2.1_0.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Elliot Fishman and Paul Schepers, "Global bike share: What the data tells us about road safety," *Journal of Safety Research* 56 (2016): 41-45.](https://doi.org/10.1016/j.jsr.2015.11.007) Only the abstract was read.
