# CLAUDE.md

The Commonway System is a street-design guidebook (patterns, Retrofit Strategies, a Guide and a Media Gallery), published as a static SveltePress site at commonwaysystem.org.
Kevin does all Commonway System work in Claude Code now: research, drafting, decisions and implementation. Planning no longer lives in a separate chat.

@docs/decisions.md

- Voice, page structure and editorial rules live on `/about/brand-guide/` (Voice attributes, Two kinds of page, Editorial standards, Citation format). Follow that page for all content; don't restate its rules here.

This file is a short index. Detail lives in `docs/engineering/` (read when relevant) and `.claude/rules/` (loads automatically when matching files are touched); see the pointer index at the end.

**Keeping these docs useful:** when something changes, update the doc that describes it in the same session, so each file says what is true now; move text that's no longer true into `docs/engineering/history.md` rather than deleting it. Put a new lesson in the most specific place: a rule file when it applies to certain paths, a `docs/engineering/` file when it's reference, CLAUDE.md only when every session needs it. Keep CLAUDE.md and each rule file under 200 lines. Before describing a component as used or unused, count its uses (a Python scan of `src/**/*.svelte` and `src/routes/**/*.md` for `<Name`; zsh breaks grep patterns like `<Name[ />]`).

## Commands

```sh
pnpm install       # NOT npm install, see below
pnpm run dev        # dev server, usually http://localhost:5173
pnpm run build      # first scripts/stamp-version.mjs (package.json version = today's CalVer, local only), then a static build to build/ (HTML/CSS/JS, no server needed at runtime), then in order: scripts/generate-text-pages.mjs (text-only pages in build/text/, a markdown version of every page at build/<route>.md, build/llms-full.txt), scripts/generate-agent-files.mjs (build/<route>.jsonld + schemamap.xml, the OKF bundle in build/okf/ + okf.tar.gz), scripts/build-search-index.mjs (Pagefind index in build/pagefind/), scripts/make-agency-pages.mjs --built (fails if agency data got into a script, warns when a state's page is too heavy), scripts/make-thumbs.mjs --check (warns about missing image thumbnails)
pnpm run preview    # serve build/ locally to sanity-check the static output
pnpm run check      # svelte-kit sync && svelte-check --tsconfig ./tsconfig.json
pnpm run thumbs     # make the small copies (160px and 480px WebP) of any new or changed content image, then COMMIT them
node scripts/qa/netlify-like.mjs build 5180          # serve the BUILT site like Netlify, on 127.0.0.1 only (applies static/_headers incl. CSP, gzip, 404.html); also preview_start "commonway-build"
node scripts/qa/clicks.mjs                           # click-through of the built site on :5180 (search, directory, media filters, Pattern viewer, Back); PASS/FAIL per check. Not finished after 110 seconds in one go (2026.12.30): run its groups side by side (`clicks.mjs search`, `dialog`, `agencies`, `media`, `viewer`, `nav`)
node scripts/qa/qa.mjs http://localhost:5180 / /about/   # axe + console warnings (CSP, hydration) in light/dark at 1280 and 375; see the file header for --modes/--storage/--setup
node scripts/qa/viewer-shots.mjs --out=<scratch dir> --pages=col,colplan   # Pattern viewer screenshots per drawing style, theme and width (dev server by default; --base for the built site); see the file header
node scripts/qa/sweep.mjs /some/page/ /another/       # built site on :5180: sideways scroll, broken images, and code showing as text, which check, build and axe all miss
node scripts/qa/index-pages.mjs                      # uses /patterns/ and /retrofits/ on the built site: search, filters, Back, no JavaScript (under a minute)
node scripts/qa/diagram-shots.mjs <out dir> <pages>   # photographs every Guide diagram at 1280 and 375; reports overflow and broken images (dev server)
python3 scripts/qa/check-headers.py                  # after a build: flags any header two _headers rules both set (Netlify merges them into invalid values)
```

