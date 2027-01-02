<script lang="ts">
  import { onMount } from 'svelte'
  import { page } from '$app/state'
  import { blogDate } from '$lib/blog-lines.js'
  import type { BlogPostMeta } from '$lib/blog-lines.js'
  import { thumbUrl } from '$lib/thumbs.js'
  import Icon from '../Icon.svelte'
  import LineBadge from './LineBadge.svelte'

  // The top of every blog post: title, byline, picture, the 30-second version
  // and the Skim / Read in full switch. The first line of each post's body.
  // Everything comes from the post's frontmatter; the minutes come from
  // blog/+layout.server.ts.
  const { fm }: { fm: Record<string, any> } = $props()

  const post = $derived((page.data.blogPosts as BlogPostMeta[]).find(p => p.routePath === page.url.pathname))
  const lines = $derived(post?.lines ?? [])
  const image = $derived(fm.image as string | undefined)

  let root: HTMLElement | undefined = $state()
  let skim = $state(false)
  let ready = $state(false)

  // Skim keeps each section's heading, its first paragraph (which always
  // carries the answer), its numbered steps and anything marked data-skim-keep
  // (the tools), and adds a button that opens the rest of that one section. The post is plain
  // markdown, so this works on the finished page and puts it back afterwards.
  let undo: (() => void) | undefined
  function setSkim(on: boolean) {
    undo?.()
    undo = undefined
    skim = on
    const content = root?.closest('.cw-content')
    if (!on || !content)
      return
    const buttons: HTMLElement[] = []
    const hidden: Element[] = []
    for (const h2 of content.querySelectorAll(':scope > h2')) {
      if (h2.id === 'references' || h2.id === 'where-to-next')
        continue
      const rest: Element[] = []
      let first: Element | undefined
      for (let el = h2.nextElementSibling; el && el.tagName !== 'H2' && !el.matches('.page__meta'); el = el.nextElementSibling) {
        if (!first && el.tagName === 'P')
          first = el
        else if (!el.matches('[data-skim-keep], .cw-ranked'))
          rest.push(el)
      }
      if (!first || !rest.length)
        continue
      rest.forEach(el => el.setAttribute('data-skim-off', ''))
      hidden.push(...rest)
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'skim-more'
      button.textContent = 'Read this part'
      const about = document.createElement('span')
      about.className = 'cw-sr-only'
      const title = h2.cloneNode(true) as HTMLElement
      title.querySelector('.svp-heading-anchor')?.remove()
      about.textContent = `: ${title.textContent}`
      button.append(about)
      button.addEventListener('click', () => {
        rest.forEach(el => el.removeAttribute('data-skim-off'))
        button.remove()
        // Keep the reader's place for the next Tab.
        rest[0].setAttribute('tabindex', '-1')
        ;(rest[0] as HTMLElement).focus({ preventScroll: true })
      })
      first.after(button)
      buttons.push(button)
    }
    undo = () => {
      buttons.forEach(b => b.remove())
      hidden.forEach(el => el.removeAttribute('data-skim-off'))
    }
  }

  onMount(() => {
    ready = true
    return () => undo?.()
  })
</script>

