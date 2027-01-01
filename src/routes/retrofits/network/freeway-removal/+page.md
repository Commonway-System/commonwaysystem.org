---
title: "Freeway removal"
description: "Takes out a stretch of freeway inside a city and puts back ordinary streets, crossings and land that people can build on."
patternId: RFT-NET-05
date: 2026-12-29
image: /patterns/rft-net-05-freeway-removal.png
llms: "Takes out a stretch of urban freeway and replaces it with a surface street, reconnected cross streets and land for housing or parks. In three US cases (two in San Francisco, one in Milwaukee), the replacement street carried 35 to 70 percent of the freeway's traffic, and traffic on nearby streets changed by anywhere from a 17 percent drop to a 44 percent rise. Home prices rose and the Black population shrank along two old freeway routes, so housing protection belongs in the plan from the start. No study found isolates the effect on crashes."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/rft-net-05'
</script>

Takes out a stretch of freeway inside a city and puts back ordinary streets, crossings and land that people can build on.

<PatternViewer image={fm.image} title={fm.title} classification="network" retrofit data={viewerData} />

The Overview illustration is based on a [photo by William Redmond](https://commons.wikimedia.org/wiki/File:Muni_1053_at_the_Ferry_Building,_September_2010.jpg), used under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) and changed.

## Overview

The Commonway System encourages freeways between cities and discourages them inside cities and built-up areas. Where one already cuts through a city, removal is the most complete fix: the freeway comes out, a street people can cross takes its place, and the cross streets it cut are joined again. San Francisco took down the Embarcadero Freeway and part of the Central Freeway after the 1989 earthquake damaged both.<Citation index={1} /> Milwaukee removed the Park East Freeway,<Citation index={2} /> and Rochester, New York filled in part of its sunken Inner Loop.<Citation index={3} />

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

Removal changes the whole network around the freeway, and the freeway's own path becomes a street. Which street depends on how much traffic remains and what the street is for.

<div class="cw-links">

- [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" /> (through traffic in the middle, slow side lanes for the buildings)
- [Arterial Transit](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (where buses or trains can take over many of the trips)
- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (where the street still carries longer trips)

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

No study found so far gives a traffic number above which removal fails. The best candidates, in the Commonway System's judgment, are:

- a freeway near the end of its life, when the choice is between rebuilding it and removing it
- a short spur, or a stretch with another freeway nearby that serves the same long trips
- a place where the surrounding streets have room to spare

The three US cases with traffic studies had plenty of that spare room.<Citation index={4} /> Count it before deciding.

Don't size the new street to carry everything the freeway did. The Commonway System's usual limit still applies: two general lanes each way at most, with any further lane for transit.

</div>
<div class="cw-fact">

## Evidence and effectiveness

**Traffic.** In the three US cases, the new street carried 35 to 70 percent of the freeway's traffic. Nearby streets ranged from a 17 percent drop to a 44 percent rise. The citywide check was limited, but found no large harm.<Citation index={5} /> Traffic does not simply vanish: most Central Freeway drivers who answered a survey had moved to another freeway. Octavia Boulevard, which replaced it, runs full at peak hours.<Citation index={1} />

**Homes and neighbors.** Home prices rose most within a quarter mile of Octavia Boulevard, though a popular new park played a part too. In the 1990s, while that freeway was coming down, the number of Black residents nearby fell 36 percent.<Citation index={1} /> In Oakland, where a freeway was moved out of a neighborhood instead of rebuilt, Black residents' share of the population fell 28 percentage points along the old route, against 23 in West Oakland as a whole.<Citation index={6} /> Neither study proves the freeway change caused people to leave.

**Air.** Modeling for the same Oakland street put nitrogen oxides 38 percent lower and black carbon 25 percent lower than if the freeway had been rebuilt in place.<Citation index={6} />

**Land.** In Seoul, a stream and park replaced an elevated freeway. Land for business near the park's entrances gained more value than land near the old freeway's ramps had.<Citation index={7} />

**Crashes.** No study found here isolates what removal does to crashes. Octavia Boulevard is on San Francisco's list of streets with the most serious injuries,<Citation index={8} /> a warning against building a street that still works like a freeway.

</div>
<div class="cw-fact">

## Getting it built

Permanent by nature, but a closure can act as the trial. San Francisco's freeways were closed by damage, and the gridlock officials predicted did not come.<Citation index={1} /> A planned closure for repairs is a chance to count traffic the same way.

Compare the full cost of both choices. Milwaukee spent about $25 million on demolition, against an estimated $100 million for repairs.<Citation index={2} /> Other accounts put the repairs lower.

Join the new street to every cross street. The traffic study found that a street tied into its surroundings, like the Embarcadero, spreads traffic more evenly than one built to act like a freeway, like Octavia.<Citation index={5} /> Improve transit, and slow the nearby streets likely to pick up traffic, before the freeway closes.

Settle who can afford to stay before land prices move. San Francisco's plan called for half the homes on the freed freeway land to be affordable to people with low incomes.<Citation index={1} /> See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

</div>
<div class="cw-fact">

## Who can move this

Usually the state DOT, which owns most freeways, with the city as the partner that pushes for it. Cities can lead: Rochester sponsored its own project and won a $17.7 million federal grant for it.<Citation index={3} /> Voters can matter too. Octavia Boulevard was settled only after ballot measures in 1997, 1998 and 1999.<Citation index={1} />

Neighbors who lived with the freeway, or whose families were moved to build it, should help decide what goes on the freed land. See [Funding & Financing Mechanisms](/guide/funding-financing-mechanisms/) and [Legal & Planning Mechanisms](/guide/legal-planning-mechanisms/).

</div>
</div>

## Related retrofit strategies

<div class="cw-links">

- [Freeway cap](/retrofits/network/freeway-cap/) <IdPill id="RFT-NET-04" /> (keeps a sunken freeway and builds over it)
- [Barrier-crossing / network reconnection retrofit](/retrofits/network/barrier-crossing-network-reconnection-retrofit/) <IdPill id="RFT-NET-03" /> (adds a crossing where the freeway stays)
- [Five-plus lane reallocation](/retrofits/corridor/five-plus-lane-reallocation/) <IdPill id="RFT-CDR-02" /> (the same idea for a wide surface road)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Cervero, R., Kang, J., and Shively, K., "From Elevated Freeways to Surface Boulevards: Neighborhood and Housing Price Impacts in San Francisco," *Journal of Urbanism* 2(1), 2009, pages 31 to 50.](https://escholarship.org/uc/item/33q2012g)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Garrick, N., and Billings, J., "Case Studies of the Access and Mobility Impact of Freeway Removal," University of Connecticut.](https://rosap.ntl.bts.gov/view/dot/26135)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, Center for Innovative Finance Support, "Project Profile: Rochester Inner Loop East, New York, A Freeway to Boulevard."](https://www.fhwa.dot.gov/ipd/project_profiles/ny_freeway_to_boulvard_rochester.aspx)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Billings, J., "The Impacts of Road Capacity Removal," master's thesis, University of Connecticut (abstract read).](https://digitalcommons.lib.uconn.edu/gs_theses/63)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Garrick, N., and Lownes, N., "Case Studies of Freeway Removal," final report, New England University Transportation Center, 2013.](https://rosap.ntl.bts.gov/view/dot/26608) The team's peer-reviewed article on the same three cases, not read here, is [Billings, Garrick and Lownes, *Urban Design International* 18, 2013.](https://doi.org/10.1057/udi.2012.35)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Patterson, R. F., and Harley, R. A., "Effects of Freeway Rerouting and Boulevard Replacement on Air Pollution Exposure and Neighborhood Attributes," *International Journal of Environmental Research and Public Health* 16(21), 4072, 2019.](https://pmc.ncbi.nlm.nih.gov/articles/PMC6862437/)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Kang, C. D., and Cervero, R., "From Elevated Freeway to Urban Greenway: Land Value Impacts of the CGC Project in Seoul, Korea," *Urban Studies* 46(13), 2009, pages 2771 to 2794 (abstract read).](https://doi.org/10.1177/0042098009345166)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [California Department of Transportation, preliminary investigation PI-0343, 2025, quoting the San Francisco County Transportation Authority's *Octavia Improvements Study*, June 2023.](https://dot.ca.gov/-/media/dot-media/programs/research-innovation-system-information/documents/preliminary-investigations/pi-0343-final-06-17-25-a11y.pdf)
