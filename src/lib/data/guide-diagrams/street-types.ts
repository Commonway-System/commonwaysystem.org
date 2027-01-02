import type { SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-street-types.jpg',
  alt: 'A town seen from above. A small street of homes meets a street of shops, which runs up to a wide road with a planted median. The two bigger streets have raised bike lanes.',
  prompt: 'What job is each street doing?',
  showPrompt: true,
  choices: [
    {
      label: 'Local street',
      tag: 'Local',
      pin: [204, 464],
      tagAt: [330, 464],
      marks: ['M20 558L672 558M654 546L672 558L654 570', 'M204 500L204 554'],
      title: 'Local: all access.',
      text: 'No through-traffic. Getting to your house or a nearby business is the entire point.',
      href: '/patterns/local-streets/default/',
      link: 'Default Local',
    },
    {
      label: 'Collector',
      tag: 'Collector',
      pin: [800, 452],
      tagAt: [950, 452],
      marks: ['M701 706L701 322M689 340L701 322L713 340', 'M764 452L708 452'],
      title: 'Collector: a middle step.',
      text: 'It gathers traffic from Local streets and feeds it onto bigger roads.',
      href: '/patterns/collectors/default/',
      link: 'Default Collector',
    },
    {
      label: 'Arterial',
      tag: 'Arterial',
      pin: [702, 176],
      tagAt: [848, 176],
      marks: ['M606 295L1040 295M1022 283L1040 295L1022 307M624 307L606 295L624 283', 'M702 212L702 288'],
      title: 'Arterial: mostly movement.',
      text: 'Built to carry traffic across a larger area, not to serve driveways directly.',
      href: '/patterns/arterials/default/',
      link: 'Default Arterial',
    },
  ],
}