- **pnpm, not npm**, for any dependency change. `ERR_PNPM_IGNORED_BUILDS` is fixed in `pnpm-workspace.yaml`'s `allowBuilds:`. Details: `docs/engineering/architecture.md`.
- **No test suite, no lint.** `pnpm run check` is the only automated check; it passes with zero errors and zero warnings as of 2026.11.10, so any error is new. It doesn't catch visual regressions or broken internal links: run a real `pnpm run build` (adapter-static `strict: true` fails on any dead `#id` or route) after adding cross-linked pages.
- **To verify without publishing,** run the build's steps without the version stamp, so `package.json` stays clean: `pnpm exec vite build && node scripts/generate-text-pages.mjs && node scripts/generate-agent-files.mjs && node scripts/build-search-index.mjs && node scripts/make-agency-pages.mjs --built && node scripts/make-thumbs.mjs --check`. Use the real `pnpm run build` only on the day of a push. **Never run `pnpm run check` and `pnpm run build` at the same time:** after the version stamp both reinstall packages, collide, and the build fails (2026.12.30; `pnpm install` fixes it).
- **Passing checks are not proof for interactive pages.** Check, build and axe all passed on 2026.11.10 with the search page stuck in an endless URL loop. After a dependency upgrade or any change to navigation or URL-synced state, run `clicks.mjs` as well.
- **`qa.mjs` and `clicks.mjs` may not exit after printing their totals** ("axe violations: N", "N failing"): run them in the background, wait for that line in the log, then stop the process. A log without the line is an unfinished run, not a pass. Split a long `qa.mjs` page list into several runs side by side. A `--storage` display setting with a wrong value is silently ignored: read `document.documentElement.dataset` to confirm it took effect. Simplified view: `--setup="document.documentElement.dataset.view='simple'"`.
- `qa.mjs` borrows puppeteer-core and axe-core from `/Users/kevinyoung/Documents/pro-how-com/scripts/qa/node_modules` and runs light and dark at 1280 and 375 by default. Lighthouse recipe and caveats: `docs/engineering/accessibility.md`.
- `pnpm run build` stops the dev server; `preview_start` again before browser checks. The shell is zsh: quote separators (`echo "---"`), no `timeout`, unmatched globs abort the command.
- **Images:** any time an image is added or replaced (`static/patterns/`, `static/media-assets/`, `static/photos/`, `static/diagrams/`, or a local `image:` in frontmatter), run `pnpm run thumbs` and commit the `thumbs/` files in the same session. Details: `docs/engineering/search-and-text-pages.md`.

## Standing rules

**Accessibility check on every change, of the WHOLE page it touches** (every page type, for a component or style change), however small. Full rule and the in-pane axe recipe: `docs/engineering/accessibility.md`.
1. axe on each touched page with tags `wcag2a, wcag2aa, wcag21aa, wcag22aa, best-practice`, light and dark, desktop and 375px (`qa.mjs` does all four). Zero violations, or fix it, or flag a real judgment call and record it in `/about/accessibility-policy/`'s Known limitations.
2. The mindset review axe can't do: heading order, alt text, link text, color never the only signal, real buttons/links with visible focus and 24x24 px targets, table headers, pause paths and reduced motion, `<details>` checked expanded, 375px, largest text size, high contrast, Simplified view, focus not hidden under sticky bars.
3. Compute contrast with the WCAG formula, don't eyeball it: 4.5:1 text, 3:1 UI and focus indicators, both themes.
4. Fix genuine failures directly; flag judgment calls. Don't bypass `PageLayout` (skip link, `<main>`, text-only build).
5. Keep `/about/accessibility-policy/` true and mention changes in that day's changelog entry.
6. Say in the final report what was checked and what wasn't. Never claim conformance. A full-site scan is reserved for the Website specification audit.

**Publishing.** A push to `main` is a publish (Netlify builds on push; no staging). Before pushing: look at `git status`, `git diff --stat` and `git log origin/main..HEAD` for other sessions' work, and at `git worktree list` / `git branch -a` for work another session left on its own branch (report an unmerged branch to Kevin; don't merge it into a publish unasked); `pnpm run build` green (it also sets `package.json`'s `version` to today's CalVer; commit `package.json` with the push); one change per item added to today's entry in `src/lib/data/releases.ts` (format: `.claude/rules/releases.md`), including a line for every unpushed commit from other sessions, and with any entries those commits filed under an earlier, unpublished date moved to today's (the changelog date is the publish date); the standing accessibility check also covers those sessions' pages; the build note doubles as the commit message, ending with the attribution line the session's system reminder gives. Historical changelog entries stay as written. The push also tags `v<CalVer>` and writes that day's GitHub Release from `releases.ts` automatically (`.github/workflows/release.yml`); never tag or release by hand. Details: `docs/engineering/architecture.md`, Deployment.

**Push procedure.** `origin` is HTTPS and needs `GITHUB_TOKEN` from `.env` (gitignored; never echo it or print `.env`):
`TOKEN=$(grep '^GITHUB_TOKEN=' .env | cut -d= -f2-); git -c http.extraheader="Authorization: Basic $(printf 'x-access-token:%s' "$TOKEN" | base64)" push origin main`

