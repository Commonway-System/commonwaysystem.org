---
title: "Neighborhood Traffic Circle / Mini-Roundabout"
description: "A small round island in the middle of a minor intersection that drivers go around: a raised circle added for slowing, or a mini-roundabout whose center trucks and buses can drive over."
patternId: ELM-NTC-46
ratings:
  - status: recommended
    where: for mini-roundabouts
  - status: situational
    where: for traffic circles
date: 2026-09-03
image: /patterns/elm-ntc-46-neighborhood-traffic-circle-mini-roundabout.png
llms: "A small round island in the middle of a minor intersection that drivers go around: a raised circle added for slowing, or a mini-roundabout whose center trucks and buses can drive over. Mini-roundabouts are recommended on streets of 25 mph or less (30 at most), up to 15,000 vehicles a day; traffic circles are situational or discouraged."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-ntc-46'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A small round island in the middle of a minor intersection that drivers go around: a raised circle added for slowing, or a mini-roundabout whose center trucks and buses can drive over.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Where two small streets cross, a full [roundabout](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> won't fit and isn't needed. An island in the middle still makes drivers slow down and steer around.<Citation index={1} /> The two forms are different devices, with different ratings.

## Key considerations

| Feature | Traffic circle | Mini-roundabout |
| --- | --- | --- |
| Rating | Situational / Discouraged | Recommended |
| Center | Raised island, often planted, curb 4 in or less so fire engines can mount it<Citation index={2} /> | Fully drivable, about 2 to 3 in high<Citation index={3} /><Citation index={4} /> |
| Size | About 15 ft from the street corner to the circle<Citation index={5} /> | 45 to 80 ft across in Washington,<Citation index={3} /> 70 to 100 ft in Minnesota<Citation index={6} /> |
| Control | Yield on all legs<Citation index={7} /> | Yield on every entry<Citation index={3} /> |
| Trucks and buses | Go around, if they can | Drive over the center |

### Where a mini-roundabout fits

- **Speed:** streets of 25 mph or less by preference and 30 mph at most, with slowing features on 30 mph approaches.
- **Traffic:** up to 15,000 vehicles a day.<Citation index={6} /><Citation index={4} /><Citation index={8} /> Washington State stops at 6,000 on its own state roads.<Citation index={3} />
- **Not** where heavy trucks are common.
- **Where two Local streets meet,** a mini-roundabout or a raised intersection is normal, and people biking share the lane. [Default Local](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> has the whole rule.
- **On a Collector,** people biking get a separate one-way path around the circle. Where that doesn't fit, a mini-roundabout isn't the answer.

### Where a traffic circle fits

A traffic circle is a low-cost fix for an existing corner, and it counts as a slowing feature on a 20 mph Local street. It stays off main fire routes. In Portland, Oregon, tests found 1.3 to 10.7 seconds of delay to fire vehicles per circle.<Citation index={9} />

### Walking and biking

Where the crosswalks go depends on the type:

- **Mini-roundabout:** at least 20 ft back from the circle, as the federal manual advises at circular intersections where drivers yield or nothing controls them.<Citation index={10} />
- **Traffic circle:** at the corners, as NACTO marks them,<Citation index={5} /> where the curb ramps and people's direct path already are. The federal 20 ft is advice, not a requirement, but a town that departs from it should write down why.

No crash study comparing the two was found, so this split is the Commonway System's own judgment.

No bike lane runs inside the circle.<Citation index={10} /> At a roundabout, warning domes are not used to mark the walkway edge; a planting strip at least 2 ft wide or a raised edge does that job.<Citation index={11} />

Planting on the island stays under 2 ft tall, as on any [clear corner](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" />.

### What the evidence shows

- **Mini-roundabouts:** the evidence is small. At 15 sites in several states with stop signs on one or two approaches, injury crashes fell 59%.<Citation index={12} />
- **Replacing an all-way stop** is mixed. The same study found more crashes at all 10 such sites,<Citation index={12} /> while a federal study found fewer crashes involving more than one vehicle.<Citation index={13} /> An [all-way stop](/patterns/intersections/all-way-stop/) <IdPill id="INT-AWS-04" /> that works well stays.
- **Biking:** nothing was found on either device.
- **Traffic circles:** crash evidence is weak, and no before-and-after speed study could be read.

## Related patterns

<div class="cw-links">

- [Roundabout (Single / Multi-Lane)](/patterns/intersections/roundabout/) <IdPill id="INT-RAB-01" /> (the larger form, for bigger streets)
- [Stop / Yield (Two-Way)](/patterns/intersections/stop-yield/) <IdPill id="INT-SYD-05" /> (the minimum where two Local streets meet)
- [All-Way Stop](/patterns/intersections/all-way-stop/) <IdPill id="INT-AWS-04" /> (never used to slow traffic)
- [Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> (slowing between corners)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [City of Auburn, Alabama, *Design and Construction Manual*, Appendix J, "Traffic Circles."](https://static.auburnalabama.org/media/apps/www/engineering-services/publications/design-and-construction-manual/12-30-19-App-J_App-I-Removed_FINAL.pdf) See also [Delaware DOT, *Traffic Calming Design Manual* (2025), Section 3D](https://deldot.gov/Publications/manuals/traffic_calming/pdfs/Delaware_TrafficCalmingDesignManual.pdf), which was not read.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [City of Seattle, *Streets Illustrated*, "Traffic Calming."](https://streetsillustrated.seattle.gov/design-standards/trafficcalming/)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [WSDOT, *Design Manual*, Chapter 1320, Section 1320.03(1) and Exhibit 1320-1.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1320.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of Ottawa, *Mini-Roundabout Guidelines* (January 2017).](https://documents.ottawa.ca/sites/default/files/mini_roundbt_guide_en.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Traffic Circle."](https://nacto.org/publication/urban-street-design-guide/intersections/traffic-circle/)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Minnesota DOT, *Roundabout Design and Selection Guide* (2026), Table 1.](https://mdl.mndot.gov/_flysystem/fedora/2026-03/2026RIC07.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Roundabouts and Circular Intersections."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/roundabouts-and-circular-intersections/)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Wisconsin DOT, *Facilities Development Manual*, Section 11-26.](https://wisconsindot.gov/rdwy/fdm/fd-11-26.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Coleman, "The Influence of Traffic Calming Devices upon Fire Vehicle Travel Times," Portland, Oregon (copy hosted by the City of Canby).](https://www.canbyoregon.gov/sites/default/files/fileattachments/traffic_safety_commission/page/7421/influence_of_traffic_calming_devices_uponfire_vehicle_travel_times.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 3C.09 and 9E.05.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R306.4, "Roundabouts."](https://www.access-board.gov/prowag/complete.html)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [North Carolina DOT, mini-roundabout crash study, RP2020-32 (2021): 25 mini-roundabouts in eight states.](https://connect.ncdot.gov/projects/research/RNAProjDocs/RP2020-32_Final%20Report.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [FHWA, mini-roundabout safety evaluation TechBrief, FHWA-HRT-22-109.](https://rosap.ntl.bts.gov/view/dot/66497/dot_66497_DS1.pdf)
