# Decisions for Kevin: the 105 researched patterns

Compiled 2026-12-29 from `notes/`. **All 161 were answered the same day.** The wording that counts is in `docs/decisions.md`; the ANSWERED lines here are short pointers.

## 1. How to use this

- Answer by number, such as "D12: a", or "D25: all except ELM-BOL-25". **Proposed** is the researchers' suggestion, not a decision.
- Start with section 2: its questions settle many patterns at once. Section 4 holds the rest. "Settles" lists the pattern IDs; `#2` means question 2 in that pattern's notes file.
- **Weak** means few sites, mixed results, or one city's rule. **Abstract only** means the researcher read a study's summary, not the study. **Notes disagree** means two files give different answers for the same thing.
- Lock an answer in `docs/decisions.md` when it sets a rule. `verification.md` checked 36 sets of figures at their sources, and this list matches it. Recheck the rest before they go on a page.

## 2. Decide these first

### Safety rules that reach many pages

**D1. What is the most traffic a Local street should carry?**
- **ANSWERED 2026-12-29: a, changed.** Busy main streets stay Local, as the exception allowed to carry more than 2,000. This replaces the "won't qualify as Main Street" consequence below. From 1,500 to 2,000 vehicles a day, the street's job decides between Local and Collector. Main Street's limit is 6,000, never more; above 2,000, protected bike lanes are required (a parallel bike route is not a substitute). Bears on D42: those lanes compete with parking.
- a) 2,000 vehicles a day as the shared ceiling, with 1,000 for Yield Street and Living Street, and a 1,000 target (2,000 at most) for Bicycle Boulevard. b) One number, 2,000, for all. c) A higher ceiling, 3,000. d) A lower one, 1,500 for the Default and 500 for Bicycle Boulevard.
- **Proposed:** a.
- **Key fact:** NACTO's range for bikes sharing the lane tops out at 2,000. A 2,000 ceiling means many real US main streets won't qualify as Main Street; they become Downtown Thoroughfare, or lose through traffic.
- **Settles:** LOC-DEF-01 #2, LOC-MST-05 #1, LOC-BBG-12 #1, LOC-YLD-07 #3, LOC-LSW-06 #3. Also LOC-LTR-10, LOC-FES-08, LOC-FSR-04 and the access lanes on ART-BLV-02.

> **Scope corrected 2026-12-29 (applies to D2, D3 and D4).** Roundabouts are the default only where two Collector or Arterial streets meet, never "everywhere". Very busy Arterial-to-Arterial: turbo-roundabout. Local-to-Collector: continuous sidewalk (D21). Local-to-Local: no roundabout default (D16). The notes in `notes/` were written against the broader wording; read them with this limit.

**D2. Where a roundabout is the default (two Collector or Arterial streets meeting), does that include roundabouts with two or more lanes?**
- **ANSWERED 2026-12-29: b, changed.** Turbo-roundabouts are held to the same conditions. The crossing on every multi-lane leg is raised, has a flashing beacon and has a pedestrian refuge island, all three (set with D5), never a red light (no pedestrian signal or hybrid beacon at a roundabout).
- a) Yes, as now. b) The default is one lane. Two or more lanes need written reasons and a treated crossing on every leg. c) No multi-lane roundabouts.
- **Proposed:** b.
- **Key fact:** in Wisconsin (56 sites), deaths and injuries fell 41% at one-lane roundabouts and 26% at multi-lane ones. An earlier Wisconsin study ranks them the other way for injuries. Two lanes are also harder for blind people to cross.
- **Settles:** INT-RAB-01 #1. Also INT-TRB-02, ART-DEF-01, ART-BLV-02.

**D3. Where two Collector or Arterial streets meet, which exceptions to the roundabout default should be named?** Only the tight downtown corner is recorded today.
- **ANSWERED 2026-12-29: a shorter list, changed.** Exempt: a transit line in its own lanes or tracks, or a rail line, running through the intersection; an all-way stop that already works well. Coordinated signals: on a Collector or minor Arterial, convert to roundabouts; on a major Arterial they may stay, with the full protected intersection treatment. Priority buses in regular lanes and very unequal traffic are not exceptions. An Arterial is "major", and an Arterial-to-Arterial intersection "very busy", above 25,000 vehicles a day through the intersection (check how Wisconsin and Minnesota count it before publishing). Not raised with Kevin: a rail crossing near, but not in, the intersection.
- a) Add this list, each needing a written reason: center transit lanes (signals become the default there); rail crossings; streets with coordinated signals; priority transit; very unequal traffic; and a working all-way stop, which isn't converted without a site reason. (Quiet Local corners are outside the default, so they need no exception.) b) Add only center transit lanes. c) Add none. You can also strike single items from (a).
- **Proposed:** a. Expressways and freeway ramp ends aren't covered by the default as scoped, and no evidence was read either way on expressways.
- **Key fact:** two studies of turning all-way stops into mini-roundabouts conflict. One found crashes between vehicles down 39%; the other found total crashes at 3.25 times the old level (10 sites). Results for replacing a signal also conflict within Wisconsin: injuries down 15% in one study, 65% in another. Nothing was read on transit running through a roundabout. **Weak** on all three points.
- **Settles:** INT-RAB-01 #5, ART-ATR-04 #1, INT-AWS-04 #2, INT-SIG-03 #4, FRE-EXP-02 #2, ELM-NTC-46 #4.

**D4. Where two Collector or Arterial streets meet in town, what should the roundabout default say about people biking?**
- **ANSWERED 2026-12-29: a, with a Dutch order of preference above it.** (1) Underpass, roadway raised and bike paths lowered; (2) bike bridge over the intersection; (3) separate one-way path around the circle. Never a bike lane in the circle. 1 and 2 apply where a bikeway meets an intersection above 25,000 vehicles a day outside a city center; everywhere else, and where neither fits, 3. This is a recorded exception to the 2026-10-22 grade-separation rule. Pages to update later: INT-RAB-01, INT-TRB-02, INT-GSW-16, INT-OVP-17.
  - Kevin's sources, read 2026-12-29: [Bicycle Dutch, multi-level roundabout, Houten](https://bicycledutch.wordpress.com/2011/05/26/multi-level-roundabout-the-safest-solution-for-a-junction/) (the author says not every junction should get one, and in the comments that it only suits major, high-volume junctions, not city centers); [Hovenring, Wikipedia](https://en.wikipedia.org/wiki/Hovenring) (72 m bike ring; the roundabout below was replaced by an ordinary intersection, so it isn't over a roundabout; find a primary source before citing); [The Ranty Highwayman, Dutch-style roundabout](https://therantyhighwayman.blogspot.com/2021/05/what-is-dutch-style-roundabout.html) (compact, about 25 to 40 m across in town, square entries, one-way path around the outside).
- a) Keep the default, but require a separate one-way path on any street with a bikeway or notable biking, and say plainly that Belgian and Danish studies found more bike crashes in towns. b) On priority bike routes, treat a roundabout and a protected intersection with a signal as equal choices. c) No condition.
- **Proposed:** a. The notes call b defensible.
- **Key fact:** after 95 conversions in Flanders, bike injury crashes rose 48% in built-up areas. Where the roundabout replaced a signal in town, the rise was not statistically clear. Older Dutch studies point the other way. The Danish study is **abstract only**.
- **Settles:** INT-RAB-01 #2. Also INT-PRI-11, INT-TRB-02 and the Collectors.

**D5. What crossing is enough on wide or fast roads?** The federal highway agency (FHWA) publishes a table that picks a treatment by lanes, traffic and speed.
- **ANSWERED 2026-12-29: c, added to.** FHWA's table is the floor for existing streets. Multi-lane roundabout legs need a raised crossing, a flashing beacon and a refuge island together.
- a) FHWA's table as it stands. b) The table plus two stricter lines: at 40 mph or more, always a red light, roundabout or underpass; across four or more lanes, never paint alone. c) As b, and a yellow flashing beacon is never used alone where people cross more than one lane in one direction.
- **Proposed:** c for new streets, with FHWA's table as the floor for retrofits.
- **Key fact:** drivers yielded at flashing beacons anywhere from 19% to 98% of the time, and less on wider crossings.
- **Notes disagree:** INT-MPC-08 accepts a median refuge or fewer lanes in place of a red light on four or more lanes. ELM-RRF-17 is stricter about the flashing beacon there. ART-DEF-01 also wants a red light, roundabout or underpass wherever there are two lanes each way.
- **Settles:** INT-MPC-08 #2, ELM-RRF-17 #2, ART-DEF-01 #4. Also ELM-CRW-08, ELM-PSI-09, INT-RAB-01.

**D6. Does "a signal is a last resort" cover the pedestrian hybrid beacon?** This is a crossing light that stays dark until someone presses a button, then shows drivers red.
- **ANSWERED 2026-12-29: a.** Never at a roundabout. A full signal still needs written justification, even between intersections.
- a) No. It is a crossing device, chosen with the table in D5. b) Yes, it needs written justification like a signal.
- **Proposed:** a, stated on the page.
- **Key fact:** it has the strongest crossing record found, about 55% fewer pedestrian crashes than untreated crossings. The locked rule speaks of intersection control, not crossings between intersections.
- **Settles:** INT-MPC-08 #1, ELM-PHB-18 #1. Also ART-DEF-01, FRE-EXP-02.

**D7. When a signal stays, what must come with it?** These conditions are locked today only for tight downtown corners.
- **ANSWERED 2026-12-29: a, added to.** Every signalized intersection is also a protected, Dutch-style intersection. People walking get priority at signals, except where a transit or rail line runs through: there transit does. Goes beyond NACTO, which asks for protected intersections at major signals on bikeways. Check the Arterial modal order against this when those pages are written.
- **CHANGED 2026-12-29 (with D130):** the no turn on red rule now covers Suburban too. Rural is still left out.
- a) Extend them to every signal: a walk phase every cycle, short cycles, a head start for people walking, sound and vibration for blind people, and no turn on red in Compact, Urban and Core places unless an exception is written down. Add a separate or head-start bike phase where turning traffic is heavy (about 2.5 turns a cycle, NACTO's figure). b) Keep them for downtown corners only. c) Decide case by case.
- **Proposed:** a. Where few people walk, automatic detection can replace the walk every cycle.
- **Key fact:** where the walk came every cycle, 71.7% of blind walkers' crossings began during it, against 19.5% with push buttons. Banning turns on red goes with 9% fewer crashes overall, though some risk shifts to the green.
- **Settles:** INT-SIG-03 #1 #3, ELM-PDS-15 #1, INT-PRI-11 #4. Also ELM-TFS-14, ELM-BCS-16.

**D8. Which accessibility figures do pages state for ordinary streets?** PROWAG is the federal accessibility guideline for sidewalks and streets. It binds transit stops now. The Justice Department, whose rule covers ordinary corners, had not adopted it as of these notes.
- **ANSWERED 2026-12-29: a.** Kevin also approved correcting the PROWAG legal wording on live pages.
- a) PROWAG as Commonway's design figure everywhere, with a plain line on what the law requires today, and accessible signals at every signalized crossing. b) The older 2010 ADA minimums, with PROWAG as "better".
- **Proposed:** a.
- **Key fact:** several live pages wrongly say PROWAG is already law for all streets (see `live-page-problems.md`). Recheck its legal status before publishing.
- **Settles:** ELM-CRP-03 #1, ELM-PDS-15 #2. Also ELM-DWS-10, ELM-PSI-09, ELM-TBI-41, FAC-TPL-02, INT-RAB-01.

### Speed and slowing

