<script lang="ts">
  import { blogLines } from '$lib/blog-lines.js'
  import type { BlogLineKey, BlogPostMeta } from '$lib/blog-lines.js'
  import LineBadge from './LineBadge.svelte'

  // The Blog as a transit map, drawn from the posts themselves: one stop per
  // post, oldest first, and a line wherever a post names a topic. Two topics
  // in one post make an interchange: the lower line bends up to meet the
  // upper one. The stops are a real ordered list of links; the tracks behind
  // them are decoration. Wide screens run left to right, narrow ones top to
  // bottom, from the same numbers.
  const { posts, selected = '' }: { posts: BlogPostMeta[], selected?: string } = $props()

  const MAX = 8
  const stops = $derived([...posts].sort((a, b) => a.stop - b.stop).slice(-MAX))
  const n = $derived(stops.length)

  // Distances in px across the tracks; 100 units per stop along them, which
  // the SVG stretches to fit.
  const WIDE = { first: 44, row: 58, gap: 20, size: 252 }
  const TALL = { first: 16, row: 27, gap: 18, size: 116 }
  type Scale = typeof WIDE

  const rowOf = (key: string) => blogLines.findIndex(l => l.key === key)

  /** Where a line runs at a stop: its own row, or beside the line it meets there. */
  function at(key: BlogLineKey, post: BlogPostMeta, s: Scale): number {
    const place = post.lines.indexOf(key)
    return place < 1 ? s.first + rowOf(key) * s.row : s.first + rowOf(post.lines[0]) * s.row + place * s.gap
  }

  function track(key: BlogLineKey, s: Scale, tall: boolean) {
    const on = stops.map((p, i) => (p.lines.includes(key) ? i : -1)).filter(i => i >= 0)
    if (!on.length)
      return null
    const home = s.first + rowOf(key) * s.row
    const pt = (along: number, across: number) => (tall ? `${across} ${along}` : `${along} ${across}`)
    const bend = (from: number, to: number, mid: number) =>
      from === to ? '' : ` L${pt(mid - 20, from)} C${pt(mid, from)} ${pt(mid, to)} ${pt(mid + 20, to)}`
    const first = on[0]
    const last = on[on.length - 1]
    // A line that starts at an interchange starts early, on its own row, so it has room to bend.
    const early = at(key, stops[first], s) !== home
    const start = first * 100 + (early ? -42 : 12)
    let d = `M${pt(start, home)}`
    let now = home
    for (let i = first; i <= last; i++) {
      const next = at(key, stops[i], s)
      d += bend(now, next, i * 100) + ` L${pt(i * 100 + 50, next)}`
      now = next
    }
    // Dashed: the line goes on, and the next stop isn't built yet.
    let more = `M${pt(last * 100 + 50, now)}`
    if (last < n - 1)
      more += bend(now, home, last * 100 + 100)
    more += ` L${pt(n * 100, last < n - 1 ? home : now)}`
    return { key, d, more, start, early, home }
  }

  const tracks = (s: Scale, tall: boolean) => blogLines.map(l => track(l.key, s, tall)).filter(t => t !== null)
  const wide = $derived(tracks(WIDE, false))
  const tall = $derived(tracks(TALL, true))
  const dim = (key: string) => selected !== '' && selected !== key
</script>

