---
title: "Urban Cable Car"
description: "Transit cabins hung from a cable, used to cross a hill, river or other barrier that makes a street route long or slow."
patternId: TRN-UCC-05
status: situational
date: 2027-01-01
image: /patterns/trn-ucc-05-urban-cable-car.png
llms: "Transit cabins hung from a cable (gondolas and aerial trams), used to cross a hill, river or other barrier that makes a street route long or slow. It needs step-free boarding at every station, the same fares and free transfers as other transit, and a plan for wind and evacuation."
---

<script>
  import viewerData from '$lib/data/street-configs/trn-ucc-05'
  import { DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia, Citation } from '$lib/theme/components'

  const columns = [
    { label: 'Commonway System', highlight: true },
    { label: 'Federal / State rules' },
    { label: 'US agency practice' },
    { label: 'Practice abroad' },
    { label: 'Dutch practice' },
  ]
  const notResearched = { summary: 'Not researched.', content: [{ note: 'No source was read for this.' }] }

  const guidanceRows = [
    {
      label: 'Where it fits',
      cells: [
        { summary: 'Where a barrier makes the street route long or slow.', content: ['Use it to cross a steep hill, river, highway or railway to a rapid transit station or a busy center. Over flat, open ground, build a bus or rail lane instead. The Commonway System\'s own rule.'] },
        notResearched,
        { summary: 'San Francisco found a shuttle bus the better buy for one hill site.', content: ['A 2026 study for a hillside hospital found a gondola up to seven times the cost of a shuttle bus over 20 years and advised against further gondola study.', { cite: 2 }] },
        { summary: 'Germany: hills, rivers and railways, not long distances.', content: ['German federal guidelines name hills, rivers and railway lines as obstacles a cable car can cross, and call its low speed unsuited to longer distances.', { cite: 1 }] },
        { summary: 'Utrecht: lines that fill no gap were forecast too few riders.', content: ['A 2016 draft study for the City of Utrecht found none of the three routes it studied financially feasible. The two it costed filled no missing link in the transit network, and many visitors would simply walk.', { cite: 3 }] },
      ],
    },
    {
      label: 'Size and speed',
      cells: [
        { summary: 'Small cabins for steady demand; two large cars for one short, high span.', content: ['A gondola (many small cabins passing continuously) suits steady demand and more than two stations. An aerial tram (two large cars going back and forth) suits one short crossing between two points.'] },
        notResearched,
        { summary: 'New York: two cars of 110, about 1,200 an hour each way.', content: ['New York, Roosevelt Island: two 110-person cars, 1,200 people an hour each way.', { cite: 4 }, ' Portland: 79 people a car, 3,300 ft in three minutes at 22 mph.', { cite: 5 }] },
        { summary: 'Gondolas carry 8 to 10 a cabin; three-rope cabins about 30.', content: ['German guidelines: one-rope gondolas carry 8 or 10, three-rope cabins about 30. Top speeds under European standards are about 13 mph (6 m/s) for one-rope, 18 mph (8 m/s) for three-rope and 27 mph (12 m/s) for two-car systems.', { cite: 1 }, ' Vancouver agency figure for three-rope systems: up to 4,000 people an hour each way.', { cite: 6 }] },
        { summary: 'A Groningen study assumed 8-person cabins at 11 mph.', content: ['A 2006 Groningen feasibility study assumed 8-person cabins, 11 mph (18 km/h) and a cable 66 to 138 ft (20 to 42 m) up.', { cite: 7 }] },
      ],
    },
    {
      label: 'Step-free boarding',
      cells: [
        { summary: 'Required at every station, with cabins stopped on request.', content: ['Every station has an elevator or ramp, a cabin floor level with the platform, and staff who can stop a cabin.'] },
        { summary: 'Accessible features must be kept working.', content: ['State and local governments must keep required accessible features, such as elevators, in working order. Short interruptions for repair are allowed.', { cite: 8 }] },
        notResearched,
        { summary: 'Cabins crawl through stations and can stop.', content: ['German guidelines: cabins move under about 1 mph (1.8 km/h) in stations and can be stopped; gaps of 2 in (5 cm) at most; doors at least 35 in (0.9 m) wide; stairs plus a ramp, escalator or elevator to each station.', { cite: 1 }] },
        { summary: 'Groningen study: level, slow and wheelchair accessible.', content: ['The 2006 Groningen study describes level, slow boarding that wheelchair users can manage.', { cite: 7 }] },
      ],
    },
    {
      label: 'Wind and evacuation',
      cells: [
        { summary: 'A written wind, outage and rescue plan, with buses ready.', content: ['Wind data is collected along the route before the line is chosen, rescue is drilled with the fire department, and replacement buses are arranged.'] },
        notResearched,
        notResearched,
        { summary: 'Systems slow or stop in strong wind; one-rope lines need a backup rescue method.', content: ['European design loads allow for winds up to about 45 mph (72 km/h); the real limit depends on the line. One-rope gondolas may not rely only on running the cabins back to a station, and need a backup such as rope rescue.', { cite: 1 }, ' London\'s line closed 354 times from July 2012 to December 2014, nearly 250 of them for wind.', { cite: 9 }] },
        { summary: 'Groningen study: stops in a full gale, with a bus on call.', content: ['The 2006 study assumed a stop at wind force 8 (a gale), at most 3 hours a year, and advised a standing contract for replacement buses.', { cite: 7 }] },
      ],
    },
    {
      label: 'Flying over homes',
      cells: [
        { summary: 'Route over streets and public land; screen views where homes are close.', content: ['Alignments follow streets, water and public land. Where homes are below, neighbors are consulted early and windows screen the view down.'] },
        notResearched,
        notResearched,
        { summary: 'Germany: avoid homes; get permission.', content: ['German guidelines say to avoid private residential land as far as possible and describe switchable glass that blocks the view.', { cite: 1 }, ' Vancouver\'s agency also names window tinting and louvers, and raising or lowering the line.', { cite: 6 }] },
        { summary: 'Nijmegen\'s project suffered when privacy came up too late.', content: ['The Groningen study says privacy was raised too late in Nijmegen\'s cable car project, which then lost support.', { cite: 7 }] },
      ],
    },
    {
      label: 'Fares and transfers',
      cells: [
        { summary: 'Same fare, free transfer, same timetable hours as the line it feeds.', content: ['A cable car is part of the transit network: one fare card, no extra charge to transfer, and hours that match the connecting line.'] },
        notResearched,
        { summary: 'New York charges the subway fare; Portland sells a separate ticket.', content: ['Roosevelt Island charges the subway fare.', { cite: 4 }, ' Portland\'s tram does not accept the regional transit pass.', { cite: 5 }] },
        { summary: 'Medellín is integrated; London charges its own fare.', content: ['Medellín\'s lines are part of the metro system\'s fares. London\'s accepts the transit card but charges a separate fare.', { cite: 4 }] },
        { summary: 'Utrecht: counting it as transit brings fare and operating rules.', content: ['The Utrecht draft notes that treating a cable car as public transport brings it under concession and fare rules.', { cite: 3 }] },
      ],
    },
  ]
