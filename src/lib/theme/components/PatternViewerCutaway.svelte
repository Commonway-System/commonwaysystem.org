<script lang="ts">
  import { onMount } from 'svelte'
  import type { Measure } from '$lib/viewer/art'
  import { makeIds, measureText, measureWith } from '$lib/viewer/art'
  import { checkCutaway, compileCutaway } from '$lib/viewer/cutaway/compile'
  import { layoutCutaway } from '$lib/viewer/cutaway/layout'
  import { drawCutaway } from '$lib/viewer/cutaway/scene'
  import type { RendererProps } from '$lib/viewer/types'
  import '../styles/viewer-cutaway.css'

  // Side view: a straight cut through a platform, a shelter, a parklet or a
  // garage, where heights matter. The numbers come from cutaway/compile.ts
  // (feet), the fitting from cutaway/layout.ts (pixels), the art from
  // cutaway/scene.ts; this only draws them. It measures its own box like the
  // cross-section, so words stay the same size on a phone.
  const { entry, units, annotations, changes, expanded, descriptionId, label }: RendererProps = $props()
  const uid = $props.id()

  let box: HTMLDivElement | undefined = $state()
  let svgEl: SVGSVGElement | undefined = $state()
  let w = $state(720)
  let h = $state(405)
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

  const config = $derived(entry.config?.kind === 'cutaway' ? entry.config : undefined)
  $effect(() => {
    if (import.meta.env.DEV && config) {
      for (const problem of checkCutaway(config)) console.warn(`[side view] ${problem}`)
    }
  })

  const g = $derived(config && compileCutaway(config))
  const layoutAt = (width: number, availH: number | null) => g && layoutCutaway({ g, w: width, availH, units, labels: annotations.labels, dimensions: annotations.dimensions, changes, measure })
  const L = $derived(layoutAt(w, expanded ? h : null))
  const art = $derived(g && L ? drawCutaway(makeIds(uid), g, L.view, L.H) : undefined)
  /** What the inset shows: the same cut, or one of its own (`detail.cut`). */
  const inner = $derived(config?.detail?.cut ? compileCutaway({ kind: 'cutaway', ground: config.detail.cut.ground }) : g)
  const close = $derived(inner && L?.inset ? drawCutaway(makeIds(`${uid}-d`), inner, L.inset, L.H) : undefined)
  const A = $derived(L?.ann)

  const tick = (x: number, y: number) => `M ${x - 3.5} ${y + 3.5} L ${x + 3.5} ${y - 3.5} M ${x} ${y - 5} V ${y + 5}`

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
  {#if L && A && art}
    <svg bind:this={svgEl} viewBox="0 0 {w} {L.H}" width={w} height={L.H} role="img" aria-label={label} aria-describedby={descriptionId}>
      <g aria-hidden="true">{@html art.scene}</g>
      {#each L.strips as s, i (i)}
        {@const lean = ((s.slant ?? 0) * (s.x1 - s.x0)) / 2}
        <path class="hl" stroke-linejoin="round" d="M {s.x0} {s.y0 + lean} L {s.x1} {s.y0 - lean} V {s.y1 - lean} L {s.x0} {s.y1 + lean} Z" />
      {/each}
      <g class="art" aria-hidden="true">{@html art.objects}</g>
      <g class="art-plain" aria-hidden="true">{@html art.plain}</g>

      <!-- Names above the line, widths below it, piece by piece -->
      {#if A.stripY !== undefined}
        {@const y1 = L.ay + A.stripY}
        {#each A.edges as ex (ex)}
          <path class="guide" d="M {ex} {L.ay - 3} V {y1 - 5}" />
        {/each}
        <path class="dim" d="M {L.left} {y1} H {L.right}" />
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
              <text class="t t--num" x={l.cx} y={L.ay + A.stripWidthY!} text-anchor="middle" font-size={A.numFont} letter-spacing="0.02em">{l.width}</text>
            {/if}
          {/if}
        {/each}
      {/if}

      <!-- Measured heights and lengths, and the leaders of names -->
      {#each L.lines as l, i (i)}
        <path class="cw-halo" d={l.d} />
        <path class={l.cls} d={l.d} />
      {/each}

      <!-- The round inset: the same scene, closer -->
      {#if L.inset && close}
        {@const n = L.inset}
        <circle class="cw-spot" cx={n.sx} cy={n.sy} r={n.sr} />
        <path class="cw-join" d={n.join} />
        <defs><clipPath id="{uid}-lens"><circle cx={n.cx} cy={n.cy} r={n.r} /></clipPath></defs>
        <circle class="cw-back" cx={n.cx} cy={n.cy} r={n.r} />
        <g clip-path="url(#{uid}-lens)" aria-hidden="true">
          <g>{@html close.scene}</g>
          <g class="art">{@html close.objects}</g>
          <g class="art-plain">{@html close.plain}</g>
        </g>
        <circle class="cw-ring" cx={n.cx} cy={n.cy} r={n.r} />
        {#each L.insetLines as l, i (i)}
          {@const clip = l.cls === 'cw-lead' ? undefined : `url(#${uid}-lens)`}
          <path class="cw-halo" d={l.d} clip-path={clip} />
          <path class={l.cls} d={l.d} clip-path={clip} />
        {/each}
      {/if}

      {#each L.words as t (t.id)}
        {#if t.plate}
          <rect class="cw-plate" x={t.plate.x0} y={t.plate.y0} width={t.plate.x1 - t.plate.x0} height={t.plate.y1 - t.plate.y0} rx="2" />
        {/if}
        {#each t.lines as line, k (k)}
          <text class="t {line.num ? 't--num' : 't--label'}" x={t.x} y={t.y + k * (t.size + 3)} text-anchor={t.anchor} font-size={line.num ? t.size + 0.5 : t.size}>{line.text}</text>
        {/each}
      {/each}

      <!-- Numbered callouts, matching the "What changed" list -->
      {#each L.badges as b, i (i)}
        <circle class="badge" cx={b.x} cy={b.y} r="9.5" />
        <text class="badge-t" x={b.x} y={b.y + 4} text-anchor="middle" font-size="11">{b.n}</text>
      {/each}
    </svg>
  {/if}
</div>
