import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-legal-planning-mechanisms.jpg',
  alt: 'A country road at the edge of a town, with an empty lot staked at its corners, a building set far back behind a lawn, and a strip of graded land left open through a new housing development.',
  prompt: 'How can a town keep land open for later?',
  showPrompt: true,
  choices: [
    {
      label: 'The staked lot',
      tag: 'Option to purchase',
      pin: [230, 575],
      tagAt: [230, 650],
      marks: ['M46 481L281 264H521L412 484Z', 'M230 485V541'],
      title: 'An option to buy it later.',
      text: 'The agency gets the right, but not the duty, to buy a parcel at a price set now.',
      href: '#option-to-purchase',
      link: 'Option to purchase',
    },
    {
      label: 'The deep lawn',
      tag: 'Building setback',
      pin: [700, 575],
      tagAt: [700, 650],
      marks: ['M490 515L577 336H852L918 515Z', 'M700 517V541'],
      title: 'Building kept back.',
      text: 'It leaves room to widen. A 1996 handbook warns courts will likely strike down setbacks used only to save land.',
      href: '#setback-and-building-line-reservation',
      link: 'Setbacks',
    },
    {
      label: 'The open strip',
      tag: 'Developer\u2019s land',
      pin: [1282, 578],
      tagAt: [1282, 653],
      marks: ['M968 214L1030 212L1135 285L1265 405L1392 532H1178L1190 478L1062 312Z', 'M1282 534V544'],
      title: 'A developer sets it aside.',
      text: 'It\u2019s voluntary, sometimes in return for a density transfer, a bonus or another incentive.',
      href: '#voluntary-developer-reservation',
      link: 'Developer reservation',
    },
  ],
}

export const landTools: DiagramData = {
  kind: 'pick',
  title: 'Which land tool fits?',
  prompt: 'What does the town need to do?',
  options: [
    {
      label: 'Map a future street',
      title: 'Official map',
      image: '/diagrams/tab-land-map.jpg',
      alt: 'A teal band marks a future street across farm fields between two parts of a town.',
      text: 'A map adopted by ordinance. It can restrict building that would conflict with the future street.',
      points: [
        'Used early, before there is funding or a design',
      ],
    },
    {
      label: 'Hold one parcel',
      title: 'Option to purchase',
      image: '/diagrams/tab-land-option.jpg',
      alt: 'One empty lot beside a road is marked in teal.',
      text: 'The agency gets the right, but not the duty, to buy later at a price set now.',
      points: [
        'Used when the money is not ready yet',
      ],
    },
    {
      label: 'Name the corridor',
      title: 'Plan corridor designation',
      image: '/diagrams/tab-land-corridor.jpg',
      alt: 'A main road through a town is marked in teal along its whole length.',
      text: 'The adopted comprehensive plan names the corridor as a future priority.',
      points: [
        'Often the first formal step',
      ],
    },
    {
      label: 'Pace new growth',
      title: 'Concurrency ordinance',
      image: '/diagrams/tab-land-concurrency.jpg',
      alt: 'A finished street with a bus stop in front of a building site where work has not started.',
      text: 'Capacity, or another way to handle the added trips, must exist or be committed before new development is approved.',
      points: [
        'Often required or enabled by state growth law',
      ],
    },
    {
      label: 'Get land from a developer',
      title: 'Voluntary developer reservation',
      image: '/diagrams/tab-land-developer.jpg',
      alt: 'A strip marked in teal is left open in front of apartments under construction.',
      text: 'A developer sets land aside, sometimes for a density transfer, a bonus or another incentive.',
      points: [
        'Used when the project comes before the funding',
      ],
    },
    {
      label: 'Keep the owner whole',
      title: 'Density transfer',
      image: '/diagrams/tab-land-density.jpg',
      alt: 'An empty strip marked in teal beside the road, with a taller building behind it on the same land.',
      text: 'Building rights move from the needed strip to the rest of the same parcel.',
      points: [
        'Used for a single parcel',
      ],
    },
    {
      label: 'Keep buildings back',
      title: 'Setback reservation',
      image: '/diagrams/tab-land-setback.jpg',
      alt: 'A strip marked in teal between a road and a row of buildings set back from it.',
      text: 'Zoning or subdivision rules leave room for a future widening or facility.',
      points: [
        'A common rule along corridors with a known need',
      ],
    },
  ],
}

export const policyTools: DiagramData = {
  kind: 'pick',
  title: 'Which policy tool fits?',
  prompt: 'What does the town want to change?',
  options: [
    {
      label: 'Design for everyone',
      title: 'Complete Streets policy',
      image: '/diagrams/street-types-collector.jpg',
      alt: 'A two-lane street of shops with a bike lane behind a planted strip.',
      text: 'A formal commitment to design streets for all users, not cars alone.',
      points: [
        'An ordinance, a department policy or an executive order',
        'An ordinance lasts better than the other two',
      ],
    },
    {
      label: 'Require arterial retrofits',
      title: 'Arterial retrofit ordinance',
      image: '/diagrams/street-types-arterial.jpg',
      alt: 'A street with one lane each way and a planted median.',
      text: 'It makes retrofits mandatory on arterials that meet set criteria.',
      points: [
        'Passed by local or state lawmakers',
      ],
    },
    {
      label: "Change a street's class",
      title: 'Reclassification',
      image: '/diagrams/tab-policy-class.jpg',
      alt: 'A wide road turns into a street with trees, wide sidewalks and people crossing.',
      text: 'A new functional class changes which designs are allowed or required.',
      points: [
        'The state DOT or MPO typically decides',
        'A local government can petition',
      ],
    },
    {
      label: 'Design for the setting',
      title: 'Context classification',
      image: '/diagrams/scene-cdr-dsd-01-density-step-down-step-up.jpg',
      alt: 'A road runs from open country into a town with shops and sidewalks.',
      text: 'Design rules follow the surrounding land use, not only the functional class.',
      points: [
        'Adopted by a state DOT, or adapted locally',
      ],
    },
  ],
}