**D9. What if state law won't allow a limit as low as the street is designed for?**
- **ANSWERED 2026-12-29: a, kept narrow.** Living Street, Alley and Festival Street only, only where state law blocks the limit, and the design speed is always the lower one. Encourage towns to ask their state for the lower limit (Washington's 2025 law is the example).
- a) Design for the low speed, post the lowest legal limit, and add an advisory sign showing the design speed. Record this as the one exception to "design speed equals posted speed". b) Keep the rule whole, and design these streets for the lowest legal limit. c) Use these patterns only where the law allows the low limit.
- **Proposed:** a.
- **Key fact:** some states don't allow 10 mph. In English home zones, "max speed 10" signs did little by themselves; the design has to do the work.
- **Settles:** part of LOC-LSW-06 #1 and LOC-ALY-02 #2. Also LOC-FES-08.

**D10. What speed for streets people share with cars?** All three pages say 20 mph now.
- **ANSWERED 2026-12-29: a.** Festival Street with curbs stays at 20.
- a) Living Street 10, Alley 10, Festival Street 15 when it has no curbs. b) 10 for all three. c) Keep 20. d) 5 for the Living Street.
- **Proposed:** a.
- **Key fact:** every Living Street source read is at 15 mph or less, and the Dutch legal limit is about 9. Festival Street rests on one county's guide (**weak**).
- **Settles:** LOC-LSW-06 #1, LOC-ALY-02 #2, LOC-FES-08 #3.

**D11. Cap rural scenic roads at 45 mph?** The Arterial table gives rural roads 55.
- **ANSWERED 2026-12-29: a.** Both drop below 45 through villages and busy stops.
- a) 45 for Parkway. 45 for Scenic Highway unless it has wide shoulders or a separate path, and a protected roadside. b) Keep 55 on both. c) A flat 45 on both.
- **Proposed:** a.
- **Key fact:** on the George Washington Memorial Parkway, posted at 45, 15 in 100 drivers went faster than 52 to 57 mph. Scenery alone didn't slow them. The Rural Collector notes also propose 45.
- **Settles:** ART-PKY-07 #2, ART-SCB-03 #1.

**D12. How far apart should slowing features be on a 20 mph street?**
- **ANSWERED 2026-12-29: a.** For 20 mph Local streets. Raised corners, mini-roundabouts and traffic circles count toward the spacing.
- a) 200 to 250 ft on straight streets. b) 200 to 300 ft. c) 300 ft at most, and 200 where the street is straight and wide open.
- **Proposed:** the notes disagree. ELM-VSC-06 proposes a. LOC-DEF-01 proposes c, shortened to "200 to 300" on LOC-BBG-12, LOC-MST-05 and LOC-YLD-07.
- **Key fact:** UK guidance puts humps 200 to 230 ft apart for 20 mph. A Pennsylvania handbook reports most drivers at or under 25 mph with humps 275 ft apart. That favors the tighter figure.
- **Settles:** ELM-VSC-06 #3. Also LOC-DEF-01, LOC-BBG-12, LOC-MST-05, LOC-YLD-07, LOC-LTR-10. Living Street uses its own bends, every 100 ft.

**D13. Which slowing features may go on fire and bus routes?**
- **ANSWERED 2026-12-29: a.** Raised crossings on bus routes stay, built as long flat tables.
- a) No humps in series on bus routes: use speed cushions (split humps that wide vehicles straddle) and long flat tables. Allow cushions on main fire routes if the fire department agrees. Keep traffic circles off main fire routes. b) No raised devices at all on main fire routes. c) Leave it to each city.
- **Proposed:** a.
- **Key fact:** Portland measured 0 to 9 seconds of fire delay per hump and 1.3 to 10.7 per circle. No study shows cushions alone hold 20 mph on a bus route (**weak**).
- **Settles:** ELM-VSC-06 #2, LOC-LTR-10 #3, ELM-NTC-46 #6.

### Widths and space

**D14. How wide is the roadway on a Local street?** (curb to curb, no parking counted unless stated)
- **ANSWERED 2026-12-29: a, changed.** Local Transit is a flat 22 ft; the 20 ft exception for fewer than 8 buses an hour is dropped.
- a) Default 20 ft. Local Transit 22 ft, or 20 with fewer than 8 buses an hour. Yield Street 26 ft with parking on both sides, 28 at most. b) Keep the Default's 18 ft. c) The Dutch-style 19 ft, with 20 ft on bus streets. d) Wider: 23 ft on bus streets and 28 ft on Yield Streets.
- **Proposed:** a. The test between the two basic types: on a Default, two cars can pass without pulling over; on a Yield Street they can't.
- **Key fact:** 18 ft is under the 20 ft the model fire code asks for. NACTO's 24 ft Yield Street leaves only 10 ft clear, about a fire truck's width, mirrors included.
- **Settles:** LOC-DEF-01 #1 #3, LOC-LTR-10 #1, LOC-YLD-07 #2.

**D15. How much clear width do fire trucks get on narrow streets?**
- **ANSWERED 2026-12-29: a.** Oregon's 12 to 14 ft clear lane is a second source for the 12 ft; the 20 by 50 ft area still has only one. One-way side lanes on Frontage Road and Boulevard wait for D52.
- a) 20 ft is normal. Living Street may use 12 ft clear plus open areas of 20 by 50 ft. Yield Street may use 12 ft clear plus a 20 ft gap at least every 300 ft. Beside a median, 20 ft each side where local code says so. Written fire department agreement every time. b) 20 ft everywhere. c) No figures; ask the fire department.
- **Proposed:** a.
- **Key fact:** the 12 ft figure rests on one county's rule, so it needs a second example before you lock it (**weak**). In 2026 Seattle's fire department asked for parking changes on a 15 ft street after delays.
- **Notes disagree:** LOC-FSR-04 draws a 12 ft one-way access lane. ART-BLV-02 cites San Francisco's 14 ft clear for the same kind of lane.
- **Settles:** LOC-LSW-06 #5, ELM-MDI-45 #3. Also LOC-YLD-07, LOC-FSR-04, ART-BLV-02.

**D16. Which corners between two Local streets can go without signs?**
- **ANSWERED 2026-12-29: a, with a number.** No signs only at about 150 or fewer entering vehicles a day. The minimum is a two-way stop, not a yield.
- a) A mini-roundabout or raised intersection is the default and alternating stop signs the minimum. No control only on the very quietest corners. b) No control is normal under 1,000 vehicles a day. c) All-way stops.
- **Proposed:** a, quoting the federal 1,000 a day with a warning that evidence of equal safety stops at about 150 a day, on rural roads.
- **Key fact:** in British Columbia, adding two-way stops at 513 uncontrolled residential corners cut crashes 51.1%.
- **Notes disagree:** LOC-DEF-01 wants at least alternating stops. INT-SYD-05 prefers yield to stop where sight lines allow. INT-UNC-07 keeps no control as an option. The only study of changing stops to yields shows more crashes, but is very uncertain (**weak**).
- **Settles:** LOC-DEF-01 #4, INT-UNC-07 #1 #2, INT-SYD-05 #1.

**D17. When is a painted bike lane enough?**
- **ANSWERED 2026-12-29: a new option, d.** Never on a new or rebuilt street. On an existing street, only a temporary step toward protected lanes, up to 25 mph and 3,000 vehicles a day. ELM-CBL-34 and ELM-BBL-35 become temporary-step pages, and ELM-BBL-35 drops to Situational (settles that item in D25).
- a) Up to 25 mph and 3,000 vehicles a day. b) NACTO's all-ages limit, 20 mph and 3,000. c) FHWA's limit, 30 mph and 6,000.
- **Proposed:** a, naming c as the outer federal limit.
- **Key fact:** painted lanes show mixed results against no lane at all. Studies disagree on flexible posts: one federal record shows about half the bike crashes of paint, another study shows paint doing better than light separation. A painted buffer alone showed no gain. Two of the main painted-lane studies are **abstract only**.
- **Notes disagree:** above 3,000, ELM-CBL-34 says "buffer or protect", ELM-PBL-37 starts protection at 30 mph or 6,000, and LOC-DEF-01 goes straight to protected lanes above 2,000. You'd need to say what happens between 3,000 and 6,000.
- **Settles:** ELM-CBL-34 #1. Also ELM-BBL-35, ELM-PBL-37, ELM-ABL-36 (which proposes 2,000).

**D18. May the 7 ft protected bike lane narrow to 5 ft beside a bus boarding island?** Riders wait on the island, and the bike lane runs behind it.
- **ANSWERED 2026-12-29: a.** 5 ft at the least, 6 where there's room. Also answers COL-CTR-05's open question 6.
- a) Yes, only beside the island. b) No, keep 7 ft.
- **Proposed:** a, written into `docs/decisions.md`.
- **Key fact:** NACTO accepts 5 to 6 ft there to fit the island and calm riders where people cross. Collector Transit asks the same question.
- **Settles:** ELM-TBI-41 #3, and COL-CTR-05's open question 6.

**D19. Should 7 ft be the normal bike lane width or the least?**
- **ANSWERED 2026-12-29: b.**
- a) Keep 7 ft with no more said. b) Keep 7 ft, and say 8 ft or more where many people ride or two ride side by side.
- **Proposed:** b. It leaves the locked width in place.
- **Key fact:** NACTO prefers 6 to 9 ft for the lane itself. (Corrected 2026-12-29: the 8 to 12.5 ft first given here is its whole rideable width.)
- **Settles:** ELM-PBL-37 #2.

**D20. May a two-way path run beside a street in town?** The locked rule allows two-way paths only in their own right of way or beside rural roads.
- **ANSWERED 2026-12-29: a.** Added to the locked rule as a third case. Report the crossings-per-mile finding; don't make it a rule.
- a) Only as a linear park or a path with no driveways and few crossings. On streets with driveways, use one-way lanes and sidewalks. b) Add a third exception, with limits on crossings per mile, a set-back and raised crossings. c) Leave the page general, which contradicts the rule.
- **Proposed:** a. If the path is beside an in-town road and not in its own right of way, a still needs a line in the locked rule.
- **Key fact:** on five Orlando-area paths, 48 of 60 crashes involved a rider going against the traffic beside them.
- **Settles:** CDR-RAG-05 #1. Also ART-PKY-07, LOC-SUP-13, COL-MUT-06.

**D21. Where is the continuous sidewalk the default?** The sidewalk keeps its level and surface across a side street, and cars climb to it. Pages call this "locked" for every corner where a Local street meets a Collector, but `docs/decisions.md` has no such line.
- **ANSWERED 2026-12-29: a, with numbers.** Side street about 1,000 vehicles a day or fewer (derived from Edinburgh's 120 in the peak hour), at most one lane each way, 20 mph or less. Kevin approved correcting the "locked default" wording on live pages.
- a) Only where the side street is quiet, narrow and slow. Elsewhere, use a raised crossing that still looks like road. b) Every such corner, as now.
- **Proposed:** a. Then lock it properly.
- **Key fact:** at 76 Copenhagen junctions, crashes between walkers and vehicles fell 54%. At ten British sites, 8.7% of walkers who met a car were still forced to give way.
- **Notes disagree:** INT-CSJ-06 sets the limit at about 60 vehicles in an average hour. That is well under what a Local street carrying D1's 2,000 a day would have.
- **Settles:** INT-CSJ-06 #1. Also LOC-DEF-01.

