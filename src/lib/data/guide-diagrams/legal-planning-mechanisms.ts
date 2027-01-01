import type { DiagramData } from './types'

export const landTools: DiagramData = {
  kind: 'pick',
  title: 'Which land tool fits?',
  prompt: 'What does the town need to do?',
  options: [
    {
      label: 'Map a future street',
      title: 'Official map',
      text: 'A map adopted by ordinance. It can restrict building that would conflict with the future street.',
      points: [
        'Used early, before there is funding or a design',
      ],
    },
    {
      label: 'Hold one parcel',
      title: 'Option to purchase',
      text: 'The agency gets the right, but not the duty, to buy later at a price set now.',
      points: [
        'Used when the money is not ready yet',
      ],
    },
    {
      label: 'Name the corridor',
      title: 'Plan corridor designation',
      text: 'The adopted comprehensive plan names the corridor as a future priority.',
      points: [
        'Often the first formal step',
      ],
    },
    {
      label: 'Pace new growth',
      title: 'Concurrency ordinance',
      text: 'Capacity must exist or be committed before new development is approved.',
      points: [
        'Often required or enabled by state growth law',
      ],
    },
    {
      label: 'Get land from a developer',
      title: 'Voluntary developer reservation',
      text: 'A developer sets land aside, often for a density bonus or other incentive.',
      points: [
        'Used when the project comes before the funding',
      ],
    },
    {
      label: 'Keep the owner whole',
      title: 'Density transfer',
      text: 'Building rights move from the needed strip to the rest of the same parcel.',
      points: [
        'Used for a single parcel',
      ],
    },
    {
      label: 'Keep buildings back',
      title: 'Setback reservation',
      text: 'Zoning or subdivision rules leave room for a future widening or facility.',
      points: [
        'A routine rule along corridors with a known need',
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
      text: 'A formal commitment to design streets for all users, not cars alone.',
      points: [
        'An ordinance, a department policy or an executive order',
        'An ordinance lasts better than the other two',
      ],
    },
    {
      label: 'Require arterial retrofits',
      title: 'Arterial retrofit ordinance',
      text: 'It makes retrofits mandatory on arterials that meet set criteria.',
      points: [
        'Passed by local or state lawmakers',
      ],
    },
    {
      label: "Change a street's class",
      title: 'Reclassification',
      text: 'A new functional class changes which designs are allowed or required.',
      points: [
        'The state DOT or MPO typically decides',
        'A local government can petition',
      ],
    },
    {
      label: 'Design for the setting',
      title: 'Context classification',
      text: 'Design rules follow the surrounding land use, not only the functional class.',
      points: [
        'Adopted by a state DOT, or adapted locally',
      ],
    },
  ],
}
