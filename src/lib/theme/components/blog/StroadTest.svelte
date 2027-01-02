<script lang="ts">
  // The four-part stroad test from /patterns/arterials/stroad/, as questions.
  // Nothing is stored or sent.
  const questions = [
    { ask: 'Is the speed limit 35 mph or more?', how: 'Go by the sign.' },
    { ask: 'Do you have to cross three or more lanes to get to the other side?', how: 'Count every lane for cars, turn lanes too.' },
    { ask: 'Are there more than 20 driveways and side streets in a mile, counting both sides?', how: 'Count a quarter mile on a satellite map. More than 5 there is more than 20 in a mile.' },
    { ask: 'Do the businesses face the road?', how: 'Entrances, signs and parking lots all point at the traffic.' },
  ]
  const answers = $state<(boolean | undefined)[]>([undefined, undefined, undefined, undefined])
  const uid = $props.id()
  const done = $derived(answers.every(a => a !== undefined))
  const yes = $derived(answers.filter(Boolean).length)
  const result = $derived(
    yes === 4
      ? { title: 'Four out of four: it’s a stroad.', text: 'It’s trying to be a road and a street at once. The three ways out are below.' }
      : yes === 3
        ? { title: 'Three out of four: close to one.', text: 'The fixes below still fit. Your one “no” is the thing to protect.' }
        : yes === 2
          ? { title: 'Two out of four: it’s partway there.', text: 'Watch what gets built next. New driveways and an extra lane are how it usually tips over.' }
          : { title: 'It doesn’t look like a stroad.', text: 'It can still be too fast or hard to cross. Those have their own fixes.' },
  )
</script>

<div class="st" data-skim-keep>
  <p class="st__title">Test your road</p>
  {#each questions as q, i (q.ask)}
    <fieldset>
      <legend><span class="st__n" aria-hidden="true">{i + 1}</span>{q.ask}</legend>
      <p class="st__how">{q.how}</p>
      <div class="st__picks">
        {#each [true, false] as value (value)}
          <label><input type="radio" name="{uid}-{i}" checked={answers[i] === value} onchange={() => (answers[i] = value)} autocomplete="off" /><span>{value ? 'Yes' : 'No'}</span></label>
        {/each}
      </div>
    </fieldset>
  {/each}
  <div class="st__result" role="status">
    {#if done}
      <p><strong>{result.title}</strong> {result.text}</p>
    {:else}
      <p>{answers.filter(a => a !== undefined).length} of 4 answered. Four yeses make a stroad.</p>
    {/if}
  </div>
  {#if answers.some(a => a !== undefined)}
    <button type="button" onclick={() => answers.fill(undefined)}>Start over</button>
  {/if}
</div>

<style>
  .st {
    margin: 1.75rem 0;
    padding: 1.35rem 1.5rem 1.5rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: 1rem;
    background: var(--cw-paper-raised);
  }

  .st__title {
    margin: 0 0 0.5rem;
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-xl);
    font-weight: 600;
  }

  fieldset {
    min-width: 0;
    margin: 0;
    padding: 1rem 0 1.1rem 2.6rem;
    border: 0;
    border-bottom: 1px solid var(--cw-hairline);
  }

  legend {
    float: left;
    width: 100%;
    margin-left: -2.6rem;
    padding: 0 0 0 2.6rem;
    box-sizing: content-box;
    position: relative;
    font-weight: 600;
    line-height: 1.45;
  }

  .st__n {
    position: absolute;
    left: 0;
    top: 0;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: 1.75rem;
    height: 1.75rem;
    border: 3px solid var(--cw-ink);
    border-radius: 50%;
    font-size: 0.8125rem;
    font-weight: 700;
  }

  .st__how {
    clear: both;
    margin: 0;
    padding: 0.2rem 0 0.7rem;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .st__picks {
    display: flex;
    gap: 0.5rem;
  }

  .st__picks label {
    position: relative;
  }

  .st__picks input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  .st__picks span {
    display: block;
    min-width: 3.25rem;
    padding: 0.45rem 0.9rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: 2rem;
    font-size: var(--cw-text-sm);
    font-weight: 600;
    text-align: center;
  }

  .st__picks input:checked + span {
    border-color: var(--cw-ink);
    background: var(--cw-ink);
    color: var(--cw-paper);
  }

  .st__picks input:focus-visible + span,
  button:focus-visible {
    outline: 3px solid var(--cw-focus, var(--cw-primary));
    outline-offset: 2px;
  }

  .st__result {
    margin-top: 1.25rem;
    padding: 1rem 1.15rem;
    border-radius: var(--cw-radius-lg);
    background: var(--cw-primary-soft);
  }

  .st__result p {
    margin: 0;
  }

  button {
    margin-top: 0.9rem;
    padding: 0.45rem 0.95rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: 2rem;
    background: none;
    color: var(--cw-ink);
    font: inherit;
    font-size: var(--cw-text-sm);
    font-weight: 600;
    cursor: pointer;
  }

  @media (scripting: none) {
    .st__picks,
    .st__result {
      display: none;
    }
  }
</style>
