---
title: Brand Guide
description: The Commonway System's visual and editorial system, colors, typography, voice, illustration rules, citation format, and logo usage.
date: 2026-08-29
llms: The Commonway System's full visual and editorial system, colors, typography, voice and editorial rules, illustration rules, citation format, and logo usage.
---

<script>
  import sampleViewer from '$lib/data/street-configs/_demo'
  import { Button, Citation, ColorSwatch, ColorSymbolKey, DensityChip, EvidenceChip, ExampleCard, FormControlsPreview, GuideDiagram, IdPill, LogoPreview, ModalHierarchyRow, ModalHierarchySection, PageHeader, PatternIndexCard, PatternViewer, RetrofitIndexCard, SpeedLimitSection, SpeedModalHierarchyCard, TypeSample } from '$lib/theme/components'
</script>

The visual and editorial system behind the Commonway System: how it looks, how it's written, and how its evidence is presented. This page transcribes the working brand reference; treat the color values and rules below as the source of truth over anything in the publication's theme.

## Voice attributes

| The Commonway System's voice is...                                          | The Commonway System's voice is not...                                    |
| ------------------------------------------------------- | ----------------------------------------------------- |
| Plain-spoken and direct                                 | Chatty, cute, or padded                               |
| Evidence-led (claims trace to citations)                | Opinion-led or persuasive                             |
| Layered (plain language first, technical depth beneath) | Dumbed-down, or gatekept behind jargon                |
| Precise (specific numbers, named sources)               | Vague or hand-wavy                                    |
| Confident through sourcing                              | Confident through authority or credential-claiming    |
| Neutral and descriptive                                 | Salesy, urgent, or marketing-toned                    |
| Inclusive of total beginners                            | Exclusionary of experts who already know the material |

### Two kinds of page

The voice is the same everywhere. The structure depends on the page.

- **Guide and About pages are reader-first.** They open with a real case, then say why it matters to the reader, then explain. They answer the questions a skeptic would ask, and end with what the reader can do. They speak to the reader as "you."
- **Pattern and Retrofit pages are reference pages.** They follow their fixed structure, stay descriptive, and speak about the street, not to the reader.

The opening case on a reader-first page is always real and verified against primary sources. Never a composite or an invented scenario.

### The disagreement-phrasing pattern

Every place the Commonway System takes a position against, or beyond, conventional practice uses the same underlying shape: name the origin (an intentional baseline practice, or an emergent structural pattern), then close with a classification backed by specific evidence. A baseline source is never called "wrong," "outdated," or "flawed."

- **Opening A** (intentional practice): "[Baseline source] recommends/practices [X]."
- **Opening B** (emergent/structural): "[Pattern] emerges when [structural cause]."
- **Closer, always:** "The Commonway System classifies this as [Recommended, Situational / Discouraged, or Avoid], informed by [specific evidence source and finding]." Descriptive patterns describe without classifying, so they don't take this closer.

<ExampleCard label="Correct" tone="good">
NACTO's guidance allows Local street design speeds up to 25 mph in many contexts. The Commonway System sets a 20 mph hard maximum with no exceptions, informed by Dutch Sustainable Safety research linking pedestrian survival rates to impact speed.
</ExampleCard>

## Editorial standards

Sentence-level production rules, distinct from the voice attributes above.

- **Word-lite principle.** Say as little as possible while conveying as much meaning and nuance as possible. Every sentence gets tested for whether it can be shorter without losing precision.
- **Layered sentence complexity.** Plain-language passages use short, direct sentences with common words. Technical-layer passages, sitting just beneath, can carry longer sentences with precise technical terms and multiple citation badges. The two layers never mix mid-paragraph.

:::warning
No em-dashes, ever, anywhere in Commonway System content. This is a standing, non-negotiable rule. Use a comma for a brief interruption, a period to split into two sentences, a semicolon to connect related independent clauses, parentheses for a true aside, or a colon to introduce an explanation or list.
:::

- **Plain-language-first terminology.** The first time a technical term appears in a plain-language passage, it's introduced in accessible language before the formal term is used, not the reverse.
- **Base style.** *The Chicago Manual of Style*, 18th edition, with two house exceptions: the citation format below and the em-dash ban.
- **Self-reference.** The publication calls itself "the publication," "the guidebook," or "the system." Never "the guide," which means the Guide section.
- **Status labels.** Wherever statuses are explained, name all four: Recommended, Situational / Discouraged, Avoid, and Descriptive.
- **Sources by role.** Advocacy organizations are cited for what they argue, not as proof that it works. Regulation and research carry the proof. The evidence-tier chip on each reference shows which is which.

## Color system

### Base tokens

<div class="swatch-grid">
  <ColorSwatch hex="#141414" label="Ink" />
  <ColorSwatch hex="#FDFAF3" label="Paper" />
  <ColorSwatch hex="#00A896" label="Commonway teal" />
  <ColorSwatch hex="#3D3AAB" label="Deep indigo" />
  <ColorSwatch hex="#FF9F1C" label="Amber (reserved)" />
  <ColorSwatch hex="#B54708" label="Caution (site-only)" />
</div>

:::warning
Amber is reserved exclusively for the unsourced-claim flag and pattern-illustration highlighting. It never appears anywhere else in the system.
:::

Caution (`--cw-caution`, added October 21, 2026) is a site-only burnt orange for a choice the Commonway System discourages, such as a discouraged option in the Pattern viewer. It sits well away from amber in hue and is much darker, so it reads as a warning without borrowing the reserved color. It's `#B54708` in light mode and `#EF9254` in dark mode, with darker and lighter values in high contrast. For a choice that's highly discouraged, the site's danger red (`--cw-danger`, still a placeholder) takes its place.

### Evidence tiers (one hue, three depths)

Represents a strength gradient, not unrelated categories. Legal requirement is the strongest backing, precedent the weakest, so tiers separate by lightness and remain readable to red-green color blindness.

<div class="swatch-grid">
  <ColorSwatch hex="#005F52" label="Legal / regulatory" />
  <ColorSwatch hex="#00A896" label="Evidence-based" />
  <ColorSwatch hex="#7FDCCF" label="Precedent-based" />
