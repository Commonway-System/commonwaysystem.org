# Featured image sources and method

Line drawings for Pattern and Retrofit pages, started 2026.12.31. The 64 drawings made before that have no recorded photo source.

The color scenes for media items are separate: `docs/review/media-illustrations/README.md`.

## Method

1. Find a real eye-level photo that is CC0, public domain or CC BY. Skip ShareAlike. Wikimedia Commons category listings work well; its search is often too busy. Openverse allows 10 searches a day without an account. Fetch from Wikimedia one request at a time, a few seconds apart, and honor its retry-after. Only one agent should use it at a time: on 2027.01.01 three at once were all refused.
2. Send the photo and a prompt to Google's image API (`gemini-nano-banana-3`, 16:9, 2K). The key is `GEMINI_API_KEY` in `.env`. The script is `scripts/gen-image.mjs`. A picture costs about 6 to 9 cents. Don't automate the Gemini website: Google's terms and its robots.txt rule that out.
3. The prompt says: clean, solid outlines only, no shading, no words, complete faces, traffic drives on the right. Then it lists the street from one side to the other, using the page's own numbers, and what to leave out.
4. Check the drawing against the page. Common mistakes: vehicles on the wrong side of the center line, bike symbols in car lanes, crossings that should be raised drawn flat.
5. Keep the photo's own viewpoint and layout. Kevin rejected four highway layouts on 2026.12.31 that the image tool had made up from photos of other roads: curves, turn lanes and tapers were lost.
   Where no usable photo exists, build a simple 3D model of the layout from our own street config (`src/lib/data/street-configs/`), pick a viewpoint that isn't copied from anyone's picture, and have the API trace the model. Then check every car's direction; the tool often turns distant cars around.
6. Crop and resize to 1408 x 768, save in `static/patterns/`, set `image:`, run `pnpm run thumbs`.

## Sources

