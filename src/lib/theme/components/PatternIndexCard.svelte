<script lang="ts">
  import { page } from '$app/state'
  import { thumbUrl } from '$lib/thumbs.js'
  import StatusBadge from './StatusBadge.svelte'
  import StatusRatings from './StatusRatings.svelte'

  type Classification = 'network' | 'corridor' | 'local' | 'collector' | 'arterial' | 'freeway' | 'transit' | 'intersections' | 'facility' | 'element'
  type Status = 'situational' | 'avoid' | 'descriptive'

  interface Props {
    href: string
    /** e.g. "LOC-BBG-12" */
    id: string
    title: string
    classification: Classification
    /**
     * Omit for Recommended (the unremarkable default, no badge at all here,
     * unlike the Pattern ID card's own quiet "Recommended" pill). As of
     * 2026.09.02, Intersections & Crossings entries carry a status too
     * (as on the pattern pages' ID row) - this prop applies to them the same as
     * any other classification now.
     */
    status?: Status
    /** Two labeled ratings instead of one `status`; same values as the page's `ratings:` frontmatter. */
    ratings?: { status: Status | 'recommended', where: string }[]
    /**
     * Override for the card's illustration. Normally OMIT this: the image
     * comes from the target page's own `image:` frontmatter (looked up by
     * `href` from `page.data.pageImages`, which patterns/+page.server.ts
     * supplies), so an image is added in exactly one place. With neither,
     * the card shows the shared placeholder graphic (pattern-placeholder.svg);
     * the mix-blend-mode recolor below works the same either way.
     */
    image?: string
    /** The numbered circle (the ID's own number within its section); off outside the Pattern Index, where neighbors come from different sections. */
    showNumber?: boolean
    /** One plain line on what it is (index pages only), cut short on screen when it's long. */
    description?: string
    /** A compact row instead of a picture card: small picture, title, ID, rating and one line. */
    row?: boolean
    /** Recommended carries no badge on a card; a row says so, since a list is for comparing. */
    recommended?: boolean
  }

  const { href, id, title, classification, status, ratings, image, showNumber = true, description, row = false, recommended = false }: Props = $props()

  // With a description, the whole card would be one very long link name. Name
  // the link by its title, ID and rating, and give the rest as a description.
  const uid = $props.id()

  const source = $derived(image ?? (page.data.pageImages?.[href] as string | undefined))
  // The 480px copy (pnpm run thumbs); placeholder when the page has no image.
  const src = $derived(source ? thumbUrl(source, row ? 160 : 480) : '/patterns/pattern-placeholder.svg')

  // Falls back to the full-size original if the small copy is missing (a
  // forgotten `pnpm run thumbs`; the build warns about it too).
  function useOriginal(event: Event) {
    const img = event.currentTarget as HTMLImageElement
    if (source && !img.dataset.original) {
      img.dataset.original = 'true'
      img.src = source
    }
  }


  // The trailing number in the Pattern ID, leading zero stripped. Doubles
  // as the per-classification counter the number circle needs for free:
  // each classification's own numeric suffix already restarts at 01 (see
  // the Pattern ID scheme in CLAUDE.md), so no separate counter prop is
  // needed here.
  const number = $derived(Number(id.split('-').pop()))
</script>

