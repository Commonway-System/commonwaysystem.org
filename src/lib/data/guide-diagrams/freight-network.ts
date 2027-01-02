import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-freight-network.jpg',
  alt: 'A tractor and trailer turns right at a town corner. Its driver looks through a low glass door at a person on the sidewalk, the trailer’s rear wheels run on a raised stone strip at the corner, and a van unloads in a marked space across the street.',
  prompt: 'How can a truck share this street?',
  showPrompt: true,
  choices: [
    {
      label: 'The view from the cab',
      tag: 'Direct vision',
      pin: [690, 296],
      tagAt: [510, 296],
      marks: ['M686 362L722 374L722 478L688 456Z', 'M578 508a36 84 0 1 0 72 0a36 84 0 1 0 -72 0', 'M686 424L650 462M655 442L650 462L671 460', 'M692 332L702 364'],
      title: 'Bigger windows help drivers see.',
      text: 'With lower seats, bigger windows and glass doors, a driver can see a person directly, not only in a mirror or camera.',
      href: '#safer-trucks-and-safer-corners',
      link: 'Safer trucks',
    },
    {
      label: 'The corner',
      tag: 'Truck apron',
      pin: [560, 648],
      tagAt: [410, 648],
      marks: ['M122 393Q380 410 490 445Q590 475 640 518Q682 572 676 625Q672 680 650 708', 'M122 416Q330 428 470 468Q590 505 625 545Q650 590 645 640Q640 680 620 708', 'M594 640L646 622'],
      title: 'A small corner with a truck apron.',
      text: 'A trailer can roll over the raised, textured strip, but a car won’t take it at speed.',
      href: '#safer-trucks-and-safer-corners',
      link: 'Corners for trucks',
    },
    {
      label: 'The delivery stop',
      tag: 'Loading space',
      pin: [1004, 466],
      tagAt: [1004, 536],
      marks: ['M1062 250L1140 386L1182 450L1382 506L1232 366V264Z', 'M1038 456L1132 420'],
      title: 'Deliveries need a legal place to stop.',
      text: 'A delivery truck with nowhere to stop uses the bike lane, the crosswalk or the travel lane.',
      href: '/patterns/facilities/loading-zone/',
      link: 'Loading Zone',
    },
  ],
}

export const chain: DiagramData = {
  kind: 'steps',
  title: 'One container’s possible trip',
  items: [
    { title: 'Port', text: 'A container may arrive here.' },
    { title: 'Rail yard', text: 'A train brings it inland.' },
    { title: 'Warehouse', text: 'A truck carries it here.' },
    { title: 'Shop or front door', text: 'A smaller truck or van makes the last mile.' },
  ],
}

export const share: DiagramData = {
  kind: 'pick',
  title: 'Trucks and trains in US freight',
  prompt: 'Measure it two ways',
  max: 100,
  options: [
    { label: 'By weight', title: 'Share of freight by weight', image: '/diagrams/tab-freight-weight.jpg', alt: 'Semi trucks at the loading docks of a warehouse.', bars: [
      { label: 'Truck alone', value: 65, display: 'about 65%', strong: true },
      { label: 'Rail', value: 8, display: 'about 8%' },
    ] },
    { label: 'By ton-miles', title: 'Share by weight times distance', image: '/diagrams/tab-freight-distance.jpg', alt: 'A long container train crossing open plains.', text: 'Trains tend to go farther.', bars: [
      { label: 'Trucks', value: 44, display: '44%', strong: true },
      { label: 'Rail', value: 19, display: '19%' },
    ] },
  ],
  caption: 'Figures: see reference 2 below.',
}

export const sideGuards: DiagramData = {
  kind: 'bars',
  title: 'After Britain required side guards',
  intro: 'How much the share of deadly side crashes with trucks fell.',
  max: 100,
  bars: [
    { label: 'People biking', value: 61, display: 'fell 61%', strong: true },
    { label: 'People walking', value: 20, display: 'fell 20%', strong: true },
  ],
  caption: 'A before-and-after comparison, so other changes may share the credit. Figures: see reference 5 below.',
}

export const streets: DiagramData = {
  kind: 'grid',
  wide: true,
  title: 'Where freight meets the street',
  items: [
    { title: 'Streets for trucks', href: '/patterns/collectors/industrial-collector/', text: 'The bike lane sits next to the sidewalk, away from the travel lanes.', image: '/diagrams/scene-col-ind-03-industrial-collector.jpg', alt: 'Two trucks on a wide street, with a person biking and a person walking behind a planted strip.' },
    { title: 'Rail', href: '/patterns/transit/freight-railroad/', text: 'Keep a way across for people walking and biking.', image: '/diagrams/scene-trn-frr-03-freight-railroad.jpg', alt: 'A freight train of containers crossing a bridge, with a street and paths passing underneath between homes.' },
    { title: 'Loading zone', href: '/patterns/facilities/loading-zone/', text: 'Gives deliveries a legal place to stop.', image: '/diagrams/scene-fac-ldz-16-loading-zone.jpg', alt: 'A worker wheels boxes from a delivery truck parked at the curb to the sidewalk.' },
    { title: 'Delivery hub', href: '/patterns/facilities/neighborhood-delivery-hub/', text: 'Parcels change to smaller vehicles, carts or cargo bikes, or wait for pickup.', image: '/diagrams/scene-fac-ndh-17-neighborhood-delivery-hub.jpg', alt: 'Parcels move from a truck to a storefront hub with lockers and a cargo bike.' },
  ],
}
