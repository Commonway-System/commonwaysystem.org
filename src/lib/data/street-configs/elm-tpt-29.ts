import type { ViewerData } from '$lib/viewer/types'
import { type Bed, SMALL_PIT, treePlan, treeSide } from './elm-stt-28'

// Tree Pit / Tree Trench, ELM-TPT-29. Citation numbers are this page's own
// References. Drawing code: elm-stt-28.ts.
//
// Sourced or decided:
//   soil per tree 600 and 1,000 cubic ft for a small and medium tree (the
//   Street Tree page); a trench at least 8 ft wide and 3 ft deep, and sidewalk
//   held up over loose soil [2]; soil 2 in below the sidewalk (Seattle) [4];
//   smallest pit opening 4 by 6 ft [6].
// TYPICAL, not sourced: the 12 ft width of soil, the 18 ft pit length, the
//   8 ft open strip and sidewalk, tree spacing, crowns, heights and roots, and
//   the whole 4 by 4 ft pit version.

const IN = 1 / 12

const BEDS: Record<'strip' | 'trench' | 'pit', Bed> = {
  strip: { strip: 8, name: 'Planted strip', short: 'Strip', walk: 8, under: false, along: 30, crown: 19, trunk: 4, plants: true, sunk: 2 * IN },
  trench: { strip: 4, name: 'Tree opening', short: 'Opening', walk: 8, under: true, along: 30, crown: 25, trunk: 2, sunk: 2 * IN },
  pit: { strip: 4, name: 'Tree opening', short: 'Opening', walk: 8, under: true, along: 18, crown: 19, trunk: 2, apart: 30, sunk: 2 * IN },
}

const data: ViewerData = {
  id: 'ELM-TPT-29',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'form',
    label: 'How the soil fits',
    default: 'trench',
    options: [
      { id: 'strip', label: 'Open strip', note: 'The simplest choice where there is room.' },
      { id: 'trench', label: 'Shared trench', note: 'A trench is a way to fit in more soil. No study read for this page shows that trees do better in a trench than in a pit with the same soil.' },
      { id: 'pit', label: 'Single pit', note: 'Only where the pit and the soil around it can hold enough for the tree.' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical small pit',
      shortLabel: 'Typical',
      description: 'A typical single tree pit, 4 by 4 ft, in a 15 ft sidewalk, walled in by the packed ground under the paving. Drawn with 3 ft of soil, it holds 48 cubic ft, far under the 500 that any street tree needs at the least. A pit like this often cannot store enough water for a full-grown tree, so the tree stays small. The opening is also smaller than the 4 by 6 ft that Portland gives as the smallest. The pit and depth drawn are typical.',
      cite: [1, 6],
      config: treePlan(SMALL_PIT),
      cutaway: treeSide(SMALL_PIT),
    },
    {
      id: 'commonway',
      when: { form: 'strip' },
      description: 'Where there is room, the simplest answer is an open planted strip. It is 8 ft wide beside an 8 ft sidewalk, with the soil surface 2 in below the sidewalk, as in Seattle. Small trees with 19 ft crowns stand 30 ft apart. With soil 3 ft deep, each gets 720 cubic ft, above the 600 a small tree needs, with nothing to hold up. A medium or large tree would need more soil than this strip holds. The widths, depth and spacing drawn are typical.',
      cite: [2, 4],
      config: treePlan(BEDS.strip),
      cutaway: treeSide(BEDS.strip),
    },
    {
      id: 'commonway',
      when: { form: 'trench' },
      description: 'A shared trench: one long bed of loose soil, 12 ft wide and 3 ft deep, runs under the sidewalk from tree to tree. Each tree shows at an opening 4 by 6 ft. The 8 ft sidewalk is held up over the rest, so the soil stays loose. With trees 30 ft apart, each gets about 1,000 cubic ft, enough for a medium tree with a 25 ft crown. The EPA suggests such a trench at least 8 ft wide and 3 ft deep. The spacing drawn is typical.',
      cite: [2, 6],
      config: treePlan(BEDS.trench),
      cutaway: treeSide(BEDS.trench),
    },
    {
      id: 'commonway',
      when: { form: 'pit' },
      description: 'A single pit that holds enough: each tree has its own bed of loose soil, 12 ft wide, 18 ft long and 3 ft deep, under a 4 by 6 ft opening and the sidewalk held up around it. That is about 600 cubic ft, enough for a small tree with a 19 ft crown. Packed ground lies between one bed and the next. A larger tree needs a longer bed or a shared trench. The bed size and spacing drawn are typical.',
      cite: [2, 6],
      config: treePlan(BEDS.pit),
      cutaway: treeSide(BEDS.pit),
    },
  ],
}

export default data
