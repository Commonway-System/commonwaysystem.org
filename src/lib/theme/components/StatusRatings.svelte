<script lang="ts">
  import StatusBadge from './StatusBadge.svelte'

  type Status = 'recommended' | 'situational' | 'avoid' | 'descriptive'

  interface Props {
    /** Two ratings for a pattern whose answer depends on where or how it is used (page frontmatter `ratings:`). `where` is a few plain words, e.g. "between cities". */
    ratings: { status: Status, where: string }[]
  }

  const { ratings }: Props = $props()
</script>

<!-- Spans, not a list: PatternIndexCard renders this inside a link. -->
<span class="status-ratings">
  {#each ratings as r (r.where)}
    <span class="status-ratings__one"><StatusBadge status={r.status} /> <span class="status-ratings__where">{r.where}</span></span>
  {/each}
</span>

<style>
  .status-ratings {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem 0.9rem;
  }

  .status-ratings__one {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.15rem 0.4rem;
  }

  .status-ratings__where {
    font-size: 0.8rem;
    line-height: 1.4;
    color: var(--cw-ink-soft);
  }
</style>
