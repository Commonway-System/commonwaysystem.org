import type { DiagramData } from './types'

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
