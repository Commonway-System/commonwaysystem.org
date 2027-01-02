---
title: Is your road a stroad? A four-question test
description: Some roads try to be a highway and a shopping street at once. Four questions tell you if yours is one of them.
date: 2027-01-02
stop: 3
lines: [safer, traffic]
hideTitle: true
image: /diagrams/blog-stroad-test.jpg
imageAlt: A wide road with many lanes, parking lots and driveways on both sides, and one person waiting to cross it.
llms: A four-question test for spotting a stroad, a wide, fast road lined with driveways and businesses. Explains why they are dangerous for people walking, what can be fixed first, and the three street types a stroad can become.
takeaways:
  - A stroad is a fast through road that is also lined with shops and driveways. It does both jobs badly.
  - Four yeses make one, by our own test. The limit, the lanes, the driveways and the storefronts.
  - It can be fixed. Start with safe crossings at the bus stops, then decide what the road is for.
transfers:
  - title: Stroad, the full page
    href: /patterns/arterials/stroad/
    text: The evidence, the partial fixes and how other guides treat it.
  - title: Five-plus lane reallocation
    href: /retrofits/corridor/five-plus-lane-reallocation/
    text: How a very wide road gives some of its space back.
---

<script>
  import { Citation, EvidenceChip } from '$lib/theme/components'
  import PostEnd from '$lib/theme/components/blog/PostEnd.svelte'
  import PostHead from '$lib/theme/components/blog/PostHead.svelte'
  import StroadTest from '$lib/theme/components/blog/StroadTest.svelte'
</script>

<PostHead fm={fm} />

Researchers once screened the whole US road network for the worst places to be on foot. They found 60 stretches, each about six-tenths of a mile long, where at least six people walking had been killed in eight years.<Citation index={1} />

The 60 had a lot in common. Nearly all had three or more lanes to cross. All of them had shops or other businesses alongside.

You probably know a road like that.

## What a stroad is

A stroad is a road and a street mashed together. It’s wide and fast like a highway, and lined with stores and driveways like a main street.

A road’s job is to move people between places. A street’s job is to be a place, somewhere you stop, shop and walk around. Each works well alone. Put them on the same pavement and every driver turning into a parking lot gets in the way of a driver trying to go 45, and everyone on foot is caught between them.

The word comes from Strong Towns, an advocacy group.<Citation index={2} /> Engineers would say “commercial arterial.”

## Take the test

Picture one stretch of the road you’re thinking of, then answer four questions. If you get four yeses, it’s a stroad.

<StroadTest />

This test is the Commonway System’s own. It isn’t an engineering standard, and no crash study has used it. It’s a quick way to put a name on a road that feels wrong.

## Why they’re so dangerous

Speed, width and turning cars all meet in the same place. People on foot have a long way to go, and a lot to watch for.

Across those 60 stretches:<Citation index={1} />

- 70 percent made people cross five or more lanes.
- Half had speed limits of 40 mph or more.
- Three in four ran along low-income neighborhoods.

Driveways add to it. In figures published by the Texas Department of Transportation, crash rates on roads with more than 60 driveways and side streets a mile are nearly three times those on roads with fewer than 20.<Citation index={3} /> Each one is a spot where somebody slows, turns or pulls out.

The study of the 60 stretches doesn’t use the word “stroad.” The match with the test is ours.

## What to fix first

Safe crossings at the bus stops come first. Most people who ride there and back have to cross that road on foot on one of the trips.

After that, these steps help without rebuilding the whole road:

- **A lower speed,** with changes to the road that make it stick.
- **A raised median** in place of the center turn lane. It gives people somewhere to stop halfway.
- **Fewer driveways.** Neighboring shops can share one.
- **Fewer lanes.** Roads that went from four lanes to three had about 29 percent fewer crashes, across sites in Iowa, California and Washington.<Citation index={4} /> Most stroads are wider than that, and we found no result for them.

These are a start. The road is still a stroad until it gets one job.

## What it can become

Decide what the road is for, and the design follows. There are three good answers.

| If the road has | Turn it into |
| --- | --- |
| Lots of through traffic, and a way into the shops from the side or back | An [Arterial](/patterns/arterials/default/): one or two lanes each way, a median and no driveways |
| Lots of through traffic, shops worth facing and room for side lanes | A [Boulevard](/patterns/arterials/boulevard/): through lanes in the middle, slow side lanes by the shops |
| Not much through traffic, or traffic that could use another road | A [Collector](/patterns/collectors/default/): one lane each way, slower, easy to cross |

Be ready for a fair objection. Strips like these hold cheap space and useful shops, and some owners will worry about losing their driveway. Talk with them early.

## What you can do this week

Gather three facts about your road. Together they make a strong case for changing it.

<div class="cw-ranked">

1. **Count the driveways.** Open a satellite map, pick a quarter mile, and count both sides. Multiply by four.
2. **Find the bus stops.** How far is each one from a safe place to cross?
3. **Ask what’s planned.** If the road is due to be repaved or rebuilt, that’s the moment to change it.

</div>

## Where to next

<PostEnd fm={fm} />

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Schneider, R. J., et al., "United States Fatal Pedestrian Crash Hot Spot Locations and Characteristics," *Journal of Transport and Land Use* 14(1) (2021), pages 1 and 14.](https://www.jtlu.org/index.php/jtlu/article/view/1825)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Strong Towns, "What's a STROAD and Why Does It Matter?" (March 2, 2018).](https://www.strongtowns.org/journal/2018-3-1-whats-a-stroad-and-why-does-it-matter) Cited for the word, not as evidence.
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Texas DOT, *Access Management Manual*, "Effects on Safety," Table 1-1.](https://www.txdot.gov/manuals/des/acm/chapter-1--access-management-general/section-2--the-benefits-of-access-management/effects-on-safety.html)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [FHWA, *Evaluation of Lane Reduction "Road Diet" Measures on Crashes*, FHWA-HRT-10-053 (2010).](https://www.fhwa.dot.gov/publications/research/safety/10053/10053.pdf)
