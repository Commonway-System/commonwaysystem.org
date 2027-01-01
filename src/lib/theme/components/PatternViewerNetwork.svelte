<script lang="ts">
  import { onMount } from 'svelte'
  import type { Measure } from '$lib/viewer/art'
  import { makeIds, measureText, measureWith } from '$lib/viewer/art'
  import { compileNetwork } from '$lib/viewer/network/compile'
  import { BADGE, DISC, FONT, layoutNetwork, STATION, SWATCH, TRIP_FONT } from '$lib/viewer/network/layout'
  import { r1 as r } from '$lib/viewer/network/plane'
  import { drawLegend, drawNetwork, tripLine } from '$lib/viewer/network/scene'
  import type { RendererProps } from '$lib/viewer/types'

  import '../styles/viewer-network.css'

  // A neighborhood from above: its streets, its paths, and one sample trip by
  // car and on foot or by bike. The joins and distances come from
  // network/compile.ts (feet), the fitting from network/layout.ts (pixels),
  // the art from network/scene.ts; this only draws them. It measures its own
  // box like the other drawings, so words stay the same size on a phone.
  const { entry, units, annotations, changes, expanded, descriptionId, label }: RendererProps = $props()
  const uid = $props.id()

  let box: HTMLDivElement | undefined = $state()
  let svgEl: SVGSVGElement | undefined = $state()
  let w = $state(720)
  let h = $state(540)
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

  const net = $derived(entry.config?.kind === 'network' ? compileNetwork(entry.config) : undefined)
  const layoutAt = (width: number, availH: number | null) => net && layoutNetwork({ net, w: width, availH, units, labels: annotations.labels, dimensions: annotations.dimensions, changes, measure })
  const L = $derived(layoutAt(w, expanded ? h : null))
  const art = $derived.by(() => {
    if (!L)
      return undefined
    const ids = makeIds(uid)
    return { map: drawNetwork(ids, L), legend: drawLegend(ids, L) }
  })

  // Before the browser has measured anything: a linear fit of the natural
  // height against the viewer's width, as the cross-section does.
  const boxHeight = $derived.by(() => {
    if (expanded || !L)
      return undefined
    if (mounted)
      return `${Math.ceil(L.H)}px`
    const wide = layoutAt(720, null)?.H ?? 0
    const narrow = layoutAt(360, null)?.H ?? 0
    const k = (wide - narrow) / 360
    return `calc(${(k * 100).toFixed(3)}cqw + ${(wide - k * 720).toFixed(1)}px)`
  })
</script>