</div>

**As rendered chips:**

<ExampleCard>
  <div class="demo-row">
    <EvidenceChip tier="legal" />
    <EvidenceChip tier="evidence" />
    <EvidenceChip tier="precedent" />
  </div>
</ExampleCard>

### Density tiers

The Commonway System design encodes density _within_ each Scale Hierarchy and Functional Classification's own 6-step ramp, not as a separate overlay. `DensityChip` deviates from that on purpose: pattern pages need to show "typical at" density tiers independent of any one classification (a card in the Pattern Index has no classification color context of its own until the page around it supplies one), so it uses its own independent neutral-tan ramp instead, lightest at Undeveloped and darkest at Core, deliberately distinct from both the amber accent and every classification color so it never gets confused with either system.

<div class="swatch-grid">
  <ColorSwatch hex="#EFE9DD" label="Undeveloped" />
  <ColorSwatch hex="#DCCDAF" label="Rural" />
  <ColorSwatch hex="#C3A97E" label="Suburban" />
  <ColorSwatch hex="#A3844F" label="Compact" />
  <ColorSwatch hex="#7C6238" label="Urban" />
  <ColorSwatch hex="#4A3A20" label="Core" />
</div>

**As rendered chips:**

<ExampleCard>
  <div class="demo-row">
    <DensityChip tier="Undeveloped" />
    <DensityChip tier="Rural" />
    <DensityChip tier="Suburban" />
    <DensityChip tier="Compact" />
    <DensityChip tier="Urban" />
    <DensityChip tier="Core" />
  </div>
</ExampleCard>

### Scale ramps

Every Scale prefix in the Pattern ID scheme gets its own 6-step tint/shade ramp across density tiers, lightest at Undeveloped, darkest at Core: ten ramps in total, one per prefix (Network, Corridor, Local, Collector, Arterial, Freeway, Transit, Intersections &amp; Crossings, Facility, Element). The first nine hues are placed in spectrum order matching Scale sequence (Network=red through Element=violet), chosen by simulating protanopia, deuteranopia, and tritanopia across candidate layouts and maximizing worst-case separation, then hand-adjusted for wider Local/Collector/Arterial separation specifically. Transit was added on January 1, 2027, in pink, which sits outside that order. Of the two gaps left on the color wheel, it tested better than orange in the same simulations and stays away from the reserved amber. The ramp color itself is aesthetic and for fast wayfinding, not the mechanism that makes classification colorblind-safe &mdash; a text label next to every colored element is what does that. Never color alone.

**Network**

<div class="swatch-grid">
  <ColorSwatch hex="#F7D5D4" label="Undeveloped" />
  <ColorSwatch hex="#EDA4A2" label="Rural" />
  <ColorSwatch hex="#E4726F" label="Suburban" />
  <ColorSwatch hex="#DA413C" label="Compact" />
  <ColorSwatch hex="#B62723" label="Urban" />
  <ColorSwatch hex="#841C19" label="Core" />
</div>

**Corridor**

<div class="swatch-grid">
  <ColorSwatch hex="#F7EFD4" label="Undeveloped" />
  <ColorSwatch hex="#EDDDA2" label="Rural" />
  <ColorSwatch hex="#E4CA6F" label="Suburban" />
  <ColorSwatch hex="#DAB73C" label="Compact" />
  <ColorSwatch hex="#B69623" label="Urban" />
  <ColorSwatch hex="#846C19" label="Core" />
</div>

**Local**

<div class="swatch-grid">
  <ColorSwatch hex="#EDF4D7" label="Undeveloped" />
  <ColorSwatch hex="#D8E8A7" label="Rural" />
  <ColorSwatch hex="#C3DB77" label="Suburban" />
  <ColorSwatch hex="#AFCE48" label="Compact" />
  <ColorSwatch hex="#8EAB2E" label="Urban" />
  <ColorSwatch hex="#677C21" label="Core" />
</div>

**Collector**

<div class="swatch-grid">
  <ColorSwatch hex="#DAF2D9" label="Undeveloped" />
  <ColorSwatch hex="#AFE3AC" label="Rural" />
  <ColorSwatch hex="#84D47E" label="Suburban" />
  <ColorSwatch hex="#58C551" label="Compact" />
  <ColorSwatch hex="#3DA336" label="Urban" />
  <ColorSwatch hex="#2C7627" label="Core" />
</div>

**Arterial**

<div class="swatch-grid">
  <ColorSwatch hex="#D7F4E6" label="Undeveloped" />
  <ColorSwatch hex="#A9E6C9" label="Rural" />
  <ColorSwatch hex="#7AD8AC" label="Suburban" />
  <ColorSwatch hex="#4BCB8F" label="Compact" />
  <ColorSwatch hex="#31A870" label="Urban" />
  <ColorSwatch hex="#237A51" label="Core" />
</div>

**Freeway**

<div class="swatch-grid">
  <ColorSwatch hex="#D8EBF3" label="Undeveloped" />
  <ColorSwatch hex="#ABD4E4" label="Rural" />
  <ColorSwatch hex="#7CBCD6" label="Suburban" />
  <ColorSwatch hex="#4FA4C7" label="Compact" />
  <ColorSwatch hex="#3484A5" label="Urban" />
  <ColorSwatch hex="#266077" label="Core" />
</div>

**Intersections &amp; Crossings**

<div class="swatch-grid">
  <ColorSwatch hex="#D7DDF4" label="Undeveloped" />
  <ColorSwatch hex="#A7B5E8" label="Rural" />
  <ColorSwatch hex="#778DDB" label="Suburban" />
  <ColorSwatch hex="#4865CE" label="Compact" />
  <ColorSwatch hex="#2E49AB" label="Urban" />
  <ColorSwatch hex="#21357C" label="Core" />
</div>

**Facility**

<div class="swatch-grid">
  <ColorSwatch hex="#E1D8F3" label="Undeveloped" />
  <ColorSwatch hex="#BDABE4" label="Rural" />
  <ColorSwatch hex="#997CD6" label="Suburban" />
  <ColorSwatch hex="#754FC7" label="Compact" />
  <ColorSwatch hex="#5834A5" label="Urban" />
  <ColorSwatch hex="#3F2677" label="Core" />
