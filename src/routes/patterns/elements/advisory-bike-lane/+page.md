---
title: "Advisory Bike Lane"
description: "Dashed bike lanes on both edges of a narrow two-way street with no center line, which drivers may pull into to pass oncoming cars when no one is biking there."
patternId: ELM-ABL-36
status: situational
date: 2026-08-31
image: /patterns/elm-abl-36-advisory-bike-lane.png
llms: "Dashed bike lanes on both edges of a narrow two-way street with no center line, which drivers may pull into to pass oncoming cars when no one is biking there. It is experimental in the United States and needs federal approval."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-abl-36'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Dashed bike lanes on both edges of a narrow two-way street with no center line, which drivers may pull into to pass oncoming cars when no one is biking there.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Some streets are too narrow for a center line and two bike lanes. Here two-way car traffic shares one middle lane. When two cars meet, both move into the dashed lanes, giving way to anyone walking or biking there.

It is also called an edge lane road, a dashed bike lane or an advisory shoulder. **In the United States it is still experimental.** It needs an approved federal Request to Experiment.<Citation index={1} /> FHWA says experiments are approved for specific locations, not a whole agency.<Citation index={2} /> An advocacy group reports that FHWA said in late 2021 that it would deny new requests.<Citation index={3} /> No FHWA statement saying so was found, so ask FHWA before planning one.

## Key considerations

### Where it fits

- FHWA: an option under 3,000 vehicles a day.<Citation index={1} />
- NACTO: 3,000 vehicles a day or fewer, with 95 of 100 drivers at 25 mph or less. For riders of all ages: 20 mph, under 2,000 a day and 150 or fewer in the busiest hour.<Citation index={4} />
- FHWA's experiment page reports mixed early results, mostly good only with conditions such as under 6,000 a day, no truck or bus route and at least 16 ft between the dashed lanes.<Citation index={2} />
- The Dutch guide for 19 mph (30 km/h) streets rules out white advisory lanes.<Citation index={5} />

### Width and markings

| Part | Dimension |
| --- | --- |
| Each dashed lane | 5 to 6.5 ft (NACTO); avoid 7 ft or more<Citation index={4} /> |
| Center lane | 10 to 15 ft, 18 ft at most (NACTO)<Citation index={4} /> |
| Rural preference for the center lane | 13.5 to 16 ft<Citation index={6} /> |
| Parking lane in Washington, DC | 7 ft at least, 8 preferred<Citation index={7} /> |

The guides disagree on the center width, so a federal experiment has to settle it with FHWA. At intersections, change to shared lanes or bike lanes so people know who goes first.<Citation index={1} />

### Evidence

Across 11 US installations, one research team's figure was 0.56, about 44% fewer crashes than expected.<Citation index={8} /> That is a small sample.

In Lincoln, Massachusetts, on a 30 mph road, most of 154 survey answers said the street felt as safe or safer: 89% of walkers and of bike riders, and 74% of drivers. Speeds rose at one measuring point, from 33 to 36 mph (the speed 85 of 100 drivers stay under), but rose on other town roads too, so the town called the cause inconclusive. Some people worried that drivers stayed in the center and passed too close.<Citation index={9} />

Drivers who have not seen one before may need signs and explanation.<Citation index={1} />

## Related patterns

<div class="cw-links">

- [Conventional Bike Lane](/patterns/elements/conventional-bike-lane/) <IdPill id="ELM-CBL-34" /> (a marked lane where there is room for one)
- [Yield Street](/patterns/local-streets/yield-street/) <IdPill id="LOC-YLD-07" /> (another narrow street where cars give way to each other)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [FHWA, *Bikeway Selection Guide*, FHWA-SA-18-077 (2019), "Advisory Bike Lanes" and Figure 9, city-hosted copy.](https://www.littlerock.gov/media/5641/fhwa_bikewayselectionguide_2019.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [FHWA, "Dashed Bicycle Lanes," guidance on experiments (updated July 2017).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/guidance/mutcd/dashed_bike_lanes.cfm)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Edge Lane Roads (an advocacy site), "FHWA Experimentation."](http://www.edgelaneroads.com/fhwa-experimentation.html)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Advisory Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/advisory-bike-lanes/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [CROW, GOW30 guide: provisional layout features (May 2023), pages 12 and 15, from the city of Amersfoort (in Dutch).](https://www.amersfoort.nl/sites/default/files/2025-09/2023-crow-handreiking-voorlopige-inrichtingskenmerken-gow30.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), "Advisory Shoulder."](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), advisory bicycle lanes.](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, study 633: Williams, M. et al., *Safety Considerations for All Road Users on Edge Lane Roads*, Mineta Transportation Institute (2021).](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=633) Only the study record was read.
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [Town of Lincoln, Massachusetts, final report on the Farrar Road advisory shoulders (2023), hosted by Edge Lane Roads.](http://www.edgelaneroads.com/uploads/1/0/5/7/105743465/2023-10-20_final_report_-_farrar_road_advisory_shoulders_10.20.23_lincoln_ma__1_.pdf)
