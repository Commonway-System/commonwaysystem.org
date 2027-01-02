<script lang="ts">
  import { onMount, tick, untrack } from 'svelte'
  import { goto } from '$app/navigation'
  import { page } from '$app/state'
  import { blogDate, blogLines, blogTrips } from '$lib/blog-lines.js'
  import type { BlogLineKey, BlogPostMeta } from '$lib/blog-lines.js'
  import { thumbUrl } from '$lib/thumbs.js'
  import Icon from '../Icon.svelte'
  import LineBadge from './LineBadge.svelte'
  import LineMap from './LineMap.svelte'

  const posts = $derived((page.data.blogPosts ?? []) as BlogPostMeta[])
  const byPath = $derived(new Map(posts.map(p => [p.routePath, p])))

  /** The post the top of the page sends a newcomer to. */
  const first = $derived(byPath.get('/blog/why-drivers-speed/'))

  let selected = $state('')
  let query = $state('')
  let ready = $state(false)

  const words = $derived(query.trim().toLowerCase().split(/\s+/).filter(Boolean))
  const shown = $derived(posts.filter((p) => {
    if (selected && !p.lines.includes(selected as BlogLineKey))
      return false
    const names = blogLines.filter(l => p.lines.includes(l.key)).map(l => l.name).join(' ')
    const text = `${p.title} ${p.description} ${names}`.toLowerCase()
    return words.every(w => text.includes(w))
  }))
  const countOf = (key: string) => posts.filter(p => p.lines.includes(key as BlogLineKey)).length

  const search = $derived.by(() => {
    const params = new URLSearchParams()
    if (selected)
      params.set('line', selected)
    if (query.trim())
      params.set('q', query.trim())
    const s = params.toString()
    return s ? `?${s}` : ''
  })

  // From the address bar, never page.url (.claude/rules/url-state.md).
  onMount(async () => {
    const params = new URLSearchParams(location.search)
    const line = params.get('line') ?? ''
    selected = blogLines.some(l => l.key === line) ? line : ''
    query = params.get('q') ?? ''
    await tick()
    ready = true
  })

  $effect(() => {
    const next = search
    if (!ready)
      return
    untrack(() => {
      if (next === location.search)
        return
      goto(`${location.pathname}${next}${location.hash}`, { shallow: true, replace: true, state: page.state }).catch(() => {})
    })
  })

  const choose = (key: string) => (selected = selected === key ? '' : key)
  const srcset = (src: string) => `${thumbUrl(src, 480)} 480w, ${thumbUrl(src, 768)} 768w`
</script>