</div>

**Element**

<div class="swatch-grid">
  <ColorSwatch hex="#F3D6F5" label="Undeveloped" />
  <ColorSwatch hex="#E5A5EA" label="Rural" />
  <ColorSwatch hex="#D774DE" label="Suburban" />
  <ColorSwatch hex="#C943D3" label="Compact" />
  <ColorSwatch hex="#A629B0" label="Urban" />
  <ColorSwatch hex="#791E7F" label="Core" />
</div>

**Transit**

<div class="swatch-grid">
  <ColorSwatch hex="#F6D5E6" label="Undeveloped" />
  <ColorSwatch hex="#EBA3C7" label="Rural" />
  <ColorSwatch hex="#E071A8" label="Suburban" />
  <ColorSwatch hex="#D53F8A" label="Compact" />
  <ColorSwatch hex="#AB2669" label="Urban" />
  <ColorSwatch hex="#7D1C4D" label="Core" />
</div>

### Color symbols

An optional reading aid, switched on from the Display settings panel (Color symbols). A small cream tab with near-black symbols appears in the bottom-left corner of the colored image area on Pattern and Retrofit index cards, and beside the ID in the header of each Pattern and Retrofit Strategy page, so a reader who cannot tell two hues apart can still tell them apart. The symbols come from [ColorSym](https://colorsym.com), a free color-identification system by Chris Eastridge and Luis Francisco (symbols under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), used here unmodified). ColorSym has three primary symbols (red is a dot, yellow is a line, blue is a chevron), and its combined colors join their parents.

ColorSym has no symbol for yellow-green, teal, magenta, or pink, and five of this publication's hues fall between its colors. Those are drawn as two symbols joined by a slash, dominant hue first. This is an extra affordance for people who can use it, not the way classification is communicated: every colored element already carries a text label. The tab is decorative (hidden from screen readers), fixed cream and near-black in both themes so it clears contrast over any card color, and scales with text size.

<ColorSymbolKey />

## Typography

Fraunces (variable serif) for headings, Inter (variable sans) for body text. Both free, open-source, true variable fonts that hold up in print and web. Fraunces carries warmth and distinctiveness at display size; Inter stays clean and legible through dense technical passages.

<ExampleCard>
  <TypeSample token="--type-display" px={40} family="display" weight={600}>Commonway</TypeSample>
  <TypeSample token="--type-h1" px={28} family="display" weight={600}>Urban main street</TypeSample>
  <TypeSample token="--type-h2" px={20} family="display" weight={600}>Section header</TypeSample>
  <TypeSample token="--type-h3" px={16} family="display" weight={600}>Technical subhead</TypeSample>
  <TypeSample token="--type-body-lg" px={17} family="body" weight={400}>Pattern definition sentence</TypeSample>
  <TypeSample token="--type-body" px={14} family="body" weight={400}>Standard paragraph text</TypeSample>
  <TypeSample token="--type-meta" px={12} family="body" weight={600} uppercase tracking="0.05em">Pattern ID, classification labels</TypeSample>
  <TypeSample token="--type-micro" px={10} family="body" weight={600} uppercase tracking="0.04em">Citation badges, chips, flags</TypeSample>
</ExampleCard>

## Illustration & photography

Clean flat vector illustration, NACTO-inspired, warmed by human figures at true scale. Spot-color amber technique: context stays grayscale, the specific pattern being illustrated floods amber.

**The amber trigger rule.** Only the specific pattern a page is about floods amber. Adjacent patterns appearing in the same illustration for context stay grayscale, even if they're themselves named Commonway System Typologies with their own pages elsewhere. One page, one amber subject, no exceptions. The amber-flooded pattern occupies roughly 60 to 70 percent of the frame, with just enough grayscale context to make the relationship legible.

**Human figures.** Render in a fixed, neutral ink-based treatment regardless of what's flooding amber around them, since their job is scale and presence, not representing the pattern. Cap at 2 to 3 figures per illustration. Across the publication as a whole, figures should reflect a real range of ages and mobility.

**Sizing and aspect ratio by scale**

| Scale level        | Format                             |
| ------------------ | ---------------------------------- |
| Network / Corridor | Wide format (16:9 or wider)        |
| Segment            | Cross-section format (about 2.8:1) |
| Intersection       | Near-square or 4:3, plan-view      |
| Facility / Element | Smaller square detail insets       |

**Photography** is reserved for case-study and precedent documentation only (before/after material for a real corridor), never for core pattern definitions, which stay flat vector illustration.

## Components

### Pattern ID card

<ExampleCard>
  <PageHeader demo eyebrow="Patterns · Arterials" title="Urban main street" patternId="ART-UMS-09" status="recommended" accent="arterial" summary="An Urban main street is an Arterial typology combining retail frontage access with continuous pedestrian priority along both edges." />
</ExampleCard>

Since 2026.10.18 the ID card is the page header itself (`PageHeader.svelte`): a band tinted in the pattern's Scale/classification ramp, with the section and classification label, the ID and the status on the first line, then the title, then the page's one-sentence summary. The tint is the ramp's Undeveloped tier in light mode (a hand-picked dark tint in dark mode) and the top rule its Suburban tier (Compact in dark mode); the label text is a darkened Core tier in light mode and the Rural tier in dark mode, 6:1 or better on the tint in both. The ID itself always sits on a plain tag in ink, per the guide: "a constant identity mark distinct from classification color." Guide, About and other pages get the same band with just the label and title, in teal (indigo on About pages).

### Pattern Index card

<ExampleCard>
  <div class="pattern-index-grid">
    <PatternIndexCard href="/patterns/local-streets/default/" id="LOC-DEF-01" title="Default (Standard Local Street)" classification="local" />
    <PatternIndexCard href="/patterns/arterials/stroad/" id="ART-STD-05" title="Stroad (Commercial Arterial)" classification="arterial" status="avoid" image="/patterns/art-std-05-stroad-commercial-arterial.png" />
    <PatternIndexCard href="/patterns/arterials/one-way-street/" id="ART-OWS-06" title="One-Way Street" classification="arterial" status="situational" />
    <PatternIndexCard href="/patterns/intersections/roundabout/" id="INT-RAB-01" title="Roundabout (Single / Multi-Lane)" classification="intersections" image="/patterns/int-rab-01-roundabout-2.png" />
  </div>
</ExampleCard>

Used on the Pattern Index (`/patterns/`), one card per pattern, and on the homepage. The index builds its cards from each pattern page, so a title or rating is written in one place. There the card also carries the page's one-line description, cut to three lines. A List view shows the same card as a compact row: a small picture, the title, the ID, the rating and one line of text. The image area recolors per classification with a `mix-blend-mode: color` overlay (Suburban tier at rest, Core tier as the hover border, for every one of the ten Scale ramps). Every pattern has its own illustration, set with `image:` in that page's frontmatter (the card looks it up itself); a page without one falls back to a shared placeholder graphic, and the recolor works the same either way. The number circle restarts at 1 for each Functional Classification group and is always ink-fixed/paper-fixed regardless of theme, the same "constant identity mark" reasoning as the Pattern ID text. The status badge only appears for Situational and Avoid, and on a pattern with two ratings, which shows both; Recommended (the unremarkable default) gets no badge on a card, unlike its quiet pill on the full pattern page and in the List view, where rows are for comparing.

Above the cards, one colored chip per group shows how many patterns it holds and filters the page to that group. A chosen chip has an ink outline and a check mark, never a color change alone.

### Retrofit Strategy card

<ExampleCard>
  <PageHeader demo eyebrow="Retrofits · Corridor" title="Four-to-three lane road diet" patternId="RFT-CDR-01" accent="corridor" summary="Turns a four-lane road with no median into three lanes, one each way plus a center turn lane, and gives the freed width to other uses." />
</ExampleCard>

<ExampleCard>
  <PageHeader demo eyebrow="Retrofits · Intersection" title="Median U-Turn (MUT) retrofit" patternId="RFT-INT-02" accent="intersections" summary="Moves left turns away from the main intersection: drivers go past it or turn right first, then make a U-turn at a median opening downstream." />
</ExampleCard>

Same header as the pattern one above, minus the status badge: a Retrofit Strategy is never Recommended, Situational, or Avoid, it's either applicable to a given street or it isn't, and that judgment lives in each entry's own Applicability and thresholds section rather than a badge. In place of a Functional Classification, the label shows the strategy's Scale (Corridor, Intersection, or Network, matching the `RFT-SCALE-##` ID's own middle segment), and the band's color follows whichever Pattern classification is that scale's functional peer rather than an invented Retrofit-only palette: Intersection strategies use the real Intersections & Crossings ramp, Corridor and Network strategies use Patterns' own real corridor/network ramps, now that every Scale prefix has one (see the Scale ramps above). The ID text is always ink, same "constant identity mark" reasoning as the Pattern ID card.

### Content page structure

Added 2026.10.18 to make long pages easier to scan without changing their words. Each page takes an accent color from what it is (teal for the Guide and most pages, indigo for About, the classification or Scale ramp on Pattern and Retrofit Strategy pages), and a few recurring shapes are drawn in it:

- **Page header**: the tinted band with a section label above the title (see the ID card above). An opening line set entirely in italics joins it as a subtitle, and the first paragraph is set a little larger.
- **Section headings**: a short accent bar instead of a full-width rule.
- **Tables**: a rounded frame and a tinted header row.
- **Callouts**: an icon before the label and a stronger left edge.
- **Tiles**: a short list whose every item starts in bold.
- **Side-ruled paragraphs**: a run of paragraphs that each start in bold, such as options or answers to common questions; two of them sit side by side.
- **Blog lines** (2027.01.01): the Blog's four topics are drawn as transit lines, in teal, red, indigo and a warm gray. Each line always carries its letter and name, so color is never the only sign. These colors are used on the Blog only.
- **Field panels**: catalog fields like "What it is." and "Who controls it.", in one quiet panel with the labels in the accent color.
- **Ranked lists**: steps or a ranking, with large numerals.
- **Link cards**: Related patterns, Target patterns, Related retrofit strategies and Retrofit path options, one card per entry.
- **ID pills**: a Pattern or Retrofit Strategy ID written in prose, like <IdPill id="LOC-ALY-02" />, with a dot in its classification's color. The dot is decoration; the ID's prefix already names the classification.
- **Fact grid**: on Retrofit Strategy pages, Applicability and thresholds, Evidence and effectiveness, Getting it built, and Who can move this, as four cards with icons.
- **Context strip**: the "Typical at" density chips on a pattern page, with their note.
- **References**: a quiet tinted panel.

The accent's text color clears 6:1 on its tint in both themes, and colored bars and dots are decoration only. Simplified view turns these shapes back into plain headings, paragraphs and lists. The markup behind them is described in `CLAUDE.md`.

### Retrofit Strategy Index card

<ExampleCard>
  <div class="pattern-index-grid">
    <RetrofitIndexCard href="/retrofits/corridor/four-to-three-lane-road-diet/" id="RFT-CDR-01" title="Four-to-three lane road diet" scale="corridor" />
    <RetrofitIndexCard href="/retrofits/intersection/median-u-turn-mut-retrofit/" id="RFT-INT-02" title="Median U-Turn (MUT) retrofit" scale="intersection" />
    <RetrofitIndexCard href="/retrofits/network/superblock-retrofit/" id="RFT-NET-02" title="Superblock retrofit" scale="network" />
  </div>
</ExampleCard>

Used on the Retrofit Strategy Index (`/retrofits/`). It is the Pattern Index card in its scale's color, with the same description line, List view and colored chips. The index also filters by everyday problem, such as "Cars go too fast". Every Retrofit Strategy has its own illustration, set with `image:` in that page's frontmatter; a page without one falls back to the shared placeholder graphic. No status badge appears here either, for the same reason as the card above. The number circle restarts at 1 within each scale group, following the `RFT-SCALE-##` numbering directly, as on the Pattern Index card.

### Citation badge

<ExampleCard>
Corner radii should not exceed 15 ft (4.6 m) at the crossing edge.<Citation index={14} href="#" />
</ExampleCard>

### Unsourced-claim flag

<ExampleCard>
This sentence is a placeholder for a claim that has not been sourced yet.<Citation unsourced />
</ExampleCard>

### Speed & Modal Hierarchy card

<ExampleCard>
<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]} guideLink={false}>
Follows the Local Character Type's rule: 20 mph hard maximum, no exceptions.
</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
No override: this Typology follows the Local base order.
</ModalHierarchySection>
</SpeedModalHierarchyCard>
</ExampleCard>

