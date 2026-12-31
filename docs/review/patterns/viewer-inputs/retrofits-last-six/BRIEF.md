# The last six retrofit drawings: brief (2026-12-31)

`docs/decisions.md` wins over everything here, then the page's own text. Read first: "Rules for every drawing" at the end of `../retrofits-corridor/BRIEF.md` (they all apply), "Rules that caught earlier builders out" in `../junctions/BUILD.md`, the parts of `.claude/rules/pattern-viewer.md` for your view kinds (long: search it), and the comments in the `types.ts` you use, which are the manual.

## Settled with Kevin, 2026-12-31

1. **Signal-to-roundabout:** both cases, with a switch.
2. **Median U-Turn, Restricted Crossing U-Turn, Displaced Left-Turn:** After has a switch between the page's design and a roundabout, because a roundabout comes first.
3. **Freeway removal, before:** a switch between all three freeways: ground level with walls, elevated, sunken.
4. **Freeway removal, after:** a switch between all three streets: Boulevard, Arterial Transit, Default Arterial.

Settled from his earlier decisions, not asked again:
- The roundabout on the Median U-Turn and Restricted Crossing U-Turn pages has **one lane**: the turbo rule is for two Arterials above 25,000 vehicles a day, and these meet a Collector. The wide road drops its outer lane well before the circle. The text says: up to about 25,000 vehicles a day through the intersection; more lanes need written reasons and a raised crossing, flashing beacon and refuge island on every leg.
- The Displaced Left-Turn page's roundabout is the turbo with the underpass, imported from `int-trb-02.ts`: two very busy Arterials.
- After always shows the Commonway System's version of the target pattern.

## Pages and files

Data files: `src/lib/data/street-configs/rft-int-01.ts` to `-04.ts`, `rft-net-04.ts`, `rft-net-05.ts`. Import from the target pattern's file; export a small helper there instead of copying, without changing that page's own drawing.

### Builder A: RFT-INT-01, signal to roundabout
Views `plan`, `section`. Facet `roads` (applies to before and after): `collectors` "Two Collectors" (default), `arterials` "Two busy Arterials".
- `collectors` before: a plain signal where two Collectors meet, Default Collector baseline strips (`int-rab-01.ts` uses the same). After: `int-rab-01.ts`, `commonway`.
- `arterials` before: a plain signal, two Suburban Arterials at 45 mph, two lanes each way, left-turn pockets, baseline strips (`int-sig-03.ts` has the pocket helpers). After: `int-trb-02.ts`, `commonway`, underpass.
- Text: neither one ever gets a red light; the change needs real construction and often some corner land; the exceptions stay in the page text.

### Builder B: RFT-INT-02, 03, 04
Views `plan`, `section`. Keep the target page's `show` facet (whose trip the arrows follow) on 02 and 03, on before too, so a reader can compare the same trip. Facet `fix` on after only: `design` (short name of the design) and `roundabout` "Roundabout instead". Default `design`: it is the page's subject. Give `roundabout` `advice: 'preferred'` and the design `advice: 'discouraged'` with a note: only with written reasons why a roundabout won't work.
- **02 before:** the Arterial and Collector of `int-mut-12.ts` with the same 60 ft median and a plain signal: direct left turns from bays in the median. After `design`: its `commonway`.
- **03 before:** the highway and side road of `int-rcu-13.ts` with a plain wide median opening: side road drivers stop, then cross or turn left straight through. After `design`: its `commonway`. This is a rural road at 55 mph. Its roundabout follows the out-of-town rules in decisions.md: people biking yield, crossing about 33 ft out, refuge island, raised crossing.
- **04 before:** two Suburban Arterials at 45 mph with a plain signal, left and right turn lanes, using the strips of `int-dlt-14.ts`. After `design`: its `commonway`. Say how much wider the crossing gets, computed in code: this design adds width and says so.
- Never claim a roundabout "fits" a site or give a capacity beyond the figures above. Existing results stay in the page text.

### Builder C: RFT-NET-04 and 05, and the only one who changes shared viewer code
New drawing ability, cross-section only: a freeway below street level (open), the same freeway under a cap, and a freeway on columns. Smallest change to `StreetConfig` that does it, documented in `types.ts`; look at how `bridge` and `art/bridge.ts` were added. All three drawing styles, dark, forced colors, labels, dimensions, "What changed" and the top-down slice (or the slice turned off, if it can't be honest). Existing drawings must not change: compare the rendered markup of five existing pages before and after, and keep new art out of what the homepage loads.
- Put the map in `config` and the cross-section in `section` of each entry. Copy `rft-net-03.ts` for the map; add what is needed to show a cap over a freeway (land people can cross).
- **04 cap:** views `map`, `section`. Before: a sunken freeway (two lanes each way, strips from `fre-def-01.ts`) cutting a neighborhood, streets ending at it, one bridge some way off. After: a cap a block or so long with a park, paths across it, and streets joined for walking and biking. The freeway below is unchanged, never widened. Trench depth, widths and deck are typical: say so.
- **05 removal:** views `map`, `section`. Facet `freeway` on before only: `ground` (default; `builtUp(2)` from `fre-def-01.ts`, 164 ft), `elevated`, `sunken`; every one 164 ft between property lines. Facet `street` on after only: `boulevard` (default, 128 ft), `transit` (Arterial Transit, 114 ft), `arterial` (Default Arterial, Urban, that file's own default lanes). The rest of the 164 ft, computed, is one strip of freed land on one side for homes or a park. Map: freeway and few crossings before; after, a street joined to every cross street.
- Text: at most two general lanes each way; don't size the street to carry all the freeway's traffic; homes on freed land raise the question of who can afford to stay (the page covers it, one short sentence).
- Every distance in a description comes from `measureNetwork()`.

## Working rules
- One owner per file. Only Builder C touches `src/lib/viewer/**`, `src/lib/theme/**`. A and B: if shared code can't do something, report it.
- On your pages: add the import and `data={viewerData}` to the `<PatternViewer ... />` line; change no other text. Quote anything on the page your drawing contradicts in your report.
- Dev server on your own port: A 5191, B 5192, C 5193 (`pnpm exec vite dev --port <n> --strictPort`). Stop only your own.
- Look at every version yourself at 1280 and 375, light and dark, and ask: as a first-time reader, can I tell what this is, what changed and why? Can a car, a bus and a rider follow it? Does the slice agree with the plan?
- Read "What changed" for every after: short, and about what the page is about. The two halves of a before and after share ids for what stays.
- `pnpm run check` at the end, then `qa.mjs` on your pages against your server (run in the background; it may not exit after printing its total).
- No commit, no push, no build, no `pnpm install`, no subagents, no changelog.
- Report in under 250 words: what you made, judgment calls, anything uncertain or not checked, contradictions with the page, and full paths of the screenshots worth a look.
