import type { DiagramData } from './types'

export const cures: DiagramData = {
  kind: 'pick',
  title: 'Stuck in traffic? Four choices',
  prompt: 'Pick one and see what happened',
  start: 0,
  options: [
    { label: 'Widen the road', title: 'Add lanes', image: '/diagrams/tab-cure-widen.jpg', alt: 'A very wide freeway packed with cars in every lane.', text: 'Faster at first. On the Katy Freeway the evening drive fell from about 38 minutes to 28, then the lanes filled. By 2013 the round trip from Pin Oak took 32 minutes longer each day than in 2011.' },
    { label: 'Price the road', title: 'Price the road', image: '/diagrams/tab-city-newyork.jpg', alt: 'Toll cameras on an arm over a Manhattan avenue as people cross.', text: 'The national study names congestion pricing as the main remaining tool. In New York, the first year of tolling brought 27 million fewer vehicles into Manhattan\u2019s central business district, an 11.7 percent drop, according to the MTA.' },
    { label: 'Share the space', title: 'Give road space to other modes', image: '/diagrams/scene-rft-cdr-08-protected-bike-lane-lane-removal.jpg', alt: 'People ride in a protected bike lane beside one lane of cars each way.', text: 'In 51 of 62 measured results, traffic fell, with a median drop of about 11 percent of the traffic that had used the treated road or area. Results depend on local conditions, and in some cases traffic crept back.' },
    { label: 'Count first', title: 'Count the extra driving first', image: '/diagrams/tab-cure-count.jpg', alt: 'Two planners look at a road map on a computer.', text: 'Before approving a widening, estimate the driving it will add. UC Davis publishes a calculator for this.' },
  ],
}
