---
title: Freeway-to-Freeway Interchange
description: "A place where two freeways meet and ramps carry drivers from one to the other without stopping."
patternId: INT-FFI-18
ratings:
  - status: recommended
    where: between cities
  - status: situational
    where: in cities and built-up areas
date: 2027-01-01
image: /patterns/int-ffi-18-freeway-to-freeway-interchange.png
llms: "A place where two freeways meet and ramps carry drivers from one to the other without stopping. It belongs between cities. Shapes with no weaving and no loops (turbine, stack, directional T) come first, a cloverleaf only with collector roads and light turning traffic. In a city, ask first whether it can be removed or shrunk. Every street, path and stream it crosses is carried straight through."
---

<script>
  import viewerData from '$lib/data/street-configs/int-ffi-18'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'Where it belongs',
      cells: [
        { summary: 'Between cities. No new ones in a city.', content: ['Freeways are encouraged between cities and discouraged inside them, and so is the place where two of them meet. See ', { href: '/patterns/freeways/default/', label: 'Default (Freeway)' }, '.'] },
        { summary: 'Fully direct ones are mostly urban.', content: ['South Carolina: interchanges with a direct ramp for every turn are most often built in urban or suburban areas. Rural traffic is generally too light to justify them.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['The pages read are about city streets and don\'t cover interchanges.', { cite: 2 }] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide doesn\'t cover interchanges.', { cite: 3 }] },
        { summary: 'A warning about growing cities.', content: ['A 2002 working group with Rijkswaterstaat and several cities warned that many interchanges at the edge of town would be inside the built-up area in 10 to 30 years.', { cite: 4 }] },
      ],
    },
    {
      label: 'Shape, four directions',
      cells: [
        { summary: 'Turbine, stack, then mixed. Cloverleaf last.', content: ['A turbine where land is open, a stack where it is not, then two loops with two flyovers. A cloverleaf only with collector roads and light turning traffic.'] },
        { summary: 'States disagree on the cloverleaf.', content: ['Texas: usually no longer preferred between freeways.', { cite: 5 }, ' South Carolina: the least that will do, and only with collector roads.', { cite: 1 }, ' California: usually the cheapest, with collector roads, where turning traffic is light.', { cite: 6 }] },
        { summary: 'Not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'City guide, Detroit: not specified.', content: ['Not covered.', { cite: 3 }] },
        { summary: 'Cloverleaf, turbine, star and mixes.', content: ['A Delft University course names the cloverleaf, turbine and star (a stack), and mixes of them such as Oudenrijn near Utrecht.', { cite: 7 }] },
      ],
    },
    {
      label: 'Weaving',
      cells: [
        { summary: 'None on the freeway itself.', content: ['Cars joining and cars leaving never trade places in the freeway\'s own lanes. Where a cloverleaf stays, they do it on a separate collector road.'] },
        { summary: 'Collector roads at a cloverleaf.', content: ['Texas and California call for them.', { cite: 5 }, { cite: 6 }, ' South Carolina says to consider them where the two ramps together carry about 1,000 vehicles an hour. Without them, loops are at least 1,000 ft apart on new ones.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'City guide, Detroit: not specified.', content: ['Not covered.', { cite: 3 }] },
        { summary: 'Short weaving needs a separate road.', content: ['The 2007 national guideline says short weaving stretches, or ones that lead into a loop, strongly disturb through traffic. A short one needs a parallel road.', { cite: 8 }] },
      ],
    },
    {
      label: 'Land',
      cells: [
        { summary: 'As little as does the job. No dead ground in cities.', content: ['Between cities, land inside the ramps goes to water, woods or meadow. In a city, it goes back to streets, homes and parks.'] },
        { summary: 'Cloverleaf: about 80 acres.', content: ['South Carolina: about 20 acres for each of the four corners, with collector roads.', { cite: 1 }] },
        { summary: 'Not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'City example, Washington, DC: 11 acres cut off.', content: ['A small cloverleaf between two city roads, North Capitol and Irving Streets, closes off nearly 11 acres inside its ramps.', { cite: 9 }] },
        { summary: 'Lost islands.', content: ['The 2002 group called interchanges places that take a lot of space, often lost islands in or near the city.', { cite: 4 }] },
      ],
    },
    {
      label: 'Walking and biking across',
      cells: [
        { summary: 'Straight through, over or under every ramp.', content: ['No street-level crossing of a ramp that never stops. See ', { href: '/patterns/intersections/grade-separated-walk-bike-crossing/', label: 'Grade-Separated Walk and Bike Crossing' }, '.'] },
        { summary: 'Free-flowing ramps are the main barrier.', content: ['California: fast ramps that never stop are the main barrier to walking and biking through an interchange.', { cite: 10 }, ' South Carolina: walking is hard to fit into a full cloverleaf.', { cite: 1 }] },
        { summary: 'Not specified for freeways.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'City study, Washington, DC: signals, not ramps.', content: ['The study for North Capitol Street swaps the ramps for streets with four signals, sidewalks and shared paths.', { cite: 9 }] },
        { summary: 'Example, Hoevelaken: tunnels and a green bridge.', content: ['The plan to rebuild this cloverleaf includes new walking and biking underpasses, and a bridge shared by people and animals. The project is paused.', { cite: 11 }, { cite: 12 }] },
      ],
    },
    {
      label: 'One that is already in a city',
      cells: [
        { summary: 'Remove it, shrink it, or open it up, in that order.', content: ['No added lanes or ramps. See ', { href: '/retrofits/network/freeway-removal/', label: 'Freeway removal' }, '.'] },
        { summary: 'Example, Dallas: turned into a diamond.', content: ['Texas is replacing the freeway-to-freeway ramps between I-45 and State Highway 310 with an ordinary diamond that serves two cross streets. The freeway on one side becomes a six-lane street with signals. It was due to finish in spring 2025; no confirmation was found.', { cite: 13 }] },
        { summary: 'Not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'City example, Toronto: taken out.', content: ['Six Points was a tangle of ramps and 1961 bridges where three main streets met, not two freeways. It is now ordinary intersections, with bike lanes or paths on all the main streets. That freed 15.5 acres for building and 1.75 for parks.', { cite: 14 }, { cite: 15 }] },
        { summary: 'Example, Hoevelaken: one loop left.', content: ['The paused plan keeps one of the four loops and swaps the rest for longer curves and flyovers. It also adds lanes.', { cite: 11 }] },
      ],
    },
  ]
</script>

A place where two freeways meet and ramps carry drivers from one to the other without stopping. Nobody walks or bikes on it, but everyone nearby has to get across it, live beside it or go around it.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" />

Suburban is an edge case. Compact, Urban and Core are unlikely pairings: one that is already there is something to retrofit.

</div>

## Layered guidance across sources

The Commonway System column is the answer; the other four show the sources behind it. City street guides don't cover freeways meeting, so city examples fill in where there are any.

<GuidanceTable rows={guidanceRows} caption="Freeway-to-Freeway Interchange guidance by source, from the Commonway System answer through state design manuals, NACTO, city guides and examples, and Dutch practice" />

## Design notes

### The shapes

Right turns just cut the corner. The shapes differ in how they handle left turns.

- **Cloverleaf.** Drivers turning left pass the other freeway, then circle right through a loop, one in each corner. Cars leaving one loop and cars heading for the next must trade places in a short stretch. That is called weaving.
- **Cloverleaf with collector roads.** The same, with a separate road beside each freeway where the weaving happens.
- **Stack.** Each left turn gets its own long bridge curving through the middle.
- **Turbine.** Left turns leave on the right and sweep around the middle in a wide curve, crossing each freeway on the way. It stays low but needs many small bridges.
- **Trumpet.** For a freeway that ends at another. One left turn uses a loop, and the other curves around the outside of it.
- **Directional T.** Also for a freeway that ends. Both left turns get bridges, with no loop.

| Shape | Levels | Bridges | Land | Weaving |
| --- | --- | --- | --- | --- |
| Cloverleaf | 2 | 1 | about 75 acres | On the freeway |
| Cloverleaf with collector roads | 2 | 1, wider | 80<Citation index={1} /> to 90 acres | On collector roads |
| Stack | 4 | Several, piled up at the middle | about 85 acres | None |
| Turbine | 2 or 3<Citation index={5} /> | Many small ones; 19 near Charlotte<Citation index={17} /> | about 165 acres | None |
| Trumpet | 2 | 1 wide or 2 | about 45 acres | None |
| Directional T | 2 or 3 | 3, or 1 with three levels | about 50 acres | None |

Apart from South Carolina's 80 acres and Charlotte's 19 bridges, the land and bridge figures are this publication's own, worked out from drawings with typical curves. Real ones vary, and sources disagree: Virginia says direct ramps take the most land,<Citation index={16} /> and Texas says slightly less than a cloverleaf.<Citation index={5} />

### Which to choose

This order is the Commonway System's own. Shapes with no weaving and no tight loops come first. For four directions:

1. **Turbine**, where land is open. It is low, so it is easier to build and to screen.
2. **Stack**, where the extra land would be homes, habitat or a stream.
3. **Two loops in opposite corners and two flyovers.** With the loops apart, there is no weaving, at a moderate cost.<Citation index={6} /> It can also fix an old cloverleaf.
4. **Cloverleaf with collector roads**, only where turning traffic is light and expected to stay so. None is built new without them.

For three directions, a **directional T** comes first. A **trumpet** costs less and is fine where one left turn is light enough for the loop, which carries about 800 to 1,200 vehicles an hour.<Citation index={1} /> Neither is easy to extend if the ending freeway may one day continue.<Citation index={5} />

Ramps leave and join on the right, never the left.<Citation index={1} />

The turbine's case rests partly on one project: where I-85 and I-485 meet near Charlotte, North Carolina built a two-level turbine with 19 bridges in place of a planned four-level stack.<Citation index={17} /> It was priced at $92.2 million, $30 million less than the stack, and took more land.<Citation index={18} />

### What the crash record shows

The evidence is old and mixed.

- **Loops and left-side ramps.** A 1960s California count gives crashes per million vehicles on ramps: 0.67 on direct ramps, 0.69 on loops with collector roads (crashes on those roads included), 0.83 on loops without, 0.85 on trumpets and 1.91 on left-side ramps.<Citation index={19} />
- **Weaving.** At cloverleafs in a small Virginia study, 39% of crashes were in the weaving stretch, the most common place. Crashes were about as severe as at other shapes.<Citation index={16} /> In Louisiana, most crashes at two cloverleafs without collector roads were there too. At two with them, most were near frontage roads.<Citation index={20} />
- **Against the usual advice.** Where freeways meet big streets, one before-and-after study found crash rates 56% higher at full cloverleafs after ramp changes and collector roads. That could be chance.<Citation index={19} /> In Washington State, loops in urban cloverleafs had lower crash rates than diamond ramps.<Citation index={21} />

No study was found that compares a turbine with a stack, or measures crashes before and after a cloverleaf became either one.

### Carrying streets, paths and water through

- **Every street and path keeps its line**, straight under or over the whole interchange. In built-up places the goal is a walking and biking link about every 330 ft.
- **No crossing at a free-flowing ramp**, painted or with a beacon. This is the Commonway System's own rule.
- **Underpasses are short, wide and bright**, at least 14 ft wide with 10 ft of headroom. Under several ramps in a row, leave open sky between the bridges.
- **New paths cross beside the interchange where they can**, with one road to get past instead of several (the Commonway System's own advice).
- **Streams and animals get through too**, on a bridge or in a wide opening rather than a long pipe. Fences don't trap animals inside the loops.

### Noise

A noise wall works only when it blocks the view of the traffic.<Citation index={22} /> High ramps are harder to hide, one more reason to put a turbine before a stack. Keep homes and schools back where possible, and use quieter pavement as well as walls, as planned at Hoevelaken.<Citation index={11} />

### In a city

1. **Remove it.** When one of the freeways goes, the interchange can go too. Toronto took one out, though it joined main streets and not freeways.<Citation index={14} />
2. **Shrink it.** If one freeway becomes a street, as in Dallas,<Citation index={13} /> an ordinary interchange is enough. The Commonway System would use a narrower street than Dallas's six lanes, and [teardrop roundabouts](/patterns/intersections/grade-separated-interchange/) at the ramp ends.
3. **Open it up.** If it all stays, add no lanes, replace loops first, join up the streets and paths it cut, and put leftover land to use.

### What this page leaves out

Lane widths, curves and slopes are left to state highway manuals. The drawing shows typical shapes, not a design to build from.

## Related patterns

<div class="cw-links">

- [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> (where a freeway meets a street, with ramps that end at intersections)
- [Default (Freeway)](/patterns/freeways/default/) <IdPill id="FRE-DEF-01" /> (where freeways belong, and where they don't)
- [Beltway / Ring Road](/patterns/freeways/beltway-ring-road/) <IdPill id="FRE-BLT-03" /> (a common reason two freeways meet)
- [Wildlife Crossing](/patterns/intersections/wildlife-crossing/) <IdPill id="INT-WLX-19" /> (how animals get across)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (how people get across)

</div>

## Retrofitting one inside a city

<div class="cw-links">

- [Freeway removal](/retrofits/network/freeway-removal/) <IdPill id="RFT-NET-05" /> (takes the freeway out and puts back streets)
- [Freeway cap](/retrofits/network/freeway-cap/) <IdPill id="RFT-NET-04" /> (builds over a sunken freeway that stays)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [South Carolina Department of Transportation, *Roadway Design Manual*, Chapter 10 (February 2021), Sections 10.2.9 to 10.2.13, pages 10.2-9 to 10.2-20.](https://scdot.org/business/pdf/roadway/revisedChapters/Chapter%2010%20-%20Interchanges.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Intersection Design Principles."](https://nacto.org/publication/urban-street-design-guide/intersections/intersection-design-principles/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Detroit, *Detroit Street Design Guide* (October 2021).](https://detroitmi.gov/sites/detroitmi.localhost/files/2021-12/SFP_DesignGuide_20210930%20(3).pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [DHV Management Consultants, with Rijkswaterstaat and others, *Snelwegknooppunten: bevindingen van het Praktijknetwerk* (June 2002), PDF page 4 (in Dutch).](https://open.rijkswaterstaat.nl/@270301/snelwegknooppunten-bevindingen/)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Texas Department of Transportation, *Roadway Design Manual*, Sections 14.14 and 15.3, pages 14-84 and 15-5 to 15-15.](https://www.txdot.gov/content/dam/txdotoms/des/rdw/rdw.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [California Department of Transportation, *Highway Design Manual*, Chapter 500 (July 2020), Index 502.3 and Figure 502.3, pages 500-8 to 500-10.](https://dot.ca.gov/-/media/dot-media/programs/design/documents/chp0500-a11y.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [Delft University of Technology, course CTB1420, *Geometrisch ontwerp* lecture slides (2017), slides 38 to 44 (in Dutch).](https://ocw.tudelft.nl/wp-content/uploads/3.1-Geometrisch-ontwerp-duurzaam-veilig-2017.pdf) Course slides, not a national standard.
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Rijkswaterstaat, *Nieuwe Ontwerprichtlijn Autosnelwegen* (January 2007, in Dutch), Chapter 3, PDF page 58.](https://open.rijkswaterstaat.nl/publish/pages/127502/noa2007.pdf) A 2019 guideline replaces it and could not be read.
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [District of Columbia Office of Planning, *North Capitol Cloverleaf Urbanization Study* (August 2021), PDF page 5.](https://planning.dc.gov/sites/default/files/dc/sites/op/publication/attachments/North%20Capitol%20Cloverleaf%20Urbanization%20Study_web.pdf) A study, not a built project.
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [California Department of Transportation, *Complete Intersections: A Guide to Reconstructing Intersections and Interchanges for Bicyclists and Pedestrians* (2010), PDF pages 88 and 89.](https://dot.ca.gov/-/media/dot-media/programs/safety-programs/documents/ped-bike/f0018151-intersection-guide-bicycles-pedestrians-a11y.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [Rijkswaterstaat, *A28/A1 Knooppunt Hoevelaken*, summary of the draft route decision (September 2018), PDF pages 9 to 11 and 20 (in Dutch).](https://open.rws.nl/publish/pages/114991/samenvatting_otb_a28-a1_knooppunt_hoevelaken_september_2018.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [Rijkswaterstaat, project page for the Hoevelaken interchange, marked as paused indefinitely (in Dutch).](https://www.rijkswaterstaat.nl/wegen/projectenoverzicht/planuitwerking-knooppunt-hoevelaken)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [Texas Department of Transportation, "S.M. Wright Phase II: Project Overview."](https://www.txdot.gov/smwright/project-overview.html)
14. <span id="ref-14"></span><EvidenceChip tier="precedent" /> [City of Toronto, "Completion of the Six Points Interchange Reconfiguration: Traffic Regulation Amendments," staff report (December 18, 2020), PDF page 1.](https://www.toronto.ca/legdocs/mmis/2021/ie/bgrd/backgroundfile-159605.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [MacLennan, "Toronto Celebrates Completion of the Six Points Interchange Reconfiguration in Etobicoke," *Ontario Construction News* (December 2, 2021).](https://ontarioconstructionnews.com/toronto-celebrates-completion-of-the-six-points-interchange-reconfiguration-in-etobicoke)
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Garber and Fontaine, *Guidelines for Preliminary Selection of the Optimum Interchange Type for a Specific Location*, Virginia Transportation Research Council, 99-R15 (1999), PDF pages 6 to 11.](https://vtrc.virginia.gov/media/vtrc/vtrc-pdf/vtrc-pdf/99-r15.pdf) The authors call the crash results inconclusive because the sample was small.
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [North Carolina Department of Transportation and Lane Construction, "I-485 / I-85 Interchange" (March 2014), PDF pages 11 to 18.](https://connect.ncdot.gov/projects/construction/Structural%20Design%20AGCDOT%20Joint%20Bridge%20Design%20Commi/Project%20Spotlight%20-%20%20I-485%20I-85%20Interchange%20Charlotte.pdf) Written with the builder.
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> ["Rare 'Turbine' Design for Charlotte's I-85/485 Interchange," *Engineering News-Record* (May 23, 2012).](https://www.enr.com/articles/12107-rare-turbine-design-for-charlotte-s-i-85-485-interchange)
19. <span id="ref-19"></span><EvidenceChip tier="evidence" /> [Federal Highway Administration, *Safety Effectiveness of Highway Design Features, Volume IV: Interchanges* (1992), Tables 4, 5 and 8, pages 4, 6 and 9.](https://libraryarchives.metro.net/DPGTL/usdot/1992-safety-effectiveness-of-highway-design-features-volume-4-interchanges.pdf) It summarizes older studies, which were not read: a 1967 California one for the ramp types and a 1983 one of freeway and arterial interchanges for the before-and-after result. Its Table 5 labels the loops without collector roads as having them; Table 4 shows the right label.
20. <span id="ref-20"></span><EvidenceChip tier="evidence" /> [Louisiana Transportation Research Center, *Safety and Traffic Operations at Cloverleaf Interchanges*, Final Report 698 (2024), PDF pages 5, 6 and 93 to 95.](https://www.ltrc.lsu.edu/pdf/2024/FR_698.pdf)
21. <span id="ref-21"></span><EvidenceChip tier="evidence" /> [Bauer and Harwood, *Statistical Models of Accidents on Interchange Ramps and Speed-Change Lanes*, FHWA-RD-97-106, Chapter 5, Tables 13 and 14.](https://www.fhwa.dot.gov/publications/research/safety/97106/ch05/ch05.cfm)
22. <span id="ref-22"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Keeping the Noise Down: Highway Traffic Noise Barriers*, PDF page 8.](https://www.fhwa.dot.gov/environment/noise/noise_barriers/design_construction/keepdown.pdf)
