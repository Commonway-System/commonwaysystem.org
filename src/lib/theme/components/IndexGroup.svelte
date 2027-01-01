<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { IndexState } from '../index-state.svelte.js'
  import PatternIndexCard from './PatternIndexCard.svelte'

  // One section of an index page: the heading and intro written in the
  // +page.md, then that group's cards. Keeping the heading in the markdown
  // keeps its anchor, its place in "On this page", and the words, in one place.
  // Hidden with the `hidden` attribute, never removed, so "On this page" still
  // lists it and a click there can bring it back.

  interface Props {
    index: IndexState
    /** The group's key, e.g. "local". */
    group: string
    children?: Snippet
  }

  const { index, group, children }: Props = $props()

  const entries = $derived(index.data.entries
    .filter(e => e.groups.includes(group))
    // Its own members in ID order, then any borrowed from another group.
    .sort((a, b) => Number(a.groups[0] !== group) - Number(b.groups[0] !== group)))
  const list = $derived(index.view === 'list')
</script>

<section class="ixg" class:ixg--brief={index.narrowed} hidden={!index.sectionVisible(group)}>
  {@render children?.()}
  <div class="pattern-index-grid" class:ixg__list={list}>
    {#each entries as e (e.href)}
      <div class="ixg__item" hidden={!index.shown.has(e.href)}>
        <PatternIndexCard href={e.href} id={e.id} title={e.title} classification={e.classification} status={e.status === 'recommended' ? undefined : e.status} recommended={e.status === 'recommended'} ratings={e.ratings} image={e.image} description={e.description} row={list} showNumber={e.groups[0] === group} />
      </div>
    {/each}
  </div>
</section>

<style>
  .ixg[hidden],
  .ixg__item[hidden] {
    display: none;
  }

  /* With a search or filter on, results matter more than the introductions. */
  .ixg--brief > :global(p) {
    display: none;
  }

  .ixg .pattern-index-grid.ixg__list {
    --pig-cols: 1;
    gap: 0.5rem;
  }
</style>