**D22. How much of a corner must stay clear?**
- **ANSWERED 2026-12-29: a, with trees closer than 25 ft.** Kevin gave no number; NACTO's 5 ft is recorded and was pointed out to him.
- a) One rule: no parked cars or parklets within 20 ft of a crossing at 25 mph or less, or 30 ft at 26 to 35 mph. Low bike racks may use the space, with posts, if local law allows. Trees stay 25 ft from the corner and plants within 30 ft stay under 2 ft tall. b) Keep bike racks out too. c) Follow local law only.
- **Proposed:** a. Joining these into one rule is this list's idea; each note asks only about its own part.
- **Key fact:** no study measured the crash effect of clearing parking (**weak**).
- **Notes disagree:** INT-SYD-05 says 20 to 25 ft, INT-MPC-08 says 20 or 30 by speed, FAC-PLZ-07 cites 20 ft before and 8 after. Industrial Collector's 30 ft is locked.
- **Settles:** INT-SYD-05 #3, FAC-BPC-08 #1, ELM-STT-28 #4, ELM-LBS-30 #2. Also FAC-PLZ-07, INT-MPC-08.

**D23. How far apart may safe crossings be?**
- **ANSWERED 2026-12-29: a, one set of numbers.** Core and Urban 300 ft, Compact 400, Suburban 600 near stops, shops, schools and parks, Rural no number. Collectors, Arterials and Main Streets; replaces the 330 and 660 ft in ART-DEF-01.
- a) State numbers, labeled as Commonway's own. b) No numbers; say "where the detour is real".
- **Proposed:** a, but which numbers is open.
- **Notes disagree:** INT-MPC-08 says about 300 ft in Urban and Core, 400 in Compact, 600 in Suburban. ART-DEF-01 says 660 ft at most in Compact and Urban, and 330 in Core.
- **Key fact:** the figures come from one county guide's ranges and from Commonway's own judgment (**weak**).
- **Settles:** INT-MPC-08 #5. Also ART-DEF-01.

**D24. How close together should streets and walking links be?**
- **ANSWERED 2026-12-29: a.**
- a) Streets no more than about 530 ft apart, and walking and biking links about 330 ft apart where streets don't connect. The Dendritic network is acceptable only with those links. b) Use a count of intersections per square mile. c) No numbers, or only advice.
- **Proposed:** a, naming Portland as the source.
- **Key fact:** city codes agree near 500 to 530 ft for streets. The 330 ft link figure comes from the Portland area only.
- **Settles:** NET-GRD-01 #2, NET-DEN-02 #2, LOC-SUP-13 #3.

### Badges, pages and wording

**D25. Change these status badges?** Answer "all", or name the exceptions.
- **ANSWERED 2026-12-29: all, except the freeway family.** Freeway, Beltway and Expressway are discouraged only inside a city or built-up area and very much encouraged between cities; how the badge shows that waits for D26. Displaced Left-Turn keeps its Situational / Discouraged badge (there is no separate "Discouraged" badge), with plainer text. Transit Hub keeps Recommended. The eight other badges were changed on the site the same day.
- **Recommended to Situational:** ELM-BBL-35 Buffered Bike Lane (no crash gain shown), ELM-BKB-42 Bike Box (mixed results), ELM-BOL-25 Bollard (last resort on bike routes), ELM-RRF-17 flashing beacon (yielding varies widely), ELM-TSQ-43 Two-Stage Turn Box (low use, no crash data), ELM-WNS-12 Warning Sign (small benefit), INT-TRB-02 Turbo-Roundabout (no US crash record), LOC-FES-08 Festival Street (needs an event manager), FRE-DEF-01 Freeway, FRE-BLT-03 Beltway and FRE-EXP-02 Expressway.
- **Situational to Discouraged:** INT-DLT-14 Displaced Left-Turn. It exists to move more cars and is hard on walking. The Expressway would also be Discouraged in Compact and denser places.
- **Keep as they are, with plainer cautions:** ART-BLV-02, ART-OWS-06, ART-PKY-07 (Situational), CDR-RWT-04 (Situational), LOC-SCH-11, ELM-CCT-24, ELM-DWS-10 (Recommended, with "required by rule" in the text), and ELM-ABL-36 (Situational, with a warning that it needs federal approval as an experiment).
- a) All as listed. b) Change none. c) Name exceptions. **Proposed:** a.
- **Key fact:** US urban freeways kill fewer people per mile driven than urban arterials. The case against them is about place, not crash rates. Bike box and turn box studies are **abstract only**.
- **Check:** Transit Hub (FAC-THS-03) may be descriptive. By the locked rule, it would then show no badge.
- **Settles:** ELM-BBL-35 #1, ELM-BKB-42 #1, ELM-BOL-25 #1, ELM-RRF-17 #1, ELM-TSQ-43 #1, ELM-WNS-12 #1, INT-TRB-02 #2, LOC-FES-08 #1, FRE-DEF-01 #2, FRE-BLT-03 #1, FRE-EXP-02 #1, INT-DLT-14 #1, ART-BLV-02 #3, ART-OWS-06 #3, ART-PKY-07 #1, CDR-RWT-04 #3, LOC-SCH-11 #1, ELM-CCT-24 #1, ELM-DWS-10 #3, ELM-ABL-36 #1.

**D26. May one page carry two ratings when its uses differ?**
- **ANSWERED 2026-12-29: a.** Two-part badge for the freeway family, Living Street, Plaza / Parklet and Median Island. One badge each for Yield Street, Neighborhood Traffic Circle (now Situational / Discouraged) and the U-turn designs.
- a) Yes: one page, each use rated. b) No: one badge, with the difference in the text. c) Split the pages.
- **Proposed:** a, or b if the badge can't show it. The lines: Living Street Recommended on quiet home streets, Situational on busy shopping ones. Plaza Recommended, parklet Situational. Median island Recommended for controlling turns, Situational for slowing local traffic. Traffic circle Situational. Yield Street Recommended only under stated conditions (1,000 a day, 60% parked or less, gaps, fire agreement). U-turn designs Situational, with weaker wording for the ones with signals.
- **Key fact:** the UK's own pause on curbless streets covered busy streets and exempted quiet residential ones.
- **Settles:** LOC-LSW-06 #2, FAC-PLZ-07 #2, ELM-MDI-45 #2, ELM-NTC-46 #2, LOC-YLD-07 #1, INT-RCU-13 #1, INT-MUT-12 #1.

**D27. Move or rename content on these pages?** IDs stay the same.
- **ANSWERED 2026-12-29: c.** Pedestrian Street and Stormwater Planter, yes. Neighborhood Traffic Circle / Mini-Roundabout stays one page (two ratings); its rewrite still needs to tell the two devices apart. Content moves happen when the pages are rewritten.
- a) All three moves. b) None. c) Name exceptions. **Proposed:** a.
- ELM-NTC-46 keeps only the Neighborhood Traffic Circle, and the mini-roundabout moves to INT-RAB-01. LOC-PED-09 becomes "Pedestrian Street", and all plazas move to FAC-PLZ-07. ELM-FTP-20 becomes "Stormwater Planter" and covers lined and open-bottom planters.
- **Key fact:** a traffic circle and a mini-roundabout are different devices. Size, control and crash records all differ, and the page blends them.
- **Settles:** ELM-NTC-46 #1, LOC-PED-09 #1, FAC-PLZ-07 #1, ELM-FTP-20 #1.

**D28. Keep these overlapping pages, each with a clear dividing line?**
- **ANSWERED 2026-12-29: a.** Pervious Strip stays.
- a) Keep all, as below. b) Merge or split the ones you name. **Proposed:** a. No ID is retired.
- INT-DCC-09 decides whether and where a driveway goes; ELM-CCA-04 shapes it. INT-SIG-03 decides on a signal; ELM-TFS-14 covers hardware only. CDR-CTR-03 says where a road's character changes; CDR-DSD-01 says how.
- One page each, with forms listed: INT-CSJ-06 (continuous sidewalk and raised junction), ELM-MFP-44 (all car-blocking filters), ELM-MDI-45 (calming island and long median), FAC-SBP-10 (lockers to staffed stations), FAC-THS-03 (bus and rail hubs), FAC-TPL-02 (curb-height and raised platforms), ELM-CCT-24.
- ELM-PVS-21 Pervious Strip stays as a short page. It is the weakest case for a page of its own.
- ELM-CBE-02 and ELM-VSC-06 name bus bulbs, raised crosswalks and raised junctions, and link to their pages. Superblocks (a grid closed to through cars) get a section on NET-GRD-01, not a new page.
- **Settles:** INT-DCC-09 #1, ELM-TFS-14 #1, CDR-CTR-03 #1, CDR-DSD-01 #3, INT-CSJ-06 #2, ELM-MFP-44 #2, ELM-MDI-45 #1, FAC-SBP-10 #1, FAC-THS-03 #1, FAC-TPL-02 #1, ELM-PVS-21 #1, ELM-CBE-02 #3, ELM-VSC-06 #4, NET-GRD-01 #3.

**D29. Redefine these pages?**
- **ANSWERED 2026-12-29: a, all 13,** with two adjustments: Festival Street prefers curbless but allows curbs (D10), and the Freeway notes open with the D25 rule. The name Density Step-Down / Step-Up stays.
- a) All as listed. b) None. c) Name exceptions. **Proposed:** a.
- **Narrower:** Boulevard means the form with side access lanes. Parkway sends its city-boulevard side to Boulevard and its freeway side to Freeway. Frontage Road means a calm access lane, not a fast road with freeway ramps. Festival Street means a curbless street built for closures, with permit-only closures as a first step. Traffic Barrier covers highways and rural roads. Transit Alignment Corridor covers lines in the street. Density Step-Down covers the roadway, not zoning (a new name, "Density Transition", is optional). Bioswale means a sloped channel that moves water.
- **Changed:** Stroad is defined by driveways, speed and width, with parking only sometimes present. Scenic Highway is a protective layer on any rural road. Cul-de-sac is a dead end for cars, with a path through where there's somewhere to go.
- **Wider:** Guide Sign adds walking and biking signs. The Freeway page adds short notes on where not to build, crossings, ramp ends, removal, noise and air.
- **Settles:** ART-BLV-02 #1, ART-PKY-07 #4, LOC-FSR-04 #1, LOC-FES-08 #2, ELM-TRB-23 #3, CDR-TAC-06 #2, CDR-DSD-01 #1, ELM-BIO-19 #1, ART-STD-05 #1, ART-SCB-03 #2, LOC-CDS-03 #1, ELM-GDS-13 #1, FRE-DEF-01 #1.

**D30. What should density labels say when no source sets them?** (the Rural to Core tags on each page)
- **ANSWERED 2026-12-29: a.** Tags changed on the live pages the same day; the stop sign pages' federal conditions wait for their rewrites.
- a) Keep the tags, labeled as Commonway's judgment, and make the changes below. b) Drop them where nothing supports them. c) Leave them alone.
- **Proposed:** a. Core becomes an edge case on Default Local and Default Arterial. Yield Street becomes typical in Urban places, Pedestrian Street typical in Compact ones, and midblock crossings typical in Suburban ones. The turbo-roundabout moves to Suburban, with Rural and Urban as edge cases. The Displaced Left-Turn is Suburban only. The Restricted Crossing U-Turn is Rural, with Suburban as an edge case. The two stop-sign pages keep their tags, with federal traffic conditions in the text.
- **Key fact:** federal rules choose by traffic, speed and sight lines, not density.
- **Settles:** LOC-DEF-01 #7, ART-DEF-01 #7, LOC-YLD-07 #4, LOC-PED-09 #3, INT-MPC-08 #4, INT-TRB-02 #5, INT-DLT-14 #2, INT-RCU-13 #2, INT-AWS-04 #3, INT-SYD-05 #2.

