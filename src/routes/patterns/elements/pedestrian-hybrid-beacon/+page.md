---
title: "Pedestrian Hybrid Beacon"
description: "A crossing light that stays dark until someone wants to cross, then shows drivers a red light. Also called a HAWK."
patternId: ELM-PHB-18
status: situational
date: 2026-08-31
image: /patterns/elm-phb-18-pedestrian-hybrid-beacon.png
llms: "A crossing light that stays dark until someone wants to cross, then shows drivers a red light. Also called a HAWK. Used on fast streets and wide ones where lanes can't come out first, and never at a roundabout."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-phb-18'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A crossing light that stays dark until someone wants to cross, then shows drivers a red light. Also called a HAWK.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

On a wide or fast street, a warning isn't enough. Drivers need a red light, but a full signal stops traffic more than the crossing needs. This beacon stops drivers only when someone is crossing, and lets them go again sooner.

The Commonway System treats it as a crossing device. The rule that a [signal](/patterns/intersections/signal/) is a last resort doesn't apply to it.

## Key considerations

### Where it fits

- **At 40 mph or more, with any number of lanes:** a crossing there always needs a red light, a roundabout or an underpass. FHWA's guide says this beacon should always be considered at those speeds.<Citation index={1} />
- **Across four or more lanes:** it goes where the lanes stay. See below.
- **At 35 mph on two or three lanes:** an option, along with a [flashing beacon](/patterns/elements/rrfb/).
- **Never at a roundabout.** The federal rules allow it there.<Citation index={2} /><Citation index={3} /> The Commonway System doesn't, because red lights and roundabouts don't mix.

The federal manual gives charts for when to consider one, based on traffic, speed, crossing length and how many people cross. The lowest line is 20 people an hour. It can go where a full signal isn't justified.<Citation index={2} />

[Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> has the full rules by speed, lanes and traffic.

### Fewer lanes first

On a street with four or more lanes, taking lanes out comes before this beacon. A narrower street helps at every crossing, all day. The beacon helps at one.

Where people are being hurt now, the beacon goes in first and the lane removal is planned after. A street at 40 mph or more still needs a red light, a roundabout or an underpass even after lanes come out.

This order is the Commonway System's own. No study was found that compares the two directly.

### How it works

| Step | Drivers see | People crossing see |
| --- | --- | --- |
| 1 | Dark | Don't walk |
| 2 | Flashing yellow, then steady yellow | Don't walk |
| 3 | Two steady red lights: stop | Walk |
| 4 | Red lights flashing in turn: stop, then go if the crossing is clear | Flashing hand: finish crossing |
| 5 | Dark | Don't walk |

### Setting it up

The federal manual asks for:<Citation index={2} />

- A marked crosswalk, a stop line, and a walk signal at each end.
- At least two beacons facing each direction of traffic. Above 35 mph, both should hang over the road.
- No parking or other blocked views for 100 ft before the crosswalk and 20 ft after it, unless curb extensions keep the view clear.
- Stop signs on the side street, if there is one.
- No bike signal faces. A bike route that needs its own signal phase needs a different device.

Blind people need a walk signal they can hear and feel. PROWAG requires one with every walk signal, hybrid beacons included.<Citation index={3} />

### What the evidence shows

- In Tucson, Arizona, 21 of these beacons were compared with 102 intersections without signals. Crashes involving people walking fell 69% and all crashes fell 29%. Severe crashes fell 15%, too small a change to be sure of.<Citation index={4} />
- In a study of about 1,000 sites in 14 cities, crossings with one had less than half as many crashes involving people walking as untreated ones (55% fewer). That was the largest gain of the four treatments studied.<Citation index={5} />

Tucson is one city, and all 21 beacons were at a minor street or a major driveway.<Citation index={4} /> Not every driver obeys the light: NACTO reports about 97% do.<Citation index={6} />

## Related patterns

<div class="cw-links">

- [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (which treatment goes where)
- [RRFB](/patterns/elements/rrfb/) <IdPill id="ELM-RRF-17" /> (a warning only, for shorter and slower crossings)
- [Traffic Signal](/patterns/elements/traffic-signal/) <IdPill id="ELM-TFS-14" /> (the full signal, which needs written reasons)
- [Pedestrian Signal](/patterns/elements/pedestrian-signal/) <IdPill id="ELM-PDS-15" /> (walk times and push buttons)
- [Crosswalk](/patterns/elements/crosswalk/) <IdPill id="ELM-CRW-08" /> (the marking this always goes with)
- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (a place to wait halfway)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072 (July 2018), Table 1 (page 16) and "Pedestrian Hybrid Beacon" (page 20).](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Chapter 4J, "Pedestrian Hybrid Beacons."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R206.2 (hybrid beacons with walk signals) and Section R306.4.2 (crossings at roundabouts).](https://www.access-board.gov/prowag/complete.html)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Fitzpatrick, K. and Park, E.S., *Safety Effectiveness of the HAWK Pedestrian Crossing Treatment*, FHWA-HRT-10-042 (2010).](https://www.fhwa.dot.gov/publications/research/safety/10042/10042.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., *Development of Crash Modification Factors for Uncontrolled Pedestrian Crossing Treatments*, NCHRP Research Report 841 (2017), as recorded in FHWA's CMF Clearinghouse, study 487.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=487) The report itself was not read.
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Red Indications."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/red-indications/)
