---
title: Road Agency Directory
description: Find the government office that can change your street. Search road agencies in every state, or pick a state or territory, for contacts checked on each agency's own site.
date: 2026-10-26
llms: "The front door to a directory of road agencies, starting with the United States: a search across every state, a map, and a link to each state's or territory's own page, which lists its agencies by level (state, regional, county, city or town, tribal). The federal agencies (USDOT, FHWA, Federal Lands Highway, the Bureau of Indian Affairs Division of Transportation, the National Park Service) are listed here in full. Every state, District of Columbia and territorial transportation department is covered except American Samoa's, plus 177 tribal transportation departments. South Carolina and North Carolina also list their counties, regional planning organizations, cities and towns. Each entry gives contact links and numbers and the date they were checked. A state's page is at /references/road-agencies/us/<state>.md (for example /references/road-agencies/us/north-carolina.md). Other states' counties and cities are added as they're researched, and Canada comes next. Companion to How Road Changes Actually Happen and When Jurisdiction Doesn't Follow the Pattern."
---

<script>
  // Imported directly, not from the components index (a convention for
  // one-page components). No agency data reaches this page's script: counts,
  // the federal entries' HTML and the JSON-LD come from +page.server.ts.
  import { page } from '$app/state'
  import AgencyList from '$lib/theme/components/AgencyList.svelte'
  import JsonLd from '$lib/theme/components/JsonLd.svelte'
  import RoadAgencySearch from '$lib/theme/components/RoadAgencySearch.svelte'
  import RoadAgencyStates from '$lib/theme/components/RoadAgencyStates.svelte'
  const { total, places, federalHtml, directorySchema } = page.data
  const regions = places.filter(p => p.href).map(p => p.code)
</script>

<JsonLd schemas={[directorySchema]} />

_Find the government office that can change your street_

[How Road Changes Actually Happen](/guide/make-it-happen/) asks four questions. The third, which government has authority, is where many requests stall. This directory is the next step: once you know which government it is, find where to reach it.

Each state and territory has its own page. Every entry links to the agency's website, and many have the contacts that get a street changed: request forms, places to report a problem like a pothole or a broken signal, maps of who maintains which road, bike and pedestrian programs, ADA coordinators and safety plans.

## Find an agency

{total.toLocaleString('en-US')} agencies are in the directory so far.

<RoadAgencySearch regions={regions} />

## Choose a state or territory

Each page lists the agencies based there. The shading shows how many have been researched so far. On a small screen, the list under the map is easier to use.

<RoadAgencyStates country="US" places={places} />

## How to use it

<div class="cw-ranked">

1. **Work out who owns the road.** A state route number usually means the state DOT. In some places the answer is stranger; see [When Jurisdiction Doesn't Follow the Pattern](/guide/make-it-happen/jurisdiction-variants/).
2. **Open your state's page, or search by name.** On a state's page you can filter by level (county, city, tribal) and by the kind of contact you need.
3. **Use the most specific contact.** A request form is tracked; a main phone line often isn't.

</div>

## Federal agencies

These cover every state. Most requests start with a city, county or state; these matter on federal and tribal land, and for the rules and money behind state programs.

<AgencyList html={federalHtml} />

## What's in it today

The directory lists only agencies that have been researched. Each entry shows the date it was last checked, and its contacts are read on the agency's own official site. A place that's missing simply hasn't been researched yet.

<div class="cw-tiles">

- **Federal:** five agencies whose work reaches local streets, including the Federal Highway Administration and the National Park Service.
- **State and territory:** every state's transportation department, the District of Columbia's, and four of the five territories', with request forms, reporting tools, bike and pedestrian programs and ADA coordinators where each has them.
- **Tribal:** 177 tribal transportation departments across 29 states.
- **South Carolina, in full:** [all 46 counties](/references/road-agencies/us/south-carolina/), the councils of governments and metropolitan planning organizations, and all 271 cities and towns. 58 small towns list only a town hall phone.
- **North Carolina, nearly in full:** [all 100 counties](/references/road-agencies/us/north-carolina/), the metropolitan and rural planning organizations, the 14 state highway division offices, and 537 cities, towns and villages. 60 small towns list only a town hall phone, and 12 more aren't listed because no reliable contact was found.
- **Coming next:** counties, cities and metropolitan planning organizations in the other states, added a few at a time.
- **Other countries:** Canada first, then others.

</div>

## Help fill it in

Know a request form, a better contact, or a link that's moved? [Suggest a correction or a new agency on GitHub](https://github.com/Commonway-System/commonwaysystem.org/issues/new?template=road-agency.yml). Each entry also has its own "Suggest a correction" link. GitHub issues are public, so share an office's contacts, not personal ones.
