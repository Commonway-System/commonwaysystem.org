---
title: "Transit Platform"
description: "The surface at a transit stop where riders get on and off, from a boarding area on an ordinary sidewalk to a raised platform level with the train or bus floor."
patternId: FAC-TPL-02
status: recommended
date: 2026-08-31
image: /patterns/fac-tpl-02-transit-platform.png
llms: "The surface at a transit stop where riders get on and off, from a boarding area on an ordinary sidewalk to a raised platform level with the train or bus floor. Bus platforms: 8 to 11 in high where buses can reliably pull in close, otherwise curb height."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-tpl-02'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The surface at a transit stop where riders get on and off, from a boarding area on an ordinary sidewalk to a raised platform level with the train or bus floor.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

The Overview illustration is based on a [photo by KINKISHARYO](https://commons.wikimedia.org/wiki/File:Phoenix_Exterior_0550.2009.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A gap or step between the platform and the vehicle can stop a wheelchair user from boarding and slows everyone down. The platform is its own design problem, separate from the shelter and signs that stand on it.

## Key considerations

### Height

- **Rail stops** are level with the train floor. In new stations, new rapid rail cars and level-boarding light rail cars are designed to leave a gap of no more than 3 in and a height difference of no more than 5/8 in.<Citation index={1} />
- **Older rail stations** may not be able to do that. Where level boarding isn't structurally or operationally possible on light rail, commuter rail or intercity rail, federal rules accept a short raised platform (called mini-high), a lift, a ramp or a bridge plate.<Citation index={6} /> Use these only at an existing station that meets that test; new stations are level. That limit is the Commonway System's own.
- **Bus platforms** are nearly level with the bus floor, 8 to 11 in high, where buses can reliably pull in close: they stop in the lane, drive straight up to the platform and have no parked cars in the way.<Citation index={2} /> Otherwise the platform stays at curb height, 4 to 6 in.<Citation index={2} /> The transit agency confirms the height fits its buses.

No US rule sets a bus platform height. PROWAG asks only that platforms be positioned to suit the vehicles under federal vehicle rules.<Citation index={3} /> NACTO's bikeway guide gives 3 to 6 in for an island beside a bike lane.<Citation index={4} /> Agencies expect level boarding to shorten stops, but no measured time saving was found.

### Size and surface

| Part | Dimension |
| --- | --- |
| Boarding area at a sidewalk or street-level stop | 8 ft deep by 5 ft along the curb<Citation index={3} /> |
| Slope across the platform, toward the track or street | 2.1% at most<Citation index={3} /> |
| Warning strip on an unprotected boarding edge of a raised platform | At least 24 in deep, the full length of the edge<Citation index={3} /> |

Length fits the longest vehicle that will use the stop, including two-part buses and coupled train cars. A platform built for bus islands has its own minimum lengths in [Transit Boarding Island](/patterns/elements/transit-boarding-island/) <IdPill id="ELM-TBI-41" />.

### Center or side

A center platform serves both directions, but every rider has to cross a lane or track to reach it. Side platforms serve one direction each and double the parts. Each way in needs a safe crossing. No study comparing the safety or cost of the two was found.

### Evidence

In Melbourne, raised tram platform stops in mixed traffic cut injury crashes involving people walking by about 4 in 10 (43%) compared with the older stop design. Adjusted for how many riders used each stop, the drop was larger (81%).<Citation index={5} /> These are tram stops, not bus stops, and only the abstract was read.

## Related patterns

<div class="cw-links">

- [Transit Boarding Island](/patterns/elements/transit-boarding-island/) <IdPill id="ELM-TBI-41" /> (a platform with a bike lane behind it)
- [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" />
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" />
- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" />
- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (crossing to a center platform)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [49 CFR Part 38, Sections 38.53(d) (rapid rail) and 38.73(d) (light rail), coordination with boarding platforms (2024 edition).](https://www.govinfo.gov/content/pkg/CFR-2024-title49-vol1/xml/CFR-2024-title49-vol1-part38.xml)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide*, "Platform Height."](https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-design-factors/platform-height/)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R305.1.4, R305.2.6 and R309.1, "Transit Stops."](https://www.access-board.gov/prowag/complete.html)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Ed., "Boarding Islands."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/transit-stops/boarding-islands/)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Naznin and others, "Safety impacts of platform tram stops on pedestrians in mixed traffic operation: A comparison group before-after crash study," *Accident Analysis and Prevention* 86 (2016).](https://europepmc.org/article/MED/26476596) Only the abstract was read.
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [U.S. Department of Transportation version of the ADA Standards, Section 810.5.3, "Platform and Vehicle Floor Coordination," as shown by the U.S. Access Board.](https://www.access-board.gov/ada/)
