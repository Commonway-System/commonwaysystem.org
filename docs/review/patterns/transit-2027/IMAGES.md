# Featured images for the 23 new pages (2027.01)

Follow the method in `docs/engineering/image-sources.md` exactly. Read it all, then look at five finished images in `static/patterns/` (a street, an intersection, a facility, an element, a freeway) so yours match in style.

Per page: read the page, its config's Commonway description, `notes/<ID>.md` "Picture idea", and look at its drawing. The picture shows the Commonway version, as an ordinary person would see it, with people of different ages and abilities using it.

1. Photo: a real one, CC0, public domain or CC BY (never ShareAlike, NonCommercial or NoDerivatives). Open the file's own page and confirm the license there. Wikimedia: one request at a time, 5 seconds apart, a generic User-Agent, no retries after a refusal. No usable photo: build your own simple 3D model view as image-sources.md describes.
2. Generate: `node /private/tmp/claude-501/s/117053218611/scratchpad/img/gen.mjs <prompt.txt> <out.png> [photo]`. It reads the key itself: never open or print `.env`. At most 4 tries a page; each costs money.
3. Check each result at full size against the page: layout in order from side to side, widths believable, vehicles on the right and facing the right way, no walking in a lane, tracks that line up, ramps and railings that connect, complete faces and limbs, no words, logos or lettering, no real person recognizable. Correct with a second round, or start over; don't accept "nearly".
4. Finish: crop and resize to 1408x768, save as `static/patterns/<name>` in the format and naming the existing images use, set `image:` in the page's frontmatter (alt text if other pages have it), run `pnpm run thumbs` only at the end.
5. CC BY: credit on the page exactly the way existing pages do it.
6. Don't edit image-sources.md (three agents share it). Write your table rows, in its format, to `docs/review/patterns/transit-2027/images-<GROUP>.md`, with photo page URL, author and license.

No other page text changes, commits, builds or subagents. Report under 200 words: pages done, tries used, weak spots, and a contact sheet path.
