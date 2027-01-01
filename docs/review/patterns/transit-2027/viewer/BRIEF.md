# Drawings for the 23 new pages (2027.01)

Order of authority: `docs/decisions.md`, the page's own text, then "Drawing inputs" in `../notes/<ID>.md`.

Read: "Rules for every drawing" and both "Traps" paragraphs in `docs/review/patterns/viewer-inputs/facilities/BRIEF.md`; "Learned from" and "Working rules" in `docs/review/patterns/viewer-inputs/elements/BRIEF.md`; the `types.ts` manual of each renderer you use (`src/lib/viewer/{cutaway,site,network,junction,corridor,faces}/types.ts`, `src/lib/viewer/types.ts`); one finished config that uses the same renderer.

- Config: `src/lib/data/street-configs/<id in lower case>.ts`. Header comment: what is sourced or decided, what is only typical.
- Versions: `commonway`, beside a typical US or typical poor version (`baseline`, its own label, called typical in its description). Others only where a source on the page gives a real layout. Choices within Commonway are facets, two or three options at most.
- Views: one or two tabs. Put first the one that shows what the page is about.
- Each drawing must let a first-time reader see what the thing is, what matters and how people use it. People of different ages and abilities are in it, using it. Kevin dislikes cartoonish, cluttered or wrong-looking scenes: nobody walks in a lane or through a wall, vehicles drive on the right, labels touch what they name, nothing overlaps or is cut off.
- Descriptions 80 to 160 words, plain, no em-dashes, standing alone; they agree with the page. Cite only the page's own references by number.
- Mount on the page: add `import viewerData from '$lib/data/street-configs/<id>'` as the script's first line and `data={viewerData}` on the existing one-line `<PatternViewer ... />`, blank line after. No other text changes. Report any contradiction.
- Don't edit `src/lib/viewer/**` or `src/lib/theme/**`; report what the code can't do and find an honest other way.
- Look yourself: every version, facet and tab at 1280 and 375, light and dark in Muted, once each in Ink and Print. `node scripts/qa/viewer-shots.mjs` (read its header; use `--path=` and your own `--base`). Own dev server: `pnpm exec vite dev --port <yours> --strictPort`. Stop only your own processes. Run the screenshots of separate pages side by side, but no more than three browsers at once.
- End with `pnpm run check`; fix errors in your files only. No commits, build, `pnpm install` or subagents.
- Report under 200 words: what you drew, judgment calls, weak spots, and three to six screenshot paths worth looking at.
