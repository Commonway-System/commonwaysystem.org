<script lang="ts">
  import { onMount, tick, untrack } from 'svelte'
  import { afterNavigate, goto } from '$app/navigation'
  import { page } from '$app/state'
  import { DIRECTORY, contactLabels, countries, regionInText } from '$lib/data/agencies/countries.js'
  import { fetchAgencyList } from '$lib/data/agencies/load.js'
  import { filterableContacts } from '$lib/data/agencies/summary.js'
  import type { AgencyListData } from '$lib/data/agencies/summary.js'
  import { agencyLevels } from '$lib/data/agencies/types.js'
  import type { AgencyLevel, ContactType } from '$lib/data/agencies/types.js'
  import { externalLinkAttrs } from '$lib/site.js'
  import { pageAnchors } from '../layout.js'
  import AgencyList from './AgencyList.svelte'
  import Icon from './Icon.svelte'

  // One state or territory's page in the Road Agency Directory
  // (/references/road-agencies/us/ohio/). The entries are HTML written at
  // build time (src/lib/data/agencies/render.ts); this component never holds
  // them as data. Its filters hide and show the elements, and its sort moves
  // them, so a list of a thousand is neither shipped twice nor rebuilt on each
  // keystroke. With JavaScript off the whole list is there, without controls.
  // Filter state lives in the URL (?q=, level=, has=, sort=, view=). Each
  // entry is an anchor (#us-or-odot) that site search and other pages link to;
  // arriving at one clears the filters that would hide it.

  interface Props {
    /** ISO 3166-2, e.g. "US-OH". */
    region: string
  }

  const { region }: Props = $props()

  const NEW_ENTRY = 'https://github.com/Commonway-System/commonwaysystem.org/issues/new?template=road-agency.yml'
  // Below this many entries the whole list is in view and the controls would
  // be longer than it, so they appear only when a link arrives with a filter.
  const CONTROLS_FROM = 6

  // Both are fixed for the life of the component (each state is its own page).
  // Read once: on leaving, page.data already belongs to the next page.
  // svelte-ignore state_referenced_locally
  const country = countries[region.slice(0, 2)]
  // svelte-ignore state_referenced_locally
  const place = regionInText(region)
  const path = page.url.pathname
  let list = $state.raw<AgencyListData>(page.data.agencies)
  const { total, levels: levelCounts, has: hasCounts } = $derived(list.summary)

  type SortKey = 'name' | 'checked'
  type View = 'list' | 'cards'

  let mounted = $state(false)
  let query = $state('')
  let levels = $state<Set<AgencyLevel>>(new Set())
  let has = $state<Set<ContactType>>(new Set())
  let sort = $state<SortKey>('name')
  let view = $state<View>('list')
  let shown = $state(untrack(() => list.summary.total))
  let listEl: HTMLElement | undefined = $state()
  /** The agency named by the URL's #hash, highlighted and given focus. */
  let target = $state('')

  const levelOptions = $derived(agencyLevels.filter(l => levelCounts[l]))
  const contactOptions = $derived(filterableContacts.filter(t => hasCounts[t]))
  const filtersActive = $derived(query.trim() !== '' || levels.size > 0 || has.size > 0)
  const controls = $derived(total >= CONTROLS_FROM || filtersActive)
  const researched = $derived(!!(levelCounts.county || levelCounts.local))

  // ---- The list, as elements ------------------------------------------------

  interface Entry {
    el: HTMLElement
    /** Its place in the page's own order, which is by name (render.ts). */
    order: number
    checked: string
    has: Set<string>
    /** What the search box matches: names, place, what the agency handles, level. */
    text: string
  }
  interface Group { el: HTMLElement, level: AgencyLevel, count: HTMLElement | null, list: HTMLElement, entries: Entry[] }

  let groups: Group[] = []
  let sortedBy: SortKey = 'name'

  function readEntries(root: HTMLElement): Group[] {
    return [...root.querySelectorAll<HTMLElement>(':scope > [data-level]')].map((el) => {
      const level = el.dataset.level as AgencyLevel
      const ul = el.querySelector<HTMLElement>(':scope > ul')!
      const suffix = ` ${country.regions[region]} ${country.levelLabels[level] ?? level}`
      return {
        el,
        level,
        count: el.querySelector<HTMLElement>('h2 > span'),
        list: ul,
        entries: ([...ul.children] as HTMLElement[]).map((li, i) => ({
          el: li,
          order: i,
          checked: li.querySelector('time')?.dateTime ?? '',
          has: new Set((li.dataset.has ?? '').split(' ')),
          text: `${[...li.firstElementChild!.children].map(c => c.textContent).join(' ')}${suffix}`.toLowerCase(),
        })),
      }
    })
  }

  const find = (id: string) => groups.flatMap(g => g.entries).find(e => e.el.id === id)

  function apply(q: string, levelSet: Set<AgencyLevel>, hasSet: Set<ContactType>, order: SortKey) {
    if (order !== sortedBy) {
      for (const g of groups) {
        g.entries.sort(order === 'checked' ? (x, y) => y.checked.localeCompare(x.checked) || x.order - y.order : (x, y) => x.order - y.order)
        g.list.append(...g.entries.map(e => e.el))
      }
      sortedBy = order
    }
    let n = 0
    for (const g of groups) {
      const levelOn = levelSet.size === 0 || levelSet.has(g.level)
      let inGroup = 0
      for (const e of g.entries) {
        const on = levelOn && (!q || e.text.includes(q)) && [...hasSet].every(t => e.has.has(t))
        if (e.el.hidden === on)
          e.el.hidden = !on
        if (on)
          inGroup++
      }
      g.el.hidden = inGroup === 0
      if (g.count)
        g.count.textContent = inGroup === g.entries.length ? `(${inGroup})` : `(${inGroup} of ${g.entries.length})`
      n += inGroup
    }
    shown = n
    // "On this page" lists only the groups still showing.
    pageAnchors.update(anchors => [
      ...groups.filter(g => !g.el.hidden).map(g => ({ id: `level-${g.level}`, text: g.el.querySelector('h2')?.textContent ?? '', depth: 2 })),
      ...anchors.filter(a => !a.id.startsWith('level-')),
    ])
  }

  // Runs before the browser paints, so a filtered address never flashes the full list for long.
  $effect(() => {
    if (!mounted)
      return
    const q = query.trim().toLowerCase()
    const l = levels
    const h = has
    const s = sort
    untrack(() => apply(q, l, h, s))
  })

  // ---- The URL --------------------------------------------------------------

  function toggle<T>(set: Set<T>, value: T): Set<T> {
    const next = new Set(set)
    next.has(value) ? next.delete(value) : next.add(value)
    return next
  }

  function clearFilters() {
    query = ''
    levels = new Set()
    has = new Set()
  }

  function readUrl() {
    // The address bar, not page.url: coming Back to this page after the
    // controls rewrote the URL (a shallow goto), page.url is the address it
    // was first opened at.
    const p = new URLSearchParams(location.search)
    query = p.get('q') ?? ''
    levels = new Set((p.get('level') ?? '').split(',').filter((l): l is AgencyLevel => agencyLevels.includes(l as AgencyLevel) && !!levelCounts[l as AgencyLevel]))
    has = new Set((p.get('has') ?? '').split(',').filter((t): t is ContactType => filterableContacts.includes(t as ContactType)))
    // Old links may say sort=level or sort=region; the list is always grouped by level now.
    sort = p.get('sort') === 'checked' ? 'checked' : 'name'
    view = p.get('view') === 'cards' ? 'cards' : 'list'
  }

  onMount(async () => {
    // Only when a preloaded visit was answered from this same page's own copy (load.ts).
    if (!listEl?.querySelector('li')) {
      list = await fetchAgencyList(path)
      await tick()
    }
    if (!listEl)
      return
    groups = readEntries(listEl)
    readUrl()
    mounted = true
  })

  // A link to this page from this page (a site search result opened here,
  // the browser's back button) keeps the component, so read the URL again.
  // The URL sync below is a shallow goto, which does come through here;
  // skip it, or every keystroke would read the URL back over the controls.
  afterNavigate(({ type, shallow, to }) => {
    if (mounted && type !== 'enter' && !(type === 'goto' && shallow) && to?.url.pathname === path)
      readUrl()
  })

  // Links to #agency-id: from site search, other pages, or an entry's own
  // "Link to this agency". Make sure the entry is on screen, then move focus
  // to it so keyboard and screen-reader users land there too.
  async function showTarget(hash: string) {
    const id = decodeURIComponent(hash.slice(1))
    const entry = find(id)
    if (!entry)
      return
    find(target)?.el.classList.remove('is-target')
    target = id
    await tick()
    if (entry.el.closest('[hidden]')) {
      clearFilters()
      await tick()
    }
    entry.el.classList.add('is-target')
    entry.el.tabIndex = -1
    entry.el.scrollIntoView({ block: 'start', behavior: 'instant' })
    entry.el.focus({ preventScroll: true })
    // Entries above it were a guessed height until now (content-visibility), so settle once more.
    requestAnimationFrame(() => entry.el.scrollIntoView({ block: 'start', behavior: 'instant' }))
  }

  // On load and on every change of #hash, including a same-page link,
  // which SvelteKit's afterNavigate doesn't report.
  $effect(() => {
    const hash = page.url.hash
    if (mounted && hash && page.url.pathname === path)
      untrack(() => showTarget(hash))
  })

  // Keep the URL in step with the controls, without adding history entries.
  $effect(() => {
    if (!mounted)
      return
    const params = new URLSearchParams()
    if (query.trim())
      params.set('q', query.trim())
    if (levels.size)
      params.set('level', [...levels].join(','))
    if (has.size)
      params.set('has', [...has].join(','))
    if (sort !== 'name')
      params.set('sort', sort)
    if (view !== 'list')
      params.set('view', view)
    const search = params.toString()
    // Compare with location, untracked: reading page.url here would rerun
    // this on every navigation, with the old filters, and write them back
    // over the new URL before readUrl() picks it up.
    untrack(() => {
      if (location.pathname !== path || `?${search}` === location.search || (!search && !location.search))
        return
      // Keep #agency only while the filters still show that agency.
      const keepHash = !!target && !find(target)?.el.closest('[hidden]')
      if (!keepHash) {
        find(target)?.el.classList.remove('is-target')
        target = ''
      }
      goto(`${search ? `?${search}` : path}${keepHash ? location.hash : ''}`, { shallow: true, replace: true, state: page.state }).catch(() => {
        // Router not ready yet; the controls still work.
      })
    })
  })
