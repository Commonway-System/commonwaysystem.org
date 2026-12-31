---
title: "Vertical Speed Control"
description: "A raised section of roadway, such as a speed hump, speed table, speed cushion or raised crosswalk, that makes drivers slow down."
patternId: ELM-VSC-06
status: recommended
date: 2026-08-31
image: /patterns/elm-vsc-06-vertical-speed-control.png
llms: "A raised section of roadway, such as a speed hump, speed table, speed cushion or raised crosswalk, that makes drivers slow down. The normal hump on a 20 mph street is smooth, 3 in high and 12 to 14 ft long. Raised crosswalks go on streets of 30 mph or less with two or three lanes and under 9,000 vehicles a day, apart from roundabout legs."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-vsc-06'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A raised section of roadway, such as a speed hump, speed table, speed cushion or raised crosswalk, that makes drivers slow down.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A hump works without a police officer or a sign being obeyed: a driver who goes too fast feels it. One review of research gives humps on two-lane local streets about 40% fewer injury crashes, with low reliability.<Citation index={1} /> In Oakland, California, children who lived within a block of a hump had about half the odds of being hurt by a car while walking nearby (100 injured children compared with 200 others).<Citation index={2} />

## Key considerations

### The normal hump

On a 20 mph street, the normal hump is smooth (sinusoidal, shaped like a gentle wave), 3 in high and 12 to 14 ft long, and runs the full width of the roadway. A round-topped hump is the fallback.<Citation index={3} /> People biking find the smooth shape a little more comfortable.<Citation index={4} />

