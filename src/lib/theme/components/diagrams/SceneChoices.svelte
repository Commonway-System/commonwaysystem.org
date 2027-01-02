<script lang="ts">
  import { thumbUrl } from '$lib/thumbs.js'
  import type { SceneData } from '$lib/data/guide-diagrams/types'

  // The picture that opens a Guide page: one scene and three things in it that
  // a reader can pick, each marked on the thing that shows it. Radio buttons
  // plus CSS, like Diagram.svelte's "pick", so it works without JavaScript and
  // every answer is in the HTML. Data: `opening` in the page's guide-diagrams file.
  const { data }: { data: SceneData } = $props()
  const uid = $props.id()

  // Marks, pins and tags use the picture's own pixels.
  const VIEW = { w: 1408, h: 710 }
  const at = ([x, y]: [number, number]) => `left: ${(x / VIEW.w) * 100}%; top: ${(y / VIEW.h) * 100}%`
</script>

<figure class="sc">
  <div class="sc__scene">
    <img
      src={data.image}
      srcset={`${thumbUrl(data.image, 768)} 768w, ${thumbUrl(data.image, 1280)} 1280w`}
      sizes="(min-width: 50rem) 46rem, calc(100vw - 3rem)"
      alt={data.alt}
      width="1408"
      height="710"
      fetchpriority="high"
      decoding="async"
    />
    <svg viewBox="0 0 {VIEW.w} {VIEW.h}" aria-hidden="true" focusable="false">
      {#each data.choices as choice, i (choice.label)}
        <g class="sc__mark" data-n={i + 1}>
          {#each choice.marks as d (d)}<path class="sc__edge" {d} />{/each}
          {#each choice.marks as d (d)}<path class="sc__line" {d} />{/each}
        </g>
      {/each}
    </svg>
    <!-- Pressing a marker picks its choice. Keyboard and screen reader users have the buttons below. -->
    <div aria-hidden="true" data-pagefind-ignore="all">
      {#each data.choices as choice, i (choice.label)}
        <label class="sc__pin" data-n={i + 1} for="{uid}-{i}" style={at(choice.pin)}>{i + 1}</label>
        <span class="sc__tag" data-n={i + 1} style={at(choice.tagAt)}>{choice.tag}</span>
      {/each}
    </div>
  </div>

  <fieldset class="sc__pick">
    <legend class:cw-sr-only={!data.showPrompt}>{data.prompt}</legend>
    {#each data.choices as choice, i (choice.label)}
      <div class="sc__option">
        <input type="radio" id="{uid}-{i}" name="{uid}-choice" value={i} checked={i === 0} autocomplete="off" aria-labelledby="{uid}-{i}-l" />
        <label for="{uid}-{i}"><span class="sc__num" aria-hidden="true">{i + 1}</span><span id="{uid}-{i}-l">{choice.label}</span></label>
      </div>
    {/each}
  </fieldset>

  <div class="sc__answers">
    {#each data.choices as choice, i (choice.label)}
      <p class="sc__answer" data-n={i + 1}><strong>{choice.title}</strong> {choice.text} <a href={choice.href}>{choice.link}</a></p>
    {/each}
  </div>
</figure>

<style>
  .sc {
    container-type: inline-size;
    margin: 0 0 1.5rem;
  }

  /* Keep the picture and its buttons on the first screen. */
  :global(.cw-content p:has(+ .sc)) {
    margin-bottom: 0.9rem;
  }

  /* A plain opening sentence, not the italic line under the title. */
  :global(.cw-content p:has(+ .sc):not(:has(> em:only-child))) {
    margin-top: -0.75rem;
  }

  .sc__scene {
    position: relative;
    overflow: hidden;
    border-radius: var(--cw-radius-lg);
  }

  .sc__scene img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 0;
  }

  .sc__scene svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  /* The picture looks the same in both themes, so its marks use fixed colors. */
  .sc__mark path {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .sc__mark .sc__edge {
    stroke: var(--cw-ink-fixed);
    stroke-width: 13;
  }

  .sc__mark .sc__line {
    stroke: var(--cw-paper-fixed);
    stroke-width: 6.5;
  }

  .sc__pin,
  .sc__tag {
    position: absolute;
    translate: -50% -50%;
    background: var(--cw-ink-fixed);
    color: var(--cw-paper-fixed);
    font-weight: 600;
  }

  .sc__pin {
    display: grid;
    place-items: center;
    /* Capped: the picture doesn't grow with Text size, so bigger markers would cover the child. */
    width: min(1.75rem, 28px);
    height: min(1.75rem, 28px);
    border: 2px solid var(--cw-paper-fixed);
    border-radius: 50%;
    font-size: min(0.875rem, 14px);
    line-height: 1;
    cursor: pointer;
  }

  /* On a phone the tags would cover the marks; the answer says the same thing. */
  .sc__tag {
    display: none;
    padding: 0.3rem 0.55rem;
    border-radius: var(--cw-radius-md, 6px);
    font-size: 0.8125rem;
    line-height: 1.2;
    white-space: nowrap;
    pointer-events: none;
  }

  .sc__pick {
    display: grid;
    gap: 0.4rem;
    min-width: 0;
    margin: 0.7rem 0;
    padding: 0;
    border: 0;
  }

  .sc__pick legend:not(:global(.cw-sr-only)) {
    padding: 0;
    margin-bottom: 0.4rem;
    font-weight: 600;
  }

  .sc__option {
    position: relative;
  }

  .sc__option input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  .sc__option label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    height: 100%;
    min-height: 2.5rem;
    padding: 0.35rem 0.75rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: var(--cw-radius-md, 6px);
    background: var(--cw-paper-raised);
    font-weight: 600;
    line-height: 1.25;
  }

  .sc__option:hover label {
    border-color: var(--cw-ink);
  }

  .sc__option input:checked + label {
    background: var(--cw-ink);
    border-color: var(--cw-ink);
    color: var(--cw-paper);
  }

  .sc__option input:focus-visible + label {
    outline: 3px solid var(--cw-primary);
    outline-offset: 2px;
  }

  .sc__num {
    font-variant-numeric: tabular-nums;
  }

  /* All answers share one cell, so the page doesn't jump between them. */
  .sc__answers {
    display: grid;
  }

  .sc .sc__answer {
    grid-area: 1 / 1;
    margin: 0;
    font-size: 1rem;
    line-height: 1.5;
    visibility: hidden;
  }

  .sc:has(.sc__option:nth-of-type(1) input:checked) .sc__answer[data-n='1'],
  .sc:has(.sc__option:nth-of-type(2) input:checked) .sc__answer[data-n='2'],
  .sc:has(.sc__option:nth-of-type(3) input:checked) .sc__answer[data-n='3'] {
    visibility: visible;
  }

  .sc:has(.sc__option:nth-of-type(1) input:checked) .sc__mark[data-n='1'] .sc__line,
  .sc:has(.sc__option:nth-of-type(2) input:checked) .sc__mark[data-n='2'] .sc__line,
  .sc:has(.sc__option:nth-of-type(3) input:checked) .sc__mark[data-n='3'] .sc__line {
    stroke: #4ddbc4;
    stroke-width: 8.5;
  }

  .sc:has(.sc__option:nth-of-type(1) input:checked) .sc__pin[data-n='1'],
  .sc:has(.sc__option:nth-of-type(2) input:checked) .sc__pin[data-n='2'],
  .sc:has(.sc__option:nth-of-type(3) input:checked) .sc__pin[data-n='3'] {
    background: #4ddbc4;
    color: var(--cw-ink-fixed);
    border-color: var(--cw-ink-fixed);
  }

  @container (min-width: 34rem) {
    .sc__pin {
      width: min(2rem, 32px);
      height: min(2rem, 32px);
      font-size: min(1rem, 16px);
    }

    .sc__pick {
      grid-template-columns: repeat(3, auto);
    }

    .sc:has(.sc__option:nth-of-type(1) input:checked) .sc__tag[data-n='1'],
    .sc:has(.sc__option:nth-of-type(2) input:checked) .sc__tag[data-n='2'],
    .sc:has(.sc__option:nth-of-type(3) input:checked) .sc__tag[data-n='3'] {
      display: block;
    }
  }

  @media (forced-colors: active) {
    .sc__scene {
      forced-color-adjust: none;
    }

    .sc__option input:checked + label {
      background: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }
  }

  @media print {
    .sc__answers {
      display: block;
    }

    .sc .sc__answer {
      margin-bottom: 0.5rem;
      visibility: visible;
    }
  }
</style>
