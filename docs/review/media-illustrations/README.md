# Pictures for media items that have none

40 of the 209 media items, all articles, had no picture of their own. All 40 now have one of ours (2027.01.01). Kevin approved the first six; the other 34 followed in the same style.

To draw another:

1. Write `med-NNN.txt` here, starting with the same style paragraph as the others. Run `node scripts/gen-image.mjs docs/review/media-illustrations/med-NNN.txt <scratch>/med-NNN.png static/diagrams/tab-goal-check.jpg`. The picture is only a style sample: use this indoor one, because a street sample gets its street copied.
2. Check it against the article: which side vehicles drive on, what a gate or sign blocks, line markings. Fix small things by sending the draft back with a short list of changes (the `-fix.txt` files).
3. Resize to 1280 x 720, save as `static/media-assets/med-NNN.jpg`, and run `pnpm run thumbs`.
4. In the item's file, set `image` and `illustrationAlt` (one sentence on what the picture shows). The card then adds the "Our illustration" label.

**Later the same day, three more** for the next batch (MED-210 to MED-249): MED-244 and MED-246, whose sources had no picture, and MED-245, whose source photo shows a private car's readable license plate. MED-245 needed one fix: the first draft had the stopped car in the travel lane instead of the bike lane.

MED-182, MED-153 and MED-115 were flipped left to right, because the drafts had traffic on the wrong side. MED-084 is cropped. About a third of first drafts needed a fix.

What was read for the first six: the League's rumble strip page, FHWA's rumble strip page, and the summary and opening of the Congressional Research Service report. For the gate skirt, the FRA summary page, and page 1 of its report with the photo of the real gate. Not read: NACTO's page (refused) and the Journal News article (not opened; the site needs Kevin's say-so). Those two rest on our own blurbs, and the parkway one also on `docs/review/patterns/notes/ART-PKY-07.md` (New York's bus bans and low bridges).

For the other 34, the briefs rest on our own blurbs, plus these pages read by a helper: FHWA's ET-Plus history, Roads & Bridges on de Brink, the tree and soil study, CCOHS on wheel stops, the ADA restriping brief, and Pacific Horticulture. Refused or unreadable: FHWA's lighting handbook and night crossing pages, Cornell's structural soil PDF, SF Better Streets, and the Iowa gateway report. The rest weren't opened. The shape of the guardrail end in MED-153 wasn't checked against a photo.