<a class="pic" class:pic--row={row} {href} data-classification={classification} aria-labelledby={description ? `${uid}-title ${uid}-meta` : undefined} aria-describedby={description ? `${uid}-desc` : undefined}>
  <div class="pic__image">
    <img {src} alt="" loading="lazy" decoding="async" onerror={useOriginal} />
    <div class="pic__overlay"></div>
    {#if showNumber && !row}
      <span class="pic__number">{number}</span>
    {/if}
  </div>
  <div class="pic__body">
    <h3 class="pic__title" id={description ? `${uid}-title` : undefined}>{title}</h3>
    {#if description}
      <p class="pic__desc" id="{uid}-desc">{description}</p>
    {/if}
    <div class="pic__meta" id={description ? `${uid}-meta` : undefined}>
      <code class="pic__id" translate="no">{id}</code>
      {#if ratings}
        <StatusRatings {ratings} />
      {:else if status}
        <StatusBadge {status} />
      {:else if row && recommended}
        <StatusBadge status="recommended" />
      {/if}
    </div>
  </div>
</a>

<style>
  /* Same overlay-tier and hover-border-tier reasoning as the former PatternCard's
     (removed 2026.10.20) left-edge accent (see tokens.css): Core is the darkest step in each
     6-tier ramp, so it's what a thin colored line clears the 3:1
     UI-component contrast minimum with regardless of classification.
     Suburban (the ramp's midpoint) is deliberately one step lighter for
     the image overlay, a resting-state tint rather than a UI-contrast
     requirement, since it's blended over art, not read as text or a line.
     Intersections & Crossings now has its own site-only ramp too (see
     tokens.css), built from the same base color the old gray/primary
     fallback used to stand in for. */
  .pic[data-classification='local'] {
    --pic-overlay: var(--cw-local-suburban);
    --pic-hover-border: var(--cw-local-core);
  }
  .pic[data-classification='collector'] {
    --pic-overlay: var(--cw-collector-suburban);
    --pic-hover-border: var(--cw-collector-core);
  }
  .pic[data-classification='arterial'] {
    --pic-overlay: var(--cw-arterial-suburban);
    --pic-hover-border: var(--cw-arterial-core);
  }
  .pic[data-classification='freeway'] {
    --pic-overlay: var(--cw-freeway-suburban);
    --pic-hover-border: var(--cw-freeway-core);
  }
  .pic[data-classification='transit'] {
    --pic-overlay: var(--cw-transit-suburban);
    --pic-hover-border: var(--cw-transit-core);
  }
  .pic[data-classification='intersections'] {
    --pic-overlay: var(--cw-intersections-suburban);
    --pic-hover-border: var(--cw-intersections-core);
  }
  .pic[data-classification='network'] {
    --pic-overlay: var(--cw-network-suburban);
    --pic-hover-border: var(--cw-network-core);
  }
  .pic[data-classification='corridor'] {
    --pic-overlay: var(--cw-corridor-suburban);
    --pic-hover-border: var(--cw-corridor-core);
  }
  .pic[data-classification='facility'] {
    --pic-overlay: var(--cw-facility-suburban);
    --pic-hover-border: var(--cw-facility-core);
  }
  .pic[data-classification='element'] {
    --pic-overlay: var(--cw-element-suburban);
    --pic-hover-border: var(--cw-element-core);
  }

  /* Border/radius/shadow/lift treatment shared with the site's other cards
     (Retrofit and Media cards), one card style sitewide rather than a
     competing one. */
  .pic {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    border-radius: var(--cw-radius-lg);
    border: 1px solid var(--cw-hairline);
    background: var(--cw-paper-raised);
    text-decoration: none;
    color: inherit;
    box-shadow: 0 1px 2px rgba(20, 20, 20, 0.04);
    transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
  }

  .pic:hover {
    border-color: var(--pic-hover-border);
    box-shadow: 0 10px 24px -12px rgba(20, 20, 20, 0.28);
    transform: translateY(-2px);
  }

  .pic__image {
    position: relative;
    aspect-ratio: 4 / 3;
  }

  .pic__image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    /* Real illustrations are mostly-white line art (by design, see
       pattern-placeholder.svg's own light background too), and white has
       nowhere to go under mix-blend-mode: color below, it stays
       near-white regardless of the overlay's hue, reading as washed out.
       A flat brightness cut before the blend darkens that white just
       enough to actually pick up the overlay tint. */
    filter: brightness(90%);
  }

  /* mix-blend-mode: color takes the overlay's hue/saturation and the base
     image's own luminosity, recoloring the placeholder entirely while
     still letting its light/dark shape show through. Same mechanism will
     work unchanged once pattern-placeholder.svg is replaced by a real
     per-pattern illustration, only the <img src> needs to change later. */
  .pic__overlay {
    position: absolute;
    inset: 0;
    background: var(--pic-overlay);
    mix-blend-mode: color;
  }

  .pic__number {
    position: absolute;
    top: 12px;
    left: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    font-family: var(--cw-font-display);
    font-weight: 700;
    font-size: 0.95rem;
    /* -fixed tokens, not --cw-ink/--cw-paper: this circle sits on top of a
       colored image overlay, not the page background, so it needs a
       theme-invariant dark fill with light text in both modes. --cw-ink
       flips to near-white in dark mode and would go invisible against its
       own dark fill, the same pitfall Button.svelte's "dark" variant
       already hit (see CLAUDE.md). */
    background: var(--cw-ink-fixed);
    color: var(--cw-paper-fixed);
  }

  .pic__body {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1rem 1.1rem 1.1rem;
  }

  .pic__title {
    margin: 0;
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-lg);
    font-weight: 600;
    color: var(--cw-ink);
  }

  .pic__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin-top: auto;
  }

  .pic__id {
    /* Same ink-color override as the former PatternCard's ID text (PageHeader's ID row now), for the exact
       same reason: "a constant identity mark distinct from classification
       color" (Brand Guide). Background/padding/font/radius all come from
       base.css's global .cw-content code rule, the real reuse this is
       meant to get: no separate pill styling declared here. */
    color: var(--cw-ink);
  }

  .pic__desc {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    font-size: var(--cw-text-sm);
    line-height: 1.45;
    color: var(--cw-ink-soft);
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    line-clamp: 3;
  }

  /* Row: the picture beside the words, and the line of text under both the
     title and the ID. */
  .pic--row {
    flex-direction: row;
    align-items: center;
    border-radius: var(--cw-radius-md);
  }

  .pic--row:hover {
    transform: none;
  }

  .pic--row .pic__image {
    flex: 0 0 min(5rem, 22vw);
    align-self: stretch;
    aspect-ratio: auto;
    min-height: 3.75rem;
  }

  .pic--row .pic__image img {
    position: absolute;
    inset: 0;
  }

  .pic--row .pic__body {
    flex-flow: row wrap;
    align-items: center;
    gap: 0.2rem 0.75rem;
    min-width: 0;
    padding: 0.55rem min(0.85rem, 3vw);
  }

  .pic--row .pic__title {
    font-size: var(--cw-text-base);
    line-height: 1.3;
  }

  .pic--row .pic__meta {
    min-width: 0;
    margin-top: 0;
  }

  .pic--row .pic__desc {
    order: 1;
    flex: 1 0 100%;
    -webkit-line-clamp: 1;
    line-clamp: 1;
  }

  /* One line of a phone's width says too little. */
  @media (max-width: 560px) {
    .pic--row .pic__desc {
      -webkit-line-clamp: 2;
      line-clamp: 2;
    }
  }

  /* Nothing is cut short where there's no reason to save room. */
  :global(html[data-view='simple']) .pic__desc {
    display: block;
  }

  @media print {
    .pic__desc {
      display: block;
    }
  }
</style>
