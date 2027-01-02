import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-induced-demand.jpg',
  alt: 'A freeway at rush hour. A new, darker lane is as full of cars as the older ones, more cars wait on the ramp, and new houses are going up beside it.',
  prompt: 'Where did all these cars come from?',
  showPrompt: true,
  choices: [
    {
      label: 'The new lane',
      tag: 'New lane, already full',
      pin: [822, 75],
      tagAt: [612, 75],
      marks: ['M905 704L797 290H846L1080 704', 'M822 110V286'],
      title: 'It was added to end the jam.',
      text: 'At first, widening can work. After Houston rebuilt its Katy Freeway, one evening drive fell from about 38 minutes to 28. Then travel times rose again.',
      href: '#what-it-is',
      link: 'Why the gains fade',
    },
    {
      label: 'The cars joining it',
      tag: 'New drivers',
      pin: [1180, 360],
      tagAt: [1290, 428],
      marks: ['M923 281L1332 577A72 72 0 0 1 1238 687L877 335A35 35 0 0 1 923 281', 'M1180 395V462'],
      title: 'Faster drives bring more driving.',
      text: 'People drive at rush hour instead of before it, and take trips they used to skip. Within a few years, the new space is full again.',
      href: '#how-it-happens',
      link: 'How it happens',
    },
    {
      label: 'The homes going up',
      tag: 'New homes',
      pin: [1185, 75],
      tagAt: [1020, 75],
      marks: ['M1045 220a140 64 0 1 0 280 0a140 64 0 1 0 -280 0', 'M1185 110V154'],
      title: 'The town spreads out to follow the road.',
      text: 'People move farther from work and businesses move too, which locks in longer drives.',
      href: '#why-you-should-care',
      link: 'What it costs you',
    },
  ],
}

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
