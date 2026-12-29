# NET-DEN-02 Dendritic / Hierarchical

Research notes, 2026-12-29. Depth: Medium. Model: Sonnet 5.6. Shared network evidence is in `NET-GRD-01.md` (its source numbers are written "GRD S#").

## Summary

1. **The crash record cuts both ways.** A literature review reports that grids have **more total collisions** than loops and lollipops in three studies, while other Calgary work finds grids can mean **less severe** ones; two Shanghai studies find grid areas have **fewer** collisions than other layouts [S1]. For pedestrians in Calgary, loops and lollipops were more severe [GRD S3].
2. **Trips are longer and walking is lower** where intersections are few (GRD S4). That is the clearest cost.
3. **Model fire code limits dead ends:** turnaround beyond 150 ft; two access roads above 30 one- or two-family homes (exceptions apply) [S2].
4. **The Dutch version works differently:** sparse for cars, dense for bikes. In Houten, cars must use an outer ring; bikes cross directly [S3].
5. **Retrofit is mostly walk and bike links:** Portland caps accessway spacing at 330 ft [GRD S10]; Clackamas County sets the path dimensions [S4].

## Does the page hold up?

- **Definition:** sound.
- **Status (Situational):** supported. Good for quiet cells; poor when the arterials take all trips and there are no walk or bike links.
- **Four sub-stages** (Fragmented Parallel to Lollipops on a Stick) rest on Southworth and Ben-Joseph, not opened: **GAP**.
- **Density tiers:** none; typical of suburban contexts (TYPICAL).
- **Overlaps:** NET-GRD-01 (contrast, and the filtered grid that does much the same job), Houten-style networks. Roundabout and arterial patterns carry the concentrated traffic.

## Findings

### Safety, both sides

- **For:** [S1] reports more total collisions on gridiron than on other patterns, especially loops and lollipops (Gladhill and Monsere 2012; Rifaat and Tay 2009; Sun and Lovegrove 2013). San Antonio authors note older studies (Marks 1957; Ben-Joseph 1995) found the same but counted only local streets, so crashes may have shifted to arterials [GRD S2].
- **Against:** arterial miles were the large risk in San Antonio (+9% older-driver crashes per mile) [GRD S2], and a tree network leans on arterials. Higher intersection density went with fewer crashes in California [GRD S1]. Calgary pedestrian severity [GRD S3].
- **Mixed:** the same California study found more **connectivity** went with more crashes [GRD S1], which favors cul-de-sacs at a small scale. Severity in Calgary: grids may mitigate it [S1].
- The Calgary all-crash papers themselves were not opened (no open copy found); [S1] is the best available summary. Do not quote effect sizes.

### Travel, directness and health

- Elasticities and health associations: see NET-GRD-01 (GRD S4, S18). A tree network sits at the low end of both measures. No direct cul-de-sac against grid trip-length figure was read: **GAP**. The Waterloo connector study returned 403: **GAP**.

### Emergency access

- Seattle's adoption of the model International Fire Code appendix (not mandatory unless a place adopts it): road width 20 ft minimum (26 ft at a hydrant); dead ends over 150 ft need a turnaround (hammerhead, Y, or 96 ft diameter circle); more than 30 one- or two-family homes, or more than 200 multifamily units (100 unless sprinklered), need two separate access roads placed at least half the site diagonal apart [S2].
- Fire coverage grows with connectivity in Charlotte [GRD S8].

### Dutch: sparse for cars, dense for bikes

- Houten (planned from 1973; 47,000 people in 2021): residential culs-de-sac, no car movement between neighborhoods except by the ring road, about 81 mi (130 km) of cycle paths. Trips within Houten: bike 34%, walk 14%, transit 5%, car 46%; trips under 4.7 mi (7.5 km): bike 48%, car 29% (2018 travel survey data) [S3]. A new town with rail stations; the shares are not proof that layout alone caused them.
- National study: cities that separate bike and car routes had lower cyclist injury odds and relatively longer car trips (GRD S17).
- So the harm in a tree network is for **all** modes only when paths follow the car streets.

