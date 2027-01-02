# Opening pictures for Guide pages: how to make one

Each Guide page opens with one scene and three marked things a reader can pick (`src/lib/theme/components/diagrams/SceneChoices.svelte`; types `SceneData` and `SceneChoice` in `src/lib/data/guide-diagrams/types.ts`). Finished examples to copy: `start-here.ts`, `induced-demand.ts`, `make-it-happen.ts`, `what-makes-good-transit.ts` in `src/lib/data/guide-diagrams/`, and their prompts in this folder.

## The rule that matters most
**A mark sits on the thing that demonstrates its point, and the picture literally shows the claim.** Kevin sent back a width marker that sat on a crosswalk (now an arrow from curb to curb) and a "child crossing alone" who was with an adult. A mark for a lane outlines the lane, not the bus in it. Ask of each one: would a reader see the point with the words covered?

**Everything is drawn at its true size.** Kevin sent back a street lamp drawn bigger than the buildings so it would stand out. The circle and number do the emphasizing, never the size of the thing. If it's too small to see, move the whole viewpoint closer.

**Nothing starts or stops for no reason.** Kevin sent back a bike lane that ended at a slab of sidewalk. Lanes, paths and sidewalks run on to the street, a crossing or the edge of the picture.

**A screenshot must look like one.** The three pages that picture the guidebook itself show a browser window on a dark backdrop (`scripts/opening-part-shots.mjs`), so nobody takes the picture for the page.

## Steps, per page
1. Read the whole page (`src/routes/guide/<slug>/+page.md`) and its data file. Choose three things the page's own text supports. The suggested scene is a starting point; change it if the page supports something clearer.
2. Write the prompt to `docs/review/guide-2027/openings/<slug>.txt`, starting with the shared style paragraph in `make-it-happen.txt` (drop the traffic sentence if there is none). Describe each of the three things with its place in the picture, large, apart from the others, with nothing overlapping it. Leave room beside each for its number.
3. `node scripts/gen-image.mjs <prompt> <draft.png> static/diagrams/street-types-collector.jpg` (6 to 9 cents; drafts go in your scratch folder). Run several pages side by side.
4. LOOK at the draft. Check: cars on the right half show rear ends and cars on the left half face you; ramps and turn lanes make sense; nobody bikes against traffic or in a car lane; no stray lanes, words, signs with letters, red or green paving (red is for Dutch streets only); faces and limbs are complete. Fix mistakes by sending the draft back as the input image with "Edit this picture. Change only..." and add that text to the prompt file under `--- then corrected with:`. At most three corrections; then report it.
5. `node scripts/opening-image.mjs <draft.png> <slug>`, then `pnpm run thumbs`.
6. Add `export const opening: SceneData` at the top of the page's data file (import the type). Positions are pixels in the finished 1408 x 710 picture: read the finished jpg and measure there. Number circles are about 70 px across and tags about 58 px tall in those units; keep both off the marked things, off each other, and at least 40 px inside the edges. Circle = `M{x-a} {y}a{a} {b} 0 1 0 {2a} 0a{a} {b} 0 1 0 -{2a} 0`. Draw a short line from the number to the mark.
7. Page: import `SceneChoices` and put `<SceneChoices data={diagrams.opening} />` right after the italic line under the title. If there is no italic line, put it first, before the opening paragraph. Never cut or reword page text. If a `GuideDiagram priority` follows, remove the word `priority` from it.
8. `node scripts/qa/opening-shots.mjs <scratch dir> <slug>` and look at the result. Fix and repeat until each mark is right.

## Words
- `prompt`: one short question, with `showPrompt: true`. Labels: 2 to 4 words, all three fitting on one line. Tags: 1 to 4 words.
- `title`: one short bold sentence. `text`: one or two plain sentences, short enough for two lines on the page with the link (about 190 characters, title and link included).
- **Say only what the page, or the page you link to, already says.** Keep its hedges. Don't round or strengthen. Example of a failed draft: "make it wider and drivers speed up", when the source gave about 4 mph. Nothing may say trees slow drivers.
- Plain words, no em dashes, no jargon, no "safe" as a promise. They for anyone pictured. Sentence case.
- `href`: a section on the same page (`#id`, which must exist) or another page on the site. `link`: a few words that say where it goes.
- `alt`: what the scene shows, one or two sentences, covering the three things.

## Don't
Touch any other page, shared component, type, changelog, CLAUDE.md or docs file. Run `pnpm run build` or `pnpm run check`. Commit. Start or stop a server (the dev server is on http://localhost:5175).

## Report
For each page, in under 60 words: the three marks, the sentence on the page that supports each answer (with its line number), corrections made, and anything you aren't sure about. Say plainly what you could not get right.
