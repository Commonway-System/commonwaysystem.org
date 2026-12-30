import { diffStreets } from '../geometry'
import { formatLength } from '../state'
import type { Change, Units } from '../types'
import { crossedName, measureProfile } from './compile'
import type { ProfileConfig } from './types'

// What changed between two side views, from the measured drawing (so a
// computed ramp length can't disagree with it). `marks` names the part a
// callout points at: 'path', 'headroom', 'level', 'ramps', 'crossing'.

const RAMP_WORDS = { straight: 'straight ramps', switchback: 'switchback ramps', spiral: 'spiral ramps' }

export function diffProfiles(current: ProfileConfig, previous: ProfileConfig, units: Units): Change[] {
  const a = measureProfile(current)
  const b = measureProfile(previous)
  const len = (ft: number) => formatLength(Math.round(ft * 10) / 10, units)
  const long = (ft: number) => formatLength(Math.round(ft), units)
  const out: Omit<Change, 'n'>[] = []
  const add = (mark: string, text: string, kind: Change['kind'] = 'changed') => out.push({ kind, text, segments: [], marks: mark ? [mark] : [] })
  const height = (z: number, up: string, down: string) => z > 0 ? `${len(z)} ${up}` : z < 0 ? `${len(-z)} ${down}` : 'at ground level'

  if (a.under !== b.under)
    add('path', `Path: now goes ${a.under ? 'under' : 'over'} instead of ${b.under ? 'under' : 'over'}`)
  if (a.pathZ !== b.pathZ)
    add('path', `Path at the crossing: ${height(b.pathZ, 'above ground', 'below ground')} to ${height(a.pathZ, 'above ground', 'below ground')}`)
  if (a.level !== b.level)
    add('level', `${crossedName(a)}: ${height(b.level, 'above ground', 'below ground')} to ${height(a.level, 'above ground', 'below ground')}`)
  if (a.under === b.under && a.headroom !== b.headroom)
    add('headroom', `Headroom: ${len(b.headroom)} to ${len(a.headroom)}`)
  if (a.ramp && !b.ramp)
    add('ramps', `Added: ramps, ${long(a.ramp)} each side`, 'added')
  else if (!a.ramp && b.ramp)
    add('', `Removed: ramps, ${long(b.ramp)} each side`, 'removed')
  else if (a.ramp) {
    const parts: string[] = []
    if (Math.round(a.ramp) !== Math.round(b.ramp))
      parts.push(`${long(b.ramp)} to ${long(a.ramp)} each side`)
    if (a.grade !== b.grade)
      parts.push(`${b.grade}% to ${a.grade}% slope`)
    if (!!a.landings !== !!b.landings)
      parts.push(a.landings ? 'adds level landings' : 'drops the landings')
    const [ra, rb] = [current.ramps ?? 'straight', previous.ramps ?? 'straight']
    if (ra !== rb)
      parts.push(`now ${RAMP_WORDS[ra]}`)
    if (parts.length)
      add('ramps', `Ramps: ${parts.join(', ')}`)
  }
  if (current.pathWidth && previous.pathWidth && current.pathWidth !== previous.pathWidth)
    add('path', `Path width: ${len(previous.pathWidth)} to ${len(current.pathWidth)}`)
  if (a.crosses !== b.crosses)
    add('crossing', `Crosses: ${crossedName(b).toLowerCase()} to ${crossedName(a).toLowerCase()}`)
  else if (a.width !== b.width)
    add('crossing', `${crossedName(a)} width: ${len(b.width)} to ${len(a.width)}`)
  // The road's own strips, compared as on the street pages.
  if (a.crosses === 'road' && b.crosses === 'road') {
    for (const c of diffStreets({ kind: 'street', segments: a.segments }, { kind: 'street', segments: b.segments }, units)) {
      if (!c.text.startsWith('Right of way:'))
        out.push({ kind: c.kind, text: c.text, segments: c.segments, marks: [] })
    }
  }
  return out.map((c, i) => ({ n: i + 1, ...c }))
}
