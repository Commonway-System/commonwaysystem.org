import type { RegionMap } from './types.js'
import us from './us.js'

// One map per country, keyed by ISO 3166-1 code. Only the directory's front
// door draws one (about 22 KB, 9 KB compressed), so nothing else loads it.
export const maps: Record<string, RegionMap> = { US: us }

export type { MapRegion, RegionMap } from './types.js'
