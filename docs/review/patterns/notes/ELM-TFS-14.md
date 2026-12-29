# ELM-TFS-14 Traffic Signal (research notes)

Date: 2026-12-29. Depth: Medium (element). Model: Claude Sonnet 5.6. Family I2.

Whether to signalize, warrants, timing, phasing, turns and removal are in `INT-SIG-03.md`. This file is the hardware: heads, supports, placement, visibility, power, controller, cost and life.

## 1. Summary

1. Rule: two primary faces for the through movement on each approach; far-side overhead placement is associated with fewer late entries and red-light running [S1, 4D.05].
2. 12-inch lenses are required for new circular faces, with narrow exceptions (slow, close approaches, near-side) [S1, 4E.02].
3. Retroreflective backplate borders: 15 percent fewer crashes (Oregon factor) and visible when power is out [S2] [S3].
4. Signals go dark in outages; battery backup and a clear all-way-stop rule matter [S3].
5. Toronto's cost for a new signal is $180,000 to $250,000; no sound US service-life figure was found [S4].

## 2. Does the page hold up?

- **Definition:** holds. It is a device; the page mostly argues the control decision, which INT-SIG-03 owns. Point there.
- **Status "situational":** holds.
- **Missing:** heads, placement, visibility, backplates, outage, night operation, cost. The viewer image is all the page offers on the object.
- **Neighbors:** ELM-PDS-15 (walking), ELM-BCS-16 (bikes), ELM-PHB-18 (beacon that is not a signal), INT-SIG-03.

## 3. Findings

**Use.** Only where INT-SIG-03 justifies it. Also midblock signals.

**Number and placement.**
- At least two primary through faces, at least 8 ft apart sideways, one at least within a 20 degree cone from a point 10 ft behind the stop line [S1, 4D.05, 4D.07].
- Primary faces 40 to 180 ft beyond the stop line; beyond 180 ft needs a near-side face [S1, 4D.08].
- At 45 mph or more: overhead per lane guidance, all with backplates; also considered for big urban arterials [S1, 4D.05].

**Height and offset.**
- Over the road: bottom at least 15 ft; top no more than 25.6 ft [S1, 4D.09].
- Not over the road: bottom at least 8 ft above sidewalk (4.5 ft on a near-side median); side-mounted faces under 15 ft need 2 ft from the curb face [S1, 4D.09, 4D.10].
- Europe mounts smaller, lower near-side heads (especially for bikes); NACTO allows 4 or 8 in near-side bike faces as supplements only in the US [S5].

**Lens size.** 12 in for arrows and new circles; 8 in allowed within 120 ft at 30 mph or less, and a few other cases [S1, 4E.02].

**Visibility.** Visors and louvers limit other approaches seeing a face [S1, 4D.06]. Backplates: should at 45 mph or more, considered below [S1, 4D.06]. Oregon factors: retroreflective borders CMF 0.85 all crashes, urban; 12 in red lenses replacing 8 in, 42 percent fewer angle crashes; an added primary head, 28 percent fewer [S2].

**Change intervals.** Yellow always; duration by engineering practice; red clearance should follow where indicated [S1, 4F.17].

**Night and failure.**
- Flashing mode: yellow major, red side (or all red) [S1, 4G.03]. Oregon credits replacing night flash with normal operation with 48 percent fewer crashes [S2].
- Toronto: dark signal means all-way stop; reflective borders help find it [S3].

**Preemption and priority:** [S1, 4F.18 to 4F.20].

**Accessibility.** The vehicle head carries no pedestrian information. Poles and cabinets must stay out of the accessible path (PROWAG clear route; see ELM-PDS-15) [S6, R402].

**Materials, maintenance, snow.** LEDs: Oregon credits replacing incandescent bulbs with fewer rear-end crashes (17 percent) [S2]. The same entry warns that LEDs do not melt snow and can cause glare at night [S2]. Operation and maintenance are the agency's responsibility [S1, 4A.10].

**Cost and life.** Toronto: $180,000 to $250,000 per new installation (undated page; Canadian dollars inferred) [S4]. Washington notes continual maintenance and engineering and exposure to outages [S7]. Life: GAP. Oregon's table assigns 10 years for benefit-cost of backplates and LEDs, an accounting figure, not a measured life [S2].

## 4. Drawing inputs

| Item | Value | Basis |
|---|---|---|
| Lens | 12 in | SOURCED [S1] |
| Overhead clearance | 15 ft min; 17 to 18 ft drawn | SOURCED min; drawn TYPICAL |
| Pole face | 2 ft from curb face | SOURCED [S1] |
| Distance to head | 40 to 180 ft | SOURCED [S1] |
| Housing height, 3 lenses | about 3.5 ft | TYPICAL |
| Backplate border | yellow reflective, about 3 in | SOURCED width [S2] |
| Mast arm and pole form | city street mast arm | TYPICAL |

## 5. Evidence

Safety: backplate, lens size, extra head and night-flash factors [S2]; all are agency factors, studies not read. Cost and maintenance above.

## 6. Built examples

Toronto uses reflective backplate borders (city page) [S3]. No other search run.

## 7. Corrections to the current page

1. **Ref 1 (MUTCD 4C):** it is attached to "documented burden-of-proof justification". 4C requires an engineering study and says a warrant does not require a signal; it does not say "burden of proof" or "last resort" [S1, 4C.01]. Keep the reference, state what 4C says, and attribute the last-resort rule to Commonway.
2. "Nine signal warrants": correct [S1, 4C.01].
3. "Pedestrian and bicycle phases need adequate crossing time" and coordination sentence: true but unsourced; cite [S1, 4I.06 and 4D.03] and [S1, 4B.02].
4. "Uncontrolled or sign-controlled intersection can no longer safely ... sort": unsourced; MUTCD lists advantages only when properly justified [S1, 4B.02].

## 8. Sources

- [S1] L. PRIMARY. MUTCD 11th Ed. Rev. 1, December 2025. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf
- [S2] L. PRIMARY for factors. Oregon DOT Crash Reduction Factor Manual, PDF pp. 31, 168 to 175. https://www.oregon.gov/odot/Engineering/ARTS/CRF-Manual.pdf
- [S3] P. PRIMARY. City of Toronto, Signal Power Outages. https://www.toronto.ca/services-payments/streets-parking-transportation/traffic-management/traffic-signals-street-signs/traffic-signals-in-toronto/signal-power-outages
- [S4] P. PRIMARY. City of Toronto, Traffic Lights. https://www.toronto.ca/services-payments/streets-parking-transportation/traffic-management/traffic-signals-street-signs/types-of-traffic-signals/traffic-lights/
- [S5] P. PRIMARY via digest. NACTO, Bike Signal Design (address from digest). https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/signal-phasing-and-timing-strategies/bike-signal-design/
- [S6] L. PRIMARY. PROWAG R402 (protruding objects and clearance). https://www.access-board.gov/prowag/complete.html
- [S7] L. PRIMARY. WSDOT Design Manual 1300.03(6). https://wsdot.wa.gov/publications/manuals/fulltext/m22-01/1300.pdf

## 9. Gaps

Service life of poles, heads and controllers (Florida table blocked); annual power and maintenance cost; remedies for snow on LED heads; studies behind Oregon's factors.

## 10. Decisions for Kevin

1. **Trim this element page to hardware and point to INT-SIG-03 for the decision?** Recommend yes; today both pages argue the same thing.
2. **Backplates with reflective borders and battery backup as Commonway recommendations on every retained signal?** Evidence: [S2] [S3]; battery backup has no crash figure. Recommend yes, backup where outages are common.
