---
paths:
  - "src/routes/blog/**"
  - "src/lib/blog-lines.ts"
  - "src/lib/server/blog.ts"
  - "src/lib/theme/components/blog/**"
---

# The Blog

Topics are transit lines and posts are stops. The map, the library, trips, "Where to next", RSS and JSON-LD all come from each post's frontmatter. There is nothing to draw by hand.

## Adding a post

1. Make `src/routes/blog/<slug>/+page.md`. Copy the frontmatter of an existing post:
   - `title`, `description`, `date` (the publish date), `llms`, `hideTitle: true`
   - `stop`: the next free number. Permanent, never reused.
   - `lines`: one or two of `safer`, `traffic`, `action`, `behind` (`src/lib/blog-lines.ts`). Two make an interchange.
   - `image` and `imageAlt`: a 1280x720 picture in `static/diagrams/`, then `pnpm run thumbs`.
   - `takeaways`: three sentences. `transfers`: two links into the guidebook (`title`, `href`, `text`).
   The build stops if a required field is missing or a stop number repeats.
2. The body is `<PostHead fm={fm} />`, the post, `## Where to next`, `<PostEnd fm={fm} />`, `## References`. **Write `fm={fm}`, not `{fm}`:** the markdown step prints the short form as text.
3. **The first paragraph of every `##` section carries its answer**, because Skim shows only that, numbered `cw-ranked` steps and anything marked `data-skim-keep`.
4. Consider a line in `blogTrips` (Plan a trip). The map shows the newest eight stops.

## Voice

By Kevin Young, speaking to "you", reader first. Open with a real, sourced case. Never invent a personal story for Kevin. Short numbered sources, each read directly. Say when a number or rule is the Commonway System's own. Editorial rules are the Brand Guide's.

## How it fits together

- `src/lib/server/blog.ts` reads the posts (server only, so their text never ships to readers); `blog/+layout.server.ts` gives the list to the index and every post as `page.data.blogPosts`.
- `components/blog/`: `BlogHome` (index), `LineMap`, `LineBadge`, `PostHead`, `PostEnd`, `ClaimCard` (claim and answer, native `<details>`), and three tools, `StreetOdds`, `StroadTest`, `LetterBuilder`. Import them from their own files, not the components index.
- A line that meets another bends to it on the map. Wide and narrow maps are two SVGs from the same numbers; the stops themselves are one ordered list of links.
- `--cw-line-*` tokens: 4.5:1 or better on paper and raised paper in every theme. Every line also shows its letter and name.
- The index keeps `?line=` and `?q=` in the address (`url-state.md`).
- Each tool needs plain content with no JavaScript (`@media (scripting: none)`) and in the text copies: add its controls to `DROP_SELECTORS` in `scripts/generate-text-pages.mjs`.
- Nothing is stored. No read-tracking: that would need a Privacy Policy change and Kevin's say-so.
- Picture prompts and method: `docs/review/blog-illustrations/`.
