import { untrack } from 'svelte'
import { SvelteSet } from 'svelte/reactivity'
import { goto } from '$app/navigation'
import { page } from '$app/state'
import type { IndexData, IndexEntry } from './index-types.js'

export type IndexView = 'cards' | 'list'

/**
 * What the reader has chosen on an index page (/patterns/, /retrofits/).
 * The page's script makes one and hands it to IndexControls, which changes
 * it, and to each IndexGroup, which shows or hides its own cards.
 *
 * Mirrored in the address (?group= q= view= and one name per facet), the way
 * .claude/rules/url-state.md describes.
 */
export class IndexState {
  readonly data: IndexData
  query = $state('')
  group = $state('')
  view = $state<IndexView>('cards')
  /** False until the page hydrates: without JavaScript everything shows. */
  ready = $state(false)
  readonly chosen: Record<string, SvelteSet<string>>

  constructor(data: IndexData) {
    this.data = data
    this.chosen = Object.fromEntries(data.facets.map(f => [f.key, new SvelteSet<string>()]))
  }

  readonly #words = $derived(this.query.trim().toLowerCase().split(/\s+/).filter(Boolean))

  /** Does an entry pass the filters, leaving one of them out of the test? */
  #passes(entry: IndexEntry, except?: string): boolean {
    if (except !== 'group' && this.group && !entry.groups.includes(this.group))
      return false
    for (const { key } of this.data.facets) {
      const wanted = this.chosen[key]
      if (key !== except && wanted.size > 0 && !entry.facets[key]?.some(v => wanted.has(v)))
        return false
    }
    const text = `${entry.title} ${entry.id} ${entry.description}`.toLowerCase()
    return this.#words.every(w => text.includes(w))
  }

  readonly shown = $derived.by(() => new Set(this.data.entries.filter(e => this.#passes(e)).map(e => e.href)))

  /** Matches in each group, whichever group is chosen; '' is all of them. */
  readonly groupCounts = $derived.by(() => {
    const matches = this.data.entries.filter(e => this.#passes(e, 'group'))
    const counts: Record<string, number> = { '': matches.length }
    for (const g of this.data.groups)
      counts[g.key] = matches.filter(e => e.groups.includes(g.key)).length
    return counts
  })

  /** Matches for each of a facet's options, given every other filter. */
  facetCounts(key: string): Record<string, number> {
    const counts: Record<string, number> = {}
    for (const e of this.data.entries) {
      if (this.#passes(e, key))
        for (const v of e.facets[key] ?? [])
          counts[v] = (counts[v] ?? 0) + 1
    }
    return counts
  }

  /** Something other than the group is narrowing the list. */
  readonly narrowed = $derived.by(() => this.#words.length > 0 || Object.values(this.chosen).some(s => s.size > 0))
  readonly filtered = $derived(this.narrowed || this.group !== '')

  sectionVisible(group: string): boolean {
    if (!this.filtered)
      return true
    return (!this.group || this.group === group) && this.groupCounts[group] > 0
  }

  toggle(key: string, value: string) {
    const set = this.chosen[key]
    if (!set.delete(value))
      set.add(value)
  }

  clear() {
    this.query = ''
    this.group = ''
    for (const set of Object.values(this.chosen))
      set.clear()
  }

  /** If `hash` names a section the filters hide, clear them. True when it did. */
  reveal(hash: string): boolean {
    const anchor = decodeURIComponent(hash.slice(1))
    const group = this.data.groups.find(g => g.anchor === anchor)
    if (!group || this.sectionVisible(group.key))
      return false
    this.clear()
    return true
  }

  // The address bar, not page.url: after Back, page.url is the address the
  // page was first opened at.
  readUrl() {
    const params = new URLSearchParams(location.search)
    this.query = params.get('q') ?? ''
    const group = params.get('group') ?? ''
    this.group = this.data.groups.some(g => g.key === group) ? group : ''
    this.view = params.get('view') === 'list' ? 'list' : 'cards'
    for (const { key, options } of this.data.facets) {
      const set = this.chosen[key]
      set.clear()
      for (const v of (params.get(key) ?? '').split(','))
        if (options.some(o => o.value === v))
          set.add(v)
    }
  }

  get search(): string {
    const params = new URLSearchParams()
    if (this.query.trim())
      params.set('q', this.query.trim())
    if (this.group)
      params.set('group', this.group)
    for (const { key, options } of this.data.facets)
      if (this.chosen[key].size > 0)
        params.set(key, options.filter(o => this.chosen[key].has(o.value)).map(o => o.value).join(','))
    if (this.view !== 'cards')
      params.set('view', this.view)
    const search = params.toString()
    return search ? `?${search}` : ''
  }

  writeUrl() {
    untrack(() => {
      if (this.search === location.search)
        return
      // Keep #section only while that section is on the page.
      const section = this.data.groups.find(g => `#${g.anchor}` === location.hash)
      const hash = section && !this.sectionVisible(section.key) ? '' : location.hash
      goto(`${location.pathname}${this.search}${hash}`, { shallow: true, replace: true, state: page.state }).catch(() => {
        // Router not ready yet; the controls still work.
      })
    })
  }
}
