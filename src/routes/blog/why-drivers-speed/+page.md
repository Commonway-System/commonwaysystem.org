---
title: Why do drivers speed on your street?
description: Because the street invites them to. What the evidence says about signs, and what slows cars down.
date: 2027-01-02
stop: 2
lines: [safer]
hideTitle: true
image: /diagrams/blog-why-drivers-speed.jpg
imageAlt: A very wide, empty neighborhood street with one car driving fast and a parent and child waiting at the curb.
llms: Why drivers speed on neighborhood streets. Drivers respond to how a street is built more than to its sign. Uses Portland's 20 mph signs, a Seattle street that lost a lane, and AAA Foundation figures on the risk of death by speed, then says what to ask for.
takeaways:
  - Drivers respond to how a street is built, not only to its sign.
  - New signs help a little, mostly with the fastest drivers. Changing the street helps more.
  - A few miles an hour matter. At 23 mph, about 1 in 10 people hit by a car die. At 42 mph, about half do.
transfers:
  - title: Traffic Calming
    href: /guide/traffic-calming/
    text: Every tool for slowing a street, and what each one does.
  - title: Neighborhood street, the default design
    href: /patterns/local-streets/default/
    text: What a 20 mph street looks like when it’s built for 20.
---

<script>
  import { Citation, EvidenceChip } from '$lib/theme/components'
  import PostEnd from '$lib/theme/components/blog/PostEnd.svelte'
  import PostHead from '$lib/theme/components/blog/PostHead.svelte'
  import StreetOdds from '$lib/theme/components/blog/StreetOdds.svelte'
</script>

<PostHead fm={fm} />

In 2018, Portland, Oregon, cut the speed limit on its residential streets from 25 mph to 20. Then researchers measured speeds at 58 spots, before and after.

The typical driver had been going 22 mph. Afterward, the typical driver was still going 22.<Citation index={1} />

## Drivers read the whole street, not only the sign

Most people drive at the speed that feels normal for the road in front of them. The sign is part of that. So is everything else they can see.

A federal summary of the research found that the posted limit had the strongest link to how fast people drive. Driveways, medians, parked cars and people out walking showed signs of mattering too.<Citation index={3} /> You can feel it yourself. Look down a wide, straight, empty street and your foot relaxes onto the gas. Look down a narrow one with trees, parked cars and a crossing ahead, and it lifts.

So the neighbor who speeds past your house may not be reckless. They may be an ordinary person on a street that was built for faster driving than its sign allows.

## A few miles an hour can decide who lives

The faster the car, the more likely the person it hits will die. The risk climbs steeply between 20 and 50 mph, right where most town streets sit.

<StreetOdds />

Age matters too. A 70-year-old hit at 25 mph faces about the same risk of severe injury or death as a 30-year-old hit at 35.<Citation index={2} /> A street that feels survivable to a young driver can be deadly for the person most likely to be walking to the pharmacy.

## Signs help a little

Portland’s new signs did do something. They slowed the fastest drivers, which is a real gain.

The share of drivers going over 30 mph fell from about 6.5 percent to 4.8 percent. Over 35 mph, it fell from 1.1 percent to 0.6.<Citation index={1} /> The study had no comparison streets, so part of the change could have other causes.

A lower limit is still worth asking for. It’s quick and cheap, and it sets the target for the redesign. It just doesn’t finish the job.

**One thing to skip:** a stop sign to slow people down. The federal manual forbids using stop signs to control speed.<Citation index={4} />

## Changing the street helps more

When the street itself changes, speeds move a lot further. Seattle tried it on Rainier Avenue South, one of its most crash-prone streets.

The city took a stretch from four lanes to three and lowered the limit from 30 mph to 25. Here’s the share of drivers who were speeding at one spot, before and after:<Citation index={5} />

| Direction | Before | After |
| --- | --- | --- |
| Northbound | 84% | 40% |
| Southbound | 82% | 59% |

In the first year, crashes with injuries were 30 percent below the ten-year average.<Citation index={5} /> That is one street and one year. Police patrols and signal changes came too, and some traffic left the street, so nobody can say how much each one did. Portland put up signs and ran a publicity campaign, but it didn’t rebuild its streets.

Lanes aren’t the only tool. On a small street, these do the work:

- A narrower roadway, so there’s no room to feel fast.
- Smooth speed humps or raised crossings.
- Tight corners, which make drivers turn slowly.
- A small circle or mini-roundabout where two quiet streets meet.

One hump slows one spot. The Commonway System asks for a slowing feature every 200 to 250 feet on a straight 20 mph street, then a check: at least 85 of 100 drivers at 20 mph or less. If the street fails, it gets more features, not more signs. That pass mark is our own.

## What you can do this week

You don’t need to be an engineer to make the case. You need a short list of facts and one clear request.

<div class="cw-ranked">

1. **Ask for the numbers.** Your city may already have a speed study for your street. Ask for the speed that 85 of 100 drivers stay under.
2. **Look at it from the driver’s seat.** How wide is it? How far ahead can you see? What tells you to slow down?
3. **Take one photo that shows the problem.** An empty, oversized street says it better than a paragraph.
4. **Ask for a change to the street, by name.** “Please look at a raised crossing at Oak and 5th” is easier to answer than “please do something about speeding.”

</div>

To find out who to ask, try the [Road Agency Directory](/references/road-agencies/).

## Where to next

<PostEnd fm={fm} />

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Anderson, J., Monsere, C. and Kothuri, S., *Effect of Residential Street Speed Limit Reduction from 25 to 20 mi/hr on Driving Speeds in Portland, Oregon*, Portland State University (2020).](https://bikeportland.org/wp-content/uploads/2020/12/pbot-20-mph-speed-study-finalv5.pdf) Speeds before are from 2013 to 2018, and after from February to July 2019.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Tefft, B.C., *Impact Speed and a Pedestrian's Risk of Severe Injury or Death*, AAA Foundation for Traffic Safety (2011).](https://aaafoundation.org/impact-speed-pedestrians-risk-severe-injury-death/)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [FHWA, "Design Speed, Operating Speed, and Posted Speed Relationships," a summary of NCHRP Report 504.](https://www.fhwa.dot.gov/planning/css/resources/speed)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 2B.06.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Seattle Department of Transportation, *Rainier Avenue South Pilot Project Evaluation* (February 2017).](https://seattle.gov/Documents/Departments/SDOT/About/DocumentLibrary/Reports/rainieraves_beforeafter.pdf)
