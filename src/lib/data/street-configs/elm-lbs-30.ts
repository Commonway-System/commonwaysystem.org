import type { ViewerData } from '$lib/viewer/types'
import { type Bed, treePlan, treeSide } from './elm-stt-28'

// Landscaped Buffer Strip, ELM-LBS-30. Citation numbers are this page's own
// References. Drawing code: elm-stt-28.ts.
//
// Sourced or decided:
//   planted strip 4 ft normally at least, 3 ft only on an existing street with
//   a written reason [1]; 6 ft for large trees [4]; low plants at corners 2 ft
//   or less [6]; soil per tree from the Street Tree page.
// TYPICAL, not sourced: the 3 ft soil depth, the 8 ft sidewalk, tree spacing,
//   crowns, heights and roots, and the whole version with no strip.

const BEDS: Record<'four' | 'six' | 'three', Bed> = {
  four: { strip: 4, name: 'Planted strip', short: 'Strip', walk: 8, under: true, along: 30, crown: 25, trunk: 2, plants: true },
  six: { strip: 6, name: 'Planted strip', short: 'Strip', walk: 8, under: true, along: 40, crown: 30, trunk: 3, plants: true },
  three: { strip: 3, name: 'Planted strip', short: 'Strip', walk: 8, under: false, along: 30, crown: 0, trunk: 0, plants: true },
}
const NONE: Bed = { strip: 0, name: '', walk: 8, under: false, along: 30, crown: 0, trunk: 0 }

const data: ViewerData = {
  id: 'ELM-LBS-30',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'width',
    label: 'Strip width',
    default: 'four',
    options: [
      { id: 'four', label: '4 ft' },
      { id: 'six', label: '6 ft, large trees' },
      { id: 'three', label: '3 ft, existing street', note: 'Only on an existing street, with a written reason.' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, no strip',
      shortLabel: 'Typical',
      description: 'A typical street with an 8 ft sidewalk right against the curb. Nothing sets people walking back from traffic, and there is no soil for trees. Signs and poles have to stand on the sidewalk itself. Washington State rates sidewalk stress from 1, the lowest, to 4. On a street with one lane each way and more than 3,000 vehicles a day, a sidewalk like this one, with no buffer, reaches 4. That is a rating method, not a count of crashes. The widths drawn are typical.',
      cite: [1],
      config: treePlan(NONE),
      cutaway: treeSide(NONE),
    },
    {
      id: 'commonway',
      when: { width: 'four' },
      description: 'A planted strip 4 ft wide, the normal minimum, sets the 8 ft sidewalk back from the street. The strip holds only part of the soil a tree needs, so loose soil carries on under the sidewalk, held up over it. With trees 30 ft apart and soil 3 ft deep, each gets about 1,000 cubic ft, enough for a medium tree. A planted strip is not a barrier and will not stop a car. The sidewalk, depth and spacing drawn are typical.',
      cite: [1],
      config: treePlan(BEDS.four),
      cutaway: treeSide(BEDS.four),
    },
    {
      id: 'commonway',
      when: { width: 'six' },
      description: 'For large trees the strip is 6 ft wide, beside an 8 ft sidewalk. Even 6 ft of strip is not enough soil on its own: with trees 30 ft apart it would give only about 540 cubic ft of the 1,500 a large tree needs. So the drawing adds loose soil under the sidewalk and sets the trees 40 ft apart, giving each about 1,570 cubic ft. A planted strip is not a barrier. The sidewalk, depth and spacing drawn are typical.',
      cite: [1, 4],
      config: treePlan(BEDS.six),
      cutaway: treeSide(BEDS.six),
    },
    {
      id: 'commonway',
      when: { width: 'three' },
      description: 'On an existing street where 4 ft will not fit, a 3 ft planted strip is allowed with a written reason. It still sets the 8 ft sidewalk back from the street. Drawn with low plants and no trees: a 3 ft strip with soil 3 ft deep holds 270 cubic ft for every 30 ft of street, well under the 500 any tree needs. Plants near corners stay 2 ft tall or less, so people can see over them. The sidewalk and depth drawn are typical.',
      cite: [1, 6],
      config: treePlan(BEDS.three),
      cutaway: treeSide(BEDS.three),
    },
  ],
}

export default data
