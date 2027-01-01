<script lang="ts">
  import type { AgencySummary } from '$lib/data/agencies/summary.js'
  import { LIST_ID } from '$lib/data/agencies/summary.js'

  // Draws the directory entries that src/lib/data/agencies/render.ts wrote as
  // HTML. Two users: a state page's list (RoadAgencyDirectory.svelte, which
  // also filters it) and the federal agencies on the directory's front door.
  // List and Cards are the same elements, laid out differently by data-view.

  interface Props {
    html: string
    view?: 'list' | 'cards'
    /** A state page's list: the marker load.ts looks for. */
    state?: { path: string, summary: AgencySummary }
    el?: HTMLElement
  }

  let { html, view = 'list', state, el = $bindable() }: Props = $props()
</script>

<!-- After a page load the browser passes a placeholder instead of the HTML (load.ts), so the server's copy is kept on purpose. -->
<!-- svelte-ignore hydration_html_changed -->
<div
  class="agl"
  id={state ? LIST_ID : undefined}
  data-path={state?.path}
  data-summary={state ? JSON.stringify(state.summary) : undefined}
  data-view={view}
  data-pagefind-ignore="all"
  bind:this={el}
>{@html html}</div>

<style>
  /* The entries are HTML strings, so every rule inside .agl is global. */
  .agl {
    margin: 1rem 0 2rem;
  }

  .agl :global([hidden]) {
    display: none;
  }

  .agl :global(h2 > span) {
    font-size: 0.7em;
    font-weight: 500;
    color: var(--cw-ink-soft);
  }

  .agl :global(ul) {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .agl :global(li) {
    margin: 0;
  }

  .agl :global(h3) {
    margin: 0;
    font-family: var(--cw-font-body);
    font-size: var(--cw-text-base);
    font-weight: 600;
    line-height: 1.35;
    color: var(--cw-ink);
  }

  .agl :global(h3 small) {
    margin-left: 0.3rem;
    font-family: var(--cw-font-mono);
    font-size: 0.8em;
    font-weight: 500;
    color: var(--cw-ink-soft);
  }

  .agl :global(p) {
    margin: 0.25rem 0 0;
    color: var(--cw-ink-soft);
  }

  /* One entry. On a state's page the browser skips layout and paint for entries far off screen,
     so a list of a thousand costs little until it's scrolled to. Unlike
     loading entries in batches, every one stays in the page: find-in-page,
     #links and screen readers still reach all of them. The size is a guess
     until an entry has been drawn once; `auto` then remembers its real height.
     Paint is clipped to each entry, so focus outlines stay inside its padding. */
  .agl :global(li[id]) {
    font-size: var(--cw-text-sm);
  }

  .agl[data-path] :global(li[id]) {
    content-visibility: auto;
    contain-intrinsic-block-size: auto 8rem;
  }

  .agl[data-view='list'] :global([data-level] > ul) {
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
  }

  .agl[data-view='list'] :global(li[id]) {
    display: grid;
    grid-template-columns: minmax(0, 11fr) minmax(0, 9fr);
    grid-template-rows: auto 1fr;
    column-gap: 1.25rem;
    padding: 0.8rem 0.9rem;
    border-bottom: 1px solid var(--cw-hairline);
  }

  .agl[data-view='list'] :global(li[id]:last-child) {
    border-bottom: none;
  }

  .agl[data-view='list'] :global(li[id] > ul) {
    grid-column: 2;
    grid-row: 1 / span 2;
  }

  @media (max-width: 29.99rem) {
    .agl[data-view='list'] :global(li[id]) {
      display: block;
    }

    .agl[data-view='list'] :global(li[id] > ul) {
      margin-top: 0.4rem;
    }
  }

  .agl[data-view='cards'] :global([data-level] > ul) {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
    gap: 1rem;
  }

  .agl[data-view='cards'] :global(li[id]) {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1rem 1.1rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: var(--cw-radius-lg);
    background: var(--cw-paper-raised);
  }

  .agl[data-view='cards'] :global(li[id] > footer) {
    margin-top: auto;
    padding-top: 0.5rem;
    border-top: 1px solid var(--cw-hairline);
  }

  /* 24px tall or more, so neighbouring links are easy to hit. */
  .agl :global(li a) {
    display: inline-block;
    padding: 0.15rem 0;
  }

  .agl :global(a) {
    overflow-wrap: anywhere;
  }

  /* The "opens in new tab" arrow, as base.css's .cw-external-indicator--css draws it. */
  .agl :global(a[target])::after {
    content: '';
    display: inline-block;
    width: 12px;
    height: 12px;
    margin-left: 0.25em;
    background-color: currentColor;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 17L17 7M8 7h9v9'/%3E%3C/svg%3E") center / contain no-repeat;
  }

  @media (forced-colors: active) {
    .agl :global(a[target])::after {
      forced-color-adjust: none;
      background-color: LinkText;
    }
  }

  .agl :global(footer) {
    margin-top: 0.35rem;
    font-size: 0.8125rem;
    color: var(--cw-ink-soft);
  }

  .agl :global(footer :is(time, a)) {
    margin-right: 0.75rem;
  }

  .agl :global(footer a) {
    color: var(--cw-ink-soft);
  }

  /* The entry a #link points to. The tint marks it; focus moves there too. */
  .agl :global(li.is-target) {
    background: var(--cw-primary-soft);
  }

  .agl :global(li.is-target:focus) {
    outline: 2px solid var(--cw-primary);
    outline-offset: -2px;
  }

  .agl :global(li[id]:target) {
    background: var(--cw-primary-soft);
  }
</style>
