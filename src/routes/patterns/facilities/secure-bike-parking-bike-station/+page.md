---
title: "Secure Bike Parking / Bike Station"
description: "Locked or watched bike parking for long stays, from lockers and cages to staffed bike stations."
patternId: FAC-SBP-10
status: situational
date: 2026-08-31
image: /patterns/fac-sbp-10-secure-bike-parking.png
llms: "Locked or watched bike parking for long stays, from lockers and cages to staffed bike stations. At stations the first day is free, with a small charge after that."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-sbp-10'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Locked or watched bike parking for long stays, from lockers and cages to staffed bike stations.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A bike left all day at an open rack is exposed to theft and weather. Locked or watched parking protects it, and people are more likely to ride when secure long-term parking is there.<Citation index={1} />

## Key considerations

### Which kind

- **Lockers:** one bike each, or shared on demand. They can sit on sidewalks, in plazas, in garages and at stations.<Citation index={1} />
- **Cage or bike room:** racks behind a key, keypad or card, often with cameras. Membership works best where users share a building or employer.<Citation index={1} />
- **Bike station:** staffed or self-serve, often near a transit hub.<Citation index={1} /> Some Bay Area Rapid Transit (BART) stations have free attended parking with a repair shop.<Citation index={2} />

Put them where many bikes stay for hours: transit stations, large employers, homes and parking garages. An enclosed station needs a large footprint.<Citation index={1} /><Citation index={3} />

### Price

At stations, the Commonway System's rule is the Dutch practice: the first day is free, with a small charge after that. Dutch Railways almost always makes the first 24 hours free, and 90% of users stay less than a day. Free parking for long periods fills up with bikes that don't move.<Citation index={4} /> Lockers may charge a small hourly fee from the start.

Charging lowers use.<Citation index={5} /> No US study of running costs was found.

### Size and layout

| Part | Dimension |
| --- | --- |
| One locker | 22 sq ft<Citation index={1} /> |
| Block of four lockers | 41 sq ft<Citation index={1} /> |
| Upright hanging racks with no help lifting | No more than a third of required long-term spaces (San Francisco)<Citation index={1} /> |
| Spaces in racks for cargo and other odd-sized bikes | 5 to 10% (Dutch station guideline)<Citation index={4} /> |

Two-level racks should help lift the bike to the upper level.<Citation index={1} /> Add space when bikes start appearing outside the facility.<Citation index={4} /> Cost varies widely: in 2017, BART estimated $625,000 for a modular station for 60 bikes and $975,000 for 192.<Citation index={3} />

### What it changes

Much of the use of a new Dutch station facility comes from bikes that used to be parked at other, overcrowded places, though a good facility also draws more bikes.<Citation index={4} /> The effect on driving is poorly measured. One study at Utrecht Central suggests that 100 new covered, watched spaces avoid about 2 peak-hour car trips a day. It is one very busy station, so the figure may not apply elsewhere.<Citation index={4} />

The Association of Pedestrian and Bicycle Professionals publishes guidance on long-term parking.<Citation index={6} />

## Related patterns

<div class="cw-links">

- [Bike Parking / Rack](/patterns/elements/bike-parking-rack/) <IdPill id="ELM-BPR-40" /> (short stays)
- [Bike Parking Corral](/patterns/facilities/bike-parking-corral/) <IdPill id="FAC-BPC-08" />
- [Bike-Share Station](/patterns/facilities/bike-share-station/) <IdPill id="FAC-BSS-09" />
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [San Francisco Municipal Transportation Agency, *Bicycle Parking: Standards, Guidelines, Recommendations*, long-term parking chapter and appendices.](https://sfmta.com/media/13012/download)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Bay Area Rapid Transit, "Bike Parking."](https://www.bart.gov/index.php/guide/bikes/parking)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [BART, *Bicycle Program Capital Plan* (2017).](https://analytics.bart.gov/sites/default/files/docs/BART%20bike%20capital%20plan_FINAL_2017-05-31_0.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Rijkswaterstaat (Dutch national road and water agency), factsheet on bike parking at train stations. In Dutch.](https://www.rijkswaterstaat.nl/zakelijk/zakendoen-met-rijkswaterstaat/werkwijzen/werkwijze-in-gww/nederland-bereikbaar-hinderaanpak/toolbox/factsheet-fietsparkeren-bij-treinstations)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Heinen and Buehler, "Bicycle parking: a systematic review of scientific literature on parking behaviour, parking preferences, and their influence on cycling and travel behaviour," accepted manuscript.](https://eprints.whiterose.ac.uk/143013/1/Bicycle%20parking%20paper%20revision3%20final.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [Association of Pedestrian and Bicycle Professionals, *Bicycle Parking Guidelines* (the 3rd Edition, 2026, is the current one).](https://www.apbp.org/Publications) Listed for further reading; not read.
