---
title: "Intercity Bus Station"
description: "The place where long-distance buses stop, with shelter, toilets, seats and clear information for people between towns."
patternId: FAC-IBS-14
status: recommended
date: 2027-01-01
image: /patterns/fac-ibs-14-intercity-bus-station.png
llms: "The place where long-distance buses stop, with shelter, toilets, seats and clear information. It belongs beside the train station and local bus hub in the walkable center; a covered curbside stop is the minimum."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-ibs-14'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The place where long-distance buses stop, with shelter, toilets, seats and clear information for people between towns.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

The Overview illustration is based on a [photo by Marc A. Hermann, MTA New York City Transit](https://www.flickr.com/photos/mtaphotos/28010255297), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

For a town with no train, the intercity bus may be the only scheduled way to another city for someone who doesn't drive. Its stop decides whether that trip is bearable.

Many are losing theirs. Greyhound's former owner sold off its property, and by September 2022 all but two of the properties had been sold.<Citation index={1} /> A DePaul University review found that closings in cities including Houston, Louisville, Philadelphia and Tampa moved buses to places with far fewer comforts and transit links. It expected the problem to get worse before it got better, and to hurt disadvantaged people.<Citation index={2} />

## Key considerations

### Location

Put it beside the [train station](/patterns/facilities/intercity-train-station/) <IdPill id="FAC-ITS-12" /> and the local bus [hub](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" />, in the walkable center. Keep the walk between them short and step-free; the 500 ft target on Transit Hub applies. A stop at a highway gas station is hard to reach, or leave, without a car.

Federal law says a transit agency that takes federal transit money may not refuse private intercity bus companies reasonable access to federally funded facilities, such as transit centers and park-and-ride lots, though capacity and harm to local service count.<Citation index={3} /> States must spend at least 15% of their rural transit formula money on intercity bus, including shared facilities, unless the governor certifies the need is met.<Citation index={4} />

### The minimum: a good curbside stop

Where a building isn't possible, the Commonway System asks for at least:

- A level boarding area 8 ft deep from the curb and 5 ft along it, connected to the sidewalk.<Citation index={5} />
- A shelter and seats, lighting, and a sign with the bus lines, times and a phone number.
- A public toilet open whenever buses are scheduled, in the station or a named business close by.

### A station

- A heated or cooled waiting room open for every scheduled bus, late night ones too.
- Toilets, drinking water, seats and space for bags.
- Boards with live departures, in print and sound.
- Bus bays off the moving lanes, long enough for the coaches used, and room for layovers and driver breaks.
- Drop-off and taxi space, and secure bike parking.

The waiting and toilet items are the Commonway System's own minimum. A town can share a building with its transit center, library or train depot.

### Access for disabled people

Large intercity bus companies with fixed routes had to make their whole fleets accessible by October 2012, unless given more time.<Citation index={6} /> An operator whose fleet isn't fully accessible may ask for up to 48 hours' notice for an accessible bus.<Citation index={7} /> At rest and intermediate stops, riders with disabilities may get off and back on like everyone else, and a stop the bus company owns or controls must meet the ADA.<Citation index={8} />

New public transit facilities must be accessible.<Citation index={9} />

### Trade-offs

A building costs money to run, and a private carrier may not pay the rent. A move isn't always a loss: sharing a busy transit station can put riders closer to other transit than the old depot did. The test is whether the new spot keeps the transit links, shelter and toilets.

## Related patterns

<div class="cw-links">

- [Intercity Train Station](/patterns/facilities/intercity-train-station/) <IdPill id="FAC-ITS-12" /> (the best neighbor)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (local connections)
- [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" /> (waiting at a curbside stop)
- [Pick-Up and Drop-Off Zone](/patterns/facilities/pick-up-drop-off-zone/) <IdPill id="FAC-PDZ-18" /> (rides at the door)
- [On-Demand and Disability Transit](/patterns/transit/on-demand-disability-transit/) <IdPill id="TRN-ODT-07" /> (getting there without a car)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Smart Cities Dive, "Greyhound bus station closures create problems for intercity bus riders" (February 27, 2023), reporting a DePaul Chaddick Institute study.](https://www.smartcitiesdive.com/news/Greyhound-bus-station-closures-create-problems-intercity-bus-riders/643419/)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Schwieterman, J., Chesney, B., and Das, A., *Back on the Bus: 2024 Outlook for the Intercity Bus Industry in the United States* (DePaul University, Chaddick Institute, February 2024).](https://dpu-p-001.sitecorecontenthub.cloud/api/public/content/e2a48ca2748145ae9ebdd8584fec9080?v=08aa503d)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [49 U.S.C. § 5323(r), reasonable access to public transportation facilities.](https://www.law.cornell.edu/uscode/text/49/5323)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [49 U.S.C. § 5311(f), intercity bus transportation.](https://www.law.cornell.edu/uscode/text/49/5311)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R309, transit stops.](https://www.access-board.gov/prowag/complete.html)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [49 CFR § 37.185, fleet accessibility for large over-the-road bus operators.](https://www.law.cornell.edu/cfr/text/49/37.185)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [49 CFR § 37.193, interim service requirements.](https://www.law.cornell.edu/cfr/text/49/37.193)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [49 CFR § 37.201, intermediate and rest stops.](https://www.law.cornell.edu/cfr/text/49/37.201)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [49 CFR § 37.41, construction of transportation facilities by public entities.](https://www.law.cornell.edu/cfr/text/49/37.41)
