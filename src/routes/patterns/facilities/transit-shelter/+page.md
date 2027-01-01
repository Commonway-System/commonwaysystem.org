---
title: "Transit Shelter"
description: "A roofed place to wait at a transit stop, giving cover from sun, rain and wind."
patternId: FAC-TSH-01
status: recommended
date: 2026-08-31
image: /patterns/fac-tsh-01-transit-shelter.png
llms: "A roofed place to wait at a transit stop, giving cover from sun, rain and wind. A starting point: a shelter at 20 or more boardings a day, and a seat at every stop with room."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-tsh-01'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A roofed place to wait at a transit stop, giving cover from sun, rain and wind.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Waiting in the weather feels long. A study of 36 stops and stations around Minneapolis and St. Paul modeled how long waits feel. At a bare stop, a 10 minute wait felt like 21 minutes. A bench brought that to about 13, and a bench, shelter and real-time arrival sign together to within about a minute of the real wait. Women who felt unsafe at a bare stop felt 10 minutes as nearly half an hour.<Citation index={1} /> The study was done in mostly mild weather.

In Utah, stops improved with shelters, seats, signs and sidewalks gained riders and lost demand for paratransit, compared with similar stops left alone. That is a package, so it doesn't show what the shelter did by itself.<Citation index={2} /> Only the abstract was read.

## Key considerations

### When to add one

The Commonway System's starting point is a shelter at 20 or more boardings a day, and at any number where waits are long, the spot is exposed, or many older or disabled people use it. There is no national figure. Round Rock, Texas, uses 20 a day.<Citation index={3} /> San Francisco aims to shelter stops with 125 or more boardings a day.<Citation index={4} /> A large system starts where the need is greatest. A seat goes at every stop with room.

### Size and place

| Part | Dimension |
| --- | --- |
| Sidewalk left clear | At least 5 ft<Citation index={5} /> |
| Clear space inside, for a wheelchair | 30 by 48 in, joined to the boarding area by an accessible path<Citation index={6} /> |
| From the curb face, every part including the roof | 2 ft, to clear bus mirrors<Citation index={7} /> |
| From a bike path or cycle track | 3 ft<Citation index={7} /> |

NACTO allows a shelter 4 ft deep to sit 1 ft from the curb.<Citation index={5} /> The law's floor for a sidewalk path is 4 ft.<Citation index={6} /> Where the site allows, put the shelter behind the sidewalk.<Citation index={7} /> Drivers and riders need to see each other, so use clear panels and a lit or well-lit spot.<Citation index={5} /> National research guidance on sizing and placing shelters is in TCRP Report 19.<Citation index={8} /> Ordinary street lighting is usually enough.<Citation index={9} />

### Heat and weather

A shelter is not the same as shade. In Houston, at 17 stops in summer, trees lowered a heat stress measure (wet bulb globe temperature) by 5.9°F on average. So did the best of four shelter designs, but one with acrylic walls and a metal frame cooled by only 1.6°F, and when unshaded it was hotter underneath than outside.<Citation index={10} /> In Phoenix, shade lowered the felt temperature by 34°F (19°C) on average, yet shaded spots still averaged 121°F (49.5°C) on that scale in the afternoon.<Citation index={11} /> Shade helps but doesn't solve extreme heat.

- Plant a shade tree where there's room, clear of the bus doors, the boarding area, the 5 ft walking space and the view between drivers and riders.
- Choose shelters that let air through: open sides, or a gap at the bottom of the panels, and no door.<Citation index={9} />
- In cold or windy places, block only the side the winter wind comes from.
- Walls on more sides give more cover. A roof on posts gives shade but less protection from rain, snow and wind.<Citation index={7} />

## Related patterns

<div class="cw-links">

- [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" /> (the boarding surface)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" />
- [Bench](/patterns/elements/bench/) <IdPill id="ELM-BCH-31" /> (seat sizes)
- [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" /> (the shade)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Fan, Guthrie and Levinson, *Perception of Waiting Time at Transit Stops and Stations*, University of Minnesota, CTS 16-01 (2016).](https://cts-d10resmod-prd.oit.umn.edu/pdf/cts-16-01.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Kim, Bartholomew and Ewing, "Another one rides the bus?", *Transportation Research Part A* 135 (2020).](https://econpapers.repec.org/RePEc:eee:transa:v:135:y:2020:i:c:p:280-288)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Round Rock, Texas, *Transportation Criteria Manual*, Section 8.5.2, "Shelters."](https://www.roundrocktexas.gov/wp-content/uploads/2021/02/Sec-8-Bus-Stops.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [San Francisco Municipal Transportation Agency, page on transit shelters at high-ridership stops.](https://www.sfmta.com/fr/node/29882)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide*, "Small Transit Shelter."](https://nacto.org/publication/transit-street-design-guide/station-stop-elements/small-transit-shelter/)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302.2, "Continuous Clear Width," and Section R309.2, "Transit Shelters."](https://www.access-board.gov/prowag/complete.html)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Virginia Department of Rail and Public Transportation, *Transit Stop Design Guidelines* (October 2025).](https://drpt.virginia.gov/wp-content/uploads/2026/02/DRPT_Transit.Stop_.Guidelines_V11_2026.01.20_FINAL_ADA.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [TCRP Report 19, "Guidelines for the Location and Design of Bus Stops," Transportation Research Board: covers shelter sizing, siting and orientation. Only the contents pages were read, in an excerpt.](https://busstophub.metro.net/wp-content/uploads/2025/07/Metro_Bus-Stop-Hub_Location-and-Design-of-Bus-Stops.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual*, Chapter 1730, "Transit Facilities" (November 2026), Sections 1730.03(2) and 1730.04(2)(g).](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1730.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [UTHealth Houston, summary of Lanza and others, *Transportation Research Part D*, on shelters, trees and heat at bus stops.](https://sph.uth.edu/news/story/shelters-at-bus-stops-intended-to-provide-relief-from-heat-can-actually-result-in-higher-temperatures-uthealth-houston-researchers-discover) The journal paper was not read.
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [Dzyuban and others, on thermal comfort at Phoenix bus stops, *International Journal of Biometeorology* 66 (2022).](https://pmc.ncbi.nlm.nih.gov/articles/PMC8807448/)
