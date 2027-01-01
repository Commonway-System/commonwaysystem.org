---
title: "Transit Signal Priority"
description: "A traffic signal setting that holds a green a little longer, or brings it sooner, when a bus or train approaches."
patternId: ELM-TSP-48
status: recommended
date: 2027-01-01
image: /patterns/elm-tsp-48-transit-signal-priority.png
llms: "A traffic signal setting that holds a green a little longer, or brings it sooner, when a bus or train approaches. It never shortens the walk phase. Queue jumps use an existing lane, never new pavement."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-tsp-48'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A traffic signal setting that holds a green a little longer, or brings it sooner, when a bus or train approaches.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A bus can lose much of a trip waiting at red lights. Priority shortens those waits without a new lane. It is not preemption, which takes over the signal for trains and fire trucks.<Citation index={1} />

## Key considerations

### How it works

- **Passive:** signals are timed for bus speeds all the time, with no detection. It depends on buses running predictably.<Citation index={1} />
- **Active:** the bus asks the signal as it approaches. A **green extension** holds a green for a bus about to arrive. An **early green** (red truncation) cuts a red short.<Citation index={1} />

Active priority works best with the stop just past the intersection, because a stop before the line makes arrival hard to predict.<Citation index={1} /> In a Virginia computer model, priority with a stop before the signal, inside the detection zone, added about 3% to bus delay.<Citation index={2} /> Where [Collector Transit](/patterns/collectors/collector-transit/) <IdPill id="COL-CTR-05" /> keeps its stop before a signal, the request waits until the doors close.

### Who gets it

In mixed traffic, priority is **conditional**: only a late bus, or one that has fallen behind the spacing to the bus ahead, asks. A Berkeley study using models found this can make service more reliable, with fewer requests and less disruption to other traffic.<Citation index={3} /> Buses and trains in their own lanes or tracks may get it every time.

### Limits

The federal manual bars priority from shortening or skipping the yellow, the all-red pause or the time to finish crossing, and from cutting the walk light below its set minimum, usually 7 seconds.<Citation index={4} />

The Commonway System goes further, and these are its own rules:

- The walk phase is never shortened. Extra time comes from car phases only.
- People walking go first at every signal, except where transit runs in its own lanes or tracks. The [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> page sets that order.
- Start with no more than 10 seconds added or taken, and no two priority grants in a row. Boston moves only 10 seconds; Cambridge, Massachusetts moves up to 35.<Citation index={1} /> A longer limit needs a check of waits for people walking and on side streets.

### Queue jumps

A queue jump is a short lane and an early bus-only signal that lets the bus leave first and merge ahead of the cars.

The Commonway System uses only a lane that already exists, such as a right-turn lane or parking lane. It never adds pavement: an extra 11 ft lane means 11 ft more to cross, about 3 seconds at the 3.5 ft a second that the federal manual times walkers by.<Citation index={4} /> Where the bus leaves a turn lane, it crosses the bike lane only under the rules on [Bicycle Signal](/patterns/elements/bicycle-signal/) <IdPill id="ELM-BCS-16" />.

Queensland, Australia reports savings of about 5 seconds to 1 minute per bus at each intersection. At two of its sites, general traffic waited about 10 to 18 seconds longer.<Citation index={5} />

### What the evidence shows

| Place | Result |
| --- | --- |
| King County, Washington | 25 to 34% less signal delay and 5.5 to 8% shorter peak trips, as reported by the agency<Citation index={1} /> |
| Northern Virginia field study | Bus trips 3% to 6% shorter overall and delay at signals down as much as 23%, but trips about 2.5% longer in the congested morning peak<Citation index={2} /> |
| Portland, Oregon | Gains varied by route and time of day, and not every measure improved<Citation index={6} /> |
| 41 Florida corridors | 12% fewer crashes<Citation index={7} /> |

Gains are often small and depend on traffic, stop location and tuning. Check them after opening and adjust.

## Related patterns

<div class="cw-links">

- [Bus Lane](/patterns/elements/bus-lane/) <IdPill id="ELM-BSL-47" /> (getting past the queue)
- [Traffic Signal](/patterns/elements/traffic-signal/) <IdPill id="ELM-TFS-14" /> (the equipment)
- [Pedestrian Signal](/patterns/elements/pedestrian-signal/) <IdPill id="ELM-PDS-15" /> (the walk timing priority must keep)
- [Arterial Transit (BRT/LRT)](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (transit in its own lanes)
- [Transit Boarding Island](/patterns/elements/transit-boarding-island/) <IdPill id="ELM-TBI-41" /> (stopping in the lane)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Central Transportation Planning Staff (Boston Region), *Transit Signal Priority in the Boston Region: A Guidebook*. The King County figures are the agency's own, quoted there.](https://ctps.org/data/html/studies/transit/TSP-Guidebook/TSP-Guidebook.html)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Virginia Transportation Research Council, study of green-extension transit signal priority on U.S. Route 1, VTRC 06-CR6.](https://vtrc.virginia.gov/media/vtrc/vtrc-pdf/vtrc-pdf/06-cr6.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Anderson, P., and Daganzo, C., "Effect of Transit Signal Priority on Bus Service Reliability" (2018 preprint).](https://arxiv.org/pdf/1806.09254)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 4F.18 to 4F.20 and 4I.06.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Queensland Department of Transport and Main Roads, *Smarter Solutions Reference Guide* (October 2017), "Public transport jump lanes."](https://www.tmr.qld.gov.au/_/media/busind/onq-project-management-framework/tools-and-techniques/worksheets-and-proformas/smarter-solutions---guide---october-2017.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Kimpel, T., Strathman, J., Bertini, R., and Callas, S., *Analysis of Transit Signal Priority Using Archived TriMet Bus Dispatch System Data* (Portland State University, 2005).](https://pdxscholar.library.pdx.edu/cus_pubs/58) Only the abstract was read.
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, study 662, M. S. Ali et al., "Quantifying the Safety Benefits of Transit Signal Priority Using Full Bayes Before–After Study," 2022.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=662) Only the abstract was read.
