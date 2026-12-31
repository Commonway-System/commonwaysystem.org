---
title: "Grid"
description: "A street layout where streets run side by side and cross at right angles, making rectangular blocks and giving several direct ways to get anywhere."
patternId: NET-GRD-01
status: recommended
date: 2026-08-31
image: /patterns/net-grd-01-grid.png
llms: "A street layout where streets run side by side and cross at right angles, making rectangular blocks and giving several direct ways to get anywhere. Recommended as a fine grid, fully open to walking and biking, with through cars kept out of the blocks inside. Streets no more than about 530 ft apart, and a walking and biking link about every 330 ft where streets don't connect."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/net-grd-01'
</script>

A street layout where streets run side by side and cross at right angles, making rectangular blocks and giving several direct ways to get anywhere.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="network" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

On a grid, no single street has to carry every trip. People walking and biking get short, direct routes, and a blocked street has another one beside it.<Citation index={1} /><Citation index={2} />

The plain grid is the base to start from, but it isn't clearly safer. What the Commonway System recommends is a fine grid, fully open to walking and biking, with through cars kept out of the blocks inside. Every home and shop can still be reached by car.

## Key considerations

### Spacing of streets and links

- **Streets:** no more than about 530 ft apart.
- **Walking and biking links:** about every 330 ft where streets don't connect.

Both figures are Portland, Oregon's.<Citation index={3} /> Links for walking and biking matter more than extra connections for cars. A street may meet an Arterial for walking and biking only.

### Superblocks: keeping through cars out

A superblock groups several blocks. Cars going somewhere else stay on the streets around the edge. Cars can still reach every address inside, but can't cut across. People walking and biking go straight through.

- **Size:** Barcelona's Poblenou superblock is 3 blocks by 3.<Citation index={4} />
- **How:** a [Modal Filter](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> closes a street to cars at one point, or one-way streets turn drivers back out to the edge.
- **Streets inside:** slow and quiet, such as [Default Local](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> or [Living Street](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" />.
- **Fire trucks:** agree on the routes, and which filters open, with the fire department.

### What the evidence shows

**Keeping through cars out has the strongest support.** London made 113 low traffic neighborhoods between 2015 and 2024. Injuries inside fell by 35%, with no overall change on the roads around them.<Citation index={5} /> Many of those areas are not grids. A study of 72 such areas found no sign that fire crews arrived later.<Citation index={6} />

Air quality results vary. At one calmed corner in Barcelona's Sant Antoni superblock, nitrogen dioxide fell 25%. In Horta, another superblock, no clear change was found.<Citation index={4} />

**The plain grid's crash record is mixed:**

- In 24 California cities, places with more intersections in the same area had fewer crashes. Places with better connected streets, or with more lanes on the major streets, had more.<Citation index={7} />
- A review reports three studies where grids had more crashes in all than layouts of loops and dead ends.<Citation index={8} />
- In Calgary, crashes involving people walking were more severe on loops and dead ends than on the grid.<Citation index={9} />
- In San Antonio, each added intersection went with 0.4% more crashes among older drivers, and each added mile of Arterial with about 10% more.<Citation index={10} />

These studies show links, not causes.

## Related patterns

<div class="cw-links">

- [Dendritic / Hierarchical](/patterns/network/dendritic-hierarchical/) <IdPill id="NET-DEN-02" /> (the opposite layout: a few big streets, many dead ends)
- [Radial](/patterns/network/radial/) <IdPill id="NET-RAD-03" /> (spokes from a center, often laid over a grid)
- [Organic / Irregular](/patterns/network/organic-irregular/) <IdPill id="NET-ORG-04" /> (unplanned streets)
- [Modal Filter](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> (what closes a superblock street to through cars)

</div>

## Getting there: Retrofit path options

[Superblock retrofit](/retrofits/network/superblock-retrofit/) <IdPill id="RFT-NET-02" /> and [Modal filtering / Low Traffic Neighborhood retrofit](/retrofits/network/modal-filtering-low-traffic-neighborhood-retrofit/) <IdPill id="RFT-NET-01" /> keep through cars out of an existing grid. [Barrier-crossing / network reconnection retrofit](/retrofits/network/barrier-crossing-network-reconnection-retrofit/) <IdPill id="RFT-NET-03" /> adds the missing links.

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Southworth, Michael, and Eran Ben-Joseph, *Streets and the Shaping of Towns and Cities*, revised edition (Island Press, 2003), Chapter 5, pp. 105-107.](https://openlibrary.org/isbn/9781559639163) The book was not reread for this page.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Marshall, Stephen, *Streets and Patterns* (Spon Press, 2005), Chapter 4, pp. 83-96.](https://www.routledge.com/Streets-and-Patterns/Marshall/p/book/9780415317504) The book was not reread for this page.
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Portland, Oregon, TRN-1.09, *Design Standards for Public Streets*, Part III, "Connectivity."](https://www.portland.gov/policies/transportation/streets-sidewalks/trn-109-design-standards-public-streets)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Public Health Agency of Barcelona, *Superblocks* results report (2021), PDF pp. 5, 12 and 47.](https://www.aspb.cat/wp-content/uploads/2021/10/English-ASPB_salut-carrers-resultsreport-Superblocks.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Furlong et al., "Low Traffic Neighbourhoods in London reduce road traffic injuries: a controlled before-and-after analysis (2012-2024)," *Injury Prevention* (2025).](https://researchonline.lshtm.ac.uk/id/eprint/4676732) Only the abstract was read.
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Goodman et al., "The Impact of 2020 Low Traffic Neighbourhoods on Fire Service Emergency Response Times, in London, UK," *Findings* (2021).](https://researchonline.lshtm.ac.uk/id/eprint/4674971/) Only the abstract was read.
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Marshall and Garrick, "Does street network design affect traffic safety?" *Accident Analysis & Prevention* 43(3) (2011).](https://housingandcommunityregeneration.nd.edu/research/does-street-network-design-affect-traffic-safety/) Read through a University of Notre Dame summary; the original study was not read.
8. <span id="ref-8"></span><EvidenceChip tier="evidence" /> [An, Xie and Liu, "No street is an island: Street network morphologies and traffic safety," *Transport Policy* 141 (2023), accepted version, Section 2.1.](https://eprints.whiterose.ac.uk/id/eprint/202160/3/No%20Street%20is%20an%20Island%2C%20Street%20Network%20Morphologies%20and%20Traffic%20Safety.pdf) A review of earlier studies, which were not read.
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Rifaat, Tay and de Barros, "Urban Street Pattern and Pedestrian Traffic Safety," *Journal of Urban Design* 17(3) (2012).](https://ideas.repec.org/a/taf/cjudxx/v17y2012i3p337-352.html) Only the abstract was read.
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Dumbaugh et al., report on community design and the safety of older road users, Texas Transportation Institute, project 11-03-67, PDF pp. 29-30.](https://utcm.tti.tamu.edu/publications/final_reports/Dumbaugh_11-03-67.pdf)
