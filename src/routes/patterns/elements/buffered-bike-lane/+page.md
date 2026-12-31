---
title: "Buffered Bike Lane"
description: "A bike lane with a painted strip of extra space between it and moving traffic, parked cars, or both."
patternId: ELM-BBL-35
status: situational
date: 2026-08-31
image: /patterns/elm-bbl-35-buffered-bike-lane.png
llms: "A bike lane with a painted strip of extra space between it and moving traffic, parked cars, or both. On a new or rebuilt street it is not enough; on an existing street it is a temporary step up to 25 mph and 3,000 vehicles a day."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-bbl-35'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A bike lane with a painted strip of extra space between it and moving traffic, parked cars, or both.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

The buffer gives people biking more room from passing traffic or opening car doors, without a curb or barrier. It is still paint. Drivers can cross it.

On safety the evidence is weak. A study in Cambridge, San Francisco and Seattle found no gain over a plain bike lane: its figure for changing one to the other was 1.128, which points to about 13% more bike crashes, with no quality rating or test of significance shown. Adding bendable posts to a buffered lane was linked to less than half as many (0.441).<Citation index={1} />

## Key considerations

### Where it fits

On a new or rebuilt street, a painted bike lane, buffered or not, is never enough. On an existing street it is only a temporary step toward [protected lanes](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />, up to 25 mph and 3,000 vehicles a day. This is the Commonway System's own rule. Rural road shoulders are a separate matter, covered on [Rural Collector](/patterns/collectors/rural-collector/) <IdPill id="COL-FTM-02" />.

Others allow more. NACTO rates a buffered lane suitable for all ages up to 25 mph and 6,000 vehicles a day with one lane each way, and lists it for streets up to 12,000.<Citation index={2} /> FHWA's chart prefers a buffered lane up to about 30 mph and 6,000.<Citation index={3} />

### Size and markings

| Part | Dimension |
| --- | --- |
| Bike lane | 5 ft at least in Washington State; 4 to 6 ft in NACTO's buffered total<Citation index={2} /><Citation index={4} /> |
| Buffer | 2 ft at least in Washington State<Citation index={4} /> |
| Buffer beside parking | 3 ft<Citation index={2} /> |
| Lane and buffers together, beside parking | 7 to 9 ft<Citation index={2} /> |

- Where crossing is discouraged, both edges of the buffer are solid white lines.<Citation index={5} />
- Chevrons or diagonal lines should fill a buffer 2 to 3 ft wide, and must fill one wider than 3 ft.<Citation index={5} />
- Break the lines at driveways, bus stops and parking where crossing is allowed.<Citation index={5} />

The buffer usually goes on the traffic side. Beside parking with frequent turnover, put it on the parking side so doors open into the buffer and not the lane.<Citation index={4} /> A buffer on that side can reduce door crashes.<Citation index={5} />

## Related patterns

<div class="cw-links">

- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (what a buffered lane should become)
- [Conventional Bike Lane](/patterns/elements/conventional-bike-lane/) <IdPill id="ELM-CBL-34" /> (the same lane without the buffer)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, study 673: Dixon et al., *Developing Crash Modification Factors for Separated Bicycle Lanes*, FHWA-HRT-23-078 (2023).](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=673) The full report was not read.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Constrained Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/bikeways-on-low-speed-low-volume-streets/constrained-bike-lanes/)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [FHWA, *Bikeway Selection Guide*, FHWA-SA-18-077 (2019), Figure 9 (PDF page 25), city-hosted copy.](https://www.littlerock.gov/media/5641/fhwa_bikewayselectionguide_2019.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Section 1520.03(2), "Buffered Bike Lane."](https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1520.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9E.06, "Buffer-Separated Bicycle Lanes."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
