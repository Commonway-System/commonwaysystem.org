---
title: "Modal Filter / Point Closure"
description: "A physical closure at one point on a street that stops through car traffic while people walking and biking pass freely."
patternId: ELM-MFP-44
status: recommended
date: 2026-09-03
image: /patterns/elm-mfp-44-modal-filter-point-closure.jpeg
llms: "A physical closure at one point on a street that stops through car traffic while people walking and biking pass freely. Gaps between posts are 5 ft where bikes pass and 4 ft where only people on foot do."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-mfp-44'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A physical closure at one point on a street that stops through car traffic while people walking and biking pass freely. It can be built from posts, planters, a curbed island or a curb extension.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Drivers use quiet streets as shortcuts. A modal filter ends the shortcut and keeps every address reachable by car, though sometimes by a longer way around. People walking and biking keep the direct route. Signs alone saying local traffic only usually fail.<Citation index={1} />

It works best as a set across a neighborhood. In London's low traffic neighborhoods, injuries inside fell by about a third (35%), with no measurable change on the roads around them.<Citation index={2} /> The drop was smaller in outer London. The study covers whole areas, not single closures.

## Key considerations

### Forms

- **Full closure:** no cars pass. Bikes, walkers and, where agreed, fire trucks do.
- **Diagonal diverter:** a barrier across an intersection from corner to corner, so drivers have to turn.
- **Half closure:** one direction is closed to cars at a corner. Bikes ride both ways.
- **Median diverter:** an island along the bigger street that blocks cars from crossing it or turning left.
- **Bus gate:** buses and bikes pass, and other traffic doesn't.

### When to use one

