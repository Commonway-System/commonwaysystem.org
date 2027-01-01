---
title: Metro Station
description: "Where people get on and off a metro: a platform beside fully separated tracks, joined to the street by several entrances, stairs, escalators and elevators."
patternId: FAC-MST-11
status: recommended
date: 2027-01-01
image: /patterns/fac-mst-11-metro-station.png
llms: "Where people get on and off a metro: a platform beside fully separated tracks, joined to the street by several entrances, stairs, escalators and elevators. The Commonway System asks for at least two entrances, two elevators on every level change, and a layout that empties the platform in 4 minutes."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-mst-11'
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
      label: 'Getting everyone out',
      cells: [
        { summary: 'Platform clear in 4 minutes, everyone safe in 6.', content: ['At least as good as the fire standard: the platform empties in 4 minutes, and everyone reaches safety in 6.'] },
        { summary: 'Washington State adopts the national fire standard.', content: ['Washington State\'s building code adopts the national standard, NFPA 130, with changes.', { cite: 1 }, ' Seattle\'s 2012 version asks for a platform that empties in 4 minutes.', { cite: 2 }] },
        { summary: 'San Francisco Bay Area: 4 and 6 minutes.', content: ['BART, in the San Francisco Bay Area: the platform empties in 4 minutes, and the farthest person reaches safety in 6.', { cite: 3 }] },
        { summary: 'London: 4 and 6 minutes.', content: ['London Underground: in a train fire, the platform is clear in 4 minutes and people reach a place of relative safety in 6.', { cite: 4 }] },
        { summary: 'Amsterdam: people can get out without help.', content: ['Amsterdam region: riders and staff must be able to reach safety without help from others. No time is given.', { cite: 5 }] },
      ],
    },
    {
      label: 'Elevators',
      cells: [
        { summary: 'Two on every level change.', content: ['Two on every level change between street and platform, so one breakdown never closes the station to anyone. This is the Commonway System\'s own rule for new stations.'] },
        { summary: 'Step-free, and repaired promptly.', content: ['New stations must be usable by disabled people.', { cite: 6 }, ' A broken elevator must be repaired promptly, and the agency must help the people who needed it.', { cite: 7 }, ' No second elevator is required in the sections read.'] },
        { summary: 'Los Angeles and Seattle: two. Bay Area: one.', content: ['Los Angeles asks for at least two.', { cite: 8 }, ' Seattle requires a backup.', { cite: 9 }, ' BART\'s 2013 criteria ask for at least one to serve each level.', { cite: 3 }] },
        { summary: 'London: built for every rider.', content: ['London Underground: elevators are easy to see and meant for all passengers. No number is given in the guide read.', { cite: 10 }] },
        { summary: 'Amsterdam: working 99.5% of the time.', content: ['Amsterdam region: from 2028, elevators and escalators at each station work at least 99.5% of the time, measured monthly.', { cite: 5 }] },
      ],
    },
    {
      label: 'Platform size',
      cells: [
        { summary: 'Sized to the busiest 15 minutes, with a late train.', content: ['Sized for the riders expected in the busiest 15 minutes with a train missed. No single width.'] },
        { summary: 'Sized by the number of people.', content: ['Washington State\'s code sets exits by the number of people on the platform and trains. It gives no platform width.', { cite: 1 }] },
        { summary: 'Bay Area: 5 sq ft a person. Los Angeles: 7 to 10.', content: ['BART: at least 5 sq ft for each person in the worst case.', { cite: 3 }, ' Los Angeles: 10 sq ft a person for those boarding in the peak 15 minutes, or 7 counting those getting off too.', { cite: 8 }] },
        { summary: 'London: 9.8 ft at the side, 19.7 ft in the center, at least.', content: ['London Underground: at least 3 m (9.8 ft) for a side platform and 6 m (19.7 ft) for one between two tracks.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['Not specified in the Amsterdam region\'s requirements.', { cite: 5 }] },
      ],
    },
    {
      label: 'Platform position',
      cells: [
        { summary: 'One platform between the tracks.', content: ['One platform between the two tracks is the normal choice. Two side platforms where the site or an existing line rules that out.'] },
        { summary: 'Not specified.', content: ['Not specified in the rules read.'] },
        { summary: 'Bay Area and Seattle: center preferred.', content: ['BART generally prefers center platforms.', { cite: 3 }, ' Seattle prefers them too: riders can choose a direction after arriving, and fewer elevators and stairs are needed.', { cite: 9 }] },
        { summary: 'London: widths for both, no preference.', content: ['London Underground\'s standard gives widths for both kinds and states no preference.', { cite: 4 }] },
        { summary: 'Not specified.', content: ['Not specified in the Amsterdam region\'s requirements.', { cite: 5 }] },
      ],
    },
    {
      label: 'Step and gap to the train',
      cells: [
        { summary: 'Level, with no more than the federal gap.', content: ['Level boarding at every door, within the federal limits.'] },
        { summary: '3 in across and 5/8 in up or down.', content: ['New metro cars at new stations: a gap of no more than 3 in, and a floor within 5/8 in of the platform height.', { cite: 11 }] },
        { summary: 'Bay Area: follows the federal rules.', content: ['BART: gaps kept as small as possible, and platform edges that meet federal and state access rules.', { cite: 3 }] },
        { summary: 'Not researched.', content: [{ note: 'Not researched.' }] },
        { summary: 'Amsterdam: aims for 2 in across.', content: ['The Amsterdam region aims for a gap of 5 cm (2 in) at most, and says plainly that its metro doesn\'t yet meet that.', { cite: 5 }] },
      ],
    },
    {
      label: 'Ways in',
      cells: [
        { summary: 'At least two, at opposite ends.', content: ['At least two entrances, toward opposite ends of the platform, each opening on a sidewalk. This is the Commonway System\'s own rule.'] },
        { summary: 'Every route in must be easy to find step-free.', content: ['Step-free routes run in the same area as the routes everyone else uses.', { cite: 12 }] },
        { summary: 'Two ways out; entrances set by place.', content: ['BART: at least two exits, well apart.', { cite: 3 }, ' Seattle: two emergency ways out from each platform, with the number of entrances set by the kind of place.', { cite: 9 }] },
        { summary: 'Sydney study: a second entrance adds riders.', content: ['Not a rule. A model of 44 Sydney stations with one entrance estimated 5% more morning riders overall with a second, and nearly 35% at the best one.', { cite: 13 }] },
        { summary: 'Not specified.', content: ['Not specified in the Amsterdam region\'s requirements.', { cite: 5 }] },
      ],
    },
  ]
