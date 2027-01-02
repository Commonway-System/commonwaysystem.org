---
title: Pattern IDs
description: What each part of a Commonway System Pattern ID means, the ten Scale prefixes, and what the status badges mean.
date: 2026-09-01
llms: Explains the Commonway System Pattern ID format (PREFIX-CTXCODE-##), the ten Scale prefixes, and the Recommended, Situational / Discouraged, Avoid, and Descriptive status badges.
---

<script>
  import { Diagram, IdPill, RelatedMedia } from '$lib/theme/components'
  import * as diagrams from '$lib/data/guide-diagrams/pattern-ids'
  import SceneChoices from '$lib/theme/components/diagrams/SceneChoices.svelte'
</script>

<SceneChoices data={diagrams.opening} />

Every pattern in this guidebook carries a unique ID, shown in the header at the top of its page (its Pattern ID card) as described on the [How to Read a Pattern](/guide/how-to-read-a-pattern/) page. This page explains what each part of that ID means, why it's structured the way it is, and what the status badge next to it tells you.

<RelatedMedia id="/guide/pattern-ids/" />

## The ID format

Every pattern ID follows a fixed format:

**`[PREFIX]-[CTXCODE]-[##]`**

For example, `LOC-BBG-12`, with an optional trailing `(DENSITY)` suffix once more than one page exists for the same Typology at different density tiers.

<Diagram data={diagrams.idParts} />

<div class="cw-tiles">

- **PREFIX** encodes Scale, covered in full below.
- **CTXCODE** is a short mnemonic for the specific Typology. `BBG` stands for Bicycle Boulevard / Neighborhood Greenway, for example. `DEF` is reserved for each classification's baseline default entry.
- **[##]** is a two-digit number assigned once, in the order the pattern was added to the guidebook. It never changes later, even if the pattern's position in the Pattern Index does.

</div>

## Scale prefixes

PREFIX is where the ID encodes Scale, one of ten values:

| Prefix | Meaning | Scale |
|---|---|---|
| `NET` | Network | Network |
| `CDR` | Corridor | Corridor |
| `LOC` | Local | Segment/Intersection |
| `COL` | Collector | Segment/Intersection |
| `ART` | Arterial | Segment/Intersection |
| `FRE` | Freeway | Segment/Intersection |
| `TRN` | Transit | Segment/Intersection |
| `INT` | Intersections & Crossings | Segment/Intersection |
| `FAC` | Facility | Facility |
| `ELM` | Element | Element |

Network, Corridor, Facility, and Element each get one prefix. Segment/Intersection is the one Scale that divides further, into six. Four of them are the Functional Classifications (`LOC`, `COL`, `ART` and `FRE`), because a street's classification shapes its speed and who is planned for first. `INT` covers the places where streets meet or are crossed. `TRN` covers transit lines that run on their own way instead of in a street.

Transit that runs in a street keeps that street's prefix: `LOC-LTR-10`, `COL-CTR-05` and `ART-ATR-04`. [Freeway-scale Transit](/patterns/freeways/freeway-transit/) <IdPill id="FRE-FTR-04" /> was added before `TRN` existed. IDs never change, so it keeps its own and is listed in both groups.

See [Scale Hierarchy](/guide/scale-hierarchy/) for what each of the ten Scale prefixes actually covers, and [Street Types & Classifications](/guide/street-types/) for what each Functional Classification and Typology means in plain language.

## Status badges

Most patterns carry one status, shown as a small badge next to the ID in the header at the top of its page.

<div class="cw-tiles">

- **Recommended** is the quiet default, no color emphasis, since it's the unremarkable normal case.
- **Situational / Discouraged** reuses the amber warning color, meaning the pattern is real but fits only certain contexts.
- **Avoid** reuses the rose danger color, meaning the Commonway System actively recommends against it.
- **Descriptive** uses a cool slate-blue, meaning the pattern documents an existing condition rather than weighing a design choice, such as [Organic / Irregular](/patterns/network/organic-irregular/) <IdPill id="NET-ORG-04" />.

</div>

A few patterns carry two badges, each with a short label, because the answer depends on where or how they're used. A [Freeway](/patterns/freeways/default/) <IdPill id="FRE-DEF-01" /> is Recommended between cities and Situational / Discouraged in cities and built-up areas.

## How this connects to the rest of the guidebook

See [Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/) for a full worked example of a Pattern ID card in context, and the [Pattern Index](/patterns/) for every pattern currently in the guidebook.
