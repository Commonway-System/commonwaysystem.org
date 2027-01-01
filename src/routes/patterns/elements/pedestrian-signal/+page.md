---
title: "Pedestrian Signal"
description: "The walking figure, raised hand and countdown that tell people when to cross at a signal, with sound and vibration for people who can't see them."
patternId: ELM-PDS-15
status: recommended
date: 2026-08-31
image: /patterns/elm-pds-15-pedestrian-signal.png
llms: "The walking figure, raised hand and countdown that tell people when to cross at a signal, with sound and vibration for people who can't see them. The walk light comes on every cycle for at least 7 seconds, and the time to finish crossing assumes 3.5 ft a second or slower."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-pds-15'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The walking figure, raised hand and countdown that tell people when to cross at a signal, with sound and vibration for people who can't see them.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by flightlog](https://commons.wikimedia.org/wiki/File:Traffic_lights_in_Rotterdam_2014_02.jpg), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A green light for cars doesn't tell people walking how long they have. A pedestrian signal does. It belongs at every crossing that has a traffic signal. The federal manual requires one in some cases and recommends one at every marked crosswalk with a signal.<Citation index={1} />

Countdown signals also go with fewer crashes. At 333 intersections in Charlotte and Philadelphia, crashes of all kinds fell 8%. Pedestrian crashes fell 9%, a less certain result.<Citation index={2} />

## Key considerations

### Walk every cycle

The walk light comes on every cycle, without anyone pressing a button. Automatic detection may replace that where few people walk. The rules for timing the whole intersection are on [Signal](/patterns/intersections/signal/).

Buttons fail blind people most. In Portland and Charlotte, blind participants started crossing during the walk light 72% of the time where it came every cycle, and 20% of the time where they had to find and press a button.<Citation index={3} />

### Enough time to cross

| Part | Dimension |
|---|---|
| Walk light | 7 seconds at least |
| Walking speed used for the time to finish crossing | 3.5 ft a second, or slower |
| Extra time before cross traffic starts | 2 seconds at least |
| Head start before cars turn | 3 seconds at least |
| Bottom of the signal above the sidewalk | 7 to 10 ft |
| Button to the edge of the crosswalk | 5 ft at most |
| Button to the curb | 1.5 to 6 ft, or 10 ft at most |

The figures are from the federal manual, which allows a shorter walk light in some cases.<Citation index={1} /> The accessibility guideline has no shorter option than 7 seconds.<Citation index={4} />

Many people walk slower than 3.5 ft a second. Use a slower speed near schools, hospitals and homes for older people. A shorter crossing helps everyone finish.

The federal manual makes the head start optional. The Commonway System uses it at every signal, so people are already in the crosswalk when cars start to turn.

### Countdown

The federal manual requires a countdown wherever the time to finish crossing is longer than 7 seconds.<Citation index={1} /> The Commonway System goes further: every new or replaced signal gets one, even on a short crossing. An existing signal without one gets it at its next upgrade, unless the federal rule already requires it sooner.

### Sound and vibration

Every pedestrian signal also tells people when to walk by sound and by a button that vibrates. A quiet, repeating tone helps people find the button. The accessibility guideline asks for all of this.<Citation index={4} /> The federal manual leaves the choice to other disability law.<Citation index={1} />

This matters most with a head start. Blind people often cross when they hear the cars beside them start. Without sound, they begin late, just as drivers begin to turn.<Citation index={1} />

Where buttons are used, put two on a corner at least 10 ft apart, so it is clear which crossing each one serves.<Citation index={4} />

## Related patterns

<div class="cw-links">

- [Signal](/patterns/intersections/signal/) <IdPill id="INT-SIG-03" /> (the rules for how the whole intersection runs)
- [Traffic Signal](/patterns/elements/traffic-signal/) <IdPill id="ELM-TFS-14" /> (the lights for cars)
- [Pedestrian Hybrid Beacon](/patterns/elements/pedestrian-hybrid-beacon/) <IdPill id="ELM-PHB-18" /> (a crossing device for places without a full signal)
- [Curb Ramp](/patterns/elements/curb-ramp/) <IdPill id="ELM-CRP-03" />
- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" /> (these two mark where the crossing starts)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Sections 4D.02, 4I.03 to 4I.06 and 4K.01.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [FHWA, *Safety Evaluation of Pedestrian Countdown Signals*, FHWA-HRT-19-045 (2019).](https://www.fhwa.dot.gov/publications/research/safety/19045/19045.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Barlow, J. et al., "Blind Pedestrians and the Changing Technology and Geometry of Signalized Intersections: Safety, Orientation, and Independence," *Journal of Visual Impairment and Blindness* 99(10) (2005).](https://files.eric.ed.gov/fulltext/EJ720652.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Sections R206.2 and R306 to R308.](https://www.access-board.gov/prowag/complete.html)
