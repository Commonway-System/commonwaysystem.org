// The ten pattern groups, in Pattern Index order: the one list behind the
// homepage's chips, the Pattern Index and the counts for both. `anchor` is the
// id of the group's section on /patterns/; other pages link to those, so they
// don't change. Small on purpose: the homepage and the index both ship it.

export type PatternScale = 'network' | 'corridor' | 'local' | 'collector' | 'arterial' | 'freeway' | 'transit' | 'intersections' | 'facility' | 'element'

export interface ScaleGroup {
  key: string
  label: string
  /** Shorter label for the one-line chip row that stays on screen while scrolling. */
  short?: string
  anchor: string
  /** Which Scale's colors to use. */
  classification: PatternScale
}

export const patternScales: (ScaleGroup & { key: PatternScale, folder: string })[] = [
  { key: 'network', label: 'Network', anchor: 'network-level-patterns', folder: 'network' },
  { key: 'corridor', label: 'Corridor', anchor: 'corridor-level-patterns', folder: 'corridors' },
  { key: 'local', label: 'Local street', short: 'Local', anchor: 'local-street-patterns', folder: 'local-streets' },
  { key: 'collector', label: 'Collector street', short: 'Collector', anchor: 'collector-street-patterns', folder: 'collectors' },
  { key: 'arterial', label: 'Arterial street', short: 'Arterial', anchor: 'arterial-street-patterns', folder: 'arterials' },
  { key: 'freeway', label: 'Freeway', anchor: 'freeway-patterns', folder: 'freeways' },
  { key: 'transit', label: 'Transit', anchor: 'transit-patterns', folder: 'transit' },
  { key: 'intersections', label: 'Intersections', anchor: 'intersections-and-crossings', folder: 'intersections' },
  { key: 'facility', label: 'Facility', anchor: 'facility-level-patterns', folder: 'facilities' },
  { key: 'element', label: 'Element', anchor: 'element-level-patterns', folder: 'elements' },
].map(s => ({ ...s, classification: s.key })) as (ScaleGroup & { key: PatternScale, folder: string })[]