<ExampleCard>
<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[40, 35, 30]} stacked guideLink={false}>
Follows the Arterial density-tiered baseline for its typical Compact, Urban, and Core contexts.
</SpeedLimitSection>
<ModalHierarchySection classification="arterial" rows={[{ tiers: ['transit', 'pedestrian', 'bicycle', 'vehicle', 'freight'] }]}>
Follows the Arterial base order without an override.
</ModalHierarchySection>
</SpeedModalHierarchyCard>
</ExampleCard>

Every Local, Collector, and Arterial pattern that allows automobiles carries this card, split into Section A (Design Speed & Speed Limit) and Section B (Modal Hierarchy). Section A shows one MUTCD-style speed-limit sign per applicable speed, paired with a line stating whether the pattern inherits its Character Type's rule as written or carries a documented override, and a link to [Design Speed & Speed Limits](/guide/design-speed/). Section B shows a row of [Modal Hierarchy pills](#modal-hierarchy-pills), described in its own entry below.

Five named layout variations:

- **Local / Collector.** Signs and description run side by side, as in the first example above.
- **Arterial.** Signs stack above the description instead, as in the second example above, needed once a pattern can carry more than two signs at once (up to five, one per density tier).
- **Speed-only** ([Stroad](/patterns/arterials/stroad/)). Section A's signs with no Section B pill row at all, since Stroad is an explicit Avoid pattern with no ranked hierarchy to show.
- **Modal-Hierarchy-only** (patterns that exclude automobiles entirely, [Shared-Use Path](/patterns/local-streets/shared-use-path/) and [Bike Highway](/patterns/collectors/bike-highway/) among them). Section B with no Section A at all, since Design Speed & Speed Limits has nothing to say about a street with no cars on it.
- **Time-conditional** ([Festival Street](/patterns/local-streets/festival-street/), [School Street](/patterns/local-streets/school-street/)). Two labeled pill rows inside one Section B, since each pattern's modal hierarchy changes by time of day.

