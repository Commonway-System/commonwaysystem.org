<script lang="ts">
  import { onMount, untrack } from 'svelte'
  import { afterNavigate, goto } from '$app/navigation'
  import { page } from '$app/state'
  import { DIRECTORY, regionOfId, regionPath } from '$lib/data/agencies/countries.js'
  import { searchSite } from '../search.js'
  import type { SearchOutcome } from '../search.js'

  // The Road Agency Directory's search across every state, on its front door.
  // It uses the site's own search index (search.ts), which already holds one
  // record per agency and loads only the pieces a query needs, so this page
  // never carries any state's agencies. Under `pnpm run dev` there is no index.
  //
  // It also sends old addresses on. Until 2027.01 every agency was on this
  // page, so /references/road-agencies/#us-sc-abbeville and ?region=US-SC are
  // in links and bookmarks; both replace this page with the state's, so Back
  // skips it.

  interface Props {
    /** Region codes that have a page. */
    regions: string[]
  }

  const { regions }: Props = $props()

  const PAGE_SIZE = 10

  let query = $state('')
  let limit = $state(PAGE_SIZE)
  let status = $state<'idle' | 'loading' | 'ready' | 'unavailable'>('idle')
  let outcome = $state.raw<SearchOutcome | null>(null)
  let ready = $state(false)
  let runId = 0

  const trimmed = $derived(query.trim())

  /** Where an old address's reader belongs now, or undefined to stay here. */
  function movedTo(url: URL): string | undefined {
    const id = decodeURIComponent(url.hash.slice(1))
    const params = new URLSearchParams(url.search)
    // A named entry wins over a filter: a federal one (#us-fhwa) is on this page.
    const fromHash = regionOfId(id)
    const region = fromHash ?? (/^[a-z]{2}-/.test(id) ? undefined : params.get('region')?.toUpperCase())
    if (!region || !regions.includes(region))
      return undefined
    for (const key of ['region', 'country'])
      params.delete(key)
    if (params.get('view') === 'map')
      params.delete('view')
    const search = params.toString()
    return `${regionPath(region)}${search ? `?${search}` : ''}${fromHash ? url.hash : ''}`
  }

  /** True when this address belongs to a state page and the reader is on the way there. */
  function forward(): boolean {
    const to = movedTo(new URL(location.href))
    if (!to)
      return false
    goto(to, { replace: true }).catch(() => location.replace(to))
    return true
  }

  function readUrl() {
    query = new URLSearchParams(location.search).get('q') ?? ''
  }

  onMount(() => {
    if (forward())
      return
    readUrl()
    ready = true
  })

  afterNavigate(({ type, shallow, to }) => {
    if (type === 'enter' || (type === 'goto' && shallow) || !ready || to?.url.pathname !== DIRECTORY)
      return
    if (!forward())
      readUrl()
  })

  // A same-page #link, which afterNavigate doesn't report.
  $effect(() => {
    if (page.url.hash && ready && page.url.pathname === DIRECTORY)
      untrack(forward)
  })

  // The short delay keeps a fast typist from starting a search per keystroke.
  $effect(() => {
    if (!ready)
      return
    const q = trimmed
    const max = limit
    untrack(() => syncUrl(q))
    if (!q) {
      runId++
      outcome = null
      status = 'idle'
      return
    }
    status = 'loading'
    const timer = setTimeout(() => run(q, max), 160)
    return () => clearTimeout(timer)
  })

  async function run(q: string, max: number) {
    const id = ++runId
    try {
      const result = await searchSite(q, { section: ['Agencies'] }, max)
      if (id !== runId)
        return
      outcome = result
      status = 'ready'
    }
    catch {
      if (id === runId)
        status = 'unavailable'
    }
  }

  // The address bar, not page.url, which a shallow goto doesn't change.
  function syncUrl(q: string) {
    if (location.pathname !== DIRECTORY || (new URLSearchParams(location.search).get('q') ?? '') === q)
      return
    goto(`${q ? `?${new URLSearchParams({ q })}` : DIRECTORY}${location.hash}`, { shallow: true, replace: true, state: page.state }).catch(() => {
      // Router not ready yet; the search still works.
    })
  }

  const announcement = $derived.by(() => {
    if (!trimmed || status === 'idle')
      return ''
    if (status === 'loading')
      return 'Searching'
    if (status !== 'ready' || !outcome)
      return ''
    if (outcome.total === 0)
      return `No agencies found for ${trimmed}`
    const count = `${outcome.total} result${outcome.total === 1 ? '' : 's'}`
    return outcome.hits.length < outcome.total ? `${count}, showing the first ${outcome.hits.length}` : count
  })
</script>

<div class="ras" data-pagefind-ignore="all">
  <form class="ras__form" role="search" aria-label="Search every state's agencies" onsubmit={e => e.preventDefault()}>
    <label for="ras-input">Search every state and territory</label>
    <input
      id="ras-input"
      type="search"
      placeholder="A city, county, state or agency name"
      autocomplete="off"
      bind:value={query}
      oninput={() => (limit = PAGE_SIZE)}
    />
  </form>
  <noscript><p class="ras__note">Search needs JavaScript. Without it, choose a state or territory below.</p></noscript>

  <p class="ras__note" role="status">{announcement}</p>

  {#if status === 'unavailable' && trimmed}
    <p class="ras__note">
      Search couldn't load. Choose a state or territory below instead.
      {#if import.meta.env.DEV}(The development server has no search index until a build has made one.){/if}
    </p>
  {:else if status !== 'idle' && outcome?.hits.length}
    <ul class="ras__hits">
      {#each outcome.hits as hit (hit.url)}
        <li><a href={hit.url}>{hit.title}</a><span>{hit.detail}</span></li>
      {/each}
    </ul>
    {#if outcome.hits.length < outcome.total}
      <button type="button" class="ras__more" onclick={() => (limit += 20)}>Show more results</button>
    {/if}
  {:else if status === 'ready' && trimmed}
    <p class="ras__note">That place may not have been researched yet. Its state's page is still worth a look: the state transportation department owns many main roads.</p>
  {/if}
</div>

<style>
  .ras {
    margin: 1.25rem 0 2rem;
  }

  @media (scripting: none) {
    .ras__form {
      display: none;
    }
  }

  .ras__form {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .ras label {
    font-weight: 600;
  }

  .ras input {
    width: 100%;
    min-height: 3rem;
    padding: 0.6rem 0.85rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: var(--cw-radius-md);
    background: var(--cw-paper);
    color: var(--cw-ink);
    font: inherit;
  }

  .ras input:focus-visible,
  .ras__more:focus-visible {
    outline: 2px solid var(--cw-primary);
    outline-offset: 2px;
  }

  .ras__note {
    margin: 0.5rem 0 0;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .ras__note:empty {
    margin: 0;
  }

  .ras__hits {
    margin: 0.75rem 0 0;
    padding: 0;
    list-style: none;
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
  }

  .ras__hits li {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 0.75rem;
    margin: 0;
    padding: 0.5rem 0.9rem;
  }

  .ras__hits li + li {
    border-top: 1px solid var(--cw-hairline);
  }

  .ras__hits a {
    padding: 0.15rem 0;
    font-weight: 600;
  }

  .ras__hits span {
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .ras__more {
    min-height: 2.25rem;
    margin-top: 0.75rem;
    padding: 0.35rem 0.9rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: 999px;
    background: var(--cw-paper);
    color: var(--cw-ink);
    font: inherit;
    font-size: var(--cw-text-sm);
    cursor: pointer;
  }

  .ras__more:hover {
    border-color: var(--cw-primary);
    color: var(--cw-primary);
  }
</style>