</script>

A cable car carries people in cabins hung from a moving or fixed cable, across a hill, river or other barrier that makes a street route long or slow.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="transit" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Suburban and Core are edge cases. A barrier matters more than density.

</div>

## Layered guidance across sources

US design rules for city cable cars were not researched. Most of the design guidance here is from Germany.

<GuidanceTable columns={columns} rows={guidanceRows} caption="Urban cable car guidance by source, from the Commonway System answer through federal rules, US agency practice, practice abroad and Dutch studies" />

## Design notes

### Two main kinds

- **Gondola.** Many small cabins circle continuously, so nobody waits long. In stations they let go of the cable and slow to a crawl.<Citation index={1} />
- **Aerial tram.** Two large cars go back and forth, one up as the other comes down. Stations can be shorter, but capacity falls as the line gets longer.<Citation index={1} />

Two other things share the name and work differently. San Francisco's **cable cars** run on rails in the street, gripping a cable that moves at 9.5 mph under the pavement.<Citation index={10} /> They are not wheelchair accessible; as a National Landmark they have an exemption.<Citation index={11} /> A **cable-pulled people mover**, such as the 3.2 mile (5.1 km) link to Oakland's airport, is a driverless train on its own guideway.<Citation index={12} /><Citation index={13} />

### Where it beats a road or a rail line

