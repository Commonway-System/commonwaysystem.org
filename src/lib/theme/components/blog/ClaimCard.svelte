<script lang="ts">
  import type { Snippet } from 'svelte'

  // A claim you can answer before you open it. `ask` labels the claim ("You
  // may hear", "The page said") and `reply` the answer. A native <details>,
  // so it works without JavaScript and every answer is in the page.
  const { ask, claim, reply, children }: { ask: string, claim: string, reply: string, children?: Snippet } = $props()
</script>

<details class="cc" data-skim-keep>
  <summary>
    <span class="cc__ask">{ask}</span>
    <span class="cc__claim">{claim}</span>
  </summary>
  <div class="cc__reply">
    <p class="cc__label">{reply}</p>
    {@render children?.()}
  </div>
</details>

<style>
  .cc {
    margin: 0 0 0.9rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: 1rem;
    background: var(--cw-paper-raised);
  }

  .cc summary {
    display: block;
    position: relative;
    padding: 1rem 3.25rem 1.05rem 1.25rem;
    border-radius: 1rem;
    cursor: pointer;
    list-style: none;
  }

  .cc summary::-webkit-details-marker {
    display: none;
  }

  .cc summary::after {
    content: '+';
    position: absolute;
    right: 1.1rem;
    top: 50%;
    translate: 0 -50%;
    display: grid;
    place-items: center;
    width: 1.6rem;
    height: 1.6rem;
    border: 2px solid var(--cw-primary);
    border-radius: 50%;
    color: var(--cw-primary);
    font-weight: 700;
    line-height: 1;
  }

  .cc[open] summary::after {
    content: '\2212';
  }

  .cc summary:focus-visible {
    outline: 3px solid var(--cw-focus, var(--cw-primary));
    outline-offset: 2px;
  }

  .cc__ask,
  .cc__label {
    display: block;
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--cw-ink-soft);
  }

  .cc__claim {
    display: block;
    margin-top: 0.2rem;
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-lg);
    font-weight: 600;
    line-height: 1.35;
  }

  .cc__reply {
    margin: 0 1.25rem;
    padding: 0.9rem 0 0.1rem;
    border-top: 1px solid var(--cw-hairline);
  }

  .cc__reply .cc__label {
    margin: 0 0 0.25rem;
    color: var(--cw-primary);
  }
</style>
