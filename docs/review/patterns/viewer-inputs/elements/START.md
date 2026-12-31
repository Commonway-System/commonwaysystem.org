# Element drawings: where to start (written 2026-12-31)

**Superseded 2026-12-31:** Kevin settled the questions below; see `BRIEF.md`. All 46 are drawn. The page list at the end is still the index.

The Elements are the only patterns left without drawings (46 pages, `src/routes/patterns/elements/`). Nothing is built, and Kevin has not chosen this batch or agreed to anything below: it is a first proposal, made from the page titles only. Read the pages first, then ask him as multiple choice with a recommendation, in rounds of up to four.

## Questions Kevin will probably need to settle

1. **Whether Elements are next,** and all at once or in groups (suggested: groups).
2. **What an Element drawing shows:** the thing itself up close with its sizes, the thing in place on a street, or both.
3. **What it is compared with:** the Commonway System beside a typical US version labeled typical, as on Facilities, with others only where a source gives a real layout.
4. **Whether every page needs one.** Some may be served better by their picture.

## What exists to build on

- Side view up close, with a magnified circle for small sizes: `cutaway` (`src/lib/viewer/cutaway/types.ts`). Top down: `site-plan`. In a street: `cross-section` and `plan`. At a corner: `intersection-plan`.
- Many Elements already appear in finished street and junction drawings: search the street configs for the item, strip or feature before drawing anything new. `elementId` on items and features names the Element.
- Method and rules: `../facilities/BRIEF.md`, `../retrofits-last-six/BRIEF.md`, and "Rules for every drawing" in `../retrofits-corridor/BRIEF.md`.

## The pages

| ID | Page | Folder |
|---|---|---|
| ELM-CRB-01 | Curb | `curb` |
| ELM-CBE-02 | Curb Extension | `curb-extension` |
| ELM-CRP-03 | Curb Ramp | `curb-ramp` |
| ELM-CCA-04 | Curb Cut / Driveway Apron | `curb-cut-driveway-apron` |
| ELM-WHS-05 | Wheel Stop | `wheel-stop` |
| ELM-VSC-06 | Vertical Speed Control | `vertical-speed-control` |
| ELM-RMS-07 | Rumble Strip | `rumble-strip` |
| ELM-CRW-08 | Crosswalk | `crosswalk` |
| ELM-PSI-09 | Pedestrian Safety Island / Refuge | `pedestrian-safety-island-refuge` |
| ELM-DWS-10 | Detectable Warning Surface | `detectable-warning-surface` |
| ELM-RGS-11 | Regulatory Sign | `regulatory-sign` |
| ELM-WNS-12 | Warning Sign | `warning-sign` |
| ELM-GDS-13 | Guide Sign | `guide-sign` |
| ELM-TFS-14 | Traffic Signal | `traffic-signal` |
| ELM-PDS-15 | Pedestrian Signal | `pedestrian-signal` |
| ELM-BCS-16 | Bicycle Signal | `bicycle-signal` |
| ELM-RRF-17 | RRFB | `rrfb` |
| ELM-PHB-18 | Pedestrian Hybrid Beacon | `pedestrian-hybrid-beacon` |
| ELM-BIO-19 | Bioswale | `bioswale` |
| ELM-FTP-20 | Stormwater Planter | `flow-through-planter` |
| ELM-PVS-21 | Pervious Strip | `pervious-strip` |
| ELM-PVP-22 | Pervious Pavement | `pervious-pavement` |
| ELM-TRB-23 | Traffic Barrier | `traffic-barrier` |
| ELM-CCT-24 | Crash Cushion / End Terminal | `crash-cushion-end-terminal` |
| ELM-BOL-25 | Bollard | `bollard` |
| ELM-STL-26 | Street Light | `street-light` |
| ELM-PSL-27 | Pedestrian-scale Lighting | `pedestrian-scale-lighting` |
| ELM-STT-28 | Street Tree | `street-tree` |
| ELM-TPT-29 | Tree Pit / Tree Trench | `tree-pit-tree-trench` |
| ELM-LBS-30 | Landscaped Buffer Strip | `landscaped-buffer-strip` |
| ELM-BCH-31 | Bench | `bench` |
| ELM-TRR-32 | Trash / Recycling Receptacle | `trash-recycling-receptacle` |
| ELM-DRF-33 | Drinking Fountain | `drinking-fountain` |
| ELM-CBL-34 | Conventional Bike Lane | `conventional-bike-lane` |
| ELM-BBL-35 | Buffered Bike Lane | `buffered-bike-lane` |
| ELM-ABL-36 | Advisory Bike Lane | `advisory-bike-lane` |
| ELM-PBL-37 | Protected Bike Lane / Cycle Track | `protected-bike-lane-cycle-track` |
| ELM-GPM-38 | Green Pavement / Conflict Marking | `green-pavement-conflict-marking` |
| ELM-SHR-39 | Sharrow | `sharrow` |
| ELM-BPR-40 | Bike Parking / Rack | `bike-parking-rack` |
| ELM-TBI-41 | Transit Boarding Island | `transit-boarding-island` |
| ELM-BKB-42 | Bike Box | `bike-box` |
| ELM-TSQ-43 | Two-Stage Turn Queue Box | `two-stage-turn-queue-box` |
| ELM-MFP-44 | Modal Filter / Point Closure | `modal-filter-point-closure` |
| ELM-MDI-45 | Median Island | `median-island` |
| ELM-NTC-46 | Neighborhood Traffic Circle / Mini-Roundabout | `neighborhood-traffic-circle-mini-roundabout` |
