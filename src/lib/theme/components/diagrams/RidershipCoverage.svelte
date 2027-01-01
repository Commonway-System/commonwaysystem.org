<script lang="ts">
  // An invented town with the same budget spent two ways. Radio buttons plus CSS,
  // like Diagram.svelte's "pick", so it works without JavaScript.
  const uid = $props.id()

  // Homes: served by each choice (r = ridership, c = coverage).
  const central = [52, 82, 112, 142, 172, 202, 232, 262, 292].flatMap(x => [{ x, y: 104 }, { x, y: 134 }])
  const outer = [[40, 30], [62, 30], [40, 52], [288, 28], [310, 28], [310, 50], [46, 196], [68, 196], [46, 218], [276, 204], [298, 204], [298, 182]].map(([x, y]) => ({ x, y }))

  const options = [
    { key: 'ridership', label: 'Ridership', title: 'Buses go where the most people are, and run often', text: 'More people ride, but some places get nothing.' },
    { key: 'coverage', label: 'Coverage', title: 'Buses spread out so everyone is near a stop', text: 'Nobody is left out, but every bus is infrequent and fewer people ride.' },
  ]
</script>

<figure class="dg rc">
  <p class="rc__title">One budget, two maps</p>
  <fieldset>
    <legend>Pick what the buses are for</legend>
    {#each options as o, i (o.key)}
      <label><input type="radio" name="{uid}-rc" value={o.key} checked={i === 0} autocomplete="off" /><span>{o.label}</span></label>
    {/each}
  </fieldset>
  {#each options as o (o.key)}
    <div class="rc__panel rc__panel--{o.key}">
      <svg viewBox="0 0 360 250" role="img" aria-label={o.key === 'ridership'
        ? 'Map of a town. One frequent bus line runs along the busy middle street. The homes in four outer corners have no bus.'
        : 'Map of a town. Infrequent bus lines reach all four outer corners as well as the middle street.'}>
        <path class="rc__road" d="M14 120H346M51 30V218M299 28V204" />
        {#if o.key === 'ridership'}
          <path class="rc__often" d="M30 120H330" />
        {:else}
          <path class="rc__seldom" d="M30 120H330M51 30V218M299 28V204" />
        {/if}
        {#each central as h (`${h.x}-${h.y}`)}<path class="rc__home is-served" d="M{h.x - 7} {h.y + 7}v-9l7-6 7 6v9z" />{/each}
        {#each outer as h (`${h.x}-${h.y}`)}<path class="rc__home" class:is-served={o.key === 'coverage'} d="M{h.x - 7} {h.y + 7}v-9l7-6 7 6v9z" />{/each}
        {#if o.key === 'ridership'}
          {#each [52, 112, 172, 232, 292] as x (x)}<circle class="rc__stop" cx={x} cy="120" r="6" />{/each}
        {:else}
          {#each [[51, 41], [51, 120], [51, 207], [172, 120], [299, 39], [299, 120], [299, 193]] as [x, y] (`${x}-${y}`)}<circle class="rc__stop" cx={x} cy={y} r="6" />{/each}
        {/if}
      </svg>
      <ul class="rc__key">
        <li><span class="rc__swatch" class:is-seldom={o.key === 'coverage'} aria-hidden="true"></span>{o.key === 'ridership' ? 'Thick solid line: a bus that comes often' : 'Thin dashed line: a bus that comes seldom'}</li>
        <li><span class="rc__box is-served" aria-hidden="true"></span>Solid home: near a stop</li>
        {#if o.key === 'ridership'}<li><span class="rc__box" aria-hidden="true"></span>Outlined home: no bus</li>{/if}
      </ul>
      <p class="rc__name">{o.title}</p>
      <p class="rc__text">{o.text}</p>
    </div>
  {/each}
  <figcaption>An invented town, to show the idea. It is not a real place.</figcaption>
</figure>

<style>
  .rc { margin: 2rem 0; }
  .rc p, .rc ul { margin: 0; padding: 0; }
  .rc__title { font-family: var(--cw-font-display); font-size: var(--cw-text-xl); font-weight: 600; line-height: 1.3; }
  .rc fieldset { display: flex; flex-wrap: wrap; gap: 0.5rem; min-width: 0; margin: 0.5rem 0 0.75rem; padding: 0; border: 0; }
  .rc legend { padding: 0; margin-bottom: 0.5rem; font-weight: 600; }
  .rc label { position: relative; cursor: pointer; }
  .rc input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
  .rc label span { display: block; min-height: 2.5rem; padding: 0.5rem 1rem; border: 1px solid var(--cw-ink-faint); border-radius: var(--cw-radius-md, 6px); background: var(--cw-paper-raised); font-weight: 600; }
  .rc label:hover span { border-color: var(--cw-ink); }
  .rc input:checked + span { background: var(--cw-ink); border-color: var(--cw-ink); color: var(--cw-paper); }
  .rc input:focus-visible + span { outline: 3px solid var(--cw-primary); outline-offset: 2px; }
  .rc__panel { display: none; padding: 0.875rem; background: var(--cw-paper-raised); border: 1px solid var(--cw-hairline); border-radius: var(--cw-radius-lg); }
  .rc:has(input[value='ridership']:checked) .rc__panel--ridership,
  .rc:has(input[value='coverage']:checked) .rc__panel--coverage { display: block; }
  svg { display: block; width: 100%; max-width: 32rem; height: auto; margin: 0 auto 0.5rem; }
  .rc__road { fill: none; stroke: var(--cw-hairline); stroke-width: 10; stroke-linecap: round; }
  .rc__often { fill: none; stroke: var(--cw-primary); stroke-width: 8; stroke-linecap: round; }
  .rc__seldom { fill: none; stroke: var(--cw-primary); stroke-width: 3; stroke-dasharray: 8 6; }
  .rc__stop { fill: var(--cw-paper); stroke: var(--cw-ink); stroke-width: 2; }
  .rc__home { fill: var(--cw-paper-raised); stroke: var(--cw-ink); stroke-width: 1.5; }
  .rc__home.is-served { fill: var(--cw-ink); }
  .rc .rc__key { display: flex; flex-wrap: wrap; gap: 0.25rem 1.25rem; list-style: none; font-size: var(--cw-text-sm); margin-bottom: 0.75rem; }
  .rc__key li { display: flex; align-items: center; gap: 0.4rem; margin: 0; }
  .rc__swatch { width: 1.75rem; border-top: 6px solid var(--cw-primary); }
  .rc__swatch.is-seldom { border-top: 3px dashed var(--cw-primary); }
  .rc__box { width: 0.8rem; height: 0.8rem; border: 2px solid var(--cw-ink); }
  .rc__box.is-served { background: var(--cw-ink); }
  .rc__name { font-weight: 700; line-height: 1.35; }
  .rc__text { color: var(--cw-ink-soft); line-height: 1.5; }
  figcaption { margin-top: 0.6rem; font-size: var(--cw-text-sm); color: var(--cw-ink-soft); }
  @media (forced-colors: active) {
    .rc__swatch, .rc__box.is-served { forced-color-adjust: none; border-color: CanvasText; }
    .rc__box.is-served { background: CanvasText; }
    .rc input:checked + span { background: Highlight; color: HighlightText; forced-color-adjust: none; }
  }
  @media print { .rc__panel { display: block !important; } }
</style>