<div class="pvx" class:pvx--natural={!expanded} bind:this={box} style:height={boxHeight}>
  {#if L && art}
    <svg bind:this={svgEl} viewBox="0 0 {r(w)} {r(L.H)}" width={r(w)} height={r(L.H)} role="img" aria-label={label} aria-describedby={descriptionId}>
      <defs>
        <clipPath id="{uid}-clip"><rect x={r(L.map.x)} y={r(L.map.y)} width={r(L.map.w)} height={r(L.map.h)} rx="4" /></clipPath>
      </defs>
      <g clip-path="url(#{uid}-clip)">
        <g aria-hidden="true">{@html art.map}</g>
        {#each L.spans as s, i (i)}
          {@const a = Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0])}
          {@const [tx, ty] = [-Math.sin(a) * 5, Math.cos(a) * 5]}
          {@const d = `M${r(s.a[0])} ${r(s.a[1])}L${r(s.b[0])} ${r(s.b[1])}M${r(s.a[0] - tx)} ${r(s.a[1] - ty)}l${r(2 * tx)} ${r(2 * ty)}M${r(s.b[0] - tx)} ${r(s.b[1] - ty)}l${r(2 * tx)} ${r(2 * ty)}`}
          <path class="nl n-span-case" d={d} />
          <path class="nl n-span" d={d} />
        {/each}
      </g>
      <rect class="n-frame" x={r(L.map.x + 0.5)} y={r(L.map.y + 0.5)} width={r(L.map.w - 1)} height={r(L.map.h - 1)} rx="4" />

      <!-- Stations, over the routes that end at them -->
      {#each L.stations as s (s.station.id)}
        {#if s.lit}
          <rect class="n-station-lit" x={r(s.at[0] - STATION - 2)} y={r(s.at[1] - STATION - 2)} width={2 * STATION + 4} height={2 * STATION + 4} rx="5" />
        {/if}
        <rect class="n-station" x={r(s.at[0] - STATION)} y={r(s.at[1] - STATION)} width={2 * STATION} height={2 * STATION} rx="3.5" />
        <text class="t t--num" x={r(s.at[0])} y={r(s.at[1] + 4.4)} text-anchor="middle" font-size={TRIP_FONT}>{s.station.name}</text>
      {/each}

      <!-- Letters of the transit lines, and levels on an interchange -->
      {#each L.discs as t, i (i)}
        <rect class="n-disc" x={r(t.at[0] - Math.max(2 * DISC, t.text.length * 8 + 6) / 2)} y={r(t.at[1] - DISC)} width={r(Math.max(2 * DISC, t.text.length * 8 + 6))} height={2 * DISC} rx={DISC} />
        <text class="t n-disc-t" x={r(t.at[0])} y={r(t.at[1] + 4.6)} text-anchor="middle" font-size={TRIP_FONT}>{t.text}</text>
      {/each}
      {#each L.tags as t, i (i)}
        <rect class="n-plate n-tag" x={r(t.at[0] - 10.5)} y={r(t.at[1] - 7.5)} width="21" height="15" rx="2" />
        <text class="t t--label" x={r(t.at[0])} y={r(t.at[1] + 4.2)} text-anchor="middle" font-size={FONT}>{t.text}</text>
      {/each}

      {#each L.labels as t (t.key)}
        <text class="t t--label n-name{t.small ? ' n-note' : ''}" x={r(t.at[0])} y={r(t.at[1])} dy="4.2" text-anchor={t.anchor ?? 'middle'} font-size={FONT} letter-spacing="0.01em" transform={t.turn ? `rotate(${r(t.turn)} ${r(t.at[0])} ${r(t.at[1])})` : undefined}>{t.text}</text>
      {/each}
      {#each L.spanLabels as s (s.key)}
        <rect class="n-plate" x={r(s.box.x)} y={r(s.box.y)} width={r(s.box.w)} height={r(s.box.h)} rx="2" />
        <text class="t t--label" x={r(s.box.x + s.box.w / 2)} y={r(s.box.y + 12.8)} text-anchor="middle" font-size={FONT} letter-spacing="0.01em">{s.text}</text>
      {/each}

      <!-- The trip distances, each beside a sample of its own line -->
      {#each L.plates as p (p.trip)}
        {@const x = p.box.x + 8 + (p.badge ? 23 : 0)}
        {#if p.stub}
          <path class="n-stub n-stub--{p.trip}" d="M{r(p.stub[0][0])} {r(p.stub[0][1])}L{r(p.stub[1][0])} {r(p.stub[1][1])}" />
        {/if}
        <rect class="n-plate n-plate--{p.trip}" x={r(p.box.x)} y={r(p.box.y)} width={r(p.box.w)} height={r(p.box.h)} rx="5" />
        <g aria-hidden="true">{@html tripLine(p.trip, `M${r(x)} ${r(p.box.y + p.box.h / 2)}h${SWATCH}`, 1)}</g>
        <text class="t t--num" x={r(x + SWATCH + 6)} y={r(p.box.y + 16.6)} font-size={TRIP_FONT}>{p.text}</text>
        {#if p.badge}
          <circle class="badge" cx={r(p.box.x + 14)} cy={r(p.box.y + p.box.h / 2)} r={BADGE} />
          <text class="badge-t" x={r(p.box.x + 14)} y={r(p.box.y + p.box.h / 2 + 4)} text-anchor="middle" font-size="11">{p.badge}</text>
        {/if}
      {/each}

      {#if L.drivePlate}
        {@const p = L.drivePlate}
        {@const x = p.box.x + 8 + (p.badge ? 23 : 0)}
        <rect class="n-plate n-plate--car" x={r(p.box.x)} y={r(p.box.y)} width={r(p.box.w)} height={r(p.box.h)} rx="5" />
        <path class="nl n-trip-car" stroke-width="4" d="M{r(x)} {r(p.box.y + 12)}h{SWATCH - 6}" />
        <path class="n-head" d="M{r(x + SWATCH - 9)} {r(p.box.y + 6.5)}v11l9 -5.5z" />
        <text class="t t--num" x={r(x + SWATCH + 6)} y={r(p.box.y + 16.6)} font-size={TRIP_FONT}>{p.text}</text>
        {#if p.badge}
          <circle class="badge" cx={r(p.box.x + 14)} cy={r(p.box.y + 12)} r={BADGE} />
          <text class="badge-t" x={r(p.box.x + 14)} y={r(p.box.y + 16)} text-anchor="middle" font-size="11">{p.badge}</text>
        {/if}
      {/if}

      <!-- Numbered callouts, matching the "What changed" list -->
      {#each L.badges as b, i (i)}
        {#if b.to}
          <path class="n-lead-case" d="M{r(b.at[0])} {r(b.at[1])}L{r(b.to[0])} {r(b.to[1])}" />
          <path class="n-lead" d="M{r(b.at[0])} {r(b.at[1])}L{r(b.to[0])} {r(b.to[1])}" />
        {/if}
        <circle class="badge" cx={r(b.at[0])} cy={r(b.at[1])} r={BADGE} />
        <text class="badge-t" x={r(b.at[0])} y={r(b.at[1] + 4)} text-anchor="middle" font-size="11">{b.n}</text>
      {/each}

      <path class="nl n-span" d="M{r(L.scale.x)} {r(L.scale.y + 5)}v8M{r(L.scale.x)} {r(L.scale.y + 9)}h{r(L.scale.w)}m0 -4v8" />
      <text class="t t--label" x={r(L.scale.x + L.scale.w + 6)} y={r(L.scale.y + 13.2)} font-size={FONT} letter-spacing="0.01em">{L.scale.text}</text>
      <g aria-hidden="true">{@html art.legend}</g>
      {#each L.legend as i (i.key)}
        <text class="t t--label" x={r(i.x + SWATCH + 6)} y={r(i.y + 13.2)} font-size={FONT} letter-spacing="0.01em">{i.text}</text>
      {/each}
    </svg>
  {/if}
</div>
