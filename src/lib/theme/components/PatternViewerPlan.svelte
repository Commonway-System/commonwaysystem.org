<script lang="ts">
  import { onMount } from 'svelte'
  import { accessibleSymbol, APRON_FLARE, artScale, barrierTop, BAY_WORDS, bayLayout, bayWord, bayWordLength, bikeLaneSymbol, brickJoints, CONFLICT_DASH, CONFLICT_GAP, crosswalkRamp, diners, DINING_STEP, diningTop, drivewaysBeside, EDGE_BEAM, edgeBeamTop, fillOf, isVehicle, laneArrow, makeIds, mixOf, ON_BIKE_STYLE, onBikePaint, makeStamps, PATH_CENTER_DASH, PATH_CENTER_STEP, patternDefs, bareTrack, railCrossing, rails, RAMP_LENGTH, RUMBLE_WIDTH, rumbleRuns, runTop, seedOf, sharrow, streetItemTop, userTop, vehicleTop, water } from '$lib/viewer/art'
  import { BAY_CAR_WIDTH, barrierRuns, bayAt, bayLabel, blocksDriveway, surfaceOf, breakpoints, crossing, crossStreetSpan, crosswalkReaches, drivewaySpan, featureLabel, isBrick, isGrassed, isRail, isRaised, isRaisedBuffer, isSqueezed, isUnpaved, levelOf, onCrossStreet, onWalkway, openCurbLabel, parkingBarred, resolveBays, RUN_ITEMS, roadAfter, STALL_LENGTH, markingOf, OVERRIDE_LABELS, segmentLabel, spanEnds, spread, widthsAt } from '$lib/viewer/geometry'
  import { formatLength } from '$lib/viewer/state'
  import type { RendererProps, Segment, StreetConfig, StreetFeature } from '$lib/viewer/types'

  import '../styles/viewer-profile.css'

  // Top-down renderer: the street runs left to right; the cross-section's
  // left edge is the top band. Drawn to one scale in both directions, from
  // the same configuration as the cross-section, plus the things that sit
  // at a spot along the street (features) and the stretches where the shape
  // changes (overrides, e.g. a curb extension).
  const { entry, units, annotations, cut, changes, descriptionId, label, expanded }: RendererProps = $props()
  const uid = $props.id()

  let box: HTMLDivElement | undefined = $state()
  let boxW = $state(720)
  let boxH = $state(405)
  // In full view on a tall, narrow screen (a phone held upright) the street
  // is drawn running up and down so it fills the screen. The layout is done
  // in landscape, in a box with width and height swapped, then turned a
  // quarter turn (left edge of the cross-section stays on the left).
  const portrait = $derived(expanded && boxH > boxW * 1.15)
  const w = $derived(portrait ? boxH : boxW)
  const h = $derived(portrait ? boxW : boxH)

  onMount(() => {
    if (!box)
      return
    const ro = new ResizeObserver(([e]) => {
      if (e.contentRect.width > 0 && e.contentRect.height > 0) {
        boxW = e.contentRect.width
        boxH = e.contentRect.height
      }
    })
    ro.observe(box)
    return () => ro.disconnect()
  })

  // A turning circle has its own drawing here, so the override that gives the cross-section its widths there is left out.
  const config = $derived.by(() => {
    if (entry.config?.kind !== 'street')
      return undefined
    const c = resolveBays(entry.config)
    return c.turnaround ? { ...c, overrides: c.overrides?.filter(o => o.type !== 'turnaround') } : c
  })
  const badgeForSeg = $derived(new Map(changes.flatMap(c => c.segments.map(id => [id, c.n] as const))))
  const badgeForMark = $derived(new Map(changes.flatMap(c => c.marks.map(id => [id, c.n] as const))))

  const LANES = new Set<Segment['type']>(['travel-lane', 'turn-lane', 'transit-lane'])
  const ARROWED = new Set<Segment['type']>(['travel-lane', 'turn-lane', 'transit-lane', 'bike-lane', 'protected-bike-lane'])

  /** Segment index range a feature spans: its `across` list, or the roadway (everything between the curbs). */
  function spanOf(c: StreetConfig, f: { across?: string[] }) {
    const idx = f.across?.length
      ? f.across.map(id => c.segments.findIndex(s => s.id === id)).filter(i => i >= 0)
      : c.segments.map((s, i) => (isRaised(s) ? -1 : i)).filter(i => i >= 0)
    return idx.length ? [Math.min(...idx), Math.max(...idx)] : [0, c.segments.length - 1]
  }

  const P = $derived.by(() => {
    if (!config)
      return undefined
    const m = 14
    const font = w < 480 ? 10 : 11.5
    const hasSegBadges = changes.some(c => c.segments.length)
    const leftPad = hasSegBadges ? 26 : 0
    // Feature and override labels sit in one row above the street, or two
    // when they wouldn't fit side by side.
    const markTexts = [
      // The small crossings onto a boarding island go unnamed: the island's own label covers them.
      ...(config.features ?? []).filter(f => !(f.type === 'raised-crosswalk' && f.across?.length && (config.overrides ?? []).some(o => f.at > o.from && f.at < o.to))).map(f => ({ id: f.id, at: f.at, text: featureLabel(f) })),
      ...config.segments.flatMap(s => (s.bays ?? []).map((b, k) => ({ id: `${s.id}-${k}`, at: b.at, text: bayLabel(s, b.use)[0] }))),
      ...(config.overrides ?? []).filter(o => o.type !== 'curb-bay' && o.type !== 'wide-bay' && o.type !== 'turnaround').map(o => ({ id: o.id, at: (o.from + o.to) / 2, text: o.label ?? OVERRIDE_LABELS[o.type] })),
      ...(config.turnaround ? [{ id: 'turnaround', at: config.turnaround.at, text: config.turnaround.bar ? 'Turning area' : 'Turning circle' }, ...(config.turnaround.link ? [{ id: 'link', at: config.turnaround.at + (config.turnaround.bar ?? config.turnaround.diameter) / 2 + 25, text: 'Path through' }] : [])] : []),
    ].sort((a, b) => a.at - b.at)
    const markW = Math.max(0, ...markTexts.map(mk => mk.text.length * (font - 0.5) * 0.56)) + 10
    const twoRows = markTexts.length * markW > w - 2 * m
    const markRows = annotations.labels && markTexts.length ? (twoRows ? 2 : 1) : 0
    const topPad = 8 + markRows * (font + 6) + (markRows ? 6 : 0) + (changes.some(c => c.marks.length) ? 22 : 0)
    const sections = config.sections ?? []
    // Cut labels go on two rows where neighbors would run into each other.
    const bottomPad = 8 + (sections.length ? font + 8 : 0) + (annotations.dimensions ? font + 14 : 0)

    const probe = breakpoints(config, config.length ?? 1000)
    const ta = config.turnaround
    const deckW = Math.max(...probe.map(x => widthsAt(config, x).reduce((a, b) => a + b, 0)))
    // On a bridge, water past both edges.
    const shore = config.bridge ? Math.max(8, deckW * 0.18) : 0
    const maxTotal = 2 * shore + Math.max(ta ? ta.diameter + 2 * (ta.walk ?? 0) + 6 : 0, deckW)
    const availW = w - 2 * m - leftPad
    const availH = Math.max(h - topPad - bottomPad, 20)
    let scale: number
    let length: number
    if (config.length) {
      length = config.length
      scale = Math.min(availW / length, availH / maxTotal)
    }
    else {
      // Long enough to show everything placed along the street, plus room either side.
      const needed = Math.max(
        80,
        ...(config.features ?? []).map(f => f.at + (f.length ?? defaultLength(f)) / 2 + 30),
        ...config.segments.flatMap(s => (s.bays ?? []).map(b => b.at + b.length / 2 + 10)),
        ...(config.overrides ?? []).filter(o => o.type !== 'curb-bay').map(o => o.to + (o.taper ?? 0) + 30),
        ...(config.sections ?? []).map(sec => sec.at + 30),
        ta ? ta.at + ta.diameter / 2 + (ta.walk ?? 0) + 45 : 0,
      )
      scale = availH / maxTotal
      length = availW / scale
      if (length < needed) {
        length = needed
        scale = availW / length
      }
      else if (length > 400) {
        length = 400
        scale = availW / length
      }
    }
    // Each cut label takes the first row where it clears its neighbors, and stays inside the drawing.
    const cutLabels = new Map<string, { x: number, row: number }>()
    {
      const ends: number[] = []
      for (const sec of [...sections].sort((a, b) => a.at - b.at)) {
        const half = sec.label.length * (font - 1) * 0.27
        const x = Math.min(Math.max(m + leftPad + sec.at * scale, m + half), w - m - half)
        let row = ends.findIndex(end => end + 6 <= x - half)
        if (row < 0)
          row = ends.length
        ends[row] = x + half
        cutLabels.set(sec.id, { x, row })
      }
    }
    const x0 = m + leftPad
    const streetH = maxTotal * scale
    const y0 = topPad + (availH - streetH) / 2
    const X = (ft: number) => x0 + ft * scale

    // Each segment's top edge and width at every breakpoint.
    const xs = breakpoints(config, length)
    const at = xs.map((x) => {
      const ws = widthsAt(config, x)
      const total = ws.reduce((a, b) => a + b, 0)
      // Keep the street centered where its total width changes.
      let y = y0 + ((maxTotal - total) * scale) / 2
      return ws.map((wd) => {
        const top = y
        y += wd * scale
        return { top, bottom: y }
      })
    })
    const bandAt = (i: number, ft: number) => {
      const ws = widthsAt(config, ft)
      const total = ws.reduce((a, b) => a + b, 0)
      let y = y0 + ((maxTotal - total) * scale) / 2
      for (let k = 0; k < i; k++) y += ws[k] * scale
      return { top: y, bottom: y + ws[i] * scale }
    }

    const isBike = (t: Segment['type']) => t === 'bike-lane' || t === 'protected-bike-lane'
    const bands = config.segments.map((s, i) => {
      const top = xs.map((x, k) => `${X(x)},${at[k][i].top}`)
      const bottom = xs.map((x, k) => `${X(x)},${at[k][i].bottom}`).reverse()
      const edge = xs.map((x, k) => `${k ? 'L' : 'M'} ${X(x)} ${at[k][i].bottom}`).join(' ')
      return { s, i, points: [...top, ...bottom].join(' '), edge, base: at[0][i] }
    })

    // Markings on the boundary between two neighboring strips. A strip can be
    // zero wide over part of the street (a curb extension's planting exists
    // only inside its stretch), so neighbors are found stretch by stretch,
    // between breakpoints, among the strips actually there; a pair's
    // consecutive stretches are joined into one line so dashes run on.
    const runs: { i: number, j: number, k0: number, k1: number }[] = []
    for (let k = 0; k < xs.length - 1; k++) {
      const ws = widthsAt(config, (xs[k] + xs[k + 1]) / 2)
      const shown = ws.flatMap((wd, i) => wd > 0.05 ? [i] : [])
      for (let n = 0; n < shown.length - 1; n++) {
        const [i, j] = [shown[n], shown[n + 1]]
        const last = runs.findLast(r => r.i === i && r.j === j)
        if (last && last.k1 === k)
          last.k1 = k + 1
        else
          runs.push({ i, j, k0: k, k1: k + 1 })
      }
    }
    // Driveway openings (ft along the street) on a strip's side of the street.
    const features = config.features ?? []
    const openings = (idx: number) => drivewaysBeside(features, config.segments, idx).map(({ f }) => drivewaySpan(f))
    const curbDiff = (a: Segment, b: Segment) => !config.curbless && levelOf(a) !== levelOf(b)
    const markings: { d: string, cls: string, dash: string, style?: string, w?: number, over?: boolean }[] = runs.flatMap(({ i, j, k0, k1 }) => {
      const s = config.segments[i]
      const next = config.segments[j]
      const pair = (a: Segment['type'], b: Segment['type']) => (s.type === a && next.type === b) || (s.type === b && next.type === a)
      const pts = (d: number) => xs.slice(k0, k1 + 1).map((x, n) => [x, at[k0 + n][i].bottom + d] as const)
      const off = (d: number) => pts(d).map(([x, y], n) => `${n ? 'L' : 'M'} ${X(x)} ${y}`).join(' ')
      // The same line, but only outside (or only inside) the given stretches.
      const piece = (d: number, gaps: [number, number][], inside: boolean) => {
        const p = pts(d)
        let out = ''
        for (let n = 0; n < p.length - 1; n++) {
          const [[xa, ya], [xb, yb]] = [p[n], p[n + 1]]
          const yAt = (x: number) => ya + ((yb - ya) * (x - xa)) / Math.max(xb - xa, 1e-6)
          // Cut [xa, xb] at the gaps' ends, keeping the pieces on the wanted side.
          const cuts = [xa, ...gaps.flat().filter(g => g > xa && g < xb), xb].sort((u, v) => u - v)
          for (let c = 0; c < cuts.length - 1; c++) {
            const mid = (cuts[c] + cuts[c + 1]) / 2
            if (gaps.some(([g0, g1]) => mid > g0 && mid < g1) === inside)
              out += `M ${X(cuts[c])} ${yAt(cuts[c])} L ${X(cuts[c + 1])} ${yAt(cuts[c + 1])} `
          }
        }
        return out.trim()
      }
      const edge = off(0)
      // Nothing can be painted on gravel: only a curb or the lane's outer edge shows.
      if (isUnpaved(s) || isUnpaved(next))
        return LANES.has(s.type) && LANES.has(next.type) ? [] : [{ d: edge, cls: curbDiff(s, next) ? 'curb-line' : 'edge', dash: '' }]
      // A driveway opening interrupts the painted lines of a parking lane or
      // buffer on its side; a buffer's stripes turn dashed across it.
      const gaps = [...(s.type === 'parking' || s.type === 'buffer' ? openings(i) : []), ...(next.type === 'parking' || next.type === 'buffer' ? openings(j) : [])]
      const dashed = `${2 * scale} ${2 * scale}`
      // A buffer paved at sidewalk level has no paint, only its edges.
      if (isRaisedBuffer(s) || isRaisedBuffer(next))
        return [{ d: edge, cls: curbDiff(s, next) ? 'curb-line' : 'edge', dash: '' }]
      // Every buffer has a white stripe down each side, just inside its edge.
      if (s.type === 'buffer' || next.type === 'buffer') {
        const stripe = (d: number) => gaps.length
          ? [{ d: piece(d, gaps, false), cls: 'mk-white', dash: '' }, { d: piece(d, gaps, true), cls: 'mk-white', dash: dashed }]
          : [{ d: off(d), cls: 'mk-white', dash: '' }]
        return [
          ...(curbDiff(s, next) ? [{ d: edge, cls: 'curb-line', dash: '' }] : []),
          ...(s.type === 'buffer' ? stripe(-1.6) : []),
          ...(next.type === 'buffer' ? stripe(1.6) : []),
        ]
      }
      // A platform's detectable warning strip, 2 ft deep along each edge beside a lane.
      if ((s.type === 'platform' && LANES.has(next.type)) || (next.type === 'platform' && LANES.has(s.type)))
        return [{ d: off((s.type === 'platform' ? -1 : 1) * scale), cls: 'mk-dw', dash: '', w: 2 * scale }, { d: edge, cls: 'curb-line', dash: '' }]
      if (curbDiff(s, next))
        return [{ d: edge, cls: 'curb-line', dash: '' }]
      if (s.type === 'divider' || next.type === 'divider')
        return [{ d: edge, cls: 'edge', dash: '' }]
      if ((s.line === 'dashed' || next.line === 'dashed') && (LANES.has(s.type) || LANES.has(next.type)))
        return [{ d: edge, cls: 'mk-white', dash: `${3 * scale} ${3 * scale}`, over: true }]
      // A road's edge line, beside its shoulder: yellow on a divided road's median side.
      if ((s.type === 'shoulder' && LANES.has(next.type)) || (next.type === 'shoulder' && LANES.has(s.type)))
        return [{ d: edge, cls: [s, next].some(q => q.type === 'shoulder' && q.variant === 'inside') ? 'mk-yellow' : 'mk-white', dash: '' }]
      // A roadway with no center line.
      if (LANES.has(s.type) && LANES.has(next.type) && s.marking === 'none' && next.marking === 'none')
        return []
      // Two tracks side by side have no paint between them.
      if (isRail(s) && isRail(next))
        return []
      if (LANES.has(s.type) && LANES.has(next.type)) {
        if (s.type === 'turn-lane' || next.type === 'turn-lane')
          return [{ d: edge, cls: 'mk-yellow', dash: '' }]
        if ((s.direction ?? 'outbound') !== (next.direction ?? 'outbound'))
          return [{ d: off(-1.6), cls: 'mk-yellow', dash: '' }, { d: off(1.6), cls: 'mk-yellow', dash: '' }]
        return [{ d: edge, cls: 'mk-white', dash: `${10 * scale} ${30 * scale}` }]
      }
      // Parking with no painted line (a yield street).
      if ((s.type === 'parking' && s.marking === 'none') || (next.type === 'parking' && next.marking === 'none'))
        return []
      if ([s.type, next.type].some(t => LANES.has(t)) && [s.type, next.type].some(t => t === 'bike-lane' || t === 'parking'))
        return [{ d: gaps.length ? piece(0, gaps, false) : edge, cls: 'mk-white', dash: '' }]
      if (pair('bike-lane', 'parking'))
        return [{ d: gaps.length ? piece(0, gaps, false) : edge, cls: 'mk-white', dash: '' }]
      return [{ d: edge, cls: 'edge', dash: '' }]
    })
    // A two-way bike lane: a dotted yellow center line between the two
    // directions (NACTO's Urban Bikeway Design Guide): 2 ft dots every 6 ft.
    for (const b of bands) {
      if (isBike(b.s.type) && b.s.direction === 'both')
        markings.push({ d: xs.map((x, k) => `${k ? 'L' : 'M'} ${X(x)} ${(at[k][b.i].top + at[k][b.i].bottom) / 2}`).join(' '), cls: 'mk-yellow', dash: `${2 * scale} ${4 * scale}`, style: surfaceOf(b.s) === 'green' ? ON_BIKE_STYLE : undefined })
    }

    for (const b of bands) {
      const midline = (d: number) => xs.map((x, k) => `${k ? 'L' : 'M'} ${X(x)} ${(at[k][b.i].top + at[k][b.i].bottom) / 2 + d}`).join(' ')
      // A path's dashed center line.
      if (b.s.type === 'path' && markingOf(b.s) !== 'none')
        markings.push({ d: midline(0), cls: markingOf(b.s) === 'path-center-white' ? 'mk-white' : 'mk-yellow', dash: `${PATH_CENTER_DASH * scale} ${(PATH_CENTER_STEP - PATH_CENTER_DASH) * scale}` })
      // Rails, on ties where the track bed is gravel.
      if (isRail(b.s)) {
        if (surfaceOf(b.s) === 'gravel')
          markings.push({ d: midline(0), cls: 'mk-tie', dash: `${0.8 * scale} ${1.4 * scale}`, w: 8.4 * scale })
        markings.push(...[-2.35, 2.35].map(d => ({ d: midline(d * scale), cls: 'mk-rail', dash: '', w: Math.max(1.2, 0.25 * scale) })))
      }
      // A ditch: its bottom, darker than its slopes.
      if (b.s.type === 'ditch')
        markings.push({ d: midline(0), cls: 'mk-ditch', dash: '', w: b.s.width * 0.24 * scale })
      // A rumble strip along the lane, broken for bikes.
      if (b.s.rumble) {
        const laneAbove = b.i > 0 && LANES.has(config.segments[b.i - 1].type)
        for (const [r0, r1] of rumbleRuns(b.s.rumble, 0, length)) {
          const band = bandAt(b.i, r0)
          const ry = laneAbove ? band.top + (0.4 + RUMBLE_WIDTH / 2) * scale + 1 : band.bottom - (0.4 + RUMBLE_WIDTH / 2) * scale - 1
          markings.push({ d: `M ${X(r0)} ${ry} H ${X(r1)}`, cls: 'mk-rumble', dash: `${Math.max(0.7 * scale, 1.2)} ${Math.max(0.7 * scale, 1.2)}`, w: Math.max(RUMBLE_WIDTH * scale, 2.5) })
        }
      }
    }

    // A detectable edge: ribs along the path that a foot or a cane can feel.
    for (const b of bands) {
      if (b.s.variant === 'detectable-edge')
        markings.push({ d: xs.map((x, k) => `${k ? 'L' : 'M'} ${X(x)} ${(at[k][b.i].top + at[k][b.i].bottom) / 2}`).join(' '), cls: 'edge', dash: '' })
    }

    // A crosswalk paves every planting strip it crosses (a curb extension's,
    // or the strip beside the sidewalk) as a walkway to the sidewalk.
    const walks = bands.filter(b => b.s.type === 'furnishing').flatMap(b => (config.features ?? [])
      .filter(f => (f.type === 'crosswalk' || f.type === 'raised-crosswalk') && crosswalkReaches(f, config.segments, b.i))
      .flatMap((f) => {
        const half = (f.length ?? 10) / 2
        const band = bandAt(b.i, f.at)
        return band.bottom - band.top > 0.5 ? [{ key: `${b.s.id}-${f.id}`, x: X(f.at - half), w: 2 * half * scale, y: band.top, h: band.bottom - band.top }] : []
      }))

    // A driveway paves each planting strip on its side as its apron, flared
    // toward the road; a bike lane there gets the conflict marking.
    const aprons = bands.filter(b => b.s.type === 'furnishing').flatMap(b => drivewaysBeside(features, config.segments, b.i).flatMap(({ f, roadAfter }) => {
      const [d0, d1] = drivewaySpan(f)
      const band = bandAt(b.i, f.at)
      if (band.bottom - band.top < 0.5)
        return []
      const fl = Math.min(APRON_FLARE, (d1 - d0) / 2)
      const [yFar, yRoad] = roadAfter ? [band.top, band.bottom] : [band.bottom, band.top]
      return [{ key: `${b.s.id}-${f.id}`, points: `${X(d0)},${yFar} ${X(d0 - fl)},${yRoad} ${X(d1 + fl)},${yRoad} ${X(d1)},${yFar}` }]
    }))
    // The driveway opening's two edges, a white line across each parking lane on its side.
    const openingLines = bands.filter(b => b.s.type === 'parking').flatMap(b => openings(b.i).flatMap(([d0, d1]) => {
      const band = bandAt(b.i, (d0 + d1) / 2)
      return band.bottom - band.top < 0.5 ? [] : [d0, d1].map(d => ({ key: `${b.s.id}-${d}`, d: `M ${X(d)} ${band.top} V ${band.bottom}` }))
    }))
    // A brick parking lane or buffer is plain asphalt across a driveway opening on its side.
    const openingAsphalt = bands.filter(b => (b.s.type === 'parking' || b.s.type === 'buffer') && isBrick(b.s)).flatMap(b => openings(b.i).flatMap(([d0, d1]) => {
      const band = bandAt(b.i, (d0 + d1) / 2)
      return band.bottom - band.top < 0.5 ? [] : [{ key: `${b.s.id}-${d0}`, x: X(d0), w: (d1 - d0) * scale, y: band.top, h: band.bottom - band.top }]
    }))
    const conflicts = bands.filter(b => isBike(b.s.type)).flatMap(b => drivewaysBeside(features, config.segments, b.i).flatMap(({ f }) => {
      if (!f.conflictMarking)
        return []
      const [d0, d1] = drivewaySpan(f)
      const band = bandAt(b.i, f.at)
      const gaps: { x: number, w: number }[] = []
      for (let a = d0 + CONFLICT_DASH; a < d1; a += CONFLICT_DASH + CONFLICT_GAP)
        gaps.push({ x: X(a), w: Math.min(CONFLICT_GAP, d1 - a) * scale })
      const inset = Math.max(1.2, 0.4 * scale)
      return [{ key: `${b.s.id}-${f.id}`, gaps, top: band.top, bottom: band.bottom, x0: X(d0), x1: X(d1), lines: [band.top + inset, band.bottom - inset], green: surfaceOf(b.s) === 'green' }]
    }))

    // Parking stalls: a white T at each stall line, on the edge nearest the
    // travel lane; none where the lane narrows (a curb extension).
    const stalls = bands.filter(b => b.s.type === 'parking' && markingOf(b.s) === 'stalls').flatMap((b) => {
      // The nearest strips with width on each side; the T goes on the edge
      // toward the travel lane (or, failing that, the road-level side).
      const prev = config.segments.slice(0, b.i).findLast(sg => sg.width > 0)
      const next = config.segments.slice(b.i + 1).find(sg => sg.width > 0)
      const lane = (sg?: Segment) => sg !== undefined && LANES.has(sg.type)
      const streetTop = lane(prev) || lane(next) ? lane(prev) : prev !== undefined && !isRaised(prev)
      if (!lane(prev) && !lane(next) && streetTop === (next !== undefined && !isRaised(next)))
        return []
      const tb = Math.max(scale / 2, 1.5)
      const out = []
      for (let ft = STALL_LENGTH; ft < length; ft += STALL_LENGTH) {
        const band = bandAt(b.i, ft)
        if (band.bottom - band.top < b.s.width * scale * 0.95 || parkingBarred(config.features, config.segments, b.i, ft - 2, ft + 2) || (b.s.bays?.length && bayAt(b.s, ft)?.use !== 'parking'))
          continue
        const edgeY = streetTop ? band.top + 1.2 * scale : band.bottom - 1.2 * scale - tb
        const stemY = streetTop ? edgeY + tb : edgeY - 2.5 * scale
        out.push({ key: `${b.s.id}-${ft}`, brick: isBrick(b.s), bar: { x: X(ft - 2), y: edgeY, w: 4 * scale, h: tb }, stem: { x: X(ft) - tb / 2, y: stemY, w: tb, h: 2.5 * scale } })
      }
      return out
    })

    // Direction arrows, every 80 ft, starting clear of the strip labels.
    const labelChars = annotations.labels || annotations.dimensions
      ? Math.max(0, ...config.segments.map(sg => [annotations.labels ? segmentLabel(sg) : '', annotations.dimensions ? formatLength(sg.width, units) : ''].filter(Boolean).join(' · ').length))
      : 0
    const firstArrow = Math.max(30, (labelChars * font * 0.56 + 40) / scale)
    const labelEnd = (labelChars * font * 0.56 + 12) / scale
    const arrowStep = Math.min(80, Math.max(30, length - firstArrow - 10))
    // Where the strips give way to a dead end's turning area, ft.
    // Tracks crossing the street keep arrows, trees and posts well clear.
    const byTracks = (ft: number, clear: number) => features.some(f => f.crossStreet?.carries === 'rail' && f.crossStreet.grade !== 'under' && ft > crossStreetSpan(f)[0] - clear && ft < crossStreetSpan(f)[1] + clear)
    const stripEnd = ta ? ta.at - (ta.bar ? ta.bar / 2 : ta.diameter / 2) - (ta.walk ?? 0) : length
    const arrows = bands.filter(b => ARROWED.has(b.s.type) && !isRail(b.s) && !(LANES.has(b.s.type) && b.s.marking === 'none') && !isUnpaved(b.s)).flatMap((b) => {
      const out = []
      // Sharrows sit 100 to 250 ft apart (NACTO), not at the arrows' closer step.
      const step = markingOf(b.s) === 'sharrow' ? Math.max(100, arrowStep) : arrowStep
      for (let ft = firstArrow; ft < length - 10; ft += step) {
        const band = bandAt(b.i, ft)
        const bh = band.bottom - band.top
        // None on the turning area at a dead end.
        if (ft + 12 > stripEnd)
          break
        // None beside railroad tracks, where the approach has its own markings.
        if (byTracks(ft, isBike(b.s.type) ? 30 : 1000))
          continue
        // No bike lane symbol on a driveway's conflict marking.
        if (bh < 6 || (isBike(b.s.type) && drivewaysBeside(features, config.segments, b.i).some(({ f }) => ft >= drivewaySpan(f)[0] - 6 && ft <= drivewaySpan(f)[1] + 6)))
          continue
        out.push({ x: X(ft), y: (band.top + band.bottom) / 2, size: Math.min(bh * 0.32, 9), dir: b.s.direction ?? 'outbound', key: `${b.s.id}-${ft}`, bike: isBike(b.s.type), green: surfaceOf(b.s) === 'green', marking: markingOf(b.s), bh })
      }
      return out
    })

    // Items placed along each strip at their spacing.
    const items = bands.flatMap((b) => {
      const list = b.s.items ?? []
      const types = [...new Set(list.map(it => it.type))]
      return list.flatMap((it) => {
        const out = []
        const j = types.indexOf(it.type)
        const first = it.start ?? (it.spacing ? 0 : length / 2)
        for (let ft = first; ft <= length; ft += it.spacing ?? Number.POSITIVE_INFINITY) {
          const run = !it.spacing && RUN_ITEMS.has(it.type)
          // Nothing stands in a road crossing the drawing, or around a turning circle.
          if (!run && (onCrossStreet(features, ft, 10) || (ta && ft > ta.at - (ta.bar ? ta.bar / 2 + (ta.corner ?? 0) : ta.diameter / 2) - (ta.walk ?? 0) - 8)))
            continue
          if (!run && byTracks(ft, 24))
            continue
          const band = bandAt(b.i, ft)
          const bw = (band.bottom - band.top) / scale
          if (bw < 0.5 || isSqueezed(b.s, bw))
            continue
          // Nothing stands on a crosswalk's walkway or a driveway apron, and no tree within the clear-view distance beside a driveway.
          if ((b.s.type === 'furnishing' || b.s.type === 'verge' || (b.s.type === 'buffer' && it.spacing)) && onWalkway(config.features, ft))
            continue
          if (drivewaysBeside(features, config.segments, b.i).some(({ f }) => (b.s.type === 'furnishing' && ft >= drivewaySpan(f)[0] - APRON_FLARE && ft <= drivewaySpan(f)[1] + APRON_FLARE) || (it.type === 'tree' && blocksDriveway([f], config.segments, b.i, ft))))
            continue
          const across = it.offset !== undefined ? it.offset : types.length > 1 && it.type !== 'tree' ? ((j + 1) * bw) / (types.length + 1) : bw / 2
          out.push({ type: it.type, x: X(ft), y: band.top + across * scale, key: `${b.s.id}-${it.type}-${ft}`, continuous: run })
          if (!it.spacing)
            break
        }
        return out
      })
    })

    const streetTop = y0
    const streetBottom = y0 + streetH

    // Illustrated items and markings, drawn from above. The art runs along
    // its y axis, so each piece is turned 90 degrees: the street runs left to
    // right here. Arms and open sides reach toward the middle of the street.
    const ids = makeIds(uid)
    artScale(ids, undefined, scale)
    // Hue said again by pattern in the drawing styles without it: planting
    // is stippled (ink) or screened teal (print); a red surface is hatched
    // (ink) or screened dark (print); brick is screened teal (print).
    const pat = { stipple: fillOf(ids, 'stipple'), green: fillOf(ids, 'ht-t2'), hatch: fillOf(ids, 'hatch'), dark: fillOf(ids, 'ht-d3'), light: fillOf(ids, 'ht-d1'), brick: fillOf(ids, 'ht-t1') }
    // Stones on a gravel lane (Muted; the other styles already stipple or screen gravel).
    const stones = config.segments.some(isUnpaved) ? fillOf(ids, 'gravel') : undefined
    // A bridge: water from edge to edge, and the concrete edges the railings stand on.
    const beam = EDGE_BEAM * scale
    const river = config.bridge
      ? water(ids, x0, streetTop, length * scale, streetH, seedOf('water')) + [bandAt(0, 0).top - beam, bandAt(config.segments.length - 1, 0).bottom].map(y => edgeBeamTop(x0, y, length * scale, beam)).join('')
      : ''
    const patDefs = patternDefs(ids)
    const stamps = makeStamps(ids)
    const mid = (streetTop + streetBottom) / 2
    const turn = (x: number, y: number, inner: string) => `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(90) scale(${scale.toFixed(3)})">${inner}</g>`
    let art = ''
    for (const it of items) {
      if (it.continuous) {
        for (const [r0, r1] of it.type === 'railing' ? [[0, length]] : barrierRuns(config.features, 0, length))
          art += turn(X((r0 + r1) / 2), it.y, it.type === 'barrier' ? barrierTop(r1 - r0) : runTop(it.type, r1 - r0, it.y < mid ? 1 : -1))
        continue
      }
      // Toward the street's middle: art +x becomes plan +y after the turn.
      const toward = it.y < mid ? 1 : -1
      const strip = it.key.slice(0, it.key.lastIndexOf('-'))
      art += turn(it.x, it.y, stamps.use(`${strip}|${toward}`, () => streetItemTop(ids, it.type, seedOf(strip), toward)))
    }
    // People, bikes and slow vehicles on a shared surface or a path, one every
    // 22 ft or so in the data's order, scattered across it (seeded).
    for (const b of bands.filter(b => b.s.type === 'shared-zone' || b.s.type === 'path')) {
      const who = mixOf(b.s)
      let ft = labelEnd + 8
      for (let n = 0; who.length && ft < length - 6 && n < 60; n++) {
        const u = who[n % who.length]
        const sd = seedOf(b.s.id, 'plan', n)
        const band = bandAt(b.i, ft)
        const wd = (band.bottom - band.top) / scale
        const half = isVehicle(u) ? 4.5 : 1.8
        const toward = n % 2 === 0
        // Each keeps right: those heading left ride and walk in the upper half.
        const y = isVehicle(u) && wd < 18 ? wd / 2 : Math.min(wd - half, Math.max(half, wd * ((toward ? 0.08 : 0.55) + (sd % 100) * 0.0037)))
        // A vehicle appears once; people don't stand where a road crosses.
        if (wd > 2 * half - 1 && !(isVehicle(u) && n >= who.length) && !onCrossStreet(features, ft, 4) && !(ta && ft > ta.at - ta.diameter / 2 - 10))
          art += turn(X(ft), band.top + y * scale, userTop(u, sd, toward))
        ft += isVehicle(u) ? 34 : b.s.type === 'path' ? 26 : 14 + (sd % 7)
      }
    }
    // Outdoor dining: a table every DINING_STEP ft, some seats taken.
    for (const b of bands.filter(b => b.s.type === 'frontage-zone' && b.s.variant === 'dining')) {
      const sd = seedOf(b.s.id, 'dining')
      for (let n = 1; n * DINING_STEP < length; n++) {
        const band = bandAt(b.i, n * DINING_STEP)
        const who = diners(sd, n)
        art += turn(X(n * DINING_STEP), (band.top + band.bottom) / 2, stamps.use(`${b.s.id}|dining|${who}`, () => diningTop(sd, who)))
      }
    }
    // Curb bays: a truck or car in each, and the painted word or symbol
    // beside it, upright for the reader. Painted ends on an open curb lane.
    const bayLines: { key: string, d: string }[] = []
    for (const b of bands) {
      for (const bay of b.s.bays ?? []) {
        const band = bandAt(b.i, bay.at)
        const wd = (band.bottom - band.top) / scale
        const after = roadAfter(config.segments, b.i)
        // With no paint at all (a yield street) the parked cars themselves show where people park.
        if (b.s.marking === 'none' && bay.use === 'parking') {
          for (let ft = bay.at - bay.length / 2 + STALL_LENGTH / 2; ft < bay.at + bay.length / 2; ft += STALL_LENGTH)
            art += turn(X(ft), (band.top + band.bottom) / 2, vehicleTop('sedan', seedOf(b.s.id, `car${Math.round(ft)}`), after))
          continue
        }
        if (b.s.betweenBays === 'street')
          bayLines.push(...[bay.at - bay.length / 2, bay.at + bay.length / 2].map(d => ({ key: `${b.s.id}-${d}`, d: `M ${X(d)} ${bandAt(b.i, d).top} V ${bandAt(b.i, d).bottom}` })))
        if (bay.use === 'parking')
          continue
        const kind = bay.use === 'loading' ? 'truck' as const : 'sedan' as const
        const spot = bayLayout(bay, kind, wd)
        const mid = (band.top + band.bottom) / 2
        const carY = spot.aisle ? (after ? band.bottom - (BAY_CAR_WIDTH * scale) / 2 : band.top + (BAY_CAR_WIDTH * scale) / 2) : mid
        const flat = (x: number, y: number, inner: string) => `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(3)})">${inner}</g>`
        art += turn(X(spot.vehicle), carY, vehicleTop(kind, seedOf(b.s.id, 'car'), after))
        const [m0, m1] = spot.mark
        const word = BAY_WORDS[bay.use]
        if (bay.use === 'accessible' && (spot.aisle || m1 - m0 > 4.6))
          art += flat(X(spot.aisle ? bay.at : (m0 + m1) / 2), spot.aisle ? (after ? band.top + ((wd - BAY_CAR_WIDTH) * scale) / 2 : band.bottom - ((wd - BAY_CAR_WIDTH) * scale) / 2) : mid, accessibleSymbol())
        else if (word)
          art += flat(X((m0 + m1) / 2), mid, bayWord(word, Math.min(4.2, (m1 - m0 - 1) / bayWordLength(word, 1)), false))
      }
    }
    // Bike lanes: the bike lane symbol with its arrow ahead (art "toward the
    // reader" becomes leftward here, which is the inbound direction).
    // A shared travel lane gets a sharrow where its arrow would be.
    for (const a of arrows.filter(a => a.dir === 'both' && a.marking === 'sharrow')) {
      // Two-way shared lane: one sharrow each way, inbound in the upper half.
      const q = a.bh / 4
      art += turn(a.x, a.y - q, sharrow(true)) + turn(a.x, a.y + q, sharrow(false))
    }
    // Two-way bike lane: the symbol and arrow once each way, inbound in the upper half.
    for (const a of arrows.filter(a => a.dir === 'both' && a.bike && a.marking === 'bike-symbol')) {
      const q = a.bh / 4
      const ahead = 3.2 * scale
      art += onBikePaint(a.green, turn(a.x + ahead * 0.8, a.y - q, bikeLaneSymbol(true)) + turn(a.x - ahead, a.y - q, laneArrow(4.2, true))
        + turn(a.x - ahead * 0.8, a.y + q, bikeLaneSymbol(false)) + turn(a.x + ahead, a.y + q, laneArrow(4.2, false)))
    }
    for (const a of arrows.filter(a => a.dir !== 'both' && (a.bike || a.marking === 'sharrow'))) {
      const toward = a.dir === 'inbound'
      const ahead = (toward ? -1 : 1) * 3.2 * scale
      if (a.marking === 'sharrow')
        art += turn(a.x, a.y, sharrow(toward))
      else if (a.marking === 'bike-symbol')
        art += onBikePaint(a.green, turn(a.x - ahead * 0.8, a.y, bikeLaneSymbol(toward)) + turn(a.x + ahead, a.y, laneArrow(4.2, toward)))
    }
    art = stamps.defs() + art
    const bricks = config.segments.some(isBrick) ? brickJoints(ids, Math.max(scale, 3), true) : undefined
    // Sidewalk score joints every 5 ft.
    const joints = bands.filter(b => b.s.type === 'sidewalk' || b.s.type === 'frontage-zone').flatMap((b) => {
      const out = []
      for (let ft = 5; ft < length; ft += 5) {
        const band = bandAt(b.i, ft)
        if (band.bottom - band.top > 1)
          out.push({ key: `${b.s.id}-${ft}`, d: `M ${X(ft)} ${band.top} V ${band.bottom}` })
      }
      return out
    })
    const streetTopAt = y0
    // Roads crossing the drawing: the pavement edge to edge, the marked
    // crossing on every strip people walk or bike along, yield triangles, a
    // refuge island; a bridge is drawn last, over everything.
    const isWay = (s: Segment) => s.type === 'path' || s.type === 'sidewalk' || isBike(s.type)
    const crossStreets = features.filter(f => f.type === 'cross-street').map((f) => {
      const cs = f.crossStreet ?? {}
      const grade = cs.grade ?? 'level'
      const [d0, d1] = crossStreetSpan(f)
      const [xa, xb] = [X(d0), X(d1)]
      const xm = (xa + xb) / 2
      const road = (cs.carries ?? 'road') === 'road'
      // The street's own sidewalks and bike lanes, along its two sides.
      const walkW = road && grade === 'level' ? (cs.walk ?? 0) * scale : 0
      const bikeW = road && grade === 'level' ? (cs.bike ?? 0) * scale : 0
      const sides = walkW || bikeW
      const walkX = sides ? [xa, xb - walkW] : []
      const bikeX = bikeW ? [xa + walkW, xb - walkW - bikeW] : []
      const ways = grade === 'level' ? bands.filter(b => isWay(b.s)).map(b => ({ s: b.s, ...bandAt(b.i, f.at) })).filter(b => b.bottom - b.top > 1) : []
      // Bars run with the cars, so across the page's width: one every 4 ft of the road.
      const bars = ways.flatMap((wy) => {
        const out = []
        for (let ft = d0 + walkW / scale + 1; ft < d1 - walkW / scale - 1; ft += 4)
          out.push({ x: X(ft), w: 2 * scale, y: wy.top + 0.4 * scale, h: wy.bottom - wy.top - 0.8 * scale })
        return out
      })
      const dws = ways.filter(wy => !isBike(wy.s.type)).flatMap(wy => [xa + walkW - 2 * scale, xb - walkW].map(x => ({ x, w: 2 * scale, y: wy.top, h: wy.bottom - wy.top })))
      const top = ways.length ? Math.min(...ways.map(wy => wy.top)) : 0
      const bottom = ways.length ? Math.max(...ways.map(wy => wy.bottom)) : 0
      // Yield triangles, points toward whoever gives way: on each approach of the road, or of each path.
      const t = 1.1 * scale
      let teeth = ''
      if (ways.length && cs.yields !== 'path') {
        // Drivers keep right: coming down the page they are on its left half.
        for (const [x0, x1, y, dir] of [[xa + walkW, xm, top - 5 * scale, -1], [xm, xb - walkW, bottom + 5 * scale, 1]] as const) {
          for (let x = x0 + 1.5 * t; x < x1 - t; x += 2.6 * t)
            teeth += `M ${x - t} ${y} H ${x + t} L ${x} ${y + dir * 2 * t} Z `
        }
      }
      else {
        for (const wy of ways) {
          for (const [x, dir] of [[xa - 5 * scale, -1], [xb + 5 * scale, 1]] as const) {
            for (let y = wy.top + 1.2 * t; y < wy.bottom - 0.6 * t; y += 2.6 * t)
              teeth += `M ${x} ${y - t} V ${y + t} L ${x + dir * 2 * t} ${y} Z `
          }
        }
      }
      const half = ((cs.refuge ?? 0) / 2) * scale
      const gap = 1 * scale
      const isle = cs.refuge && ways.length ? [[streetTop, top - gap], [bottom + gap, streetBottom]].map(([a, b]) => ({ y: Math.max(a, streetTop), h: Math.min(b, streetBottom) - Math.max(a, streetTop) })).filter(r => r.h > 1) : []
      // Railroad tracks draw their own crossing from the strips they meet.
      const track = { cs, at: f.at, X, scale, stipple: pat.stipple, dots: pat.light }
      const rail = cs.carries !== 'rail' || grade === 'under'
        ? undefined
        : grade === 'over'
          ? { ground: bareTrack(track, streetTop, streetBottom) + rails(track, streetTop, streetBottom), over: '' }
          : railCrossing({
              ...track,
              length,
              // Only the lanes' own labels are in the marking's way.
              labelEnd: (Math.max(0, ...bands.filter(b => LANES.has(b.s.type)).map(b => bandLabel(b.s).length)) * font * 0.56 + 12) / scale,
              bands: bands.map(b => ({
                kind: LANES.has(b.s.type) ? 'lane' as const : isBike(b.s.type) ? 'bike' as const : ['sidewalk', 'path', 'platform', 'shared-zone'].includes(b.s.type) ? 'walk' as const : ['furnishing', 'median', 'verge', 'ditch', 'curb', 'divider'].includes(b.s.type) ? 'bed' as const : 'road' as const,
                direction: b.s.direction ?? 'outbound',
                ...bandAt(b.i, f.at),
              })).filter(b => b.bottom - b.top > 0.5),
            }, ids.next('rr'))
      // Rail strips running on across this road: the crossing a 'rail' cross
      // street draws, built in its own frame and turned a quarter turn, so
      // the road runs down the page.
      let across: { ground: string, over: string } | undefined
      const tracksAt = cs.acrossTracks && road && grade === 'level'
        ? config.segments.flatMap((s, i) => isRail(s) ? [(bandAt(i, f.at).top + bandAt(i, f.at).bottom) / 2] : [])
        : []
      if (tracksAt.length) {
        const [walk, bike] = [cs.walk ?? 0, cs.bike ?? 0]
        const lane = (d1 - d0 - 2 * walk - 2 * bike) / 2
        // Left to right on the page; drivers heading down it keep to the left half.
        let x = xa
        const strips = ([['walk', walk, 'outbound'], ['bike', bike, 'outbound'], ['lane', lane, 'outbound'], ['lane', lane, 'inbound'], ['bike', bike, 'inbound'], ['walk', walk, 'inbound']] as const).flatMap(([kind, wd, direction]) => {
          const x0 = x
          x += wd * scale
          return wd > 0 ? [{ kind, direction, top: -x, bottom: -x0 }] : []
        }).reverse()
        const centers = tracksAt.map(y => (y - streetTopAt) / scale)
        const built = railCrossing({
          cs: { ...cs, tracks: centers.length, spacing: centers.length > 1 ? centers[1] - centers[0] : undefined },
          at: (centers[0] + centers.at(-1)!) / 2,
          X: ft => streetTopAt + ft * scale,
          scale,
          // Ending at the tracks leaves out the pavement marking, which has no room here.
          length: (centers[0] + centers.at(-1)!) / 2,
          labelEnd: maxTotal,
          bands: strips,
          stipple: pat.stipple,
          dots: pat.light,
        }, ids.next('rr'))
        across = { ground: `<g transform="rotate(90)">${built.ground}</g>`, over: `<g transform="rotate(90)">${built.over}</g>` }
      }
      return { f, grade, road, rail, raised: !!cs.raised, xa, xb, xm, ways, bars, dws, teeth, half, isle, walkW, bikeW, walkX, bikeX, across }
    })
    const feats = (config.features ?? []).filter(f => f.type !== 'cross-street').map((f) => {
      const len = (f.length ?? defaultLength(f)) * scale
      if (f.type === 'crosswalk' || f.type === 'raised-crosswalk') {
        // Stripes every 4 ft across the strips the crosswalk crosses (bike
        // lanes too, at any height), none on the strips people walk on.
        const ws = widthsAt(config, f.at)
        const shown = config.segments.flatMap((sg, i) => ws[i] > 0.05 ? [{ i, s: sg }] : [])
        const { crossed, warnings } = crossing(f, shown)
        const strips = crossed.map(i => bandAt(i, f.at))
        const top = strips.length ? Math.min(...strips.map(b => b.top)) : bandAt(0, f.at).top
        const bottom = strips.length ? Math.max(...strips.map(b => b.bottom)) : bandAt(config.segments.length - 1, f.at).bottom
        const bars: { x: number, w: number, y: number, h: number }[] = []
        // Two lines, one along each edge of the crosswalk, instead of stripes.
        if (f.marking === 'lines') {
          for (const b of strips) {
            for (const x of [X(f.at) - len / 2, X(f.at) + len / 2 - scale])
              bars.push({ x, w: scale, y: b.top, h: b.bottom - b.top })
          }
        }
        for (let y = top + scale; f.marking !== 'lines' && y < bottom - scale; y += 4 * scale) {
          for (const b of strips) {
            const y0 = Math.max(y, b.top + 0.5 * scale)
            const y1 = Math.min(y + 2 * scale, b.bottom - 0.5 * scale)
            if (y1 - y0 > 0.4 * scale)
              bars.push({ x: X(f.at) - len / 2, w: len, y: y0, h: y1 - y0 })
          }
        }
        const dws = warnings.map(({ i, edge, depth: deep }) => {
          const depth = deep * scale
          const b = bandAt(i, f.at)
          return { y: edge === 'end' ? b.bottom - depth : b.top, h: Math.min(depth, b.bottom - b.top) }
        })
        // A raised crosswalk: each strip's own surface level with the sidewalk, and ramps on the travel lanes.
        const tables = f.type === 'raised-crosswalk' ? crossed.map(i => ({ s: config.segments[i], ...bandAt(i, f.at) })) : []
        const ramps = tables.filter(t => LANES.has(t.s.type)).map((t) => {
          const [y, wd] = [(t.top + t.bottom) / 2, (t.bottom - t.top) / scale]
          return turn(X(f.at) + len / 2 + (RAMP_LENGTH / 2) * scale, y, crosswalkRamp(wd)) + turn(X(f.at) - len / 2 - (RAMP_LENGTH / 2) * scale, y, `<g transform="rotate(180)">${crosswalkRamp(wd)}</g>`)
        }).join('')
        return { f, top, bottom, x: X(f.at), len, bars, dws, tables, ramps }
      }
      const [a, b] = spanOf(config, f)
      return { f, top: bandAt(a, f.at).top, bottom: bandAt(b, f.at).bottom, x: X(f.at), len, bars: [], dws: [], tables: [], ramps: '' }
    })
    const overrides = (config.overrides ?? []).filter(o => o.type !== 'curb-bay' && o.type !== 'turnaround').map(o => ({ o, x: X((o.from + o.to) / 2), x0: X(o.from), x1: X(o.to) }))

    const marks = markTexts.map((mk, k) => ({ ...mk, x: X(mk.at), row: twoRows ? k % 2 : 0 }))
    const markX = spread(marks.map(mk => mk.x), twoRows ? markW / 2 : markW, x0 + markW / 2 - 6, w - m - markW / 2)

    // The middle of the strip an override widens most (a boarding island), or of the street.
    const grownAt = (o: NonNullable<StreetConfig['overrides']>[number]) => {
      const grown = config.segments.map((s, i) => ({ i, by: (o.widths[s.id] ?? s.width) - s.width })).sort((a, b) => b.by - a.by)
      const band = bandAt(grown[0].i, (o.from + o.to) / 2)
      const same = grown.filter(g => g.by === grown[0].by).length > 1
      return grown[0].by > 0 && !same ? (band.top + band.bottom) / 2 : (streetTop + streetBottom) / 2
    }

    // Callouts for things along the street, spread so two at one spot don't overlap.
    const marked = [...crossStreets.map(c => ({ id: c.f.id, x: c.xm, y: (streetTop + streetBottom) / 2 })), ...feats.map(f => ({ id: f.f.id, x: f.x, y: (f.top + f.bottom) / 2 })), ...overrides.map(o => ({ id: o.o.id, x: o.x, y: grownAt(o.o) }))]
      .filter(mk => badgeForMark.has(mk.id))
      .sort((a, b) => a.x - b.x)
    const markBadgeX = spread(marked.map(mk => mk.x), 22, m + 10, w - m - 10)
    const markBadges = marked.map((mk, k) => ({ ...mk, bx: markBadgeX[k], n: badgeForMark.get(mk.id)! }))

    const segBadges = bands.filter(b => badgeForSeg.has(b.s.id))
    // Many callouts on a narrow drawing need more height than the street has: let them run
    // past it, above and below, in the empty left margin, rather than overlap.
    // Past the drawing's own height, they close up into two staggered columns.
    const badgeGap = Math.min(21, (h - 22) / Math.max(1, segBadges.length - 1))
    const badgeStagger = badgeGap < 19.5 ? 18 : 0
    const badgeRun = (segBadges.length - 1) * badgeGap
    const badgeOver = Math.max(0, (badgeRun - (streetBottom - streetTop - 8)) / 2)
    const badgeLo = Math.min(Math.max(11, streetTop + 4 - badgeOver), h - 11 - badgeRun)
    const badgeY = spread(segBadges.map(b => (b.base.top + b.base.bottom) / 2), badgeGap, badgeLo, Math.max(badgeLo + badgeRun, Math.min(h - 11, streetBottom - 4 + badgeOver)))

    // A scale bar with a round number.
    const target = 100 / scale
    const steps = units === 'm' ? [2 / 0.3048, 5 / 0.3048, 10 / 0.3048, 20 / 0.3048, 50 / 0.3048] : [5, 10, 20, 50, 100]
    const barFt = steps.find(s => s >= target * 0.6) ?? steps[steps.length - 1]

    /** Whether a stretch of strip i overlaps a driveway opening on its side. */
    const inOpening = (idx: number, a: number, b2: number) => openings(idx).some(([d0, d1]) => b2 >= d0 && a <= d1)
    const circle = ta ? { x: X(ta.at), y: (streetTop + streetBottom) / 2, r: (ta.diameter / 2) * scale, walk: (ta.walk ?? 0) * scale, island: ((ta.island ?? 0) / 2) * scale, link: (ta.link ?? 0) * scale, end: X(length), tee: ta.bar ? tee(ta.bar, ta.corner ?? 0, ta.walk ?? 0) : undefined } : undefined
    /** A hammerhead's outlines (the walk around it, then the roadway): the stem, two rounded corners and the bar across. */
    function tee(bar: number, corner: number, walk: number) {
      const cy = (streetTop + streetBottom) / 2
      const road = bands.filter(b => LANES.has(b.s.type)).map(b => b.base)
      const stem = (Math.max(...road.map(b => b.bottom)) - Math.min(...road.map(b => b.top))) / 2
      const from = X(ta!.at - bar / 2 - corner)
      const outline = (grow: number) => {
        const q = Math.max(0, corner - grow) * scale
        const g = grow * scale
        const xa = X(ta!.at - bar / 2) - g
        const xb = X(ta!.at + bar / 2) + g
        const half = (ta!.diameter / 2) * scale + g
        return `M ${from} ${cy - stem - g} H ${xa - q} A ${q} ${q} 0 0 0 ${xa} ${cy - stem - g - q} V ${cy - half} H ${xb} V ${cy + half} H ${xa} V ${cy + stem + g + q} A ${q} ${q} 0 0 0 ${xa - q} ${cy + stem + g} H ${from}`
      }
      return { walk: outline(walk), road: outline(0) }
    }
    // Measured spans: the line at its place, and a plate that keeps off the
    // strip labels and the other spans (it may sit over a change ring).
    type Box = { x0: number, x1: number, y0: number, y1: number }
    const hits = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1
    const taken: Box[] = (config.spans?.length && (annotations.labels || annotations.dimensions) ? bands : []).flatMap((b) => {
      const text = bandLabel(b.s)
      const mid = (b.base.top + b.base.bottom) / 2
      return b.base.bottom - b.base.top >= font + 3 && text ? [{ x0: x0 + 4, x1: x0 + 12 + text.length * font * 0.56, y0: mid - font / 2 - 2, y1: mid + font / 2 + 2 }] : []
    })
    const spans = (annotations.dimensions ? config.spans ?? [] : []).flatMap((sp) => {
      const ends = spanEnds(config, sp)
      if (!ends)
        return []
      const total = widthsAt(config, sp.at).reduce((a, b) => a + b, 0)
      const top = y0 + ((maxTotal - total) * scale) / 2
      const [ya, yb] = ends.map(ft => top + ft * scale).sort((a, b) => a - b)
      const value = formatLength(Math.round(Math.abs(ends[1] - ends[0]) * 10) / 10, units)
      const text = sp.label ? `${sp.label}: ${value}` : value
      const [pw, ph] = [text.length * font * 0.58 + 10, font + 7]
      const x = X(sp.at)
      // Beside the line, then just above or below it, then in open room with a leader back.
      const box = (px: number, y: number) => ({ x0: px, x1: px + pw, y0: y - ph / 2, y1: y + ph / 2 })
      const beside = (ys: number[]) => ys.flatMap(y => [box(x + 6, y), box(x - 6 - pw, y)])
      const centered = Math.min(Math.max(x - pw / 2, m), w - m - pw)
      const places = [
        ...beside([(ya + yb) / 2, ya + ph / 2, yb - ph / 2]),
        box(centered, yb + ph / 2 + 3),
        box(centered, ya - ph / 2 - 3),
        ...beside([streetBottom - ph / 2 - 2, streetTop + ph / 2 + 2]),
        box(centered, streetBottom - ph / 2 - 2),
      ]
      const inside = places.filter(p => p.x0 >= m && p.x1 <= w - m)
      const plate = inside.find(p => !taken.some(t => hits(p, t))) ?? inside[0] ?? box(centered, (ya + yb) / 2)
      // The nearest point of the plate to the line's middle; a leader if they're apart.
      const near = { x: Math.min(Math.max(x, plate.x0), plate.x1), y: Math.min(Math.max((ya + yb) / 2, plate.y0), plate.y1) }
      const apart = Math.abs(near.x - x) > 9 || near.y < ya - 9 || near.y > yb + 9
      const leader = apart ? `M ${x} ${(ya + yb) / 2} L ${near.x} ${near.y}` : ''
      taken.push(plate, { x0: x - 5, x1: x + 5, y0: ya, y1: yb })
      return [{ id: sp.id, x, ya, yb, text, plate, leader }]
    })

    return { stones, river, shoreH: shore * scale, spans, stripEnd, crossStreets, circle, cutLabels, pat, patDefs, m, font, scale, length, X, x0, inOpening, bricks, walks, aprons, conflicts, openingLines, bayLines, openingAsphalt, stalls, markRows, markBadges, bands, markings, arrows: arrows.filter(a => a.marking !== 'sharrow' && (a.dir === 'both' ? !(a.bike && a.marking === 'bike-symbol') : !a.bike)), feats, overrides, marks, markX, segBadges, badgeY, badgeStagger, streetTop, streetBottom, sections, barFt, art, joints }
  })

  function defaultLength(f: StreetFeature): number {
    switch (f.type) {
      case 'crosswalk':
      case 'raised-crosswalk': return 10
      case 'speed-hump': return 12
      case 'speed-table': return 22
      case 'speed-cushion': return 12
      case 'bus-stop': return 40
      case 'refuge-island': return 20
      case 'driveway': return 12
      default: return 2
    }
  }

  /** Whether strip i has its full width at a distance along the street (no shape override narrowing it there). */
  function fullAt(i: number, ft: number) {
    return !config || widthsAt(config, ft)[i] >= config.segments[i].width * 0.95
  }

  function bandLabel(s: Segment) {
    // The bays have names of their own above the street, so the strip they're painted on gets a short one.
    const name = s.bays?.length && s.betweenBays === 'street' ? openCurbLabel(s) : segmentLabel(s)
    return [annotations.labels ? name : '', annotations.dimensions ? formatLength(s.width, units) : ''].filter(Boolean).join(' · ')
  }
