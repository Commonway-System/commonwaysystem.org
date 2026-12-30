<script lang="ts">
  import { onMount } from 'svelte'
  import type { Measure } from '$lib/viewer/art'
  import { makeIds, measureText, measureWith } from '$lib/viewer/art'
  import { measureProfile } from '$lib/viewer/profile/compile'
  import { layoutProfile } from '$lib/viewer/profile/layout'
  import { drawProfile } from '$lib/viewer/profile/scene'
  import type { RendererProps } from '$lib/viewer/types'
  import '../styles/viewer-profile.css'

  // Side view along a walking and biking path that goes under or over a
  // road, tracks or water. The numbers come from profile/compile.ts (feet),
  // the fitting from profile/layout.ts (pixels), the art from
  // profile/scene.ts; this only draws them. It measures its own box like the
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

  const g = $derived(entry.config?.kind === 'profile' ? measureProfile(entry.config) : undefined)
  const natural = $derived(!expanded)
  const layoutAt = (width: number, availH: number | null) => g && layoutProfile({ g, w: width, availH, units, labels: annotations.labels, dimensions: annotations.dimensions, changes, measure })
  const L = $derived(layoutAt(w, natural ? null : h))
  const art = $derived(g && L ? drawProfile(makeIds(uid), g, L) : undefined)

  // Before the browser has measured anything: a linear fit of the natural
  // height against the viewer's width, as the cross-section does.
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
</script>

<div class="pvx" class:pvx--natural={natural} bind:this={box} style:height={boxHeight}>
  {#if L && art}
    <svg bind:this={svgEl} viewBox="0 0 {w} {L.H}" width={w} height={L.H} role="img" aria-label={label} aria-describedby={descriptionId}>
      <g aria-hidden="true">{@html art.scene}</g>
      {#each L.strips as s, i (i)}
        <rect class="hl" x={s.x} y={s.y} width={s.w} height={s.h} rx="3" />
      {/each}
      <g class="art" aria-hidden="true">{@html art.objects}</g>
      <g class="art-plain" aria-hidden="true">{@html art.plain}</g>
      <g aria-hidden="true">{@html art.front}</g>

      {#each L.lines as l, i (i)}
        <path class={l.cls} d={l.d} />
      {/each}
      <!-- Numbered callouts, matching the "What changed" list -->
      {#each L.badges as b, i (i)}
        {#if b.ring}
          <circle class="hl-ring" cx={b.tx} cy={b.ty} r="9" />
        {/if}
        <path class="leader" d="M {b.x} {b.y + 9} L {b.tx} {b.ring ? b.ty - 9 : b.ty}" />
      {/each}

      {#each L.labels as t (t.id)}
        {#if t.plate}
          <rect class="pf-plate" x={t.plate.x} y={t.plate.y} width={t.plate.w} height={t.plate.h} rx="2" />
        {/if}
        <text class={t.cls} x={t.x} y={t.y} text-anchor={t.anchor} font-size={t.size} font-weight={t.cls === 't-soft' ? 600 : undefined} letter-spacing="{t.tracking}em">{t.text}</text>
      {/each}

      {#each L.badges as b, i (i)}
        <circle class="badge" cx={b.x} cy={b.y} r="9.5" />
        <text class="badge-t" x={b.x} y={b.y + 4} text-anchor="middle" font-size="11">{b.n}</text>
      {/each}
    </svg>
  {/if}
</div>