**D31. Say plainly on the page when the evidence is thin or mixed?**
- **ANSWERED 2026-12-29: a.** The Downtown Thoroughfare 47% sentence was corrected the same day; the other lines go in as each page is rewritten.
- a) Yes, as one rule for every page. b) Only cite the favorable studies. c) Cut or stay silent where proof is missing.
- **Proposed:** a. The lines: Boulevard isn't shown to be safer than a Default Arterial. Town gateways slow traffic, but crash results are mixed. Protected intersections are proven for comfort and turning speed, not crashes. Curb extensions shorten crossings but don't reliably improve yielding. Dendritic networks have quiet streets and a mixed crash record. Irregular street layouts "may slow drivers; not measured". Radial networks keep only what the sources support. All-way stops carry a note on one Washington, DC finding of more pedestrian crashes, on small counts. Cul-de-sacs get their play and burglary findings, with limits.
- Leave out Seattle's 97% and 90% traffic circle figures until the 1997 study is found. Credit the money claims about stroads to Strong Towns and Urban3 as their argument. On Downtown Thoroughfare, reword the 47% one-way figure: it compares streets in Shanghai, not an Oregon before-and-after result.
- **Settles:** ART-BLV-02 #2, CDR-RTG-02 #4, INT-PRI-11 #1, ELM-CBE-02 #1, NET-DEN-02 #1, NET-ORG-04 #1, NET-RAD-03 #1, INT-AWS-04 #4, LOC-CDS-03 #3, ELM-NTC-46 #5, ART-STD-05 #2, ART-OWS-06 #4.

**D32. Change who comes first on these pages?** (the order of priority shown on each page)
- **ANSWERED 2026-12-29: a, all six.** Live pages updated the same day; Transit Hub's order goes in with its rewrite.
- a) All as listed. b) None. c) Name exceptions. **Proposed:** a.
- Alley: walking first, service second, not vehicles first. Yield Street: back to the Default Local order. Scenic Highway: keep vehicles first on the road, but people walking and biking first at overlooks and villages. Main Street and Frontage Road: no change. Transit Hub: walk, bike, bus, drop-off, then park and ride.
- **Key fact:** the Alley page's order isn't supported by the source it cites. For Main Street, no source settles it.
- **Settles:** LOC-ALY-02 #1, LOC-YLD-07 #5, ART-SCB-03 #4, LOC-MST-05 #6, LOC-FSR-04 #4, FAC-THS-03 #3.

**D33. How many buses move a street up to the next transit pattern?**
- **ANSWERED 2026-12-29: a, as secondary guidance only.** Kevin's intent: Local Transit and Collector Transit show what a Local or Collector street looks like when it has transit, not when a street should be upgraded. Lead with that; Main Street stays Local up to 6,000 vehicles a day.
- a) More than 8 buses an hour, both ways together, or over 2,000 vehicles a day: plan it as Collector Transit. For Arterial Transit, set no floor; judge by people's delay, and name 25 buses in the peak hour as the usual manual figure. b) A firm floor of 15 or 25 for Arterial Transit. c) No lines at all.
- **Proposed:** a.
- **Notes disagree:** ART-ATR-04 proposes 15 as a floor in its findings and no floor in its own decision. The Collector Transit notes propose bus lanes from 15.
- **Key fact:** the 8 is borrowed from Edinburgh's street width rule (**weak**).
- **Settles:** LOC-LTR-10 #2, ART-ATR-04 #4. Also COL-CTR-05.

**D34. How wide is a shared path, and when do walkers and riders get their own space?**
- **ANSWERED 2026-12-29: a.** Same split rule on Multi-Use Trail; that page's own width is decided when it is built.
- a) 10 ft for a short local link, 12 ft where busy, 8 ft only for a short tight spot. Split walkers from riders above 300 people an hour, or about 200 where walkers dominate. b) 12 ft everywhere, with the split rule left to the trail page. c) Allow 8 ft generally.
- **Proposed:** a, with the same split rule on Multi-Use Trail.
- **Key fact:** NACTO calls less than 11 ft tight, but gives 10 ft for low use. The 300 is Seattle's figure; the 200 is Commonway's own (**weak**).
- **Settles:** LOC-SUP-13 #1 #2. Also COL-MUT-06.

**D35. How far should a path sit from the road beside it?**
- **ANSWERED 2026-12-29: c (new option).** a, plus 16.5 ft preferred at 55 mph and up, 10 ft minimum there. FHWA gives 16.5 to 20 ft at 55, which option a missed.
- a) 6 ft up to 35 mph, 8 ft at 40 to 45, 10 ft at 50 and up. b) Washington State's 3 ft up to 35 mph and 5 ft from 40 mph.
- **Proposed:** a, as one table for this page, Bike Highway and Multi-Use Trail.
- **Key fact:** FHWA prefers 6.5 ft and accepts 5 ft in small towns, so 6 ft sits between.
- **Settles:** CDR-RAG-05 #3. Also COL-BHG-04, COL-MUT-06.

## 3. Conflicts with locked decisions

Each of these would change, narrow or add an exception to `docs/decisions.md`, or tests it. None has been changed.

| Locked line | What the evidence shows | Answer at |
|---|---|---|
| "Roundabouts are the default intersection control." (reworded 2026-12-29: only where two Collector or Arterial streets meet) | Strong for one lane. Weaker for multi-lane, for biking in towns and for working all-way stops. Results for replacing signals conflict. Nothing read on center transit lanes. Would be narrowed, with named exceptions. | D2, D3, D4 |
| "A traffic signal is a last resort and needs documented justification." | Holds for intersections. The hybrid beacon has the best crossing record, so the notes would leave it outside the rule. | D6, D109 |
| Downtown corners: "a walk phase every cycle, short cycles, a head start ... and no turn on red" | These help at any signal. Would extend from one pattern to all. | D7 |
| "Design speed always equals the posted speed limit" | Some states won't allow the 10 mph that shared streets need. Would add an exception. | D9 |
| Arterial speeds: the "higher Arterial baselines stand" for Suburban and Compact | Those aren't challenged. The Rural 55 mph is on the pages, not in the locked line. Two patterns would drop to 45. | D11 |
| "Protected bike lanes are one-way ... 7 ft wide" | NACTO accepts 5 to 6 ft beside a boarding island. Would add an exception. Wider than 7 ft doesn't conflict. | D18, D19 |
| "Two-way paths are allowed in two cases" | The Road-Adjacent Greenway page allows a third, beside in-town streets, where crash evidence is worst. The proposal keeps the rule, but a path with no driveways may still need a line. | D20 |
| "Freight-scale roundabouts are a design-vehicle and truck-apron note" | The note stays. Its wording would say the truck cab stays in the lane, the trailer may use the raised apron, and buses stay off it. | D106 |
| "Arterial no-parking and no-direct-access rules" | The access rule is well supported. The parking rule rests on street function; crash evidence is mixed at 30 to 35 mph. The notes would keep it and show the contrary evidence. | D54 |
| "Next to the sidewalk is the preferred position" (bike lanes) | A parklet would then cut people off across the bike lane. The rule stays; parklets would be limited. | D89 |
| "Descriptive patterns show no status badge" | Transit Hub may be descriptive but shows a badge. | D25 |
| Continuous sidewalk at every Local-to-Collector corner | Two pages call it locked. `docs/decisions.md` doesn't list it, and the evidence supports it only on quiet, narrow side streets. | D21 |

## 4. By family

### Local streets

**D36. Add a speed test for the finished street?** a) State only the design speed. b) Also require that 85 of 100 drivers go no faster than 20 mph (15 on a Living Street designed for 10). **Proposed:** b. **Key fact:** in Portland, streets posted at 20 still had 15 in 100 drivers above 27, though the share going over 25 did fall. **Settles:** LOC-DEF-01 #5. Also LOC-BBG-12, LOC-MST-05, LOC-LSW-06.
- **ANSWERED 2026-12-29: b.**

**D37. How wide is the clear walking space?** a) Default Local 6 ft (5 where tight); Main Street 8 ft, 10 preferred, with café tables extra. b) 5 ft on the Default and 6 ft on Main Street. **Proposed:** a. **Key fact:** the Default is drawn at 5 ft now. **Settles:** LOC-DEF-01 #6, LOC-MST-05 #4.
- **ANSWERED 2026-12-29: a.**

**D38. Require a walking path that blind people can find on a Living Street?** a) Yes, 6 ft wide wherever it fits. b) Optional, as NACTO has it. **Proposed:** a. **Key fact:** without a curb, a blind person can walk into the driving area without knowing it. **Settles:** LOC-LSW-06 #4.
- **ANSWERED 2026-12-29: a.**

**D39. Make safe crossings of big streets part of a Bicycle Boulevard?** a) Yes, required, with at least 50 chances an hour to cross. b) A design note only. **Proposed:** a. **Key fact:** the 50 is Portland's standard; the page doesn't mention crossings. **Settles:** LOC-BBG-12 #2.
- **ANSWERED 2026-12-29: a,** plus: encourage underpasses where possible, with the cars going up over the crossing and people biking and walking staying level. (He typed "Block option A"; read as "Lock", and told so.) Pages to touch at rewrite: LOC-BBG-12, INT-GSW-16.

**D40. Does a Bicycle Boulevard always need something that blocks through cars?** a) Only where traffic counts are over the maximum. b) Always. **Proposed:** a. **Key fact:** Portland's barriers cut traffic 34 to 75% on one street, but some moved to side streets. **Settles:** LOC-BBG-12 #3.
- **ANSWERED 2026-12-29: a,** plus: recommended where a street stays above 1,000 a day after slowing features.

**D41. Which angled parking may a Main Street have?** a) Parallel by default. Nose-in highly discouraged; back-in discouraged, only where it exists or replaces nose-in. b) Back-in as an equal choice. c) None. **Proposed:** a. **Key fact:** streets changed from parallel to angled saw more crashes. No crash study of back-in was found. **Settles:** LOC-MST-05 #2.
- **ANSWERED 2026-12-29: a.**

**D42. Keep general parking on Main Street?** a) Yes, short stays, after loading and accessible spaces. b) None by default, like Downtown Thoroughfare. **Proposed:** a. **Key fact:** unlike Downtown Thoroughfare, it has no bike lane competing for the space. **Settles:** LOC-MST-05 #3.
- **ANSWERED 2026-12-29: c (new option).** Short-stay parking up to 2,000 vehicles a day; none by default above that, because D1 requires protected bike lanes there.

**D43. What about small-town main streets that are state highways?** **ANSWERED 2026-12-29: a, stronger.** A main street should not be a highway. Discourage putting one there, and where one exists, encourage the town to move away from that setup. a) Say through traffic must be moved first. b) Allow more traffic there. **Proposed:** a. **Key fact:** US guidance describes main streets of 5,000 to 25,000 vehicles a day, far above D1. **Settles:** LOC-MST-05 #5.

**D44. How far before a crossing without a signal should a bus stop?** a) 10 ft (NACTO). b) 59 ft on two-way streets where cars can pass the bus; 10 ft where a median blocks passing or the stop is past a stop-controlled corner. **Proposed:** b. **Key fact:** a stopped bus hides people crossing. Only one source gives 59 ft (**weak**). **Settles:** LOC-LTR-10 #4.
- **ANSWERED 2026-12-29: c (new option).** b, with 20 ft instead of 10 where a median blocks passing, which is BC Transit's own figure. Recheck for Collector Transit.

