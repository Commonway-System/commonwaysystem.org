---
title: Emergencies, Floods and Snow
description: How streets have to work on their worst day, when there is a fire, an evacuation, a flood, a snowstorm, a heat wave or a power cut.
date: 2027-01-01
llms: "How streets work on their worst day: fire and ambulance access on narrow, calm streets; evacuation for people with and without cars, buses, contraflow, connected networks and the 2018 Camp Fire in Paradise, California; flooding, drainage, underpasses and culverts; plowing walking and biking routes first; shade in heat; and power outages, roundabouts and signal battery backup. Includes what the evidence does and doesn't show."
---

<script>
  import { Citation, Diagram, EvidenceChip, IdPill, RelatedMedia } from '$lib/theme/components'
  import SceneChoices from '$lib/theme/components/diagrams/SceneChoices.svelte'
  import * as diagrams from '$lib/data/guide-diagrams/emergencies-weather'
</script>

_What a street is for when everything goes wrong_

<SceneChoices data={diagrams.opening} />

On the morning of November 8, 2018, the Camp Fire reached Paradise, California. More than 40,000 people in Paradise and two neighboring communities were ordered out.<Citation index={1} /> Trips that normally took 25 minutes took several hours, if the road was passable at all. Investigators from the National Institute of Standards and Technology counted more than 230 abandoned vehicles on the main routes out.<Citation index={1} />

Paradise had four main roads out. From 8 a.m. to 2:15 p.m., fire had two or more of them closed at once 68% of the time.<Citation index={1} />

On its worst day, a street is judged on whether help can get in, people can get out, and water and snow have somewhere to go.

## Getting fire and ambulances in

Calm streets and fire access can both be had, if the widths are set on purpose:

| Street | Clear width for fire trucks |
| --- | --- |
| Normal | 20 ft |
| [Yield Street](/patterns/local-streets/yield-street/) | 12 ft, with a 20 ft gap at least every 300 ft |
| [Living Street](/patterns/local-streets/living-street-woonerf/) | 12 ft, with open areas of 20 by 50 ft (from Montgomery County, Maryland, the only source so far) |
| Beside a median | 20 ft on each side where local code says so |

The two narrow cases need the fire department's written agreement every time. Speed cushions on main fire routes need its agreement too, and those routes get no traffic circles. The fire department also checks [roundabout](/patterns/intersections/roundabout/) aprons and corners on those routes. A [Modal Filter](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> can use a lockable post that a fire crew removes.

<Diagram data={diagrams.widths} />

### The trade-off

Slowing features cost some seconds. Portland, Oregon, measured up to about 11 seconds of delay per hump or traffic circle.<Citation index={2} /> Area closures are different: in London, fire response times showed no measurable change after low traffic neighborhoods went in.<Citation index={3} /> No study of ambulance times was found.

Those seconds have to be weighed against the harm that fast traffic does every day. In 2023, crashes killed 40,901 people in the United States, 7,314 of them walking.<Citation index={4} /> Fires killed an estimated 3,670.<Citation index={5} /> This is a rough comparison, not a balance sheet. The fire count doesn't show the deaths that quick crews already prevent, fire crews also answer medical calls, and no study was found that weighs delay against crashes prevented. It does show why the answer is to design fire access in, not to keep streets fast.

## Getting people out

### People without cars

About 8 in 100 US households have no vehicle.<Citation index={6} /> Others have one car that is away at work, or nobody who can drive it. Before Hurricane Katrina in 2005, about a million people left Louisiana, while about 100,000 were not evacuated, many of them without a car. Many people who had no vehicle were among the more than 1,300 who died.<Citation index={7} />

A 2006 report by the Government Accountability Office noted that most state and local evacuation plans centered on private cars.<Citation index={7} /> A plan that works for everyone names pickup points people can walk or roll to, says which buses and drivers will come, and keeps a list, with permission, of people who need a ride to be offered at their door. Buses only help if their stops and the sidewalks to them are usable.

### Contraflow

Contraflow means turning the inbound lanes of a highway around so both sides lead out. It adds room, mostly on freeways. It is also slow and labor-hungry: barricades go up, inbound lanes are cleared and officers hold the ramps before it opens. A federal review calls it a last resort in most cases.<Citation index={8} /> It does nothing for a fire that arrives with no warning, and it does not help anyone without a ride.

In Paradise, crews did run one road in reverse, and the investigators found that earlier training and traffic planning made people much safer.<Citation index={1} />

### More than one way out

A dead end has one exit. So does a large subdivision with one entrance, however many streets it holds inside. The model fire code, as Seattle adopts it, asks for two separate fire access roads once more than 30 one- or two-family homes are served, with exceptions.<Citation index={9} />