<header class="post-head" bind:this={root} style:--line={`var(--cw-line-${lines[0]})`} style:--line2={`var(--cw-line-${lines[1] ?? lines[0]})`}>
  <p class="ph__top" data-pagefind-ignore>
    <a class="ph__back" href="/blog/"><Icon name="arrow-left" size={16} /> Line map</a>
    <span class="ph__stop">Stop {fm.stop}</span>
    {#each lines as l (l)}<LineBadge line={l} href={`/blog/?line=${l}`} />{/each}
  </p>
  <h1 data-pagefind-weight="10">{fm.title}</h1>
  <p class="ph__lede">{fm.description}</p>
  <div class="ph__by">
    <img src="/photos/kevinyoung.png" srcset={`${thumbUrl('/photos/kevinyoung.png', 160)} 160w`} sizes="44px" alt="" width="44" height="44" decoding="async" />
    <p>By <a href="/about/commonway-system/#about-the-author">Kevin Young</a><br /><time datetime={fm.date}>{blogDate(String(fm.date))}</time> <span aria-hidden="true">&middot;</span> {post?.minutes} min read</p>
  </div>
  {#if image}
    <img
      class="ph__pic"
      src={image}
      srcset={`${thumbUrl(image, 768)} 768w, ${thumbUrl(image, 1280)} 1280w`}
      sizes="(min-width: 50rem) 46rem, calc(100vw - 3rem)"
      alt={fm.imageAlt ?? ''}
      width="1280"
      height="720"
      fetchpriority="high"
      decoding="async"
    />
  {/if}
  <div class="ph__brief">
    <p class="ph__brief-title">The 30-second version</p>
    <ul>
      {#each fm.takeaways ?? [] as t (t)}<li>{t}</li>{/each}
    </ul>
    {#if ready}
      <div class="ph__mode" role="group" aria-label="How much to show">
        <button type="button" aria-pressed={!skim} onclick={() => setSkim(false)}>Read in full</button>
        <button type="button" aria-pressed={skim} onclick={() => setSkim(true)}>Skim</button>
        <span role="status">{skim ? 'Showing the main point of each part.' : ''}</span>
      </div>
    {/if}
  </div>
</header>

<style>
  .ph__top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem 1.1rem;
    margin: 0 0 1.25rem;
    font-size: 0.8125rem;
  }

  .ph__back {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 1.5rem;
    font-weight: 600;
  }

  .ph__stop {
    font-weight: 700;
  }

  .post-head h1 {
    margin: 0 0 0.9rem;
    font-size: clamp(2.1rem, 1.5rem + 2.4vw, 3.1rem);
    line-height: 1.1;
    text-wrap: balance;
  }

  .ph__lede {
    margin: 0 0 1.4rem;
    font-size: 1.2rem;
    line-height: 1.55;
    color: var(--cw-ink-soft);
  }

  .ph__by {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-bottom: 1.5rem;
    font-size: var(--cw-text-sm);
    line-height: 1.5;
  }

  .ph__by img {
    flex: none;
    border-radius: 50%;
    object-fit: cover;
  }

  .ph__by p {
    margin: 0;
    color: var(--cw-ink-soft);
  }

  /* The post's line, or both of them, runs under its picture. */
  .ph__pic {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: auto;
    border-bottom: 8px solid;
    border-image: linear-gradient(90deg, var(--line) 50%, var(--line2) 50%) 1;
  }

  .ph__brief {
    margin: 1.75rem 0 2.25rem;
    padding: 1.35rem 1.5rem 1.4rem;
    border: 1px solid var(--cw-hairline);
    border-radius: 1rem;
    background: var(--cw-paper-raised);
  }

  .ph__brief-title {
    margin: 0 0 1rem;
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-lg);
    font-weight: 600;
  }

  /* Three stops on the post's own line. */
  .ph__brief ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .ph__brief li {
    position: relative;
    margin: 0;
    padding: 0 0 1rem 2.1rem;
    line-height: 1.5;
  }

  .ph__brief li:last-child {
    padding-bottom: 0;
  }

  .ph__brief li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.15rem;
    z-index: 1;
    box-sizing: border-box;
    width: 1.25rem;
    height: 1.25rem;
    border: 4px solid var(--line);
    border-radius: 50%;
    background: var(--cw-paper-raised);
  }

  .ph__brief li:not(:last-child)::after {
    content: '';
    position: absolute;
    left: calc(0.625rem - 2.5px);
    top: 1.1rem;
    bottom: -0.3rem;
    width: 5px;
    background: var(--line);
  }

  .ph__mode {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin-top: 1.25rem;
    padding-top: 1.1rem;
    border-top: 1px solid var(--cw-hairline);
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .ph__mode button,
  :global(.cw-content > .skim-more) {
    padding: 0.45rem 0.95rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: 2rem;
    background: var(--cw-paper-raised);
    color: var(--cw-ink);
    font: inherit;
    font-size: var(--cw-text-sm);
    font-weight: 600;
    cursor: pointer;
  }

  .ph__mode button:hover,
  :global(.cw-content > .skim-more:hover) {
    border-color: var(--cw-ink);
  }

  .ph__mode button[aria-pressed='true'] {
    border-color: var(--cw-ink);
    background: var(--cw-ink);
    color: var(--cw-paper);
  }

  .ph__mode button[aria-pressed='true']::before {
    content: '\2713\00a0';
  }

  :global(.cw-content > .skim-more) {
    display: block;
    margin: 0 0 1.1rem;
  }

  :global(.cw-content > [data-skim-off]) {
    display: none !important;
  }

  :global(.cw-content > [tabindex='-1']:focus) {
    outline: none;
  }

  @media print {
    .ph__mode {
      display: none;
    }
  }

  /* Section headings: each is a stop on the way down the page. */

  :global(.cw-content:has(> .post-head) > h2:not(#references)) {
    padding: 0;
  }

  :global(.cw-content:has(> .post-head) > h2:not(#references)::before) {
    position: static;
    display: inline-block;
    box-sizing: border-box;
    width: 0.8em;
    height: 0.8em;
    margin-right: 0.45em;
    border: 0.19em solid var(--cw-primary);
    border-radius: 50%;
    background: none;
    vertical-align: -0.04em;
  }

  /* The contents list as a line of stops: filled once you've passed them. */
  :global(.shell--post .toc) {
    margin-top: 2.5rem;
    padding-left: 1.5rem;
  }

  :global(.shell--post .toc .toc__link) {
    position: relative;
    padding: 0.5rem 0 0.5rem 1.9rem;
    border: 0;
    font-size: 0.875rem;
  }

  :global(.shell--post .toc .toc__link::before) {
    content: '';
    position: absolute;
    left: 0.15rem;
    top: 0.62rem;
    z-index: 1;
    box-sizing: border-box;
    width: 1rem;
    height: 1rem;
    border: 3px solid var(--cw-primary);
    border-radius: 50%;
    background: var(--cw-paper);
  }

  :global(.shell--post .toc .toc__link:not(:last-child)::after) {
    content: '';
    position: absolute;
    left: calc(0.65rem - 2px);
    top: 1.2rem;
    bottom: -0.8rem;
    width: 4px;
    background: var(--cw-primary);
  }

  :global(.shell--post .toc .toc__link:has(~ .toc__link--current)::before) {
    background: var(--cw-primary);
  }

  :global(.shell--post .toc .toc__link--current::before) {
    background: var(--cw-ink);
    border-color: var(--cw-ink);
    box-shadow: 0 0 0 3px var(--cw-paper), 0 0 0 5px var(--cw-primary);
  }

  :global(html[data-view='simple'] .cw-content:has(> .post-head) > h2:not(#references)) {
    border-top: 0;
  }

  :global(html[data-view='simple']) .ph__pic,
  :global(html[data-view='simple']) .ph__by img {
    display: none;
  }
</style>
