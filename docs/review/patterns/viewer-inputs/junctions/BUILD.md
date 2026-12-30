# Intersection drawings: brief for builders (2026-12-30)

Read first: `../BUILD.md` and `../BUILD-2.md` (how a page is mounted, how descriptions are written, what to check), your patterns' sections in `small.md`, `major.md`, `crossings.md` or `big.md`, and the comments in `src/lib/viewer/junction/types.ts` (or `profile/types.ts`), which are the manual. `docs/decisions.md` wins over all of them.

One data file per pattern, `src/lib/data/street-configs/<id-lowercased>.ts`. Views: `plan` first ("Top down"), then `section` ("Cross-section"); the under- and overpass lead with `profile` ("Side view"). Import leg strips from the street files, never retype them.

## Settled questions (they win over the research files)

Kevin, 2026-12-30:
- **Two-way stop, two Local streets:** Commonway paints crosswalks only across the stopped street.
- **Signal, Commonway:** a facet `turns`, "How busy the Arterial is": `busier` = short right-turn pocket (default, since signals stay only on major Arterials), `quieter` = outer lane turns right only. Bikes get their own phase in both.
- **Protected Intersection, Commonway:** a facet `corner`: `ten` = 10 ft setback, full sidewalk (default); `cut` = 14 ft, building corner cut back; `narrow` = 14 ft, narrower sidewalk (`discouraged`, note: below the downtown walking widths).
- **Underpass:** at least 14 ft wide, 10 ft headroom. **Bridge railing:** 54 in where people bike.

Settled from his earlier decisions, so not asked again:
- A version exists only where a source gives a real layout ("where sourced"). So **no** NACTO or Complete Streets version on Median U-Turn and Displaced Left-Turn, no Dutch Protected Intersection, no Dutch railroad crossing, no NACTO or city Turbo-Roundabout, none of the ones the research left out. The page's guidance table already says what those sources prefer.
- Continuous sidewalk: the bike lane and sidewalk bend back to a 6.5 ft setback at the side street.
- Protected Intersection, Baseline: a separated bike lane is added and labeled a state example.
- RCUT, Commonway: an underpass beside the side road (its road is above 40 mph).
- Median U-Turn: drawn with a signal and protected corners. Displaced Left-Turn: all four legs.
- Dutch stop / yield: drawn on a 30 km/h main street, labeled so.
- Overpass: the road stays level; the text says lowering it a little shortens the climb.
- Driveway: cars 20 ft back, trees 15 ft. Railroad, Commonway: road gates and lights, no pedestrian gates; the text says when they are needed.

## Rules that caught earlier builders out

- Never adapt a real source's layout to match our rule. Never add a figure the research doesn't have. TYPICAL sizes are called typical in the file's header comment, and in the description when a reader might take them for guidance.
- Descriptions stand alone: what meets, who stops or yields, how someone walks and bikes through, step by step, then the sizes. Short sentences, no em-dashes, `cite` numbers from the page's own References.
- Add a reference only if you opened the source and found the figure.
- Look at every version and every choice, top down and in section, at 1280 and once at 375.

## Practical, for the junction builders

- `src/routes/junction-test/samples.ts` has a made-up sample of every kind: copy its shape, never its numbers. Don't edit it. (Deleted 2026.12.30 once every page was drawn; copy a finished `int-*.ts` instead.)
- Views: `{ id: 'plan', label: 'Top down', kind: 'intersection-plan' }`, then `{ id: 'section', label: 'Cross-section', kind: 'cross-section' }`. The cross-section cuts `section` on the entry, a StreetConfig: the leg that matters most, with its crosswalk (or the widest part) as the default cut.
- You own your new data files, the PatternViewer mount and References on your pages, page text only where a drawing contradicts it, and page keys for your pages in `PAGES` in `scripts/qa/viewer-shots.mjs` (others edit it too: small targeted edits). Never change shared viewer code; report what's wrong with it.
- Before you finish, look at every version yourself and ask: can a car, a bus or a rider really follow this? Does every lane lead somewhere, does everyone keep right, does who-yields match the text, is any number in the description different from the drawing?
- `pnpm run check` at the end; ignore errors in other builders' files. Run `qa.mjs` on your pages against your own dev server. No commit, no `pnpm run build`, no subagents. Stop only your own dev server.