Drivers cross a 3 in hump at about 13 to 15 mph.<Citation index={4} /> That is faster than the 10 mph a [Living Street](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> or [Alley](/patterns/local-streets/alley/) <IdPill id="LOC-ALY-02" /> is designed for, so those streets need closer spacing and other features too.

| Part | Dimension |
| --- | --- |
| Hump | 3 in high, 12 to 14 ft long<Citation index={3} /> |
| Speed table (flat top) | 3 to 3.5 in high, 22 ft long<Citation index={5} /> |
| Long flat table on a bus route | Top at least 24 ft |
| Speed cushion | About 7 ft wide with 4 ft gaps;<Citation index={3} /> 5.2 to 5.6 ft wide in British bus route trials<Citation index={4} /> |
| Raised crosswalk ramps | At least 6 ft long, sloped 4 to 8.3%<Citation index={6} /> |

### Spacing

On a straight 20 mph Local street, slowing features come every 200 to 250 ft. Living Street uses about 100 ft. British guidance puts humps about 200 to 230 ft (60 to 70 m) apart for a 20 mph zone,<Citation index={4} /> and Pennsylvania reports 85 in 100 drivers at 25 mph or less with humps 275 ft apart, and 30 mph or less at 550 ft.<Citation index={7} />

### Bus and fire routes

A speed cushion is a hump cut into pieces, so a wide vehicle can put a wheel on each side. No rows of full-width humps go on a bus route, and main fire routes get cushions only if the fire department agrees. The full rule is on [Default Local](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />. No study was found showing that cushions alone hold 20 mph on a bus route.

Fire delay is real. Portland, Oregon, measured up to about 11 seconds per hump, and only 1 to 2 seconds through a split hump whose two halves are set apart so fire engines can steer around them.<Citation index={8} /> Buses cross cushions comfortably only if they can line up with them, so parked cars must be kept clear.<Citation index={4} /> A Dutch transit agency finds an ordinary hump comfortable in a bus only at about 6 to 9 mph (10 to 15 km/h).<Citation index={9} />

### Raised crosswalks

A raised crosswalk is a speed table that carries people across. It goes on streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day, the limits in FHWA's crossing table. FHWA also says raised crossings are generally avoided on truck routes, emergency routes and arterials.<Citation index={10} /> Washington State allows them up to 35 mph.<Citation index={6} />

- **Roundabout legs** keep their own raised crossing rules at any volume: see [Roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" />.
- **Over a side street,** the side street's speed and traffic decide.
- **Where the crossing is level with the sidewalk,** it needs detectable warning strips at each end, so blind people can tell where the roadway starts.<Citation index={6} />
- **Crosswalk markings** are required.<Citation index={11} />

Raising a crossing doesn't by itself make drivers yield. A raised crosswalk in Maryland showed no significant difference in speed or yielding from a similar spot without one; one in Durham, North Carolina, with a flashing light overhead, had drivers stop for 79% of people against 31% at a comparison site.<Citation index={12} /> One review of research gives raised crosswalks on two-lane local streets about 45% fewer injury crashes involving people walking.<Citation index={13} />

### Signs, noise and snow

A warning sign should go before a hump or table.<Citation index={11} /> Humps usually quiet cars, but empty trucks with steel springs can get louder.<Citation index={4} /> Raised features are the hardest to plow,<Citation index={7} /> and they can trap water, which may call for extra drains.<Citation index={6} />

The Institute of Transportation Engineers publishes a design guide for humps.<Citation index={14} />

## Related patterns

<div class="cw-links">

- [Default Local](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (slowing features on Local streets, bus and fire routes)
- [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> (raising a whole corner)
- [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (which crossing treatment fits which street)
- [Neighborhood Traffic Circle / Mini-Roundabout](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) <IdPill id="ELM-NTC-46" /> (slowing at a corner)
- [Rumble Strip](/patterns/elements/rumble-strip/) <IdPill id="ELM-RMS-07" /> (texture, not height)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, ID 132, speed humps (factor 0.60, from Elvik and Vaa, 2004).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=132) The original review was not read.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Tester, J. et al., "A matched case-control study evaluating the effectiveness of speed humps in reducing child pedestrian injuries," *American Journal of Public Health* 94(4) (2004).](https://pmc.ncbi.nlm.nih.gov/articles/PMC1448312/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Vehicle Speed and Volume Management," and *Urban Street Design Guide*, "Speed Hump."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/vehicle-speed-and-volume-management/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [UK Department for Transport, Local Transport Note 1/07, *Traffic Calming* (2007), paragraphs 2.5.13, 2.7.30, 4.2.6, 4.4.4, 4.5.5 and Table 4.1.](https://assets.publishing.service.gov.uk/media/5f622dfee90e072bc4ec886c/ltn-1-07_Traffic-calming-guidance.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Speed Table."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/vertical-speed-control-elements/speed-table/)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [WSDOT, *Design Manual*, Chapter 1510, Section 1510.10(7), "Raised Crosswalks."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Pennsylvania Department of Transportation, Publication 383, *Traffic Calming Handbook* (July 2012), printed pages 8 and 44.](https://www.franklintownship.us/sites/g/files/vyhlif5586/f/news/pub_383.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [City of Portland, Oregon, *Standard Drawing Report P-440*, speed bumps, with the 1998 split speed bump appendix.](https://www.portland.gov/transportation/engineering/documents/standard-drawing-report-p-440-0/download)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [OV-bureau Groningen Drenthe, *Goed OV is tweerichtingsverkeer*, version 1.1 (June 2026), Section 6.1, in Dutch.](https://ovbureau.nl/wp-content/uploads/2026/06/Hankdboek-Goed-OV-is-tweerichtingsverkeer-V1.1-juni-2026.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072 (July 2018), Table 1 and page 19.](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 2C.27 and 3B.29.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [Huang, H. and Cynecki, M., *The Effects of Traffic Calming Measures on Pedestrian and Motorist Behavior*, FHWA-RD-00-104 (FHWA, 2001).](https://www.fhwa.dot.gov/publications/research/safety/00104/00104.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, ID 136, raised pedestrian crosswalks (factor 0.55, from Elvik and Vaa, 2004).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=136) The original review was not read.
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [Institute of Transportation Engineers, *Guidelines for the Design and Application of Speed Humps* (updated edition).](https://ecommerce.ite.org/iCommerce/iCommerce/Orders/Item_Detail.aspx?iProductCode=RP-038A) The book was not read.
