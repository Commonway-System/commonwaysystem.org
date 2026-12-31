---
title: "Curb Cut / Driveway Apron"
description: "The gap in a curb and the short ramp that let vehicles climb from the street to a driveway, shaped so the sidewalk stays flat."
patternId: ELM-CCA-04
status: situational
date: 2026-08-31
image: /patterns/elm-cca-04-curb-cut-driveway-apron.png
llms: "The gap in a curb and the short ramp that let vehicles climb from the street to a driveway, shaped so the sidewalk stays flat. The walking path slopes sideways no more than 2.1%, and shops, apartments, truck sites and new homes on an Arterial need room for vehicles to leave forward."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-cca-04'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The gap in a curb and the short ramp, called an apron, that let vehicles climb from the street to a driveway, shaped so the sidewalk stays flat. Whether a driveway belongs there, and where, is covered on [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/) <IdPill id="INT-DCC-09" />.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A vehicle has to climb from the street to the driveway somewhere. If that climb happens in the sidewalk, everyone walking pays for it: a steep sideways tilt can throw off someone walking or using a wheelchair.<Citation index={1} /> A good apron does the climbing in the strip beside the curb and leaves the walking path alone.

## Key considerations

### Keep the sidewalk flat

On new and rebuilt streets, the sidewalk does not dip to street level at a driveway. That is the Commonway System's own rule. Three shapes avoid the dip, in this order:

1. **Slope in the planting strip.** The apron sits between the curb and the sidewalk. Washington State prefers this one.<Citation index={2} />
2. **Slope in the outer part of a wide sidewalk.** A full, flat walking path stays behind it.<Citation index={2} />
3. **Sidewalk bent back around the slope.** It works on a narrow sidewalk, but makes the walk less direct.<Citation index={2} />

On an existing street, a sidewalk that dips to the driveway is a last resort, with a written reason. Washington State calls it the least desirable option.<Citation index={2} /> No study comparing how safe or usable these shapes are was found.

### Dimensions

| Part | Dimension |
| --- | --- |
| Flat walking path across the driveway | The street's own clear walking width; never under 4 ft on an existing street<Citation index={3} /> |
| Sideways slope of that path | 2.1% at most<Citation index={3} /> |
| Lip or step in that path | 1/4 in at most, or up to 1/2 in if beveled<Citation index={3} /> |
| Change in slope from street to apron | About 10% at homes, 8% elsewhere (Texas)<Citation index={4} /> |

The apron is only as wide as the driveway's usual vehicles need, so the crossing stays short.

### Make it read as sidewalk

- **Same surface.** The sidewalk's own material carries on across the driveway.<Citation index={1} />
- **An edge to follow.** At a wide driveway, a low curb that vehicles can roll over, on the property side, helps blind people stay on line.<Citation index={1} />
- **Warning strips only at controlled driveways.** Federal guidelines ask for tactile strips where a driveway has a stop sign, yield sign or signal.<Citation index={3} />
- **Water stays off the street.** Runoff from the driveway shouldn't flow onto the road.<Citation index={5} />

## Forward entry, no public backing

A driver backing out has a poor view of the sidewalk. So some sites need enough room for vehicles to turn around and leave forward:

- **Required** for shops, apartments and truck sites, and for new homes on an Arterial.
- **Encouraged** for homes on other bigger streets.

This is the Commonway System's rule. City codes point the same way, each with limits:

- **Los Angeles** bars parking that makes drivers back out onto a street or sidewalk, except where it serves one or two homes and isn't on an arterial. It advises against back-in and back-out loading on arterials and collectors, but lets trucks back in on small industrial streets short of space.<Citation index={6} /> [Industrial Collector](/patterns/collectors/industrial-collector/) <IdPill id="COL-IND-03" /> keeps its own ban on backing.
- **Houston** bars back-in loading berths where trucks would use a major thoroughfare to maneuver. A back-out berth has to be deep enough to hold the whole vehicle on private property.<Citation index={7} />
- **Knightdale, North Carolina,** says loading areas may never rely on backing into the public right of way.<Citation index={8} />
- **Bakersfield, California,** bars required parking that makes vehicles back onto a street. Single homes in residential zones are exempt.<Citation index={9} />

For truck sites, a turning path check with the trucks that will really come sets the width.<Citation index={6} /> No crash figures comparing backing out with driving out forward were found.

## Related patterns

<div class="cw-links">

- [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/) <IdPill id="INT-DCC-09" /> (whether to have a driveway, and where)
- [Curb](/patterns/elements/curb/) <IdPill id="ELM-CRB-01" /> (what the apron interrupts)
- [Curb Ramp](/patterns/elements/curb-ramp/) <IdPill id="ELM-CRP-03" /> (for people, not vehicles; an apron doesn't replace one)
- [Landscaped Buffer Strip](/patterns/elements/landscaped-buffer-strip/) <IdPill id="ELM-LBS-30" /> (the planting strip that holds the slope)
- [Industrial Collector](/patterns/collectors/industrial-collector/) <IdPill id="COL-IND-03" /> (the truck street with the strictest driveway rules)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, Section 12, "Driveway Crossings."](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01.24 (November 2026), Section 1510.08(2), "Sidewalks at Driveways," and Exhibit 1510-13.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R302.2 (width), R302.5 (cross slope), R302.6.2 (changes in level) and R205.7 (driveways).](https://www.access-board.gov/prowag/complete.html)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Texas DOT, *Roadway Design Manual*, Section 16.3.1, "Driveway Grades," Table 16-4.](https://www.txdot.gov/manuals/des/rdw/chapter-16-driveways/16-3-profiles/16-3-1-driveway-grades.html)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01.24 (November 2026), Chapter 1340, "Driveways," Section 1340.03.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1340.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Los Angeles Department of Transportation, *Driveway Design Guide* (March 2024), Section VI.D (turning paths), parking stall rules (Municipal Code Section 12.21 A-5(i)) and Section VIII, "Loading Docks."](https://ladot.lacity.gov/sites/default/files/2026-04/driveway-design-guide-march-2024.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [City of Houston, *Houston Building Code* (2021), Chapter 31, Section 3116.4.6, "Loading Berth."](https://up.codes/viewer/houston/ibc-2021/chapter/31/special-construction)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Town of Knightdale, North Carolina, *Unified Development Ordinance*, Chapter 7, "Development Standards," loading areas.](https://www.knightdalenc.gov/unified-development-ordinance)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [City of Bakersfield, California, *Municipal Code*, Section 17.58.050(K), read on an unofficial copy of the code.](https://www.zoneomics.com/code/bakersfield-CA/chapter_32)