<header class="bh__hero">
  <div>
  <p class="bh__eyebrow">The Commonway Blog</p>
  <h1 data-pagefind-weight="10">Streets, one stop at a time</h1>
  <p class="bh__lede">Plain-language posts about why streets work the way they do, and what you can do about yours. Every topic is a line. Every post is a stop.</p>
  <p class="bh__links">
    <a class="bh__go" href="#line-map">See the line map</a>
    <a href="/rss.xml">Follow by RSS</a>
  </p>
  </div>
  {#if first}
    <div class="bh__first" style:--line={`var(--cw-line-${first.lines[0]})`}>
      {#if first.image}<img src={first.image} srcset={srcset(first.image)} sizes="(min-width: 64rem) 30rem, 92vw" alt="" width="1280" height="720" decoding="async" />{/if}
      <p>New here? Board at stop {first.stop}: <a href={first.routePath}>{first.title} <Icon name="arrow-right" size={17} /></a></p>
    </div>
  {/if}
</header>

<section class="bh__sec" aria-labelledby="line-map">
  <h2 id="line-map">The line map</h2>
  <div class="bh__lines" role="group" aria-label="Pick a line">
    {#each blogLines as line (line.key)}
      <button type="button" aria-pressed={selected === line.key} onclick={() => choose(line.key)} style:--line={`var(--cw-line-${line.key})`}>
        <span class="bh__letter" aria-hidden="true">{line.letter}</span>
        <span class="bh__line-words"><strong>{line.name}</strong><span>{line.blurb}</span></span>
        <span class="bh__count">{countOf(line.key)} {countOf(line.key) === 1 ? 'stop' : 'stops'}</span>
      </button>
    {/each}
  </div>
  <!-- Plain copy of the key for the text-only and markdown versions, where buttons are left out. -->
  <p class="bh__plain">Lines: {blogLines.map(l => `${l.name} (${l.blurb.toLowerCase()})`).join('; ')}.</p>
  <LineMap {posts} {selected} />
</section>

<section class="bh__sec" aria-labelledby="plan-a-trip">
  <h2 id="plan-a-trip">Plan a trip</h2>
  <p class="bh__sub">Where are you starting from?</p>
  <ul class="bh__trips">
    {#each blogTrips as trip (trip.from)}
      <li>
        <h3>{trip.from}</h3>
        <ol>
          {#each trip.stops as path (path)}
            {@const post = byPath.get(path)}
            {#if post}
              <li style:--line={`var(--cw-line-${post.lines[0]})`}><a href={path}>{post.title}</a> <span>{post.minutes} min</span></li>
            {/if}
          {/each}
        </ol>
      </li>
    {/each}
  </ul>
</section>

<section class="bh__sec" aria-labelledby="all-stops">
  <div class="bh__bar">
    <h2 id="all-stops">All stops</h2>
    <label class="bh__search">
      <span>Search the posts</span>
      <input type="search" bind:value={query} autocomplete="off" />
    </label>
  </div>
  <p class="bh__status" role="status">
    {#if selected || words.length}
      Showing {shown.length} of {posts.length} posts{#if selected}&nbsp;on the {blogLines.find(l => l.key === selected)?.name} line{/if}.
    {:else}
      {posts.length} posts, newest first.
    {/if}
  </p>
  {#if selected || words.length}
    <button type="button" class="bh__clear" onclick={() => { selected = ''; query = '' }}>Show every post</button>
  {/if}
  {#if shown.length}
    <ul class="bh__cards">
      {#each shown as post (post.routePath)}
        <li style:--line={`var(--cw-line-${post.lines[0]})`} style:--line2={`var(--cw-line-${post.lines[1] ?? post.lines[0]})`}>
          {#if post.image}
            <img src={post.image} srcset={srcset(post.image)} sizes="(min-width: 64rem) 24rem, (min-width: 42rem) 45vw, 92vw" alt="" width="1280" height="720" loading="lazy" decoding="async" />
          {/if}
          <div class="bh__card">
            <p class="bh__badges"><span class="bh__no">Stop {post.stop}</span>{#each post.lines as l (l)}<LineBadge line={l} />{/each}</p>
            <h3><a href={post.routePath}>{post.title}</a></h3>
            <p>{post.description}</p>
            <p class="bh__meta"><time datetime={post.date}>{blogDate(post.date)}</time> <span aria-hidden="true">&middot;</span> {post.minutes} min read</p>
          </div>
        </li>
      {/each}
    </ul>
  {:else}
    <p>No post matches yet. Try one word, or look in the <a href="/patterns/">Patterns</a>.</p>
  {/if}
</section>

<section class="bh__by" aria-labelledby="who-writes">
  <img src="/photos/kevinyoung.png" srcset={`${thumbUrl('/photos/kevinyoung.png', 160)} 160w, ${thumbUrl('/photos/kevinyoung.png', 480)} 480w`} sizes="112px" alt="Kevin Young" width="112" height="112" loading="lazy" decoding="async" />
  <div>
    <h2 id="who-writes">Who writes this</h2>
    <p>Kevin Young, author of the Commonway System. An enthusiast and compiler, not an engineer, so every factual claim here links to its source. If you find one that’s off, <a href="/about/reporting/">report it</a>.</p>
  </div>
</section>

<style>
  .bh__hero {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(26rem, 100%), 1fr));
    gap: 2rem 3rem;
    align-items: center;
    padding: 1rem 0 0;
  }

  .bh__first {
    position: relative;
    border: 1px solid var(--cw-hairline);
    border-radius: 1rem;
    background: var(--cw-paper-raised);
    overflow: hidden;
  }

  .bh__first:hover {
    border-color: var(--line);
  }

  .bh__first:has(a:focus-visible) {
    outline: 3px solid var(--cw-focus, var(--cw-primary));
    outline-offset: 2px;
  }

  .bh__first img {
    display: block;
    width: 100%;
    height: auto;
  }

  .bh__first p {
    margin: 0;
    padding: 0.9rem 1.25rem 1.1rem;
    border-top: 6px solid var(--line);
    font-size: var(--cw-text-sm);
    font-weight: 600;
    color: var(--cw-ink-soft);
  }

  .bh__first a {
    display: block;
    margin-top: 0.2rem;
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-xl);
    line-height: 1.3;
    color: var(--cw-ink);
    text-decoration: none;
  }

  .bh__first a::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  .bh__first a:focus-visible {
    outline: none;
  }

  .bh__first:hover a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .bh__eyebrow {
    margin: 0 0 0.6rem;
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--cw-primary);
  }

  .bh__hero h1 {
    margin: 0 0 1rem;
    font-size: clamp(2.25rem, 1.4rem + 3vw, 3.5rem);
    line-height: 1.08;
    text-wrap: balance;
  }

  .bh__lede {
    margin: 0 0 1.25rem;
    font-size: var(--cw-text-lg);
    line-height: 1.6;
    color: var(--cw-ink-soft);
  }

  .bh__links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.5rem;
    margin: 0;
  }

  .bh__go {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.7rem 1.15rem;
    border-radius: var(--cw-radius-lg);
    background: var(--cw-ink);
    color: var(--cw-paper);
    font-weight: 600;
    text-decoration: none;
  }

  .bh__go:hover {
    color: var(--cw-paper);
    text-decoration: underline;
  }

  .bh__sec {
    margin-top: 3.25rem;
  }

  .bh__sec h2,
  .bh__by h2 {
    margin: 0 0 1rem;
    padding: 0;
    border: 0;
  }

  .bh__sub {
    margin: -0.5rem 0 1rem;
    color: var(--cw-ink-soft);
  }

  /* The key is also the filter. */
  .bh__lines {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(15.5rem, 100%), 1fr));
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .bh__lines button {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 0.15rem 0.75rem;
    align-items: start;
    padding: 0.85rem 1rem;
    border: 1px solid var(--cw-hairline-strong);
    border-top: 6px solid var(--line);
    border-radius: var(--cw-radius-lg);
    background: var(--cw-paper-raised);
    color: var(--cw-ink);
    font: inherit;
    text-align: left;
    cursor: pointer;
  }

  .bh__lines button:hover {
    border-color: var(--line);
  }

  .bh__lines button[aria-pressed='true'] {
    border-color: var(--line);
    outline: 2px solid var(--line);
    outline-offset: -1px;
  }

  .bh__lines button[aria-pressed='true'] .bh__count::before {
    content: '\2713\00a0';
  }

  .bh__lines button:focus-visible {
    outline: 3px solid var(--cw-focus, var(--cw-primary));
    outline-offset: 3px;
  }

  .bh__letter {
    display: grid;
    place-items: center;
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    background: var(--line);
    color: var(--cw-line-on);
    font-weight: 700;
  }

  .bh__line-words strong,
  .bh__line-words span {
    display: block;
  }

  .bh__line-words span {
    margin-top: 0.15rem;
    font-size: var(--cw-text-sm);
    line-height: 1.4;
    color: var(--cw-ink-soft);
  }

  .bh__count {
    grid-column: 2;
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--line);
  }

  .bh__plain {
    display: none;
  }

  @media (scripting: none) {
    .bh__lines,
    .bh__search {
      display: none;
    }
    .bh__plain {
      display: block;
    }
  }

  .bh__trips,
  .bh__cards {
    display: grid;
    gap: 1.25rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .bh__trips {
    grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
  }

  .bh__trips > li,
  .bh__cards > li {
    margin: 0;
    border: 1px solid var(--cw-hairline);
    border-radius: 1rem;
    background: var(--cw-paper-raised);
  }

  .bh__trips > li {
    padding: 1.25rem 1.35rem;
  }

  .bh__trips h3 {
    margin: 0 0 0.9rem;
    font-size: var(--cw-text-lg);
  }

  .bh__trips ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .bh__trips ol li {
    position: relative;
    margin: 0;
    padding: 0 0 1.1rem 1.9rem;
    line-height: 1.4;
  }

  .bh__trips ol li:last-child {
    padding-bottom: 0;
  }

  .bh__trips ol li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.1rem;
    z-index: 1;
    box-sizing: border-box;
    width: 1.15rem;
    height: 1.15rem;
    border: 4px solid var(--line);
    border-radius: 50%;
    background: var(--cw-paper-raised);
  }

  .bh__trips ol li:not(:last-child)::after {
    content: '';
    position: absolute;
    left: calc(0.575rem - 2.5px);
    top: 1rem;
    bottom: -0.3rem;
    width: 5px;
    background: var(--line);
  }

  .bh__trips ol span {
    font-size: 0.8125rem;
    white-space: nowrap;
    color: var(--cw-ink-soft);
  }

  .bh__bar {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.75rem;
  }

  .bh__bar h2 {
    margin: 0;
  }

  .bh__search {
    flex: 0 1 20rem;
    font-size: var(--cw-text-sm);
    font-weight: 600;
  }

  .bh__search input {
    display: block;
    box-sizing: border-box;
    width: 100%;
    margin-top: 0.3rem;
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: var(--cw-radius-lg);
    background: var(--cw-paper-raised);
    color: var(--cw-ink);
    font: inherit;
    font-size: 1rem;
    font-weight: 400;
  }

  .bh__status {
    margin: 0 0 1rem;
    color: var(--cw-ink-soft);
  }

  .bh__clear {
    margin: 0 0 1.1rem;
    padding: 0.45rem 0.9rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: var(--cw-radius-lg);
    background: none;
    color: var(--cw-ink);
    font: inherit;
    font-size: var(--cw-text-sm);
    font-weight: 600;
    cursor: pointer;
  }

  .bh__clear:hover {
    border-color: var(--cw-ink);
  }

  .bh__cards {
    grid-template-columns: repeat(auto-fill, minmax(min(19rem, 100%), 1fr));
  }

  .bh__cards > li {
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .bh__cards > li:hover {
    border-color: var(--line);
  }

  .bh__cards > li:has(h3 a:focus-visible) {
    outline: 3px solid var(--cw-focus, var(--cw-primary));
    outline-offset: 2px;
  }

  .bh__cards img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }

  /* The post's line, or both of them, runs under its picture. */
  .bh__card {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 1.1rem 1.25rem 1.2rem;
    border-top: 6px solid;
    border-image: linear-gradient(90deg, var(--line) 50%, var(--line2) 50%) 1;
  }

  .bh__card h3 {
    margin: 0.5rem 0 0.5rem;
    font-size: var(--cw-text-xl);
    line-height: 1.25;
  }

  .bh__card h3 a {
    color: var(--cw-ink);
    text-decoration: none;
  }

  .bh__card h3 a::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  .bh__card h3 a:focus-visible {
    outline: none;
  }

  .bh__cards > li:hover h3 a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .bh__card p {
    margin: 0 0 0.9rem;
    font-size: 0.97rem;
    color: var(--cw-ink-soft);
  }

  .bh__card .bh__badges {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.2rem 0.9rem;
    margin: 0;
  }

  .bh__no {
    font-size: 0.8125rem;
    font-weight: 700;
    color: var(--cw-ink);
  }

  .bh__card .bh__meta {
    margin: auto 0 0;
    font-size: 0.8125rem;
  }

  .bh__by {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    margin-top: 3.25rem;
    padding: 1.5rem;
    border-radius: 1rem;
    background: var(--cw-primary-soft);
  }

  .bh__by h2 {
    margin-bottom: 0.4rem;
    font-size: var(--cw-text-xl);
  }

  .bh__by p {
    max-width: 44rem;
    margin: 0;
  }

  .bh__by img {
    flex: none;
    width: 7rem;
    height: 7rem;
    border-radius: 50%;
    object-fit: cover;
  }

  @media (max-width: 560px) {
    .bh__lines {
      grid-template-columns: 1fr 1fr;
    }
    .bh__lines button {
      padding: 0.7rem 0.75rem;
      column-gap: 0.55rem;
    }
    .bh__line-words span {
      display: none;
    }
    .bh__by {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  :global(html[data-view='simple']) .bh__first img,
  :global(html[data-view='simple']) .bh__cards img {
    display: none;
  }
</style>
