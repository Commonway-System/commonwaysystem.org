import type { DiagramBar, DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-traffic-calming.jpg',
  alt: 'A neighborhood street with a speed hump in front, curb extensions narrowing a crosswalk, and a planted center circle with a car going around it.',
  prompt: 'What does each tool do?',
  showPrompt: true,
  choices: [
    {
      label: 'The speed hump',
      tag: 'Speed hump',
      pin: [700, 540],
      tagAt: [850, 540],
      marks: ['M240 596H1188L1270 672H160Z', 'M700 575V592'],
      title: 'Drivers take it slowly.',
      text: 'Drivers cross a smooth, 3 in high hump at about 13 to 15 mph.',
      href: '/patterns/elements/vertical-speed-control/',
      link: 'Humps and tables',
    },
    {
      label: 'The center circle',
      tag: 'Center circle',
      pin: [505, 292],
      tagAt: [505, 218],
      marks: ['M574 321a114 38 0 1 0 228 0a114 38 0 1 0 -228 0', 'M540 297L577 310'],
      title: 'Drivers steer around it.',
      text: 'Mini-roundabouts are Recommended. Traffic circles are rated Situational / Discouraged.',
      href: '/patterns/elements/neighborhood-traffic-circle-mini-roundabout/',
      link: 'Both kinds',
    },
    {
      label: 'The curb extension',
      tag: 'Curb extension',
      pin: [1140, 385],
      tagAt: [1140, 311],
      marks: ['M465 355L522 385L515 403L498 432L480 455L420 475L345 440L420 405V385Z', 'M945 355L888 385L895 405L915 435L935 458L992 476L1063 445L992 405V385Z', 'M480 463H930M503 441L480 463L503 485M907 441L930 463L907 485', 'M1106 392L1010 420'],
      title: 'The crossing gets shorter.',
      text: 'A curb extension narrows the crossing and tightens the corner.',
      href: '/patterns/elements/curb-extension/',
      link: 'Curb extensions',
    },
  ],
}

const risk = (mph: number[]): DiagramBar[] =>
  [10, 25, 50, 75, 90].map((chance, i) => ({ label: `Hit at ${mph[i]} mph`, value: chance, display: `${chance}% chance` }))

export const risks: DiagramData = {
  kind: 'pick',
  title: 'Speed and harm to a person walking',
  prompt: 'Pick the outcome',
  max: 100,
  start: 1,
  options: [
    { label: 'Severe injury', title: 'Chance of severe injury', image: '/diagrams/tab-risk-injury.jpg', alt: 'Two paramedics help an older person on a stretcher at a crosswalk.', bars: risk([16, 23, 31, 39, 46]) },
    { label: 'Death', title: 'Chance of death', image: '/diagrams/tab-risk-death.jpg', alt: 'A person stands beside flowers and candles at the edge of a wide road.', bars: risk([23, 32, 42, 50, 58]) },
  ],
  caption: 'Averages from US crashes. Older people are at greater risk at every speed. Figures: see reference 1 below.',
}

export const tools: DiagramData = {
  kind: 'grid',
  title: 'Four of the tools',
  wide: true,
  items: [
    { title: 'Vertical speed control', href: '/patterns/elements/vertical-speed-control/', text: 'Humps, tables, cushions and raised crosswalks.', image: '/diagrams/scene-elm-vsc-06-vertical-speed-control.jpg', alt: 'Three speed cushions in a row across a street of houses.' },
    { title: 'Curb extension', href: '/patterns/elements/curb-extension/', text: 'Narrows the crossing and tightens the corner.', image: '/diagrams/scene-elm-cbe-02-curb-extension.jpg', alt: 'A planted curb juts into a street at a crosswalk where an adult and child wait.' },
    { title: 'Mini-roundabout or traffic circle', href: '/patterns/elements/neighborhood-traffic-circle-mini-roundabout/', text: 'Makes drivers steer around a center island.', image: '/diagrams/scene-elm-ntc-46-neighborhood-traffic-circle-mini-roundabout.jpg', alt: 'A small planted circle in the middle of a neighborhood intersection.' },
    { title: 'Modal filter', href: '/patterns/elements/modal-filter-point-closure/', text: 'Stops through cars. Walking and biking carry on.', image: '/diagrams/scene-rft-net-01-modal-filtering-low-traffic-neighborhood-retrofit.jpg', alt: 'Two planters and a post close a street to cars while people ride bikes through.' },
  ],
}

export const streetTypes: DiagramData = {
  kind: 'pick',
  title: 'Which tools fit which street',
  prompt: 'Pick your kind of street',
  options: [
    { label: 'Local', title: 'Local streets', image: '/diagrams/street-types-local.jpg', alt: 'A narrow street of houses and trees with a raised crosswalk.', href: '/patterns/local-streets/default/', text: 'This is where calming does most of its work.', points: ['On a straight 20 mph street, slowing features come every 200 to 250 ft.', 'The normal hump is a smooth one, 3 in high and 12 to 14 ft long.', 'Raised corners, mini-roundabouts and traffic circles count toward the spacing.'] },
    { label: 'Shared', title: 'Shared streets', image: '/diagrams/scene-loc-lsw-06-living-street-woonerf.jpg', alt: 'A brick-paved street with trees and planting between homes.', href: '/patterns/local-streets/living-street-woonerf/', text: 'A Living Street is designed for 10 mph.', points: ['Features come about every 100 ft.', 'Humps alone won’t do it: drivers cross a 3 in hump at about 13 to 15 mph.'] },
    { label: 'Bus route', title: 'Bus routes', image: '/diagrams/scene-loc-ltr-10-local-transit-2.jpg', alt: 'A bus at a stop on a street of houses.', text: 'No rows of full-width humps.', points: ['Start with a narrower roadway.', 'Then speed cushions and long flat tables with a top at least 24 ft.', 'No study was found showing that cushions alone hold 20 mph on a bus route.'] },
    { label: 'Fire route', title: 'Main fire routes', image: '/diagrams/tab-calm-fire.jpg', alt: 'A fire truck drives over speed cushions with its wheels in the gaps.', href: '/guide/emergencies-weather/', points: ['Speed cushions only if the fire department agrees.', 'No traffic circles.'] },
    { label: 'Collector', title: 'Collectors', image: '/diagrams/street-types-collector.jpg', alt: 'A two-lane street of shops with a bike lane behind a planted strip.', text: 'Narrower lanes, curb extensions and safe crossings do more here than humps.', points: ['Raised crosswalks: 30 mph or less, two or three lanes, under 9,000 vehicles a day. Roundabout legs keep their own rule.', 'Mini-roundabouts go up to 30 mph, with a separate path around the circle for people biking.'] },
    { label: 'Arterial or town edge', title: 'Arterials and town edges', image: '/diagrams/street-types-arterial.jpg', alt: 'A street with one lane each way and a planted median.', text: 'Humps are not the tool.', points: ['Lane width: 10 ft at 30 to 35 mph.', 'Roundabouts and fewer lanes.', 'A gateway where a rural road enters town.'] },
  ],
}
