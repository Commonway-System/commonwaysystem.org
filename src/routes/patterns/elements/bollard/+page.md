---
title: "Bollard"
description: "A short, sturdy post that keeps motor vehicles out of a space while people walk or bike through."
patternId: ELM-BOL-25
status: situational
date: 2026-08-31
image: /patterns/elm-bol-25-bollard.png
llms: "A short, sturdy post that keeps motor vehicles out of a space while people walk or bike through. Clear gaps of 5 ft where bikes pass and 4 ft where only people on foot do."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-bol-25'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A short, sturdy post that keeps motor vehicles out of a space while people walk or bike through.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Sometimes a curb or wall won't do: a plaza edge, a car-free street or a path entrance has to stay open to people and closed to cars. Bollards do that. They are also something to run into, which is why this pattern is situational.

## Key considerations

### Gaps and placement

| Part | Dimension |
| --- | --- |
| Clear gap where bikes pass | 5 ft<Citation index={1} /><Citation index={2} /> |
| Clear gap where only people on foot pass | 4 ft, the accessibility minimum<Citation index={3} /> |
| Height | At least 39 in (1,000 mm)<Citation index={4} /> |
| Fire access with a removable post out | 20 ft clear, unless the fire department agrees otherwise |

The 5 ft rounds a UK figure of 4.9 ft (1.5 m),<Citation index={1} /> matches Wisconsin's 5 ft<Citation index={2} /> and sits near a Dutch 5.2 ft (160 cm), read through an advocacy report.<Citation index={5} /> No crash study comparing gap widths was found.

- A path gets one post or three, never two.<Citation index={2} />
- Every post has reflective material.<Citation index={6} />
- Posts never narrow an accessible route below 4 ft, and security bollards don't block one.<Citation index={3} /><Citation index={7} />
- No chains or ropes between posts, which trip people.<Citation index={4} />

### On bike paths, a last resort

A post in a riding line is a hazard. Wisconsin treats bollards on paths as a last resort, for places where drivers keep getting in,<Citation index={2} /> and Washington requires a written design analysis and prefers splitting the path around an island.<Citation index={8} /> Dutch guidance, as the advocacy report gives it, allows posts only where strictly necessary and makes the road authority show the need.<Citation index={5} />

### Stopping a vehicle

An ordinary post is not a crash barrier. A bollard meant to stop a truck needs a crash rating under ASTM F2656, such as M30: a 15,000 lb truck at 30 mph.<Citation index={9} /><Citation index={10} /> Where a crowd needs protection from a vehicle attack, gaps stay at 4 ft or less<Citation index={9} /> and bikes get another way in.

Cars at highway speed need a [Traffic Barrier](/patterns/elements/traffic-barrier/). For posts along a bike lane, see [Protected Bike Lane](/patterns/elements/protected-bike-lane-cycle-track/).

## Related patterns

<div class="cw-links">

- [Modal Filter / Point Closure](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> (the main use, with the same gaps)
- [Plaza / Parklet](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" />
- [Bike Parking Corral](/patterns/facilities/bike-parking-corral/) <IdPill id="FAC-BPC-08" />
- [Traffic Barrier](/patterns/elements/traffic-barrier/) <IdPill id="ELM-TRB-23" />
- [Crash Cushion / End Terminal](/patterns/elements/crash-cushion-end-terminal/) <IdPill id="ELM-CCT-24" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [UK Department for Transport, *Cycle Infrastructure Design*, LTN 1/20 (July 2020), paragraph 8.3.5.](https://assets.publishing.service.gov.uk/media/5ffa1f96d3bf7f65d9e35825/cycle-infrastructure-design-ltn-1-20.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Wisconsin DOT, *Bicycle Facility Design Handbook*, Section 4.17.3, "Motor vehicles."](https://wisconsindot.gov/documents/projects/multimodal/bike/facility.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R302.2, "Continuous Clear Width," and R302.2.2, "Shared Use Paths".](https://www.access-board.gov/prowag/complete.html)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [UK Department for Transport, *Inclusive Mobility* (December 2021), Section 4.7, "Street furniture."](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1044542/inclusive-mobility-a-guide-to-best-practice-on-access-to-pedestrian-and-transport-infrastructure.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Koomen, T., *Paal en perk aan de paal* (Fietsersbond, the Dutch cyclists' union; in Dutch), citing CROW-Fietsberaad (2014).](https://files.fietsersbond.nl/wp-content/uploads/sites/66/2022/04/20172154/Rapport-paal-en-perk-aan-de-paal.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9C.09, "Object Markers".](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Sections 206.8 and 403.5.](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [WSDOT Design Manual M 22-01, Chapter 1515, "Shared-Use Paths," Section 1515.08.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1515.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [FHWA, *Primer on Impact Protection for Critical Transportation Infrastructure*, FHWA-HIF-18-054 (December 2018), Sections 5 and 6.](https://www.fhwa.dot.gov/bridge/security/hif18054.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [ASTM International, ASTM F2656/F2656M, standard test method for vehicle crash testing of perimeter barriers.](https://www.astm.org/Standards/F2656.htm) The text is sold and was not read.
