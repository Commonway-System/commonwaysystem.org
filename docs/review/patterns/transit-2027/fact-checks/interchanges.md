# Fact-check: interchanges

Checked 2027-01-01. "PDF p." is the PDF page. Counts are of separate sourced claims and are approximate.

| Page | Checked | Confirmed | Corrected | Could not reach |
| --- | --- | --- | --- | --- |
| Freeway-to-Freeway Interchange | 68 | 51 | 6 | 11 |
| Grade-Separated Interchange (changed lines only) | 24 | 18 | 3 | 3 |

**Could not reach.** TxDOT (www.txdot.gov) refuses plain downloads with a 403, and its older manual site did not answer. So every Texas figure stays as the writer read it: the cloverleaf "usually no longer preferred", collector roads, turbine levels, three-leg shapes hard to extend, land for direct ramps, and the diverging diamond curves and angle (the 40 degrees is also in FHWA-HRT-09-060, PDF p. 245, now cited beside it). The Dallas six lanes and spring 2025 date are also TxDOT only; the diamond and its two cross streets were confirmed in the 2017 federal environmental finding (keepitmovingdallas.com). NACTO was not opened (bot wall).

## Freeway-to-Freeway Interchange
1. Land, cloverleaf. Old: South Carolina's 80 acres given to the plain cloverleaf, 90 acres of our own to the one with collector roads. New: plain about 75 (our drawing, 76); with collector roads 80 (South Carolina) to 90 (our drawing). Source: page 10.2-20, item 3, headed "Full Cloverleaf Interchanges with C-D roads".
2. Louisiana. Old: most crashes at four cloverleafs were in the weaving stretch. New: at the two without collector roads; at the two with them, most were near frontage roads. Source: PDF p. 95 (the abstract on p. 6 lumps them together).
3. The 56% rise. Old: no setting given. New: the study was of places where freeways meet big streets, not other freeways. Source: Table 8 and its reference 6, "Rehabilitation of Existing Freeway-Arterial Highway Interchanges", PDF pp. 13 and 14.
4. Loops with collector roads, 0.69. Added: this rate includes crashes on the collector roads. Source: Table 5, note b, PDF p. 10. All five rates were recomputed from Table 4 where possible: direct 0.67, loops without 0.83, trumpet 0.85 and left side 1.91 match. Without the collector road crashes, loops with them come to 0.39.
5. Directional T. Old: 3 levels. New: 2 or 3, since three separate bridges need not stack. Source: page 10.2-14 ("two or more structures or one three-level structure").
6. Delft slides. Old: slides 41 to 44. New: 38 to 44; the cloverleaf is on 39 and the turbine on 40. Slide 39 also calls the cloverleaf the smallest and cheapest shape, with one bridge, and slide 38 says to leave and join on the right.

Smaller: California's "usually the cheapest" now says with collector roads (500-8); Washington, DC is a study, not a plan; Toronto's "bike lanes" is "bike lanes or paths"; the no-crossing rule at free-flowing ramps is labeled the Commonway System's own; Virginia's pages start at PDF p. 6.

**Length.** 1,341 words to 1,203 by lint.py, which also counts the shapes table and the link lists; the prose alone is under 1,100. Toronto and Dallas details moved into the guidance table. Dropped as repeats: bridge counts in the shape list (they are in the table), and a second link to Wildlife Crossing.

**Geometry.** Checked against Caltrans Figure 502.3 and SCDOT Figures 10.2-I and 10.2-J, and by computing every ramp crossing from the point lists in the notes. Correct: which shapes serve three or four directions, every left-turn route for right-hand traffic, clockwise loops, no weaving with loops in opposite corners, 5 crossing points on the stack, 17 on the turbine, 1 bridge on the trumpet, 3 crossings on the T.

**For the drawing.** In `notes/INT-FFI-18.md`, the directional T's right-turn ramps start on the wrong side of the left-turn ramps, so they cross at about (97, 1333) and (-97, 1333). That is two crossings that should not exist. Start the right turns further out. The notes also credit South Carolina's 80 acres to the plain cloverleaf; see correction 1.

## Grade-Separated Interchange
1. Partial cloverleaf type B. Old: 3% more crashes. New: no clear difference in all crashes. Source: NCDOT draft, PDF p. 38 (significant only for fatal and injury crashes).
2. Types A, B and AB. Old: crashes "with an injury". New: fatal and injury crashes. Source: PDF pp. 37 and 38.
3. Diverging diamond path. Old: "down the middle between walls". New: "down the middle". Source: FHWA-HRT-09-060, PDF p. 258, mentions no walls in the text.

References: 21 now names Sections 10.2.5, 10.2.6 and 10.2.10, which the new text uses; 19 adds PDF p. 37; 20 runs to PDF p. 258. SCDOT's Figure 10.2-I(b) is drawn mirrored (traffic on the left), so type B should not be traced from it; the notes' version is right.
