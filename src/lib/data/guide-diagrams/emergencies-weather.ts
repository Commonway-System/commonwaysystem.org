import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-emergencies-weather.jpg',
  alt: 'A wet neighborhood after heavy rain: a fire truck on a clear street, rainwater flowing into a planted rain garden, and a person walking a long path out of a dead end to the next street.',
  prompt: 'What does each one do on a bad day?',
  showPrompt: true,
  choices: [
    {
      label: 'The fire truck',
      tag: 'Clear width',
      pin: [200, 432],
      tagAt: [195, 506],
      marks: ['M350 420H562M374 398L350 420L374 442M538 398L562 420L538 442', 'M234 430L344 421'],
      title: 'Help has to get in.',
      text: 'A normal street keeps 20 ft clear for fire trucks. Narrower cases have their own rules.',
      href: '#getting-fire-and-ambulances-in',
      link: 'Fire access widths',
    },
    {
      label: 'The rain garden',
      tag: 'Rain garden',
      pin: [865, 440],
      tagAt: [880, 514],
      marks: ['M690 368L780 385L828 410L760 500L730 570L780 620L750 705H480L505 640L440 555L560 500L595 400Z', 'M830 445L790 460'],
      title: 'Water needs somewhere to go.',
      text: 'Planting can soak up or slow some rain. Don’t count on it alone for a major flood.',
      href: '#floods',
      link: 'Floods',
    },
    {
      label: 'The walking path',
      tag: 'Path out',
      pin: [1005, 305],
      tagAt: [990, 231],
      marks: ['M852 250H894L1062 444Q975 432 898 446Z', 'M970 310L953 316'],
      title: 'A way out on foot.',
      text: 'A path that gets people out on foot is worth having when cars are stuck.',
      href: '#more-than-one-way-out',
      link: 'More than one way out',
    },
  ],
}

export const widths: DiagramData = {
  kind: 'bars',
  title: 'Clear width for fire trucks, to scale',
  max: 20,
  bars: [
    { label: 'Normal street', value: 20, display: '20 ft', strong: true },
    { label: 'Yield Street', value: 12, display: '12 ft', note: 'With a 20 ft gap at least every 300 ft. Needs the fire department’s written agreement every time.' },
    { label: 'Living Street', value: 12, display: '12 ft', note: 'With open areas of 20 by 50 ft (one source so far). Needs the fire department’s written agreement every time.' },
    { label: 'Beside a median, each side', value: 20, display: '20 ft', note: 'Where local code says so.' },
  ],
  caption: 'Figures: see the table above.',
}

export const ways: DiagramData = {
  kind: 'grid',
  title: 'One way out, or several',
  items: [
    { title: 'One way out', text: 'A dead end has one exit. So does a large subdivision with one entrance.', image: '/diagrams/scene-loc-cds-03-cul-de-sac.jpg', alt: 'Houses around the round end of a dead-end street.' },
    { title: 'A path through the end', text: 'Gets people out on foot when cars are stuck.', href: '/patterns/local-streets/cul-de-sac/', image: '/diagrams/scene-loc-cds-03-cul-de-sac-2.jpg', alt: 'People walking and biking on a path that leads out of the end of a cul-de-sac.' },
    { title: 'Connected streets', text: 'More than one way out. No study shows how much a grid speeds a real evacuation.', href: '/patterns/network/grid/', image: '/diagrams/scene-net-grd-01-grid.jpg', alt: 'A map of a street grid with many connected blocks.' },
  ],
}

export const storm: DiagramData = {
  kind: 'steps',
  title: 'Where the water goes in a big storm',
  items: [
    { title: 'Pipes', text: 'Often sized for something like the storm with a 1 in 10 chance each year.' },
    { title: 'Streets and ditches', text: 'Water from bigger storms runs over the surface.' },
    { title: 'Low spots', text: 'Underpasses and dips can empty only through drains or pumps. Know which flood, and have a way to close them.' },
  ],
}

export const plow: DiagramData = {
  kind: 'pick',
  title: 'What gets plowed first?',
  prompt: 'Pick a plowing order',
  options: [
    { label: 'Usual', title: 'The usual order', image: '/diagrams/tab-plow-usual.jpg', alt: 'A plow clears the car lanes while a person waits for the bus in deep snow.', text: 'Car lanes come first. Sidewalks, bus stops and bike lanes can be left for last, sometimes under the snow from the road.' },
    { label: 'Stockholm', title: 'Stockholm reversed it', image: '/diagrams/tab-plow-stockholm.jpg', alt: 'A clear sidewalk, bike lane and bus stop beside car lanes still under snow.', text: 'Sidewalks, bike paths, bus stops and routes to daycares first, then main roads. The change is well reasoned but not proven.' },
    { label: 'Commonway', title: 'The Commonway System’s advice', image: '/diagrams/tab-plow-commonway.jpg', alt: 'A clear sidewalk, curb ramp, crosswalk, bus stop and bike lane, with the snow piled on the planted strip.', text: 'On main walking and biking routes, plow these first, and mark a place for the snow that is none of them:', points: ['Sidewalks and curb ramps', 'Crossings', 'Bus stops', 'Protected bike lanes'] },
  ],
}
