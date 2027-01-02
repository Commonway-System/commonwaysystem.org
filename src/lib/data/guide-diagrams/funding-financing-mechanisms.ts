import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-funding-financing-mechanisms.jpg',
  alt: 'A main street with new sidewalks and young trees, a row of shops on one side, a person paying at a parking meter, and a new building going up with a crane.',
  prompt: 'Where could the money come from?',
  showPrompt: true,
  choices: [
    {
      label: 'The shops',
      tag: 'Special assessment',
      pin: [190, 565],
      tagAt: [190, 640],
      marks: ['M8 283L325 302L650 318V352L325 390L8 428Z', 'M190 408V530'],
      title: 'Nearby owners pay a fee.',
      text: 'A special assessment district charges the owners whose properties gain the most from the improvement.',
      href: '#special-assessment-district',
      link: 'Assessment districts',
    },
    {
      label: 'The parking meter',
      tag: 'Parking money',
      pin: [1310, 590],
      tagAt: [1290, 665],
      marks: ['M1038 525a90 140 0 1 0 180 0a90 140 0 1 0 -180 0', 'M1213 554L1279 578'],
      title: 'Parking money stays put.',
      text: 'In a parking benefit district, paid street parking funds local improvements, not the general fund.',
      href: '#parking-benefit-district',
      link: 'Parking districts',
    },
    {
      label: 'The new building',
      tag: 'Impact fee',
      pin: [770, 190],
      tagAt: [770, 265],
      marks: ['M920 82H1058V370H920Z', 'M806 190H916'],
      title: 'New development pays once.',
      text: 'An impact fee funds the public infrastructure that the development\u2019s added demand requires.',
      href: '#development-impact-fee',
      link: 'Impact fees',
    },
  ],
}

export const whoPays: DiagramData = {
  kind: 'pick',
  title: 'Who pays for each funding tool',
  prompt: 'Pick a funding tool',
  options: [
    {
      label: 'Special assessment',
      title: 'Property owners in a district',
      image: '/diagrams/tab-fund-assessment.jpg',
      alt: 'Shop owners at their doors along a rebuilt sidewalk with new trees.',
      text: 'They pay a fee because their properties gain the most from the improvement.',
      points: [
        'Revenue potential: moderate to high',
        'Used for: construction and, in many states, upkeep',
      ],
    },
    {
      label: 'Tax increment financing',
      title: 'Growth in property tax revenue',
      image: '/diagrams/tab-fund-tif.jpg',
      alt: 'New buildings going up beside older ones on a town street.',
      text: 'Only the tax revenue above a fixed baseline goes to the improvement. Owners pay no new direct fee.',
      points: [
        'Revenue potential: high',
        'Used for: typically capital costs',
      ],
    },
    {
      label: 'Impact fee',
      title: 'New development',
      image: '/diagrams/tab-fund-impact.jpg',
      alt: 'A crew builds a street and sidewalk beside new houses under construction.',
      text: 'Developers pay a one-time charge for the added demand their projects create.',
      points: [
        'Revenue potential: rises and falls with the pace of building',
        'Used for: capital costs of specific facilities',
      ],
    },
    {
      label: 'Utility fee',
      title: 'Property owners or renters',
      image: '/diagrams/tab-fund-utility.jpg',
      alt: 'A homeowner picks up the mail while a crew repairs the street behind.',
      text: 'They pay a regular fee, like a utility bill, based on estimated trips.',
      points: [
        'Revenue potential: moderate',
        'Used for: commonly maintenance and operations',
      ],
    },
    {
      label: 'Joint development',
      title: 'A public agency and a private developer',
      image: '/diagrams/tab-fund-joint.jpg',
      alt: 'Apartments under construction beside a light rail station.',
      text: 'They share the cost, and the upside, of building together.',
      points: [
        'Revenue potential: variable',
        'Used for: typically capital costs',
      ],
    },
    {
      label: 'Parking benefit district',
      title: 'People who pay to park on the street',
      image: '/diagrams/tab-fund-parking.jpg',
      alt: 'A person pays a parking meter beside a sidewalk with trees and benches.',
      text: 'The money stays in the same district for local improvements.',
      points: [
        'Revenue potential: moderate',
        'Used for: often streetscape and sidewalks',
      ],
    },
    {
      label: 'Reinvestment zone',
      title: 'Growth captured in a zone',
      image: '/diagrams/tab-fund-zone.jpg',
      alt: 'New buildings rise around a light rail line in a city district.',
      text: 'It works much like tax increment financing, for transportation. Only some states authorize it.',
      points: [
        'Revenue potential: high',
        'Used for: transportation capital projects',
      ],
    },
    {
      label: 'Naming rights',
      title: 'A private company or institution',
      image: '/diagrams/tab-fund-naming.jpg',
      alt: 'Workers fix a blank sign over the doors of a station.',
      text: 'It buys the right to name or sponsor a piece of infrastructure. A side source for most projects.',
      points: [
        'Revenue potential: low',
        'Used for: varies, often the named asset',
      ],
    },
  ],
}

export const tif: DiagramData = {
  kind: 'steps',
  title: 'How tax increment financing works',
  items: [
    { title: 'Set a baseline', text: 'A district is drawn, and a level of property tax revenue is fixed.' },
    { title: 'Values grow', text: 'Property values rise. The improvement is believed to drive that growth.' },
    { title: 'Growth pays', text: 'Tax revenue above the baseline goes to fund the improvement.' },
  ],
  caption: 'The projected revenue is often used to back long-term debt.',
}
