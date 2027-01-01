<script lang="ts">
  import { flushSync, onMount, tick } from 'svelte'
  import { afterNavigate } from '$app/navigation'
  import type { IndexState } from '../index-state.svelte.js'
  import type { IndexFacet } from '../index-types.js'
  import Icon from './Icon.svelte'

  // The controls on /patterns/ and /retrofits/: colored group chips, a name
  // filter, each page's own filter buttons, and the Cards / List switch.
  //
  // Everything prerenders at full size, so nothing moves when the page
  // hydrates. Until then, and with JavaScript off, the chips are links that
  // jump to their sections; the rest is kept invisible (or, with JavaScript
  // off, left out).
  //
  // The chips stay in reach while scrolling. `.ixd` keeps its full height and
  // sticks so that only its last 2.75rem shows below the navbar (and below the
  // "On this page" bar on narrower screens); once stuck, the chips are drawn
  // as one sideways-scrolling row in that strip. The layout height never
  // changes, so nothing jumps, and they are the same buttons, so focus stays.

  interface Props {
    index: IndexState
  }

  const { index }: Props = $props()
  const data = $derived(index.data)
  const uid = $props.id()

  const total = $derived(data.entries.length)
  const shownFacets = $derived(data.facets.filter(f => !f.fold))
  const foldedFacets = $derived(data.facets.filter(f => f.fold))
  const foldedCount = $derived(foldedFacets.reduce((n, f) => n + index.chosen[f.key].size, 0))

  let open = $state(false)
  let dock: HTMLDivElement | undefined = $state()
  let row: HTMLUListElement | undefined = $state()
  let panel: HTMLFormElement | undefined = $state()
  let input: HTMLInputElement | undefined = $state()
  let bar: HTMLDivElement | undefined = $state()
  let countEl: HTMLParagraphElement | undefined = $state()

  let stuck = $state(false)
  let fullHeight = $state(0)
  /** Height of the "On this page" bar the strip sits under, when there is one. */
  let above = $state(0)
  let stickTop = 0

  const chips = $derived([
    { key: '', label: 'All', short: undefined as string | undefined, anchor: data.groups[0].anchor, classification: undefined as string | undefined },
    ...data.groups,
  ])

  // What the empty state can offer besides clearing everything.
  const elsewhere = $derived(index.group ? index.groupCounts[''] : 0)
  const groupLabel = $derived(data.groups.find(g => g.key === index.group)?.label)
  const noTiers = $derived(!!index.group && (index.chosen.at?.size ?? 0) > 0 && !data.entries.some(e => e.groups.includes(index.group) && e.facets.at?.length))

  function measure() {
    if (!dock)
      return
    flushSync(() => (stuck = false))
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize)
    const toc = document.querySelector<HTMLElement>('.toc-mobile')
    fullHeight = dock.offsetHeight
    above = toc?.offsetHeight ? toc.offsetHeight + 0.75 * rem + 4 : 0
    flushSync()
    stickTop = Number.parseFloat(getComputedStyle(dock).top)
    onScroll()
  }

  function onScroll() {
    if (!dock || !fullHeight)
      return
    const now = getComputedStyle(dock).position === 'sticky' && dock.getBoundingClientRect().top <= stickTop + 0.5
    if (now === stuck)
      return
    stuck = now
    tick().then(showChosen)
  }

  /** In the one-line row, slide the chosen chip into view. */
  function showChosen() {
    const chip = row?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (stuck && row && chip)
      row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2
  }

  async function choose(key: string) {
    const wasStuck = stuck
    index.group = index.group === key ? '' : key
    await tick()
    // From far down the page, the chosen group would be off the screen above.
    if (wasStuck)
      bar?.scrollIntoView({ block: 'start', behavior: 'instant' })
    onScroll()
    showChosen()
  }

  async function goToFilters() {
    panel?.scrollIntoView({ block: 'start', behavior: 'instant' })
    input?.focus({ preventScroll: true })
  }

  // The button pressed disappears, so focus moves to the count.
  async function clear() {
    index.clear()
    await tick()
    countEl?.focus({ preventScroll: true })
    onScroll()
  }

  async function showAllGroups() {
    index.group = ''
    await tick()
    countEl?.focus({ preventScroll: true })
  }

  function revealHash() {
    if (location.hash && index.reveal(location.hash))
      tick().then(scrollToHash)
  }

  function scrollToHash() {
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  // A link to a section the filters hide, in "On this page" or in the text.
  // Runs before the link's own click, so the section is there to jump to.
  function onLinkClick(event: MouseEvent) {
    const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="#"]')
    if (link && link.pathname === location.pathname && link.host === location.host)
      flushSync(() => index.reveal(link.hash))
  }

  onMount(() => {
    index.readUrl()
    open = foldedCount > 0
    index.ready = true
    // A filter or view in the address changes the page's height after the
    // browser has already jumped to its #section, so jump again: now, and once
    // the fonts are in, unless the reader has started scrolling.
    const jump = !!location.hash && index.search !== ''
    let moved = false
    const onMove = () => (moved = true)
    const moves = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    moves.forEach(m => window.addEventListener(m, onMove, { once: true, passive: true }))
    index.reveal(location.hash)
    const settle = () => {
      measure()
      if (jump && !moved)
        scrollToHash()
    }
    tick().then(settle)
    document.fonts?.ready.then(() => requestAnimationFrame(settle))

    const resize = new ResizeObserver(measure)
    // Width and text size, not the page's own height, which filters change.
    const probe = document.createElement('div')
    probe.style.cssText = 'position:absolute;visibility:hidden;height:1rem;width:100%;pointer-events:none'
    panel?.append(probe)
    resize.observe(probe)
    window.addEventListener('click', onLinkClick, true)
    return () => {
      resize.disconnect()
      moves.forEach(m => window.removeEventListener(m, onMove))
      window.removeEventListener('click', onLinkClick, true)
    }
  })

  // A link to this page from this page keeps the component, so read the
  // address again. Our own shallow goto comes through here too: skip it.
  afterNavigate(({ type, shallow }) => {
    if (!index.ready || type === 'enter' || (type === 'goto' && shallow))
      return
    index.readUrl()
    open ||= foldedCount > 0
    revealHash()
    tick().then(measure)
  })

  $effect(() => {
    void index.search
    if (!index.ready)
      return
    // After the click that caused this, so a #section it followed is in the address.
    const timer = setTimeout(() => index.writeUrl())
    return () => clearTimeout(timer)
  })