**Working conventions** (full text: `docs/engineering/conventions.md`):
- Kevin wants token use kept low: hand well-scoped work to subagents on Sonnet or Opus, give each its own files so they can't collide, and keep the main session for review, verification and anything that needs judgment. Review each subagent's diff and re-run the checks yourself; a subagent's report is not proof.
- Don't commit or push until Kevin asks. He often answers "Not yet" and keeps adding work; keep it uncommitted and add each piece to the same day's changelog entry.
- Verify UI changes in a real browser (light, dark, a narrow width) before calling them done; `check` won't catch visual problems.
- Verify a claim (a spec's, a spoken one, or your own memory) against the current files or sources before acting on it.
- Links: report 403s, timeouts and dead links as findings; never swap a link silently. Curl 403s from NACTO, AASHTO, SWOV and highways.dot.gov are bot walls; confirm in the Browser pane, or for NACTO in Kevin's Chrome (Claude in Chrome), where its pages opened with no check on 2026.12.26 but showed one on 2026.12.29. Never get past a bot check.
- Fix genuine bugs and contrast failures directly; flag content and design judgment calls to Kevin.
- After drafting content from any written instructions, re-read the rendered page for sentences addressed to Claude rather than to a reader (leaked meta-notes).
- Work now arrives as direct requests or through `/guide-page`, not as tickets from a separate chat. Past ticket lessons are in `docs/engineering/history.md`.

## Architecture essentials

- **SveltePress (SvelteKit) with a fully custom theme** in `src/lib/theme/`, registered from `vite.config.ts` via `commonwayTheme()`. Pages are `src/routes/**/+page.md` (frontmatter + markdown + Svelte). Brand tokens live only in `src/lib/theme/styles/tokens.css`.
- **Top-level structure:** Home / Guide / Patterns / Retrofits / Media / Reference / Blog / About, matching the navbar in `vite.config.ts`. Guide sections: Core Concepts, Using the System, Make It Happen; `/guide/` is Start Here, the front door to the whole publication.
- **The sidebar is a manual tree in `vite.config.ts`** (keyed by route prefix), not generated from the routes folder. A new page needs a sidebar entry (and, for a Guide page, a line in Start Here), or it's unreachable. Cards on the Pattern and Retrofit indexes come from each page's frontmatter; a new Retrofit also needs a line in `src/lib/data/retrofit-problems.ts`. Road Agency Directory state pages (`partOf:` frontmatter) are left out of the sidebar on purpose. `PageNav` prev/next follows sidebar order. The build logs a `Site map:` warning for any page the sidebar misses.
- **Shared counts:** `src/lib/pattern-count.ts` exports `patternPageCount` and `retrofitStrategyCount`. Never hardcode either number in a page.
- **SvelteKit 3** (since 2026.11.10): there is no `svelte.config.js`; its settings are `svelteKitOptions` in `vite.config.ts`. `$lib` is declared there by hand as an alias (Kit prints a deprecation notice on every check; expected). Import `$app/env`, not `$app/environment`. TypeScript stays on 6 until SvelteKit and svelte-check accept 7.
- **Keep per-page data out of shared code.** `PageLayout` and everything it imports (`schema/page.ts`, `search-meta.ts`, `page-header.ts`) ship on every page. A page with a large data list builds its JSON-LD in its own module and renders it itself (`schema/agencies.ts`, `schema/media.ts`, `schema/blog.ts`). After adding a data-heavy page, check what the homepage preloads.
- **Static-site constraints:** `adapter-static`, `strict: true`, everything prerenders; no server at runtime. A new `+server.ts` needs `export const prerender = true` and, if nothing links to it, an entry in `prerender.entries` under `svelteKitOptions` in `vite.config.ts` (SvelteKit 3 has no `svelte.config.js`). Redirects go in `static/_redirects` (only testable once deployed). New third-party hosts must be added to the CSP in `static/_headers`. "Last updated" and the navbar version come from git at build time.
- **Every page gets a text-only copy (`/text/...`), a markdown copy (`<route>.md`), JSON-LD and a search entry automatically**, generated from the rendered HTML after the build; none of these exist under `pnpm run dev`. Data rendered as one page's list (Media items, road agencies) is not indexed from that page: it needs its own Pagefind records in `scripts/build-search-index.mjs` and its own JSON-LD module (never data in `schema/page.ts`) (checklist: `docs/engineering/search-and-text-pages.md`, "four places").
- Deployment: Cloudflare (DNS, SSL Full strict) in front of Netlify (`netlify.toml`, Node 24); repo `github.com/Commonway-System/commonwaysystem.org`, branch `main`.

## Work in progress

**Status, end of 2027.01.01:** the live site is v2027.01.01 as pushed that morning. Newer work is committed on `main` but NOT pushed: North Carolina in the Road Agency Directory, the Transit build-out, the new Pattern and Retrofit indexes, the directory split into state pages, the agency link checker, the Link and Place Guide page, the Guide diagrams, the Safer crossing upgrade, pictures on the homepage cards, our own pictures for 40 Media items, 40 new Media items, and the rebuilt Blog. Nothing is half-done. Confirm with `git status` and `git log origin/main..HEAD`. No other branch or worktree has work.

**Guide diagrams and Safer crossing upgrade (finished and committed, not published):** 60 diagrams on 24 Guide pages, a picture with every button's answer, and the new Retrofit `RFT-INT-05`. Done and checked: history.md, "Guide diagrams". Questions for Kevin: `docs/review/rft-int-05.md`.

**Indexes, directory and Link and Place (finished, not published):** built, tested and approved by Kevin. How it was done: history.md, "Indexes, directory split and Link and Place"; what's left: known-gaps.md, "Index, directory and Link and Place work".

**Transit build-out (finished, not published):** 23 new pattern pages (seven `TRN`, eleven Facilities, two Intersections, three Elements) and six new Guide pages, all drawn and pictured; Kevin approved the pictures and asked for no changes to the positions. Details, and what wasn't checked: history.md, "Transit build-out". Before editing one of these pages, read its notes in `docs/review/patterns/transit-2027/` (Guide pages: `docs/review/guide-2027/`).

**Before publishing it,** besides the usual steps under Publishing: recheck PROWAG's legal status (pages state it as of a date) and the New York congestion-pricing appeal and figures (`/guide/pricing-managing-traffic/`, `/blog/one-more-lane/`); run Lighthouse on the homepage, `/media/`, `/blog/`, one blog post and two or three Guide pages with button diagrams (`/guide/`, `/guide/what-makes-good-transit/`), not measured since the pictures and the 40 new Media items went in; if the push is after 2027.01.01, move the unpublished changelog entries to that day's block and set the five new posts' `date:` to it (`.claude/rules/releases.md`; compare with `git show origin/main:src/lib/data/releases.ts`). Speed was compared with the published version and matches (history.md, "Indexes, directory split").

**Homepage and Media pictures (finished and committed, not published):** the "What brings you here?" cards show the Start Here diagram's pictures, and every media item now has a picture, 40 of them ours and labeled "Our illustration". How: history.md, "Homepage and Media pictures"; questions for Kevin: known-gaps.md, "Media pictures".

**40 more Media items (finished and committed, not published):** MED-210 to MED-249 (27 videos, 9 articles, 4 podcasts; 249 in all), for pages that had none. Kevin hasn't reviewed them one by one. How, and what wasn't checked: history.md, "40 more Media items"; what to look at: known-gaps.md, "40 new Media items".

**Blog (finished and committed, not published):** a line-map index, a post template, five new posts and a rewritten welcome post. Kevin hasn't said yet whether the posts are approved. How it works and how to add a post: `.claude/rules/blog.md`; what was done: history.md, "The Blog rebuilt"; questions for Kevin: known-gaps.md, "Blog".

**Next session:** Kevin said on 2027.01.01 that he isn't ready to publish; wait for him to say so. Waiting on him, none of it blocking: the choices in `docs/review/rft-int-05.md`, and a look at the legal wording changes (`docs/review/guide-2027/legal-citations.md`), the three in known-gaps.md, "Media pictures", the labels in "40 new Media items", and the questions in "Blog" there. Open items are in `src/lib/data/roadmap.ts`, small leftovers in `docs/engineering/known-gaps.md`.

**Speed:** viewer pages scored 95 to 98 in Lighthouse (mobile) on a local copy. What was done, and what not to undo: history.md, "Faster pattern pages". Before adding an import to a shared component, check what it pulls onto every page.

**Pattern viewers:** every pattern is drawn, the 49 Elements included, every Retrofit Strategy is drawn, and every page that should have a guidance table has one. How it was done: `docs/engineering/history.md`, "The last six retrofit drawings", "Facilities drawings", "Corridor retrofit drawings", "Corridor drawings", "Network maps", "Intersection drawings" and "Pattern viewer build-out".

**Featured images:** finished 2027.01.01. Every pattern and every Retrofit has one. New ones: `node scripts/gen-image.mjs <prompt.txt> <out.png> [photo or model]`. Method, sources and licenses: `docs/engineering/image-sources.md`; what wasn't checked: history.md, "Featured images finished".

**Element drawings:** method and lessons: `docs/review/patterns/viewer-inputs/elements/BRIEF.md`; what wasn't checked and known weak spots: history.md, "Element drawings".

**Pattern pages outside the Collectors:** finished and published (all 105). Small leftovers are in `docs/engineering/pattern-research.md`.

Before editing any rewritten pattern page, read `docs/engineering/pattern-research.md`, the page's notes in `docs/review/patterns/notes/<PATTERN-ID>.md` and its log in `docs/review/patterns/rewrites/`, and recheck a figure at its source before publishing it.

## The `guide-page` skill

Use `/guide-page <route or topic> [new]` for any new Guide or About page, or any substantial rewrite of one. It holds the full workflow (diagnose and propose, stop for Kevin's answers, research every source, draft with a review notes file, revise, close out). File: `.claude/skills/guide-page/SKILL.md`.

Use `/add-agency <agency and state>` to research and add or recheck a Road Agency Directory entry (`.claude/skills/add-agency/SKILL.md`). It also has the recipe for bulk runs (a whole state's cities and towns) and the phone-only exception for towns with no website.

## Pointer index

Locked decisions and source rules: `docs/decisions.md` (imported above). Open items: `src/lib/data/roadmap.ts`.

`docs/engineering/` (read when the topic comes up):
- `architecture.md`: tooling notes (pnpm), theme registration, tables, site structure and sidebars, adapter, redirects, last-updated and CalVer, llms.txt/robots/sitemap, Umami analytics (cookieless; how to check it live), JSON-LD, repo-root contributor files, deployment.
- `components.md`: the domain and layout components (cards, chips, Citation, navbar, share buttons, icons), the Speed & Modal Hierarchy card, GuideDiagram and AuthorPhoto.
- `homepage.md`: the homepage sections, the permanently dark full-bleed hero, the ink-halftone canvas.
- `accessibility.md`: the accessibility rule in full, the in-pane axe recipe and its gotchas, qa tools and Lighthouse, the 2026.09.26 audit, skip link, Display settings, text-only pages, the Accessibility Policy.
- `search-and-text-pages.md`: thumbnails rule in full, markdown copies for AI readers, Pagefind search, the human site map, featured images and thumbnails.
- `website-audit.md`: the specification.website audit, headers and CSP, no cookies or consent banner, head metadata, endpoints, robots policy, 404, performance, schemamap/OKF/AI catalog, Cloudflare settings.
- `google-analytics-rollback.md`: how to switch back from Umami to Google Analytics and the cookie banner (removed 2026.12.06), if Kevin ever asks.
- `pattern-research.md`: the patterns outside the Collectors, finished and published: where the research and logs are, small leftovers, what was never confirmed.
- `known-gaps.md`: deliberately unresolved items; raise them with Kevin rather than deciding.
- `conventions.md`: working conventions in full.
- `image-sources.md`: how featured images are made (real photo, Gemini API, correction rounds) and the source photo and license behind each one.
- `history.md`: dated session notes and past ticket lessons, including the old Roadmap sync note.

`.claude/rules/` (load automatically for the paths named in each file's frontmatter):
- `content-pages.md` (`src/routes/**/*.md`): links as `[text](url)`, images as raw `<img>`, nested-component and one-line-tag gotchas, content model, self-reference terms, page polish markup, link card images.
- `citations.md` (`src/routes/**/*.md`): References list mechanics, the link-out audit, link-checking false positives.
- `guide.md` (`src/routes/guide/**`): Guide sections, shared counts, the retrofit sample card, rewritten pages.
- `theme.md` (`src/lib/theme/**`): brand token rules (teal vs primary, fixed tokens, amber reserved, ramps).
- `patterns.md` (pattern routes and pattern components): Pattern ID scheme, Pattern Index, citations, status badges, Related patterns, GuidanceTable.
- `retrofits.md` (retrofit routes and components): IDs, the index card grid, the strategy page template, Getting there sections.
- `media.md` (media data, routes, assets, components): the MediaItem schema, adding items, batch recipes, Related Media carousel, Gallery filters.
- `releases.md` (`releases.ts`, `roadmap.ts`, Release History): changelog format, the Roadmap data file, the launch-entry count bug.
- `blog.md` (Blog posts and components): adding a post, voice, the line map, Skim.
- `url-state.md` (search, directory, gallery, viewer, layout hooks): writing and reading state in the URL under SvelteKit 3, the shallow-`goto` traps.
- `pattern-viewer.md` (viewer code and street configs): the Pattern viewer's data model, renderers, art, choices within a layer, and the three drawing styles (Muted render, Drafting ink, Two-ink print) that switch by CSS from one markup.