**D45. May bikes use a Pedestrian Street?** a) At walking pace, outside busy hours. b) Always walked. c) Always ridden. **Proposed:** a. **Key fact:** in three English cities most riders slowed or got off in crowds; a fast few didn't. **Settles:** LOC-PED-09 #2.
- **ANSWERED 2026-12-29: a,** worded "slowly, giving way" instead of "at walking pace", with mobility aids allowed any time and main bike routes on a parallel street.

**D46. Require a trial before a permanent Pedestrian Street?** a) Yes, one season. b) Suggest it. **Proposed:** a. **Key fact:** most of the 140 US pedestrian malls built from 1959 to 1985 were removed. **Settles:** LOC-PED-09 #4.
- **ANSWERED 2026-12-29: a,** plus: include part of the slow season, measure before and during, and exempt newly built streets.

**D47. May people ride during a Festival Street event?** a) Walk the bike or take a signed detour. b) Allowed. **Proposed:** a. **Key fact:** NACTO leaves it to demand and width. **Settles:** LOC-FES-08 #4.
- **ANSWERED 2026-12-29: a,** plus: a good signed detour, bike parking at each entrance, and the mobility aid exception from D45.

**D48. Who may drive through a School Street closure?** a) Emergency vehicles, residents, disabled people and named school transport. b) Emergency vehicles only. **Proposed:** a. **Key fact:** closures cut traffic at the gate, but at one of three Bradford schools the drop faded within a year. **Settles:** LOC-SCH-11 #2.
- **ANSWERED 2026-12-29: a,** plus: walking speed with someone at the barrier, everyone else waits, and the school keeps the list.

**D49. How long may a Cul-de-sac be?** a) No number. b) 500 ft and 25 homes. c) 750 ft. **Proposed:** b. **Key fact:** past 500 ft the model fire code wants a 26 ft roadway. The 25 homes is the researchers' arithmetic. **Settles:** LOC-CDS-03 #2.
- **ANSWERED 2026-12-29: b,** new streets only, whichever limit comes first.

**D50. Give alleys a width?** a) No. b) 20 ft of public land for new alleys; keep narrower old ones. **Proposed:** b. **Key fact:** Los Angeles and San Diego both use about 20 ft. **Settles:** LOC-ALY-02 #3.
- **ANSWERED 2026-12-29: b,** plus: old alleys one-way at about 10 ft clear, walking only below that; slowing features on a 20 ft alley; full 20 ft clear where homes depend on it for fire access.

**D51. Allow gates on alleys?** a) Say nothing. b) Allow resident-run gates where burglary is a problem and no one needs the route. **Proposed:** b. **Key fact:** gates cut burglary in the UK; they also end walking through. **Settles:** LOC-ALY-02 #4.
- **ANSWERED 2026-12-29: b,** with limits: never on a needed link, other fixes first, access for everyone who needs it, reviewed every few years.

**D52. Set these rules for Frontage Roads?** a) One-way by default for cars, two-way for bikes; two-way for cars only in sparse rural places. Keep its corner 300 ft from the main junction, 130 at least. b) No direction or distance. **Proposed:** a. **Key fact:** both figures come from freeway frontage roads and ramps, a different kind of road (**weak**). **Settles:** LOC-FSR-04 #2 #3.
- **ANSWERED 2026-12-29: a,** plus 14 ft kept clear for fire trucks on Frontage Road and Boulevard side lanes (San Francisco), which closes the part D15 left open.

### Arterials

**D53. How many through lanes on an Arterial?** a) One each way with a median, up to about 20,000 vehicles a day; two each way at most. The same limit on Boulevard, and two general lanes in all on a One-Way Street. b) Two each way as normal, or four or more on a Boulevard. c) No count. **Proposed:** a. **Key fact:** each added lane went with about 20% more crashes between intersections at 30 to 35 mph, but no clear effect showed at 40 to 50. The 20,000 is where congestion starts to divert traffic, not a safety limit. **Settles:** ART-DEF-01 #1, ART-BLV-02 #4, ART-OWS-06 #2.
- **ANSWERED 2026-12-29: a.**

**D54. Keep the no-parking rule at 30 to 35 mph?** a) Yes, and show the contrary evidence. b) Allow parking in Urban and Core. **Proposed:** a. **Key fact:** a Connecticut study found low-speed streets with parking had the lowest severe crash rates (**abstract only**). Boulevard already serves streets that need parking. **Settles:** ART-DEF-01 #3.
- **ANSWERED 2026-12-29: a.**

**D55. Allow a center turn lane on an Arterial?** a) Only as a temporary step in a retrofit. b) Allowed. **Proposed:** a. **Key fact:** replacing them with raised medians cut crashes 47% at 33 Florida sites. A seven-city study found a raised median's benefit with all speeds pooled, but not at 40 to 50 mph. **Settles:** ART-DEF-01 #2.
- **ANSWERED 2026-12-29: a.** The road diet page's line went in the same day.

**D56. What happens to existing driveways on an Arterial?** a) Close them when there's another way in; until then, merge them and make them right-turn only. b) No guidance. **Proposed:** a. **Key fact:** Texas crash rates are nearly three times higher above 60 access points a mile than under 20. **Settles:** ART-DEF-01 #5.
- **ANSWERED 2026-12-29: a,** with the four-step order in `docs/decisions.md`.

**D57. Set lane width by speed on Arterials?** a) 10, 11 or 12 ft, with 12 ft at 50 and 55 mph. b) No lane wider than NACTO's 11 ft. **Proposed:** a. **Key fact:** NACTO's limit is written for city streets. **Settles:** ART-DEF-01 #6.
- **ANSWERED 2026-12-29: a,** with the snow and bus route cautions.

**D58. Where do transit lanes go on an Arterial?** a) In the center, side lanes by exception. b) No default. **Proposed:** a. **Key fact:** the safety gain comes with the median, shorter crossings and fewer left turns, not the center lane itself. **Settles:** ART-ATR-04 #2.
- **ANSWERED 2026-12-29: a,** plus: limit and signal left turns, no lanes against traffic, a signalized crossing at every station.

**D59. How much of the route needs its own lanes to be called Arterial Transit?** a) Most of it. b) Any. **Proposed:** a. **Key fact:** this matches the federal definitions of bus rapid transit. **Settles:** ART-ATR-04 #3.
- **ANSWERED 2026-12-29: a.** Ordinary buses on an Arterial are covered on ART-DEF-01.

**D60. How do a Boulevard's side lanes meet a junction?** a) They rejoin the main road before it. b) They carry on to the corner. **Proposed:** a. **Key fact:** it keeps drivers from using the side lane as a shortcut (San Francisco's guide). **Settles:** ART-BLV-02 #5.
- **ANSWERED 2026-12-29: a.**

**D61. Speed on a One-Way Street?** a) 25 to 30 mph, with signals timed to the limit. b) Keep 40, 35, 30. **Proposed:** a. **Key fact:** no US before-and-after speed figure was found (**weak**). **Settles:** ART-OWS-06 #1.
- **ANSWERED 2026-12-29: a.** 30 Compact, 25 Urban and Core. Live page updated the same day.

**D62. Allow a bike lane against traffic on a One-Way Street?** a) Yes, as the normal second protected lane. b) No. **Proposed:** a. **Key fact:** 508 London segments showed no change in cyclist crash rates. Each lane is one-way, so it fits the locked rule. **Settles:** ART-OWS-06 #5.
- **ANSWERED 2026-12-29: a.**

**D63. Trucks and buses on a Parkway?** a) Buses always; trucks limited only where there's a parallel route. b) Ban both, as many do. c) No rule. **Proposed:** a. **Key fact:** the page puts transit first, but New York bars buses from its parkways. **Settles:** ART-PKY-07 #3.
- **ANSWERED 2026-12-29: a,** plus: local service trucks always allowed, low bridges signed at the last turn-off, new and rebuilt bridges fit buses.

**D64. What about trees beside fast roads?** a) Encourage them at 35 mph or less, at least 1.5 ft from traffic. At 40 or more, study the roadside first. On scenic roads, keep existing trees unless crash records say otherwise. b) Encourage them everywhere. c) Clear the roadside by default. **Proposed:** a. **Key fact:** trees were struck in 43% of US deaths from hitting fixed objects in 2024. **Settles:** ELM-STT-28 #2, ART-SCB-03 #3.
- **ANSWERED 2026-12-29: a.**

**D65. What should the Stroad page offer besides full replacement?** a) A short section on partial fixes, labeled as not the goal; a third way out, "step down to a Collector"; and a four-part test for spotting one, marked as Commonway's own. b) Replacement only. c) Name the parts you want. **Proposed:** a. **Key fact:** medians and fewer driveways and lanes have the best measured results, though the gains from medians and fewer lanes are not clear at 40 to 50 mph. **Settles:** ART-STD-05 #3 #4 #5.
- **ANSWERED 2026-12-29: a,** all three additions.

### Freeways

**D66. How should the site cover freeway removal and caps?** a) A Retrofit Strategy now. b) A paragraph now, and a strategy once a peer-reviewed study is read. **Proposed:** b. **Key fact:** most accounts come from advocates, with transit added at the same time (**weak**). **Settles:** FRE-DEF-01 #3.
- **ANSWERED 2026-12-29: a.** Kevin asked for the peer-reviewed study to be found and the full retrofit written. Freeway Cap already has a page, so this one is removal only. **DONE 2026-12-29:** page written, `/retrofits/network/freeway-removal/` (RFT-NET-05).

**D67. Discourage train stations in freeway medians?** a) Yes, with noise and air fixes where unavoidable. b) Stay neutral. **Proposed:** a. **Key fact:** all 16 such Los Angeles stations averaged in the high 70s to high 80s of decibels. **Settles:** FRE-FTR-04 #1.
- **ANSWERED 2026-12-29: a.** Badge stays Recommended; the page adds the lower building cost and the limits of the evidence.

**D68. May commuter rail cross streets at street level?** a) Keep existing crossings, add none. b) Require full separation. **Proposed:** a. **Key fact:** the page wrongly says commuter rail is always separated. **Settles:** FRE-FTR-04 #2.
- **ANSWERED 2026-12-29: c (new option).** As a, plus new walking and biking links over or under the tracks, underpass first. Check the 125 mph track class figure at FRA before printing. Closing crossings that aren't needed stays with D102.

### Corridors

**D69. What makes a town gateway?** a) Any two cues, as now. b) At least one physical and one visual measure, continued into town, with a roundabout first where there is a junction. c) As b, without the roundabout. **Proposed:** b. **Key fact:** 109 Danish gateways with both kinds had 28% fewer injury crashes than expected, but 36% more damage-only crashes. The 28% may not be statistically significant, and across all 251 gateways injury crashes didn't change while injuries rose 22% (**weak**). **Settles:** CDR-RTG-02 #1.
- **ANSWERED 2026-12-29: b.** Roundabout first only where two Collector or Arterial roads meet at the edge of town. Give all the Danish figures, favorable and not.

**D70. Show islands that shift drivers sideways at a gateway?** a) As the standard. b) With conditions: low sloped curb, lit, marked, nothing rigid on them. c) Use straight narrowing or a raised table instead. **Proposed:** b. **Key fact:** in Denmark, a third of the crashes after gateways were built involved the gateway's own parts, often these islands. **Settles:** CDR-RTG-02 #2.
- **ANSWERED 2026-12-29: b.** With a fifth condition added, a safe way past for people biking, and a raised table named as better at lower approach speeds.

