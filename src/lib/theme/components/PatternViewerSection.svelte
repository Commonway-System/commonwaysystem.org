<script lang="ts">
  import { onMount } from 'svelte'
  import type { CyclistVariant, Measure, PedestrianVariant, SceneBox, SceneColumn, SliceColumn, VehicleVariant } from '$lib/viewer/art'
  import { artScale, bridgeLevels, CROSSING_POOL, CROSSING_WIDTH, cyclist, dining, fillOf, frontage, groundCut, isRaisedSegment, isVehicle, layoutMix, riderOf, surfaceY, laneVehicle, makeIds, measureText, measureWith, PEDESTRIAN_POOL, PEDESTRIAN_WIDTH, pedestrian, pedestrianSide, place, plainCyclist, plainDining, plainItem, plainPedestrian, plainPedestrianSide, plainVehicle, rng, seedOf, sky, slice, streetItem, vehicle } from '$lib/viewer/art'
  import { BAY_CAR_WIDTH, bayAt, bayLabel, crossing, drivewaysAt, isBrick, isSharedLane, isSqueezed, isWalkable, onCrosswalk, openCurbLabel, parkingBarred, resolveBays, roadAfter, spread, widthsAt, spanEnds } from '$lib/viewer/geometry'
  import { layoutAnnotations } from '$lib/viewer/section-layout'
  import { formatLength } from '$lib/viewer/state'
  import type { RendererProps, Segment } from '$lib/viewer/types'

  // Cross-section renderer: a cut across the street, edge to edge, drawn to
  // scale from the configuration's segment list, in the illustrated style
  // approved on 2026.10.17 (sky, frontage past the property lines, a cut
  // through the ground, people and vehicles from src/lib/viewer/art/).
  // Measures its own box and lays out in real pixels, so text stays readable
  // at every size (a fixed viewBox would shrink 12px labels to 4px on a phone).
  const { entry, units, annotations, cut, changes, expanded, descriptionId, label }: RendererProps = $props()

  // Unique per instance: Compare and full view put two drawings on the page.
  const uid = $props.id()

  let box: HTMLDivElement | undefined = $state()
  let svgEl: SVGSVGElement | undefined = $state()
  let w = $state(720)
  let h = $state(405)
  // Text widths come from a table of Inter's widths on the first render (so
  // it matches the prerendered page), then from the browser for the font the
  // drawing really uses: a reader's reading font, or Simplified view's.
  let measure: Measure = $state(measureText)
  let mounted = $state(false)

  onMount(() => {
    mounted = true
    if (!box)
      return
    const remeasure = () => {
      if (svgEl)
        measure = measureWith(getComputedStyle(svgEl).fontFamily)
    }
    remeasure()
    document.fonts?.ready.then(remeasure)
    const mo = new MutationObserver(remeasure)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-font', 'data-view'] })
    const ro = new ResizeObserver(([e]) => {
      if (e.contentRect.width > 0 && e.contentRect.height > 0) {
        w = e.contentRect.width
        h = e.contentRect.height
      }
    })
    ro.observe(box)
    return () => {
      ro.disconnect()
      mo.disconnect()
    }
  })

  const config = $derived(entry.config?.kind === 'street' ? resolveBays(entry.config) : undefined)
  const section = $derived(config?.sections?.find(s => s.id === cut) ?? config?.sections?.[0])

  // Which segments each callout number points at.
  const badgeFor = $derived(new Map(changes.flatMap(c => c.segments.map(id => [id, c.n] as const))))

  /** Tallest standing object, feet (a mature street tree); sets the glyph scale when space is short. */
  const TALLEST = 22.5

  /** The most px a foot may take, so that a 5 ft path isn't drawn larger than life. */
  const WIDEST_SCALE = 24

  /** Gap above the top-down slice, and the caption row under it, px. */
  const SLICE_GAP = 12
  const SLICE_CAPTION = 20

  /**
   * The whole layout at a width. With `availH` null the drawing takes its
   * natural height: standing objects at the street's true scale, then the
   * ground cut, the dimension rows and band, and the top-down slice. With a
   * height (full view), everything is fitted into it instead.
   */
  function layoutAt(width: number, availH: number | null) {
    if (!config)
      return undefined
    const widths = widthsAt(config, section?.at)
    // Cut on a crosswalk, a planting strip it crosses is paved as the walkway
    // to the sidewalk; the slice below still gets the strip as it is.
    const onWalk = onCrosswalk(config.features, section?.at ?? -1)
    // Cut through a driveway, a planting strip on its side is the driveway
    // apron, and a buffer there loses its posts and barrier.
    const onDrive = (i: number) => drivewaysAt(config.features, config.segments, i, section?.at ?? -1).length > 0
    // On a raised crosswalk the lanes come up to the sidewalk's height.
    const onRaised = onCrosswalk(config.features?.filter(f => f.type === 'raised-crosswalk'), section?.at ?? -1)
    // A strip of curb bays is named for the bay at the cut; a planting strip
    // squeezed by a wider bay there stands empty.
    const here = (s: Segment, wd: number): Segment => {
      if (onRaised && !isWalkable(s))
        s = { ...s, level: 'sidewalk' }
      if (s.bays?.length) {
        const bay = bayAt(s, section?.at ?? -1)
        const [label, shortLabel] = bay ? bayLabel(s, bay.use) : [openCurbLabel(s), openCurbLabel(s)]
        return { ...s, label, shortLabel, vehicle: s.vehicle ?? (bay?.use === 'loading' ? 'truck' : undefined) }
      }
      return isSqueezed(s, wd) ? { ...s, items: [] } : s
    }
    const segs = config.segments.map((s, i) => ({
      s: onWalk
        ? s.type === 'furnishing' ? { ...s, type: 'sidewalk' as const, items: [], label: 'Walkway', shortLabel: undefined } : s.type === 'buffer' ? { ...s, items: (s.items ?? []).filter(it => it.type !== 'barrier' && !(it.type === 'bollard' && it.spacing)) } : s
        : onDrive(i)
          ? s.type === 'furnishing' ? { ...s, variant: 'apron', items: [], label: 'Driveway apron', shortLabel: 'Apron' } : s.type === 'buffer' ? { ...s, items: [], ...(isBrick(s) ? { surface: 'asphalt' as const } : {}) } : s.type === 'parking' && isBrick(s) ? { ...s, surface: 'asphalt' as const } : s
          : s,
      src: s,
      wd: widths[i],
    })).filter(x => x.wd > 0.05).map(x => ({ ...x, s: here(x.s, x.wd) }))
    const total = segs.reduce((a, x) => a + x.wd, 0)
    const front = { left: config.frontage?.left ?? 'lawn', right: config.frontage?.right ?? 'lawn' } as const
    // On a bridge, enough open water past each railing to see what it is.
    const frontW = (kind: string) => config.bridge ? Math.max(20, Math.min(width * 0.08, 80)) : kind === 'buildings' ? Math.max(16, Math.min(width * 0.08, 90)) : Math.max(12, Math.min(width * 0.05, 64))
    // A very narrow street (an alley, a path) stops growing here and sits in the
    // middle, with more of what's beside it on show.
    const spare = Math.max(0, width - frontW(front.left) - frontW(front.right) - total * WIDEST_SCALE) / 2
    const left = frontW(front.left) + spare
    const right = width - frontW(front.right) - spare

    const scale = (right - left) / Math.max(total, 1)

    let x = left
    const cols = segs.map(({ s, src, wd }) => {
      const x0 = x
      x += wd * scale
      return { s, src, wd, x0, x1: x, cx: (x0 + x) / 2 }
    })
    // A freeway below or above the street: which strips lie lower, and the
    // second row of strips over the street.
    const st = config.structure
    const [sunkFrom, sunkTo] = st?.trench ? st.trench.between.map(id => cols.findIndex(c => c.s.id === id)) : [0, 0]
    x = st?.upper ? cols.find(c => c.s.id === st.upper!.over[0])?.x0 ?? left : left
    const over = (st?.upper?.segments ?? []).map((s) => {
      const x0 = x
      x += s.width * scale
      return { s, src: s, wd: s.width, x0, x1: x, cx: (x0 + x) / 2 }
    })
    const shared = {
      w: width,
      h: availH ?? width * 0.6,
      labels: annotations.labels,
      dimensions: annotations.dimensions,
      units,
      measure,
    }
    const overAnn = over.length ? layoutAnnotations({ ...shared, cols: over, left: over[0].x0, right: x, title: st?.upper?.title, isRaised: () => true }) : undefined
    const ann = layoutAnnotations({
      ...shared,
      cols,
      left,
      right,
      cutLabel: section && (config.sections?.length ?? 0) > 1 ? section.label : undefined,
      undrawn: config.undrawn ? config.undrawn[0] + config.undrawn[1] : undefined,
      bridge: config.bridge,
      // With no curbs there is no curb-to-curb row to give.
      isRaised: config.curbless ? () => true : isRaisedSegment,
    })
    // Nobody's ground (under an elevated freeway) has no zones to show.
    if (st && ann.bandY !== undefined && ann.band.every(z => z.zone === 'sep')) {
      ann.height = ann.bandY
      ann.bandY = undefined
    }
    const rowsH = (overAnn?.height ?? 0) + ann.height
    const top = changes.some(c => c.segments.length) ? 26 : 4
    // A bridge needs room for its girders, open air and the water.
    const footing = config.bridge ? Math.min(Math.max(11 * scale, 64), 150, availH ? availH * 0.2 : 150) : Math.max(12, Math.min(3.2 * scale, 40))
    const curbH = config.curbless ? 0 : Math.max(3, Math.min(8, 0.5 * scale))
    // The slice shows about a third of the street's width in length (18 ft
    // of a 56 ft street), at the same scale.
    const sliceNatural = annotations.slice ? Math.max((right - left) * 0.32, spare ? width * 0.2 : 0) : 0
    let road: number
    let sliceH: number
    // Ft to show above the street (a truck on a deck, or a tree) and below it.
    const rise = Math.max(TALLEST, st?.upper?.height ? st.upper.height + 14.5 : 0)
    const depth = st?.trench?.depth ?? 0
    if (availH === null) {
      sliceH = sliceNatural
      road = top + rise * scale + 24 + curbH
    }
    else {
      sliceH = Math.min(sliceNatural, availH * 0.3)
      road = availH - rowsH - footing - (sliceH ? SLICE_GAP + sliceH + SLICE_CAPTION : 0)
      // Two rows of names leave a short window little height: keep some for the drawing.
      if (st)
        road = Math.max(road, top + 70)
      if (depth)
        road -= depth * Math.min(scale, Math.max(road - top - 4, 10) / (rise + depth))
    }
    // One glyph scale for every standing object, true to the street's scale
    // unless the tallest wouldn't fit under the badge row.
    const gs = Math.min(scale, Math.max(road - curbH - top - 4, 10) / rise)
    const cutH = footing + depth * gs
    const b: SceneBox = { w: width, left, right, road, curbH, cutBottom: road + cutH, S: scale, gs, bridge: config.bridge }
    const place = <T extends SceneColumn>(c: T, drop?: number) => ({ ...c, drop, y: surfaceY({ ...c, drop }, b) })
    const placed = cols.map((c, i) => place(c, i > sunkFrom && i < sunkTo ? depth * gs : undefined))
    const upper = over.map(c => place(c, st?.upper?.height ? -st.upper.height * gs : undefined))
    const ay = b.cutBottom
    const sliceY = ay + rowsH + SLICE_GAP
    const H = sliceH ? sliceY + sliceH + SLICE_CAPTION : ay + rowsH
    // The rows of names and widths: a second level's first, then the street's.
    const rows = [
      ...(overAnn ? [{ key: 'o', A: overAnn, ay, left: over[0].x0, right: x }] : []),
      { key: '', A: ann, ay: ay + (overAnn?.height ?? 0), left, right },
    ]

    // What changed, strip by strip; strips that arrive as one thing are marked as one.
    const lit: { s: Segment, x0: number, x1: number, cx: number, y: number }[] = []
    for (const c of [...placed, ...upper]) {
      const n = badgeFor.get(c.s.id)
      const last = lit.at(-1)
      if (n === undefined)
        continue
      if (last && c.s.partOf && last.s.partOf === c.s.partOf && badgeFor.get(last.s.id) === n && Math.abs(last.x1 - c.x0) < 0.5)
        Object.assign(last, { x1: c.x1, cx: (last.x0 + c.x1) / 2, y: Math.max(last.y, c.y) })
      else
        lit.push({ s: c.s, x0: c.x0, x1: c.x1, cx: c.cx, y: c.drop ? c.y : road })
    }
    const badged = upper.length ? [...lit].sort((a, b) => a.cx - b.cx) : lit
    // A measured height, from one level to another.
    const own = annotations.dimensions && st?.height
    const at = own && cols.find(c => c.s.id === own.at[0])
    const heightText = own ? [formatLength(Math.abs(own.from - own.to), units), own.label].filter(Boolean).join(' ') : ''
    const height = own && at ? { x: at.x0 + own.at[1] * scale, y0: road - own.from * gs, y1: road - own.to * gs, text: heightText, w: measure(heightText, { size: ann.font + 1, weight: 700 }) + 8 } : undefined
    // Too many for one row on a narrow screen: two staggered rows.
    const badgeGap = Math.min(21, (right - left - 20) / Math.max(1, badged.length - 1))
    const badgeX = spread(badged.map(c => c.cx), badgeGap, left + 10, right - 10)
    const badges = badged.map((c, i) => ({ c, x: badgeX[i], dy: badgeGap < 19.5 ? (i % 2) * 18 : 0, n: badgeFor.get(c.s.id)! }))

    // Measured spans whose distance is the same at this cut as at their own place.
    const spans = (annotations.dimensions ? config.spans ?? [] : []).flatMap((sp) => {
      const own = spanEnds(config, sp)
      const here = own && spanEnds(config, sp, section?.at ?? sp.at)
      return own && here && Math.abs((here[1] - here[0]) - (own[1] - own[0])) < 0.05 ? [{ sp, ends: here }] : []
    }).map(({ sp, ends }, k) => {
      const value = formatLength(Math.round(Math.abs(ends[1] - ends[0]) * 10) / 10, units)
      const text = sp.label ? `${sp.label}: ${value}` : value
      const [xa, xb] = ends.map(ft => left + ft * scale).sort((a, b) => a - b)
      const pw = measure(text, { size: ann.font + 1, weight: 700 }) + 12
      // Above the people and vehicles, clear of the change badges.
      const y = Math.max(top + ann.font + 14 + k * (ann.font + 16), road - 17 * gs)
      const px = Math.min(Math.max((xa + xb) / 2 - pw / 2, 3), width - pw - 3)
      return { id: sp.id, xa, xb, y, text, px, pw }
    })

    return { spans, height, cols: placed, upper, lit, rows, total, left, right, scale, road, gs, b, front, top, badges, ann, ay, sliceY, sliceH, H }
  }

  // Normal view: the drawing sets its own height. Full view: it fits the box.
  const natural = $derived(!expanded)
  const L = $derived(layoutAt(w, natural ? null : h))
  const svgH = $derived(natural && L ? L.H : h)

  // The box's height before the browser has measured anything: a linear fit
  // of the natural height against the viewer's width (container query units),
  // so the prerendered page reserves about the right space and doesn't jump
  // when the drawing lays itself out. Exact pixels once mounted.
  const boxHeight = $derived.by(() => {
    if (!natural || !L)
      return undefined
    if (mounted)
      return `${Math.ceil(L.H)}px`
    const wide = layoutAt(720, null)?.H ?? 0
    const narrow = layoutAt(360, null)?.H ?? 0
    const k = (wide - narrow) / 360
    return `calc(${(k * 100).toFixed(3)}cqw + ${(wide - k * 720).toFixed(1)}px)`
  })
  const A = $derived(L?.ann)
  const structure = $derived(config?.structure)

  /** A dimension tick: an architectural slash plus a short extension line. */
  const tick = (x: number, y: number) => `M ${x - 3.5} ${y + 3.5} L ${x + 3.5} ${y - 3.5} M ${x} ${y - 5} V ${y + 5}`

  /**
   * Pedestrians for one sidewalk: the data's own `people` if listed, else
   * seeded; as many as fit. On a walkway cut at a crosswalk (`crossing`),
   * only the variants with a side view, since those people cross the street.
   */
  function walkers(s: Segment, wd: number, wantWheelchair: boolean, crossing = false, noWheelchair = false): PedestrianVariant[] {
    const W = (v: PedestrianVariant) => (crossing ? CROSSING_WIDTH[v] : undefined) ?? PEDESTRIAN_WIDTH[v]
    const people = crossing ? s.people?.filter(v => CROSSING_POOL.includes(v)) : s.people
    if (people?.length) {
      const out: PedestrianVariant[] = []
      let used = 0
      for (const v of people) {
        const need = W(v) + (out.length ? 0.4 : 0)
        if (used + need > wd - 0.8)
          break
        out.push(v)
        used += need
      }
      return out
    }
    const r = rng(seedOf(s.id, 'walkers'))
    const pool = crossing ? CROSSING_POOL.filter(v => !(noWheelchair && v === 'wheelchair')) : PEDESTRIAN_POOL
    const out: PedestrianVariant[] = []
    let used = 0
    const room = wd - 0.8
    if (wantWheelchair && W('wheelchair') <= room) {
      out.push('wheelchair')
      used += W('wheelchair')
    }
    for (let tries = 0; tries < 4 && out.length < 2; tries++) {
      const v = pool[Math.floor(r() * pool.length)]
      if (used + W(v) + (out.length ? 0.4 : 0) <= room) {
        out.push(v)
        used += W(v) + (out.length > 1 ? 0.4 : 0)
      }
    }
    return out
  }

  /** Mostly commuters; cargo bikes where the lane has room; now and then a child. */
  function cyclistFor(seed: number, laneWidth: number): CyclistVariant {
    const x = rng(seed + 5)()
    if (x < 0.25 && laneWidth >= 5)
      return 'cargo'
    return x > 0.85 ? 'child' : 'commuter'
  }

  function itemXs(c: { s: Segment, x0: number, x1: number }, scale: number) {
    const items = c.s.items ?? []
    const types = [...new Set(items.map(i => i.type))]
    return types.map((type, j) => {
      const withOffset = items.find(i => i.type === type && i.offset !== undefined)
      const x = withOffset ? c.x0 + withOffset.offset! * scale : c.x0 + ((j + 1) * (c.x1 - c.x0)) / (types.length + 1)
      return { type, x }
    })
  }

  // The illustrated layers, as markup: everything here is a pure function of
  // the layout, so the prerendered page and the browser agree.
  const art = $derived.by(() => {
    if (!L)
      return { scene: '', objects: '', plain: '', slice: '', hatch: '' }
    const ids = makeIds(uid)
    const { b, cols, gs } = L
    // Patterns inside art drawn in feet keep their screen size at these scales.
    artScale(ids, gs, L.scale)
    // Drafting ink hatches the zone band's separators (its defs go out with the sky's).
    const hatch = fillOf(ids, 'hatch')
    const sceneCols: SceneColumn[] = cols
    const roadMid = (L.left + L.right) / 2
    let scene = sky(ids, b.bridge ? { ...b, road: bridgeLevels(b).water } : b, seedOf('sky', L.total))
    const view = { b, cols: sceneCols, upper: L.upper }
    scene += groundCut(ids, sceneCols, b, structure?.ground(ids, view))
    if (structure)
      scene += structure.deck(ids, view)
    if (!b.bridge) {
      scene += frontage(ids, L.front.left, 'left', b, cols[0]?.s, seedOf('front-l', L.total))
      scene += frontage(ids, L.front.right, 'right', b, cols.at(-1)?.s, seedOf('front-r', L.total))
    }
    // Cut on a crosswalk: its detectable warnings, a yellow band on the
    // walking surface 2 ft wide at each edge where the crosswalk leaves it.
    for (const f of config?.features ?? []) {
      if (!onCrosswalk([f], section?.at ?? -1))
        continue
      for (const { i, edge, depth } of crossing(f, cols.map((c, n) => ({ i: n, s: c.s }))).warnings) {
        const c = cols[i]
        const d = Math.min(depth * L.scale, c.x1 - c.x0)
        const t = Math.max(1.5, 0.12 * L.scale)
        const y = surfaceY(c, b)
        scene += `<rect x="${(edge === 'end' ? c.x1 - d : c.x0).toFixed(2)}" y="${(y - t).toFixed(2)}" width="${d.toFixed(2)}" height="${t.toFixed(2)}" style="fill:var(--pvx-p-dw)"/>`
      }
    }

    // Two object layers from the same placements: the illustrated one, and
    // the plain outline symbols Simplified view shows instead.
    let objects = ''
    let plain = ''
    const put = (x: number, y: number, art: string, simple: string) => {
      objects += place(x, y, gs, art)
      plain += place(x, y, gs, simple)
    }
    // A wheelchair user beside the car in an accessible space is that drawing's one.
    let wheelchairPlaced = cols.some(c => c.wd > BAY_CAR_WIDTH + 2 && bayAt(c.src, section?.at ?? -1)?.use === 'accessible')
    let crossingWheelchair = false
    // Who's on each strip, so the slice below shows the same people and vehicles.
    const sliceCols: SliceColumn[] = []
    // Which way a parked car faces: the nearest travel lane's direction.
    const laneDir = (i: number) => {
      for (let d = 1; d < cols.length; d++) {
        for (const j of [i - d, i + d]) {
          const s = cols[j]?.s
          if (s && (s.type === 'travel-lane' || s.type === 'turn-lane'))
            return s.direction !== 'outbound'
        }
      }
      return true
    }
    // People crossing a cap, beyond the cut and so behind everyone on it.
    for (const f of structure?.figures?.(view) ?? [])
      put(f.x, b.road, f.art, f.plain)
    ;[...cols, ...L.upper].forEach((c, i) => {
      const t = c.s.type
      const sc: SliceColumn = { s: c.src, x0: c.x0, x1: c.x1, items: isSqueezed(c.src, c.wd) ? [] : itemXs({ ...c, s: c.src }, L.scale) }
      sliceCols.push(sc)
      // Items first, so people and vehicles stand in front of trees and poles.
      // A walkway (a planting strip cut at a crosswalk) stands empty in front view.
      for (const it of c.s === c.src ? sc.items : itemXs(c, L.scale)) {
        const toward = it.x < roadMid ? 1 : -1
        // A bridge's railing stands on the deck's edge, a curb's height above the road.
        put(it.x, it.type === 'railing' && b.bridge ? b.road - b.curbH : c.y, streetItem(ids, it.type, seedOf(c.s.id, it.type), toward), plainItem(it.type, toward))
      }
      if (t === 'frontage-zone') {
        if (c.s.variant === 'dining')
          put(c.cx, c.y, dining(seedOf(c.s.id, 'dining')), plainDining())
      }
      else if (t === 'shared-zone' || t === 'path' || t === 'shoulder') {
        // Whoever is on the strip, each keeping right.
        const users = layoutMix(c.s, c.wd)
        if (users.length)
          sc.users = { kind: 'mix', users }
        users.forEach((u, k) => {
          const x = c.x0 + u.x * L.scale
          const seed = seedOf(c.s.id, 'mix', k)
          const rider = riderOf(u.who)
          if (isVehicle(u.who))
            put(x, c.y, vehicle(u.who, seed, u.toward), plainVehicle(u.who))
          else if (rider)
            put(x, c.y, cyclist(seed, u.toward, rider), plainCyclist(rider))
          else
            put(x, c.y, pedestrian(u.who as PedestrianVariant, seed), plainPedestrian(u.who as PedestrianVariant))
        })
      }
      else if (t === 'sidewalk' || t === 'platform') {
        // A walkway cut at a crosswalk: the people on it are crossing the
        // street, so they're drawn from the side, heading toward the road.
        const crossing = c.s !== c.src
        const toRight = (c.x0 + c.x1) / 2 < roadMid
        // Crossers include at most one wheelchair user per drawing.
        const vs = walkers(c.s, c.wd, !crossing && !wheelchairPlaced && c.wd >= 4, crossing, crossingWheelchair)
        if (vs.includes('wheelchair')) {
          if (crossing)
            crossingWheelchair = true
          else
            wheelchairPlaced = true
        }
        const widths = vs.map(v => ((crossing ? CROSSING_WIDTH[v] : undefined) ?? PEDESTRIAN_WIDTH[v]) * L.scale)
        const gap = (c.x1 - c.x0 - widths.reduce((a, v) => a + v, 0)) / (vs.length + 1)
        let px = c.x0 + gap
        sc.users = { kind: 'pedestrians', variants: vs }
        vs.forEach((v, k) => {
          if (crossing)
            put(px + widths[k] / 2, c.y, pedestrianSide(v, seedOf(c.s.id, 'p', k), toRight), plainPedestrianSide(v, toRight))
          else
            put(px + widths[k] / 2, c.y, pedestrian(v, seedOf(c.s.id, 'p', k)), plainPedestrian(v))
          px += widths[k] + gap
        })
      }
      else if (t === 'parking' && config && parkingBarred(config.features, config.segments, config.segments.indexOf(c.src), section?.at ?? -1)) {
        // No one parks on a crosswalk, or across a driveway and the stretch
        // kept clear beside it: the lane is drawn empty there.
      }
      else if (c.src.bays?.length && !bayAt(c.src, section?.at ?? -1)) {
        // Between two bays on an open curb lane: nobody parks.
      }
      else if (t === 'travel-lane' || t === 'turn-lane' || t === 'parking' || t === 'transit-lane') {
        const seed = seedOf(c.s.id, 'car')
        const v: VehicleVariant = c.s.vehicle ?? (t === 'transit-lane' ? 'bus' : laneVehicle(seed))
        // A two-way shared lane shows who it's for: a rider coming toward the
        // reader in the left half, a car going away in the right.
        const rider = isSharedLane(c.s) && c.wd >= 13 ? cyclistFor(seedOf(c.s.id, 'rider'), c.wd / 2) : undefined
        if (rider) {
          const q = (c.x1 - c.x0) / 4
          sc.users = { kind: 'vehicle', variant: v, toward: false, rider }
          put(c.cx - q, c.y, cyclist(seedOf(c.s.id, 'rider'), true, rider), plainCyclist(rider))
          put(c.cx + q, c.y, vehicle(v, seed, false), plainVehicle(v))
          return
        }
        const toward = t === 'parking' ? laneDir(i) : c.s.direction !== 'outbound'
        sc.users = { kind: 'vehicle', variant: v, toward }
        // In a bay wider than a car, it parks on the travel lane's side and
        // the rest is the access aisle, with a wheelchair user on it.
        const aisle = c.src.bays?.length && c.wd > BAY_CAR_WIDTH + 2 && config ? (roadAfter(config.segments, config.segments.indexOf(c.src)) ? 1 : -1) : 0
        const cx = aisle ? (aisle > 0 ? c.x1 : c.x0) - (aisle * BAY_CAR_WIDTH * L.scale) / 2 : c.cx
        put(cx, c.y, vehicle(v, seed, toward), plainVehicle(v))
        if (aisle && bayAt(c.src, section?.at ?? -1)?.use === 'accessible')
          put((aisle > 0 ? c.x0 : c.x1) + (aisle * (c.wd - BAY_CAR_WIDTH) * L.scale) / 2, c.y, pedestrian('wheelchair', seedOf(c.s.id, 'aisle')), plainPedestrian('wheelchair'))
      }
      else if (t === 'bike-lane' || t === 'protected-bike-lane') {
        const seed = seedOf(c.s.id, 'bike')
        const v = cyclistFor(seed, c.wd)
        sc.users = { kind: 'cyclist', variant: v, toward: c.s.direction !== 'outbound' }
        if (c.s.direction === 'both') {
          // A two-way bike lane: one rider each way, each keeping right, so
          // the one coming toward the reader rides in the left half.
          const q = (c.x1 - c.x0) / 4
          const v2 = cyclistFor(seedOf(c.s.id, 'bike2'), c.wd / 2)
          put(c.cx - q, c.y, cyclist(seed, true, v), plainCyclist(v))
          put(c.cx + q, c.y, cyclist(seedOf(c.s.id, 'bike2'), false, v2), plainCyclist(v2))
        }
        else {
          put(c.cx, c.y, cyclist(seed, c.s.direction !== 'outbound', v), plainCyclist(v))
        }
      }
    })
    // From above, a second level hides the street strips under it.
    const [o0, o1] = structure?.upper ? structure.upper.over.map(id => cols.findIndex(c => c.s.id === id)) : [0, 0]
    const seen = structure?.upper ? [...sliceCols.slice(0, o0), ...sliceCols.slice(cols.length), ...sliceCols.slice(o1 + 1, cols.length)] : sliceCols
    let sliceArt = L.sliceH && config
      ? slice(ids, seen, { w: b.w, left: L.left, right: L.right, y: L.sliceY, h: L.sliceH, S: L.scale, at: section?.at ?? 0, curbless: config.curbless, bridge: config.bridge }, L.front, config.features ?? [], seedOf('slice', L.total), structure ? seen.map(c => c.s) : config.segments)
      : ''
    if (L.sliceH)
      sliceArt += structure?.fromAbove?.(ids, view, { y: L.sliceY, h: L.sliceH, at: section?.at ?? 0 }) ?? ''
    return { scene, objects, plain, slice: sliceArt, hatch }
  })