A cable car does not share traffic, and a steep slope or a river that would need a long detour or a large bridge costs it little.<Citation index={1} /> Its weak points are the same everywhere: it changes direction only at a station, it is slow over long distances, and a crowd arriving at once from a train has to queue.<Citation index={1} />

### What the evidence shows

**Medellín, Colombia.** A study compared 25 neighborhoods near a new Metrocable line with 23 similar ones. The fall in the homicide rate was 66% greater near the line.<Citation index={14} /> The city also added lighting, walkways, library parks, schools and police patrols there, so the result belongs to the whole program, not the cabins alone.<Citation index={14} /> One of its lines, K, is built for 3,000 people an hour each way and carried about 7.4 million riders in 2017.<Citation index={4} />

**Large networks.** La Paz, Bolivia, has carried up to 163,000 people a day.<Citation index={4} /> In Mexico City, riders of Cablebús Line 1 reported trips falling from 1 hour 21 minutes to 46 minutes, in an analysis by the city, the Inter-American Development Bank and a transport institute.<Citation index={15} />

**Weaker results.** Toulouse reported 6,000 weekday trips in 2023, against a 7,000 target that counted on a connecting bus line not yet finished.<Citation index={16} /> Rio de Janeiro's Alemão line stopped when the state stopped paying its operator; each ride had needed a subsidy about 2.4 times a bus fare.<Citation index={4} />

**London.** The Thames cable car opened in 2012. In one week of October 2013, only four card holders rode it often enough to earn a frequent-rider discount, and in the same week of 2014 none did, according to transit agency figures obtained by a local news site. Anyone using paper multi-ride tickets was not counted.<Citation index={17} /> A short crossing with its own fare, away from many people's daily trips, is a sightseeing ride more than transit.

### Stations, towers and comfort

- A gondola station needs length for cabins to slow down and speed up, plus queuing room. Platforms are often upstairs, so only the supports take ground space.<Citation index={1} />
- Towers are usually single steel tubes for one-rope lines and four-legged lattices for larger ones.<Citation index={1} />
- Cabins are small glass rooms and heat up. Vents or fans are usual; air conditioning needs power that is hard to supply on a moving cabin.<Citation index={6} /> In hot places the Commonway System's advice is shaded stations and cooling planned from the start.

### Before choosing one

Compare it with a bus lane and a shuttle on door-to-door time, riders, and cost over at least 20 years. Count the walk to and up to each station. Plan for maintenance shutdowns, with replacement buses.

## Related patterns

<div class="cw-links">

