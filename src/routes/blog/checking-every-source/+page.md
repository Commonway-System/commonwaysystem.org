---
title: What changed when we checked every source
description: We reread the sources behind 105 pattern pages. Here are the mistakes we found in our own work, and how to spot them anywhere.
date: 2027-01-02
stop: 6
lines: [behind]
hideTitle: true
image: /diagrams/blog-checking-sources.jpg
imageAlt: A person at a wide desk compares an open book with a large drawing of a street, with stacks of reports around them.
llms: What the Commonway System corrected in December 2026 after rereading the sources behind 105 pattern pages. Gives real examples of errors found, what was not checked, how AI was used, and five habits for checking a citation yourself.
takeaways:
  - In December 2026 we reread the sources behind 105 of our pattern pages, and found mistakes.
  - Most weren’t made-up facts. They were real sources that said something a little different.
  - You can catch the same mistakes anywhere with five short questions.
transfers:
  - title: Report a problem
    href: /about/reporting/
    text: Found a claim that doesn’t match its source? Tell us.
  - title: AI Policy
    href: /about/ai-policy/
    text: How AI is used here, and who decides.
---

<script>
  import ClaimCard from '$lib/theme/components/blog/ClaimCard.svelte'
  import PostEnd from '$lib/theme/components/blog/PostEnd.svelte'
  import PostHead from '$lib/theme/components/blog/PostHead.svelte'
</script>

<PostHead fm={fm} />

One of our pages used to say that flashing crosswalk beacons work especially well on roads with several lanes, and gave a study to back it up.

The study was real. The link worked. But the study had found the opposite: on wider crossings, fewer drivers yielded.

Anyone who clicked the link and read far enough would have caught it. In December 2026, we did that for 105 of our own pages.

## What we did

We went through the pattern pages one source at a time. For each claim, the question was simple: does the source say this?

AI did much of that reading. It opened the documents, compared them with our sentences and listed the differences. Kevin Young, who writes this publication, made the decisions about what to change. Our [AI Policy](/about/ai-policy/) explains that split.

Then a second AI reader checked a sample of the new text, starting from the sources: about 63 claims from more than 20 of the rewritten pages. One was wrong and three were imprecise. All four are fixed.

## What we got wrong

Most of the mistakes were small, and nearly all had a real source attached. That’s what makes them easy to miss. Here are five. Would you have caught them?

<ClaimCard ask="The page cited" claim="A 2002 book, as the source for a boulevard in San Francisco." reply="What was wrong">

Octavia Boulevard opened in 2005. A book can’t describe a street that hasn’t been built yet. The page now cites the city’s own street plan.

</ClaimCard>

<ClaimCard ask="The page said" claim="A warning sign for low trucks at railroad crossings is required." reply="What was wrong">

The national manual says the sign “should” be used. In that book, “should” is advice and “shall” is an order. One word changed a recommendation into a law.

</ClaimCard>

<ClaimCard ask="The page said" claim="A Chicago study showed what painted bike symbols do to a street." reply="What was wrong">

The study compared whole areas of the city, not single streets. It’s still useful. It just can’t tell you what will happen on yours.

</ClaimCard>

<ClaimCard ask="The page said" claim="Crossings with an island have fewer crashes than unmarked ones." reply="What was wrong">

The number was right, and the comparison was wrong. The study compared them with *marked* crosswalks that had no island. Our own notes had doubted the number, so this one was wrong in two places.

</ClaimCard>

<ClaimCard ask="The handbook said" claim="A wildlife underpass should be at least 20 by 10 feet, or 7 by 4 meters." reply="What was wrong">

Seven meters is 23 feet, not 20, and four meters is 13. The source had converted its own numbers wrong, and a draft of ours copied it. Another table in the same handbook had the right ones. This one came from a later check, of new pages.

</ClaimCard>

We also found wrong section numbers on ten pages and wrong titles, authors or report numbers on six.

## What changed on the streets we describe

Some pages changed more than a footnote. Living Street and Alley had shown a 20 mph limit with “no exceptions.” They’re now designed for 10.

People and cars share the same space on those streets, so 20 was too fast. Festival Street went to 15 mph where there are no curbs.

Some claims simply left. One of our Retrofit pages said speeds on one-way streets were “roughly double” those on similar two-way streets. We couldn’t find that in the source, so it’s gone.

## What we couldn’t check

Some publishers block automated reading or ask for none, and we respect that. It covers parts of NACTO, AASHTO and the Federal Highway Administration’s newer site, and the Dutch institute CROW.

Some studies sit behind a paywall, so only the summary was read. Where that’s the case, the reference says so. And a check is only as good as the day it was done. Laws change, and links die.

There are surely mistakes left. That’s why every page has a way to report one.

## Five questions to ask any source

These work on us, on your city’s traffic study, and on the next confident post you read.

<div class="cw-ranked">

1. **Does it exist?** Open the link. Is it the same title, author and year?
2. **Does it say that?** Find the sentence or the table. A search for the number is usually quickest.
3. **Compared with what?** “40 percent fewer” means nothing until you know fewer than what.
4. **Who was studied, and where?** Seven sites in one country are a clue, not a law.
5. **Is it “must” or “should”?** In a manual, those are different words on purpose.

</div>

If you try this on one of our pages and something doesn’t match, [please tell us](/about/reporting/). The corrections go in the [Release History](/about/release-history/), where anyone can see them.

## Where to next

<PostEnd fm={fm} />
