<script lang="ts">
  import { maps } from '$lib/data/agencies/maps/index.js'
  import RoadAgencyMap from './RoadAgencyMap.svelte'

  // The directory's way in by place: the map, then every state and territory
  // as a list of ordinary links with counts. Both are in the page's HTML, so
  // they work without JavaScript.

  interface Props {
    country: string
    places: { code: string, name: string, count: number, href?: string }[]
  }

  const { country, places }: Props = $props()

  const byCode = $derived(Object.fromEntries(places.map(p => [p.code, p])))
</script>

<div data-pagefind-ignore="all">
  {#if maps[country]}
    <RoadAgencyMap map={maps[country]} places={byCode} />
  {/if}
  <ul class="ras-places" aria-label="States and territories">
    {#each places as p (p.code)}
      <li>
        {#if p.href}
          <a href={p.href}>{p.name}</a> <span>({p.count}<span class="cw-sr-only">{p.count === 1 ? ' agency' : ' agencies'}</span>)</span>
        {:else}
          {p.name} <span>(none yet)</span>
        {/if}
      </li>
    {/each}
  </ul>
</div>

<style>
  .ras-places {
    columns: 13rem;
    column-gap: 1.5rem;
    margin: 1.5rem 0 0;
    padding: 0;
    list-style: none;
  }

  .ras-places li {
    margin: 0;
    padding: 0.2rem 0;
    break-inside: avoid;
  }

  .ras-places li > span {
    /* Holds the hidden .cw-sr-only text, which is absolutely placed. */
    position: relative;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }
</style>
