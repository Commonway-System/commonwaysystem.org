# FRE-EXP-02 Expressway

Research notes, 2026-12-29. Depth: Medium. Model: Sonnet 5.6. Shared freeway evidence is in `FRE-DEF-01.md`.

## Summary

1. **The weak point is the at-grade intersection.** Two-way stop control on rural expressways gets sharply worse as side road volume rises [S1].
2. **With very few access points they can crash about like freeways** (under 5 access points a mile, moderate volumes) [S1].
3. **Right-angle crashes are the problem.** Restricted crossing U-turns (J-turns) cut crashes 44% at unsignalized sites in Maryland [S2]; signalized ones show no statistically firm result [S3].
4. **Expressway injuries are only slightly worse and fatality rates about the same** as at other rural stop-controlled intersections in Iowa, contrary to the authors' expectation [S1].

## Does the page hold up?

- **Definition:** correct. MUTCD: a divided highway with partial control of access [S4].
- **Related patterns, Signal:** misleading. Most rural expressway intersections are two-way stop-controlled; only some are signalized [S1]. A signal is the locked last resort, and J-turns, offset lanes, roundabouts or interchanges come first.
- **Status (recommended):** weak for new high-speed expressways with full crossroad intersections. See Decision 1.
- **Density tiers:** Compact as typical is doubtful: homes and businesses bring side road volume, walkers and access points, the conditions that fail here. No urban expressway study read: GAP.
- **Neighbors:** ART-DEF-01, FRE-DEF-01, the U-turn intersection patterns, INT-TRB-02, INT-GSI-10.

## Findings

### When it works

- Cheaper than a freeway: grade separation and full access control can double construction cost or more; at low access density and moderate volume, safety and travel time can match a freeway [S1] (2004 synthesis, Iowa).

### Intersections

- Iowa analysis: 644 two-way stop-controlled expressway intersections, 5 years. Crash rate and severity track minor road volume most closely [S1].
- Severity: injuries marginally worse than at all rural stop-controlled intersections, fatality rates about the same [S1].
- Four-lane divided highways had markedly fewer head-on, rear-end and sideswipe crashes than two-lane roads in Nebraska, but **71% more right-angle crashes at intersections** [S2, p. 1, citing a Nebraska study]. Before condition: two-lane undivided highway.
- **Unsignalized J-turn, two Maryland corridors, before condition two-way stop:** 30% fewer crashes (simple), 28% (rate adjusted), 44% (empirical Bayes) [S2]. Counts at the study sites show fatal crashes 10 before and 3 after in equal periods (DERIVED from the table totals; small numbers) [S2].
- **Signalized J-turn, before condition conventional signal:** CMF 0.85 all crashes, 0.78 injury, not significant at 90 or 95% [S3]. Do not mix with the unsignalized figures.
- Walking and biking at J-turns: crossing is indirect and in stages; see the U-turn intersection pattern's family. Not researched here.

### Access, speed, cross section

- Alabama's practice: 55 mph or below urban, 65 rural; prefers T intersections [S1] (one state, 2004).
- Cross section: not researched; AASHTO paywalled.

### Crossings, noise, air, transit, induced travel

- Crossing a high-speed multilane expressway on foot at a stop-controlled side road: no safe treatment evidence read, GAP. PROPOSED: where people need to cross, use a signalized or hybrid beacon stage crossing, or grade separation under the locked rule.
- Induced travel: locked wording; a widening or two-to-four-lane upgrade is added capacity.
- Noise and air: as FRE-DEF-01.

## Drawing inputs

- Four lanes, divided, median: SOURCED as typical US form [S1].
- One stop-controlled side road; J-turn variant with median U-turn downstream: SOURCED form [S2]; distances TYPICAL.

## Evidence

- Safety above; conversion to interchange is staged as volume grows, and only Illinois of the surveyed states had written triggers [S1] (2004).
- Cost: interchange conversion is the costly end [S1]; J-turn unit costs not read: GAP.

## Built examples

1. US 15 and US 301 J-turns, Maryland [S2].
2. Iowa's expressway system, about 350 miles at the time of the survey [S1].

## Corrections to the current page

- The FHWA classification citation supports limited access with very few at-grade intersections [S5]. It does not say the pattern is out of CS scope or mention "partial access control" in those words; cite MUTCD 1C.02 for that [S4].
- The Signal link's description "governing the at-grade intersections" is wrong as a general statement [S1].
- "Between this and the Arterial" link text is fine.

## Sources

- [S1] PRIMARY, E. Maze, Hawkins and Burchett, Rural Expressway Intersection Synthesis of Practice and Crash Analysis, CTRE 03-157, October 2004, chapters 1, 3, 4 and 5. https://ctre.iastate.edu/wp-content/uploads/2018/03/expressway.pdf
- [S2] PRIMARY, E. FHWA-HRT-11-067, Field Evaluation of a Restricted Crossing U-Turn Intersection, June 2012. https://www.fhwa.dot.gov/publications/research/safety/hsis/11067/11067.pdf
- [S3] PRIMARY, E. FHWA-HRT-17-082, Safety Evaluation of Signalized RCUT Intersections, December 2017. https://www.fhwa.dot.gov/publications/research/safety/17082/17082.pdf
- [S4] PRIMARY, L. MUTCD 11th Edition, Rev. 1, Section 1C.02. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf
- [S5] PRIMARY, L. FHWA, Highway Functional Classification (2023), section 3.1.2. https://www.fhwa.dot.gov/planning/processes/statewide/related/hwy-functional-classification-2023.pdf

## Gaps

- NCHRP Report 650 (median intersections) not opened; fatal-rate comparison with freeways; urban and suburban expressways; Dutch autoweg design; walking crash record; cost; snow.

## Decisions for Kevin

1. **Status badge.** (a) Keep Recommended. (b) Situational, with access points kept very few and J-turns or interchanges at side roads. (c) Discouraged in Compact and denser places. **Recommend (b) and (c) together.**
2. **Roundabout default on high-speed expressways.** The locked rule makes roundabouts the default. No evidence for roundabouts on 55 to 65 mph divided highways was read here. Keep the default and check it with the intersection family (**recommended**), or name an exception now.
