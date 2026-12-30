<script lang="ts">
  import { onMount } from 'svelte'
  import { accessibleSymbol, APRON_FLARE, artScale, barrierTop, BAY_WORDS, bayLayout, bayWord, bayWordLength, bikeLaneSymbol, brickJoints, CONFLICT_DASH, CONFLICT_GAP, crosswalkRamp, diners, DINING_STEP, diningTop, drivewaysBeside, fillOf, laneArrow, makeIds, ON_BIKE_STYLE, onBikePaint, makeStamps, patternDefs, RAMP_LENGTH, seedOf, sharrow, streetItemTop, vehicleTop } from '$lib/viewer/art'
  import { BAY_CAR_WIDTH, barrierRuns, bayAt, bayLabel, blocksDriveway, surfaceOf, breakpoints, crossing, crosswalkReaches, drivewaySpan, FEATURE_LABELS, isBrick, isRaised, isRaisedBuffer, isSqueezed, levelOf, onWalkway, openCurbLabel, parkingBarred, resolveBays, roadAfter, STALL_LENGTH, markingOf, OVERRIDE_LABELS, segmentLabel, spread, widthsAt } from '$lib/viewer/geometry'
  import { formatLength } from '$lib/viewer/state'
  import type { RendererProps, Segment, StreetConfig, StreetFeature } from '$lib/viewer/types'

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

  const config = $derived(entry.config?.kind === 'street' ? resolveBays(entry.config) : undefined)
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
      ...(config.features ?? []).filter(f => !(f.type === 'raised-crosswalk' && f.across?.length && (config.overrides ?? []).some(o => f.at > o.from && f.at < o.to))).map(f => ({ id: f.id, at: f.at, text: f.label ?? FEATURE_LABELS[f.type] })),
      ...config.segments.flatMap(s => (s.bays ?? []).map((b, k) => ({ id: `${s.id}-${k}`, at: b.at, text: bayLabel(s, b.use)[0] }))),
      ...(config.overrides ?? []).filter(o => o.type !== 'curb-bay' && o.type !== 'wide-bay').map(o => ({ id: o.id, at: (o.from + o.to) / 2, text: o.label ?? OVERRIDE_LABELS[o.type] })),
    ].sort((a, b) => a.at - b.at)
    const markW = Math.max(0, ...markTexts.map(mk => mk.text.length * (font - 0.5) * 0.56)) + 10
    const twoRows = markTexts.length * markW > w - 2 * m
    const markRows = annotations.labels && markTexts.length ? (twoRows ? 2 : 1) : 0
    const topPad = 8 + markRows * (font + 6) + (markRows ? 6 : 0) + (changes.some(c => c.marks.length) ? 22 : 0)
    const sections = config.sections ?? []
    // Cut labels go on two rows where neighbors would run into each other.
    const cutRow = (gapPx: (a: number, b: number) => number) => sections.some((sec, k) => k > 0 && gapPx(sections[k - 1].at, sec.at) < ((sec.label.length + sections[k - 1].label.length) / 2) * (font - 1) * 0.5 + 6)
    const bottomPad = 8 + (sections.length ? font + 8 : 0) + (annotations.dimensions ? font + 14 : 0)

    const probe = breakpoints(config, config.length ?? 1000)
    const maxTotal = Math.max(...probe.map(x => widthsAt(config, x).reduce((a, b) => a + b, 0)))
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
    const cutRows = cutRow((a, b) => (b - a) * scale)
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
    const markings: { d: string, cls: string, dash: string, style?: string }[] = runs.flatMap(({ i, j, k0, k1 }) => {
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
      // A driveway opening interrupts the painted lines of a parking lane or
      // buffer on its side; a buffer's stripes turn dashed across it.
      const gaps = [...(s.type === 'parking' || s.type === 'buffer' ? openings(i) : []), ...(next.type === 'parking' || next.type === 'buffer' ? openings(j) : [])]
      const dashed = `${2 * scale} ${2 * scale}`
      // A buffer paved at sidewalk level has no paint, only its edges.
      if (isRaisedBuffer(s) || isRaisedBuffer(next))
        return [{ d: edge, cls: levelOf(s) !== levelOf(next) ? 'curb-line' : 'edge', dash: '' }]
      // Every buffer has a white stripe down each side, just inside its edge.
      if (s.type === 'buffer' || next.type === 'buffer') {
        const stripe = (d: number) => gaps.length
          ? [{ d: piece(d, gaps, false), cls: 'mk-white', dash: '' }, { d: piece(d, gaps, true), cls: 'mk-white', dash: dashed }]
          : [{ d: off(d), cls: 'mk-white', dash: '' }]
        return [
          ...(levelOf(s) !== levelOf(next) ? [{ d: edge, cls: 'curb-line', dash: '' }] : []),
          ...(s.type === 'buffer' ? stripe(-1.6) : []),
          ...(next.type === 'buffer' ? stripe(1.6) : []),
        ]
      }
      if (levelOf(s) !== levelOf(next))
        return [{ d: edge, cls: 'curb-line', dash: '' }]
      // A roadway with no center line.
      if (LANES.has(s.type) && LANES.has(next.type) && s.marking === 'none' && next.marking === 'none')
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

    // A detectable edge: a row of low domes a foot or a cane can feel.
    for (const b of bands) {
      if (b.s.variant === 'detectable-edge')
        markings.push({ d: xs.map((x, k) => `${k ? 'L' : 'M'} ${X(x)} ${(at[k][b.i].top + at[k][b.i].bottom) / 2}`).join(' '), cls: 'edge', dash: '1.5 2' })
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
    const arrowStep = Math.min(80, Math.max(30, length - firstArrow - 10))
    const arrows = bands.filter(b => ARROWED.has(b.s.type) && !(LANES.has(b.s.type) && b.s.marking === 'none')).flatMap((b) => {
      const out = []
      // Sharrows sit 100 to 250 ft apart (NACTO), not at the arrows' closer step.
      const step = markingOf(b.s) === 'sharrow' ? Math.max(100, arrowStep) : arrowStep
      for (let ft = firstArrow; ft < length - 10; ft += step) {
        const band = bandAt(b.i, ft)
        const bh = band.bottom - band.top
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
          const band = bandAt(b.i, ft)
          const bw = (band.bottom - band.top) / scale
          if (bw < 0.5 || isSqueezed(b.s, bw))
            continue
          // Nothing stands on a crosswalk's walkway or a driveway apron, and no tree within the clear-view distance beside a driveway.
          if ((b.s.type === 'furnishing' || (b.s.type === 'buffer' && it.spacing)) && onWalkway(config.features, ft))
            continue
          if (drivewaysBeside(features, config.segments, b.i).some(({ f }) => (b.s.type === 'furnishing' && ft >= drivewaySpan(f)[0] - APRON_FLARE && ft <= drivewaySpan(f)[1] + APRON_FLARE) || (it.type === 'tree' && blocksDriveway([f], config.segments, b.i, ft))))
            continue
          const across = it.offset !== undefined ? it.offset : types.length > 1 && it.type !== 'tree' ? ((j + 1) * bw) / (types.length + 1) : bw / 2
          out.push({ type: it.type, x: X(ft), y: band.top + across * scale, key: `${b.s.id}-${it.type}-${ft}`, continuous: !it.spacing && it.type === 'barrier' })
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
    const pat = { stipple: fillOf(ids, 'stipple'), green: fillOf(ids, 'ht-t2'), hatch: fillOf(ids, 'hatch'), dark: fillOf(ids, 'ht-d3'), brick: fillOf(ids, 'ht-t1') }
    const patDefs = patternDefs(ids)
    const stamps = makeStamps(ids)
    const mid = (streetTop + streetBottom) / 2
    const turn = (x: number, y: number, inner: string) => `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(90) scale(${scale.toFixed(3)})">${inner}</g>`
    let art = ''
    for (const it of items) {
      if (it.type === 'barrier' && it.continuous) {
        for (const [r0, r1] of barrierRuns(config.features, 0, length))
          art += turn(X((r0 + r1) / 2), it.y, barrierTop(r1 - r0))
        continue
      }
      // Toward the street's middle: art +x becomes plan +y after the turn.
      const toward = it.y < mid ? 1 : -1
      const strip = it.key.slice(0, it.key.lastIndexOf('-'))
      art += turn(it.x, it.y, stamps.use(`${strip}|${toward}`, () => streetItemTop(ids, it.type, seedOf(strip), toward)))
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
    const feats = (config.features ?? []).map((f) => {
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
        const bars: { y: number, h: number }[] = []
        for (let y = top + scale; y < bottom - scale; y += 4 * scale) {
          for (const b of strips) {
            const y0 = Math.max(y, b.top + 0.5 * scale)
            const y1 = Math.min(y + 2 * scale, b.bottom - 0.5 * scale)
            if (y1 - y0 > 0.4 * scale)
              bars.push({ y: y0, h: y1 - y0 })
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
    const overrides = (config.overrides ?? []).filter(o => o.type !== 'curb-bay').map(o => ({ o, x: X((o.from + o.to) / 2), x0: X(o.from), x1: X(o.to) }))

    const marks = markTexts.map((mk, k) => ({ ...mk, x: X(mk.at), row: twoRows ? k % 2 : 0 }))
    const markX = spread(marks.map(mk => mk.x), twoRows ? markW / 2 : markW, m + markW / 2, w - m - markW / 2)

    // The middle of the strip an override widens most (a boarding island), or of the street.
    const grownAt = (o: NonNullable<StreetConfig['overrides']>[number]) => {
      const grown = config.segments.map((s, i) => ({ i, by: (o.widths[s.id] ?? s.width) - s.width })).sort((a, b) => b.by - a.by)
      const band = bandAt(grown[0].i, (o.from + o.to) / 2)
      const same = grown.filter(g => g.by === grown[0].by).length > 1
      return grown[0].by > 0 && !same ? (band.top + band.bottom) / 2 : (streetTop + streetBottom) / 2
    }

    // Callouts for things along the street, spread so two at one spot don't overlap.
    const marked = [...feats.map(f => ({ id: f.f.id, x: f.x, y: (f.top + f.bottom) / 2 })), ...overrides.map(o => ({ id: o.o.id, x: o.x, y: grownAt(o.o) }))]
      .filter(mk => badgeForMark.has(mk.id))
      .sort((a, b) => a.x - b.x)
    const markBadgeX = spread(marked.map(mk => mk.x), 22, m + 10, w - m - 10)
    const markBadges = marked.map((mk, k) => ({ ...mk, bx: markBadgeX[k], n: badgeForMark.get(mk.id)! }))

    const segBadges = bands.filter(b => badgeForSeg.has(b.s.id))
    // Many callouts on a narrow drawing need more height than the street has: let them run
    // past it, above and below, in the empty left margin, rather than overlap.
    const badgeOver = Math.max(0, ((segBadges.length - 1) * 21 - (streetBottom - streetTop - 8)) / 2)
    const badgeY = spread(segBadges.map(b => (b.base.top + b.base.bottom) / 2), 21, streetTop + 4 - badgeOver, streetBottom - 4 + badgeOver)

    // A scale bar with a round number.
    const target = 100 / scale
    const steps = units === 'm' ? [2 / 0.3048, 5 / 0.3048, 10 / 0.3048, 20 / 0.3048, 50 / 0.3048] : [5, 10, 20, 50, 100]
    const barFt = steps.find(s => s >= target * 0.6) ?? steps[steps.length - 1]

    /** Whether a stretch of strip i overlaps a driveway opening on its side. */
    const inOpening = (idx: number, a: number, b2: number) => openings(idx).some(([d0, d1]) => b2 >= d0 && a <= d1)
    return { cutRows, pat, patDefs, m, font, scale, length, X, x0, inOpening, bricks, walks, aprons, conflicts, openingLines, bayLines, openingAsphalt, stalls, markRows, markBadges, bands, markings, arrows: arrows.filter(a => a.marking !== 'sharrow' && (a.dir === 'both' ? !(a.bike && a.marking === 'bike-symbol') : !a.bike)), feats, overrides, marks, markX, segBadges, badgeY, streetTop, streetBottom, sections, barFt, art, joints }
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
      </defs>

      <g clip-path="url(#pvx-street-{entry.id})">
        {#each P.bands as b (b.s.id)}
          <polygon class="s-{b.s.type}{b.s.surface && b.s.type !== 'furnishing' && b.s.type !== 'median' ? ` sf-${b.s.surface}` : ''}" points={b.points} />
          {#if b.s.type === 'furnishing' || b.s.type === 'median'}
            <polygon class="only-ink" points={b.points} style="fill:{P.pat.stipple}" />
            <polygon class="only-print" points={b.points} style="fill:{P.pat.green}" />
          {:else if surfaceOf(b.s) === 'red' || surfaceOf(b.s) === 'brick-red'}
            <polygon class="only-ink" points={b.points} style="fill:{P.pat.hatch}" />
            <polygon class="only-print" points={b.points} style="fill:{P.pat.dark}" />
          {:else if surfaceOf(b.s) === 'brick'}
            <polygon class="only-print" points={b.points} style="fill:{P.pat.brick}" />
          {/if}
          {#if P.bricks && isBrick(b.s)}
            <polygon points={b.points} style="fill:{P.bricks.fill}" />
          {/if}
          {#if b.s.type === 'buffer' && !isRaisedBuffer(b.s) && !(b.s.items ?? []).some(i => i.type === 'barrier')}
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
          <path class={mk.cls} d={mk.d} style={mk.style} stroke-dasharray={mk.dash || undefined} stroke-width={mk.cls.startsWith('mk') ? 1.5 : undefined} />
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
              <rect class="mk-fill-white" x={ft.x - ft.len / 2} y={bar.y} width={ft.len} height={bar.h} />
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
            {#each Array.from({ length: Math.max(2, Math.floor((ft.bottom - ft.top) / (5 * P.scale))) }) as _, k (k)}
              <circle class="g" cx={ft.x} cy={ft.top + (k + 0.5) * 5 * P.scale} r={Math.max(1.6, 0.5 * P.scale)} />
            {/each}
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
      </g>

      <path class="edge" d="M {P.x0} {P.streetTop} H {P.x0 + P.length * P.scale} M {P.x0} {P.streetBottom} H {P.x0 + P.length * P.scale}" />

      <!-- Cut lines matching the cross-section's "Cut at" choice -->
      {#each P.sections as sec, k (sec.id)}
        {@const sx = P.X(sec.at)}
        <path class="cutline" d="M {sx} {P.streetTop - 6} V {P.streetBottom + 6}" opacity={sec.id === (cut ?? P.sections[0]?.id) ? 1 : 0.45} />
        <text class="t" x={sx} y={P.streetBottom + 8 + P.font + (P.cutRows && k % 2 ? P.font + 3 : 0)} text-anchor="middle" font-size={P.font - 1}>{sec.label}</text>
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
          <polygon class="hl" points={b.points} />
        {/if}
      {/each}
      {#each P.segBadges as b, k (b.s.id)}
        {@const by = P.badgeY[k]}
        <path class="leader" d="M {P.m + 10} {by} L {P.x0} {(b.base.top + b.base.bottom) / 2}" />
        <circle class="badge" cx={P.m + 9} cy={by} r="9.5" />
        <text class="badge-t" x={P.m + 9} y={by + 4} text-anchor="middle" font-size="11">{badgeForSeg.get(b.s.id)}</text>
      {/each}
      {#each P.markBadges as mk (mk.id)}
        {@const by = P.streetTop - 12 - P.markRows * (P.font + 6) - (P.markRows ? 6 : 0)}
        <circle class="hl-ring" cx={mk.x} cy={mk.y} r={Math.min(18, (P.streetBottom - P.streetTop) / 2)} />
        <path class="leader" d="M {mk.bx} {by + 9} L {mk.x} {P.streetTop}" />
        <circle class="badge" cx={mk.bx} cy={by} r="9.5" />
        <text class="badge-t" x={mk.bx} y={by + 4} text-anchor="middle" font-size="11">{mk.n}</text>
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
