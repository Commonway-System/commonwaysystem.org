<script lang="ts">
  import us from '$lib/data/agencies/maps/us.js'
  import type { ExceptionCase } from '$lib/data/guide-diagrams/jurisdiction-variants'

  // "Which one is you?": radio buttons plus CSS, so it works without
  // JavaScript and every answer is in the HTML. The outlines are the Road
  // Agency Directory's. Highlighted places are darker, heavily outlined,
  // labeled, and named in text. Up to ten cases (see the style rules).
  const { cases }: { cases: ExceptionCase[] } = $props()
  const uid = $props.id()

  const classesOf = (code: string) => cases.flatMap((c, i) => c.regions.includes(code) ? [`c${i}`] : []).join(' ')
</script>

<figure class="dg em">
  <p class="em__title">Which one is you?</p>
  <fieldset class="em__pick">
    <legend>Choose a case</legend>
    <div class="em__options">
      {#each cases as item, i (item.label)}
        <label>
          <input type="radio" name="{uid}-case" value={i} checked={i === 0} autocomplete="off" />
          <span>{item.label}</span>
        </label>
      {/each}
    </div>
  </fieldset>
  <svg viewBox={us.viewBox.join(' ')} role="img" aria-label="Map of the United States and its territories. The places for the chosen case are highlighted and named in the text below it.">
    {#each us.regions as r (r.code)}
      <g class="em__region {classesOf(r.code)}">
        {#if r.inset}
          <rect class="em__inset" x={r.inset.x} y={r.inset.y} width={r.inset.w} height={r.inset.h} rx="6" />
          <text class="em__inset-name" x={r.label[0]} y={r.label[1]}>{r.abbr}</text>
        {/if}
        <path d={r.d} class="em__shape" />
        {#if r.callout}
          <g class="em__extra">
            <line class="em__leader" x1={r.callout.from[0]} y1={r.callout.from[1]} x2={r.callout.x} y2={r.callout.y + r.callout.h / 2} />
            <rect class="em__shape" x={r.callout.x} y={r.callout.y} width={r.callout.w} height={r.callout.h} rx="4" />
          </g>
        {/if}
        {#if !r.inset}
          <text class="em__label em__extra" x={r.label[0]} y={r.label[1]}>{r.abbr}</text>
        {/if}
      </g>
    {/each}
  </svg>
  <div class="em__panels">
    {#each cases as item (item.label)}
      <div class="em__panel">
        <p class="em__name">{item.title}</p>
        <p><strong>Highlighted:</strong> {item.where}</p>
        <p><strong>For your request:</strong> {item.ask}</p>
      </div>
    {/each}
  </div>
  <figcaption>Outlines: U.S. Census Bureau cartographic boundary files, via us-atlas. Alaska, Hawaii and the territories are not to scale or position.</figcaption>
</figure>

<style>
  .em {
    margin: 2rem 0;
  }

  .em p {
    margin: 0;
  }

  .em .em__title {
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-xl);
    font-weight: 600;
    line-height: 1.3;
    margin-bottom: 0.5rem;
  }

  .em__pick {
    min-width: 0;
    margin: 0 0 0.75rem;
    padding: 0;
    border: 0;
  }

  .em__pick legend {
    padding: 0;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }

  .em__options {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .em__options label {
    position: relative;
    cursor: pointer;
  }

  .em__options input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  .em__options label > span {
    display: grid;
    place-items: center;
    height: 100%;
    min-height: 2.5rem;
    padding: 0.35rem 0.9rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: var(--cw-radius-md, 6px);
    background: var(--cw-paper-raised);
    font-weight: 600;
    line-height: 1.25;
    text-align: center;
  }

  .em__options label:hover > span {
    border-color: var(--cw-ink);
  }

  .em__options input:checked + span {
    background: var(--cw-ink);
    border-color: var(--cw-ink);
    color: var(--cw-paper);
  }

  .em__options input:focus-visible + span {
    outline: 3px solid var(--cw-primary);
    outline-offset: 2px;
  }

  .em svg {
    display: block;
    width: 100%;
    height: auto;
  }

  .em__shape {
    fill: var(--cw-map-0);
    stroke: var(--cw-ink-faint);
    stroke-width: 0.75;
    stroke-linejoin: round;
  }

  .em__inset {
    fill: var(--cw-paper-raised);
    stroke: var(--cw-ink-faint);
    stroke-width: 1;
  }

  .em__leader {
    stroke: var(--cw-ink);
    stroke-width: 1.5;
  }

  .em__label,
  .em__inset-name {
    fill: var(--cw-ink);
    stroke: var(--cw-paper);
    stroke-width: 4px;
    paint-order: stroke;
    font-family: var(--cw-font-body);
    font-size: 20px;
    font-weight: 700;
  }

  .em__label {
    text-anchor: middle;
    dominant-baseline: central;
  }

  .em__inset-name {
    font-size: 16px;
  }

  .em__extra,
  .em__panel {
    display: none;
  }

  .em:has(input[value='0']:checked) :global(.c0 .em__shape),
  .em:has(input[value='1']:checked) :global(.c1 .em__shape),
  .em:has(input[value='2']:checked) :global(.c2 .em__shape),
  .em:has(input[value='3']:checked) :global(.c3 .em__shape),
  .em:has(input[value='4']:checked) :global(.c4 .em__shape),
  .em:has(input[value='5']:checked) :global(.c5 .em__shape),
  .em:has(input[value='6']:checked) :global(.c6 .em__shape),
  .em:has(input[value='7']:checked) :global(.c7 .em__shape),
  .em:has(input[value='8']:checked) :global(.c8 .em__shape),
  .em:has(input[value='9']:checked) :global(.c9 .em__shape) {
    fill: var(--cw-primary);
    stroke: var(--cw-ink);
    stroke-width: 2.5;
  }

  .em:has(input[value='0']:checked) :global(.c0 .em__extra),
  .em:has(input[value='1']:checked) :global(.c1 .em__extra),
  .em:has(input[value='2']:checked) :global(.c2 .em__extra),
  .em:has(input[value='3']:checked) :global(.c3 .em__extra),
  .em:has(input[value='4']:checked) :global(.c4 .em__extra),
  .em:has(input[value='5']:checked) :global(.c5 .em__extra),
  .em:has(input[value='6']:checked) :global(.c6 .em__extra),
  .em:has(input[value='7']:checked) :global(.c7 .em__extra),
  .em:has(input[value='8']:checked) :global(.c8 .em__extra),
  .em:has(input[value='9']:checked) :global(.c9 .em__extra) {
    display: inline;
  }

  .em:has(input[value='0']:checked) .em__panel:nth-child(1),
  .em:has(input[value='1']:checked) .em__panel:nth-child(2),
  .em:has(input[value='2']:checked) .em__panel:nth-child(3),
  .em:has(input[value='3']:checked) .em__panel:nth-child(4),
  .em:has(input[value='4']:checked) .em__panel:nth-child(5),
  .em:has(input[value='5']:checked) .em__panel:nth-child(6),
  .em:has(input[value='6']:checked) .em__panel:nth-child(7),
  .em:has(input[value='7']:checked) .em__panel:nth-child(8),
  .em:has(input[value='8']:checked) .em__panel:nth-child(9),
  .em:has(input[value='9']:checked) .em__panel:nth-child(10) {
    display: block;
  }

  .em__panel {
    margin-top: 0.75rem;
    padding: 0.875rem;
    background: var(--cw-paper-raised);
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
  }

  .em .em__name {
    font-weight: 700;
  }

  figcaption {
    margin-top: 0.6rem;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  @media (forced-colors: active) {
    .em__options input:checked + span {
      background: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }
  }

  @media print {
    .em__panel {
      display: block !important;
    }
  }
</style>
