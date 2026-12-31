---
title: "Dendritic / Hierarchical"
description: "A street layout shaped like a tree: small local streets, many of them dead ends, feed bigger collector streets, which feed a few large arterials."
patternId: NET-DEN-02
status: situational
date: 2026-08-31
image: /patterns/net-den-02-dendritic-hierachical.png
llms: "A street layout shaped like a tree: small local streets, many of them dead ends, feed bigger collector streets, which feed a few large arterials. Acceptable only with a walking and biking link about every 330 ft where streets don't connect. The streets are quiet, and the crash record is mixed."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/net-den-02'
</script>

A street layout shaped like a tree: small local streets, many of them dead ends, feed bigger collector streets, which feed a few large arterials.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="network" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A tree layout keeps through traffic off home streets, so those streets are quiet. The cost is distance. With few connections, a short trip as the crow flies can be a long one by street, and every car ends up on the same few arterials.<Citation index={1} /><Citation index={2} />

The layout is acceptable only where walking and biking links join the dead ends, so the long way around applies to cars alone.

## Key considerations

### Links for walking and biking

There must be a link about every 330 ft where streets don't connect. The figure is Portland, Oregon's, and [Grid](/patterns/network/grid/) <IdPill id="NET-GRD-01" /> has the full spacing rule. Clackamas County, Oregon, uses the same 330 ft. It asks for an 8 ft hard surface on 15 ft of public land, as straight as practicable, easy to see from nearby buildings and lit, with removable posts where needed to keep cars out.<Citation index={3} />

[Cul-de-sac](/patterns/local-streets/cul-de-sac/) <IdPill id="LOC-CDS-03" /> covers how long a dead end may be, how many homes it serves and how the end works.

### Sparse for cars, dense for bikes

Houten, a Dutch town of about 47,000, shows a tree layout can work well for people biking. Drivers going from one neighborhood to another must use the ring road. Bikes go straight across on about 80 mi (130 km) of bike paths. Of trips within town, 34% are by bike, 14% on foot and 46% by car.<Citation index={4} /> Houten was planned this way and has two train stations, so the layout alone doesn't explain those numbers.

### What the evidence shows

Home streets are quieter. The crash record is mixed:

- **For:** a review reports three studies where layouts of loops and dead ends had fewer crashes in all than grids.<Citation index={5} />
- **Against:** in Calgary, crashes involving people walking were more severe on loops and dead ends than on the grid.<Citation index={6} />
- **Where the risk goes:** in San Antonio, each added mile of arterial went with about 10% more crashes among older drivers and 28% more among older people walking.<Citation index={7} /> A tree layout leans on its arterials.

### How the layout changed over time

One history of American street layouts describes four steps, each with more dead ends and fewer ways through:<Citation index={1} />

1. Fragmented Parallel (about 1950)
2. Warped Parallel (about 1960)
3. Loops and Lollipops (about 1970)
4. Lollipops on a Stick (about 1980)

These are stages of one pattern, not four patterns.

## Related patterns

<div class="cw-links">

- [Grid](/patterns/network/grid/) <IdPill id="NET-GRD-01" /> (the opposite layout, and the spacing rule; its superblock section keeps through cars out another way)
- [Cul-de-sac](/patterns/local-streets/cul-de-sac/) <IdPill id="LOC-CDS-03" /> (the dead end itself)
- [Modal Filter](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> (closing a street to cars but not to people walking and biking)
- [Default Arterial](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (where the traffic ends up)

</div>

## Getting there: Retrofit path options

[Barrier-crossing / network reconnection retrofit](/retrofits/network/barrier-crossing-network-reconnection-retrofit/) <IdPill id="RFT-NET-03" /> adds walking and biking links between dead ends.

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Southworth, Michael, and Eran Ben-Joseph, *Streets and the Shaping of Towns and Cities*, revised edition (Island Press, 2003), Chapter 5, pp. 105-107.](https://openlibrary.org/isbn/9781559639163) The book was not reread for this page.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Marshall, Stephen, *Streets and Patterns* (Spon Press, 2005), Chapter 4, pp. 83-96.](https://www.routledge.com/Streets-and-Patterns/Marshall/p/book/9780415317504) The book was not reread for this page.
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Clackamas County, Oregon, *Zoning and Development Ordinance*, Section 1007, accessway standards.](https://www.clackamas.us/planning/zdo1007)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Hickman et al., "The discourse of cycling in Houten," *Journal of Urban Design* (2025), PDF pp. 8-10 and 12.](https://discovery.ucl.ac.uk/id/eprint/10203045/1/Hickman%20et%20al.%202025.%20The%20discourse%20of%20cycling%20in%20Houten.JUD.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [An, Xie and Liu, "No street is an island: Street network morphologies and traffic safety," *Transport Policy* 141 (2023), accepted version, Section 2.1.](https://eprints.whiterose.ac.uk/id/eprint/202160/3/No%20Street%20is%20an%20Island%2C%20Street%20Network%20Morphologies%20and%20Traffic%20Safety.pdf) A review of earlier studies, which were not read.
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Rifaat, Tay and de Barros, "Urban Street Pattern and Pedestrian Traffic Safety," *Journal of Urban Design* 17(3) (2012).](https://ideas.repec.org/a/taf/cjudxx/v17y2012i3p337-352.html) Only the abstract was read.
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Dumbaugh et al., report on community design and the safety of older road users, Texas Transportation Institute, project 11-03-67, PDF pp. 29-30.](https://utcm.tti.tamu.edu/publications/final_reports/Dumbaugh_11-03-67.pdf)