### Modal hierarchy pills

<ExampleCard>
<ModalHierarchyRow tiers={['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight']} classification="local"></ModalHierarchyRow>
<ModalHierarchyRow tiers={[['pedestrian', 'bicycle']]} classification="collector"></ModalHierarchyRow>
</ExampleCard>

A reusable component in its own right, not just a piece of the card above. Each pill pairs a small icon with the mode's name, one pill per mode across five modes: Pedestrian, Bicycle, Transit, Vehicle, and Freight.

Background color is the pattern's own Functional Classification color, the same representative token the classification dot on an ID pill uses (see Content page structure below), not a fixed "Core tier" value: it's whichever tier of that classification's ramp the publication's `--cw-local`/`--cw-collector`/`--cw-arterial` tokens already point to (see the Pattern ID card entry above and `tokens.css`'s own comments), which differs by classification and shifts again between light and dark mode. Text and icon color is whichever of `#FFFFFF` or `#000000` clears contrast against that background by the larger margin, computed per classification and per theme rather than fixed to one value across all three, with one documented exception for Arterial; see Accessibility notes below.

Two pills separated by a ">" means the left one strictly outranks the right, the first example row above. Two pills separated by an "=" means they're explicitly tied at the same rank, the second example row above, a real case on [Shared-Use Path](/patterns/local-streets/shared-use-path/) and [Multi-Use Trail / Greenway](/patterns/collectors/multi-use-trail-greenway/), where Pedestrian and Bicycle share top priority with no ranking between them.

### Guide diagram

<ExampleCard>
<GuideDiagram src="/diagrams/density-tier-diagram.png" alt="Commonway System density tiers diagram showing six levels of development from Undeveloped to Core." width={1280} height={720} caption="Illustration inspired by FDOT, generated by Gemini." />
</ExampleCard>

Used for the full-width topic diagrams on Guide pages (currently Density Tiers, Design Speed & Speed Limits, Induced Demand, and Scale Hierarchy), one per page, placed as the first element right after the page's own `<script>` block. Smaller diagrams sit further down the page, beside the text they explain, and add to that text instead of replacing it: cards, steps, scales, bars, and ones with buttons that show a different answer for each choice. Their words are real text, so they can be searched, enlarged and read aloud, and every answer is on the text-only page. Same rounded-corner/hairline-border/shadow treatment as any other standalone content image on the publication, reproduced in this component's own styles for the captioned case above, since the image is no longer a direct child of the page's content column once it's wrapped for a caption.

Five props beyond the required `src`/`alt`, all optional and independent of each other. `width`/`height` set the image's real pixel dimensions as HTML attributes, not just CSS, so the browser can reserve the correct layout space before a lazy-loaded image actually finishes downloading, instead of leaving a gap or reflowing the page once it lands. `aspectRatio` is a fallback for when only the ratio is known, not the exact pixel size. `caption` adds a line of visible text under the image, shown above, inside a real `<figure>`/`<figcaption>` pair, semantics an assistive technology already understands with no extra ARIA needed. Caption is deliberately kept distinct from alt text: alt describes what the image shows, for someone who can't see it; caption is visible context or attribution for everyone, the generation credit in the example above rather than a restatement of the image's content. A diagram lazy-loads (`loading="lazy"`) unless `priority` is set, so one below the fold costs nothing until a reader scrolls to it. The four Guide diagrams sit at the very top of their pages, so they set `priority`, which loads them eagerly with `fetchpriority="high"` instead: lazy-loading an image that's on screen from the start only delays it. Any image under `/diagrams/` is also served through `srcset` as 768 and 1280 px WebP copies (about a fifth of the PNG's size), made by `pnpm run thumbs`. Omit all four optional props for a bare, unsized `<img>`, the same shape these diagrams originally shipped with before width/height/caption support existed.

### Pattern viewer

<ExampleCard>
<PatternViewer data={sampleViewer} title="Sample street" classification="local" demo />
</ExampleCard>

Sits right after the page header and its summary on every pattern page (and on Retrofit Strategy pages, as "Before and after"), in the same rounded, hairline-bordered card shell as the components above. The example is a made-up sample street. A control row holds one tab per view and an Expand button that opens a full-screen view; with a single view, a plain label replaces the tabs. The cross-section takes its own height from its width (the sky and objects at the street's true scale, then the dimension rows, the band and the top-down slice), using container query units so the page reserves the right space before the drawing lays itself out; other views are 16:9 once the card is wider than 560px and square below that. Both are measured on the card itself rather than the screen, since the content column is narrower than the screen and the reader's Text size setting doesn't move screen breakpoints. Full view fits the drawing to the screen.

Configurations are one row of radio buttons that fills the width of its column, in a fixed order (Federal / State minimum, NACTO, Complete Streets, Commonway System), the chosen one filled in `--cw-primary`, the Commonway rung in semibold. The buttons between two rungs are chevrons, joined by a 1px line, so each step reads as "better than" the one before. Dutch practice sits apart in its own box after a 3px gap, with straight edges on both sides of the gap, because it's a different system shown for comparison rather than a further step. Where the full names don't fit (the full view's side panel, a phone) the row switches to short ones (Base, Complete, Commonway); only where even those don't fit, as with five buttons on a phone, does the text drop one step, to 13px, at a larger Text size Dutch practice moves to a line of its own, and at the largest sizes the rungs break evenly over two lines, two to a line, each line ending square. How readers use the layers is explained on [How to Read a Pattern](/guide/how-to-read-a-pattern/#the-pattern-viewer).

Choices within a configuration (on-street parking, bike lanes) are a row of buttons each, and the pattern's data can rate each option. A preferred option carries a check mark. A discouraged one carries a warning triangle, turns caution orange when chosen, and shows a short note under the buttons saying why, in caution orange, ending with a link to the design note that explains it. A highly discouraged one carries a solid stop-sign octagon, turns red when chosen, and its note is red and semibold. The icon's shape, a hidden word for screen readers ("discouraged") and the note all carry the rating, so color is never the only signal.

The drawings are built from each pattern's data, not hand-drawn, in an illustrated style of their own. The first version, approved October 17, 2026, used full-color people, glossy cars and rounded trees. On November 11, 2026 it was replaced by three drawing styles that readers choose between with the Style control in the viewer's Drawing controls, next to Units: Muted render (the default), Drafting ink and Two-ink print. All three come from the same drawing and change only through color and texture, so a street has the same shapes in each. The cross-section is a cut through the ground (soil, gravel base, concrete curbs, tree pits) under a sky, with the frontage past the property lines drawn as lawn, buildings, a parking lot or open land. Under it sit three rows of architectural dimensions (each strip, curb to curb, right of way) and a zone band saying who each strip is for, then a top-down slice of the same street with every strip under its column. Since December 30, 2026 an intersection is drawn from above, with its crossing distances, corners and setbacks labeled, numbered arrows for a route through it, and a zigzag where distance is left out; an underpass or overpass also has a side view of its climbs. Both use the same three styles. People, cyclists, vehicles, trees and street furniture are drawn at true scale; each is seeded from its strip, so a street looks the same on every visit and every rung. The range runs across ages and mobility: a wheelchair user appears in every drawing that has a sidewalk, alongside an older walker with a cane, a parent with a stroller, a child holding a hand, a dog walker and a runner.

- **Muted render** is quiet full color. People and riders are silhouettes in a few gray tones, vehicles are plain muted shapes, and each tree is one soft, see-through crown on a trunk with branches. Every surface keeps its own color: bike lanes are painted green, as NACTO recommends, transit lanes red, center lines yellow, with brick and pavers in their own tones. Clouds appear in this style only.
- **Drafting ink** is an architect's section drawing: ink line on paper, the cut ground filled solid, tree pits hatched, trees and vehicles outlined, people as solid ink silhouettes. It uses one color, teal, kept for bike lanes. Surfaces that differ by hue in Muted render differ by hatch, stipple or line here.
- **Two-ink print** is a screen-print look in the brand's two greens (`#005f52` and `#00a896`) on paper, shaded with halftone dots, the texture of the homepage hero. Surfaces differ by how dense the pattern is.

How these styles relate to the Illustration & photography rules above, checked only against what that section says: the people are now silhouettes (gray in Muted render, solid ink in the other two) rather than full color, which is nearer the rule that figures get a fixed, neutral, ink-based treatment. A drawing can still show more than three of them, and Muted render's context is not grayscale, so the viewer still departs from the figure cap and the grayscale-context rule. Those rules still govern the hand-drawn pattern illustrations. This page makes no claim that the viewer meets the rest of that section.

The Style choice is a reader preference like Units: it's kept in the browser only, applies to every viewer on the site including the homepage drawings, is applied before the page first paints, and is never written to the URL. Colors are site-only tokens (`--pvx-*` in `viewer.css`, with people, vehicles and furniture in `viewer-figures.css`). Each style has its own light and dark values, chosen directly, so the drawings are no longer dimmed in dark mode; high-contrast and forced-colors values are kept. Color is never the only signal, in any style: every strip is named in the dimension row, and the zone band carries words (shortened, or dropped where a strip is too narrow, with the strip's name above still saying what it is). In Drafting ink and Two-ink print a red transit lane or cycle track is told apart by pattern alone in the top-down views, and by its label in the cross-section. Simplified view replaces the illustrations with plain outline symbols drawn from the same placements, in every style. Amber marks only what changed from the layer below, which keeps it inside the Brand Guide's rule that amber is reserved for pattern highlighting: an outline plus a numbered amber badge, and the same number in the "What changed" list under the drawing.

A pattern without drawn views shows its frontmatter illustration as an Overview, or the shared placeholder tinted with the pattern's classification color (the Pattern Index card's recolor), captioned "Illustration in progress".

## Buttons, links & forms

The interactive-site build needs these regardless of how sparingly the publication itself uses them, since search, filtering, and the eventual interactive Guide diagnostic tool all depend on real form controls. The publication does not have production `<button>`/`<select>` styling wired up as reusable components yet, but these previews use the same `tokens.css` values everything else on the publication does.

### Buttons

<ExampleCard>
  <div class="demo-row">
    <Button variant="primary">Primary action</Button>
    <Button variant="secondary">Secondary action</Button>
    <Button variant="dark">Dark / high-emphasis</Button>
    <Button variant="disabled">Disabled</Button>
  </div>
</ExampleCard>

Primary uses the signature teal fill with ink text, not paper text. Paper-on-teal only reaches 2.86:1 contrast and fails; ink-on-teal reaches 6.18:1. At most one primary button per view; everything else is secondary or dark.

### Hyperlinks

<ExampleCard>
Read more about the <a href="https://www.fhwa.dot.gov/" target="_blank" rel="nofollow noopener noreferrer">FHWA self-enforcing roadway framework<span class="cw-external-indicator"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg><span class="cw-sr-only"> (opens in new tab)</span></span></a>, or see the <a href="/about/brand-guide/#citation-format">full citation format</a> for this pattern. Toggle dark mode to see the link color switch, and note the small "opens in new tab" icon this publication adds to every outbound link automatically.
</ExampleCard>

Links use indigo, not teal, since teal is already committed to citations and evidence tiers. Underlined always, not just on hover, since this is a reference work first and a marketing publication second. This example uses the publication's real `--cw-link` token, which reflects both modes correctly.

<div class="swatch-grid">
  <ColorSwatch hex="#3D3AAB" label="Link, light mode" />
  <ColorSwatch hex="#A79EFF" label="Link, dark mode" />
</div>

The working draft's original indigo (`#3D3AAB`) reaches 8.28:1 contrast on light paper, but only 2.1:1 on a dark background, well below the 4.5:1 WCAG AA minimum. The dark-mode value is the same indigo/violet hue lightened, not a different color, and reaches 7.89:1 on dark paper. Dark mode isn't part of the original working draft; this pairing is a publication-only addition, documented here since it's now the real token every hyperlink in the guidebook uses.

### Form controls

<ExampleCard>
  <FormControlsPreview />
</ExampleCard>

Focus state on text inputs and selects uses a teal outline ring, not a color change on the border alone, so keyboard navigation stays visible against every classification color context.

## Citation format

The house citation format is modeled on agency-reference conventions: source name, year, title, publisher (when distinct from the source), and URL. Entries are numbered in order of first appearance on the page, matching their inline badges. A source cited more than once keeps one number. Every entry carries an evidence-tier chip: Legal / regulatory, Evidence-based, or Precedent-based. A claim confirmed only through a secondary source carries the ⚠ unsourced flag and a note naming what was read instead.

**Link maintenance**

| Link state | Handling                                                                                                    |
| ---------- | ----------------------------------------------------------------------------------------------------------- |
| Live       | URL shown as-is, with a last-checked date in the metadata line                                              |
| Redirected | Updated to the new URL, original URL noted, with the date the redirect was found                            |
| Dead       | Original URL retained, paired with an archive.org snapshot link, dated to when the page was last known live |

One citation, one purpose.

## SEO / AEO / GEO strategy

Google's own guidance treats generative AI search optimization as fundamentally the same discipline as SEO, rooted in the same core ranking and quality systems, and explicitly debunks several tactics marketed as "GEO best practices" (llms.txt for Google specifically, content "chunking," and structured data as a requirement rather than a nice-to-have). What actually drives visibility, per Google's guidance, is unique point-of-view content and non-commodity material with genuine expert insight, organized into clear sections with real navigational headings, which is exactly what the Commonway System already is by design.

**What the Commonway System does:**

- Lets the plain-language layer at the top of each pattern entry function as a natural, self-contained answer block.
- URL structure mirrors the Pattern ID system (e.g. `/patterns/art-ums-07`).
- Uses structured data (`DefinedTerm` or `Article` schema, `dateModified` tied to CalVer) for genuine rich-result eligibility, not because AI visibility requires it.
- Keeps entity clarity through the Functional Classification / Street Typology terminology discipline: consistent, unambiguous naming.
- Treats the citation system as a genuine GEO asset, not a performance of one. It exists for credibility reasons first.
- Surfaces CalVer versioning visibly on every page as a real freshness signal.

**What the Commonway System skips:** llms.txt treated as load-bearing for Google specifically, content chunking as an optimization tactic, and structured data treated as a hard requirement rather than a nice-to-have.

## Accessibility notes

A contrast issue was caught and fixed during design: the citation badge and Evidence-based chip originally used `#003D35` text on `#00A896`, a 4.10:1 contrast ratio, below the 4.5:1 WCAG AA requirement for text at that size. Corrected to `#002D27`, reaching 5.01:1 (the value used by the evidence chips above).

| Pairing                                      | Ratio   | Status |
| -------------------------------------------- | ------- | ------ |
| Citation badge (corrected)                   | 5.01:1  | Pass   |
| Precedent-based chip                         | 7.59:1  | Pass   |
| Legal/regulatory chip                        | 6.41:1  | Pass   |
| Pattern ID / metadata label                  | 5.04:1  | Pass   |
| Unsourced-claim flag                         | 8.97:1  | Pass   |
| Body text on paper                           | 17.67:1 | Pass   |
| Modal hierarchy pill, Local (light mode)     | 4.69:1  | Pass   |
| Modal hierarchy pill, Local (dark mode)      | 8.01:1  | Pass   |
| Modal hierarchy pill, Collector (light mode) | 5.63:1  | Pass   |
| Modal hierarchy pill, Collector (dark mode)  | 6.49:1  | Pass   |
| Modal hierarchy pill, Arterial (light mode)  | 5.28:1  | Pass   |
| Modal hierarchy pill, Arterial (dark mode)   | 6.97:1  | Pass   |
| Pattern viewer change badge (ink on amber)   | 8.97:1  | Pass   |
| Pattern viewer change outline (amber on light paper) | 1.97:1 | Not the only signal |
| Pattern viewer zone band, Pedestrian, Muted / Ink / Print (light / dark) | 9.40:1 / 6.41:1, 16.70:1 / 14.51:1, 12.54:1 / 15.28:1 | Pass |
| Pattern viewer zone band, Bicycle, Muted / Ink / Print (light / dark) | 8.28:1 / 5.96:1, 13.63:1 / 9.02:1, 5.57:1 / 5.57:1 | Pass |
| Pattern viewer zone band, Transit, Muted / Ink / Print (light / dark) | 8.65:1 / 6.19:1, 11.66:1 / 9.40:1, 4.78:1 / 8.20:1 | Pass |
| Pattern viewer zone band, Vehicle, Muted / Ink / Print (light / dark) | 6.83:1 / 5.43:1, 13.98:1 / 11.53:1, 7.30:1 / 6.31:1 | Pass |
| Pattern viewer Two-ink print bike symbols and markings on a bike lane, dark ink on teal (light / dark) | 4.38:1 / 5.89:1 | Pass |
| Pattern viewer discouraged choice, paper on caution (light / dark) | 5.21:1 / 7.82:1 | Pass |
| Pattern viewer discouraged note, caution text (light / dark) | 5.43:1 / 7.05:1 | Pass |
| Pattern viewer highly discouraged choice, paper on danger (light / dark) | 7.17:1 / 6.91:1 | Pass |
| Pattern viewer highly discouraged note, danger text (light / dark) | 7.47:1 / 6.24:1 | Pass |

The Pattern viewer's amber change outline is below the 3:1 non-text minimum on light paper, so it never carries meaning alone: every outlined change also gets a numbered badge with a dark ring (8.97:1) and the same number in a written "What changed" list. In dark mode the outline itself reaches 8.97:1. The Pattern viewer's zone band ratios above are the text on its fill for each of the three drawing styles, computed from the palette values in `viewer.css`. In Two-ink print, paint on a teal bike lane (the bike symbol, its arrow, a two-way lane's center dots and a conflict marking's edge dots) is drawn in the dark ink, because the paper color used for paint on the road reaches only 2.86:1 on teal in light mode and 2.36:1 in dark.

The ten Scale ramps (see above) are simulated against protanopia, deuteranopia, and tritanopia as part of choosing each hue, maximizing worst-case separation across the palette rather than checking colors one at a time after the fact. Per the site owner: this separation is a wayfinding/aesthetic concern for this palette, not the mechanism that makes classification colorblind-safe, since a text label always accompanies every colored element on the publication.

**The Modal hierarchy pill's old Arterial exception no longer applies.** Before the 2026.09.23 recolor, Arterial's previous yellow-green hue failed 4.5:1 with both black and white text, and white was kept anyway (3.57:1 light, 2.32:1 dark) with a dark text-shadow glow standing in for the missing margin, a real, flagged exception at the time. The new Arterial hue clears 4.5:1 cleanly both ways in both themes (table above), so the glow hack was removed along with it &mdash; nothing to flag here now.

A separate legibility issue surfaced after the contrast fix above: the citation badge and unsourced-claim flag pass their contrast ratios at the working draft's `--type-micro` size (10px), but a numeral at 10px in a tight colored pill was hard to actually read, a real-world legibility problem the contrast ratio alone doesn't catch. Both now render at 12px, semibold, independent of the type scale documented above. Contrast is unaffected, this is a size correction, not a color one.

## Logo & wordmark

The Commonway System mark is a set of flowing ribbon shapes rendered in a warm red-to-amber gradient, paired with the wordmark "Commonway System." This is the finalized, production logo system, delivered as clean vector art with a complete set of variants for light and dark contexts.

Two explicit exceptions to the rest of this guide, scoped to the logo only:

- **Gradient.** The red-to-amber gradient exists nowhere else in the Commonway System. Every other use of color in this guide, illustrations, UI components, classification ramps, stays flat, no gradients. The logo is the sole exception.
- **Typography.** "Commonway" is set in Fraunces Bold (700), heavier than the SemiBold (600) used for headings throughout the rest of the system. "SYSTEM" is set in Inter Light (300) with extended letter-spacing. Neither weight should be replicated in body headings, card titles, or any other heading context.

### Full lockup, standard use

<div class="logo-grid">
  <LogoPreview src="/logos/full-logo-dark-variation-commonway-for-light-backgrounds.svg" background="light" label="Dark variation, on light" />
  <LogoPreview src="/logos/full-logo-light-variation-commonway-for-dark-backgrounds.svg" background="dark" label="Light variation, on dark" />
</div>

This is what the publication itself uses in its navbar, switching automatically with the reader's light/dark mode.

### Full lockup, muted / watermark use only

<div class="logo-grid">
  <LogoPreview src="/logos/full-logo-light-variation-commonway-for-light-backgrounds.svg" background="light" label="Light variation, on light" />
  <LogoPreview src="/logos/full-logo-dark-variation-commonway-for-dark-backgrounds.svg" background="dark" label="Dark variation, on dark" />
</div>

### Square lockup

<div class="logo-grid">
  <LogoPreview src="/logos/square-logo-dark-variation-commonway-for-light-backgrounds.svg" background="light" label="Dark variation, on light" />
  <LogoPreview src="/logos/square-logo-light-variation-commonway-for-dark-backgrounds.svg" background="dark" label="Light variation, on dark" />
  <LogoPreview src="/logos/square-logo-light-variation-commonway-for-light-backgrounds.svg" background="light" label="Light variation, on light (muted)" />
  <LogoPreview src="/logos/square-logo-dark-variation-commonway-for-dark-backgrounds.svg" background="dark" label="Dark variation, on dark (muted)" />
</div>

### Icon only, no wordmark

<div class="logo-grid">
  <LogoPreview src="/logos/logo-dark-no-text.svg" background="light" label="For light backgrounds" />
  <LogoPreview src="/logos/logo-light-no-text.svg" background="dark" label="For dark backgrounds" />
</div>

All logo variants ship in `static/logos/`, including the muted/watermark pairs, even where only the standard pair is used live on the publication today.