</script>

<div class="pvx" class:pvx--natural={natural} bind:this={box} style:height={boxHeight}>
  {#if config && L && A}
    <svg bind:this={svgEl} viewBox="0 0 {w} {svgH}" width={w} height={svgH} role="img" aria-label={label} aria-describedby={descriptionId}>
      <!-- Sky, ground cut and frontage -->
      <g aria-hidden="true">{@html art.scene}</g>

      <!-- Property lines through the scene -->
      {#each config.bridge ? [] : [L.left, L.right] as px (px)}
        <path class="propline" d="M {px} 0 V {L.b.cutBottom}" />
      {/each}

      <!-- Change highlights, over the ground and behind the people -->
      {#each L.lit as c (c.s.id)}
        <rect class="hl" x={c.x0 + 1} y={L.top - 2} width={Math.max(c.x1 - c.x0 - 2, 2)} height={Math.max(0, c.y + 3 - L.top + 2)} rx="3" />
      {/each}

      <!-- People, vehicles and street items, at the street's own scale -->
      <g class="art" aria-hidden="true">{@html art.objects}</g>
      <g class="art-plain" aria-hidden="true">{@html art.plain}</g>

      {#if config.bridge && annotations.labels}
        {@const wy = (bridgeLevels(L.b).water + L.b.cutBottom) / 2 + 2}
        <rect class="t-bg" x="6" y={wy - A.font * 0.85} width={measure('WATER', { size: A.font, tracking: A.tracking }) + 9} height={A.font + 5} rx="2" />
        <text class="t t--label" x="10" y={wy + A.font * 0.4} font-size={A.font} letter-spacing="{A.tracking}em">WATER</text>
      {/if}

      {#each L.rows as { key, A, ay, left, right } (key)}
        <!-- Guides: strip edges carried from the cut down through the rows -->
        {#if A.stripY !== undefined}
          {@const end = ay + (A.bandY ?? A.height - 6)}
          {#each A.edges.slice(1, -1) as ex (ex)}
            <path class="guide" d="M {ex} {ay - 4} V {end}" />
          {/each}
        {/if}
        <!-- Property lines run down to the right-of-way row -->
        {#each [left, right] as px (px)}
          <path class="propline" d="M {px} {ay} V {ay + (A.rowY ?? A.stripY ?? 0)}" />
        {/each}

        <!-- Strip row: names above the line, widths below -->
        {#if A.stripY !== undefined}
          {@const y1 = ay + A.stripY}
          <path class="dim" d="M {left} {y1} H {right}" />
          {#each A.edges as ex (ex)}
            <path class="dim dim--tick" d={tick(ex, y1)} />
          {/each}
          {#each A.labels as l, i (i)}
            {#if l.rotated}
              <text class="t t--label" font-size={A.font} letter-spacing="{A.tracking}em" transform="translate({l.cx + A.font * 0.36} {y1 - 7}) rotate(-90)">{l.rotated}</text>
            {:else}
              {#each l.lines as line, k (k)}
                <text class="t t--label" x={l.cx} y={y1 - 7 - (l.lines.length - 1 - k) * A.lineH} text-anchor="middle" font-size={A.font} letter-spacing="{A.tracking}em">{line}</text>
              {/each}
              {#if l.width}
                <text class="t t--num" x={l.cx} y={ay + A.stripWidthY!} text-anchor="middle" font-size={A.numFont} letter-spacing="0.02em">{l.width}</text>
              {/if}
            {/if}
          {/each}
        {/if}

        <!-- Curb to curb, and each side's curb-to-property-line realm -->
        {#if A.curbY !== undefined}
          {@const y2 = ay + A.curbY}
          <path class="dim" d="M {left} {y2} H {right}" />
          {#each A.curbSpans as sp, i (i)}
            <path class="dim dim--tick" d={tick(sp.x0, y2)} />
            {#if sp.text}
              <text class="t t--num" x={(sp.x0 + sp.x1) / 2} y={y2 + A.numFont + 4} text-anchor="middle" font-size={A.numFont} letter-spacing="0.02em">{sp.text}</text>
            {/if}
          {/each}
          <path class="dim dim--tick" d={tick(right, y2)} />
        {/if}

        <!-- Right of way, with the frontage beyond marked as varying -->
        {#if A.rowY !== undefined && A.row}
          {@const y3 = ay + A.rowY}
          <path class="dim" d="M {left} {y3} H {right}" />
          <path class="dim dim--tick" d={tick(left, y3)} />
          <path class="dim dim--tick" d={tick(right, y3)} />
          <text class="t t--num" x={(left + right) / 2} y={y3 + A.numFont + 4} text-anchor="middle" font-size={A.numFont} letter-spacing="0.04em">{A.row.text}</text>
          {#each A.varies as v, i (i)}
            {@const outer = v.x0 < left ? v.x0 : v.x1}
            <path class="dim" d="M {v.x0} {y3} H {v.x1}" />
            <path class="dim-arrow" d="M {outer} {y3} l {outer < left ? 5 : -5} -3 v 6 Z" />
            {#if v.text}
              <text class="t-soft" x={(v.x0 + v.x1) / 2} y={y3 + A.font + 5} text-anchor="middle" font-size={A.font - 1} font-weight="600" letter-spacing="0.06em">{v.text}</text>
            {/if}
          {/each}
        {/if}

        <!-- Zone band: who each strip is for (separators hatched in their neighbors' colors) -->
        {#if A.bandY !== undefined}
          {@const yb = ay + A.bandY}
          <defs>
            {#each A.band as r, i (i)}
              {#if r.zone === 'sep'}
                <pattern id="{uid}-hz{key}{i}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect class="zp zone--{r.right ?? r.left ?? 'car'}" width="7" height="7" />
                  <!-- Same zone on both sides (a median between lanes): stripe it with a neutral. -->
                  <rect class="zp zone--{r.left === r.right || !r.left || !r.right ? 'sep' : r.left}" width="3.5" height="7" />
                </pattern>
              {/if}
            {/each}
          </defs>
          {#each A.band as r, i (i)}
            {#if r.zone === 'sep'}
              <rect class="zone zone--hatch" x={r.x0} y={yb} width={r.x1 - r.x0} height={A.bandH} style="fill:url(#{uid}-hz{key}{i})" />
              <rect class="only-ink" x={r.x0} y={yb} width={r.x1 - r.x0} height={A.bandH} style="fill:{art.hatch}" />
            {:else}
              <rect class="zone zone--{r.zone}" x={r.x0} y={yb} width={r.x1 - r.x0} height={A.bandH} />
              {#if r.text}
                <text class="zt zt--{r.zone}" x={(r.x0 + r.x1) / 2} y={yb + A.bandH / 2 + A.font * 0.36} text-anchor="middle" font-size={A.font} font-weight="700" letter-spacing="0.12em">{r.text}</text>
              {/if}
            {/if}
          {/each}
        {/if}

      {/each}

      <!-- The aligned top-down slice -->
      {#if L.sliceH}
        <g aria-hidden="true">{@html art.slice}</g>
        <text class="t-soft" x={L.left} y={L.sliceY + L.sliceH + 14} font-size={A.font} font-weight="600" letter-spacing="0.06em">TOP-DOWN SLICE · {formatLength(Math.round(L.sliceH / L.scale), units)} OF STREET</text>
      {/if}

      <!-- A measured height -->
      {#if L.height}
        {@const { x, y0, y1, text, w: pw } = L.height}
        {@const d = `M ${x} ${y0} V ${y1} M ${x - 5} ${y0} H ${x + 5} M ${x - 5} ${y1} H ${x + 5}`}
        {@const ph = A.font + 6}
        <path {d} style="fill:none;stroke:var(--pvx-text-bg);stroke-width:5" />
        <path class="dim" {d} style="stroke-width:2" />
        <rect class="t-bg" x={x - pw - 3} y={(y0 + y1 - ph) / 2} width={pw} height={ph} rx="3" />
        <text class="t t--num" x={x - pw / 2 - 3} y={(y0 + y1) / 2 + (A.font + 1) * 0.36} text-anchor="middle" font-size={A.font + 1}>{text}</text>
      {/if}

      <!-- Measured spans -->
      {#each L.spans as sp (sp.id)}
        {@const ph = A.font + 8}
        {@const d = `M ${sp.xa} ${sp.y} H ${sp.xb} M ${sp.xa} ${sp.y - 5} V ${sp.y + 5} M ${sp.xb} ${sp.y - 5} V ${sp.y + 5}`}
        <path class="dim" d="M {sp.xa} {sp.y + 5} V {L.road} M {sp.xb} {sp.y + 5} V {L.road}" stroke-dasharray="3 3" />
        <path {d} style="fill:none;stroke:var(--pvx-text-bg);stroke-width:5" />
        <path class="dim" {d} style="stroke-width:2" />
        <rect class="t-bg" x={sp.px} y={sp.y - ph - 3} width={sp.pw} height={ph} rx="3" />
        <rect class="dim" x={sp.px} y={sp.y - ph - 3} width={sp.pw} height={ph} rx="3" />
        <text class="t t--num" x={sp.px + sp.pw / 2} y={sp.y - 3 - (ph - (A.font + 1) * 0.72) / 2} text-anchor="middle" font-size={A.font + 1}>{sp.text}</text>
      {/each}

      <!-- Numbered callouts, matching the "What changed" list -->
      {#each L.badges as b (b.c.s.id)}
        {@const by = 13 + b.dy}
        {#if Math.abs(b.x - b.c.cx) > 1}
          <path class="leader" d="M {b.x} {by + 9} L {b.c.cx} {L.top}" />
        {/if}
        <circle class="badge" cx={b.x} cy={by} r="9.5" />
        <text class="badge-t" x={b.x} y={by + 4} text-anchor="middle" font-size="11">{b.n}</text>
      {/each}
    </svg>
  {/if}
</div>
