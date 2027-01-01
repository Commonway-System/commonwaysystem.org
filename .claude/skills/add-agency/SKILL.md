---
name: add-agency
description: Research one road agency (or a short list) and add or update its entry in the Road Agency Directory (/references/road-agencies/), with every contact confirmed on the agency's own site. Use for any new agency, new contact, or recheck of an existing entry.
argument-hint: "<agency name and state, or an agency id like us-or-odot> [recheck]"
---

# Add or update a road agency

Target: $ARGUMENTS

The directory lists only researched agencies. Every contact must be read on the agency's own official site (or the official host it uses for forms, such as a city's 311 portal). A search snippet, a directory site, Wikipedia or an AI summary is not a source.

## 0. Load the model

- `src/lib/data/agencies/types.ts`: the fields, levels and contact types, and what each one means.
- `src/lib/data/agencies/countries.ts`: the country's level labels and its ISO 3166-2 region codes. A new country needs an entry here first (ask Kevin before adding one).
- The file the entry belongs in: `us/federal.ts` (national), `us/states.ts` (state, DC and territory DOTs), or one file per state for everything below that, named by its region code in lower case (`us/or.ts` for Oregon's counties, cities, MPOs and tribal transportation departments). Create the file when it doesn't exist; the index globs it automatically. Each state has its own page, `/references/road-agencies/us/<state>/`. If the state has none yet (today only American Samoa), run `node scripts/make-agency-pages.mjs`; the build stops without it.

## 1. Research

Find, on the agency's own site, as many of these as exist. Skip any that don't; never guess a URL.

1. `website`: the agency's home page (or its transportation or public works department's page, for a general-purpose government).
2. `request`: a form for traffic-safety or street-change requests (crosswalks, speed, signals, bike lanes).
3. `report`: 311 or a problem-reporting form.
4. `ownership-map`: a map or lookup of who maintains which road.
5. `bike-ped`: the bicycle and pedestrian coordinator's or program's page. State DOTs are required to fund one (23 U.S.C. 217; confirm the subsection before citing it on a page).
6. `ada`: the ADA coordinator or ADA transition plan page.
7. `policy`, `safety-plan`, `plan`, `meetings`: Complete Streets policy, Vision Zero or safety action plan, long-range plan or improvement program, where public meetings are posted.
8. `phone`, `email`: the main line and a general inbox. An office's, never a named person's.

Check each URL in the Browser pane when curl returns 403 or times out (many .gov sites wall scripted requests). Never get past a bot check. Prefer the stable page over a deep PDF link.

## 2. Write the entry

- `id`: `<country>-<region>-<short name>` in lower case, permanent, never reused (`us-or-multnomah-county`). It must start with the region's code: links find the state's page from it, and the build checks. Check it's unique.
- `name`: the official name, written out. `abbr` only if the agency uses one.
- `aka`: other names the agency uses for itself on its own site (a second-language name, a longer abbreviation like "Alaska DOT&PF"), so site search finds them. Not nicknames others coin. A name in another language goes in as `{ name: '...', lang: 'es' }`.
- `level`, `region`, and `area` (the place served, for county, local, regional and tribal entries).
- `handles`: one plain sentence on what to contact it about, only when that isn't obvious from the level (a county road commission, a district that owns the streets). Follow the brand guide's editorial rules: plain words, no em-dashes.
- `checked`: today's date. On a recheck, update it only after every contact on the entry has been confirmed; give a contact its own `checked` when only that one was confirmed later.
- Location (`[lat, lng]` of the main office) when it's easy to confirm (not drawn yet; kept for pins on the map later).

## 3. Verify and report

- `pnpm run check` (the directory's index throws on a duplicate id, unknown region, bad date or empty contacts at build time).
- Open the state's page in the dev server (`/references/road-agencies/us/<state>/#<id>`; a federal agency is on `/references/road-agencies/`), and confirm every link opens the right page.
- Add one line to today's entry in `src/lib/data/releases.ts` (format: `.claude/rules/releases.md`): which agencies were added or updated, and how many contacts.
- Report to Kevin: what was added, anything you couldn't find, and any link you left out because it was walled or broken.

## Bulk runs: a whole state's cities and towns (learned 2026.10.27, South Carolina)

- **Get the roster first.** A state municipal league's directory (South Carolina: `masc.sc/municipality/<town>`) lists every municipality with its website, town hall phone and address; Wikipedia infoboxes give websites too. Use them to find the official site only, then read the contacts on that site.
- **Parallel subagents share one web-search budget.** Split the roster into groups of about 25 and give each agent the website list so it fetches pages instead of searching. Have agents write entries to a scratch file, then merge them yourself and recount (an agent's reported count can be off).
- **Sites that wall scripted fetches** (Cloudflare "Just a moment", Client Challenge) are read in the Browser pane only if they load normally there; never get past a challenge. A town whose site won't load gets the phone-only entry below.
- **Phone-only entry (locked exception, `docs/decisions.md`, 2026-10-27):** only when the town has no working official website. `contacts` is the municipal-league town hall `phone` (label says where it came from, plus the address) and a `contact` link to the league's page; `handles` says no official site was found. Upgrade it when a site appears; the town list is in `docs/engineering/known-gaps.md`.
- **Crawl first, then hand agents the digests (learned 2027.01.01, North Carolina, 689 entries).** A script that fetches each site's home page and its street, contact, agenda and ADA links into a short text digest saves most of the tokens; agents then only open pages to confirm. Afterwards run a second script that opens every link and looks for each phone and email on the entry's own pages, and check whatever it can't confirm in the Browser pane. Agents' entries had wrong or unconfirmable phones in about 1 in 100 cases.
- **IDs:** counties end in `-county` (`us-nc-beaufort-county`), because a town often shares the name. The duplicate-id check runs only in a build, not in `pnpm run check`.
- **Old planning-organization domains lapse and get taken over.** Open each one in a browser before linking it; the county or lead city often has the current page.
- **Counties may not own roads.** In North Carolina the state does (G.S. 136-51), so a county entry points to planning, and the state's division offices need their own entries.
- **Check hosts after merging:** a site may have moved (Conway: `cityofconway.com` to `conwaysc.gov`). Confirm each redirect target, don't trust the roster's URL.
- **Afterwards:** the directory page's "What's in it today" section (`src/routes/references/road-agencies/+page.md`) and its `llms:` frontmatter state what is covered; update both with every batch. For a whole state, also write a sentence or two of notes and a fuller `description` in the state's own `+page.md` (see North Carolina's and South Carolina's). The "haven't been added yet" line there goes away by itself once the state has a county or city.
- **Check the page's size:** `node scripts/make-agency-pages.mjs --built` after a build prints the largest state pages and warns past 250 KB gzipped (about 1,200 entries). Then the state's cities and towns need a page of their own; ask Kevin.
