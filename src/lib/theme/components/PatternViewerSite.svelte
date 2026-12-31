<script lang="ts">
  import { onMount } from 'svelte'
  import type { Measure } from '$lib/viewer/art'
  import { makeIds, measureText, measureWith } from '$lib/viewer/art'
  import { drawScene } from '$lib/viewer/junction/draw'
  import { poly, type P } from '$lib/viewer/junction/geom'
  import { BADGE, FONT, type Frame } from '$lib/viewer/junction/labels'
  import { compile } from '$lib/viewer/site/compile'
  import { layoutSite } from '$lib/viewer/site/labels'
  import { checkSite } from '$lib/viewer/site/plan'
  import type { RendererProps } from '$lib/viewer/types'

  import '../styles/viewer-junction.css'
  import '../styles/viewer-site.css'

  // Places from above: a parking lot, a bus station, a bike corral, a
  // parklet. The work is in src/lib/viewer/site/: plan.ts reads the data in
  // feet, compile.ts paints a scene the junction drawings' code turns into
  // markup, labels.ts finds places for the words. This file measures its box,
  // picks which way the site runs, and puts them together.
  const { entry, units, annotations, changes, expanded, descriptionId, label }: RendererProps = $props()
  const uid = $props.id()

  let box: HTMLDivElement | undefined = $state()
  let svgEl: SVGSVGElement | undefined = $state()
  let boxW = $state(720)
  let boxH = $state(480)
  let mounted = $state(false)
  let measure: Measure = $state(measureText)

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
        boxW = e.contentRect.width
        boxH = e.contentRect.height
      }
    })
    ro.observe(box)
    return () => {
      ro.disconnect()
      mo.disconnect()
    }
  })

  const config = $derived(entry.config?.kind === 'site' ? entry.config : undefined)
  $effect(() => {
    if (import.meta.env?.DEV && config) {
      for (const problem of checkSite(config)) console.warn(`[site] ${problem}`)
    }
  })

  /** Under this width a wide site is turned a quarter. */
  const NARROW = 520
  /** A site this much wider than tall is worth turning. */
  const WIDE = 1.2
  /** The tallest a drawing gets, against its width: on a wide screen and on a phone. */
  const TALL = [0.86, 2.1]

  const ratio = $derived(config ? config.size[0] / config.size[1] : 1)
  const turned = $derived(expanded
    ? ratio > WIDE && Math.min(boxW / ratio, boxH) * 1.15 < Math.min(boxW, boxH / ratio)
    : boxW < NARROW && ratio > WIDE)
  const C = $derived(config ? compile(config, turned) : undefined)

  const F = $derived.by((): Frame | undefined => {
    if (!C)
      return undefined
    const S = expanded ? Math.min(boxW / C.w, boxH / C.h) : Math.min(boxW / C.w, (boxW * TALL[boxW < NARROW ? 1 : 0]) / C.h)
    return { w: C.w * S, h: C.h * S, S, X: x => x * S, Y: y => y * S }
  })

  const art = $derived(C && F ? drawScene(C.scene, makeIds(uid), F, [C.w / 2, C.h / 2]) : '')
  const L = $derived(config && C && F ? layoutSite(config, C, F, { labels: annotations.labels, dimensions: annotations.dimensions, units, changes, measure }) : undefined)

  const marked = $derived(new Set(changes.flatMap(c => c.marks)))
  const lit = $derived(C ? C.scene.parts.filter(p => marked.has(p.id) && p.outline?.trim()) : [])
  const r = (n: number) => Math.round(n * 10) / 10

  /** The box's shape before anything is measured: [wide, narrow]. */
  const shapes = $derived(TALL.map((most, k) => `1/${Math.round(Math.min(k && ratio > WIDE ? ratio : 1 / ratio, most) * 1000) / 1000}`))
  const [viewW, viewH] = $derived(!F ? [0, 0] : expanded ? [boxW, boxH] : [Math.max(F.w, boxW), F.h])

  /** An arrowhead at the end of a route, 11 px long. */
  function head(line: P[]) {
    const b = line[line.length - 1]
    let a = line[line.length - 2]
    for (let i = line.length - 2; i >= 0 && Math.hypot(b[0] - a[0], b[1] - a[1]) < 8; i--) a = line[i]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    return poly([[b[0] + ux * 7, b[1] + uy * 7], [b[0] - ux * 5 - uy * 6.5, b[1] - uy * 5 + ux * 6.5], [b[0] - ux * 5 + uy * 6.5, b[1] - uy * 5 - ux * 6.5]])
  }
  const trips = $derived(C && F ? C.scene.trips.map(t => ({ ...t, line: t.line.map((p): P => [F.X(p[0]), F.Y(p[1])]) })) : [])
</script>

<div
  class="pvx pvu"
  class:pvu--full={expanded}
  bind:this={box}
  style:aspect-ratio={mounted && F && !expanded ? `${r(viewW)}/${r(viewH)}` : undefined}
  style={C ? `--pvu-wide:${shapes[0]};--pvu-narrow:${shapes[1]}` : undefined}