**D71. How long is the slowing zone before town?** a) "Scale it to the speed difference". b) Publish the national minimums, about 425 to 920 ft. **Proposed:** b. **Settles:** CDR-RTG-02 #3.
- **ANSWERED 2026-12-29: b.** Also add the federal sign guidance (W3-5 where the limit drops by more than 10 mph). Recheck the table against NCHRP 737 before publishing.

**D72. Should speed change for a short gap between towns?** a) Keep "two or three changes". b) Not for a gap under about half a mile. **Proposed:** b. **Key fact:** Florida says this only for rural or conservation gaps. **Settles:** CDR-CTR-03 #2.
- **ANSWERED 2026-12-29: b.** With slowing features in the gap, and a note that it applies to the road only, not to building between the towns.

**D73. Widen the road when leaving town?** a) Yes, as the page says. b) No; remove town features in stages without widening for speed. **Proposed:** b. **Key fact:** no source gave a reason to widen. **Settles:** CDR-DSD-01 #2.
- **ANSWERED 2026-12-29: c (new option).** As b, but lanes follow the D57 widths once the posted speed rises; no lanes added.

**D74. Set a limit on crossings along a Road-Adjacent Greenway?** a) No limit, but report the finding. b) About 5 junctions and commercial driveways a mile. **Proposed:** a. **Key fact:** paths with 4.6 a mile did well and with 11.6 badly, but only five paths were studied (**weak**). **Settles:** CDR-RAG-05 #2.
- **ANSWERED 2026-12-29: a.** The in-town rule (no driveways) still stands; the page adds a section on driveways and riding against traffic.

**D75. How far should a trail sit from railroad tracks?** a) No number. b) "Typically 25 ft or more with a barrier; the railroad and an engineering study decide". c) A table by train speed. **Proposed:** b. **Key fact:** real setbacks run from 7 to 200 ft, and no agreed minimum exists. **Settles:** CDR-RWT-04 #1.
- **ANSWERED 2026-12-29: b.** With the 50 ft line for high-speed trains, owner consent first, and the federal report link fixed.

**D76. Allow new trail crossings of tracks at ground level?** a) Yes, with active warnings. b) Last resort; use road crossings, or go over or under. **Proposed:** b. **Key fact:** railroads often refuse them. **Settles:** CDR-RWT-04 #2.
- **ANSWERED 2026-12-29: b.** Never on a commuter rail line, to match D68. "Few, slow trains" has no sourced number; the review team and railroad decide.

**D77. State how many homes a transit line needs?** a) Give two examples with their units. b) Set one Commonway number. c) None. **Proposed:** a. **Key fact:** one study found about 30 residents an acre for light rail (**abstract only**); the San Francisco Bay Area asks for 50 homes an acre. The units differ. **Settles:** CDR-TAC-06 #1.
- **ANSWERED 2026-12-29: a.** Before publishing, try the full Guerra and Cervero paper in the browser (eScholarship opened there on 2026-12-29); only the abstract has been read.

### Networks

**D78. What does "Recommended" mean on the Grid page?** a) The plain grid, with its trade-offs. b) A fine grid, open to walking and biking, with through cars kept out of the blocks inside. c) Drop to Situational. **Proposed:** b. **Key fact:** London areas that did this saw injuries fall 35% inside, with no overall change on the roads around them. **Settles:** NET-GRD-01 #1.
- **ANSWERED 2026-12-29: b.** Badge stays Recommended; the opening says what is recommended.

**D79. Two small additions?** a) Irregular street layouts: add the 20 ft fire width and 5% walking slope as reasons retrofits go block by block. Radial networks: say walking, biking and transit links come first and a new ring road for cars is a last resort. b) Neither. **Proposed:** a. **Settles:** NET-ORG-04 #2, NET-RAD-03 #2.
- **ANSWERED 2026-12-29: a.** Radial also reports that a two-ring web ranked first in the model study. Soften or cut unsupported claims on both pages.

### Facilities

**D80. How far apart are bike-share stations?** a) 1,000 ft at most, everywhere. b) 1,000 ft in Compact and Urban places, wider elsewhere. **Proposed:** a, as a target. **Key fact:** in Paris almost 80% of use came from within about 1,000 ft (**abstract only**). The evidence is from dense cities. **Settles:** FAC-BSS-09 #1.
- **ANSWERED 2026-12-29: a.** As a target, with the smaller-area advice for places that can't afford full coverage.

**D81. Keep dockless bikes on that page?** a) Yes, one short line. b) No. **Proposed:** a. **Settles:** FAC-BSS-09 #2.
- **ANSWERED 2026-12-29: a.**

**D82. Take a position on rules that force developers to build parking?** a) Say nothing. b) Say cities should drop them. c) Also call for maximums. **Proposed:** b. **Key fact:** after Buffalo dropped them, 47% of 36 major projects built less (**abstract only**). Nothing was read on maximums. **Settles:** FAC-SPL-04 #1.
- **ANSWERED 2026-12-29: c, softened.** Drop minimums; a maximum is recommended, not required. Read evidence on maximums before writing the line.

**D83. Set placement and shade rules for parking lots?** a) Behind or beside buildings in Urban and Compact places, and half the lot shaded within 15 years. b) No rule. **Proposed:** a. **Key fact:** Davis and Sacramento both require the shade. **Settles:** FAC-SPL-04 #2.
- **ANSWERED 2026-12-29: a.** Core added to the placement rule; shade is a target.

**D84. Ask more of parking garages?** a) Advice only. b) Active ground floors on walking streets, and flat floors where a future use is likely. **Proposed:** b, after checking two city codes. **Key fact:** only one code was read (**weak**). **Settles:** FAC-PGS-05 #1.
- **ANSWERED 2026-12-29: b.** Ground floor rule confirmed in Raleigh's code; San Francisco's flat floor rule still needs confirming (bot check on the code site).

**D85. Where may park-and-ride lots go?** a) Situational, no test. b) Near where trips start or at line ends, never in a station's walkable center, with a charge to consider. **Proposed:** b. **Key fact:** lots near the destination made transit use fall slightly. Part is **abstract only**. **Settles:** FAC-PNR-06 #1.
- **ANSWERED 2026-12-29: b.** Kevin pointed to Amsterdam, whose lots sit outside the center so people ride in by train.

**D86. Who pays for secure bike parking at stations?** a) Say nothing. b) First day free. c) Charge to cover cost. **Proposed:** b. **Key fact:** Dutch stations do this, and charging lowers use. No US cost study was read. **Settles:** FAC-SBP-10 #2.
- **ANSWERED 2026-12-29: b.** With the locker exception.

**D87. What protects an on-street bike corral?** a) Flexible posts and wheel stops at least, a curb extension where traffic is faster. b) Keep bollards or a raised curb on the list. **Proposed:** a. **Settles:** FAC-BPC-08 #2.
- **ANSWERED 2026-12-29: a.** "Faster" means above 25 mph; revisit if D88 lands on another number.

**D88. Which speed limit is too fast for a parklet?** a) Above 25 mph. b) Above 35. c) Above 20. **Proposed:** a, with a solid barrier at the end facing traffic. **Key fact:** San Francisco says 25 and Washington State 35. A parklet in Eugene, Oregon was hit three times from 2022 to 2026. **Settles:** FAC-PLZ-07 #4.
- **ANSWERED 2026-12-29: a.** Same 25 mph as bike corrals (D87).

**D89. Allow a parklet where the bike lane runs next to the sidewalk?** a) Not by default. b) Yes, with a marked level crossing. c) Say nothing. **Proposed:** a, with b as a written exception. **Key fact:** no source covers it (**weak**). **Settles:** FAC-PLZ-07 #3.
- **ANSWERED 2026-12-29: a.** Now sourced: Los Angeles bars on-street dining beside a curbside protected bike lane.

**D90. When does a bus stop get a shelter?** a) No number. b) At 20 riders a day, or wherever waits are long, the spot is exposed, or many older or disabled people use it; a seat at every stop with room. c) Every stop. **Proposed:** b. **Key fact:** Round Rock, Texas uses 20 and San Francisco 125; there's no national figure. **Settles:** FAC-TSH-01 #1.
- **ANSWERED 2026-12-29: b.** 20 is a starting point, not a cutoff.

**D91. Ask for shade trees and airflow at shelters?** a) Yes. b) No. **Proposed:** a. **Key fact:** one plastic-walled Houston design made the heat worse. **Settles:** FAC-TSH-01 #2.
- **ANSWERED 2026-12-29: a.** Try to read the full Houston paper (Lanza et al. 2025) before publishing.

**D92. How high is a bus platform?** a) Nearly level with the bus floor (8 to 11 in) where buses can pull in close, otherwise curb height. b) 7 in, as the Dutch do. **Proposed:** a; rail stops are level. **Settles:** FAC-TPL-02 #2.
- **ANSWERED 2026-12-29: a.** Fix the two wrong PROWAG section numbers on the page when it is rewritten.

**D93. Cap the walk between bus and train at a hub?** a) As short as possible, 500 ft at most. b) No number. **Proposed:** a. **Key fact:** 500 ft is one agency's rule, in Washington, DC (**weak**). **Settles:** FAC-THS-03 #2.
- **ANSWERED 2026-12-29: a, softened.** 500 ft is a target, not a cap.

### Intersections and crossings

**D94. Who goes first where a bike path crosses a roundabout leg?** a) In town, drivers yield at a raised crossing; outside town, riders yield. b) Riders always yield. **Proposed:** a, with the trade-off stated. **Key fact:** Dutch in-town roundabouts recorded 0.73 bike crashes each over four years where riders had priority and 0.18 where they yielded. Bike numbers weren't accounted for. **Settles:** INT-RAB-01 #3.
- **ANSWERED 2026-12-29: a.**

**D95. Raise the crossings at one-lane roundabouts too?** a) Yes on all, with a flat version on main bus and fire routes. b) Only where PROWAG requires a treatment, on multi-lane legs. **Proposed:** a. **Settles:** INT-RAB-01 #4.
- **ANSWERED 2026-12-29: a.** The bus and fire route version is a long flat table, not an unraised crossing.

**D96. What is a turbo-roundabout for?** (a spiral roundabout that keeps drivers in one lane) a) The better form when a multi-lane roundabout can't be avoided. b) A step up in capacity, as now. **Proposed:** a. **Key fact:** FHWA expects it to carry about the same traffic, so the page's reason is wrong. A separate FHWA fact sheet has "Increased Capacity" in its title, without a figure. **Settles:** INT-TRB-02 #1.
- **ANSWERED 2026-12-29: a.**

**D97. What do people walking and biking need at a turbo-roundabout?** a) A treated crossing on every leg and a separate bike path. b) Also an underpass on priority bike routes. c) General wording. **Proposed:** a, with b where the locked underpass test is met. **Key fact:** no crash study of either group was found. **Settles:** INT-TRB-02 #3.
- **ANSWERED 2026-12-29: a + b.**

**D98. Raised lane dividers in a turbo-roundabout?** a) Raised, or flat where big trucks or plows are regular. b) Always raised. **Proposed:** a. **Key fact:** Polish results favor raised; FHWA doubts they last under US trucks. **Settles:** INT-TRB-02 #4.
- **ANSWERED 2026-12-29: a.** Flat dividers need a written reason.

**D99. When may the U-turn designs be used?** These send left turns past the junction to a U-turn. a) Only to retrofit a road that is already wide and divided, with a roundabout ruled out in writing and no widening. Versions with signals need the same written reasons as any signal. b) Also on new roads. **Proposed:** a. **Key fact:** they mainly add car capacity. The good crash results are for versions without signals. **Settles:** INT-MUT-12 #2 #3.
- **ANSWERED 2026-12-29: a.**

