<script lang="ts">
  // Writes a crosswalk request from a few answers. It all happens in the
  // reader's browser: nothing is stored or sent. Without JavaScript (and in
  // the text-only copy) the letter shows with its [blanks].
  const facts = [
    { key: 'hit', label: 'Someone has been hit or had a close call here', line: 'People have already been hit or nearly hit at this spot. Please include the crash records, and near misses neighbors have reported.' },
    { key: 'kids', label: 'Children cross here', line: 'Children cross here, including on the way to school.' },
    { key: 'older', label: 'Older or disabled people cross here', line: 'Older and disabled people cross here and need more time.' },
    { key: 'bus', label: 'There is a bus stop', line: 'There is a bus stop here, and riders have to cross this street to use it.' },
    { key: 'far', label: 'The next safe crossing is a long walk away', line: 'The nearest safe crossing is far enough away that people cross here anyway.' },
    { key: 'dark', label: 'It is dark at night', line: 'The street lighting here is poor.' },
  ]
  let place = $state('')
  let going = $state('')
  let lanes = $state('')
  let limit = $state('')
  let name = $state('')
  const picked = $state<Record<string, boolean>>({})
  let copied = $state('')

  const letter = $derived([
    `Subject: Request for a safer crossing at ${place.trim() || '[street and nearest corner]'}`,
    '',
    'Hello,',
    '',
    `I’m asking for a safer place to cross ${place.trim() || '[street and nearest corner]'}. People cross here to reach ${going.trim() || '[the school, bus stop, store or park]'}. The street has ${lanes.trim() || '[number]'} lanes to cross and a speed limit of ${limit.trim() || '[number]'} mph.`,
    ...facts.filter(f => picked[f.key]).map(f => `- ${f.line}`).reduce<string[]>((all, l) => [...(all.length ? all : ['']), l], []),
    '',
    'Please do an engineering study of this crossing. Section 3C.02 of the national sign and marking manual (MUTCD, 11th Edition) lists projected numbers of people walking among the things a study should consider. So please count the people who would cross if it were safe, not only the ones who cross today.',
    '',
    'If paint alone isn’t enough here, please say what is: a refuge island, a raised crossing, a beacon, fewer lanes or a lower speed.',
    '',
    'Could you tell me three things?',
    '1. Who decides, and when?',
    '2. Is this street due to be repaved, and could the crossing be part of that work?',
    '3. If the answer is no, what would change it?',
    '',
    'Thank you,',
    name.trim() || '[your name and address]',
  ].join('\n'))

  async function copy() {
    try {
      await navigator.clipboard.writeText(letter)
      copied = 'Copied. Paste it into an email or your city’s 311 form.'
    }
    catch {
      copied = 'Your browser blocked copying. Select the letter and copy it by hand.'
    }
  }
</script>

<div class="lt" data-skim-keep>
  <p class="lt__title">Write your request</p>
  <div class="lt__form">
    <p class="lt__note">This all stays in your browser. Nothing is saved or sent.</p>
    <label>Street and nearest corner<input type="text" bind:value={place} placeholder="Oak Street at 5th Avenue" autocomplete="off" /></label>
    <label>Where people are going<input type="text" bind:value={going} placeholder="the library and the bus stop" autocomplete="off" /></label>
    <div class="lt__pair">
      <label>Lanes to cross<input type="text" inputmode="numeric" bind:value={lanes} autocomplete="off" /></label>
      <label>Speed limit (mph)<input type="text" inputmode="numeric" bind:value={limit} autocomplete="off" /></label>
    </div>
    <fieldset>
      <legend>What’s true here?</legend>
      {#each facts as f (f.key)}
        <label class="lt__check"><input type="checkbox" bind:checked={picked[f.key]} autocomplete="off" /><span>{f.label}</span></label>
      {/each}
    </fieldset>
    <label>Your name and address<input type="text" bind:value={name} autocomplete="off" /></label>
  </div>
  <p class="lt__label">Your letter</p>
  <div class="lt__out">{letter}</div>
  <div class="lt__copy">
    <button type="button" onclick={copy}>Copy the letter</button>
    <span role="status">{copied}</span>
  </div>
</div>

<style>
  .lt {
    margin: 1.75rem 0;
    padding: 1.35rem 1.5rem 1.5rem;
    border: 1px solid var(--cw-hairline-strong);
    border-radius: 1rem;
    background: var(--cw-paper-raised);
  }

  .lt__title {
    margin: 0 0 0.3rem;
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-xl);
    font-weight: 600;
  }

  .lt__note {
    margin: 0 0 1rem;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .lt__form > label,
  .lt__pair label {
    display: block;
    margin-bottom: 0.9rem;
    font-size: var(--cw-text-sm);
    font-weight: 600;
  }

  .lt__pair {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(11rem, 100%), 1fr));
    gap: 0 1rem;
  }

  input[type='text'] {
    display: block;
    box-sizing: border-box;
    width: 100%;
    margin-top: 0.3rem;
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: var(--cw-radius-lg);
    background: var(--cw-paper);
    color: var(--cw-ink);
    font: inherit;
    font-size: 1rem;
    font-weight: 400;
  }

  input::placeholder {
    color: var(--cw-ink-faint);
    opacity: 1;
  }

  fieldset {
    margin: 0 0 0.9rem;
    padding: 0;
    border: 0;
  }

  legend {
    padding: 0;
    margin-bottom: 0.3rem;
    font-size: var(--cw-text-sm);
    font-weight: 600;
  }

  .lt__check {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    min-height: 1.75rem;
    padding: 0.2rem 0;
  }

  .lt__check input {
    flex: none;
    width: 1.2rem;
    height: 1.2rem;
    margin: 0.2rem 0 0;
    accent-color: var(--cw-primary);
  }

  .lt__label {
    margin: 1.25rem 0 0.4rem;
    font-size: var(--cw-text-sm);
    font-weight: 600;
  }

  .lt__out {
    padding: 1.1rem 1.25rem;
    border: 1px solid var(--cw-hairline);
    border-left: 5px solid var(--cw-line-action);
    border-radius: 0 var(--cw-radius-lg) var(--cw-radius-lg) 0;
    background: var(--cw-paper);
    font-size: 0.97rem;
    line-height: 1.6;
    white-space: pre-wrap;
  }

  .lt__copy {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1rem;
    margin-top: 1rem;
    font-size: var(--cw-text-sm);
  }

  button {
    padding: 0.6rem 1.15rem;
    border: 0;
    border-radius: var(--cw-radius-lg);
    background: var(--cw-ink);
    color: var(--cw-paper);
    font: inherit;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
  }

  button:focus-visible,
  input:focus-visible {
    outline: 3px solid var(--cw-focus, var(--cw-primary));
    outline-offset: 2px;
  }

  @media (scripting: none) {
    .lt__form,
    .lt__copy {
      display: none;
    }
  }
</style>