{#snippet lines(list: typeof wide)}
  {#each list as t (t.key)}
    <g class:is-dim={dim(t.key)} style:stroke={`var(--cw-line-${t.key})`}>
      <path d={t.d} />
      <path d={t.more} class="lm__more" />
    </g>
  {/each}
{/snippet}

<div class="lm">
  <div class="lm__map" style:--n={n} style:--size={`${WIDE.size}px`} style:--tall={`${TALL.size}px`}>
    <svg class="lm__svg lm__svg--wide" viewBox="0 0 {n * 100} {WIDE.size}" preserveAspectRatio="none" aria-hidden="true">{@render lines(wide)}</svg>
    <svg class="lm__svg lm__svg--tall" viewBox="0 0 {TALL.size} {n * 100}" preserveAspectRatio="none" aria-hidden="true">{@render lines(tall)}</svg>
    {#each wide as t (t.key)}
      <span
        class="lm__name"
        class:is-above={t.home === WIDE.first}
        class:is-clear={!t.early}
        class:is-dim={dim(t.key)}
        aria-hidden="true"
        style:left={`${t.start / n}%`}
        style:top={`${t.home}px`}
        style:color={`var(--cw-line-${t.key})`}
      >{blogLines[rowOf(t.key)].name}</span>
    {/each}
    <ol class="lm__stops">
      {#each stops as post (post.stop)}
        {@const off = selected !== '' && !post.lines.includes(selected as BlogLineKey)}
        <li
          class="lm__stop"
          class:is-off={off}
          value={post.stop}
          style:--y={`${at(post.lines[0], post, WIDE)}px`}
          style:--x={`${at(post.lines[0], post, TALL)}px`}
          style:--reach={`${(post.lines.length - 1) * WIDE.gap}px`}
          style:--reach-tall={`${(post.lines.length - 1) * TALL.gap}px`}
          style:--line={`var(--cw-line-${post.lines[0]})`}
        >
          <span class="lm__dot" aria-hidden="true"><span>{post.stop}</span></span>
          <div class="lm__label">
            <a href={post.routePath}>{post.title}</a>
            <span class="lm__min">{post.minutes} min read</span>
            <span class="lm__badges">{#each post.lines as l (l)}<LineBadge line={l} />{/each}</span>
          </div>
        </li>
      {/each}
    </ol>
  </div>
  <p class="lm__key">Each numbered stop is a post. A long stop is where two lines meet. Dashed track means more stops are on the way.</p>
</div>

<style>
  .lm {
    container-type: inline-size;
    border: 1px solid var(--cw-hairline);
    border-radius: 1rem;
    background: var(--cw-paper-raised);
    overflow: hidden;
  }

  .lm__map {
    position: relative;
  }

  .lm__svg {
    position: absolute;
    left: 0;
    top: 0;
    fill: none;
    stroke-width: 9;
    stroke-linecap: butt;
    stroke-linejoin: round;
  }

  .lm__svg path {
    vector-effect: non-scaling-stroke;
  }

  .lm__svg g {
    transition: opacity 0.2s ease;
  }

  .lm__svg .is-dim {
    opacity: 0.16;
  }

  .lm__more {
    stroke-width: 5;
    stroke-dasharray: 3 7;
  }

  .lm__svg--wide,
  .lm__name {
    display: none;
  }

  /* Narrow: the line runs down the left, one equal row per stop. */
  .lm__svg--tall {
    width: var(--tall);
    height: 100%;
  }

  .lm__stops {
    display: grid;
    grid-auto-rows: 1fr;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .lm__stop {
    position: relative;
    display: grid;
    align-items: center;
    min-height: 8rem;
    margin: 0;
    padding: 0.9rem 1rem 0.9rem calc(var(--tall) + 0.5rem);
  }

  .lm__stop + .lm__stop {
    margin: 0;
  }

  .lm__dot {
    position: absolute;
    left: calc(var(--x) - 15px);
    top: calc(50% - 15px);
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: calc(30px + var(--reach-tall));
    height: 30px;
    border: 4px solid var(--cw-ink);
    border-radius: 15px;
    background: var(--cw-paper-raised);
    color: var(--cw-ink);
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  .lm__dot span {
    width: 22px;
    font-size: 13px;
    font-weight: 700;
    line-height: 22px;
    text-align: center;
  }

  .lm__label a {
    display: block;
    font-family: var(--cw-font-display);
    font-size: 1.0625rem;
    font-weight: 600;
    line-height: 1.3;
    color: var(--cw-ink);
    text-decoration: none;
  }

  /* The whole stop is the link. */
  .lm__label a::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  .lm__stop:hover a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .lm__stop:hover .lm__dot,
  .lm__stop:has(a:focus-visible) .lm__dot {
    background: var(--cw-ink);
    color: var(--cw-paper-raised);
  }

  .lm__label a:focus-visible {
    outline: none;
  }

  .lm__label a:focus-visible::after {
    outline: 3px solid var(--cw-focus, var(--cw-primary));
    outline-offset: -4px;
    border-radius: 0.6rem;
  }

  .lm__min {
    display: block;
    margin-top: 0.3rem;
    font-size: 0.8125rem;
    color: var(--cw-ink-soft);
  }

  .lm__badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.15rem 0.8rem;
    margin-top: 0.3rem;
  }

  .is-off .lm__dot {
    border-color: var(--cw-ink-faint);
    border-style: dotted;
  }

  .is-off .lm__label a {
    color: var(--cw-ink-soft);
    font-weight: 500;
  }

  .lm__key {
    margin: 0;
    padding: 0.8rem 1.25rem;
    border-top: 1px solid var(--cw-hairline);
    font-size: 0.8125rem;
    color: var(--cw-ink-soft);
  }

  /* Wide enough for every label: the map runs left to right. In rem, so
     large text goes back to the vertical one. */
  @container (min-width: 58rem) {
    .lm__svg--tall {
      display: none;
    }

    .lm__svg--wide {
      display: block;
      width: 100%;
      height: var(--size);
    }

    .lm__name {
      display: block;
      position: absolute;
      margin-top: 0.55rem;
      font-size: 0.8125rem;
      font-weight: 700;
      line-height: 1.2;
      white-space: nowrap;
    }

    .lm__name.is-above {
      margin-top: 0;
      translate: 0 calc(-100% - 0.6rem);
    }

    /* Its first stop sits beside the name, so keep off it. */
    .lm__name.is-clear {
      margin-top: 1.2rem;
    }

    .lm__name.is-clear.is-above {
      margin-top: -0.6rem;
    }

    .lm__name.is-dim {
      color: var(--cw-ink-faint) !important;
      font-weight: 500;
    }

    .lm__stops {
      grid-auto-rows: auto;
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    }

    .lm__stop {
      display: block;
      min-height: 0;
      padding: calc(var(--size) + 0.75rem) 0.75rem 1.25rem;
      text-align: center;
    }

    .lm__dot {
      left: calc(50% - 15px);
      top: calc(var(--y) - 15px);
      width: 30px;
      height: calc(30px + var(--reach));
    }

    .lm__badges {
      justify-content: center;
    }
  }

  :global(html[data-view='simple']) .lm__svg,
  :global(html[data-view='simple']) .lm__name,
  :global(html[data-view='simple']) .lm__dot,
  :global(html[data-view='simple']) .lm__key {
    display: none;
  }

  :global(html[data-view='simple']) .lm__stops {
    display: block;
    padding-left: 2rem;
    list-style: decimal;
  }

  :global(html[data-view='simple']) .lm__stop {
    display: list-item;
    min-height: 0;
    padding: 0.5rem 0;
    text-align: left;
  }

  @media (prefers-reduced-motion: reduce) {
    .lm__svg g,
    .lm__dot {
      transition: none;
    }
  }
</style>
