# Viewer inputs: brief for builders (2026-12-30)

You complete the Pattern viewer drawings for the streets named in your task, using the research beside this file: `baseline.md`, `nacto.md`, `complete-streets.md`, `dutch.md`, `dutch-followup.md`, `commonway.md`. Read only your streets' sections. Then read `.claude/rules/pattern-viewer.md`, `src/lib/viewer/types.ts` (grep what you need), your data files in `src/lib/data/street-configs/`, and your pages.

## Done means

1. **Five views on every street:** `baseline`, `nacto`, `complete-streets`, `commonway`, `dutch`. If the source is a nearest equivalent, draw it and say so in the first two sentences of the description ("No Dutch street of this kind was found. This is the closest: ...").
2. **Every strip has a width with a reason.** Header comment in the data file lists, per rung, what is sourced (with the page's reference number), worked out, or typical. The description names the source of the main widths, and says which widths are typical.
3. **A rung is one real source where the research found a whole street** (Raleigh, Minneapolis, Seattle, Utrecht, Oud Gastel, Maarsbergen). Don't blend another source into it. City guides are labeled as a city guide, never as Complete Streets policy.
4. **The page backs the drawing.** Add each source you cite to the page's References (next free number, never renumber; brand guide citation format, copy the style of the neighbors), and cite it in the page: normally by filling or correcting the matching guidance table cells, especially any that say "Not researched" or that the research shows are incomplete. Keep cells short. Don't rewrite anything else.
5. Descriptions are the only text a blind reader gets: list the strips from one side to the other, widths, speed, crossing, slowing features, what the choices change, and the right of way total (computed, not typed). Plain words, no em-dashes, 60 to 160 words. No notes to the editor or to Claude.
6. Dutch widths: feet first, metric original in parentheses.
7. Keep existing segment ids stable across rungs, so "What changed" works.

## Rules

- Locked decisions (`docs/decisions.md`, grep) win over any research recommendation. The `commonway` rung changes only as your task says.
- Never invent a figure or a citation. If the research marks something GAP or SILENT, draw a typical width only if the strip must exist, and say so.
- Drawing rules: a `median` or `furnishing` strip is always grass; for a paved strip at sidewalk height use `buffer` with `level: 'sidewalk'` and `surface: 'pavers'`. A paved bus stop is a zero-width `sidewalk` strip opened by an override (see `loc-ltr-10.ts`). Dutch bike surfaces are `surface: 'red'` unless the source says otherwise (Utrecht's Langerakbaan is beige asphalt: draw it as `'asphalt'` and say so; brick would be wrong). Sharrows only on a Bicycle Boulevard.
- Touch only your own data files and pages. If the renderer can't draw something, don't change it: report it.
- Several builders share this checkout. Don't run a build, `git`, or `pnpm run check` over and over; run `pnpm run check` once at the end. The dev server is at http://localhost:5173; screenshots: `node scripts/qa/viewer-shots.mjs --out=<your scratch folder> --pages=<key> --styles=muted --themes=light --widths=1280 ...` (read its header; keys exist for your pages; it can take other rungs by query). Look at each rung once, section and plan.
- Final report under 200 words: rungs added, table cells changed, references added, anything not drawn and why, renderer problems.

## Screenshots of any rung

`node scripts/qa/viewer-shots.mjs --out=DIR --pages='art:config=dutch,artplan:config=nacto&lanes=two' --styles=muted --themes=light --widths=1280 --dpr=1` (a page key, a colon, then page settings).