>
  {#if C && F && L}
    <svg bind:this={svgEl} viewBox="{r((F.w - viewW) / 2)} {r((F.h - viewH) / 2)} {r(viewW)} {r(viewH)}" role="img" aria-label={label} aria-describedby={descriptionId}>
      <defs>
        <clipPath id="{uid}-clip"><rect width={r(F.w)} height={r(F.h)} /></clipPath>
      </defs>
      <g clip-path="url(#{uid}-clip)">
        <rect class="j-lawn" width={r(F.w)} height={r(F.h)} />
        <g aria-hidden="true" transform="scale({Math.round(F.S * 1000) / 1000})">
          {@html art}
          {#each lit as p (p.id)}
            <path class="hl u-hl" class:u-hl--thing={p.id.startsWith('thing:')} d={p.outline} />
          {/each}
        </g>
        {#each trips as t (t.id)}
          <path class="j-trip-case" d={poly(t.line, false)} />
        {/each}
        {#each trips as t (t.id)}
          <path class="j-trip" d={poly(t.line, false)} />
          <path class="j-trip-head" d={head(t.line)} />
          <circle class="j-num" cx={r(t.line[0][0])} cy={r(t.line[0][1])} r="9.5" />
          <text class="j-num-t" x={r(t.line[0][0])} y={r(t.line[0][1] + 4)} text-anchor="middle" font-size="12">{t.n}</text>
        {/each}
        {#each L.dims as d, k (k)}
          <path class="j-leader-case" d={d.d} />
          <path class="dim dim--tick" d={d.d} />
        {/each}
      </g>
      <rect class="j-frame" x="0.5" y="0.5" width={r(F.w - 1)} height={r(F.h - 1)} />

      {#each L.dims as d, k (k)}
        <rect class="j-plate" x={r(d.box.x)} y={r(d.box.y)} width={r(d.box.w)} height={r(d.box.h)} rx="2" />
        <text class="t t--label" x={r(d.box.x + d.box.w / 2)} y={r(d.box.y + 12.7)} text-anchor="middle" font-size={FONT}>{d.text}</text>
      {/each}
      {#each L.tags as t (t.key)}
        {#if t.from && t.to}
          {@const d = `M${r(t.from[0])} ${r(t.from[1])}L${r(t.to[0])} ${r(t.to[1])}`}
          <path class="j-leader-case" d={d} />
          <path class="j-leader" d={d} />
          <circle class="j-dot" cx={r(t.to[0])} cy={r(t.to[1])} r="2.6" />
        {/if}
      {/each}
      {#each L.tags as t (t.key)}
        {#if t.kind !== 'badge'}
          <rect class="j-plate" x={r(t.x)} y={r(t.y)} width={r(t.w)} height={r(t.h)} rx="3" />
        {/if}
        {#each t.nums as n, k (n)}
          <circle class={t.kind === 'trip' ? 'j-num' : 'badge'} cx={r(t.x + (t.kind === 'badge' ? 10.5 : 12) + k * BADGE)} cy={r(t.y + t.h / 2)} r={t.kind === 'trip' ? 8.5 : 9.5} />
          <text class={t.kind === 'trip' ? 'j-num-t' : 'badge-t'} x={r(t.x + (t.kind === 'badge' ? 10.5 : 12) + k * BADGE)} y={r(t.y + t.h / 2 + 4)} text-anchor="middle" font-size="12">{n}</text>
        {/each}
        {#each t.lines as line, k (k)}
          <text class="t" class:t--label={t.kind === 'name' && (k === 0 || !t.key.startsWith('roof-'))} x={r(t.x + (t.nums.length ? t.nums.length * BADGE + 4 : 5))} y={r(t.y + t.h / 2 + 4.3 + (k - (t.lines.length - 1) / 2) * 14.5)} font-size={FONT}>{line}</text>
        {/each}
      {/each}
      {#if L.bar}
        <rect class="j-plate" x={L.bar.x - 5} y={r(L.bar.y - 14)} width={r(L.bar.len + 12 + measure(L.bar.text, { size: FONT }))} height="20" rx="3" />
        <path class="dim" d="M{L.bar.x} {r(L.bar.y - 6)}V{r(L.bar.y)}H{r(L.bar.x + L.bar.len)}V{r(L.bar.y - 6)}" />
        <text class="t" x={r(L.bar.x + L.bar.len + 5)} y={r(L.bar.y)} font-size={FONT}>{L.bar.text}</text>
      {/if}
    </svg>
  {/if}
</div>

<style>
  /* The drawing's own shape, known before anything is measured. */
  .pvu {
    width: 100%;
    aspect-ratio: var(--pvu-narrow);
  }

  @container pv (min-width: 520px) {
    .pvu {
      aspect-ratio: var(--pvu-wide);
    }
  }

  .pvu--full {
    height: 100%;
    aspect-ratio: auto;
  }

  /* An outline only: amber over bikes, decks and cars would muddy what changed. */
  .pvu .u-hl {
    vector-effect: non-scaling-stroke;
    fill: none;
  }

  .pvu .u-hl--thing {
    stroke-width: 1.75;
  }
</style>