**D100. Where may a raised crosswalk go?** a) Up to 30 mph, two or three lanes, under 9,000 vehicles a day (FHWA). b) Up to 35 mph (Washington State). **Proposed:** a. **Settles:** INT-MPC-08 #3.
- **ANSWERED 2026-12-29: a.** With the roundabout leg exception.

**D101. How wide is a refuge island?** a) 6 ft at least, 8 preferred. b) 8 ft at least on new streets, 6 only in retrofits. **Proposed:** b. **Key fact:** 8 ft holds a bike or stroller; that is judgment, not a source. **Notes disagree:** INT-RAB-01 and ART-DEF-01 use 6 ft at roundabout legs and turn lanes. **Settles:** ELM-PSI-09 #1.
- **ANSWERED 2026-12-29: b.** Applies at roundabout legs and turn lanes too, replacing the 6 ft in INT-RAB-01 and ART-DEF-01.

**D102. Close railroad crossings?** a) Stay neutral. b) Close or separate those that aren't needed, but keep walking and biking access. **Proposed:** b. **Settles:** INT-RGC-15 #2.
- **ANSWERED 2026-12-29: b.**

**D103. Add walking detail and a sign rule to the railroad crossing page?** a) Add a section on track gaps, warnings, gates and bike angle. Say the low-clearance sign "should" be posted. b) As a, and Commonway requires the sign at any hump. c) Leave as is. **Proposed:** a, with b's rule if you want it. **Key fact:** the page calls the sign required; nationally it isn't. **Settles:** INT-RGC-15 #1 #3.
- **ANSWERED 2026-12-29: b.** Drop the inter-track fencing claim unless the FRA report can be read.

**D104. Always put a warning surface where a continuous sidewalk crosses a side street?** a) Always. b) Not at very quiet, narrow ones, as in Edinburgh. **Proposed:** a. **Key fact:** US law is less clear than Dutch law that drivers must yield there. **Settles:** INT-CSJ-06 #3.
- **ALREADY SETTLED 2026-12-29: a.** The locked rule for a Local street meeting a Collector says both forms get tactile warning strips, with no exception for quiet streets.

**D105. Does the bike lane share that priority?** a) Yes, it crosses with the sidewalk, set back 6.5 to 16.5 ft. b) Sidewalk only. **Proposed:** a. **Settles:** INT-CSJ-06 #4.
- **ANSWERED 2026-12-29: a.**

**D106. Reword the freight roundabout note?** a) The truck cab stays in the lane, the trailer may use the raised apron, and buses stay off it. b) Keep the wording. **Proposed:** a, after checking the national freight report if a copy turns up. **Settles:** INT-RAB-01 #6.
- **ANSWERED 2026-12-29: a.** The old wording is on two live pages: Roundabout (Design notes) and Industrial Collector (guidance table).

**D107. How far back does the bike crossing sit at a protected intersection?** a) A range of 6 to 20 ft, drawn at 14 to 16. b) NACTO's 10 ft. c) The Dutch 6.6 to 16 ft. **Proposed:** a. **Key fact:** agencies differ, and the right distance depends on the corner. **Settles:** INT-PRI-11 #2.
- **ANSWERED 2026-12-29: a.** Also fix the GAO and Falbo sentences on the page.

**D108. Allow truck aprons at protected corners?** (a low raised edge only big trucks drive over) a) Yes, kept off crossings and waiting areas. b) Not by default, as in Seattle. **Proposed:** a. **Settles:** INT-PRI-11 #3.
- **ANSWERED 2026-12-29: a.**

**D109. Must a signal meet the federal traffic test (a "warrant") first?** a) Yes, except for a protected bike or walking crossing the test doesn't count. b) A written study is enough. **Proposed:** a. **Key fact:** Washington State requires it; the federal manual doesn't. **Settles:** INT-SIG-03 #2.
- **ANSWERED 2026-12-29: a.** With three named exceptions, so it does not clash with the locked downtown corner and transit rules.

**D110. Say an all-way stop is not a way to slow traffic?** a) Yes. b) Stay quiet. **Proposed:** a. **Key fact:** federal rules forbid using stop signs for speed control. **Settles:** INT-AWS-04 #1.
- **ANSWERED 2026-12-29: a.** Extends the locked Local street rule to every street.

**D111. Stop signs on bike routes?** a) Take them off priority bike routes where safe, and mention state laws that let riders treat a stop as a yield. b) Also support those laws. **Proposed:** a. **Settles:** INT-AWS-04 #5.
- **ANSWERED 2026-12-29: b.** Kevin chose to support stop-as-yield laws, not only mention them. Includes the Bicycle Boulevard exception. Recheck the list of states before publishing.

**D112. Which highway interchange suits a city street?** a) No preference. b) A tight diamond, whose ramps end in square corners or roundabouts. c) A diverging diamond, where traffic briefly switches sides. **Proposed:** b, with c as an option. **Key fact:** c has better crash figures but is harder to walk, especially for blind people. **Settles:** INT-GSI-10 #1.
- **ANSWERED 2026-12-29: revised.** Kevin suggested Carmel, Indiana's teardrop roundabout interchange, now the first choice; b is second and c last. Research is in INT-GSI-10.

**D113. Require walking and biking space on both sides of every urban interchange?** a) Yes, with controlled ramp crossings. b) One side is enough. **Proposed:** a. **Key fact:** interchanges are often the only place to cross a freeway. **Settles:** INT-GSI-10 #2.
- **ANSWERED 2026-12-29: a.**

**D114. How far from a signal must a driveway be?** a) At least 50 ft past it. b) "Keep away from corners". **Proposed:** a, for signals only. **Key fact:** driveways that close went with 76% more crashes. **Settles:** INT-DCC-09 #2.
- **ANSWERED 2026-12-29: a.** The 76% is the worst case (both receiving corners); one corner is 33%.

### Elements: crossings, curbs and signals

**D115. Which crosswalk markings are the default?** a) Wide ladder bars everywhere. b) Ladder bars where nothing stops traffic; two plain lines allowed at signals and stop signs. **Proposed:** b, drawn as a ladder. **Key fact:** no daytime gain was found at controlled corners. **Settles:** ELM-CRW-08 #1.
- **ANSWERED 2026-12-29: a.** Changed from the proposed b because ladder bars help people with low vision at every corner.

**D116. Say "don't mark" a crosswalk anywhere?** a) Say "don't mark it alone" on wide, busy roads, and never remove one without giving people another. b) Say nothing. **Proposed:** a. **Key fact:** on multi-lane roads, paint alone did worse than no paint above about 12,000 vehicles a day, or 15,000 with a raised median. **Settles:** ELM-CRW-08 #2.
- **ANSWERED 2026-12-29: a.**

**D117. On four or more lanes, what comes before a hybrid beacon?** a) Nothing; they're equal choices. b) Removing lanes first, a beacon where lanes stay. **Proposed:** b. **Settles:** ELM-PHB-18 #2.
- **ANSWERED 2026-12-29: b.**

**D118. Mention "half signals", which stop only the main street?** a) One line, no endorsement. b) Leave out. **Proposed:** a. **Settles:** ELM-PHB-18 #3.
- **ANSWERED 2026-12-29: b.** Changed from the proposed a after checking the federal manual.

**D119. Cover angled two-stage crossings on the refuge page?** a) Leave out until sourced. b) Include. **Proposed:** a. **Settles:** ELM-PSI-09 #2.
- **ANSWERED 2026-12-29: b, with limits.** A source was found after all; see ELM-PSI-09.

**D120. Which curb ramps?** a) One straight ramp per crosswalk where there's room; a single diagonal ramp only where two won't fit. b) No preference. **Proposed:** a. **Key fact:** PROWAG allows one diagonal ramp only in alterations where two can't be built. No outcome study was read (**weak**). **Settles:** ELM-CRP-03 #2 #3.
- **ANSWERED 2026-12-29: a.**

**D121. What color and depth for the bumpy warning surface?** a) Strong contrast (yellow on dark paving, dark red on light), 24 in deep at least, noting that 36 catches more people. b) Yellow and 36 in everywhere. c) Leave it to the city. **Proposed:** a. **Key fact:** 24 in stopped people on 90% of approaches and 36 in on 95%, but deeper is harder to roll over. **Settles:** ELM-DWS-10 #1 #2.
- **ANSWERED 2026-12-29: a.** With 36 in suggested at curbless edges.

**D122. What divides a sidewalk from a bike lane at the same level?** a) A planted or furniture strip where it fits; otherwise a sloped drop of at least 2.4 in. b) Always a sloped drop. c) Flat, with a ribbed strip. **Proposed:** a. **Key fact:** blind people need an edge they can find. The 2.4 in is second-hand (**weak**). **Settles:** ELM-CRB-01 #1.
- **ANSWERED 2026-12-29: a.** With a ribbed strip where the two must be level.

**D123. What curb beside a bike lane?** a) Sloped, so a wheel that touches it doesn't throw the rider. b) Upright, 6 in. **Proposed:** a, with upright curbs kept beside traffic. **Settles:** ELM-CRB-01 #2.
- **ANSWERED 2026-12-29: a.**

**D124. How tight is a normal corner?** a) 10 ft radius, up to 15; larger only for a named vehicle. b) 5 to 10 ft on residential streets. c) Leave it to other pages. **Proposed:** a. **Key fact:** at signals, pedestrian crashes were 30% higher with a 30 ft radius than with 10. **Settles:** ELM-CRB-01 #3.
- **ANSWERED 2026-12-29: a + b.**

**D125. Where may a street have no curb?** a) Only shared streets and plazas, with an edge blind people can feel. b) Main streets too. **Proposed:** a. **Notes disagree:** LOC-FES-08 also needs a curbless street, so add it to a. **Settles:** ELM-CRB-01 #4.
- **ANSWERED 2026-12-29: a.** Festival Street, Pedestrian Street and Alley added to the list.

**D126. Who must be able to leave a driveway without backing out?** a) Shops, apartments and truck sites; homes on bigger streets encouraged. b) Everyone. **Proposed:** a. **Key fact:** every source read mostly exempts homes. **Settles:** ELM-CCA-04 #1.
- **ANSWERED 2026-12-29: a.** With new homes on an Arterial also required.

**D127. May a sidewalk dip to street level at a driveway?** a) Discouraged. b) Allowed equally. **Proposed:** a. **Settles:** ELM-CCA-04 #2.
- **ANSWERED 2026-12-29: a.** With no dips on new and rebuilt streets.

**D128. Which add-ons for signals that stay?** a) Reflective borders on all, battery backup where outages are common. b) Neither. **Proposed:** a. **Key fact:** borders go with 15% fewer crashes; battery backup has no crash figure. **Settles:** ELM-TFS-14 #2.
- **ANSWERED 2026-12-29: a.**

### Elements: slowing traffic

**D129. Which hump is normal on a 20 mph street?** a) A smooth 3 in hump, with cushions on bus and fire routes. b) Cushions everywhere. c) Flat tables only. **Proposed:** a. **Key fact:** humps go with about 40% fewer injury crashes; smooth ones suit bikes best. **Settles:** ELM-VSC-06 #1.
- **ANSWERED 2026-12-29: a.**

**D130. Where may trial curb extensions in paint and posts go?** a) Anywhere. b) Not on turning corners at signals. **Proposed:** b. **Key fact:** in Minnesota they made drivers less likely to stop there, at a few sites (**weak**). **Settles:** ELM-CBE-02 #2.
- **ANSWERED 2026-12-29: b, reworded** to corners where drivers turn right on green across people walking. Kevin also added Suburban to the no turn on red rule (D7).

