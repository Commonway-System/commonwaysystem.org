<script lang="ts">
  // Twenty people hit at a chosen speed, and how many die. AAA Foundation
  // (Tefft, 2011): the speeds at which the average risk reaches 10, 25, 50, 75
  // and 90 percent, which is 2, 5, 10, 15 and 18 of 20.
  const steps = [
    { mph: 23, dead: 2, pct: 10 },
    { mph: 32, dead: 5, pct: 25 },
    { mph: 42, dead: 10, pct: 50 },
    { mph: 50, dead: 15, pct: 75 },
    { mph: 58, dead: 18, pct: 90 },
  ]
  let at = $state(0)
  const now = $derived(steps[at])
  const uid = $props.id()
</script>

<figure class="so" data-skim-keep>
  <p class="so__title" id="{uid}-t">Twenty people are hit by a car. How many die?</p>
  <div class="so__live">
    <fieldset>
      <legend>The car is going</legend>
      <div class="so__picks">
        {#each steps as step, i (step.mph)}
          <label><input type="radio" name="{uid}-mph" value={i} checked={i === at} onchange={() => (at = i)} autocomplete="off" /><span>{step.mph} mph</span></label>
        {/each}
      </div>
    </fieldset>
    <div class="so__people" aria-hidden="true">
      {#each { length: 20 } as _, i (i)}
        <svg viewBox="0 0 24 48" class:is-dead={i < now.dead}>
          {#if i < now.dead}
            <circle cx="12" cy="7" r="5" /><path d="M5 14.5h14v17h-3V46H8V31.5H5z" />
          {:else}
            <circle cx="12" cy="7" r="4.2" /><path d="M6 15.5h12v15h-3v14.5H9V30.5H6z" />
          {/if}
        </svg>
      {/each}
    </div>
    <p class="so__result" role="status"><strong>{now.dead} of 20 die</strong> at {now.mph} mph.</p>
  </div>
  <details>
    <summary>All five speeds as a list</summary>
    <ul>
      {#each steps as step (step.mph)}<li>{step.mph} mph: {step.dead} of 20 die ({step.pct} percent)</li>{/each}
    </ul>
  </details>
  <figcaption>Average risk of death for a person walking who is hit by a car or light truck. From reference 2 below.</figcaption>
</figure>

<style>
  .so {
    margin: 1.75rem 0;
    padding: 1.35rem 1.5rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: 1rem;
    background: var(--cw-paper-raised);
  }

  .so__title {
    margin: 0 0 1rem;
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-xl);
    font-weight: 600;
    line-height: 1.3;
  }

  fieldset {
    margin: 0 0 1.25rem;
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: 0.5rem;
    padding: 0;
    font-size: var(--cw-text-sm);
    font-weight: 600;
  }

  .so__picks {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .so__picks label {
    position: relative;
  }

  .so__picks input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  .so__picks span {
    display: block;
    padding: 0.5rem 0.95rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: 2rem;
    font-size: var(--cw-text-sm);
    font-weight: 600;
  }

  .so__picks input:checked + span {
    border-color: var(--cw-ink);
    background: var(--cw-ink);
    color: var(--cw-paper);
  }

  .so__picks input:focus-visible + span {
    outline: 3px solid var(--cw-focus, var(--cw-primary));
    outline-offset: 2px;
  }

  .so__people {
    display: grid;
    grid-template-columns: repeat(10, minmax(0, 2.6rem));
    gap: 0.6rem 0.35rem;
  }

  .so__people svg {
    width: 100%;
    fill: none;
    stroke: var(--cw-primary);
    stroke-width: 1.8;
    stroke-linejoin: round;
  }

  /* Filled in against outlined, so the count never rests on color. */
  .so__people .is-dead {
    fill: var(--cw-danger);
    stroke: none;
  }

  .so__result {
    margin: 1rem 0;
    font-size: var(--cw-text-lg);
  }

  details {
    font-size: var(--cw-text-sm);
  }

  summary {
    min-height: 1.5rem;
    font-weight: 600;
    cursor: pointer;
  }

  details ul {
    margin: 0.5rem 0 0;
  }

  figcaption {
    margin-top: 0.75rem;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  @media (scripting: none) {
    .so__live {
      display: none;
    }
  }
</style>
