---
title: "Bike Parking Corral"
description: "A group of bike racks in the street's parking lane, usually in place of one or two car spaces."
patternId: FAC-BPC-08
status: recommended
date: 2026-08-31
image: /patterns/fac-bpc-08-bike-parking-corral.png
llms: "A group of bike racks in the street's parking lane, usually in place of one or two car spaces. It gets reflective posts, wheel stops and 2 ft clear beside traffic, and goes in a curb extension above 25 mph."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-bpc-08'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A group of bike racks in the street's parking lane, usually in place of one or two car spaces.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Where more people ride than sidewalk racks can hold, a corral adds parking without taking walking space. In Portland, Oregon, corrals hold 6 to 24 bikes in the room of one or two cars.<Citation index={1} />

## Key considerations

### Where it goes

- Where demand is higher than sidewalk racks can reasonably take.<Citation index={2} /> Portland calls a corral a good choice where more than 10 customer bikes are regularly locked outside;<Citation index={1} /> San Francisco prefers sites with demand for five or more.<Citation index={3} />
- Never in a travel lane, a lane used by traffic at peak hours or a snow emergency lane.<Citation index={4} />
- Bus stops, accessible spaces, drop-off and loading come before a corral. San Francisco also keeps corrals at least 5 ft from hydrants.<Citation index={3} />
- Keep it clear of drains and utility covers.<Citation index={4} />

### Corners

A corner space that must be kept clear of parked cars can hold a corral of low racks protected by posts, where local law allows. The clear distances are on [Curb Extension](/patterns/elements/curb-extension/).

Cities disagree. Portland and San Francisco prefer corners because a low rack is easier to see over than a parked car.<Citation index={1} /><Citation index={3} /> Philadelphia keeps corrals 20 ft from a marked crosswalk and 32 ft from an unmarked corner.<Citation index={4} /> No study of corrals and sight lines was found.

### Protection from traffic

At the least, a corral has flexible reflective posts beside traffic and wheel stops at both ends, with 2 ft clear between the bikes and moving traffic.<Citation index={5} /> Above 25 mph, the racks are built into a [curb extension](/patterns/elements/curb-extension/); that number is the Commonway System's own.

Posts make a corral visible but do not stop a car. No crash study of corrals was found.

### Size

| Part | Dimension |
| --- | --- |
| Space taken | One parking space, about 20 by 7 ft in Philadelphia<Citation index={4} /> |
| Width | 6 ft in Minneapolis<Citation index={2} /> |
| Capacity | At least 8 bikes in one space, each held at two points (Philadelphia)<Citation index={4} /> |
| Each bike | 2 by 6 ft; 3 by 10 ft for a cargo bike or trailer<Citation index={6} /> |
| Clear space beside traffic | 2 ft<Citation index={5} /> |

Riders walk in from the sidewalk. Rack design is on [Bike Parking / Rack](/patterns/elements/bike-parking-rack/).

### Upkeep

Cities often ask the business beside a corral to keep it clean.<Citation index={2} /><Citation index={3} /> Philadelphia also asks for snow cleared within 48 hours of a snow emergency,<Citation index={4} /> while Minneapolis takes its corrals out for the winter, from November to mid-April.<Citation index={2} /> Portland charged $3,258 for a corral in its 2026 to 2027 budget year, required where parking is metered and sometimes waived.<Citation index={1} />

## Related patterns

<div class="cw-links">

- [Bike Parking / Rack](/patterns/elements/bike-parking-rack/) <IdPill id="ELM-BPR-40" /> (the rack used inside a corral)
- [Curb Extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" /> (clear corners, and a raised place for racks on faster streets)
- [Wheel Stop](/patterns/elements/wheel-stop/) <IdPill id="ELM-WHS-05" /> (the stops at each end)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [City of Portland, Oregon, "Apply to install bike racks in the street."](https://www.portland.gov/transportation/walking-biking-transit-safety/apply-install-bike-racks-street)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [City of Minneapolis, *On-Street Bicycle Corral Program* (FAQ).](https://www.minneapolismn.gov/media/-www-content-assets/documents/Bicycle-Corral-Program-FAQ.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [San Francisco Municipal Transportation Agency, *Bicycle Parking: Standards, Guidelines and Recommendations*, on-street bicycle parking corrals.](https://sfmta.com/media/13012/download)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of Philadelphia, *Bicycle Corral Guidelines and Application* (2016).](https://www.phila.gov/media/20211109093815/OTIS-bike-corral-application.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), Section 3.5.2.](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Bike and Scooter Parking."](https://nacto.org/publication/urban-bikeway-design-guide/maintenance-and-operations/bike-and-scooter-parking/)