| Page | Photo | By | License |
| --- | --- | --- | --- |
| Bench (ELM-BCH-31) | [Southern bench by sidewalk, World War Memorial Park, Southbridge, Massachusetts](https://commons.wikimedia.org/wiki/File:Southern_bench_by_sidewalk,_World_War_Memorial_Park,_Southbridge,_Massachusetts.jpg) | Peter Cooper Jr. | CC0 |
| Default Local (LOC-DEF-01) | [Street Cars](https://stocksnap.io/photo/street-cars-4427B3DDBC) | Jay Mantri | CC0 |
| Default Collector (COL-DEF-01) | [Grays Inn Road](https://www.flickr.com/photos/99923531@N00/54717643717) | Camden Cyclists | CC0 |
| Collector Transit (COL-CTR-05) | [SF Separated bike lane & floating bus stop](https://www.flickr.com/photos/170736665@N05/52018769432) | ITDP_US | CC BY 2.0, credited on the page |
| Industrial Collector (COL-IND-03) | [Freightliner truck, Los Angeles, 2007](https://commons.wikimedia.org/wiki/File:FREIGHTLINER_TRUCK_AUGUST_29_2007_LOS_ANGELES_PATRICE_RAUNET_HOLLYWOOD.jpg) | Patricie Raunet | Public domain |
| Default Arterial (ART-DEF-01) | [Een verlaten straat, Bestanddeelnr 922-6352](https://commons.wikimedia.org/wiki/File:Een_verlaten_straat_tijdens_de_demontering_van_de_bom,_Bestanddeelnr_922-6352.jpg) | Anefo | CC0 |
| Yield Street (LOC-YLD-07) | [Street Cars](https://stocksnap.io/photo/street-cars-4427B3DDBC) | Jay Mantri | CC0 |
| Local Transit (LOC-LTR-10) | [Residential Shared Street, Seattle, Image 1](https://www.flickr.com/photos/44212779@N08/55251491011) | DRCOG | Public domain |
| Bicycle Boulevard (LOC-BBG-12) | [Residential Shared Street, Seattle, Image 2](https://www.flickr.com/photos/44212779@N08/55251652358) | DRCOG | Public domain |
| Transit Boarding Island (ELM-TBI-41) | [SF Floating bus stop](https://www.flickr.com/photos/170736665@N05/52018767987) | ITDP | CC BY 2.0, credited on the page |
| Downtown Thoroughfare (COL-DTH-07) | [Downtown Courtenay](https://commons.wikimedia.org/wiki/File:Downtown_Courtenay.jpg) | Fred1391 | Public domain |
| One-Way Street (ART-OWS-06) | [Downtown Vernon](https://commons.wikimedia.org/wiki/File:Downtown_Vernon.JPG) | Nurmsook | Public domain |
| Bike Highway (COL-BHG-04) | [Radschnellweg RS1, Gelsenkirchen](https://commons.wikimedia.org/wiki/File:Radschnellweg_RS1_Gelsenkirchen_Landschaftspark_Mechtenberg.jpg) | Gmbo 2013 | CC0 |
| Bioswale (ELM-BIO-19) | [GrangeBioret sept2009 ConcFlume3](https://commons.wikimedia.org/wiki/File:GrangeBioret_sept2009_ConcFlume3.jpg) | Aaron Volkening | CC BY 2.0, credited on the page |
| Curb Extension (ELM-CBE-02) | [Takaka, Golden Bay](https://commons.wikimedia.org/wiki/File:Takaka,_Golden_Bay_Not_So_Sunny_Today.jpg) | Ingolfson | Public domain |
| Detectable Warning Surface (ELM-DWS-10) | [Accessible Cross](https://commons.wikimedia.org/wiki/File:Accessible_Cross.JPG) | Eddau | Public domain |
| Drinking Fountain (ELM-DRF-33) | [Drinking fountain near Rehoboth Beach Patrol](https://commons.wikimedia.org/wiki/File:Drinking_fountain_near_Rehoboth_Beach_Patrol.jpg) | Gather24 | CC0 |
| Crash Cushion / End Terminal (ELM-CCT-24) | [FitchBarrels2008](https://commons.wikimedia.org/wiki/File:FitchBarrels2008.jpg) | Verne Equinox | CC BY 3.0, credited on the page |
| Pervious Pavement (ELM-PVP-22) | [MKE-GreenAlley Southlawn 16](https://commons.wikimedia.org/wiki/File:MKE-GreenAlley_Southlawn_16.jpg) | Aaron Volkening | CC BY 2.0, credited on the page |
| Traffic Barrier (ELM-TRB-23) | [Cabot Trail and guardrail](https://commons.wikimedia.org/wiki/File:Cabot_Trail_and_guardrail_below_wooded_hills_near_the_Grande_Falaise_picnic_area,_Cape_Breton_Highlands_National_Park,_Nova_Scotia.jpg) | Z3lvs | CC0 |
| Bollard (ELM-BOL-25) | [Sherborne Lane bollard](https://commons.wikimedia.org/wiki/File:Sherborne_Lane._A_boring_photo_of_a_boring_bollard_but...jpg) | Maggie Jones | Public domain |
| RRFB (ELM-RRF-17) | [Pedestrian crossing and hubcap](https://commons.wikimedia.org/wiki/File:Pedestrian_crossing_and_hubcap_%2829126356561%29.jpg) | dankeck | CC0 |
| Warning Sign (ELM-WNS-12) | [Road photo from July 29, 2006 33](https://commons.wikimedia.org/wiki/File:Road_photo_from_July_29,_2006_33.jpg) | NE2 | CC0 |
| Pedestrian Signal (ELM-PDS-15) | [Traffic lights in Rotterdam 2014 02](https://commons.wikimedia.org/wiki/File:Traffic_lights_in_Rotterdam_2014_02.jpg) | flightlog | CC BY 2.0, credited on the page |
| Regulatory Sign (ELM-RGS-11) | [Bioswale (38067590806)](https://commons.wikimedia.org/wiki/File:Bioswale_%2838067590806%29.jpg) | Eric Fischer | CC BY 2.0, credited on the page |
| Bike-Share Station (FAC-BSS-09) | [3rd & H St NW Bikeshare Station](https://commons.wikimedia.org/wiki/File:3rd_%26_H_St_NW_Bikeshare_Station_%2813487658835%29.jpg) | Euan Fisk | CC BY 2.0, credited on the page |
| Park-and-Ride (FAC-PNR-06) | [Tambelin Railway Station](https://commons.wikimedia.org/wiki/File:Tambelin_Railway_Station,_Evanston_Gardens_20260430-090608.jpg) | RegionVisitor90 | CC0 |
| Parking Garage (FAC-PGS-05) | [Main Street Parking Garage SM 3122 01](https://commons.wikimedia.org/wiki/File:Main_Street_Parking_Garage_SM_3122_01.JPG) | Pedro Xing | CC0 |
| Secure Bike Parking (FAC-SBP-10) | [BART El Cerrito Plaza eLockers](https://commons.wikimedia.org/wiki/File:BART_El_Cerrtio_Plaza_eLockers.jpg) | Bryce Nesbitt | Public domain |
| Surface Parking Lot (FAC-SPL-04) | [De compras](https://commons.wikimedia.org/wiki/File:De_compras_-_panoramio.jpg) | Gervacio Rosales | CC BY 3.0, credited on the page |
| Transit Hub (FAC-THS-03) | [Rosa Parks Transportation Center in Fort Myers](https://commons.wikimedia.org/wiki/File:Rosa_Parks_Transportation_Center_in_Fort_Myers.jpg) | Mx. Granger | CC0 |
| Transit Platform (FAC-TPL-02) | [Phoenix Exterior 0550.2009](https://commons.wikimedia.org/wiki/File:Phoenix_Exterior_0550.2009.jpg) | KINKISHARYO | CC BY 2.0, credited on the page |
| Transit Shelter (FAC-TSH-01) | [CARTA bus stop, October 2025](https://commons.wikimedia.org/wiki/File:CARTA_bus_stop_-_October_2025_-_Sarah_Stierch.jpg) | Missvain | CC0 |
| Plaza / Parklet (FAC-PLZ-07) | [MacKenzie Avenue, Revelstoke](https://commons.wikimedia.org/wiki/File:MacKenzie_Avenue,_Revelstoke,_British_Columbia.jpg) | Publichall | CC BY 4.0, credited on the page |
| Guide Sign (ELM-GDS-13) | [Wegweiserschilder, Bad Reichenhall](https://commons.wikimedia.org/wiki/File:GER_%E2%80%94_BY_%E2%80%94_OBB_%E2%80%94_Lkr._BGL_%E2%80%94_Bad_Reichenhall_%E2%80%94_Kurstrasse_%28Wegweiserschilder%29_%E2%80%94_Mattes_2022-04-16.jpg) | Mattes | CC BY 2.0 DE, credited on the page |
| Pedestrian-Scale Lighting (ELM-PSL-27) | [Armstrong Park New Orleans scan 1991](https://commons.wikimedia.org/wiki/File:Armstrong_Park_New_Orleans_scan_1991.jpg) | Infrogmation of New Orleans | CC BY 2.0, credited on the page |
| Trash and Recycling Receptacle (ELM-TRR-32) | [Historic Red Deer Alberta street cafe](https://commons.wikimedia.org/wiki/File:Historic_Red_Deer_Alberta_street_cafe_photo_by_Kevin_M_Klerks_June_7_2013_%2834%29_%288983300841%29.jpg) | Kevin M Klerks | CC BY 2.0, credited on the page |
| Bicycle Signal (ELM-BCS-16) | [Dunsmuir Separated Bike Lanes 104](https://commons.wikimedia.org/wiki/File:Dunsmuir_Separated_Bike_Lanes_104.jpg) | Paul Krueger | CC BY 2.0, credited on the page |
| Street Light (ELM-STL-26) | [Broadway Station Burlingame 3156 15](https://commons.wikimedia.org/wiki/File:Broadway_Station_Burlingame_3156_15.JPG) | Pedro Xing | CC0 |
| Signal (INT-SIG-03) | [Tunney's protected intersection](https://commons.wikimedia.org/wiki/File:Tunney%27s_protected_intersection.jpg) | Lynxano | CC BY 4.0, credited on the page |
| Stop / Yield (INT-SYD-05) | [Merchants National Bank](https://www.flickr.com/photos/dankeck/49529488748/) | Dan Keck | CC0 |
| Uncontrolled (INT-UNC-07) | [Junction=uncontrolled](https://commons.wikimedia.org/wiki/File:Junction%3Duncontrolled.jpg) | Aaron Muir Hamilton | CC0 |
| Driveway / Curb Cut (INT-DCC-09) | [House Home](https://stocksnap.io/photo/house-home-L9VZ6SOGBB) | Binyamin Mellish | CC0 |
| Midblock Pedestrian Crossing (INT-MPC-08) | [Raised Pedestrian Crossing, In Hahei](https://commons.wikimedia.org/wiki/File:Raised_Pedestrian_Crossing,_In_Hahei.jpg) | Ingolfson | Public domain |
| Railroad Grade Crossing (INT-RGC-15) | [16th Street Station Sacramento 3978 03](https://commons.wikimedia.org/wiki/File:16th_Street_Station_Sacramento_3978_03.JPG) | Pedro Xing | CC0 |
| Grade-Separated Walk and Bike Crossing (INT-GSW-16) | [Fietstunnel Zuidwalweg-Haulewei](https://commons.wikimedia.org/wiki/File:Fietstunnel_Zuidwalweg-Haulewei.jpg) | Roepers | CC BY 4.0, credited on the page |
| Walk and Bike Overpass (INT-OVP-17) | [E Oglethorpe Blvd WB at pedestrian bridge overpass](https://commons.wikimedia.org/wiki/File:E_Oglethorpe_Blvd_WB_at_pedestrian_bridge_overpass.jpg) | Mjrmtg | CC BY 4.0, credited on the page |
| Median U-Turn (INT-MUT-12) | [Figure 1, FHWA-HRT-09-057](https://www.fhwa.dot.gov/publications/research/safety/09057/) | FHWA, photographer not named | Not stated. The full report (FHWA-HRT-09-060) says "No restrictions"; credited on the page |
| Grade-Separated Interchange (INT-GSI-10) | None: our own 3D model of the Pattern viewer plan | Commonway | Our own |
| Restricted Crossing U-Turn (INT-RCU-13) | None: our own 3D model of the Pattern viewer plan | Commonway | Our own |
| Displaced Left-Turn (INT-DLT-14) | None: our own 3D model of the Pattern viewer plan | Commonway | Our own |
| Default Freeway (FRE-DEF-01) | [Interstate 80, NARA 547294](https://commons.wikimedia.org/wiki/File:INTERSTATE_80_-_NARA_-_547294.jpg) | Charles O'Rear | Public domain |
| Beltway / Ring Road (FRE-BLT-03) | [Road Highway](https://stocksnap.io/photo/road-highway-3WOXQHTXAF) | Sergei Gussev | CC0 |
| Expressway (FRE-EXP-02) | [SB US129 GA11 at GA520 US82, Berrien County, Georgia](https://commons.wikimedia.org/wiki/File:SB_US129_GA11_at_GA520_US82_intersection,_Berrien_County_dashcam.jpg) | Michael Rivera | CC BY 4.0, credited on the page |
| Freeway-scale Transit (FRE-FTR-04) | [Passengers boarding Sounder train](https://commons.wikimedia.org/wiki/File:Passengers_boarding_Sounder_train_at_Auburn_Station_%289068007549%29.jpg) (the title says Auburn Station, but the sign in the photo says Kent) | Sound Transit Special Selection | CC BY 2.0, credited on the page |
| Character Transect (CDR-CTR-03) | None: our own 3D model | Commonway | Our own |
| Density Step-Down / Step-Up (CDR-DSD-01) | [Greenwood, BC](https://commons.wikimedia.org/wiki/File:Greenwood,_BC_20260914_105937.jpg) (the bike lanes, narrower street and open country past the town are invented) | MuzikMachine | CC BY 4.0, credited on the page |
| Four-to-three lane road diet (RFT-CDR-01) | [Grand Boulevard at Manito](https://commons.wikimedia.org/wiki/File:GrandBoulevardAtManito.jpg) | T85cr1ft19m1n | CC0 |
| Five-plus lane reallocation (RFT-CDR-02) | None: our own 3D model | Commonway | Our own |
| Lane diet (RFT-CDR-03) | [Sidewalk and road after rain](https://commons.wikimedia.org/wiki/File:Sidewalk_and_road_after_rain.jpg) | Julia Butler | CC BY 3.0, credited on the page |
| One-way to two-way conversion (RFT-CDR-04) | [Bisbee, Arizona main street](https://commons.wikimedia.org/wiki/File:Bisbee,_Arizona_mainstreet.jpg) | Chad Johnson | CC BY 2.0, credited on the page |
| Parking-lane reallocation (RFT-CDR-05) | [Band performing in a parklet in Oakland, California](https://commons.wikimedia.org/wiki/File:Band_performing_in_a_parklet_in_Oakland,_California.jpg) | Jno.skinner | CC0 |
| Transit priority lane retrofit (RFT-CDR-06) | [New bus lanes on 149 St](https://commons.wikimedia.org/wiki/File:MTA_and_NYCDOT_Announce_2.7_Miles_of_New_Bus_Lanes_on_149_St_%2850442241602%29.jpg) | Metropolitan Transportation Authority of the State of New York | CC BY 2.0, credited on the page |
| Protected bike lane via lane-width reallocation (RFT-CDR-07) | [15th St buffered contraflow bike lane](https://commons.wikimedia.org/wiki/File:15th_St_buffered_contraflow_bike_lane_%285081595832%29.jpg) (the yellow posts became a concrete curb) | Payton Chung | CC BY 2.0, credited on the page |
| Protected bike lane via lane removal (RFT-CDR-08) | [Bicycle Lane, Evanston, Illinois](https://commons.wikimedia.org/wiki/File:20130818_23_Bicycle_Lane,_Evanston,_Illinois.jpg) | David Wilson | CC BY 2.0, credited on the page |
| Protected bike lane via parking reduction (RFT-CDR-09) | [Main Street, Northampton MA](https://commons.wikimedia.org/wiki/File:Main_Street,_Northampton_MA.jpg) | John Phelan | CC BY 4.0, credited on the page |
| Depaving / pavement-to-gravel conversion (RFT-CDR-10) | [USDA photo 20170917-RD-PJK-5981](https://commons.wikimedia.org/wiki/File:20170917-RD-PJK-5981_TONED_%2837345714385%29.jpg) | Preston Keres, USDA | Public domain |
| 2+1 road with cable median barrier (RFT-CDR-11) | [E20 2+1 west of Skara](https://commons.wikimedia.org/wiki/File:E20_2plus1_west_of_Skara.jpg) (a Swedish road; two lower barrier cables were added by hand) | Joel Torsson (Leojth) | Public domain |
| Bridge deck reallocation (RFT-CDR-12) | [Fog by Roberto Clemente Bridge](https://commons.wikimedia.org/wiki/File:Fog_by_Roberto_Clemente_Bridge_%283392504364%29.jpg) | daveynin | CC BY 2.0, credited on the page |
| Bridge replacement cross-section (RFT-CDR-13) | [MAX Orange Line Opening Day](https://commons.wikimedia.org/wiki/File:MAX_Orange_Line_Opening_Day_%2821257782990%29.jpg) | TriMet | CC BY 2.0, credited on the page |
| Signal-to-roundabout conversion (RFT-INT-01) | None: our own 3D model of the Pattern viewer plan | Commonway | Our own |
| Median U-Turn (MUT) retrofit (RFT-INT-02) | [EB US 84 dashcam, Thomas County](https://commons.wikimedia.org/wiki/File:EB_US_84_Crossroad_Roy_Hallman_Road_Hallman_Circle,_Thomas_County_dashcam.jpg) | Michael Rivera | CC BY 4.0, credited on the page |
| Restricted Crossing U-Turn (RCUT) retrofit (RFT-INT-03) | None: our own 3D model of the Pattern viewer plan | Commonway | Our own |
| Displaced Left-Turn (DLT) retrofit (RFT-INT-04) | None: our own 3D model of the Pattern viewer plan | Commonway | Our own |
| Modal filtering / Low Traffic Neighborhood (RFT-NET-01) | [LTN trial of a modal filter, Kingston upon Thames](https://commons.wikimedia.org/wiki/File:Low_Traffic_Neighbourhood_%28LTN%29_trial_of_a_modal_filter_in_the_London_Borough_of_Kingston_upon_Thames.jpg) (the London street became an American one) | Jack Fifield | CC BY 2.0, credited on the page |
| Superblock (RFT-NET-02) | [Modal filter at Boeckhstrasse, Berlin](https://commons.wikimedia.org/wiki/File:Modal_filter_at_Boeckhstrasse_Graefestrasse_intersection_Kreuzberg_Berlin_looking_west.jpg) (Berlin: the Barcelona superblock photos found were all ShareAlike; tables and children added) | RobbieIanMorrison | CC BY 4.0, credited on the page |
| Barrier crossing / network reconnection (RFT-NET-03) | [City Park flooded underpass, New Orleans](https://commons.wikimedia.org/wiki/File:CityPark25Jan06FloodedUnderpass.jpg) (houses and path added) | Infrogmation of New Orleans | CC BY 2.5, credited on the page |
| Freeway cap (RFT-NET-04) | [I-5 Olive Way overpass, Seattle](https://commons.wikimedia.org/wiki/File:I-5_olive_wy_overpass_-_panoramio.jpg) (the park on top was added) | Craig Mcintosh | CC BY 3.0, credited on the page |
| Freeway removal (RFT-NET-05) | [Muni 1053 at the Ferry Building](https://commons.wikimedia.org/wiki/File:Muni_1053_at_the_Ferry_Building,_September_2010.jpg) (bike lanes added, clock tower moved into view) | William Redmond | CC BY 3.0, credited on the page |
| Roundabout (INT-RAB-01) | [Adams Roundabout, Massachusetts](https://commons.wikimedia.org/wiki/File:Adams_Roundabout,_July_12,_2016_%2827651533054%29.jpg) (raised crossing and bike path added; listed as public domain under the PD-MAGov tag) | MassDOT | Public domain |
| Protected Bike Lane (ELM-PBL-37) | [Dunwoody bike path, Minneapolis](https://commons.wikimedia.org/wiki/File:Dunwoody_bike_path.jpg) (mirrored; two-way path made one-way, planted divider added) | Taylor Dahlin | CC BY 4.0, credited on the page |
| Frontage / Service Road (LOC-FSR-04) | [Ocean Parkway, Brooklyn](https://commons.wikimedia.org/wiki/File:2011-05-05_Ocean_Pkwy_005_%285691009729%29.jpg) (side street opened up, planted strip added) | Violette79 | CC BY 2.0, credited on the page |
| Cul-de-sac (LOC-CDS-03) | None: our own 3D model of the Pattern viewer plan (the circle) | Commonway | Our own |
| Shared-Use Path (LOC-SUP-13) | [Rutgers University walkway](https://commons.wikimedia.org/wiki/File:Rutgers_University_view_walkway_College_campus.JPG) (houses added) | Tomwsulcer | CC0 |
| Multi-Use Trail / Greenway (COL-MUT-06) | [Katy Trail, Missouri](https://commons.wikimedia.org/wiki/File:Katy_Trail_Fall_Colors_Tram_Tour_-_030.jpg) (gravel made pavement, railroad bridge added) | mostateparks | Public domain |
| Boulevard (ART-BLV-02) | [Grand Concourse, the Bronx](https://commons.wikimedia.org/wiki/File:Grand_Concourse_197_jeh.JPG) (one lane each way in the center, side lanes and bike lanes added) | Jim.henderson | Public domain |
| Metro Line (TRN-MET-01) | None: our own 3D model of the viaduct street in the Pattern viewer | Commonway | Our own |
| Metro Station (FAC-MST-11) | [Metro Norreport 20170109](https://www.flickr.com/photo.gne?id=31832360250) (stairs, glass elevator, skylights and a wheelchair user added; the page links CC BY 2.0, though its text says CC BY 3.0) | Jenny Andersson, News Øresund | CC BY 2.0, credited on the page |
| Intercity and High-Speed Rail (TRN-IHR-02) | None: our own 3D model of the raised line and path | Commonway | Our own |
| Intercity Train Station (FAC-ITS-12) | None: our own 3D model of the city station's side platform | Commonway | Our own |
| Freight Railroad (TRN-FRR-03) | None: our own 3D model of the Pattern viewer plan | Commonway | Our own |
| Intercity Bus Station (FAC-IBS-14) | [Wheelchair Ramp Express Bus Demo](https://www.flickr.com/photos/mtaphotos/28010255297) (a New York street; the waiting room, roof, bays and train station were added) | Marc A. Hermann, MTA New York City Transit | CC BY 2.0, credited on the page |
| On-Demand and Disability Transit (TRN-ODT-07) | None: our own 3D model of the pick-up point | Commonway | Our own |
| Bus Lane (ELM-BSL-47) | None: our own 3D model of the curb lane street in the Pattern viewer | Commonway | Our own |
| Ferry Route (TRN-FER-04) | None: our own 3D model of the landing, gangway and bus stop | Commonway | Our own |
| Ferry Terminal (FAC-FTM-13) | None: our own 3D model of the floating dock and waterfront | Commonway | Our own |
| Urban Cable Car (TRN-UCC-05) | None: our own 3D model of the station, river and hill | Commonway | Our own |
| Funicular (TRN-FUN-06) | None: our own 3D model of the two-track incline and stairs beside it | Commonway | Our own |
| Hillside Stairs and Public Elevators (FAC-HSE-15) | None: our own 3D model of the stairs, elevator and walkway | Commonway | Our own |
| Freeway-to-Freeway Interchange (INT-FFI-18) | None: our own 3D model of the turbine in the page's map (two merge lines tidied by hand) | Commonway | Our own |
| Wildlife Crossing (INT-WLX-19) | [Banff Wildlife Overpass](https://www.flickr.com/photos/184829900@N06/48963997161/) (trees, deer and roadside fence added; the bridge fence raised by hand) | Christopher Eugene Lee | Public Domain Mark 1.0 |
| Safer crossing upgrade (RFT-INT-05) | No photo: a simple 3D model built from `src/lib/data/street-configs/rft-int-05.ts` (method, step 5), with our own `int-mpc-08-midblock-crossing.png` as a style reference only | Commonway System | Our own |
| Airport Access (FAC-APA-21) | None: our own 3D model of the terminal door, bus stop and train station | Commonway | Our own |
| Loading Zone (FAC-LDZ-16) | None: our own 3D model of the Pattern viewer plan (no bike lane) | Commonway | Our own |
| Pick-Up and Drop-Off Zone (FAC-PDZ-18) | None: our own 3D model of the Pattern viewer plan (no bike lane) | Commonway | Our own |
| Neighborhood Delivery Hub (FAC-NDH-17) | None: our own 3D model of the Pattern viewer plan (indoors) | Commonway | Our own |
| Shared Vehicle Parking (FAC-SVP-19) | None: our own 3D model of the Pattern viewer plan (former car space) | Commonway | Our own |
| Electric Vehicle Charging (FAC-EVC-20) | None: our own 3D model of the Pattern viewer plan (off the street) | Commonway | Our own |
| Transit Signal Priority (ELM-TSP-48) | None: our own 3D model of the Pattern viewer layout, simplified (the corner, bus stop and crossings) | Commonway | Our own |
| Work Zone Walking and Biking Route (ELM-WZR-49) | None: our own 3D model of the Pattern viewer plan (covered walkway) | Commonway | Our own |

Stormwater Planter (ELM-FTP-20) uses the older `elm-bio-19-bioswale.png`, which was first made for Bioswale but shows a walled planter with a low fence. Replaced drawings stay in `static/patterns/`; the new files end in `-2`.

Signs stay wordless, except the word STOP on a stop sign (Regulatory Sign, Stop / Yield), which Kevin approved on 2026.12.31.

Retrofit pictures always show the finished street, never the "before" or the paint-and-posts first step, since the viewer above already draws both. The photo sets the viewpoint and setting; the street itself is changed to match the finished version in `street-configs/rft-*.ts`.

## Highway layouts: what to know

No openly licensed photo of these four was found on 2026.12.31 (Wikimedia Commons, Flickr, StockSnap). Earlier drafts traced pictures from Indiana DOT and Wisconsin DOT, whose sites say "All rights reserved". Kevin chose not to ask for permission, so those drafts were dropped and three layouts were drawn from our own plans. Don't reuse the old drafts.

Distances along the roads are shortened. The Restricted Crossing U-Turn picture leaves out the walk and bike underpass, and the Displaced Left-Turn picture leaves out the corner islands at the main intersection.

## Scenes in Guide diagrams

`node scripts/color-scene.mjs <pattern image name>` colors an approved line drawing from `static/patterns/` in the Design Speed picture's style and writes `static/diagrams/scene-<name>.jpg` plus thumbs (6 to 9 cents each). The source photo and license are the pattern image's own, above. Compare each result with its source before using it: the model has added lane lines, a tree branch and greenery that weren't there. To redo one, delete it first. `node scripts/qa/diagram-shots.mjs <out dir> <pages>` photographs every diagram on a page at 1280 and 375 and reports overflow and broken images.

**Opening pictures on Guide pages** (`static/diagrams/opening-<page>.jpg`): invented scenes made with `scripts/gen-image.mjs` from the prompts in `docs/review/guide-2027/openings/` (corrections included), with an approved street scene as the style reference, then resized to 1408 x 792 and cropped at the top to 1408 x 710. Our own. `node scripts/opening-image.mjs <draft> <slug>` does the resizing. How to Read a Pattern, How to Read a Retrofit Strategy and Pattern IDs use real screenshots instead: `node scripts/opening-part-shots.mjs <base url>`, rerun when those parts change, then check the marks. Check which way traffic and ramps run: the first freeway had cars leaving on what should have been an on-ramp.

**Pictures inside the button diagrams** (`static/diagrams/tab-*.jpg`): add a prompt to `docs/review/guide-2027/tab-scenes.json` (a second value names an earlier scene to keep the same viewpoint), then `node scripts/tab-scenes.mjs`, which draws only the missing ones and their thumbs. They are invented scenes, not views of real places. Look at each one for driving side, traffic direction, where people bike, and colored paving: bike lanes came out red, which is for Dutch designs only, and painted on the roadway, until the prompt said otherwise.

**Screenshots on the two How to Read pages** (`static/diagrams/part-*.jpg`): `node scripts/part-shots.mjs` retakes them from the dev server. Rerun it when the ID card, viewer, speed card, callouts or References list changes its look.