### Retrofit

- Add accessways at cul-de-sac heads. Clackamas County: 15 ft right-of-way, 8 ft paved, lit, as straight and visible as practicable, bollards allowed to stop cars [S4].
- Virginia requires new development to connect to neighbors' stub streets (stubs generally up to 500 ft) [GRD S9].
- Keep connections open for emergency vehicles with removable bollards [S4][GRD S10].

### Cost and snow

- Rochester, MN (544 culs-de-sac) says they are hard to plow: large paved area, little snow storage [S5]. No cost per culs-de-sac figure found: **GAP**.
- Infrastructure: the curvilinear plan in GRD S14 built less road than the grid, but cost more per home because it held fewer homes.

## Drawing inputs

| Item | Value | Mark |
|---|---|---|
| Turnaround circle | 96 ft diameter | SOURCED [S2] |
| Cul-de-sac length before a turnaround is needed | 150 ft | SOURCED [S2] |
| Path at cul-de-sac head | 8 ft paved in 15 ft right-of-way | SOURCED [S4] |
| Collector spacing around cells | about 0.25 to 0.5 mi | TYPICAL |

## Built examples

1. Houten, Netherlands, from the 1970s [S3].
2. Davis and Irvine cut-throughs were seen only in a search summary: not used.

## Corrections to the current page

- Refs 1 and 2 (books): **GAP**, not opened.
- "Residents... drive measurably more than residents of grid networks" has **no citation**. Elasticities (GRD S4) support a small effect of intersection density on driving (-0.12), not a tree-against-grid comparison. Cite that, reworded.
- "Genuinely valuable for neighborhood quiet and safety": quiet follows from no through traffic; safety is mixed (above). Add the qualifier.
- "Later stages have progressively fewer... intersections and lineal feet of street": book claim, unverified. Shorter street length is consistent with GRD S14.
- "Cut-throughs... meaningfully mitigate the circuity penalty": plausible, not measured in anything read.

## Sources

- [S1] SECONDARY, E. An, Xie and Liu, "No street is an island: Street network morphologies and traffic safety", Transport Policy 141, 2023, accepted version, section 2.1-2.3. https://eprints.whiterose.ac.uk/id/eprint/202160/3/No%20Street%20is%20an%20Island%2C%20Street%20Network%20Morphologies%20and%20Traffic%20Safety.pdf
- [S2] SECONDARY (city adoption of the model code), L. Seattle Fire Code 2021, Appendix D, D103, D106, D107. https://www.seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf
- [S3] PRIMARY, E/P. Hickman et al., "The discourse of cycling in Houten", Journal of Urban Design, 2025, pp. 7-9. https://discovery.ucl.ac.uk/id/eprint/10203045/1/Hickman%20et%20al.%202025.%20The%20discourse%20of%20cycling%20in%20Houten.JUD.pdf
- [S4] PRIMARY, L. Clackamas County ZDO 1007, accessway standards. https://www.clackamas.us/planning/zdo1007
- [S5] PRIMARY, P. City of Rochester, MN, Snow and ice control. https://www.rochestermn.gov/streets-parking-transit/winter-control-snow-removal/snow-ice-control/

## Gaps

- Calgary, Gladhill and Monsere, and Sun and Lovegrove papers; measured cul-de-sac trip lengths; ambulance response; cost per home by network type beyond one study; both books.

## Decisions for Kevin

1. **What the page says about safety.** A: keep "valuable for safety". B: say quiet streets, mixed crash evidence, and that arterials carry the risk. **Recommend B.**
2. **Cut-throughs: companion advice or a condition of Situational?** A: advice (current). B: Situational only with walk and bike links at about 330 ft spacing, as in Portland. **Recommend B**, worded as the condition for using the pattern.