</script>

<div class="pvx" bind:this={box}>
  {#if config && P}
    <svg viewBox="0 0 {boxW} {boxH}" width={boxW} height={boxH} role="img" aria-label={label} aria-describedby={descriptionId}>
      <g transform={portrait ? `translate(0 ${boxH}) rotate(-90)` : undefined}>
      <defs>
        <clipPath id="pvx-street-{entry.id}">
          <rect x={P.x0} y={P.streetTop - 40} width={P.length * P.scale} height={P.streetBottom - P.streetTop + 80} />
        </clipPath>
        {#if P.circle}
          <!-- Highlights stop where the strips give way to the turning area. -->
          <clipPath id="{uid}-stem">
            <rect x="0" y="0" width={P.X(P.stripEnd)} height={h} />
          </clipPath>
        {/if}
      </defs>

      <g clip-path="url(#pvx-street-{entry.id})">
        {#if P.circle}
          <rect class="s-verge" x={P.x0} y={P.streetTop} width={P.length * P.scale} height={P.streetBottom - P.streetTop} />
        {/if}
        {#if P.river}
          <g aria-hidden="true">{@html P.river}</g>
        {/if}
        {#each P.bands as b (b.s.id)}
          <polygon class="s-{b.s.type}{b.s.surface && !isGrassed(b.s) ? ` sf-${b.s.surface}` : ''}" points={b.points} />
          {#if isGrassed(b.s)}
            <polygon class="only-ink" points={b.points} style="fill:{P.pat.stipple}" />
            <polygon class="only-print" points={b.points} style="fill:{P.pat.green}" />
          {:else if surfaceOf(b.s) === 'red' || surfaceOf(b.s) === 'brick-red'}
            <polygon class="only-ink" points={b.points} style="fill:{P.pat.hatch}" />
            <polygon class="only-print" points={b.points} style="fill:{P.pat.dark}" />
          {:else if surfaceOf(b.s) === 'gravel'}
            <polygon class="only-ink" points={b.points} style="fill:{P.pat.stipple}" />
            <polygon class="only-print" points={b.points} style="fill:{P.pat.light}" />
            {#if P.stones && isUnpaved(b.s)}
              <polygon class="only-muted" points={b.points} style="fill:{P.stones}" />
            {/if}
          {:else if surfaceOf(b.s) === 'brick'}
            <polygon class="only-print" points={b.points} style="fill:{P.pat.brick}" />
          {/if}
          {#if P.bricks && isBrick(b.s)}
            <polygon points={b.points} style="fill:{P.bricks.fill}" />
          {/if}
          {#if b.s.type === 'buffer' && !isRaisedBuffer(b.s) && !(b.s.items ?? []).some(i => RUN_ITEMS.has(i.type))}
            {#each Array.from({ length: Math.ceil(P.length / 8) }) as _, k (k)}
              {@const xx = P.X(k * 8)}
              <!-- Ends on the edge stripes, 1.6 px inside each edge; none where the buffer narrows (a curb extension) -->
              {#if fullAt(b.i, k * 8) && fullAt(b.i, k * 8 + (b.base.bottom - b.base.top) / P.scale) && !P.inOpening(b.i, k * 8, k * 8 + (b.base.bottom - b.base.top) / P.scale)}
                <path class="hatch" d="M {xx + 1.6} {b.base.bottom - 1.6} L {xx + (b.base.bottom - b.base.top) - 1.6} {b.base.top + 1.6}" />
              {/if}
            {/each}
          {/if}
        {/each}

        {#each P.walks as wk (wk.key)}
          <rect class="s-sidewalk" x={wk.x} y={wk.y} width={wk.w} height={wk.h} />
        {/each}
        {#each P.aprons as ap (ap.key)}
          <polygon class="s-sidewalk" points={ap.points} />
        {/each}
        {#each P.openingAsphalt as oa (oa.key)}
          <rect class="s-travel-lane" x={oa.x} y={oa.y} width={oa.w} height={oa.h} />
        {/each}
        {#each P.openingLines as ol (ol.key)}
          <path class="mk-white" stroke-width="1.5" d={ol.d} />
        {/each}
        {#each P.bayLines as bl (bl.key)}
          <path class="mk-white" stroke-width="1.5" d={bl.d} />
        {/each}
        {#each P.conflicts as cf (cf.key)}
          {#each cf.gaps as g, k (k)}
            <rect class="s-travel-lane" x={g.x} y={cf.top} width={g.w} height={cf.bottom - cf.top} />
          {/each}
          <!-- Edge dots: on-bike paint along the whole line, then the plain
               paint again over each asphalt gap, kept in step with the dots. -->
          {#each cf.lines as ly, k (k)}
            <path class="mk-white" style={cf.green ? ON_BIKE_STYLE : undefined} stroke-width="1.5" stroke-dasharray="{2 * P.scale} {2 * P.scale}" d="M {cf.x0} {ly} H {cf.x1}" />
            {#if cf.green}
              {#each cf.gaps as g, j (j)}
                <path class="mk-white" stroke-width="1.5" stroke-dasharray="{2 * P.scale} {2 * P.scale}" stroke-dashoffset={(g.x - cf.x0) % (4 * P.scale)} d="M {g.x} {ly} H {g.x + g.w}" />
              {/each}
            {/if}
          {/each}
        {/each}
        {#if P.bricks}
          <g aria-hidden="true">{@html P.bricks.def}</g>
        {/if}
        <g aria-hidden="true">{@html P.patDefs}</g>
        {#each P.stalls as st (st.key)}
          {#each [st.bar, st.stem] as q, k (k)}
            <rect class="mk-fill-white" x={q.x} y={q.y} width={q.w} height={q.h} />
            {#if P.bricks && st.brick}
              <rect x={q.x} y={q.y} width={q.w} height={q.h} style="fill:{P.bricks.fill}" />
            {/if}
          {/each}
        {/each}
        {#each P.joints as j (j.key)}
          <path class="s-joint" d={j.d} />
        {/each}

        {#each P.markings as mk, k (k)}
          <path class={mk.cls} d={mk.d} style={mk.style} stroke-dasharray={mk.dash || undefined} stroke-width={mk.w ?? (mk.cls.startsWith('mk') ? 1.5 : undefined)} />
        {/each}

        {#each P.arrows as a (a.key)}
          <g transform="translate({a.x} {a.y}) scale({a.dir === 'inbound' ? -1 : 1} 1)">
            {#if a.dir === 'both'}
              <path class="g-arrow" d="M {-a.size * 2} 0 L {-a.size * 1.1} {-a.size * 0.7} V {-a.size * 0.25} H {a.size * 1.1} V {-a.size * 0.7} L {a.size * 2} 0 L {a.size * 1.1} {a.size * 0.7} V {a.size * 0.25} H {-a.size * 1.1} V {a.size * 0.7} Z" />
            {:else}
              <path class="g-arrow" d="M {-a.size * 2} {-a.size * 0.25} H {a.size * 0.6} V {-a.size * 0.8} L {a.size * 2} 0 L {a.size * 0.6} {a.size * 0.8} V {a.size * 0.25} H {-a.size * 2} Z" />
            {/if}
          </g>
        {/each}

        <!-- Roads crossing the drawing at its own level, or passing below it (dashed) -->
        {#each P.crossStreets.filter(c => c.grade !== 'over') as c (c.f.id)}
          {#if c.grade === 'under'}
            <path class="cutline" d="M {c.xa} {P.streetTop} V {P.streetBottom} M {c.xb} {P.streetTop} V {P.streetBottom}" />
          {:else if c.rail}
            <g aria-hidden="true">{@html c.rail.ground}</g>
          {:else}
            <rect class="s-travel-lane" x={c.xa} y={P.streetTop} width={c.xb - c.xa} height={P.streetBottom - P.streetTop} />
            <path class="mk-yellow" stroke-width="1.5" d="M {c.xm - 1.6} {P.streetTop} V {P.streetBottom} M {c.xm + 1.6} {P.streetTop} V {P.streetBottom}" />
            {#each c.ways as wy (wy.s.id)}
              <rect class={c.raised ? `s-${wy.s.type}${wy.s.surface ? ` sf-${wy.s.surface}` : ''}` : 's-travel-lane'} x={c.xa} y={wy.top} width={c.xb - c.xa} height={wy.bottom - wy.top} />
              {#if c.raised}
                <path class="curb-line" d="M {c.xa} {wy.top} H {c.xb} M {c.xa} {wy.bottom} H {c.xb}" />
              {/if}
            {/each}
            {#each c.walkX as sx, k (k)}
              <rect class="s-sidewalk" x={sx} y={P.streetTop} width={c.walkW} height={P.streetBottom - P.streetTop} />
              <path class="curb-line" d="M {k ? sx : sx + c.walkW} {P.streetTop} V {P.streetBottom}" />
            {/each}
            {#each c.bikeX as bx, k (k)}
              <rect class="s-bike-lane sf-green" x={bx} y={P.streetTop} width={c.bikeW} height={P.streetBottom - P.streetTop} />
              <path class="mk-white" stroke-width="1.5" d="M {k ? bx : bx + c.bikeW} {P.streetTop} V {P.streetBottom}" />
            {/each}
            {#if c.across}
              <g aria-hidden="true">{@html c.across.ground}</g>
            {/if}
            {#each c.isle as r, k (k)}
              <rect class="s-median" x={c.xm - c.half} y={r.y} width={2 * c.half} height={r.h} rx={Math.min(c.half, 6)} />
              <rect class="curb-line" x={c.xm - c.half} y={r.y} width={2 * c.half} height={r.h} rx={Math.min(c.half, 6)} />
            {/each}
            {#each c.bars as bar, k (k)}
              <rect class="mk-fill-white" x={bar.x} y={bar.y} width={bar.w} height={bar.h} />
            {/each}
            {#each c.dws as dw, k (k)}
              <rect class="s-dw" x={dw.x} y={dw.y} width={dw.w} height={dw.h} />
            {/each}
            {#if c.teeth}
              <path class="mk-fill-white" d={c.teeth} />
            {/if}
          {/if}
        {/each}

        <!-- Things at a spot along the street -->
        {#each P.feats as ft (ft.f.id)}
          {@const f = ft.f}
          {#if f.type === 'crosswalk' || f.type === 'raised-crosswalk'}
            {#if f.type === 'raised-crosswalk'}
              {#each ft.tables as tb (tb.s.id)}
                <rect class="s-{tb.s.type}{tb.s.surface ? ` sf-${tb.s.surface}` : ''}" x={ft.x - ft.len / 2} y={tb.top - 1.5} width={ft.len} height={tb.bottom - tb.top + 3} />
              {/each}
              <g aria-hidden="true">{@html ft.ramps}</g>
            {/if}
            {#each ft.bars as bar, k (k)}
              <rect class="mk-fill-white" x={bar.x} y={bar.y} width={bar.w} height={bar.h} />
            {/each}
            {#each ft.dws as dw, k (k)}
              <rect class="s-dw" x={ft.x - ft.len / 2} y={dw.y} width={ft.len} height={dw.h} />
            {/each}
          {:else if f.type === 'speed-hump' || f.type === 'speed-table' || f.type === 'speed-cushion'}
            <rect class="mk-fill-white" x={ft.x - ft.len / 2} y={ft.top} width={ft.len} height={ft.bottom - ft.top} opacity="0.35" />
            {#each Array.from({ length: Math.max(1, Math.floor((ft.bottom - ft.top) / (6 * P.scale))) }) as _, k (k)}
              {@const yy = ft.top + (k + 0.5) * 6 * P.scale}
              <path class="mk-white" stroke-width="1.5" d="M {ft.x - ft.len / 4} {yy - 1.5 * P.scale} L {ft.x} {yy} L {ft.x - ft.len / 4} {yy + 1.5 * P.scale}" />
            {/each}
          {:else if f.type === 'modal-filter'}
            {@const span = (ft.bottom - ft.top) / P.scale}
            {@const n = f.gap ? Math.max(1, Math.floor(span / (f.gap + 0.67))) : Math.max(2, Math.floor(span / 5))}
            {#each Array.from({ length: n }) as _, k (k)}
              <circle class="g" cx={ft.x} cy={ft.top + (f.gap ? (k + 1) * span / (n + 1) : (k + 0.5) * 5) * P.scale} r={Math.max(1.6, 0.5 * P.scale)} />
            {/each}
          {:else if f.type === 'closure'}
            {@const open = (f.gap ?? 0) * P.scale}
            <rect class="closure" x={ft.x - 1.2 * P.scale} y={ft.top + open / 2} width={2.4 * P.scale} height={Math.max(0, ft.bottom - ft.top - open)} />
            <path class="closure-stripe" stroke-width={2.4 * P.scale} stroke-dasharray="{1.5 * P.scale} {1.5 * P.scale}" d="M {ft.x} {ft.top + open / 2} V {ft.bottom - open / 2}" />
          {:else if f.type === 'refuge-island'}
            <rect class="s-median" x={ft.x - ft.len / 2} y={ft.top} width={ft.len} height={ft.bottom - ft.top} rx={2 * P.scale} />
            <rect class="edge" x={ft.x - ft.len / 2} y={ft.top} width={ft.len} height={ft.bottom - ft.top} rx={2 * P.scale} />
          {:else if f.type === 'bus-stop'}
            <rect class="g" x={ft.x - ft.len / 2} y={ft.top} width={ft.len} height={ft.bottom - ft.top} />
          {:else if f.type === 'driveway'}
            <!-- Drawn as its apron and conflict marking, above -->
          {:else}
            <!-- Beacons, signals and signs: a post at each edge of what they span -->
            {#each [ft.top, ft.bottom] as yy (yy)}
              <circle class="g-solid" cx={ft.x} cy={yy} r={Math.max(2.5, 0.8 * P.scale)} />
            {/each}
            <path class="dim" stroke-dasharray="3 3" d="M {ft.x} {ft.top} V {ft.bottom}" />
          {/if}
        {/each}

        <!-- Street items and bike lane markings, illustrated from above (kept in Simplified view: this is already a plan) -->
        <g class="art art--slice" aria-hidden="true">{@html P.art}</g>
        {#each P.crossStreets as c (c.f.id)}
          {#if c.rail?.over}
            <g aria-hidden="true">{@html c.rail.over}</g>
          {/if}
          {#if c.across}
            <g aria-hidden="true">{@html c.across.over}</g>
          {/if}
        {/each}

        <!-- A dead end's turning circle, over the end of the strips -->
        {#if P.circle}
          {@const c = P.circle}
          <rect class="s-verge" x={c.x} y={P.streetTop} width={Math.max(0, c.end - c.x)} height={P.streetBottom - P.streetTop} />
          {#if c.link}
            <rect class="s-path" x={c.x} y={c.y - c.link / 2} width={Math.max(0, c.end - c.x)} height={c.link} />
            <path class="edge" d="M {c.x} {c.y - c.link / 2} H {c.end} M {c.x} {c.y + c.link / 2} H {c.end}" />
          {/if}
          {#if c.tee}
            <path class="s-sidewalk" d={c.tee.walk} />
            <path class="edge" d={c.tee.walk} />
            <path class="s-travel-lane" d={c.tee.road} />
            <path class="curb-line" d={c.tee.road} />
          {:else}
            <circle class="s-sidewalk" cx={c.x} cy={c.y} r={c.r + c.walk} />
            <circle class="edge" cx={c.x} cy={c.y} r={c.r + c.walk} />
            <circle class="s-travel-lane" cx={c.x} cy={c.y} r={c.r} />
            <!-- The stem's roadway runs into the circle through the sidewalk ring. -->
            {#each P.bands.filter(b => LANES.has(b.s.type)) as b (b.s.id)}
              <rect class="s-travel-lane" x={c.x - c.r - c.walk - 2} y={b.base.top} width={c.walk + c.r * 0.6} height={b.base.bottom - b.base.top} />
            {/each}
          {/if}
          {#if c.island}
            <circle class="s-median" cx={c.x} cy={c.y} r={c.island} />
            <circle class="only-ink" cx={c.x} cy={c.y} r={c.island} style="fill:{P.pat.stipple}" />
            <circle class="only-print" cx={c.x} cy={c.y} r={c.island} style="fill:{P.pat.green}" />
            <circle class="curb-line" cx={c.x} cy={c.y} r={c.island} />
          {/if}
        {/if}

        <!-- Bridges over everything -->
        {#each P.crossStreets.filter(c => c.grade === 'over') as c (c.f.id)}
          <rect class="shade" x={c.xa + 4} y={P.streetTop} width={c.xb - c.xa + 3} height={P.streetBottom - P.streetTop} />
          <rect class={c.road ? 's-travel-lane' : 's-sidewalk'} x={c.xa} y={P.streetTop} width={c.xb - c.xa} height={P.streetBottom - P.streetTop} />
          {#if c.road}
            <path class="mk-yellow" stroke-width="1.5" d="M {c.xm - 1.6} {P.streetTop} V {P.streetBottom} M {c.xm + 1.6} {P.streetTop} V {P.streetBottom}" />
          {/if}
          {#if c.road && c.xb - c.xa > 28 * P.scale}
            <!-- A 6 ft sidewalk along each side of a street bridge -->
            {#each [c.xa, c.xb - 6 * P.scale] as bx, k (k)}
              <rect class="s-sidewalk" x={bx} y={P.streetTop} width={6 * P.scale} height={P.streetBottom - P.streetTop} />
              <path class="curb-line" d="M {k ? bx : bx + 6 * P.scale} {P.streetTop} V {P.streetBottom}" />
            {/each}
          {/if}
          {#if c.rail}
            <g aria-hidden="true">{@html c.rail.ground}</g>
          {/if}
          <path class="curb-line" d="M {c.xa} {P.streetTop} V {P.streetBottom} M {c.xb} {P.streetTop} V {P.streetBottom}" />
        {/each}
      </g>

      <path class="edge" d="M {P.x0} {P.streetTop} H {P.x0 + P.length * P.scale} M {P.x0} {P.streetBottom} H {P.x0 + P.length * P.scale}" />

      <!-- Cut lines matching the cross-section's "Cut at" choice -->
      {#each P.sections as sec (sec.id)}
        {@const sx = P.X(sec.at)}
        <path class="cutline" d="M {sx} {P.streetTop - 6} V {P.streetBottom + 6}" opacity={sec.id === (cut ?? P.sections[0]?.id) ? 1 : 0.45} />
        <text class="t" x={P.cutLabels.get(sec.id)?.x ?? sx} y={P.streetBottom + 8 + P.font + (P.cutLabels.get(sec.id)?.row ?? 0) * (P.font + 3)} text-anchor="middle" font-size={P.font - 1}>{sec.label}</text>
      {/each}

      <!-- Strip labels where a band is tall enough to hold one -->
      {#if annotations.labels || annotations.dimensions}
        {#each P.bands as b (b.s.id)}
          {@const bh = b.base.bottom - b.base.top}
          {@const text = bandLabel(b.s)}
          {#if bh >= P.font + 3 && text}
            <rect class="t-bg" x={P.x0 + 4} y={(b.base.top + b.base.bottom) / 2 - P.font / 2 - 2} width={text.length * P.font * 0.56 + 8} height={P.font + 4} rx="2" />
            <text class="t" x={P.x0 + 8} y={(b.base.top + b.base.bottom) / 2 + P.font * 0.35} font-size={P.font}>{text}</text>
          {/if}
        {/each}
      {/if}

      {#if annotations.labels && P.river && P.shoreH - P.scale > P.font + 5}
        {@const wy = P.streetTop + (P.shoreH - P.scale) / 2}
        <rect class="t-bg" x={P.x0 + 4} y={wy - P.font / 2 - 2} width={5 * P.font * 0.56 + 8} height={P.font + 4} rx="2" />
        <text class="t" x={P.x0 + 8} y={wy + P.font * 0.35} font-size={P.font}>Water</text>
      {/if}

      {#if annotations.labels}
        {#each P.marks as mk, k (mk.id)}
          {@const ly = P.streetTop - 10 - mk.row * (P.font + 6)}
          <path class="leader" d="M {P.markX[k]} {ly + 2} L {mk.x} {P.streetTop}" />
          <text class="t" x={P.markX[k]} y={ly - 2} text-anchor="middle" font-size={P.font - 0.5}>{mk.text}</text>
        {/each}
      {/if}

      <!-- Change highlights and numbered callouts -->
      {#each P.bands as b (b.s.id)}
        {#if badgeForSeg.has(b.s.id)}
          <polygon class="hl" points={b.points} clip-path={P.circle ? `url(#${uid}-stem)` : undefined} />
        {/if}
      {/each}
      <!-- A dashed bike lane line lies right under the highlight's edge: drawn again on top, or it would vanish. -->
      {#if badgeForSeg.size}
        {#each P.markings.filter(m => m.over) as m, i (i)}
          <path class={m.cls} d={m.d} stroke-dasharray={m.dash} />
        {/each}
      {/if}
      {#each P.segBadges as b, k (b.s.id)}
        {@const by = P.badgeY[k]}
        {@const bx = P.m + 9 + (k % 2) * P.badgeStagger}
        <path class="leader" d="M {bx} {by} L {P.x0} {(b.base.top + b.base.bottom) / 2}" />
      {/each}
      {#each P.segBadges as b, k (b.s.id)}
        {@const by = P.badgeY[k]}
        {@const bx = P.m + 9 + (k % 2) * P.badgeStagger}
        <circle class="badge" cx={bx} cy={by} r="9.5" />
        <text class="badge-t" x={bx} y={by + 4} text-anchor="middle" font-size="11">{badgeForSeg.get(b.s.id)}</text>
      {/each}
      {#each P.markBadges as mk (mk.id)}
        {@const by = P.streetTop - 12 - P.markRows * (P.font + 6) - (P.markRows ? 6 : 0)}
        <circle class="hl-ring" cx={mk.x} cy={mk.y} r={Math.min(18, (P.streetBottom - P.streetTop) / 2)} />
        <path class="leader" d="M {mk.bx} {by + 9} L {mk.x} {P.streetTop}" />
        <circle class="badge" cx={mk.bx} cy={by} r="9.5" />
        <text class="badge-t" x={mk.bx} y={by + 4} text-anchor="middle" font-size="11">{mk.n}</text>
      {/each}

      <!-- Measured spans -->
      {#each P.spans as sp (sp.id)}
        {@const d = `M ${sp.x} ${sp.ya} V ${sp.yb} M ${sp.x - 5} ${sp.ya} H ${sp.x + 5} M ${sp.x - 5} ${sp.yb} H ${sp.x + 5}`}
        <path {d} style="fill:none;stroke:var(--pvx-text-bg);stroke-width:5" />
        <path class="dim" {d} style="stroke-width:2" />
        {#if sp.leader}
          <path d={sp.leader} style="fill:none;stroke:var(--pvx-text-bg);stroke-width:3" />
          <path class="leader" d={sp.leader} />
        {/if}
        <rect class="t-bg" x={sp.plate.x0} y={sp.plate.y0} width={sp.plate.x1 - sp.plate.x0} height={sp.plate.y1 - sp.plate.y0} rx="3" />
        <rect class="dim" x={sp.plate.x0} y={sp.plate.y0} width={sp.plate.x1 - sp.plate.x0} height={sp.plate.y1 - sp.plate.y0} rx="3" />
        <text class="t t--num" x={(sp.plate.x0 + sp.plate.x1) / 2} y={sp.plate.y1 - (sp.plate.y1 - sp.plate.y0 - P.font * 0.72) / 2} text-anchor="middle" font-size={P.font}>{sp.text}</text>
      {/each}

      {#if annotations.dimensions}
        {@const bx = P.x0}
        {@const by = h - 10}
        {@const bw = P.barFt * P.scale}
        <path class="dim" d="M {bx} {by - 5} V {by} H {bx + bw} V {by - 5}" />
        <text class="t" x={bx + bw + 6} y={by} font-size={P.font - 1}>{formatLength(P.barFt, units)}</text>
      {/if}
      </g>
    </svg>
  {/if}
</div>