</script>

Where people get on and off a metro: a platform beside fully separated tracks, joined to the street by several entrances, stairs, escalators and elevators.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

The Overview illustration is based on a [photo by Jenny Andersson, News Øresund](https://www.flickr.com/photo.gne?id=31832360250), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A good metro station gets everyone from the sidewalk to the train quickly, safely and without getting lost. Its main features are:

- **Several entrances,** on the streets where people already walk.
- **A short, simple way down or up,** with few turns.
- **Two elevators on every level change,** so one can break down.
- **A platform with room to spare,** level with the train.
- **Clear signs, good light and clean air.**
- **A fast way out** in an emergency.
- **A modest size,** so there is money left for more stations.

This list is the Commonway System's own summary of the sources here. [Metro Line](/patterns/transit/metro-line/) <IdPill id="TRN-MET-01" /> covers the trains.

## Layered guidance across sources

Most of these figures are agencies' own criteria, each one named.

<GuidanceTable columns={guidanceColumns} rows={guidanceRows} caption="Metro station guidance from the Commonway System, federal and state rules, US agencies, practice abroad and Dutch practice" />

## Key considerations

### Entrances and the street

Each entrance opens on a sidewalk or plaza, in plain view, and leaves the street's full clear walking space beside it. On a wide street, put one on each side. An underground passage is a help, never a reason to leave out a safe crossing on the street above. This is the Commonway System's own advice.

[Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> covers who is planned for first outside, from walking to park and ride.

### Elevators, stairs and escalators

When a station's only elevator breaks, the station is closed to anyone who can't use stairs. So two elevators serve each step of the trip, side by side or a short step-free walk apart. Seattle's guide says a rider should never have to go to another station, or cross the tracks, because one is out.<Citation index={9} />

On a platform between two tracks, BART asks for at least two escalators and a staircase.<Citation index={3} /> Spread the ways down along the platform so riders don't all crowd into the same cars.

### Getting out in an emergency

The 4 and 6 minute limits in the table come from agencies that follow the US fire standard, NFPA 130, or use the same times. They are sometimes blamed for huge stations. New York's engineers gave the 6 minutes as the reason for a full-length upper floor, yet Turkey uses the same code without one.<Citation index={14} />

### Doors at the platform edge

New lines get full-height doors between the platform and the track. This is the Commonway System's own position, based on these results:

- **Seoul, 121 stations:** deaths by suicide on the tracks fell by about 9 in 10 (89%). Full-height doors ended them, and lower ones did less.<Citation index={15} />
- **Shanghai, 94 stations:** a similar drop (91%), with no sign that deaths moved to other stations.<Citation index={16} />
- **Hong Kong:** injuries on the railway fell by about two thirds (69%). They were worth the cost only when delays and lost fares were counted too.<Citation index={17} />

On an older line, lower doors are better than none. London warns that doors make riders bunch up around them, so the platform may need to be wider.<Citation index={10} />

### Depth and size

Keep the station shallow and the excavation small. In France, Sweden and Italy, a station dig is typically about 5% longer than the train. Two of the newest in New York are about 1.6 and 2.1 times the platform's length, with much of the extra space given to equipment and staff rooms.<Citation index={14} /> Oversized stations alone roughly doubled that project's cost. Two stations mined deep underground also cost about one and a half times as much for the same volume as one dug from the street.<Citation index={14} />

Using one standard design helps as well. Copenhagen's designers told the same researchers that their stations were 70 to 80% alike.<Citation index={14} /> The savings come from upper floors and back rooms, never from the space riders need.

### Finding the way, light and air

- **Signs:** the same words, colors and symbols at every station, with few places where a rider has to choose. Amsterdam also requires guide strips and a map that can be read by touch.<Citation index={5} />
- **Light:** let daylight down the stairs where possible. It shows the way out.<Citation index={9} />
- **Air:** tunnels can be dirty. In five northeastern US systems, fine particles on underground platforms averaged from 112 to 779 micrograms per cubic meter, against 10 to 24 outside.<Citation index={18} /> Better ventilation, frequent cleaning and platform doors are the remedies that study lists from other research.
- **Heat and weather:** outdoor platforms need shade and rain cover. BART asks for a roof over at least 40% of the platform and suggests covering all of it.<Citation index={3} /> No figure for heat in underground stations was found.

### Toilets, seats and bikes

Every station has seats. Toilets go at larger stations and the ends of lines, at least. That is the Commonway System's own advice. Seattle puts them inside the fare gates, for all genders and usable by disabled people.<Citation index={9} />

Bike parking goes close to an entrance and never in the walking space. BART considers a staffed bike station where more than 100 bikes are parked a day.<Citation index={3} /> See [Secure Bike Parking / Bike Station](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" />.

## Related patterns

<div class="cw-links">

- [Metro Line](/patterns/transit/metro-line/) <IdPill id="TRN-MET-01" /> (the trains, the route and the cost)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (buses and transfers outside)
- [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" /> (platform height, slope and warning strips)
- [Intercity Train Station](/patterns/facilities/intercity-train-station/) <IdPill id="FAC-ITS-12" />
- [Secure Bike Parking / Bike Station](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Washington Administrative Code 51-50-3116, fixed guideway transit and passenger rail systems (certified March 2024).](https://lawfilesext.leg.wa.gov/Law/WACArchive/2024/pdf/WAC%20%2051%20-%2050%20%20CHAPTER/WAC%20%2051%20-%2050%20-3116.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [Seattle Fire Department, amendments to NFPA 130 (2012), Section 5.5.6.1.](https://www.seattle.gov/documents/departments/fire/business/nfpa130amendments2012sfc.pdf) NFPA 130 itself was not read.
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [BART, *BART Facilities Standards*, "Criteria, Architecture, Passenger Stations," Release 3.0 (January 2013), PDF pages 19, 23, 24, 27, 29 and 34.](https://www.bart.gov/sites/default/files/docs/Criteria%20-%20Architecture%20-%20Passenger%20Stations.pdf) A later release may differ.
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [London Underground, Standard S1371, *Station Planning*, issue A6 (September 2016), Sections 3.10.2 and 3.14.1.](https://foi.tfl.gov.uk/FOI-2517-1617/S1371-Station%20Planning_Redacted.pdf) A newer issue exists and was not read.
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Vervoerregio Amsterdam, *Samenvatting Kaders voor het metrosysteem Amsterdam*, requirements 2.4, 4.1, 5.3 and 6.7. In Dutch.](https://vervoerregio.bestuurlijkeinformatie.nl/Document/View/08777878-95a4-4951-9450-6362764cb5f7)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [49 CFR Part 37, Section 37.41, construction of transportation facilities by public entities (2024 edition).](https://www.govinfo.gov/content/pkg/CFR-2024-title49-vol1/xml/CFR-2024-title49-vol1-part37.xml)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [49 CFR Part 37, Section 37.161, maintenance of accessible features (2024 edition).](https://www.govinfo.gov/content/pkg/CFR-2024-title49-vol1/xml/CFR-2024-title49-vol1-part37.xml)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [Los Angeles Metro, *Metro Rail Design Criteria*, Section 6, Architectural, Sections 6.1 and 6.14.7, PDF pages 17 and 84.](https://libraryarchives.metro.net/DPGTL/architecture/2016-MetroRail-Design-Criteria-Architectural.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="precedent" /> [Sound Transit, *Station Experience Design Guidelines* (February 2025), pages 29, 41, 65, 82, 84 and 159. Written for light rail.](https://www.soundtransit.org/sites/default/files/documents/Sound-Transit-Station-Experience-Design-Guidelines-02132025.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [London Underground, *Station Planning Standards and Guidelines* (2012), PDF pages 61 and 70.](https://foi.tfl.gov.uk/FOI-0523-2122/SPSG%202012_Redacted.pdf)
11. <span id="ref-11"></span><EvidenceChip tier="legal" /> [49 CFR Part 38, Section 38.53(d), rapid rail cars and boarding platforms (2024 edition).](https://www.govinfo.gov/content/pkg/CFR-2024-title49-vol1/xml/CFR-2024-title49-vol1-part38.xml)
12. <span id="ref-12"></span><EvidenceChip tier="legal" /> [2010 ADA Standards for Accessible Design, Section 206.3.](https://www.ada.gov/law-and-regs/design-standards/2010-stds/)
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [D. Levinson and B. Lahoorpoor, "How to increase train use by up to 35% with one simple trick," *The Conversation* (May 2019).](https://theconversation.com/how-to-increase-train-use-by-up-to-35-with-one-simple-trick-115222) A summary by the authors; their full report was not read.
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [E. Goldwyn and others, *Transit Costs Project: Understanding Transit Infrastructure Costs in American Cities* (NYU Marron Institute, 2023), PDF pages 13, 34 to 37 and 370.](https://transitcosts.com/wp-content/uploads/TCP_Final_Report.pdf)
15. <span id="ref-15"></span><EvidenceChip tier="evidence" /> [Y. W. Chung and others, "The effectiveness of platform screen doors for the prevention of subway suicides in South Korea," *Journal of Affective Disorders* 194 (2016).](https://europepmc.org/article/MED/26803779) Only the abstract was read.
16. <span id="ref-16"></span><EvidenceChip tier="evidence" /> [Y. Xing, J. Lu and S. Chen, "Evaluating the effectiveness of platform screen doors for preventing metro suicides in China," *Journal of Affective Disorders* 253 (2019).](https://europepmc.org/article/MED/31029014) Only the abstract was read.
17. <span id="ref-17"></span><EvidenceChip tier="evidence" /> [C. K. Law and P. S. Yip, "An economic evaluation of setting up physical barriers in railway stations for preventing railway injury: evidence from Hong Kong," *Journal of Epidemiology and Community Health* 65 (2011).](https://europepmc.org/article/MED/21282146) Only the abstract was read.
18. <span id="ref-18"></span><EvidenceChip tier="evidence" /> [D. Luglio and others, "PM2.5 Concentration and Composition in Subway Systems in the Northeastern United States," *Environmental Health Perspectives* (2021).](https://pmc.ncbi.nlm.nih.gov/articles/PMC7874921)
