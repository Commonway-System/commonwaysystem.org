---
title: Beltway / Ring Road
description: "A freeway that circles a city, so that long-distance traffic can go around instead of through."
patternId: FRE-BLT-03
ratings:
  - status: recommended
    where: between cities
  - status: situational
    where: in cities and built-up areas
date: 2026-08-29
image: /patterns/fre-blt-03-beltway-ring-road.png
llms: "A freeway that circles a city, so that long-distance traffic can go around instead of through. Encouraged between cities and discouraged inside built-up areas; no study read shows that a ring road relieves a city center by itself."
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/fre-blt-03'
</script>

A freeway that circles a city, so that long-distance traffic can go around instead of through.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="freeway" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" />

Undeveloped, Compact, and Urban are edge cases. Core is an unlikely pairing.

</div>

## Design notes

### Where it belongs

The [freeway rule](/patterns/freeways/default/) applies here too: encouraged between cities, for long trips passing by, and discouraged inside a city or built-up area. A ring road drawn through existing neighborhoods divides them the way any freeway does.

On [Radial](/patterns/network/radial/) networks, walking, biking and transit links between the spokes come first. A new ring road for cars is a last resort.

### What the drawing shows

The road is the same as on [Default (Freeway)](/patterns/freeways/default/), with town on one side and open land on the other. Its lanes, shoulders and median are state highway figures, which the Commonway System doesn't set.<Citation index={4} /> The baseline drawing is Florida's freeway with three lanes each way, since no separate beltway drawing was found.<Citation index={4} /><Citation index={5} /> The Complete Streets drawing repeats it, under the National Complete Streets Coalition's exception for roads where some users are barred.<Citation index={10} />

The median barrier is the Commonway System's own rule, at any width. Washington State requires one on fully access-controlled highways posted 45 mph or more only where the median is 50 ft or narrower.<Citation index={6} /> No crash study was read for the wider rule. The clear zone is Washington's, 38 ft at 65 mph,<Citation index={6} /> and the sound wall stands past it.<Citation index={7} />

The Dutch drawing uses a 2007 national guideline, which a 2019 edition has replaced, and walls from a 2020 decision for the Utrecht ring road.<Citation index={8} /><Citation index={9} /> The 2019 edition could not be read.

### A ring road doesn't empty the center by itself

No study read for this page shows a ring road relieving a city center on its own. What the studies show is growth around the ring:

- **London's M25:** a UK government review describes a study where traffic grew about 20% more than expected, against 5 to 10% for most of the eight other road projects it covered.<Citation index={1} />
- **Manchester, England:** a model estimated 15 to 17% more car trips from a ring of motorway.<Citation index={1} />
- **China:** ring roads moved about 20% of city populations outward, and each highway running out from the center about 4%.<Citation index={2} /> Chinese cities were growing very fast at the time, so American results could differ.

On major roads, added capacity typically brings 8 to 10 percent or more driving per 10 percent more capacity within 3 to 10 years, less at first, and less is known for local streets.<Citation index={3} /> See [Induced Demand](/guide/induced-demand/).

### If one is built

- **Take road space back in the center** at the same time. Close or narrow the old through route, and give the space to transit, biking and walking. Without that, the freed space is likely to fill up again.
- **Decide where building stops.** Interchanges attract stores and offices that can only be reached by car. Keep them few, and set the land rules before the road opens.
- **Carry every street and path across it,** with safe crossings at each [interchange](/patterns/intersections/grade-separated-interchange/).

These three are the Commonway System's own advice.

## Related patterns

<div class="cw-links">

- [Default (Freeway)](/patterns/freeways/default/) <IdPill id="FRE-DEF-01" /> (where freeways belong, noise, air and crossings)
- [Radial](/patterns/network/radial/) <IdPill id="NET-RAD-03" /> (the street network that ring roads are usually added to)
- [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> (where the ring meets other roads)
- [Freeway-to-Freeway Interchange](/patterns/intersections/freeway-to-freeway-interchange/) <IdPill id="INT-FFI-18" /> (where it meets another freeway)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [WSP and RAND Europe, *Latest Evidence on Induced Travel Demand: An Evidence Review* (UK Department for Transport, 2018), Sections 4.2.4 and 4.2.5.](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/762976/latest-evidence-on-induced-travel-demand-an-evidence-review.pdf) The original studies were not read.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Baum-Snow and others, "Roads, Railroads, and Decentralization of Chinese Cities."](https://brandt.economics.utoronto.ca/wp-content/uploads/2020/07/rest_a_00660.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Volker and Handy, "Increasing Highway Capacity Induces More Auto Travel," National Center for Sustainable Transportation, UC Davis (January 2023).](https://rosap.ntl.bts.gov/view/dot/67337/dot_67337_DS1.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Florida Department of Transportation, *Design Manual* (2026), Chapter 211, Limited Access Facilities, Sections 211.2 to 211.6 and Tables 211.3.1 and 211.4.1.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm211lafacilities.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Florida Department of Transportation, *Design Manual* (2026), Chapter 215, Roadside Safety, Table 215.2.1, clear zone widths.](https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm215roadsidesafety.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Washington State Department of Transportation, *Design Manual*, Chapter 1600 (November 2026), Exhibit 1600-3 and Section 1600.05, pages 1600-7 and 1600-23.](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1600.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [California Department of Transportation, *Highway Design Manual*, Chapter 1100, Highway Traffic Noise Abatement (July 2020), Sections 1102.2 and 1102.3.](https://dot.ca.gov/-/media/dot-media/programs/design/documents/chp1100-a11y.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Rijkswaterstaat, *Nieuwe Ontwerprichtlijn Autosnelwegen* (January 2007, in Dutch), Figure 4-3 and Tables 4-2, 7-19 and 7-20.](https://open.rijkswaterstaat.nl/publish/pages/127502/noa2007.pdf) A 2019 guideline replaces it and could not be read.
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [Minister of Infrastructure and Water Management, *Tracébesluit A27/A12 Ring Utrecht 2020* (November 2020, in Dutch), noise barriers and speeds, PDF pages 32 to 35 and 123.](https://open.rijkswaterstaat.nl/publish/pages/192296/20201127_tracebesluit_ringutrecht_2020.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [National Complete Streets Coalition, *Complete Streets Policy Framework* (2018), PDF page 16, exceptions.](https://wordpress.smartgrowthamerica.org/wp-content/uploads/2018/02/Complete-Streets-Policy-Framework.pdf)
