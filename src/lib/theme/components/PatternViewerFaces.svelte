<script lang="ts">
  import type { Change, RendererProps } from '$lib/viewer/types'
  import type { Device, FacesConfig, FaceStep } from '$lib/viewer/faces/types'
  import { onMount } from 'svelte'
  import { drawFace } from '$lib/viewer/faces/draw'
  import { stepAt } from '$lib/viewer/faces/step'
  import { checkFaces, deviceName, hasState, stateOf, stateWords, stepHeading, stepSentences } from '$lib/viewer/faces/words'
  import '../styles/viewer-faces.css'

  // Signals, beacons and signs as people on the street see them, a step at a
  // time. Every step is always in the markup; viewer-faces.css hides all but
  // the chosen one where scripts run, so without JS and in print they show in
  // order. Nothing here moves by itself. The model's manual is faces/types.ts.
  const { entry, annotations, changes, descriptionId, label }: RendererProps = $props()
  const uid = $props.id()

  const config = $derived(entry.config?.kind === 'faces' ? entry.config : undefined)
  $effect(() => {
    if (import.meta.env.DEV && config) {
      for (const problem of checkFaces(config)) console.warn(`[faces] ${problem}`)
    }
  })

  let live = $state(false)
  onMount(() => {
    live = true
  })

  const count = $derived(config?.steps.length ?? 0)
  const current = $derived(Math.min($stepAt[descriptionId] ?? 0, Math.max(0, count - 1)))
  let said = $state('')

  function go(i: number) {
    if (!config || i < 0 || i >= count || i === current)
      return
    stepAt.update(all => ({ ...all, [descriptionId]: i }))
    const head = stepHeading(config, i)
    said = `${head}. ${stepSentences(config, i)}`
  }

  // Another version or choice is read out by the viewer itself, so what was
  // said about a step of the last one is cleared.
  $effect(() => {
    void entry
    said = ''
  })

  const badges = (mark: string[]): Change[] => changes.filter(c => c.marks.some(m => mark.includes(m)))
  const words = (d: Device, step: FaceStep) => hasState(d) ? stateWords(d, stateOf(d, step)) : ''
  const oneStep = (c: FacesConfig) => c.steps.length < 2
</script>

<div class="pvx pvf" class:pvf--live={live} role="group" aria-label={label} aria-describedby={descriptionId}>
  {#if config}
    {#if !oneStep(config)}
      <div class="pvf__nav" role="group" aria-label="Steps">
        <button type="button" class="pvf__btn" aria-disabled={current === 0} onclick={() => go(current - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg><span class="pvf__word">Previous</span>
        </button>
        {#each config.steps as step, i (step.id)}
          <button type="button" class="pvf__btn pvf__btn--n" aria-current={i === current ? 'step' : undefined} onclick={() => go(i)}><span class="pvf__word">Step&nbsp;</span>{i + 1}</button>
        {/each}
        <button type="button" class="pvf__btn" aria-disabled={current === count - 1} onclick={() => go(current + 1)}>
          <span class="pvf__word">Next</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    {/if}
    {#each config.steps as step, i (step.id)}
      {@const head = stepHeading(config, i)}
      {@const fresh = badges([`step:${step.id}`])}
      <div class="pvf__step" class:pvf__step--on={i === current} role="group" aria-labelledby={head ? `${uid}-s${i}` : undefined}>
        {#if head}
          <p class="pvf__head" id="{uid}-s{i}">{head}{#each fresh as c (c.n)}<span class="pvf__badge" aria-hidden="true">{c.n}</span>{/each}</p>
        {/if}
        <div class="pvf__faces">
          {#each config.faces as face (face.id)}
            {@const art = drawFace(face, step)}
            {@const marks = badges([`face:${face.id}`, `face:${face.id}@${step.id}`])}
            <div class="pvf__face" class:pvf__face--wide={config.faces.length > 1 && art.w > 180} class:pvf__face--changed={marks.length || fresh.length}>
              <p class="pvf__who">{face.who}{#each marks as c (c.n)}<span class="pvf__badge" aria-hidden="true">{c.n}</span>{/each}</p>
              <div class="pvf__art">
                <svg viewBox="-1 -1 {art.w + 2} {art.h + 2}" width={art.w + 2} height={art.h + 2} aria-hidden="true">{@html art.art}</svg>
              </div>
              <ul class="pvf__says">
                {#each face.shows as d (d.id)}
                  {#if hasState(d)}
                    <li>{#if annotations.labels}<span class="pvf__name">{deviceName(d)}</span>{' '}{/if}<strong>{words(d, step)}</strong></li>
                  {:else}
                    <li class:cw-sr-only={!annotations.labels}>{deviceName(d)}</li>
                  {/if}
                {/each}
              </ul>
              {#if face.note}<p class="pvf__note">{face.note}</p>{/if}
            </div>
          {/each}
        </div>
        <p class="pvf__means">{step.means}</p>
      </div>
    {/each}
    <p class="cw-sr-only" aria-live="polite">{said}</p>
  {/if}
</div>
