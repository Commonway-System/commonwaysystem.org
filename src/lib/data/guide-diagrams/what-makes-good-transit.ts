import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-what-makes-good-transit.jpg',
  alt: 'A bus stands at its stop in its own lane beside a long line of stopped cars. One person rolls a wheelchair straight on board, and another walks over on a crosswalk.',
  prompt: 'Why would people trust this bus?',
  showPrompt: true,
  choices: [
    {
      label: 'It has its own lane',
      tag: 'Bus lane',
      pin: [878, 190],
      tagAt: [745, 190],
      marks: ['M800 322H958V514L988 562H768L800 500Z', 'M878 225V318'],
      title: 'It isn\u2019t stuck in traffic.',
      text: 'The cars beside it are stopped, but the bus has a clear way through. A bus lane makes trips faster and steadier.',
      href: '/patterns/elements/bus-lane/',
      link: 'What makes a good bus lane',
    },
    {
      label: 'People can walk to it',
      tag: 'Crosswalk',
      pin: [520, 640],
      tagAt: [385, 640],
      marks: ['M641 541a62 95 0 1 0 124 0a62 95 0 1 0 -124 0', 'M648 578L552 625'],
      title: 'Every stop needs a safe crossing.',
      text: 'Most round trips use stops on both sides of the street, so riders have to cross it at least once.',
      href: '/patterns/elements/crosswalk/',
      link: 'What makes a good crosswalk',
    },
    {
      label: 'Everyone can get on',
      tag: 'Level with the bus floor',
      pin: [1130, 592],
      tagAt: [1180, 664],
      marks: ['M947 458a50 64 0 1 0 100 0a50 64 0 1 0 -100 0', 'M1036 501L1104 568'],
      title: 'There is no step.',
      text: 'The platform meets the bus floor, so a person using a wheelchair can roll straight on.',
      href: '/patterns/facilities/transit-platform/',
      link: 'What makes a good platform',
    },
  ],
}

export const needs: DiagramData = {
  kind: 'grid',
  title: 'What riders need, at a glance',
  items: [
    { title: 'It comes often', text: 'Every 10 or 15 minutes, you can just go.' },
    { title: 'It runs when you do', text: 'There for the trip out and the trip home.' },
    { title: 'It shows up on time', text: 'An uncertain wait feels longer.' },
    { title: 'It isn’t stuck in traffic', text: 'Bus lanes and signals that favor the bus.' },
    { title: 'You can walk to it', text: 'With a safe crossing at every stop.' },
    { title: 'Changing is easy', text: 'Short walks, short waits, one fare.' },
    { title: 'Everyone can use it', text: 'Step-free, with announcements to hear and see.' },
    { title: 'It treats you with respect', text: 'A seat, shade, light and a clean vehicle.' },
  ],
}

export const vehicles: DiagramData = {
  kind: 'pick',
  title: 'Start from the job',
  prompt: 'Pick the job to be done',
  options: [
    { label: 'Almost any town', title: 'Bus', image: '/diagrams/scene-loc-ltr-10-local-transit-2.jpg', alt: 'A bus at a stop on a street of houses.', href: '/patterns/local-streets/local-transit/', text: 'Cheap to start and easy to change. Watch for: it gets stuck in traffic without help.' },
    { label: 'Busy main route', title: 'Bus in its own lanes', image: '/diagrams/scene-elm-bsl-47-bus-lane.jpg', alt: 'A bus at a stop in its own lane, beside a line of cars.', href: '/patterns/arterials/arterial-transit/', text: 'Watch for: it needs street space for most of the route.' },
    { label: 'Building around a line', title: 'Streetcar and light rail', image: '/diagrams/scene-fac-tpl-02-transit-platform.jpg', alt: 'A light rail train level with its platform as a person in a wheelchair boards.', href: '/patterns/corridors/transit-alignment-corridor/', text: 'For busy routes. Watch for: it costs more, and is as slow as traffic if it shares the lane.' },
    { label: 'Busiest big-city routes', title: 'Metro', image: '/diagrams/scene-trn-met-01-metro-line.jpg', alt: 'A metro train on a raised track above a city square.', href: '/patterns/transit/metro-line/', text: 'Watch for: it is very costly and takes years.' },
    { label: 'Suburbs and nearby towns', title: 'Commuter rail', image: '/diagrams/scene-fre-ftr-04-freeway-scale-transit.jpg', alt: 'People and a bike leave a commuter train at a busy platform.', href: '/patterns/freeways/freeway-transit/', text: 'Watch for: it often runs only at rush hour. All day is better.' },
    { label: 'City to city', title: 'Intercity rail', image: '/diagrams/scene-trn-ihr-02-intercity-high-speed-rail.jpg', alt: 'A high-speed train passes over a walking and biking path.', href: '/patterns/transit/intercity-high-speed-rail/', text: 'Watch for: it needs good local transit at each end.' },
    { label: 'Crossing water', title: 'Ferry', image: '/diagrams/scene-trn-fer-04-ferry-route.jpg', alt: 'People board a ferry as a bus waits nearby.', href: '/patterns/transit/ferry-route/', text: 'Where there is no bridge, or a long way around. Watch for: weather, and docks far from where people live.' },
    { label: 'Hills and valleys', title: 'Cable car or funicular', image: '/diagrams/scene-trn-ucc-05-urban-cable-car.jpg', alt: 'Cable cars climb over a river to homes on a hillside.', href: '/patterns/transit/urban-cable-car/', text: 'A cable car handles hills, valleys and rivers, but stops are hard to add later. A funicular serves one short, steep hill.' },
    { label: 'Sparse areas', title: 'On-demand van', image: '/diagrams/scene-trn-odt-07-on-demand-disability-transit.jpg', alt: 'A van lowers a ramp for a person in a wheelchair.', href: '/patterns/transit/on-demand-disability-transit/', text: 'Also for riders who can’t use the bus. Watch for: more riders means more vans.' },
  ],
  caption: 'These matches are the Commonway System’s own summary.',
}

export const safety: DiagramData = {
  kind: 'bars',
  title: 'Deaths per billion passenger miles in the US',
  bars: [
    { label: 'Cars and light trucks (2000 to 2009)', value: 7.3, display: 'about 7.3' },
    { label: 'Buses of all kinds (2000 to 2009)', value: 0.1, display: 'about 0.1', strong: true },
    { label: 'Urban rail (2002 to 2009)', value: 0.2, display: 'about 0.2', strong: true, note: 'Includes violence on board.' },
  ],
  caption: 'Older data, and it leaves out the walk to the stop. Figures: see reference 18 below.',
}
