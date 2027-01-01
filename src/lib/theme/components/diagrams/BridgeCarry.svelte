<script lang="ts">
  // A street seen from above, crossing a river. One choice carries the sidewalks and
  // bike lanes over the bridge, the other ends them. Radio buttons plus CSS.
  const uid = $props.id()

  const options = [
    {
      label: 'Carried across',
      title: 'The same pattern on the bridge',
      text: 'Sidewalks, bike lanes, separation and speed continue across. If the bridge is narrower, the width comes out of travel lanes and shoulders.',
      alt: 'A street seen from above. Its sidewalks, bike lanes and travel lanes all continue across a bridge over a river.',
      carried: true,
    },
    {
      label: 'Stops at the bridge',
      title: 'The route ends or detours',
      text: 'Without room on the bridge, people walking and biking have no way through here.',
      alt: 'A street seen from above. Its travel lanes cross a bridge over a river, but its sidewalks and bike lanes end at each side of the water.',
      carried: false,
    },
  ]

  // top edge, height, name, kind
  const bands = [
    [24, 26, 'Sidewalk', 'walk'],
    [50, 22, 'Bike lane', 'bike'],
    [72, 56, 'Travel lanes', 'road'],
    [128, 22, 'Bike lane', 'bike'],
    [150, 26, 'Sidewalk', 'walk'],
  ] as const
</script>

<figure class="dg">
  <p class="dg__title">Does the street carry on across the bridge?</p>
  <fieldset>
    <legend>Pick one</legend>
    {#each options as option, i (option.label)}
      <label><input type="radio" name="{uid}-b" checked={i === 0} autocomplete="off" /><span>{option.label}</span></label>
    {/each}
  </fieldset>
  {#each options as option (option.label)}
    <div class="dg__panel">
      <svg viewBox="0 0 360 200" role="img" aria-label={option.alt}>
        <path class="water" d="M122 0H238V200H122Z" />
        <text x="180" y="15">River</text>
        <text x="180" y="194">River</text>
        {#each bands as [y, h, name, kind], j (j)}
          {#if option.carried || kind === 'road'}
            <rect class={kind} x="0" {y} width="360" height={h} />
          {:else}
            <rect class={kind} x="0" {y} width="122" height={h} />
            <rect class={kind} x="238" {y} width="122" height={h} />
            <path class="end" d="M121 {y}v{h}M239 {y}v{h}" />
          {/if}
          <text class="on-{kind}" x="61" y={y + h / 2 + 4}>{name}</text>
          {#if !option.carried && kind !== 'road'}
            <text x="180" y={y + h / 2 + 4}>Ends</text>
          {/if}
        {/each}
        {#if option.carried}<path class="rail" d="M122 24H238M122 176H238" />{:else}<path class="rail" d="M122 72H238M122 128H238" />{/if}
        <path class="center" d="M0 100H360" />
      </svg>
      <div class="dg__words">
        <p class="dg__name">{option.title}</p>
        <p class="dg__text">{option.text}</p>
      </div>
    </div>
  {/each}
</figure>

<style>
  .dg { margin: 2rem 0; }
  .dg p { margin: 0; }
  .dg .dg__title {
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-xl);
    font-weight: 600;
    line-height: 1.3;
    margin-bottom: 0.5rem;
  }
  fieldset { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 0 0 0.75rem; padding: 0; border: 0; min-width: 0; }
  legend { padding: 0; margin-bottom: 0.5rem; font-weight: 600; }
  label { position: relative; cursor: pointer; }
  input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
  label > span {
    display: grid;
    place-items: center;
    min-height: 2.5rem;
    padding: 0.35rem 0.9rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: var(--cw-radius-md, 6px);
    background: var(--cw-paper-raised);
    font-weight: 600;
  }
  label:hover > span { border-color: var(--cw-ink); }
  input:checked + span { background: var(--cw-ink); border-color: var(--cw-ink); color: var(--cw-paper); }
  input:focus-visible + span { outline: 3px solid var(--cw-primary); outline-offset: 2px; }

  .dg__panel {
    display: none;
    overflow: hidden;
    background: var(--cw-paper-raised);
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
  }
  .dg:has(label:nth-of-type(1) input:checked) .dg__panel:nth-of-type(1),
  .dg:has(label:nth-of-type(2) input:checked) .dg__panel:nth-of-type(2) { display: block; }
  svg { display: block; width: 100%; max-width: 34rem; height: auto; margin: 0 auto; }
  .dg__words { padding: 0.875rem; }
  .dg__name { font-weight: 700; line-height: 1.35; }
  .dg__text { color: var(--cw-ink-soft); line-height: 1.5; }

  .water { fill: color-mix(in srgb, var(--cw-primary) 22%, var(--cw-paper)); }
  .walk { fill: var(--cw-paper); stroke: var(--cw-ink-faint); }
  .bike { fill: var(--cw-teal); }
  .road { fill: color-mix(in srgb, var(--cw-ink) 16%, var(--cw-paper)); }
  .end { stroke: var(--cw-ink); stroke-width: 4; }
  .rail { stroke: var(--cw-ink); stroke-width: 3; }
  .center { stroke: var(--cw-ink-faint); stroke-width: 2; stroke-dasharray: 10 8; }
  text { fill: var(--cw-ink); font-size: 13px; font-weight: 600; text-anchor: middle; }
  .on-bike { fill: var(--cw-ink-fixed); }
  .on-road { transform: translateY(-14px); }

  @media (forced-colors: active) {
    .water, .walk, .bike, .road { fill: Canvas; stroke: CanvasText; }
    text, .on-bike { fill: CanvasText; }
    input:checked + span { background: Highlight; color: HighlightText; forced-color-adjust: none; }
  }
  @media print {
    .dg__panel { display: block !important; }
  }
</style>
