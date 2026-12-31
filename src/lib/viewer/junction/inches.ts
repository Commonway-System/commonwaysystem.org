import type { Units } from '../types'

/** A small measurement in inches, or centimeters: 24 in, 2.4 in. */
export const formatInches = (ft: number, units: Units): string =>
  units === 'm' ? `${+(ft * 30.48).toFixed(ft < 0.33 ? 1 : 0)} cm` : `${+(ft * 12).toFixed(1)} in`
