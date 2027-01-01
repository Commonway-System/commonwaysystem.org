---
title: "Safer crossing upgrade"
description: "Makes an existing crossing safe to use, or adds one where people already cross, starting with fixes that can go in now."
patternId: RFT-INT-05
date: 2027-01-01
image: /patterns/rft-int-05-safer-crossing-upgrade.png
llms: "Makes an existing crossing without a traffic signal safe to use, or adds one where people already cross. Quick fixes come first (bold markings, clear corners, light, a temporary island), then fewer lanes, then a permanent crossing. Main example: a four-lane street at 30 to 35 mph, where paint alone is never enough."
---

<script>
  import viewerData from '$lib/data/street-configs/rft-int-05'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Makes an existing crossing safe to use, or adds one where people already cross, starting with fixes that can go in now.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" retrofit />

## Overview

Many crossings are two painted lines across four lanes. One driver stops, and the driver in the next lane can't see why. This strategy turns that into a crossing people can trust, in five steps:

1. **Find the crossings that matter.** Look at where people cross now, bus stops, past crashes and long gaps between safe crossings.
2. **Fix what can be fixed now.** Bold markings, clear corners, light and a temporary island.
3. **Take out lanes.** On a street with four or more, this comes before adding a beacon. Where people are being hurt now, the beacon goes in first.
4. **Build it to last.** A concrete island, and a raised crosswalk where the street is slow and quiet enough.
5. **Check that it worked.** Measure speeds, and how many drivers stop, before and after.

It covers crossings without a traffic signal. A corner that keeps its signal is rebuilt as a [protected intersection](/patterns/intersections/protected-intersection/).

A crosswalk people use is never erased to solve the problem. It is improved where it is, or the new one opens first.

<RelatedMedia id={fm.patternId} />

## Where this leads: Target patterns

<div class="cw-links">

