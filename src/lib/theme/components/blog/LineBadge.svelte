<script lang="ts">
  import { blogLine } from '$lib/blog-lines.js'

  // One Blog topic: its letter in its line's color, and its name.
  const { line, href }: { line: string, href?: string } = $props()
  const info = $derived(blogLine(line))
</script>

{#snippet inner()}
  <span class="lb__letter" aria-hidden="true" data-pagefind-ignore>{info?.letter}</span>{info?.name}
{/snippet}

{#if href}
  <a class="lb" {href} style:--line={`var(--cw-line-${line})`}>{@render inner()}</a>
{:else}
  <span class="lb" style:--line={`var(--cw-line-${line})`}>{@render inner()}</span>
{/if}

<style>
  .lb {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 1.5rem;
    color: var(--line);
    font-size: 0.8125rem;
    font-weight: 600;
    line-height: 1.3;
    text-decoration: none;
  }

  a.lb:hover {
    color: var(--line);
    text-decoration: underline;
  }

  .lb__letter {
    display: inline-grid;
    flex: none;
    place-items: center;
    width: 1.35rem;
    height: 1.35rem;
    border-radius: 50%;
    background: var(--line);
    color: var(--cw-line-on);
    font-size: 0.75rem;
    font-weight: 700;
    line-height: 1;
  }
</style>
