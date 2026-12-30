---
title: School Street
description: A Local street beside a school that closes to almost all cars for short periods while children arrive and leave.
patternId: LOC-SCH-11
status: recommended
date: 2026-08-29
image: /patterns/loc-sch-11-school-street.png
llms: A Local street beside a school that closes to almost all cars for short periods while children arrive and leave. The rest of the day it is an ordinary 20 mph Local street.
---

<script>
  import viewerData from '$lib/data/street-configs/loc-sch-11'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'When it closes',
      cells: [
        { summary: 'Around arrival and dismissal on school days.', content: ['Short periods around arrival and dismissal on school days, posted on signs at each entrance.'] },
        { summary: 'State example: hours set by the local authority.', content: ['State example, California: the closure may be limited to the hours and days the local authority chooses.', { cite: 1 }] },
        { summary: 'Not specified for schools.', content: ['Its page on temporary closures sets no hours for schools.', { cite: 2 }, ' Its pandemic-era guide allows hours, months or long-term.', { cite: 15 }] },
        { summary: 'City program: school applies.', content: ['City program, New York: a school applies to close the street in front of its building. Uses include recess and lessons as well as pick-up and drop-off.', { cite: 3 }, ' Seattle: temporary ones generally run 7 a.m. to 5 p.m. on school days; permanent ones run all day, every day.', { cite: 16 }] },
        { summary: 'City examples: 30 to 60 minutes.', content: ['City example, Amsterdam: 8:10 to 8:40 and 14:45 to 15:15, and midday on Wednesdays.', { cite: 4 }, ' City example, Rotterdam: 45 minutes in the morning and an hour later in the day.', { cite: 5 }] },
      ],
    },
    {
      label: 'Closing the street',
      cells: [
        { summary: 'A barrier with someone at it.', content: ['A movable barrier at each entrance, with a person there to let through those on the list. People walking and biking pass at any time.'] },
        { summary: 'ROAD CLOSED sign; EXCEPT BICYCLES plaque.', content: ['The ROAD CLOSED sign is for roads closed to all but authorized vehicles, and an EXCEPT BICYCLES plaque can exempt bikes.', { cite: 6 }, { note: ' No sign made for School Streets was found in the manual.' }] },
        { summary: 'A removable barrier and a regular sign.', content: ['A removable barrier or traffic control device is the critical element, with a regulatory sign for regular closures.', { cite: 2 }, ' Its pandemic-era guide says large planters can serve as the barrier.', { cite: 15 }] },
        { summary: 'City program: an emergency lane stays clear.', content: ['City program, New York: a full closure keeps an emergency lane clear at all times.', { cite: 3 }] },
        { summary: 'City examples: signs, and a post the school sets out.', content: ['City examples, Amsterdam and Rotterdam: a sign with the hours on a plate, and a barrier or folding post that school staff put out and take away.', { cite: 4 }, { cite: 5 }] },
      ],
    },
    {
      label: 'Who may still drive in',
      cells: [
        { summary: 'Emergency, residents, disabled people, listed school transport.', content: ['Emergency vehicles, residents, disabled people and school transport on a list the school keeps, all at walking speed. Parents, staff and deliveries wait or come at other times.'] },
        { summary: 'Authorized vehicles.', content: ['The ROAD CLOSED sign allows for authorized vehicles and doesn\'t say who they are.', { cite: 6 }] },
        { summary: 'Not specified for schools.', content: ['Its page on temporary closures lists no exemptions for schools.', { cite: 2 }] },
        { summary: 'City programs: emergency; some residents and deliveries.', content: ['City program, New York: emergency access is required at all times.', { cite: 3 }, ' City program, Seattle: residents, school buses, pupils with mobility needs, deliveries, waste pickup and emergency vehicles.', { cite: 16 }] },
        { summary: 'City example: no motor vehicles in the posted hours.', content: ['City example, Amsterdam: closed to all motor vehicles during the posted hours. The barrier stops those with more than two wheels.', { cite: 4 }] },
      ],
    },
    {
      label: 'Speed the rest of the day',
      cells: [
        { summary: '20 mph.', content: ['20 mph, as on any Local street, with slowing features that work all day.'] },
        { summary: 'State examples: 25 mph design; no automatic 20.', content: ['New Jersey designs residential streets for 25 mph.', { cite: 13 }, ' In Oregon a school zone does not by itself carry a 20 mph limit.', { cite: 14 }] },
        { summary: '20 mph on neighborhood streets.', content: ['20 mph neighborhood zones.', { cite: 7 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched for school streets.' }] },
        { summary: 'City example: 30 km/h (19 mph).', content: ['City example, Rotterdam: the School Street is an access street with a 30 km/h (19 mph) limit.', { cite: 5 }] },
      ],
    },
  ]
</script>

A Local street beside a school that closes to almost all cars for short periods while children arrive and leave. The rest of the day it is an ordinary Local street.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case. Undeveloped and Rural are unlikely pairings, where schools are typically set back with dedicated drop-off lots rather than fronting a closable street.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
20 mph outside the closure, as on any Local street. During the closure, the few vehicles let in go at walking speed.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ label: 'During active hours:', tiers: ['pedestrian', 'bicycle'] }, { label: 'Off-hours:', tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
Two orders, by time of day. While children arrive and leave, the street belongs to people walking and biking, with almost no cars. The rest of the time, the usual Local order applies.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Layered guidance across sources

The Commonway System column comes first: it is the answer. The other columns show the sources behind it, with state and city examples labeled as such.

<GuidanceTable rows={guidanceRows} caption="School Street design guidance by source, from the Commonway System answer through federal and state rules, NACTO, a city program, and Dutch practice" />

## Design notes

### Which streets suit it

A School Street works best on a quiet street with no through job, where a short closure sends little traffic elsewhere. A bus route or a main fire route needs another design. A street closed all day outside a school is a [Modal Filter](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> or a [Plaza](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" />, not this pattern.

### Almost no cars

"Closed" means almost no cars, not none. Four groups may drive in during the closure, at walking speed, let through by someone at the barrier:

- emergency vehicles
- residents
- disabled people
- school transport on a list the school keeps

Parents, staff and deliveries wait, or come outside those times. A person at the barrier matters: at one school in Bradford, England, staff stopped tending the entrance after confrontations with drivers.<Citation index={8} />

### The other hours

A closure covers an hour or two of the day. The street still needs sidewalks, safe crossings and slowing features for the rest of it. Those rules are on [Default](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" />.

### Permission to close

The right to close a street varies by state. California law allows closures, limited to chosen hours, only on a street that crosses or divides school grounds.<Citation index={1} /> Other states' laws were not checked for this page.

### What the evidence shows

- **Traffic at the gate: strong.** At two Bradford schools, traffic on the closed section fell 60 to 90%. At a third it fell about 95% at first, but only 23 to 73% the next year.<Citation index={8} />
- **Walking and biking: mixed.** A national study using data from 498 schools in England and Scotland found 5.9% more children traveling actively and 5.3% fewer coming only by car. The biggest change was families who still drove, then parked and walked the last stretch.<Citation index={9} /> The Bradford study, with seven schools, found the opposite: compared with schools without closures, children became less likely to walk or bike.<Citation index={8} />
- **Air: small and local.** In London, nitrogen dioxide at drop-off was up to an estimated 23% lower, but about 2% lower over the day. At some sites no benefit could be seen. The pandemic and the weather made it hard to measure.<Citation index={10} />
- **Traffic on nearby streets: little evidence.** At two Birmingham schools, a charity that promotes walking and biking counted less traffic overall, nearby streets included.<Citation index={11} /> The national study didn't measure it.<Citation index={9} />
- **Who gets one:** London had added 420 by April 2022, but schools in car-dominated areas with poor air were less likely to have one.<Citation index={12} />
- **Crashes:** no crash study was found.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, closure hours and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (what this street is the rest of the day)
- [Festival Street](/patterns/local-streets/festival-street/) <IdPill id="LOC-FES-08" /> (closes for events)
- [Living Street / Woonerf](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> (slow and shared all day)
- [Modal Filter / Point Closure](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> (a closure that is always there)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [California Vehicle Code, Section 21102.](https://california.public.law/codes/ca_veh_code_section_21102) Read on a third-party copy of the state code.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, "Temporary Street Closures," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/interim-design-strategies/temporary-street-closures/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [New York City DOT, "Open Streets" (city program).](https://www.nyc.gov/html/dot/html/pedestrians/openstreets.shtml)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City of Amsterdam, traffic decision for a School Street on Gibraltarstraat, *Gemeenteblad* 2025, no. 108948 (in Dutch).](https://zoek.officielebekendmakingen.nl/gmb-2025-108948.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [City of Rotterdam, traffic decision for a School Street on Hollandsestraat, *Gemeenteblad* 2026, no. 349179 (in Dutch).](https://zoek.officielebekendmakingen.nl/gmb-2026-349179.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.63, "ROAD CLOSED Sign," and Section 9B.02, "EXCEPT BICYCLES Regulatory Plaque."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [NACTO, "Design Speed," *Urban Street Design Guide*.](https://nacto.org/publication/urban-street-design-guide/design-controls/design-speed/)
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [Dowling et al., on School Streets in Bradford, England, *BMC Public Health* 25:2207 (2025).](https://discovery.ucl.ac.uk/10208769/1/Christie_s12889-025-23236-8.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [University of Cambridge, MRC Epidemiology Unit, *Do schemes to restrict cars outside schools work and why?*, summary leaflet, pages 2 to 10.](https://studies.mrc-epid.cam.ac.uk/files/cross/cambridge-school-street-schemes-report-publication-online.pdf) The full paper was not read.
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Gellatly, R. and Marner, B., *London School Streets Air Quality Monitoring Study* (March 2021), executive summary.](https://www.london.gov.uk/sites/default/files/school_streets_monitoring_study_march21.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="evidence" /> [Sustrans, *School Streets and Traffic Displacement: Technical Report* (July 2022), executive summary.](https://www.sustrans.org.uk/media/10843/school-streets-and-traffic-displacement-technical-report.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [Thomas, Furlong and Aldred, on the spread of London's School Streets, *Transportation Research Part D* 110 (2022).](https://pmc.ncbi.nlm.nih.gov/articles/PMC9373876)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [New Jersey, *Residential Site Improvement Standards*, N.J.A.C. 5:21 (September 2023 text), Table 4.3, Illustration 2 and Sections 5:21-4.5(g) and 4.20.](https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [Oregon DOT, *A Guide to School Area Safety* (January 2017), page 7.](https://www.oregon.gov/odot/Engineering/Docs_TrafficEng/Guide_to_School_Area_Safety.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [NACTO, *Streets for Pandemic Response and Recovery* (June 25, 2020), pages 42 to 43, from the State of Vermont's copy.](https://outside.vermont.gov/agency/ACCD/ACCD_Web_Docs/CD/CPR/Better-Places/TOOLKIT%20LINKS/CPR-BP-StreetsForRecovery_NACTO.pdf)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, "School Streets" (city program).](https://www.seattle.gov/transportation/projects-and-programs/safety-first/safe-routes-to-school/school-streets)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [Seattle Department of Transportation, *Streets Illustrated*, "Neighborhood Yield" street type (city guide).](https://streetsillustrated.seattle.gov/street-type-standards/neighborhood-yield/)
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [Gemeente Utrecht, *Handboek Openbare Ruimte* (2023 file), PDF page 123, residential street with parking on one side (in Dutch).](https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf)
