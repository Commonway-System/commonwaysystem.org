---
title: "Wildlife Crossing"
description: "A bridge, underpass or tunnel that lets animals get across a road, with fencing that keeps them off the pavement and leads them to it."
patternId: INT-WLX-19
status: recommended
date: 2027-01-01
image: /patterns/int-wlx-19-wildlife-crossing.png
llms: "A bridge, underpass or tunnel that lets animals get across a road, with fencing that keeps them off the pavement and leads them to it. Fencing with crossings cut road-killed large mammals by 83% across studies; crossings without fencing showed no detectable effect on road-kill."
---

<script>
  import viewerData from '$lib/data/street-configs/int-wlx-19'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'

  const guidanceRows = [
    {
      label: 'Before building',
      cells: [
        { summary: 'Avoid the habitat first.', content: ['Route roads around important habitat, and don\'t widen or build through it if another way works. A crossing reduces harm; it doesn\'t remove it.'] },
        { summary: 'Avoid, then mitigate, then compensate.', content: ['FHWA\'s handbook: first change the alignment to avoid conflicts, then mitigate, then make up for what is lost.', { cite: 1 }] },
        { summary: 'Not researched.', content: ['NACTO\'s city street guides were not searched for this topic.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Detroit\'s street guide mentions wildlife only in choosing plants.', { cite: 2 }] },
        { summary: 'A national repair program.', content: ['The Netherlands set out to reconnect nature split by national roads, railways and waterways. By the end of 2018, 126 of 176 problem sites were solved and 40 partly solved.', { cite: 3 }] },
      ],
    },
    {
      label: 'Fencing',
      cells: [
        { summary: 'Always, on both sides, with the crossing.', content: ['Fence both sides, end the fence at a crossing where possible, and bury it where animals dig.'] },
        { summary: '8 ft high for large mammals.', content: ['At least 8 ft (2.4 m), buried where bears, coyotes or badgers may dig under.', { cite: 4 }] },
        { summary: 'Not researched.', content: ['Not searched.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'Fences and screens guide animals in.', content: ['Fences, berms and planting lead animals to the crossing and keep them from crossing elsewhere.', { cite: 5 }] },
      ],
    },
    {
      label: 'Overpass width',
      cells: [
        { summary: 'At least 165 ft for large animals.', content: ['Build to the recommended width, not the minimum: 165 to 230 ft (50 to 70 m).'] },
        { summary: '130 ft minimum, 165 to 230 recommended.', content: ['Wildlife overpass: 130 to 165 ft minimum and 165 to 230 ft recommended. A landscape bridge: over 330 ft recommended.', { cite: 6 }] },
        { summary: 'Not researched.', content: ['Not searched.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'Ideally about 130 to 200 ft.', content: ['Ideally 40 to 60 m wide, with at least 5 m more for a recreation path.', { cite: 5 }] },
      ],
    },
    {
      label: 'Underpass size',
      cells: [
        { summary: 'As wide and short as the site allows.', content: ['At least 40 ft wide and 15 ft high for large mammals, more for wary ones such as moose.'] },
        { summary: '23 by 13 ft minimum.', content: ['Large mammal underpass: at least 7 by 4 m, about 23 by 13 ft, and over 32 by 13 ft recommended.', { cite: 6 }, ' The handbook\'s design sheet gives the same meters but prints them as 20 by 10 ft, and recommends more: over 40 by 15 ft.', { cite: 7 }] },
        { summary: 'Not researched.', content: ['Not searched.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'Size depends on the animal and length.', content: ['For regular use: 15 m by 4 m for red and fallow deer, 5 m by 4 m for roe deer and boar, wider for long tunnels.', { cite: 8 }] },
      ],
    },
    {
      label: 'Lights and people',
      cells: [
        { summary: 'No lights. People kept apart or out.', content: ['No lights on the crossing. Where a path can\'t be avoided, widen the bridge and fence and screen the path off to one side.'] },
        { summary: 'Close to people; shade the edges.', content: ['Overpasses built for wildlife should be closed to people, with berms or walls against traffic light and noise.', { cite: 9 }] },
        { summary: 'Not researched.', content: ['Not searched.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'Shared use possible if wide.', content: ['Dutch studies found recreation had little effect on common species where the bridge was wide and well laid out. Keeping it dark matters, above all for bats.', { cite: 5 }] },
      ],
    },
    {
      label: 'Escape from the road',
      cells: [
        { summary: 'Jump-outs, checked twice a year.', content: ['Earth ramps that let a trapped animal jump to the habitat side.'] },
        { summary: 'Jump-outs preferred to one-way gates.', content: ['In Utah, jump-outs worked 8 to 11 times better than one-way gates.', { cite: 10 }, ' Check them every six months.', { cite: 11 }] },
        { summary: 'Not researched.', content: ['Not searched.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'Not specified.', content: ['The pages read don\'t cover jump-outs.', { cite: 5 }] },
      ],
    },
    {
      label: 'Amphibians and reptiles',
      cells: [
        { summary: 'Tunnels with low solid walls.', content: ['Tunnels close together, with low solid guide walls.'] },
        { summary: 'Every 150 ft or less.', content: ['Tunnels 150 ft apart at most, up to 200 ft with funnel-shaped walls. Walls at least 1.25 ft high and solid.', { cite: 12 }] },
        { summary: 'Not researched.', content: ['Not searched.'] },
        { summary: 'City guide, Detroit: not specified.', content: ['Not covered.', { cite: 2 }] },
        { summary: 'Small tunnels beside an ecoduct.', content: ['Where an ecoduct can\'t serve every species, add a small tunnel or a continuous bank nearby.', { cite: 5 }] },
      ],
    },
  ]
</script>

A bridge, underpass or tunnel that lets animals get across a road, with fencing that keeps them off the pavement and leads them to it.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Undeveloped" /> <DensityChip tier="Rural" />

Suburban is an edge case, where a stream or greenway corridor reaches into town.

</div>

## Layered guidance across sources

City street guides say little about wildlife, so the detail here comes from US, Canadian and Dutch road ecology.

<GuidanceTable rows={guidanceRows} caption="Wildlife Crossing design guidance by source, from the Commonway System answer through federal guidance, NACTO, city guides, and Dutch practice" />

## Design notes

### Where it is needed

Roads kill animals and cut their habitat into pieces. They also injure people. The federal law that set up a grant program for crossings cites more than 1,000,000 wildlife-vehicle collisions a year in the US, costing an estimated $8.4 billion.<Citation index={13} />

Put crossings where animals already move, such as along streams and ridges, and where crashes cluster. Land on both sides has to stay open habitat, or the crossing leads nowhere.<Citation index={1} />

There is no fixed spacing. The federal handbook lists eight projects, seven in North America and one in Spain. Their crossings averaged from about 0.5 to 3.8 miles apart, and the handbook puts the overall average at about 1.2 miles. The closest spacing also counts crossings for small animals.<Citation index={6} />

### Fencing is what makes it work

A review of 50 studies found that fencing together with crossings cut road-killed large mammals by 83%. Fences, with or without crossings, cut road-kill by 54% across all animals. Crossings without fencing had no detectable effect.<Citation index={14} /> Reflectors cut large mammal road-kill by only about 1%.<Citation index={14} /> Warning signs and reflectors don't stand in for a fence and a crossing.

Fencing alone is not the answer either. It stops deaths but walls animals off, and where crossings are too few or too small, animals are more likely to break through.<Citation index={10} />

### Kinds of structure

- **Overpass or ecoduct:** a planted bridge, for the widest range of animals. Soil 5 to 8 ft deep lets shrubs and small trees grow.<Citation index={9} />
- **Underpass or viaduct:** fits where the road is already raised. An open bridge over a stream can carry a dry bank for land animals.
- **Amphibian and reptile tunnel:** small, frequent and level, drained so it doesn't flood.<Citation index={12} />
- **Stream crossing:** a culvert that leaves a drop at its outlet, or water that is too fast or too shallow, blocks fish.<Citation index={15} /> Build the opening so the stream bed and flow inside match the stream on either side.<Citation index={15} />

### Cost

A Colorado project on US 160, with an overpass, an underpass and fencing, cost about $12 million. It was expected to cut wildlife crashes by 85%; that is a forecast, not a measured result.<Citation index={16} /> Seven Dutch overpasses cost between €1.4 million and €5.6 million, prices reported in 2008 that are out of date now.<Citation index={10} />

Building the crossing into a planned road project usually avoids paying twice for traffic control and earthwork. That is the Commonway System's own judgment.

## Related patterns

<div class="cw-links">

- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (the crossing for people, kept apart from this one)
- [Default (Freeway)](/patterns/freeways/default/) <IdPill id="FRE-DEF-01" /> (where fast roads belong)
- [Expressway](/patterns/freeways/expressway/) <IdPill id="FRE-EXP-02" /> (rural divided roads that split habitat)
- [Bioswale](/patterns/elements/bioswale/) <IdPill id="ELM-BIO-19" /> (roadside water, kept from flooding tunnels)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Clevenger and Huijser, *Wildlife Crossing Structure Handbook: Design and Evaluation in North America*, FHWA-CFL/TD-11-003 (2011), Chapter 3.](https://www.fhwa.dot.gov/clas/ctip/wildlife_crossing_structures/ch_3.aspx)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [City of Detroit, *Detroit Street Design Guide* (October 2021).](https://detroitmi.gov/sites/detroitmi.localhost/files/2021-12/SFP_DesignGuide_20210930%20(3).pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [*Natuur verbonden: Resultaten Meerjarenprogramma Ontsnippering* (Netherlands, end report), page 7 (in Dutch).](https://eerstekamer.nl/overig/20201127/eindboek_mjpo/document)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [FHWA, *Wildlife Crossing Structure Handbook*, Appendix C, Hot Sheet 12, "Fencing, Large Mammals."](https://www.fhwa.dot.gov/clas/ctip/wildlife_crossing_structures/appendices.aspx)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [*Leidraad Faunavoorzieningen bij Infrastructuur*, Deel III, working version (Netherlands, September 2011), PDF pages 73 to 81 (in Dutch).](https://www.amersfoort.nl/sites/default/files/De%20vormgeving%20van%20faunavoorzieningen%20%28pdf%208%2C52%20MB%29_1.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [FHWA, *Wildlife Crossing Structure Handbook*, Chapter 4, spacing (Table 2) and overpass dimensions (Table 3).](https://www.fhwa.dot.gov/clas/ctip/wildlife_crossing_structures/ch_4.aspx)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [FHWA, *Wildlife Crossing Structure Handbook*, Appendix C, hot sheet for the large mammal underpass.](https://www.fhwa.dot.gov/clas/ctip/wildlife_crossing_structures/appendices.aspx)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [*Leidraad Faunavoorzieningen*, Deel III, working version (2011), PDF pages 91 to 93 (in Dutch).](https://www.amersfoort.nl/sites/default/files/De%20vormgeving%20van%20faunavoorzieningen%20%28pdf%208%2C52%20MB%29_1.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [FHWA, *Wildlife Crossing Structure Handbook*, Appendix C, hot sheets for the landscape bridge and wildlife overpass.](https://www.fhwa.dot.gov/clas/ctip/wildlife_crossing_structures/appendices.aspx)
10. <span id="ref-10"></span><EvidenceChip tier="evidence" /> [Huijser and others, *Wildlife-Vehicle Collision Reduction Study: Report to Congress*, FHWA-HRT-08-034 (2008), fencing, jump-outs and costs.](https://www.fhwa.dot.gov/publications/research/safety/08034/08.cfm) The Utah and Dutch studies it reports were not read.
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [FHWA, *Wildlife Crossing Structure Handbook*, Appendix C, Hot Sheet 14, "Gates and Ramps."](https://www.fhwa.dot.gov/clas/ctip/wildlife_crossing_structures/appendices.aspx)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [FHWA, *Wildlife Crossing Structure Handbook*, Appendix C, Hot Sheet 11, "Amphibian/Reptile Tunnel."](https://www.fhwa.dot.gov/clas/ctip/wildlife_crossing_structures/appendices.aspx)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [23 U.S. Code Section 171, "Wildlife crossings pilot program."](https://www.law.cornell.edu/uscode/text/23/171)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Rytwinski and others, "How Effective Is Road Mitigation at Reducing Road-Kill? A Meta-Analysis," *PLOS ONE* 11(11) (2016).](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0166941)
15. <span id="ref-15"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, *Culvert Design for Aquatic Organism Passage*, HEC-26 (2010), Chapters 1 and 2.](https://transportation.ky.gov/Highway-Design/Drainage%20Manual/HEC-26(2010-10).pdf)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [Colorado Department of Transportation, news release on the US 160 wildlife crossings (August 1, 2022).](https://www.codot.gov/news/2022/august/us160-wildlife-overpass-completion)