- [Funicular](/patterns/transit/funicular/) <IdPill id="TRN-FUN-06" /> (a cable railway up one slope)
- [Hillside Stairs and Public Elevators](/patterns/facilities/hillside-stairs-public-elevators/) <IdPill id="FAC-HSE-15" /> (shorter climbs on foot)
- [Ferry Route](/patterns/transit/ferry-route/) <IdPill id="TRN-FER-04" /> (the other way across water)
- [Arterial Transit](/patterns/arterials/arterial-transit/) <IdPill id="ART-ATR-04" /> (where a street can take bus or rail lanes)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (the transfer at the bottom of the line)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Federal Ministry for Digital and Transport (Germany), *Urban Cable Cars in Local Public Transport: Guidelines* (October 2022).](https://cdn.dreso.com/fileadmin/media/06_Presse/Media_Center/Whitepapers/Urban_Cable_Cars_in_Local_Public_Transport_PDF.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [San Francisco County Transportation Authority, *Laguna Honda Gondola Feasibility Study* (July 2026).](https://www.sfcta.org/reports/laguna-honda-gondola-feasibility-study) Only the web summary was read.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Rebel, for the City of Utrecht, *Verkenning kabelbaan en vergelijking alternatieve vervoersmiddelen* (draft, April 2016).](https://omgevingsvisie.utrecht.nl/fileadmin/uploads/documenten/zz-omgevingsvisie/gebiedsbeleid/meerdere-wijken/beurskwartier-en-lombokplein/2017-BIJLAGE-03-Rapport-verkenning-kabelbaan-rebel.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [World Bank, *Urban Aerial Cable Cars as Mass Transit Systems: Case Studies, Technical Specifications, and Business Models* (2020).](https://documents1.worldbank.org/curated/en/140251611326011996/pdf/Urban-Aerial-Cable-Cars-as-Mass-Transit-Systems-Case-Studies-Technical-Specifications-and-Business-Models.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [City of Portland, "Portland Aerial Tram."](https://www.portland.gov/transportation/portland-aerial-tram)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [TransLink (Vancouver), *Burnaby Mountain Gondola: 3S Gondola memo*.](https://www.translink.ca/-/media/translink/documents/plans-and-projects/rapid-transit/burnaby-mountain-gondola/phase-1-engagement/burnaby-mtn-gondola-3s-memo.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Matthias Plante, *Haalbaarheidsonderzoek Kabelbaan Groningen* (November 2006), published on the City of Groningen's data portal.](https://data.groningen.nl/sites/default/files/open-data/kabelbaan-gron-06.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [28 CFR § 35.133, "Maintenance of accessible features."](https://www.law.cornell.edu/cfr/text/28/35.133)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [London Assembly member Len Duvall, "Closures show cable car isn't an option for commuters" (2015), citing Transport for London figures.](https://www.london.gov.uk/press-releases/assembly/len-duvall/cable-car-no-option)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [Market Street Railway, "How cable cars work."](https://www.streetcar.org/wheels-motion/cable-cars-work/)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [San Francisco Municipal Transportation Agency, "Accessible Muni Vehicles."](https://www.sfmta.com/en/node/29886)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [BART, *BART to Oakland International Airport* fact sheet (2014).](https://analytics.bart.gov/sites/default/files/docs/BART%20to%20OAK%20Fact%20Sheet%202014_0.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [BART, "Go inside the Wheelhouse for BART to OAK."](https://bart.gov/node/27306)
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Magdalena Cerdá and others, "Reducing Violence by Transforming Neighborhoods: A Natural Experiment in Medellín, Colombia," *American Journal of Epidemiology* 175(10) (2012).](https://pmc.ncbi.nlm.nih.gov/articles/PMC3353133/)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [ITDP Mexico, summary of the Cablebús analysis with Mexico City's mobility secretariat and the Inter-American Development Bank (September 2024, in Spanish).](https://mexico.itdp.org/wp-content/uploads/2024/09/26092024_Boletin-Cablebus.pdf) Only the summary was read.
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [The Connexion, "Toulouse cable car system celebrates two million trips" (September 2023), quoting the transit authority.](https://www.connexionfrance.com/practical/toulouse-cable-car-system-celebrates-two-million-trips/175844)
17. <span id="ref-17"></span><EvidenceChip tier="precedent" /> [The Greenwich Wire, "Emirates Air Line cable car now has no regular commuters" (December 2014).](https://greenwichwire.co.uk/2014/12/16/emirates-air-line-cable-car-now-has-no-regular-commuters/)
