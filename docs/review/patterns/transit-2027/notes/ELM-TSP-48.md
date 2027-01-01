# ELM-TSP-48 Transit Signal Priority

## Figures
- Yellow, red clearance, pedestrian change never shortened; walk not below 4I.06 minimum (7 s in most cases): MUTCD 4F.20, 4I.06. 3.5 ft/s: 4I.06.
- King County 25-34% signal delay, 5.5-8% travel time; Boston 10 s, Cambridge 35 s: CTPS guidebook.
- Delay down up to 23%, trips +2.5% in congested AM peak (field); near-side stops +2.85% delay (simulation): VTRC 06-CR6 summary.
- Queue jump 5 s to 1 min; two sites, general traffic +10 to 18 s: Queensland guide pp. 12-13.
- Florida 41 corridors, 12% fewer crashes: CMF study 662 abstract.
- Conditional priority: Anderson and Daganzo preprint (models).
- 11 ft lane = about 3 s: arithmetic from 3.5 ft/s.

## Not read in full / not confirmed
- USDOT TSP Handbook (2005): government copy refused the fetch; not used. NACTO queue jump page not opened. Kimpel: abstract only. Diab and El-Geneidy 2012 not opened.

## Calls for Kevin
- Walk phase never shortened at all (MUTCD allows down to its minimum): walking first.
- Start at 10 s maximum extension or truncation, no two grants in a row: Boston's figure; the rest is Commonway's judgment.
- Conditional (late buses) in mixed traffic; may be unconditional in own lanes or tracks.
- Queue jumps only from an existing lane, never new pavement: added lanes are a cost.
- Near-side stop before a signal (Collector Transit): request waits until doors close.

## Drawing inputs
- Views: plan with a bus approaching, plus a signal time bar showing normal, green extension, early green, with the walk phase the same width in all three.
- Facets: strategy = green extension / early green / queue jump. commonway beside a typical poor version (queue jump added by widening, longer crossing).
- Dimensions: 11 ft lanes (decided), 10 s cap (Commonway), stop far side (sourced preference).

## Picture idea
A bus clearing a green light with people still finishing a crosswalk safely and no cars turning into them; wrong: a widened multi-lane junction or a bus running a red.