The Commonway System asks for streets no more than about 530 ft apart, and a walking and biking link about every 330 ft where streets don't connect (Portland's figures). A [Cul-de-sac](/patterns/local-streets/cul-de-sac/) <IdPill id="LOC-CDS-03" /> is short, about 25 homes at most, with a path through its end where there is somewhere to go. A path that gets people out on foot is worth having when cars are stuck. See [Dendritic](/patterns/network/dendritic-hierarchical/) and [Grid](/patterns/network/grid/) networks.

No study was found showing how much a connected grid speeds a real evacuation, and connections don't help much where a whole town funnels into a few roads out.

<Diagram data={diagrams.ways} />

## Floods

Streets are part of a town's drainage whether anyone plans it or not. Pipes are often sized for something like the storm with a 1 in 10 chance each year. Bigger storms run over the surface, along streets and ditches. Federal guidance asks designers to consider where that water goes, and to test low spots against rarer storms.<Citation index={10} />

<div class="cw-options">

**Underpasses and dips.** Water that collects there can leave only through the drains or pumps. Federal guidance names them for extra checks.<Citation index={10} /> A town should know which of its low points flood, and have a way to close them. The same goes for the [walk and bike underpasses](/patterns/intersections/grade-separated-walk-bike-crossing/) the Commonway System often prefers: design the drainage first, and keep a street-level way around.

**Culverts.** These are the pipes that carry streams under roads. When one is too small, the road can wash out. Tropical Storm Irene in 2011 damaged 500 miles of road on Vermont's state highways alone, and a state climate paper warns that culvert capacity will be exceeded more often.<Citation index={11} />

**Planting and paving.** A [Bioswale](/patterns/elements/bioswale/) <IdPill id="ELM-BIO-19" />, [Stormwater Planter](/patterns/elements/flow-through-planter/) <IdPill id="ELM-FTP-20" /> or [Pervious Pavement](/patterns/elements/pervious-pavement/) <IdPill id="ELM-PVP-22" /> soaks up or slows some rain. Don't count on them alone for a major flood.

</div>

<Diagram data={diagrams.storm} />

Moving water is more dangerous than it looks. The National Weather Service says 6 inches of fast water can knock an adult over and 12 inches can carry away most cars, and that over half of flood drownings involve a vehicle driven into floodwater.<Citation index={12} />

## Snow and ice

A street is not open until people on foot can use it. The usual plowing order clears car lanes first and can leave sidewalks, bus stops and bike lanes for last, sometimes under the snow from the road.

Stockholm reversed that order: sidewalks, bike paths, bus stops and routes to daycares first, then main roads. The city's reasoning was that three times as many people were injured walking on ice as driving, most of them women, and that hospital care and lost work cost four times as much as winter road maintenance.<Citation index={13} /> These figures come from a case study attached to a Toronto city report. It gives no before-and-after injury count, so the change is well reasoned but not proven.

The harm is large either way. In Sweden, slips on ice and snow accounted for 9% of the fractures in a national register over eight years, and almost 70% of those were in women.<Citation index={14} />

In the US, clearing is also an access duty. Public agencies must keep accessible features usable,<Citation index={15} /> and the Federal Highway Administration has said that includes reasonable snow removal from walkways.<Citation index={16} />

The Commonway System's own advice: plow sidewalks, curb ramps, crossings, bus stops and protected bike lanes on main walking and biking routes first, and mark a place for snow that is none of those. Planted strips can hold it. A lane or path narrower than the town's plow needs a smaller machine, bought before the lane is built.

<Diagram data={diagrams.plow} />

## Heat

