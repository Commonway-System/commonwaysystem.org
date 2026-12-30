# Viewer inputs: brief for builders, second batch (2026-12-30)

Read `BUILD.md` first: everything there applies, except that your research is in one of the folders `transit/`, `shared/`, `paths/`, `freeways/` (each has `baseline.md`, `nacto.md`, `complete-streets.md`, `dutch.md`, `commonway.md`). Read only your patterns' sections. Then `.claude/rules/pattern-viewer.md`, `src/lib/viewer/types.ts` (the comments are the manual for the new parts), and a finished model (`loc-ltr-10.ts` or `loc-fsr-04.ts` for streets).

## Kevin's answers (2026-12-30) win over the research files

They are the last lines dated 2026-12-30 in the shared part of `docs/decisions.md`. Read them all. Where a page contradicts one, correct the page. Our own judgments are labeled as such on the page, in the decision's words.

## How every "Questions for Kevin" at the end of a research file was settled

The agent's recommendation stands, except:

- **Boulevard, Complete Streets:** draw Raleigh as Raleigh published it, two lanes each way. Never adapt a real source to match our rule.
- **Freeway, Beltway, Expressway, NACTO:** the Baseline road unchanged. The first sentence says NACTO gives no design for this road and that the drawing repeats the baseline. Don't draw a boulevard as NACTO's answer; the text may point to the Freeway removal strategy.
- **Default Freeway, Complete Streets:** Baseline unchanged, with the Coalition's exception for roads where some users are barred.
- **Arterial Transit, NACTO:** Los Angeles Metro's layout with NACTO's widths. The description says both plainly.
- Speeds on freeway drawings: 65 mph between cities, 55 through a built-up area, Expressway 55. Say they are the drawing's assumption and that design speed equals the posted limit.

## New drawing parts, in short

- Strips: `platform`, `shared-zone` (with `mix`), `path`, `verge`, `ditch`, `divider` (always give it a `label`), `shoulder` with `variant: 'inside'` and `rumble`, `transit-lane` with `variant: 'rail'`. `mix: []` draws nobody.
- Items: `median-barrier`, `guardrail`, `sound-wall`, `fence` (continuous unless `spacing`), `utility-pole`, `market-stall`.
- Features: `cross-street` (`length` is the road's width; `crossStreet.grade` level, over or under; `yields`, `raised`, `refuge`, `carries`) and `closure` (`across`, `gap`).
- Config: `curbless: true` for anything without curbs; `turnaround` for a circle, or a hammerhead with `bar` and `corner`; `undrawn: [left, right]` in feet when a freeway's outer edges are too wide to draw (the total in the drawing still counts them; say so in the description, and count them in any computed total). Frontage `woods` and `field`.

Things to know:
- Name `across` on closures and modal filters. Keep closures past the first 60 ft, clear of the strip labels.
- Don't cut a cross-section on a `cross-street`.
- To cut through a turning circle, add a `turnaround` override at `at` minus 1 to `at` plus 1 with the widths there.
- The top-down view can't draw bends, ramps, interchanges, roundabouts, rows of square-on parking or a cable barrier as such. Use `guardrail` for cable barrier with a `label` where possible, and say "cable barrier" in the text. Report anything else.
- A page without drawings mounts them with `import viewerData from '$lib/data/street-configs/<id>'` and `<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="..." />`, as `local-transit/+page.md` does.

## The page

- Local, Collector and Arterial pages have, or get, a guidance table directly before Design notes. Freeway pages have none: cite the drawing's sources in a short paragraph near the drawing or in Design notes.
- Every reference you add is a real source you can trace in the research. Reopen the source of each main width you publish and check the figure at the page given; if it can't be opened, say so in your report and flag it as the page's other unsourced or secondary items are flagged. Never open nacto.org, crow.nl or the CROW Kennisbank. Never get past a bot check. No downloads into the repo: use your scratch folder.
- Fill "Not researched" cells the new research answers. Leave the changelog, `docs/` and shared code alone.

## Look at your work

Screenshot keys exist (see `PAGES` in `scripts/qa/viewer-shots.mjs`). Look at every version in section and top-down, and every choice at least once, at 1280, muted light; then the Commonway version once at 375. Fix overlapping labels, tapers through labels and people standing in odd places. Run `pnpm run check` once at the end; if errors are in another builder's file, ignore them.
