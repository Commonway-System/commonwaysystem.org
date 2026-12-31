// "What changed" between two versions of what people see, by face and step.
// Marks: `face:<id>` (every step), `face:<id>@<step id>`, `step:<id>`.

import type { Change } from '../types'
import type { Device, Face, FacesConfig } from './types'
import { deviceExtras, deviceName, hasState, lower, stateOf, stateWords } from './words'

const real = (f: Face | undefined): Device[] => (f?.shows ?? []).filter(d => d.type !== 'nothing')
const names = (ds: Device[]) => ds.map(d => lower(deviceName(d))).join(', ')
/** "Drivers see" as the start of a line: "Drivers". */
const who = (f: Face) => f.who.replace(/\s+see$/, '')

export function diffFaces(current: FacesConfig, previous: FacesConfig): Change[] {
  const out: Omit<Change, 'n'>[] = []
  const add = (kind: Change['kind'], text: string, ...marks: string[]) => out.push({ kind, text, segments: [], marks })

  for (const f of current.faces) {
    const was = previous.faces.find(p => p.id === f.id)
    const [now, old] = [real(f), real(was)]
    const mark = `face:${f.id}`
    const same = (d: Device) => old.find(o => o.id === d.id)
    const fresh = now.filter(d => !same(d))
    const gone = old.filter(o => !now.some(d => d.id === o.id))
    if (fresh.length)
      add('added', `${who(f)}, added: ${names(fresh)}`, mark)
    if (gone.length)
      add('removed', `${who(f)}, removed: ${names(gone)}`, mark)
    for (const d of now) {
      const o = same(d)
      if (!o)
        continue
      const [a, b] = [deviceName(o), deviceName(d)]
      if (a !== b)
        add('changed', `${who(f)}: now ${lower(b)}, was ${lower(a)}`, mark)
      const [ea, eb] = [deviceExtras(o), deviceExtras(d)]
      for (const e of eb.filter(x => !ea.includes(x))) add('added', `${who(f)}, ${lower(b)}: ${e} added`, mark)
      for (const e of ea.filter(x => !eb.includes(x))) add('removed', `${who(f)}, ${lower(b)}: ${e} removed`, mark)
    }
  }
  for (const f of previous.faces) {
    if (!current.faces.some(c => c.id === f.id) && real(f).length)
      add('removed', `${who(f)}, removed: ${names(real(f))}`)
  }

  const label = (c: FacesConfig, i: number) => `step ${i + 1}${c.steps[i].title ? ` (${lower(c.steps[i].title!)})` : ''}`
  // A single step on either side is a still picture: there is no order to compare.
  if (current.steps.length > 1 && previous.steps.length > 1) {
    current.steps.forEach((s, i) => {
      const old = previous.steps.find(p => p.id === s.id)
      if (!old) {
        add('added', `Added: ${label(current, i)}`, `step:${s.id}`)
        return
      }
      for (const f of current.faces) {
        for (const d of f.shows.filter(hasState)) {
          const o = previous.faces.find(p => p.id === f.id)?.shows.find(x => x.id === d.id && x.type === d.type)
          if (!o)
            continue
          const [a, b] = [stateWords(o, stateOf(o, old)), stateWords(d, stateOf(d, s))]
          if (a !== b)
            add('changed', `${who(f)}, ${label(current, i)}: now ${lower(b)} (was ${lower(a)})`, `face:${f.id}@${s.id}`)
        }
      }
    })
    previous.steps.forEach((s, i) => {
      if (!current.steps.some(c => c.id === s.id))
        add('removed', `Removed: ${label(previous, i)}`)
    })
  }
  return out.map((c, i) => ({ n: i + 1, ...c }))
}