On a hot day, shade decides whether a walk or a bus wait is bearable. A review of 308 studies found urban forests about 3 degrees F cooler than urban places without greenery.<Citation index={17} /> Keep [Street Trees](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" /> alive with enough soil, shade bus stops, and offer water where people wait. See [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" />.

## Power cuts

A signal with no power goes dark. Toronto, for one, requires drivers to treat it as an all-way stop,<Citation index={18} /> which is slow on a wide road and hard for people trying to cross. A roundabout needs no power to tell drivers who yields, and Washington State lists that as a strength.<Citation index={19} />

Signals that stay get battery backup where outages are common, and first beside railroad crossings and on main fire routes. That order is the Commonway System's own advice. Street lights and walk signals go out too, so crossings that work by shape, such as short, raised ones, keep helping. See [Traffic Signal](/patterns/elements/traffic-signal/) <IdPill id="ELM-TFS-14" />.

## Fair questions

<div class="cw-options">

**Wouldn't wider roads help in an evacuation?** At a bottleneck out of town, more capacity can matter, and Paradise is a warning about towns with few exits. It is a reason to count the exits and plan them, not to widen every street.

**Doesn't a bike lane take room from fire trucks?** It depends on what separates it. Measure the clear width a truck can use, including any edge it can drive onto, and agree on it in writing.

**Do modal filters block escape?** They can block a car. Use removable posts or planters on routes the fire department names, and put those routes in the evacuation plan.

</div>

## What you can do

<div class="cw-ranked">

1. **Count the ways out** of your neighborhood, by car and on foot.
2. **Ask the emergency manager** what the plan is for someone without a car, and where to get picked up.
3. **Ask which streets and underpasses flood,** and who closes them.
4. **Ask for the plow order in writing.** Check where sidewalks and bus stops fall.
5. **Bring the fire department in early** to any street redesign. See [How Road Changes Actually Happen](/guide/make-it-happen/).

</div>

<RelatedMedia id="/guide/emergencies-weather/" />

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Maranghides, A. et al., *A Case Study of the Camp Fire: Notification, Evacuation, Traffic, and Temporary Refuge Areas*, NIST Technical Note 2252 (July 2023).](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.2252.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [City of Portland, Oregon, *Standard Drawing Report P-440*, speed bumps, with appendices.](https://www.portland.gov/transportation/engineering/documents/standard-drawing-report-p-440-0/download)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Goodman, A. et al., "The Impact of 2020 Low Traffic Neighbourhoods on Fire Service Emergency Response Times, in London, UK," *Findings* (2021).](https://researchonline.lshtm.ac.uk/id/eprint/4674971/) Only the abstract was read.
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [NHTSA, *Overview of Motor Vehicle Traffic Crashes in 2023*, DOT HS 813 705 (April 2025).](https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813705)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [U.S. Fire Administration, "Statistics," fire deaths 2015 to 2024.](https://www.usfa.fema.gov/statistics/)
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Pew Research Center, "1 in 10 Americans Rarely or Never Drive a Car" (November 2024), using 2023 American Community Survey estimates.](https://www.pewresearch.org/short-reads/2024/11/14/1-in-10-americans-rarely-or-never-drive-a-car/)
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [U.S. Government Accountability Office, *Transportation-Disadvantaged Populations*, GAO-07-44 (December 2006).](https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-07-44/html/GAOREPORTS-GAO-07-44.htm)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [FHWA, *Disaster Recovery Reform Act Section 1209 (Contraflow Provision): State of the Practice in Selected Locations*, FHWA-HOP-20-026.](https://rosap.ntl.bts.gov/view/dot/57284)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [2021 Seattle Fire Code, Appendix D, Section D107, which reprints the model International Fire Code with city changes.](https://www.seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="legal" /> [FHWA, *Urban Drainage Design Manual*, HEC-22, 4th Edition, FHWA-HIF-24-006 (February 2024), Sections 3.2 and 5, from the Kentucky Transportation Cabinet's copy.](https://transportation.ky.gov/Highway-Design/Drainage%20Manual/HEC-22(2024-02).pdf)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [Ebersole, J., *Transportation and Climate Change in Vermont*, Climate Change Adaptation White Paper Series (February 2013).](https://anr.vermont.gov/sites/anr/files/specialtopics/climate/documents/VTCCwhitepapers/VTCCAdaptTransportation.pdf)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [National Weather Service, "Turn Around Don't Drown."](https://www.weather.gov/safety/flood-turn-around-dont-drown) Undated.
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> <Citation unsourced /> [City of Toronto, "Case Study: Stockholm's Gender-Based Snow Clearing Analysis," Attachment 6 to a 2024 committee report.](https://www.toronto.ca/legdocs/mmis/2024/ie/bgrd/backgroundfile-246836.pdf) Stockholm's own analysis was not read.
14. <span id="ref-14"></span><EvidenceChip tier="evidence" /> [Ivdal, H. et al., "Fractures sustained by slipping on ice or snow: an epidemiological study of 50,500 fractures from the Swedish Fracture Register" (2025).](https://pmc.ncbi.nlm.nih.gov/articles/PMC11933825/) Only the abstract was read.
15. <span id="ref-15"></span><EvidenceChip tier="legal" /> [28 C.F.R. § 35.133, Maintenance of accessible features.](https://www.law.cornell.edu/cfr/text/28/35.133)
16. <span id="ref-16"></span><EvidenceChip tier="precedent" /> [FHWA, "Snow Removal on Sidewalks Constructed with Federal Funding," memorandum, August 27, 2008 (archived).](https://www.fhwa.dot.gov/preservation/082708.cfm)
17. <span id="ref-17"></span><EvidenceChip tier="evidence" /> [U.S. EPA, "Benefits of Trees and Vegetation."](https://www.epa.gov/heatislands/benefits-trees-and-vegetation) Undated.
18. <span id="ref-18"></span><EvidenceChip tier="precedent" /> [City of Toronto, "Signal Power Outages."](https://www.toronto.ca/services-payments/streets-parking-transportation/traffic-management/traffic-signals-street-signs/traffic-signals-in-toronto/signal-power-outages/) Undated.
19. <span id="ref-19"></span><EvidenceChip tier="precedent" /> [WSDOT, *Design Manual* M 22-01, Chapter 1320, "Roundabouts."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1320.pdf)
