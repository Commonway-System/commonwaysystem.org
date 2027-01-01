---
title: Intercity Train Station
description: "A station for trains between cities, in the walkable center of a town, with entrances on both sides of the tracks."
patternId: FAC-ITS-12
status: recommended
llms: "A station for trains between cities, in the walkable center of a town, with entrances on both sides of the tracks. Platforms are level with the train floor, an underpass at least 14 ft wide links both sides of town, and walking, biking and local transit come before parking."
date: 2027-01-01
image: /patterns/fac-its-12-intercity-train-station.png
---

<script>
  import viewerData from '$lib/data/street-configs/fac-its-12'
  import { Citation, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'

  const guidanceColumns = [
    { label: 'Commonway System', highlight: true },
    { label: 'Federal / State rules' },
    { label: 'US agency practice' },
    { label: 'Practice abroad' },
    { label: 'Dutch practice' },
  ]

  const guidanceRows = [
    {
      label: 'Place in town',
      cells: [
        { summary: 'In the walkable center, never a parking field at the edge.', content: ['In the walkable center, where local transit already meets. A station at the edge of town, reached mainly by car, is not built.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'France: a station 28 miles from the city it served.', content: ['Haute-Picardie opened in 1994 about 45 km (28 miles) from Amiens, with no rail link. The business land beside it was still nearly empty in 2001.', { cite: 2 }] },
        { summary: 'The station and the streets around it are planned together.', content: ['Dutch guidance treats the station, its entrances and the streets around it as one place, planned by the city and the railroad together.', { cite: 4 }] },
      ],
    },
    {
      label: 'Link across the tracks',
      cells: [
        { summary: 'Underpass first, at least 14 ft wide with 10 ft of headroom.', content: ['A step-free link that joins both sides of town, open to people who aren\'t taking a train. ', { href: '/patterns/intersections/grade-separated-walk-bike-crossing/', label: 'Underpass first' }, ', at least 14 ft wide, with 10 ft of headroom.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Los Angeles area: an underpass at least 14 ft wide and 9 ft high.', content: ['Metrolink prefers underpasses over bridges, because elevators on bridges need more upkeep. Underpasses are at least 14 ft wide and 9 ft high.', { cite: 5 }] },
        { summary: 'European Union: at least 5 ft 3 in wide.', content: ['Underpasses, footbridges and other step-free routes are at least 160 cm (about 5 ft 3 in) wide.', { cite: 6 }] },
        { summary: 'Joins the neighborhoods on both sides.', content: ['A link between neighborhoods, with main walking routes kept clear of obstacles and well lit.', { cite: 4 }] },
      ],
    },
    {
      label: 'Platform height',
      cells: [
        { summary: 'Level with the train floor.', content: ['Level with the train floor: 48 in where trains have high floors, about 15 in where they have low ones. Ramps, lifts and short raised platforms are only for existing stations.'] },
        { summary: 'Level boarding unless the track is shared with freight.', content: ['New and altered stations need level boarding to every accessible car where no freight shares the platform track. Where freight does, lifts, bridge plates or a short raised platform may be used with federal approval.', { cite: 7 }] },
        { summary: 'Two train floors: 48 in, and 18 in on two-level cars.', content: ['Single-level Amtrak cars have floors about 48 in above the rail. Two-level long-distance cars have floors about 18 in above it.', { cite: 8 }] },
        { summary: 'European Union: about 22 or 30 in.', content: ['Two standard heights: 550 mm (about 22 in) or 760 mm (about 30 in).', { cite: 9 }] },
        { summary: 'One height: about 30 in.', content: ['All platforms are being brought to one height, 760 mm (about 30 in).', { cite: 10 }] },
      ],
    },
    {
      label: 'Platform length',
      cells: [
        { summary: 'As long as the longest train that stops.', content: ['As long as the longest train that stops, clear of any street crossing, with land kept for a longer one. This is the Commonway System\'s own rule.'] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Amtrak: 700 ft for shorter routes, 1,200 ft for long-distance ones.', content: ['Amtrak, as quoted by Louisiana: 700 ft preferred and 300 ft at least on routes under 750 miles; 1,200 ft preferred and 550 ft at least on long-distance ones.', { cite: 8 }, ' Tri-Rail in Florida: 1,000 ft where Amtrak stops.', { cite: 11 }, ' Metrolink: 680 ft.', { cite: 5 }] },
        { summary: 'European Union: about 650 to 1,300 ft on fast lines.', content: ['400 m (about 1,300 ft) on the fastest lines, and 200 to 400 m on lines of 200 to 250 km/h.', { cite: 9 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
      ],
    },
    {
      label: 'Platform width',
      cells: [
        { summary: '16 ft at one side, 30 ft between tracks. 12 ft at a small stop.', content: ['16 ft with a track on one side and 30 ft with tracks on both, as Metrolink uses. 12 ft is enough at a small stop. Busy stations are sized from the number of people in the busiest minutes.'] },
        { summary: '6 ft clear between the edge and anything in the way.', content: ['Columns, benches and other objects stay at least 6 ft back from the platform edge.', { cite: 7 }] },
        { summary: '16 to 25 ft at one side, 27 to 30 ft between tracks.', content: ['Metrolink: 16 ft at one side, 30 ft between tracks.', { cite: 5 }, ' Tri-Rail: 25 and 27 ft.', { cite: 11 }, ' Amtrak, as quoted by Louisiana: 12 ft preferred, 10 ft at least.', { cite: 8 }] },
        { summary: 'European Union: the danger strip plus 5 ft 3 in.', content: ['At least the danger strip at the edge plus 160 cm (about 5 ft 3 in), with a line people can see and feel.', { cite: 6 }] },
        { summary: 'Passages are sized from the busiest minute.', content: ['Walking passages are sized from the busiest minute, with extra width beside walls and shops.', { cite: 12 }] },
      ],
    },
  ]
</script>

A station for trains between cities, in the walkable center of a town, where people can walk in from both sides of the tracks and step straight onto the train.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A train trip starts and ends at a station, and nobody has a car waiting at the far end. A station in the center puts homes, shops, work and local transit within a walk.

Stations at the edge of town usually do poorly, especially where people can only get there by car. Once someone is driving, staying in the car is easier.<Citation index={1} /> In France, Haute-Picardie station opened in 1994 about 28 miles from the city of Amiens, with no rail link. The business land beside it was still nearly empty in 2001.<Citation index={2} /> Stations that became the hub of local transit, as in Lyon and Lille, did better.<Citation index={1} />

Building in a center costs more and can go wrong. The estimate for the underground station project in Stuttgart, Germany, rose from 4.5 to 8.2 billion euros.<Citation index={3} /> Reusing an existing center station is usually the first thing to check.

## Layered guidance across sources

Federal rules cover getting on and off the train. Most other dimensions come from each railroad.

<GuidanceTable columns={guidanceColumns} rows={guidanceRows} caption="Intercity train station guidance from the Commonway System, federal rules, US agencies, practice abroad and Dutch practice" />

## Key considerations

### One station, two sides of town

Tracks can cut a town in half. The station should join it again, with entrances on both sides and a step-free link between them that anyone may use. Dutch guidance also asks for a link that joins the two sides of town.<Citation index={4} /> An underpass comes first, because people climb less. A bridge is the choice where the tracks are low or water is near. Nobody crosses the tracks at street level at a new station.

### Getting there

Walking comes first, then biking, buses and trams, drop-off, and park-and-ride last.

- **Local transit:** buses stop close to the entrance, with about 500 ft as the farthest to aim for, and are timed to meet the trains. [Transit Hub / Station](/patterns/facilities/transit-hub-station/) has the details.
- **Bikes:** [secure parking](/patterns/facilities/secure-bike-parking-bike-station/) near the entrance, with the first day free.
- **Cars:** a few accessible spaces and a [pick-up and drop-off zone](/patterns/facilities/pick-up-drop-off-zone/) near the door. Large parking lots go elsewhere, not between the station and the town.

### Inside

The Commonway System asks every staffed or busy station for these, all reachable without steps:

- a warm, dry, lit place to wait, with seats
- tickets from a person or a machine, with one low enough to use from a wheelchair
- toilets, including one that fits a wheelchair
- departure times people can both see and hear
- drinking water, and lockers or a luggage desk where many visitors change trains

European rules make the ticket machine and toilet accessible wherever a station has them.<Citation index={6} />

### A small-town stop

One platform on one track can be enough. It still needs a step-free path from the street, level boarding, a shelter with seats, lights, a clock, train times, bike racks and a safe way across the tracks. Older depots can house the waiting room. The platform has to be long enough for the whole train, because a train that hangs over the end may block a street or have to stop twice.<Citation index={8} />

## Design notes

### Getting on the train

A train floor and platform at the same height let everyone board quickly and without help. In the US, two heights do most of the work. Platforms in the Northeast are often 48 in above the rail. About 15 in suits the low doors of two-level trains, and freight cars can pass it.<Citation index={13} />

Many freight railroads refuse anything above 8 in beside track they own, and 8 in never gives level boarding.<Citation index={13} /> The way out is a separate platform track that freight trains don't use. At an existing station without room for one, federal rules allow a lift, a ramp or a short raised platform.<Citation index={7} /> A new station should not start with them.

Warning strips along the edge follow [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/).

### Starting sizes

| Part | Size |
| --- | --- |
| Platform with a track on one side | 16 ft wide<Citation index={5} /> |
| Platform between two tracks | 30 ft wide<Citation index={5} /> |
| Platform at a small stop | 12 ft wide<Citation index={8} /> |
| Clear space behind the platform edge | 6 ft<Citation index={7} /> |
| Platform length, routes under 750 miles | 700 ft preferred<Citation index={8} /> |
| Platform length, long-distance trains | 1,200 ft preferred<Citation index={8} /> |
| Underpass | 14 ft wide, 10 ft of headroom |

Busy stations need more. Crowds arrive all at once when many trains meet on the hour.

## Related patterns

<div class="cw-links">

- [Intercity and High-Speed Rail](/patterns/transit/intercity-high-speed-rail/) <IdPill id="TRN-IHR-02" /> (the trains that stop here)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (local buses and trains meeting in one place)
- [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" /> (boarding at local stops)
- [Metro Station](/patterns/facilities/metro-station/) <IdPill id="FAC-MST-11" /> (the city rail version)
- [Intercity Bus Station](/patterns/facilities/intercity-bus-station/) <IdPill id="FAC-IBS-14" /> (best built beside this one)
- [Pick-Up and Drop-Off Zone](/patterns/facilities/pick-up-drop-off-zone/) <IdPill id="FAC-PDZ-18" /> (near the door)
- [Secure Bike Parking / Bike Station](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" /> (for bikes left all day)
- [Park-and-Ride Lot](/patterns/facilities/park-and-ride/) <IdPill id="FAC-PNR-06" /> (kept out of the walkable center)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (the link under or over the tracks)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Vickerman, *High-speed rail and regional development: intermediate stations in border regions*, University of Kent, author's version, PDF page 10.](https://kar.kent.ac.uk/50469/1/RWV-paper_for%20JTRG_rev0614.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [French government fact sheet on the TGV Haute-Picardie station (November 2001, in French).](https://cpdp.debatpublic.fr/cpdp-aeroport-ndl/pdf_routes/TGVhaute%20pic.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [European Court of Auditors, *A European high-speed rail network*, Special Report 19/2018.](https://eca.europa.eu/Lists/ECADocuments/SR18_19/SR_High_Speed_Rail_EN.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Bureau Spoorbouwmeester, *Het Nieuwe Stationskwartier* (in Dutch).](https://cdnc.heyzine.com/flip-book/pdf/896ae99662843b19aa7aa9e9bae19390441b9aa5.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Southern California Regional Rail Authority (Metrolink), *Design Criteria Manual* (March 2024).](https://metrolinktrains.com/globalassets/about/engineering/scrra_design_criteria_manual.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [European Union, technical specification for access for disabled people, Regulation 1300/2014 as amended, section 4.2.1.](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02014R1300-20230928)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [49 CFR 37.42, Service in an integrated setting to passengers at intercity, commuter and high-speed rail station platforms.](https://www.law.cornell.edu/cfr/text/49/37.42)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Louisiana Department of Transportation and Development, *Louisiana Passenger Rail Station Assessment Report* (December 2018).](https://dotd.la.gov/media/gxgn55am/louisiana-passenger-rail-station-assessment-report-dec-2018.pdf) It quotes Amtrak's 2013 station guidelines, which weren't read directly.
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [European Union, technical specification for railway infrastructure, Regulation 1299/2014 as amended.](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02014R1299-20230928)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [ProRail, *Network Statement 2027* (December 2025), PDF page 78.](https://www.prorail.nl/siteassets/homepage/samenwerken/vervoerders/documenten/2027-netverklaring/network-statement-2027---initial-issue-d.d.-12-december-2025.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [South Florida Regional Transportation Authority (Tri-Rail), *Station Design Guidelines*, chapter 4.](https://media.tri-rail.com/Files/About/SFRTA/Planning/Reports/Station%20Design%20Guidelines/CHAPTER-04-Station-Platforms.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [*Visie op Informatie*, Dutch station signage handbook, part 1 (2014, in Dutch), PDF page 91.](https://cdnc.heyzine.com/flip-book/pdf/e17ce4396e297eef19c82bc7af2fd552f71595b5.pdf)
13. <span id="ref-13"></span><EvidenceChip tier="legal" /> [US Department of Transportation, final rule on rail platforms, 76 Federal Register 57924 (September 19, 2011).](https://www.govinfo.gov/content/pkg/FR-2011-09-19/pdf/2011-23576.pdf)