On a [Bicycle Boulevard](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" />, one is required above 2,000 vehicles a day, and recommended where traffic stays above 1,000 after slowing features are in.

Count nearby streets before and after. In Portland, diverters on one street cut its traffic by 34 to 75%, and one side street gained 467 vehicles a day. At one diverter, 5 to 7% of drivers went around it illegally.<Citation index={3} />

### Gaps between posts

| Who passes | Clear gap |
| --- | --- |
| Bikes and people walking | 5 ft |
| People walking only | 4 ft |
| Fire trucks, with the removable post out | 20 ft, unless the fire department agrees otherwise |

- The 5 ft gap comes from Wisconsin,<Citation index={4} /> and is close to the UK's 4.9 ft<Citation index={5} /> and the Dutch 5.2 ft.<Citation index={6} /> It lets cargo bikes and mobility scooters through. The 4 ft is the least PROWAG allows on a shared path.<Citation index={7} /> No crash study compares gap widths.
- Across a path, use one post or three, never two. On bike paths, posts are a last resort.
- Put reflective material on every post.
- Where a crowd needs protection from vehicle attacks, gaps stay at 4 ft or less and bikes get another way in.

[Bollard](/patterns/elements/bollard/) <IdPill id="ELM-BOL-25" /> uses the same numbers.

### Fire, deliveries and access

Agree on fire access with the fire department before building. A lockable center post lets a truck through.<Citation index={5} /> In London, fire response times didn't measurably change after 72 low traffic neighborhoods went in.<Citation index={8} /> No study of ambulance times was found.

The sidewalk continues past the closure, level and unobstructed. Zigzag barriers and "dismount" signs are left out, because they shut out cargo bikes, handcycles and some wheelchairs.<Citation index={5} />

### Signs and materials

A half closure gets a DO NOT ENTER sign, with an EXCEPT BICYCLES plaque where bikes may ride through.<Citation index={9} /> Planters or posts suit a trial, and curbed islands suit the finished street. See [Construction Methodology & The Build Spectrum](/guide/construction-methodology-spectrum/).

### Other evidence

- **Driving:** in outer London, people in the new low traffic neighborhoods owned and used cars less, and walked and biked more. The sample was small, so the size of the change is uncertain.<Citation index={10} />
- **Crime:** in one London borough, street crime fell by 10% inside these areas. Bicycle theft was the only type that rose.<Citation index={11} />

## Related patterns

<div class="cw-links">

- [Bollard](/patterns/elements/bollard/) <IdPill id="ELM-BOL-25" /> (the hardware most often used to build a filter)
- [Curb Extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" /> (another way to narrow or partly close a street)
- [Median Island](/patterns/elements/median-island/) <IdPill id="ELM-MDI-45" /> (the base of a median diverter)
- [Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/) <IdPill id="LOC-BBG-12" /> (the Local street that uses filters most)
- [Grid](/patterns/network/grid/) <IdPill id="NET-GRD-01" /> (how a set of filters shapes a whole neighborhood)

</div>

## Getting there: Retrofit path options

This Element is what [Modal filtering / Low Traffic Neighborhood retrofit](/retrofits/network/modal-filtering-low-traffic-neighborhood-retrofit/) <IdPill id="RFT-NET-01" /> builds, as a planned set across an area. A [Superblock retrofit](/retrofits/network/superblock-retrofit/) <IdPill id="RFT-NET-02" /> uses the same tool.

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Edition (2025), "Vehicle Speed and Volume Management."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/vehicle-speed-and-volume-management/)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [J. Furlong et al., "Low Traffic Neighbourhoods in London reduce road traffic injuries: a controlled before-and-after analysis (2012-2024)," *Injury Prevention*, 2025.](https://researchonline.lshtm.ac.uk/id/eprint/4676732) Only the abstract was read.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [City of Portland, *SE Clinton Neighborhood Greenway Enhancement Project Report* (November 2016), pages 6 to 7.](https://www.portland.gov/sites/default/files/2020-09/clinton-final-report-11-29-16-619458.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Wisconsin Department of Transportation, *Wisconsin Bicycle Facility Design Handbook*, pages 4-89 to 4-90 (PDF pages 172 to 173).](https://wisconsindot.gov/documents/projects/multimodal/bike/facility.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [UK Department for Transport, *Cycle Infrastructure Design*, Local Transport Note 1/20 (2020), Section 8.3 and Figure 7.1.](https://assets.publishing.service.gov.uk/media/5ffa1f96d3bf7f65d9e35825/cycle-infrastructure-design-ltn-1-20.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [T. Koomen, *Paal en perk aan de paal*, Fietsersbond, page 10, quoting the CROW-Fietsberaad guideline of 2014, in Dutch.](https://files.fietsersbond.nl/wp-content/uploads/sites/66/2022/04/20172154/Rapport-paal-en-perk-aan-de-paal.pdf) The guideline itself was not read.
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R302.2.2 (shared use path width and obstructions) and R302.4 (grade).](https://www.access-board.gov/prowag/complete.html)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [A. Goodman, A. Laverty, A. Thomas and R. Aldred, "The Impact of 2020 Low Traffic Neighbourhoods on Fire Service Emergency Response Times, in London, UK," *Findings*, 2021.](https://researchonline.lshtm.ac.uk/id/eprint/4674971/) Only the abstract was read.
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 2B.46 (DO NOT ENTER sign with an EXCEPT BICYCLES plaque) and 9B.02 (the plaque).](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [R. Aldred and A. Goodman, "Low Traffic Neighbourhoods, Car Use, and Active Travel: Evidence from the People and Places Survey of Outer London Active Travel Interventions," *Findings*, 2020.](https://findingspress.org/article/17128-low-traffic-neighbourhoods-car-use-and-active-travel-evidence-from-the-people-and-places-survey-of-outer-london-active-travel-interventions)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [A. Goodman and R. Aldred, "The Impact of Introducing a Low Traffic Neighbourhood on Street Crime, in Waltham Forest, London," *Findings*, 2021.](https://researchonline.lshtm.ac.uk/id/eprint/4674972) Only the abstract was read.