</script>

<div class="rad">
  <p class="rad__back"><a href={DIRECTORY}>All states and territories</a></p>

  {#if !researched}
    <p>Counties, cities and regional organizations in {place} haven't been added yet. They're added a state at a time.</p>
  {/if}

  {#if controls}
    <form class="rad__controls" role="search" aria-label="Search and filter agencies in {place}" onsubmit={e => e.preventDefault()}>
      <label class="rad__field rad__field--search">
        <span>Search agencies in {place}</span>
        <input type="search" placeholder="A county, city or agency" autocomplete="off" bind:value={query} />
      </label>

      <label class="rad__field">
        <span>Sort each group by</span>
        <select bind:value={sort}>
          <option value="name">Name (A to Z)</option>
          <option value="checked">Most recently checked</option>
        </select>
      </label>

      {#if levelOptions.length > 1}
        <fieldset class="rad__field rad__field--wide">
          <legend>Level</legend>
          <div class="rad__checks">
            {#each levelOptions as l (l)}
              <label class="rad__check">
                <input type="checkbox" checked={levels.has(l)} onchange={() => (levels = toggle(levels, l))} />
                {country.levelLabels[l]} ({levelCounts[l]})
              </label>
            {/each}
          </div>
        </fieldset>
      {/if}

      {#if contactOptions.length > 0}
        <fieldset class="rad__field rad__field--wide">
          <legend>Has</legend>
          <div class="rad__checks">
            {#each contactOptions as t (t)}
              <label class="rad__check">
                <input type="checkbox" checked={has.has(t)} onchange={() => (has = toggle(has, t))} />
                {contactLabels[t]} ({hasCounts[t]})
              </label>
            {/each}
          </div>
        </fieldset>
      {/if}
    </form>
  {/if}

  <div class="rad__bar">
    <p class="rad__count" role="status">{shown === total ? `${total} ${total === 1 ? 'agency' : 'agencies'}` : `${shown} of ${total} agencies`}</p>
    {#if filtersActive}
      <button type="button" class="rad__btn" onclick={clearFilters}>Clear filters</button>
    {/if}
    {#if controls}
      <div class="rad__views" role="group" aria-label="View">
        <button type="button" class="rad__btn" aria-pressed={view === 'list'} onclick={() => (view = 'list')}><Icon name="list" size={16} /> List</button>
        <button type="button" class="rad__btn" aria-pressed={view === 'cards'} onclick={() => (view = 'cards')}><Icon name="grid" size={16} /> Cards</button>
      </div>
    {/if}
  </div>

  {#if shown === 0}
    <div class="rad__empty">
      <p>No agencies in {place} match. The directory lists only agencies whose contacts have been checked, so a place may not be in it yet.</p>
      <p>
        {#if query.trim()}<a href="{DIRECTORY}?q={encodeURIComponent(query.trim())}">Search every state for "{query.trim()}"</a> or {/if}<a href={NEW_ENTRY} {...externalLinkAttrs(NEW_ENTRY)}>suggest an agency<span class="cw-external-indicator cw-external-indicator--css"><span class="cw-sr-only"> (opens in new tab)</span></span></a>
      </p>
    </div>
  {/if}
</div>

<AgencyList html={list.html} {view} state={{ path, summary: list.summary }} bind:el={listEl} />

<h2 id="federal-agencies">Federal agencies</h2>

<p>Federal agencies cover every state. Look there for a road on federal or tribal land, or for the rules and money behind a state program: <a href="{DIRECTORY}#federal-agencies">see the federal agencies</a>.</p>

<style>
  .rad {
    margin: 1rem 0;
  }

  .rad__back {
    margin: 0 0 1rem;
  }

  .rad__back a {
    display: inline-block;
    padding: 0.15rem 0;
  }

  /* The controls are drawn before the script runs, so the list doesn't jump
     down when it does. Without a script they'd do nothing. */
  @media (scripting: none) {
    .rad__controls,
    .rad__views {
      display: none !important;
    }
  }

  .rad__controls {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    gap: 1rem 1.25rem;
    padding: 1rem 1.25rem 1.25rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: var(--cw-radius-lg);
    background: var(--cw-paper-raised);
  }

  .rad__field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    min-width: 0;
    margin: 0;
    padding: 0;
    border: none;
  }

  .rad__field--wide {
    grid-column: 1 / -1;
  }

  @media (max-width: 39.99rem) {
    .rad__controls {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .rad__field > span,
  .rad__field legend {
    padding: 0;
    font-size: var(--cw-text-sm);
    font-weight: 600;
    color: var(--cw-ink);
  }

  .rad input[type='search'],
  .rad select {
    width: 100%;
    min-width: 0;
    min-height: 2.5rem;
    padding: 0.45rem 0.65rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: var(--cw-radius-sm);
    background: var(--cw-paper);
    color: var(--cw-ink);
    font: inherit;
    font-size: var(--cw-text-sm);
  }

  .rad__checks {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem 1.25rem;
  }

  .rad__check {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    min-height: 1.75rem;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .rad__check input {
    width: 1.1rem;
    height: 1.1rem;
    margin: 0;
    accent-color: var(--cw-primary);
  }

  .rad input:focus-visible,
  .rad select:focus-visible,
  .rad__btn:focus-visible {
    outline: 2px solid var(--cw-primary);
    outline-offset: 2px;
  }

  .rad__bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1rem;
    margin: 1.25rem 0 1rem;
  }

  .rad__count {
    margin: 0;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .rad__views {
    display: flex;
    gap: 0.4rem;
    margin-left: auto;
  }

  .rad__btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 2.25rem;
    padding: 0.35rem 0.9rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: 999px;
    background: var(--cw-paper);
    color: var(--cw-ink);
    font: inherit;
    font-size: var(--cw-text-sm);
    cursor: pointer;
  }

  .rad__btn:hover {
    border-color: var(--cw-primary);
    color: var(--cw-primary);
  }

  /* Pressed state: filled, not color alone; the border weight changes too. */
  .rad__btn[aria-pressed='true'] {
    border: 2px solid var(--cw-primary);
    background: var(--cw-primary-soft);
    color: var(--cw-ink);
    font-weight: 600;
    padding: calc(0.35rem - 1px) calc(0.9rem - 1px);
  }

  .rad__empty {
    padding: 1.5rem;
    border: 1px dashed var(--cw-hairline-strong);
    border-radius: var(--cw-radius-lg);
    text-align: center;
    color: var(--cw-ink-soft);
  }

  .rad__empty p {
    margin: 0.25rem 0;
  }
</style>