</script>

<svelte:window onscroll={onScroll} onhashchange={revealHash} />

{#snippet chipText(c: (typeof chips)[number])}
  <span class="ixd__count">{index.groupCounts[c.key]}</span>
  <span class="ixd__label">{#if stuck && c.short}{c.short}{:else}{c.label}{/if}</span>
  <span class="ixd__tick" aria-hidden="true"><Icon name="check" size={14} /></span>
{/snippet}

{#snippet facetButtons(facet: IndexFacet)}
  {@const counts = index.facetCounts(facet.key)}
  <fieldset class="ixc__facet" aria-describedby={facet.note ? `${uid}-${facet.key}` : undefined}>
    <legend>{facet.legend}</legend>
    <div class="ixc__options">
      {#each facet.options as o (o.value)}
        <button type="button" class="ixc__option" data-value={o.value} aria-pressed={index.chosen[facet.key].has(o.value)} onclick={() => index.toggle(facet.key, o.value)}>
          <span class="ixc__box" aria-hidden="true"><Icon name="check" size={12} /></span>
          <span>{o.label} <span class="ixc__n">({counts[o.value] ?? 0})</span></span>
        </button>
      {/each}
    </div>
    {#if facet.note}
      <p class="ixc__note" id="{uid}-{facet.key}">{facet.note}</p>
    {/if}
  </fieldset>
{/snippet}

<div class="ixd" class:is-stuck={stuck} data-pagefind-ignore="all" bind:this={dock} style:--ix-above="{above}px" style:--ix-full="{fullHeight}px">
  <div class="ixd__strip">
    {#if stuck}
      <button type="button" class="ixd__filters" onclick={goToFilters}>
        <Icon name="search" size={16} /><span class="cw-sr-only">Back to the search box and filters</span>
      </button>
    {/if}
    <ul class="ixd__chips" aria-label="Groups of {data.noun}" bind:this={row} style:--cols={data.groups.length > 6 ? 6 : 4} style:--chip={data.groups.length > 6 ? '6.4rem' : '8rem'}>
      {#each chips as c (c.key)}
        <li class:ixd__all={!c.key && data.groups.length > 6}>
          {#if index.ready}
            <button type="button" class="ixd__chip" data-classification={c.classification} aria-pressed={index.group === c.key} onclick={() => choose(c.key)}>
              {@render chipText(c)}
            </button>
          {:else}
            <a class="ixd__chip" data-classification={c.classification} href="#{c.anchor}">
              {@render chipText(c)}
            </a>
          {/if}
        </li>
      {/each}
    </ul>
  </div>
</div>

<form class="ixc" class:is-waiting={!index.ready} role="search" aria-label="Filter {data.noun}" data-pagefind-ignore="all" bind:this={panel} onsubmit={e => e.preventDefault()}>
  {#if shownFacets.length}
    <div class="ixc__facets">
      {#each shownFacets as facet (facet.key)}{@render facetButtons(facet)}{/each}
    </div>
  {/if}

  <div class="ixc__row" bind:this={bar}>
    <label class="ixc__name">
      <span>Find by name</span>
      <input type="search" placeholder={data.nameHint} autocomplete="off" bind:value={index.query} bind:this={input} />
    </label>
    {#if foldedFacets.length}
      <button type="button" class="ixc__btn" aria-expanded={open} aria-controls="{uid}-facets" onclick={() => (open = !open)}>
        More filters{#if foldedCount > 0}&nbsp;({foldedCount} on){/if}
        <Icon name={open ? 'chevron-down' : 'chevron-right'} size={16} />
      </button>
    {/if}
    <div class="ixc__result">
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <p class="ixc__count" role="status" tabindex="-1" bind:this={countEl}>{#if index.filtered}{index.shown.size} of {total}<span class="cw-sr-only">{' '}{data.noun}</span>{:else}{total} {data.noun}{/if}</p>
      {#if index.filtered}
        <button type="button" class="ixc__clear" aria-label="Clear filters" onclick={clear}>Clear</button>
      {/if}
    </div>
    <div class="ixc__views" role="group" aria-label="View">
      <button type="button" class="ixc__btn" aria-pressed={index.view === 'cards'} onclick={() => (index.view = 'cards')}><Icon name="grid" size={16} /> Cards</button>
      <button type="button" class="ixc__btn" aria-pressed={index.view === 'list'} onclick={() => (index.view = 'list')}><Icon name="list" size={16} /> List</button>
    </div>
  </div>

  {#if foldedFacets.length}
    <div id="{uid}-facets" class="ixc__facets ixc__facets--folded" hidden={!open}>
      {#each foldedFacets as facet (facet.key)}{@render facetButtons(facet)}{/each}
    </div>
  {/if}

  {#if index.ready && index.shown.size === 0}
    <div class="ixc__empty">
      <p class="ixc__empty-title">No {data.noun} match all of that.</p>
      {#if noTiers}
        <p>{groupLabel} patterns don't name the places they're typical at, so that filter leaves all of them out.</p>
      {/if}
      <p class="ixc__empty-actions">
        {#if elsewhere > 0}
          <button type="button" class="ixc__btn" onclick={showAllGroups}>Show {elsewhere === 1 ? 'the 1 match' : `the ${elsewhere} matches`} in other groups</button>
        {/if}
        <button type="button" class="ixc__btn" onclick={clear}>Clear filters</button>
        {#if index.query.trim()}
          <a href="/search/?q={encodeURIComponent(index.query.trim())}">Search every page for "{index.query.trim()}"</a>
        {/if}
      </p>
    </div>
  {/if}
</form>

<style>
  /* Jumps to a section, and keyboard focus, land below the chip strip. */
  :global(html:has(.ixd)) {
    scroll-padding-top: calc(var(--cw-navbar-height) + 4rem);
  }

  @media (max-width: 1180px) {
    :global(html:has(.ixd)) {
      scroll-padding-top: calc(var(--cw-navbar-height) + 7.5rem);
    }
  }

  .ixd {
    position: sticky;
    top: calc(var(--cw-navbar-height) + var(--ix-above) - var(--ix-full) + 2.75rem);
    z-index: 4;
    container-type: inline-size;
    margin: 1rem 0 0.75rem;
  }

  .ixd.is-stuck {
    height: var(--ix-full);
    /* Only the strip itself takes clicks; the rest is an empty space. */
    pointer-events: none;
  }

  .is-stuck .ixd__strip {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    box-sizing: border-box;
    display: flex;
    align-items: stretch;
    height: 2.75rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: var(--cw-radius-md);
    background: var(--cw-paper);
    box-shadow: 0 6px 16px -10px rgba(20, 20, 20, 0.45);
    overflow: hidden;
    pointer-events: auto;
  }

  .ixd__filters {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    padding: 0;
    border: 0;
    border-right: 1px solid var(--cw-hairline-strong);
    background: none;
    color: var(--cw-ink);
    cursor: pointer;
  }

  .ixd__filters:hover {
    color: var(--cw-primary);
  }

  .ixd__chips {
    --gap: 4px;
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    /* As many as fit at --chip wide, up to --cols. 6.4rem has room for the
       word "Intersections"; four chips use 8rem, so a phone gets two and two. */
    grid-template-columns: repeat(auto-fill, minmax(max(var(--chip), (100% - (var(--cols) - 1) * var(--gap)) / var(--cols)), 1fr));
    gap: var(--gap);
  }

  .ixd__chips li {
    margin: 0;
  }

  .ixd__all {
    grid-column: span 2;
  }

  .ixd__chip {
    --c: var(--cw-ink);
    --cs: var(--cw-paper-raised);
    position: relative;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    padding: 0.5rem 0.5rem 0.5rem;
    border: 2px solid transparent;
    border-top: 6px solid var(--c);
    border-radius: 0 0 var(--cw-radius-md) var(--cw-radius-md);
    background: var(--cs);
    color: var(--cw-ink);
    font: inherit;
    line-height: 1.25;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
  }

  .ixd__chip:hover .ixd__label {
    text-decoration: underline;
  }

  .ixd__count {
    font-family: var(--cw-font-display);
    font-size: 1.375rem;
    font-weight: 600;
  }

  .ixd__label {
    font-size: 0.8125rem;
    overflow-wrap: normal;
  }

  /* Chosen: an ink outline and a check mark, never color alone. */
  .ixd__chip[aria-pressed='true'] {
    border-right-color: var(--cw-ink);
    border-bottom-color: var(--cw-ink);
    border-left-color: var(--cw-ink);
  }

  .ixd__tick {
    display: none;
    position: absolute;
    top: 0.45rem;
    right: 0.4rem;
  }

  .ixd__chip[aria-pressed='true'] .ixd__tick {
    display: inline-flex;
  }

  .ixd__chip[data-classification='network'] { --c: var(--cw-network); --cs: var(--cw-network-soft); }
  .ixd__chip[data-classification='corridor'] { --c: var(--cw-corridor); --cs: var(--cw-corridor-soft); }
  .ixd__chip[data-classification='local'] { --c: var(--cw-local); --cs: var(--cw-local-soft); }
  .ixd__chip[data-classification='collector'] { --c: var(--cw-collector); --cs: var(--cw-collector-soft); }
  .ixd__chip[data-classification='arterial'] { --c: var(--cw-arterial); --cs: var(--cw-arterial-soft); }
  .ixd__chip[data-classification='freeway'] { --c: var(--cw-freeway); --cs: var(--cw-freeway-soft); }
  .ixd__chip[data-classification='transit'] { --c: var(--cw-transit); --cs: var(--cw-transit-soft); }
  .ixd__chip[data-classification='intersections'] { --c: var(--cw-intersections); --cs: var(--cw-intersections-soft); }
  .ixd__chip[data-classification='facility'] { --c: var(--cw-facility); --cs: var(--cw-facility-soft); }
  .ixd__chip[data-classification='element'] { --c: var(--cw-element); --cs: var(--cw-element-soft); }

  /* A small phone at the largest text size: one column, so short chips. */
  @container (max-width: 13.25rem) {
    .ixd__all {
      grid-column: auto;
    }

    .ixd:not(.is-stuck) .ixd__chip {
      flex-direction: row;
      align-items: baseline;
      gap: 0.6rem;
      padding-block: 0.2rem;
    }
  }

  /* The same chips as one row. */
  .is-stuck .ixd__chips {
    position: relative;
    flex: 1 1 auto;
    display: flex;
    gap: 3px;
    min-width: 0;
    padding: 4px;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .is-stuck .ixd__chips li {
    flex: 0 0 auto;
  }

  .is-stuck .ixd__chip {
    flex-direction: row;
    align-items: center;
    gap: 0.3rem;
    padding: 0 0.45rem;
    border-width: 4px 2px 2px;
    border-radius: 0 0 var(--cw-radius-sm) var(--cw-radius-sm);
    white-space: nowrap;
  }

  .is-stuck .ixd__count {
    display: none;
  }

  .is-stuck .ixd__tick {
    position: static;
  }

  .ixd__chip:focus-visible,
  .ixd__filters:focus-visible {
    outline: 2px solid var(--cw-primary);
    outline-offset: -4px;
  }

  .ixc {
    position: relative;
    margin: 0;
  }

  .ixc.is-waiting {
    visibility: hidden;
  }

  /* One line on a wide screen; on a phone it wraps under the search box. */
  .ixc__row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 0.5rem;
  }

  .ixc__row .ixc__btn {
    min-height: 2.75rem;
  }

  .ixc__name {
    flex: 1 1 12rem;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    min-width: 0;
  }

  .ixc__name > span,
  .ixc__facet legend {
    padding: 0;
    font-size: var(--cw-text-sm);
    font-weight: 600;
    color: var(--cw-ink);
  }

  .ixc__name input {
    box-sizing: border-box;
    width: 100%;
    min-height: 2.75rem;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: var(--cw-radius-md);
    background: var(--cw-paper-raised);
    color: var(--cw-ink);
    font: inherit;
  }

  .ixc__name input::placeholder {
    color: var(--cw-ink-faint);
    opacity: 1;
  }

  .ixc__facets {
    display: grid;
    gap: 1rem;
    margin-bottom: 0.9rem;
  }

  .ixc__facets[hidden] {
    display: none;
  }

  .ixc__facets--folded {
    margin: 0.9rem 0 0;
  }

  .ixc__facet {
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  .ixc__options {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: 0.4rem;
  }

  .ixc__note {
    margin: 0.4rem 0 0;
    font-size: var(--cw-text-sm);
    line-height: 1.45;
    color: var(--cw-ink-soft);
  }

  .ixc__btn,
  .ixc__option {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-height: 2.25rem;
    padding: 0.3rem 0.85rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: 1.2rem;
    background: var(--cw-paper);
    color: var(--cw-ink);
    font: inherit;
    font-size: var(--cw-text-sm);
    line-height: 1.3;
    text-align: left;
    cursor: pointer;
  }

  .ixc__option {
    padding-left: 0.55rem;
  }

  .ixc__btn:hover,
  .ixc__option:hover {
    border-color: var(--cw-primary);
    color: var(--cw-primary);
  }

  .ixc__btn[aria-pressed='true'],
  .ixc__option[aria-pressed='true'] {
    border-color: var(--cw-primary);
    box-shadow: inset 0 0 0 1px var(--cw-primary);
    background: var(--cw-primary-soft);
    color: var(--cw-ink);
  }

  .ixc__clear:focus-visible,
  .ixc__btn:focus-visible,
  .ixc__option:focus-visible {
    outline: 2px solid var(--cw-primary);
    outline-offset: 2px;
  }

  /* A steady width, so the buttons don't shift as the counts change. */
  .ixc__n {
    display: inline-block;
    min-width: 2.3em;
    font-variant-numeric: tabular-nums;
    color: var(--cw-ink-soft);
  }

  /* An empty box, then a checked one: the state reads without color. */
  .ixc__box {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
    border: 1.5px solid var(--cw-ink-faint);
    border-radius: 3px;
    color: transparent;
  }

  [aria-pressed='true'] > .ixc__box {
    border-color: var(--cw-ink);
    background: var(--cw-ink);
    color: var(--cw-paper);
  }

  /* Wide enough for "137 of 137" and Clear, so the row holds still. */
  .ixc__result {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 8.3rem;
    min-height: 2.75rem;
  }

  .ixc__count {
    margin: 0;
    font-weight: 600;
    white-space: nowrap;
  }

  .ixc__clear {
    min-width: 1.5rem;
    min-height: 2rem;
    padding: 0 0.25rem;
    border: 0;
    border-radius: var(--cw-radius-sm);
    background: none;
    color: var(--cw-primary);
    font: inherit;
    font-size: var(--cw-text-sm);
    text-decoration: underline;
    text-underline-offset: 0.15em;
    cursor: pointer;
  }

  .ixc__count:focus {
    outline: none;
  }

  .ixc__views {
    display: flex;
    gap: 0.4rem;
  }

  .ixc__empty {
    margin-top: 1rem;
    padding: 1.25rem;
    border: 1px dashed var(--cw-ink-faint);
    border-radius: var(--cw-radius-lg);
  }

  .ixc__empty p {
    margin: 0 0 0.75rem;
  }

  .ixc__empty .ixc__empty-title {
    font-weight: 600;
  }

  .ixc__empty .ixc__empty-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem 1rem;
    margin: 0;
  }

  /* A very short window (a phone on its side) has no room to give up, and
     Simplified view keeps everything in place. */
  @media (max-height: 30rem) {
    .ixd {
      position: static;
    }
  }

  :global(html[data-view='simple']) .ixd {
    position: static;
  }

  @media (scripting: none) {
    .ixc {
      display: none;
    }
  }

  @media print {
    .ixd,
    .ixc {
      display: none;
    }
  }
</style>
