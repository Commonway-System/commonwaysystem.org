<script lang="ts">
  import { page } from '$app/state'
  import type { BlogPostMeta } from '$lib/blog-lines.js'
  import Icon from '../Icon.svelte'
  import LineBadge from './LineBadge.svelte'

  // Goes under a post's "## Where to next" heading: the next stop on each of
  // its lines, worked out from the posts, then the post's own `transfers`
  // (frontmatter) into the guidebook.
  const { fm }: { fm: { transfers?: { title: string, href: string, text: string }[] } } = $props()

  const posts = $derived([...(page.data.blogPosts as BlogPostMeta[])].sort((a, b) => a.stop - b.stop))
  const here = $derived(posts.find(p => p.routePath === page.url.pathname))

  const nexts = $derived.by(() => {
    if (!here)
      return []
    const out: { line: string, post: BlogPostMeta, label: string }[] = []
    for (const line of here.lines) {
      const on = posts.filter(p => p.lines.includes(line) && p.stop !== here.stop)
      const next = on.find(p => p.stop > here.stop)
      const pick = next ?? on.at(-1)
      if (pick && !out.some(o => o.post.stop === pick.stop))
        out.push({ line, post: pick, label: next ? 'Next stop' : 'Previous stop' })
    }
    return out
  })
</script>

<div class="pe" data-skim-keep>
  <ul>
    {#each nexts as { line, post, label } (post.stop)}
      <li class="pe__next" style:--line={`var(--cw-line-${line})`}>
        <p class="pe__label"><LineBadge {line} /> <span>{label}</span></p>
        <p class="pe__title"><a href={post.routePath}>{post.title}</a></p>
        <p>{post.minutes} min read</p>
      </li>
    {/each}
    {#each fm.transfers ?? [] as t (t.href)}
      <li>
        <p class="pe__label"><span>Transfer to the guidebook</span></p>
        <p class="pe__title"><a href={t.href}>{t.title}</a></p>
        <p>{t.text}</p>
      </li>
    {/each}
  </ul>
  <p class="pe__all"><a href="/blog/">See every stop on the line map <Icon name="arrow-right" size={16} /></a></p>
</div>

<style>
  .pe ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(17rem, 100%), 1fr));
    gap: 0.9rem;
    margin: 0 0 1rem;
    padding: 0;
    list-style: none;
  }

  .pe li {
    position: relative;
    margin: 0;
    padding: 1rem 1.15rem;
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
    background: var(--cw-paper-raised);
  }

  .pe__next {
    border-top: 6px solid var(--line) !important;
  }

  .pe li:hover {
    border-color: var(--cw-ink-faint);
  }

  .pe li:has(a:focus-visible) {
    outline: 3px solid var(--cw-focus, var(--cw-primary));
    outline-offset: 2px;
  }

  .pe li p {
    margin: 0;
    font-size: var(--cw-text-sm);
    line-height: 1.5;
    color: var(--cw-ink-soft);
  }

  .pe li .pe__label {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.2rem 0.75rem;
    min-height: 1.5rem;
    font-size: 0.8125rem;
    font-weight: 600;
  }

  .pe li .pe__title {
    margin: 0.35rem 0 0.3rem;
    font-family: var(--cw-font-display);
    font-size: 1.0625rem;
    font-weight: 600;
    line-height: 1.3;
  }

  .pe__title a {
    color: var(--cw-ink);
    text-decoration: none;
  }

  .pe__title a::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  .pe__title a:focus-visible {
    outline: none;
  }

  .pe li:hover .pe__title a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .pe__all a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 1.5rem;
    font-weight: 600;
  }
</style>
