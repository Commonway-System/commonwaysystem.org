<script lang="ts">
  import { onMount } from 'svelte'
  import type { Measure } from '$lib/viewer/art'
  import { makeIds, measureText, measureWith } from '$lib/viewer/art'
  import { BADGE, layoutCorridor, LINE, NAME, PLATE } from '$lib/viewer/corridor/layout'
  import { checkCorridor } from '$lib/viewer/corridor/plan'
  import { drawScene } from '$lib/viewer/junction/draw'
  import { FONT } from '$lib/viewer/junction/labels'
  import type { RendererProps } from '$lib/viewer/types'

  import '../styles/viewer-junction.css'
  import '../styles/viewer-corridor.css'

  // One long road from above, changing as it goes. The arithmetic comes from
  // corridor/plan.ts (feet), the art from corridor/scene.ts, the fitting from
  // corridor/layout.ts (pixels); this only draws them. It measures its own box
  // like the other drawings, so words stay the same size on a phone.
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

  const cfg = $derived(entry.config?.kind === 'corridor' ? entry.config : undefined)
  $effect(() => {
    if (import.meta.env?.DEV && cfg) {
      for (const problem of checkCorridor(cfg)) console.warn(`[corridor] ${problem}`)
    }
  })

  const layoutAt = (width: number, availH: number | null) => cfg && layoutCorridor({ cfg, w: width, availH, units, labels: annotations.labels, dimensions: annotations.dimensions, changes, measure })
  const L = $derived(layoutAt(w, expanded ? h : null))
  const art = $derived(L?.rows.map((f, i) => {
    const mid = f.at((f.row.u0 + f.row.u1) / 2, (f.row.v0 + f.row.v1) / 2)
    const ft = (a: number, b: number): [number, number] => [(a - f.origin[0]) / f.S, (b - f.origin[1]) / f.S]
    return drawScene(f.row.scene, makeIds(`${uid}-${i}`), { w: f.box.w, h: f.box.h, S: f.S, X: x => x, Y: y => y }, ft(mid[0], mid[1]))
  }))
  /** The km/h a stretch gives for this limit, for signs in a metric drawing. */
  const kmhOf = (mph?: number) => cfg?.stretches.find(s => s.speed === mph)?.kmh
  const r = (n: number) => Math.round(n * 10) / 10
  /** In the full view a short drawing sits in the middle; a tall one scrolls. */
  const H = $derived(L ? (expanded ? Math.max(L.H, h) : L.H) : 0)
  const scrolls = $derived(expanded && !!L && L.H > h + 1)

  // Before the browser has measured anything: a linear fit of the natural
  // height against the viewer's width, as the other drawings do.
  const boxHeight = $derived.by(() => {
    if (expanded || !L)
      return undefined
    if (mounted)
      return `${Math.ceil(L.H)}px`
    const wide = layoutAt(720, null)?.H ?? 0
    const narrow = layoutAt(340, null)?.H ?? 0
    const k = (wide - narrow) / 380
    return `calc(${(k * 100).toFixed(3)}cqw + ${(wide - k * 720).toFixed(1)}px)`
  })
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div class="pvx pvc" class:pvx--natural={!expanded} class:pvc--scroll={scrolls} bind:this={box} style:height={boxHeight} tabindex={scrolls ? 0 : undefined} role={scrolls ? 'group' : undefined} aria-label={scrolls ? 'Drawing, scrolls' : undefined}>
  {#if L && art}
    <svg bind:this={svgEl} viewBox="0 {r(-(H - L.H) / 2)} {r(w)} {r(H)}" style:height="{r(H)}px" role="img" aria-label={label} aria-describedby={descriptionId}>
      <defs>
        {#each L.rows as f, i (i)}
          <clipPath id="{uid}-clip-{i}"><rect x={r(f.box.x)} y={r(f.box.y)} width={r(f.box.w)} height={r(f.box.h)} rx="4" /></clipPath>
        {/each}
      </defs>
      {#each L.rows as f, i (i)}
        <g clip-path="url(#{uid}-clip-{i})">
          <rect class="j-lawn" x={r(f.box.x)} y={r(f.box.y)} width={r(f.box.w)} height={r(f.box.h)} />
          <g aria-hidden="true" transform="translate({r(f.origin[0])} {r(f.origin[1])}) scale({Math.round(f.S * 1000) / 1000})">
            {@html art[i]}
            {#each L.lit.filter(q => q.row === i && q.d) as q, j (j)}
              <path class="hl c-hl" d={q.d} />
            {/each}
          </g>
          {#each L.marks as m (m.key)}
            <path class="c-mark-case" d={m.d} />
            <path class="c-mark" d={m.d} />
          {/each}
        </g>
        <rect class="j-frame" x={r(f.box.x + 0.5)} y={r(f.box.y + 0.5)} width={r(f.box.w - 1)} height={r(f.box.h - 1)} rx="4" />
      {/each}

      {#each L.dividers as d, i (i)}
        <path class="c-part" {d} />
      {/each}
      {#each L.folds as f, i (i)}
        <path class="c-fold" d={f.d} />
        <path class="c-fold-head" d={f.head} />
      {/each}
      {#if L.heading}
        <text class="t t--label" x={r(L.heading.x)} y={r(L.heading.y)} font-size={FONT} letter-spacing="0.01em">{L.heading.text}</text>
        <path class="c-arrow" d={L.heading.arrow} />
      {/if}

      {#each L.headers as q (q.key)}
        {#if q.speed}
          <rect class="c-plate" x={r(q.speed.x + 0.75)} y={r(q.speed.y + 0.75)} width={PLATE.w - 1.5} height={PLATE.h - 1.5} rx="4" />
          <text class="c-plate-t" x={r(q.speed.x + PLATE.w / 2)} y={r(q.speed.y + 18.5)} text-anchor="middle" font-size="17">{q.speed.big}</text>
          <text class="c-plate-t" x={r(q.speed.x + PLATE.w / 2)} y={r(q.speed.y + 30)} text-anchor="middle" font-size="11">{q.speed.small}</text>
        {/if}
        <text class="t t--num" font-size={NAME} letter-spacing="0.01em">
          {#each q.name.lines as line, i (i)}<tspan x={r(q.name.x)} y={r(q.name.y + i * LINE)}>{line}{i < q.name.lines.length - 1 ? ' ' : ''}</tspan>{/each}
        </text>
        {#if q.sub.lines.length}
          <text class="t t--label" font-size={FONT} letter-spacing="0.01em">
            {#each q.sub.lines as line, i (i)}<tspan x={r(q.sub.x)} y={r(q.sub.y + i * LINE)}>{line}{i < q.sub.lines.length - 1 ? ' ' : ''}</tspan>{/each}
          </text>
        {/if}
        {#each q.badges as b (b.n)}
          <circle class="badge" cx={r(b.at[0])} cy={r(b.at[1])} r={BADGE} />
          <text class="badge-t" x={r(b.at[0])} y={r(b.at[1] + 4)} text-anchor="middle" font-size="11">{b.n}</text>
        {/each}
      {/each}

      {#each L.dims as d (d.key)}
        <path class="c-dim" d={d.d} />
        <text class="t t--num" x={r(d.x)} y={r(d.y)} text-anchor={d.center ? 'middle' : undefined} font-size={FONT} letter-spacing="0.01em">{d.text}</text>
      {/each}

      <!-- Leaders first, so signs and words sit over them -->
      {#each L.callouts as c (c.key)}
        <path class="j-leader-case" d={c.lead} />
      {/each}
      {#each L.callouts as c (c.key)}
        <path class="j-leader" d={c.lead} />
        {#if c.dot}<circle class="j-dot" cx={r(c.dot[0])} cy={r(c.dot[1])} r="2.75" />{/if}
      {/each}

      {#each L.posts as p (p.sign.id)}
        {@const [x, y] = p.at}
        <path class="j-leader-case" d="M{r(p.foot[0])} {r(p.foot[1])}L{r(x)} {r(y)}" />
        <path class="c-post" d="M{r(p.foot[0])} {r(p.foot[1])}L{r(x)} {r(y)}" />
        <circle class="j-dot" cx={r(p.foot[0])} cy={r(p.foot[1])} r="2.75" />
        {#if p.sign.type === 'speed'}
          <rect class="c-sign" x={r(x - 11.5)} y={r(y - 13)} width="23" height="26" rx="2.5" />
          <text class="c-plate-t" x={r(x)} y={r(y + 4.8)} text-anchor="middle" font-size="13.5">{(units === 'm' && kmhOf(p.sign.mph)) || p.sign.mph}</text>
        {:else if p.sign.type === 'speed-ahead'}
          <path class="c-sign c-sign--ahead" d="M{r(x)} {r(y - 18)}l18 18l-18 18l-18 -18Z" />
          <path class="c-sign-arrow" d="M{r(x)} {r(y - 3.5)}v-9m-3.5 3.5l3.5 -3.5l3.5 3.5" />
          <text class="c-ahead-t" x={r(x)} y={r(y + 9)} text-anchor="middle" font-size="12.5">{p.sign.mph}</text>
        {:else}
          <path class="c-post c-post--town" d="M{r(x - 11)} {r(y + 2)}v12M{r(x + 11)} {r(y + 2)}v12" />
          <rect class="c-sign c-sign--town" x={r(x - 17)} y={r(y - 11)} width="34" height="17" rx="3" />
          <path class="c-sign-lines" d="M{r(x - 11)} {r(y - 5.5)}h22M{r(x - 7)} {r(y + 0.5)}h14" />
        {/if}
      {/each}
      {#each L.marks as m (m.key)}
        {#if m.n}
          <circle class="c-num" cx={r(m.at[0])} cy={r(m.at[1])} r={BADGE} />
          <text class="c-num-t" x={r(m.at[0])} y={r(m.at[1] + 4)} text-anchor="middle" font-size="12">{m.n}</text>
        {/if}
      {/each}

      {#each L.callouts as c (c.key)}
        {@const nx = c.center ? c.x - c.w / 2 + 9.5 : c.x + 9.5}
        {@const tx = c.x + (c.n ? (c.center ? 11.5 : 23) : 0)}
        {#if c.n}
          <circle class="c-num" cx={r(nx)} cy={r(c.y - 4)} r={BADGE} />
          <text class="c-num-t" x={r(nx)} y={r(c.y)} text-anchor="middle" font-size="12">{c.n}</text>
        {/if}
        <text class="t t--label" text-anchor={c.center ? 'middle' : undefined} font-size={FONT} letter-spacing="0.01em">
          {#each c.lines as line, i (i)}<tspan x={r(tx)} y={r(c.y + i * LINE)}>{line}{i < c.lines.length - 1 ? ' ' : ''}</tspan>{/each}
        </text>
      {/each}

      <!-- Numbered callouts, matching the "What changed" list -->
      {#each L.badges as b (b.n)}
        <circle class="badge" cx={r(b.at[0])} cy={r(b.at[1])} r={BADGE} />
        <text class="badge-t" x={r(b.at[0])} y={r(b.at[1] + 4)} text-anchor="middle" font-size="11">{b.n}</text>
      {/each}
    </svg>
  {/if}
</div>