**D131. How fast a street can a mini-roundabout take?** a) 25 mph preferred, 30 at most. b) 25 only. **Proposed:** a. **Settles:** ELM-NTC-46 #3.
- **ANSWERED 2026-12-29: a.** With traffic, truck and biking limits.

**D132. State the gap between posts that block cars?** a) 4.9 ft at least, so all bikes and mobility scooters fit. b) No number. **Proposed:** a. **Key fact:** it is a UK figure. Compare D133. **Settles:** ELM-MFP-44 #1.
- **ANSWERED 2026-12-29, D132 and D133 together:** 5 ft, not 4.9, to match D133.

**D133. What gap between bollards?** a) 4 ft everywhere. b) 4 ft in general, 5 ft where bikes pass. **Proposed:** b. **Notes disagree:** ELM-MFP-44 gives 4.9 ft for the same bike gap. Choose one. **Settles:** ELM-BOL-25 #2.
- **ANSWERED 2026-12-29, D132 and D133 together:** b: 4 ft in general, 5 ft where bikes pass.

**D134. Rumble strips?** a) None along streets at 35 mph or less or near homes. Leave 4 ft clear for bikes (5 beside a curb or rail), with 12 ft gaps every 40 to 60 ft on bike routes. b) Case by case. **Proposed:** a. **Key fact:** they cut deaths and injuries 23% on rural two-lane roads, but one study still measured 62 decibels 300 ft away. **Settles:** ELM-RMS-07 #1 #2 #3.
- **ANSWERED 2026-12-29: a, adjusted.** Faster roads near homes get the quieter type instead of none.

### Elements: biking and transit

**D135. What counts as protection for a bike lane?** a) Any upright object. b) A continuous curb or raised lane is the default; posts and parked cars come second. c) Posts don't count. **Proposed:** b. **Key fact:** solid separation went with far lower injury odds; light separation didn't, and did worse than paint in the same study (**abstract only**). A federal record shows the reverse for posts, so the evidence on posts conflicts. **Settles:** ELM-PBL-37 #1.
- **ANSWERED 2026-12-29: b, revised by Kevin.** Bendable posts don't count as protection; rigid, crash-tested posts do, in their own strip.

**D136. When does a turn conflict need a separate bike signal?** a) NACTO's count of turning cars per cycle. b) Washington, DC's formula of bikes times cars. **Proposed:** a, to match D7. **Settles:** ELM-BCS-16 #1.
- **ANSWERED 2026-12-29: a.** With NACTO's left-turn and two-way counts.

**D137. What color are bike markings in drawings?** a) Green for Commonway and US columns, red in the Dutch column. b) Green everywhere. **Proposed:** a. **Settles:** ELM-GPM-38 #1.
- **ANSWERED 2026-12-29: a.**

**D138. Allow sharrows anywhere?** (a bike symbol painted in a car lane) a) Avoid everywhere. b) Avoid as a bikeway, except on quiet, slow bike boulevards. **Proposed:** b. **Key fact:** Chicago areas that got only sharrows saw the largest rise in bike injury rates (**abstract only**). **Settles:** ELM-SHR-39 #1.
- **ANSWERED 2026-12-29: b.**

**D139. Which bike rack spacing?** a) Portland's spacing with Washington, DC's clearances, including a 6 ft walkway. b) Boston's set. c) No numbers. **Proposed:** a. **Settles:** ELM-BPR-40 #1.
- **ANSWERED 2026-12-29, D139 and D140 together:** a, but racks keep out of the street's own clear walking width, not a flat 6 ft.

**D140. How many bike racks?** a) "Size to demand". b) Also show Utrecht's minimums as a Dutch example. **Proposed:** b. **Settles:** ELM-BPR-40 #2.
- **ANSWERED 2026-12-29, D139 and D140 together:** b, Utrecht as an example.

**D141. Which bus boarding island?** a) An island with the bike lane behind it and raised crossings; stops where riders step straight into the bike lane are discouraged. b) Allow both kinds. **Proposed:** a. **Key fact:** England paused the second kind. Groups of blind riders object to both, and the page should say so. **Settles:** ELM-TBI-41 #1.
- **ANSWERED 2026-12-29:** a.

**D142. How wide is the island?** a) 10 ft, never under 8. b) NACTO's 9 ft. **Proposed:** a, the same as the Collector Transit proposal. **Settles:** ELM-TBI-41 #2.
- **ANSWERED 2026-12-29:** a, with 8 ft only on existing streets where 10 won't fit.

### Elements: trees, water and paving

**D143. How much soil does a street tree need?** a) 600, 1,000 or 1,500 cubic ft for a small, medium or large tree, 500 at least. b) Seattle's single 1,200. c) A formula based on the crown. **Proposed:** a. **Key fact:** sources vary widely; a Dutch town asks for 280 to 710 at planting. **Settles:** ELM-STT-28 #1.
- **ANSWERED 2026-12-29: a.** Settled with D145.

**D144. State a mix rule for tree species?** a) The common "10-20-30" rule, once a source is read. b) "No one species dominates". **Proposed:** b for now. **Settles:** ELM-STT-28 #3.
- **ANSWERED 2026-12-29: a,** plus a mix on each block. A source was read; see ELM-STT-28.

**D145. Tree pits or shared trenches?** a) A shared trench where one pit can't hold enough soil. b) Always a trench. **Proposed:** a. **Key fact:** the page's claim that trenches do better isn't supported by its source. **Settles:** ELM-TPT-29 #1.
- **ANSWERED 2026-12-29: a.** Settled with D143.

**D146. Metal grates around trees?** a) Discourage them. b) Allow them with openings of 1/2 in or less, and discourage them where trunks will grow large. **Proposed:** b. **Settles:** ELM-TPT-29 #2.
- **ANSWERED 2026-12-29: b.**

**D147. How wide is a planted strip?** a) 4 ft at least, 6 ft for large trees, 3 ft only by written exception. b) 3 ft at least. **Proposed:** a. **Settles:** ELM-LBS-30 #1.
- **ANSWERED 2026-12-29: a.** 3 ft on existing streets only.

**D148. Set a safety edge for sunken planting?** a) A raised edge of at least 4 in where the drop is over 6 in, and a step-out strip beside parked cars. b) Only cite cities. **Proposed:** a. **Key fact:** no federal rule or fall data was found (**weak**). **Settles:** ELM-BIO-19 #2.
- **ANSWERED 2026-12-29: a.** With a barrier added over 12 in.

**D149. Where may paving that drains go?** a) Sidewalks (not crosswalks), parking lanes, and quiet streets with few trucks. b) Keep it off walking routes. c) Any street, with engineering. **Proposed:** a, with smooth surfaces preferred for walking. **Key fact:** clogging is the main failure; two of three Wisconsin test surfaces sealed up in about a year. **Settles:** ELM-PVP-22 #1 #2.
- **ANSWERED 2026-12-29: b,** and not on bike lanes or paths either (bumpy ride).

### Elements: lights, signs, barriers and furniture

**D150. What color of light for walking areas?** a) Warm white (3000 K), shielded, warmer near wildlife. b) Cooler 4000 K. c) No number. **Proposed:** a. **Key fact:** residents preferred warm. The evidence that cooler light helps drivers see people is second-hand. **Settles:** ELM-PSL-27 #1.
- **ANSWERED 2026-12-29: a.** Kevin first asked for no LED lights; after the research he locked LEDs allowed with strict limits (see decisions.md).

**D151. How tall are walking-scale lights?** a) 10 to 15 ft. b) About 12 to 20 ft. **Proposed:** b. **Settles:** ELM-PSL-27 #2.
- **ANSWERED 2026-12-29: b.**

**D152. State how to light a crosswalk?** a) Yes: put the pole before the crosswalk on each side, so light falls on the person's front. b) Leave it to other standards. **Proposed:** a. **Settles:** ELM-STL-26 #1.
- **ANSWERED 2026-12-29: a.**

**D153. Accept dimmer street lights late at night?** a) Yes, but keep crossings at full level. b) Say nothing. **Proposed:** a. **Key fact:** 62 English and Welsh councils saw no change in night crashes. Keeping crossings bright is judgment. **Settles:** ELM-STL-26 #2.
- **ANSWERED 2026-12-29: a.**

**D154. Adopt "design first, then sign"?** a) Yes, on all three sign pages. b) No. **Proposed:** a. **Key fact:** it is long-standing Dutch policy. Closely spaced signs alone lowered speeds by about 2 mph on Seattle arterials. **Settles:** ELM-RGS-11 #1. Also ELM-WNS-12, ELM-GDS-13.
- **ANSWERED 2026-12-29: a.**

**D155. Two rules for traffic barriers?** a) State the order "remove the hazard, move it, make it break away, then shield it", and require a lower rail for motorcyclists on curves and ramps. b) The order only, with motorcyclists mentioned. **Proposed:** a. **Settles:** ELM-TRB-23 #1 #2.
- **ANSWERED 2026-12-29: a, reworded.** The lower rail is for steel guardrails; cable on 2+1 roads stays allowed.

**D156. Name barrier-end products?** a) No, point to state approved lists. b) Name the withdrawn ones. **Proposed:** a. **Settles:** ELM-CCT-24 #2.
- **ANSWERED 2026-12-29: a.**

**D157. When are wheel stops right?** a) As now. b) Only where parked cars would block a walk or hit something and no better design fits. **Proposed:** b. **Key fact:** they trip people and get in the way of plows. **Settles:** ELM-WHS-05 #1.
- **ANSWERED 2026-12-29: b.**

**D158. State bench spacing?** a) No. b) About every 160 ft on main walking streets and routes to transit, 330 on trails. **Proposed:** b, labeled as UK guidance. **Settles:** ELM-BCH-31 #1.
- **ANSWERED 2026-12-29: b.**

**D159. Oppose benches designed only to stop people lying down?** a) Keep "weigh carefully". b) Say no to them. **Proposed:** b, as a statement of values; outcome research is thin (**weak, abstract only**). **Settles:** ELM-BCH-31 #2.
- **ANSWERED 2026-12-29: between a and b.** Recommended against, allowed with a written exception that shows why it is better than not doing it.

**D160. Expect drinking fountains in hot places?** a) Situational everywhere. b) Also "expected" at trailheads, plazas and hubs in hot climates. **Proposed:** b. **Key fact:** no study of heat illness was read (**weak**). **Settles:** ELM-DRF-33 #1.
- **ANSWERED 2026-12-29: b.**

**D161. Trash bins that compact?** a) Say nothing. b) Say they aren't the default and need a cost case. **Proposed:** b. **Key fact:** it rests on one Philadelphia audit, which the department disputed (**weak**). **Settles:** ELM-TRR-32 #1.
- **ANSWERED 2026-12-29: b.**

## 5. No decision needed

None. All 105 notes files ask at least one question.

Section 2 alone settles every question for these 21: ELM-ABL-36, ELM-BBL-35, ELM-BKB-42, ELM-CBL-34, ELM-FTP-20, ELM-GDS-13, ELM-MDI-45, ELM-PDS-15, ELM-PVS-21, ELM-RRF-17, ELM-TSQ-43, ELM-WNS-12, FRE-BLT-03, FRE-EXP-02, INT-DLT-14, INT-RCU-13, INT-SYD-05, INT-UNC-07, LOC-SUP-13, LOC-YLD-07, NET-DEN-02.
