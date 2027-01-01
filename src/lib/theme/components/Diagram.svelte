<script lang="ts">
  import { thumbUrl } from '$lib/thumbs.js'
  import type { DiagramBar, DiagramData, DiagramItem } from '$lib/data/guide-diagrams/types'

  // One component for every Guide diagram. The data lives beside the page in
  // src/lib/data/guide-diagrams/<page>.ts; the shapes are described in types.ts.
  // The "pick" shape is radio buttons plus CSS, so it works without JavaScript,
  // and every answer is in the HTML for search, the text pages and AI readers.
  const { data }: { data: DiagramData } = $props()
  const uid = $props.id()

  const maxOf = (bars: DiagramBar[], max?: number) => max ?? Math.max(...bars.map(b => b.value))
</script>

{#snippet picture(item: DiagramItem, sizes: string)}
  {#if item.image}
    <img
      src={item.image}
      srcset={`${thumbUrl(item.image, 768)} 768w, ${thumbUrl(item.image, 1280)} 1280w`}
      {sizes}
      alt={item.alt ?? ''}
      width="1408"
      height="768"
      loading="lazy"
      decoding="async"
    />
  {/if}
{/snippet}

{#snippet words(item: DiagramItem)}
  <p class="dg__name">{#if item.href}<a href={item.href}>{item.title}</a>{:else}{item.title}{/if}</p>
  {#if item.text}<p class="dg__text">{item.text}</p>{/if}
  {#if item.points}<ul class="dg__points">{#each item.points as point (point)}<li>{point}</li>{/each}</ul>{/if}
{/snippet}

{#snippet chart(bars: DiagramBar[], max?: number)}
  <ul class="dg__bars">
    {#each bars as bar (bar.label)}
      <li>
        <span class="dg__bar-label">{bar.label}</span>
        <span class="dg__track" aria-hidden="true"><span class="dg__fill" class:is-strong={bar.strong} style:width={`${(bar.value / maxOf(bars, max)) * 100}%`}></span></span>
        <strong>{bar.display}</strong>
        {#if bar.note}<span class="dg__note">{bar.note}</span>{/if}
      </li>
    {/each}
  </ul>
{/snippet}

<figure class="dg dg--{data.kind}">
  <p class="dg__title" id="{uid}-t">{data.title}</p>
  {#if data.intro}<p class="dg__intro">{data.intro}</p>{/if}

  {#if data.kind === 'grid'}
    <ul class="dg__grid" style:--dg-min={data.wide ? '17rem' : '12.5rem'}>
      {#each data.items as item (item.title)}
        <li class="dg__card">{@render picture(item, '(min-width: 50rem) 23rem, calc(100vw - 3rem)')}<div class="dg__words">{@render words(item)}</div></li>
      {/each}
    </ul>
  {:else if data.kind === 'steps'}
    <ol class="dg__steps" class:is-loop={data.loop}>
      {#each data.items as item, i (item.title)}
        <li class="dg__card">
          {@render picture(item, '(min-width: 50rem) 15rem, calc(100vw - 3rem)')}
          <div class="dg__words"><span class="dg__num" aria-hidden="true">{i + 1}</span>{@render words(item)}</div>
        </li>
      {/each}
    </ol>
    {#if data.loop}<p class="dg__loop"><span aria-hidden="true">↻</span> {data.loop}</p>{/if}
  {:else if data.kind === 'scale'}
    <div class="dg__ends"><span><span aria-hidden="true">◀</span> {data.from}</span><span>{data.to} <span aria-hidden="true">▶</span></span></div>
    <div class="dg__line" aria-hidden="true"></div>
    <ol class="dg__grid dg__grid--scale" style:--dg-min="7.75rem">
      {#each data.items as item (item.title)}
        <li class="dg__card">{@render picture(item, '(min-width: 50rem) 15rem, calc(100vw - 3rem)')}<div class="dg__words">{@render words(item)}</div></li>
      {/each}
    </ol>
  {:else if data.kind === 'bars'}
    {@render chart(data.bars, data.max)}
  {:else if data.kind === 'pick'}
    <fieldset class="dg__pick">
      <legend>{data.prompt}</legend>
      {#if data.matrix}
        <p class="dg__axis">{data.matrix.across}</p>
        <div class="dg__cols" aria-hidden="true" style:--dg-cols={data.matrix.cols.length}><span></span>{#each data.matrix.cols as col (col)}<span>{col}</span>{/each}</div>
      {/if}
      <div class="dg__options" class:is-matrix={data.matrix} style:--dg-cols={data.matrix?.cols.length}>
        {#each data.options as option, i (option.label)}
          {@const cols = data.matrix?.cols.length ?? 1}
          <label data-row={data.matrix && i % cols === 0 ? data.matrix.rows[i / cols] : undefined}>
            <input type="radio" name="{uid}-pick" value={i} checked={i === (data.start ?? 0)} autocomplete="off" aria-label={data.matrix ? `${data.matrix.rows[Math.floor(i / cols)]}, ${data.matrix.cols[i % cols]}: ${option.label}` : undefined} />
            <span>{option.label}</span>
          </label>
        {/each}
      </div>
    </fieldset>
    <div class="dg__panels">
      {#each data.options as option (option.label)}
        <div class="dg__card dg__panel" class:has-image={option.image}>
          {@render picture(option, '(min-width: 50rem) 22rem, calc(100vw - 3rem)')}
          <div class="dg__words">
            {@render words(option)}
            {#if option.bars}{@render chart(option.bars, data.max)}{/if}
          </div>
        </div>
      {/each}
    </div>
  {/if}

  {#if data.caption}<figcaption>{data.caption}</figcaption>{/if}
</figure>

<style>
  .dg {
    container-type: inline-size;
    margin: 2rem 0;
  }

  .dg p,
  .dg ul,
  .dg ol {
    margin: 0;
    padding: 0;
  }

  .dg ul,
  .dg ol {
    list-style: none;
  }

  .dg .dg__title {
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-xl);
    font-weight: 600;
    line-height: 1.3;
    margin-bottom: 0.5rem;
  }

  .dg .dg__intro {
    color: var(--cw-ink-soft);
    margin-bottom: 0.75rem;
  }

  .dg .dg__card {
    display: flex;
    flex-direction: column;
    margin: 0;
    overflow: hidden;
    background: var(--cw-paper-raised);
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
  }

  .dg img {
    display: block;
    width: 100%;
    height: auto;
  }

  .dg__words {
    position: relative;
    padding: 0.875rem;
  }

  .dg__name {
    font-weight: 700;
    line-height: 1.35;
  }

  .dg__text {
    color: var(--cw-ink-soft);
    line-height: 1.5;
  }

  .dg .dg__points {
    list-style: disc;
    padding-left: 1.2rem;
    margin-top: 0.4rem;
  }

  .dg .dg__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--dg-min)), 1fr));
    gap: 0.75rem;
  }

  /* Steps: one column with a line down the side, side by side when wide. */
  .dg .dg__steps {
    display: grid;
    gap: 1.75rem;
  }

  .dg .dg__steps > li {
    position: relative;
    overflow: visible;
  }

  .dg .dg__steps img {
    border-radius: var(--cw-radius-lg) var(--cw-radius-lg) 0 0;
  }

  .dg .dg__steps > li:not(:last-child)::after {
    content: '↓' / '';
    position: absolute;
    bottom: -1.7rem;
    left: 50%;
    translate: -50% 0;
    font-size: 1.25rem;
    line-height: 1.6rem;
    color: var(--cw-ink-soft);
  }

  .dg__num {
    display: inline-grid;
    place-items: center;
    width: 1.75rem;
    height: 1.75rem;
    margin-bottom: 0.35rem;
    border-radius: 50%;
    background: var(--cw-teal);
    color: var(--cw-ink-fixed);
    font-weight: 700;
  }

  .dg .dg__loop {
    margin-top: 0.75rem;
    text-align: center;
    font-weight: 600;
  }

  .dg__ends {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    font-size: var(--cw-text-sm);
    font-weight: 600;
  }

  .dg__line {
    height: 0.5rem;
    margin: 0.35rem 0 0.75rem;
    border-radius: 1rem;
    background: var(--cw-teal);
  }

  .dg .dg__bars {
    display: grid;
    gap: 0.75rem;
  }

  .dg .dg__bars li {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.15rem 0.75rem;
    margin: 0;
  }

  .dg__track {
    grid-row: 2;
    grid-column: 1 / -1;
    height: 1.1rem;
    border-radius: 3px;
    background: var(--cw-hairline);
  }

  .dg__fill {
    display: block;
    height: 100%;
    min-width: 3px;
    border-radius: 3px;
    background: var(--cw-ink-faint);
  }

  .dg__fill.is-strong {
    background: var(--cw-primary);
  }

  .dg__note {
    grid-column: 1 / -1;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .dg--bars .dg__bars {
    padding: 1rem;
    background: var(--cw-paper-raised);
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
  }

  .dg__panel .dg__bars {
    margin-top: 0.75rem;
  }

  .dg__pick {
    min-width: 0;
    margin: 0 0 0.75rem;
    padding: 0;
    border: 0;
  }

  .dg__pick legend {
    padding: 0;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }

  .dg__options {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .dg__options label {
    position: relative;
    cursor: pointer;
  }

  .dg__options input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  .dg__options label > span {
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

  .dg__options label:hover > span {
    border-color: var(--cw-ink);
  }

  .dg__options input:checked + span {
    background: var(--cw-ink);
    border-color: var(--cw-ink);
    color: var(--cw-paper);
  }

  .dg__options input:focus-visible + span {
    outline: 3px solid var(--cw-primary);
    outline-offset: 2px;
  }

  .dg__axis {
    text-align: center;
    font-size: var(--cw-text-sm);
    font-weight: 600;
  }

  .dg__cols,
  .dg__options.is-matrix {
    display: grid;
    grid-template-columns: repeat(var(--dg-cols), minmax(0, 1fr));
    gap: 0.5rem;
  }

  .dg__cols {
    margin-bottom: 0.25rem;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
    text-align: center;
  }

  .dg__cols > span:first-child {
    display: none;
  }

  .dg__options.is-matrix label {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
  }

  .dg__options.is-matrix label > span {
    flex: 1;
    min-height: 3.25rem;
    padding: 0.35rem;
    hyphens: auto;
  }

  /* The row's name sits above its first button, on its own line. */
  .dg__options.is-matrix label::before {
    content: '\00a0' / '';
    font-size: var(--cw-text-sm);
  }

  .dg__options.is-matrix label[data-row]::before {
    content: attr(data-row) / '';
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
    white-space: nowrap;
  }

  /* One answer at a time, chosen by the checked radio button. */
  .dg__panel {
    display: none !important;
  }

  .dg:has(.dg__options label:nth-child(1) input:checked) .dg__panel:nth-child(1),
  .dg:has(.dg__options label:nth-child(2) input:checked) .dg__panel:nth-child(2),
  .dg:has(.dg__options label:nth-child(3) input:checked) .dg__panel:nth-child(3),
  .dg:has(.dg__options label:nth-child(4) input:checked) .dg__panel:nth-child(4),
  .dg:has(.dg__options label:nth-child(5) input:checked) .dg__panel:nth-child(5),
  .dg:has(.dg__options label:nth-child(6) input:checked) .dg__panel:nth-child(6),
  .dg:has(.dg__options label:nth-child(7) input:checked) .dg__panel:nth-child(7),
  .dg:has(.dg__options label:nth-child(8) input:checked) .dg__panel:nth-child(8),
  .dg:has(.dg__options label:nth-child(9) input:checked) .dg__panel:nth-child(9) {
    display: flex !important;
  }

  figcaption {
    margin-top: 0.6rem;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  @container (min-width: 36rem) {
    .dg .dg__steps {
      grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
    }

    .dg .dg__steps > li:not(:last-child)::after {
      content: '→' / '';
      bottom: auto;
      top: 50%;
      left: auto;
      right: -1.6rem;
      translate: 0 -50%;
    }

    .dg .dg__panel.has-image {
      flex-direction: row;
      align-items: center;
    }

    .dg .dg__panel.has-image > img {
      width: 48%;
      align-self: stretch;
      object-fit: cover;
    }

    /* A screenshot of a page (scripts/part-shots.mjs) is shown whole, so its words aren't cut off. */
    .dg .dg__panel.has-image > img[src*='/part-'] {
      align-self: center;
      height: auto;
    }

    .dg .dg__panel > .dg__words {
      flex: 1;
    }
  }

  @media (forced-colors: active) {
    .dg__fill,
    .dg__line {
      background: CanvasText;
      forced-color-adjust: none;
    }

    .dg__options input:checked + span {
      background: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }
  }

  @media print {
    .dg__panel {
      display: flex !important;
    }
  }
</style>