- [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (the finished crossing, and what each street needs)
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" /> (the street drawn here, with a raised median added)
- [Default (No Parking, No Direct Property Access)](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (where the street stays a through route)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (where no street-level crossing can be made safe)

</div>

<div class="cw-facts">
<div class="cw-fact">

## Applicability and thresholds

The main example is a four-lane street at 30 to 35 mph. What to build depends on the street once the work is done. Until then, the crossing meets at least the federal table.<Citation index={1} />

| Finished street | What to build |
| --- | --- |
| Two or three lanes, 30 mph or less, under 9,000 vehicles a day | A [raised crosswalk](/patterns/elements/vertical-speed-control/) |
| Two or three lanes, busier or at 35 mph | A flat crosswalk with an [island](/patterns/elements/pedestrian-safety-island-refuge/), and usually a [flashing beacon](/patterns/elements/rrfb/) or a [hybrid beacon](/patterns/elements/pedestrian-hybrid-beacon/) as speed and traffic rise |
| Four or more lanes that have to stay | An island and a hybrid beacon, which shows drivers a red light |
| 40 mph or more, any lanes | A red light, a [roundabout](/patterns/intersections/roundabout/) or an [underpass](/patterns/intersections/grade-separated-walk-bike-crossing/) |

A raised crosswalk needs all three limits in the first row. FHWA also says to avoid them, in general, on truck routes, emergency routes and arterials.<Citation index={1} />

Every finished crossing has high-visibility bars, light and clear corners. The island is at least 8 ft wide. 6 ft is allowed only where 8 won't fit on an existing street.

**Paint alone isn't enough.** A federal study of 30 cities found that on roads with more than two lanes and no raised median, above about 12,000 vehicles a day, marked crosswalks with nothing else had more crashes than unmarked ones.<Citation index={2} /> The Commonway System is stricter: never paint alone across four or more lanes, at any volume.

</div>
<div class="cw-fact">

## Evidence and effectiveness

A study of about 1,000 sites in 14 cities compared crossings with and without added treatments. Crashes involving people walking were lower with each:<Citation index={3} />

| Added treatment | Fewer crashes |
| --- | --- |
| Hybrid beacon | 55% |
| Flashing beacon | 47% |
| Raised median or island | 32% |
| Yield or stop lines set back, with signs | 25% |

It couldn't say how the results change with lanes, traffic or speed. The study's own summary also ranks flashing beacons last of the four for benefit, even though their number is the second highest, so treat the 47% with care.

**Fewer lanes, Seattle.** In 2010 the city took Nickerson Street from four lanes to three so it could add two marked crosswalks. The speed that 85 in 100 drivers stay under fell from about 41 to 44 mph to 33. Crashes of all kinds went from about 34 a year to 26 in the first year. Traffic stayed at about 18,000 vehicles a day.<Citation index={4} /> One year is a short test, and the report doesn't count crashes involving people walking. The center became a turn lane, not the raised median the Commonway System asks for.

**An island alone, near Seattle.** On a five-lane, 40 mph highway in Washington State, raised islands at two crossings made no clear difference to how often drivers yielded. Yielding rose after yield lines, flashing signs and police enforcement were added. At best, 71% of drivers in one direction yielded.<Citation index={5} /> That is why a fast road needs a red light.

**Temporary islands, Minneapolis.** Islands made of posts and paint were tested at two crossings without signals. Average speeds fell by about 3 mph at both. Drivers stopped more often, from 8% to 21% at one. At the other, the rise from 13% to 17% was too small to be sure of.<Citation index={6} /> So a temporary island helps, but most drivers still didn't stop.

No crash study of temporary islands was found.

</div>
<div class="cw-fact">

## Getting it built

**Now: markings, posts and signs**

- Bars at least 10 ft wide in place of two thin lines.
- No parking within 20 ft of the crossing at 25 mph or less, or 30 ft at 26 to 35 mph.<Citation index={1} /> Low bike racks protected by posts can keep the space clear where local law allows.
- Yield lines and signs 30 to 50 ft before the crosswalk, so a stopped car doesn't hide the person crossing. Use stop lines where state law says stop.<Citation index={1} />
- A light ahead of the crosswalk on each approach, at least 10 ft before it, giving about 20 lux on the person.<Citation index={7} />
- A temporary island of paint and posts. Leave a clear, level path through it. The Minnesota researchers warn that the ones they tested were laid out to separate cars, not to shelter people.<Citation index={6} />
- On a bus route, move the stop past the crosswalk, not before it.<Citation index={1} />

Posts don't stop a car, and snow is hard on them. Check them often, and set a date for the permanent version.

**Next: fewer lanes.** Repaving is the cheapest time. See [Four-to-three lane road diet](/retrofits/corridor/four-to-three-lane-road-diet/) <IdPill id="RFT-CDR-01" />. Where the lanes stay for now and people are being hurt, put in a hybrid beacon first and plan the lane removal after. At 40 mph or more, the crossing still needs a red light, a roundabout or an underpass after lanes come out.

**Last: concrete.** An island or raised median, curb ramps or a level crossing at both ends, warning strips, and drains that still work once the crosswalk is raised. With one lane between raised edges, fire trucks need room. The drawing keeps 14 ft clear with a low, sloped edge beside the median. That width is the Commonway System's rule for Arterials, borrowed here, and it needs the fire department's written agreement.

**What it costs**

- Bendable posts are about $30 to $100 each, and an island on one side of an intersection takes at least 6.<Citation index={6} />
- A concrete island averaged about $13,000 in a 2013 national review, and up to about $40,000. In 2025 dollars, that is about $18,000 and $55,000.<Citation index={6} />

Drainage and site conditions move these numbers a lot. No reliable average was found for the whole upgrade.

**Check that it worked.** Before the work and again after, measure speeds and count how many drivers stop for someone crossing. If 85 of 100 drivers aren't at or under the posted speed, the street needs more than a sign. This test is the Commonway System's own.

See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

</div>
<div class="cw-fact">

## Who can move this

On a city or county street, the public works or transportation department can usually do the first steps as maintenance, after an engineering study.

On a state highway, the state has a say. In Pennsylvania, a town studies the crossing and makes a recommendation, and the state transportation department has to approve any new crosswalk between intersections on a state highway, or on a local road with state or federal money.<Citation index={8} /> Rules differ, so ask your state's district traffic engineer early. The [Road Agency Directory](/references/road-agencies/) lists contacts for some states.

Residents can help by writing down where people cross, when, and what gets in the way. See [Decision & Evaluation Processes](/guide/decision-evaluation-processes/) and [Funding & Financing Mechanisms](/guide/funding-financing-mechanisms/).

</div>
</div>

## Fixing a whole street

One good crossing doesn't fix a street. Once the first is in, list every place people cross and work in this order, the Commonway System's own:

1. Places where someone has been killed or badly hurt, or where near misses are common.
2. Bus stops, schools, clinics, shops, parks and homes for older people, where there is no safe crossing close by.
3. Crosswalks that are only paint across four or more lanes.
4. Long gaps. On Collectors, Arterials and Main Streets, safe crossings are at most 300 ft apart in Core and Urban places, 400 ft in Compact, and 600 ft in Suburban near stops, shops, schools and parks.

Quick fixes can go in at every place on the list at once. If most of the street needs work, take out lanes along its whole length, which helps every crossing together.

## Related retrofit strategies

<div class="cw-links">

- [Four-to-three lane road diet](/retrofits/corridor/four-to-three-lane-road-diet/) <IdPill id="RFT-CDR-01" /> (takes out lanes along the whole street)
- [Five-plus lane reallocation](/retrofits/corridor/five-plus-lane-reallocation/) <IdPill id="RFT-CDR-02" /> (the same for wider streets)
- [Signal-to-roundabout conversion](/retrofits/intersection/signal-to-roundabout-conversion/) <IdPill id="RFT-INT-01" /> (for a corner that has a signal now)
- [Barrier-crossing / network reconnection retrofit](/retrofits/network/barrier-crossing-network-reconnection-retrofit/) <IdPill id="RFT-NET-03" /> (for a highway or railroad)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072 (July 2018), Table 1 (page 16) and countermeasure descriptions (pages 18 to 21).](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., *Safety Effects of Marked Versus Unmarked Crosswalks at Uncontrolled Locations: Final Report and Recommended Guidelines*, FHWA-HRT-04-100 (2005).](https://www.fhwa.dot.gov/publications/research/safety/04100/04100.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., *Development of Crash Modification Factors for Uncontrolled Pedestrian Crossing Treatments*, NCHRP Research Report 841 (2017), as recorded in FHWA's CMF Clearinghouse, study 487.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=487) The report itself was not read.
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Seattle Department of Transportation, *Nickerson Street Rechannelization: Before and After Report* (2012).](https://www.seattle.gov/Documents/Departments/SDOT/About/DocumentLibrary/Reports/Nickersonbeforeandafterstudy_FINAL.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Nee, J. and Hallenbeck, M., *A Motorist and Pedestrian Behavioral Analysis Relating to Pedestrian Safety Improvements*, WA-RD 560.1, Washington State Department of Transportation (March 2003), Table 7 and pages 16 to 18.](https://www.wsdot.wa.gov/research/reports/fullreports/560.1.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Craig, C. et al., *Behavioral Investigation of Temporary and Permanent Pedestrian Infrastructure*, Report MN 2026-08, Minnesota Department of Transportation (January 2026), Tables 3.8 and 4.9 and Sections 5.1 and 5.5.](https://www.lrl.mn.gov/docs/2026/other/261201.pdf) Its island costs come from a 2013 review by Bushell et al., which was not read.
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [FHWA, *Informational Report on Lighting Design for Midblock Crosswalks*, FHWA-HRT-08-053 (2008).](https://www.fhwa.dot.gov/publications/research/safety/08053/08053.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Pennsylvania Department of Transportation, Publication 46, *Traffic Engineering Manual*, Section 11.9, "Unsignalized Midblock Crossing and Trail Crossing Policy," as issued in letter 494-25-05 (May 2025).](https://docs.penndot.pa.gov/Public/Bureaus/BOO/SOL/494-25-05.pdf) The letter says it was added to the January 2026 edition.
