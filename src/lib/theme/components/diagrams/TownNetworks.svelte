<script lang="ts">
  // An invented town for /guide/hoofdnet-plusnet/: one street grid, and radio
  // buttons (plus CSS) that switch which network is drawn on it.
  const uid = $props.id()

  const views = [
    { id: 'walk', label: 'Walking', title: 'A walking network', text: 'Main Street, the way to the station and the way to school. Every street is still open to people walking; these are the ones that get extra care.', routes: ['M60 130H300', 'M220 130V215', 'M140 55V130'] },
    { id: 'bike', label: 'Biking', title: 'A biking network', text: 'School Street, and Main Street as far as the station turn. The route runs from end to end, not just where a street has room.', routes: ['M140 55V215', 'M60 130H220'] },
    { id: 'bus', label: 'Transit', title: 'A transit network', text: 'The bus runs the length of Main Street, then down East Road.', routes: ['M60 130H300V215'] },
    { id: 'car', label: 'Cars', title: 'A driving network', text: 'South Road, East Road and West Road. Cars get a best network too.', routes: ['M60 55V215H300V55'] },
  ]
  const overlaps = [
    { d: 'M60 130H300', x: 180, y: 130, name: 'Main Street', who: 'walking and transit all the way, biking on part of it' },
    { d: 'M140 55V130', x: 140, y: 92, name: 'School Street', who: 'walking and biking' },
    { d: 'M300 130V215', x: 300, y: 172, name: 'East Road', who: 'transit and driving' },
  ]
</script>

<figure class="dg">
  <p class="dg__title">One invented town, four networks</p>
  <fieldset>
    <legend>Pick a map</legend>
    <div class="dg__options">
      {#each [...views, { id: 'all', label: 'Where they collide' }] as view, i (view.id)}
        <label><input type="radio" name="{uid}-net" value={view.id} checked={i === 0} autocomplete="off" /><span>{view.label}</span></label>
      {/each}
    </div>
  </fieldset>

  <svg viewBox="0 0 360 260" role="img" aria-label="Street map of an invented town. Main Street runs across the middle, lined with shops. School Street leads north to a school. A station sits south, and a park west. The panel below says which streets are highlighted.">
    <g class="streets">
      <path d="M20 55H340M20 130H340M20 215H340M60 20V245M140 20V245M220 20V245M300 20V245" />
    </g>
    {#each views as view (view.id)}
      <g class="net net--{view.id}">
        {#each view.routes as d (d)}
          <path class="route" {d} />
          {#if view.id === 'bus'}<path class="centre" {d} />{/if}
        {/each}
      </g>
    {/each}
    <g class="net net--all">
      {#each overlaps as o (o.name)}<path class="route" d={o.d} />{/each}
      {#each overlaps as o, i (o.name)}
        <circle cx={o.x} cy={o.y} r="11" />
        <text class="num" x={o.x} y={o.y + 4.5}>{i + 1}</text>
      {/each}
    </g>
    <g class="places">
      {#each [['School', 140, 35], ['Park', 25, 92], ['Shops', 100, 108], ['Shops', 260, 152], ['Station', 220, 237], ['Homes', 260, 92], ['Homes', 100, 176]] as [name, x, y], i (i)}
        <text {x} {y}>{name}</text>
      {/each}
      <text class="street" x="292" y="122">Main St.</text>
    </g>
  </svg>

  <div class="panels">
    {#each views as view (view.id)}
      <div class="panel panel--{view.id}">
        <p class="name">{view.title}</p>
        <p>{view.text}</p>
      </div>
    {/each}
    <div class="panel panel--all">
      <p class="name">Streets on two or more networks</p>
      <ol>
        {#each overlaps as o (o.name)}<li><strong>{o.name}:</strong> {o.who}.</li>{/each}
      </ol>
      <p>For each: fit both safely, move one to a parallel street that is just as direct, lower the speed and volume so they can share, or decide who waits and say why.</p>
    </div>
  </div>
  <figcaption>An invented example, not a real town.</figcaption>
</figure>

<style>
  .dg {
    margin: 2rem 0;
  }

  .dg p,
  .dg ol {
    margin: 0;
  }

  .dg .dg__title {
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-xl);
    font-weight: 600;
    line-height: 1.3;
    margin-bottom: 0.5rem;
  }

  fieldset {
    min-width: 0;
    margin: 0 0 0.75rem;
    padding: 0;
    border: 0;
  }

  legend {
    padding: 0;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }

  .dg__options {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  label {
    position: relative;
    cursor: pointer;
  }

  input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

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

  label:hover > span {
    border-color: var(--cw-ink);
  }

  input:checked + span {
    background: var(--cw-ink);
    border-color: var(--cw-ink);
    color: var(--cw-paper);
  }

  input:focus-visible + span {
    outline: 3px solid var(--cw-primary);
    outline-offset: 2px;
  }

  svg {
    display: block;
    width: 100%;
    max-width: 34rem;
    height: auto;
    margin: 0 auto 0.75rem;
    background: var(--cw-paper-raised);
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
  }

  path {
    fill: none;
  }

  .streets path {
    stroke: var(--cw-hairline);
    stroke-width: 12;
  }

  .net .route {
    stroke: var(--cw-primary);
    stroke-width: 8;
    stroke-linejoin: round;
  }

  .net--walk .route {
    stroke-dasharray: 0.1 13;
    stroke-linecap: round;
  }

  .net--bike .route {
    stroke-dasharray: 14 6;
  }

  .net--bus .route {
    stroke-width: 11;
  }

  .net--bus .centre {
    stroke: var(--cw-paper-raised);
    stroke-width: 3;
  }

  circle {
    fill: var(--cw-ink);
  }

  text {
    fill: var(--cw-ink);
    font-size: 13px;
    font-weight: 600;
    text-anchor: middle;
    paint-order: stroke;
    stroke: var(--cw-paper-raised);
    stroke-width: 4px;
  }

  text.street {
    text-anchor: end;
    font-style: italic;
  }

  text.num {
    fill: var(--cw-paper);
    stroke: none;
  }

  .panel {
    display: none;
    padding: 0.875rem;
    background: var(--cw-paper-raised);
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
  }

  .name {
    font-weight: 700;
  }

  .dg .panel ol {
    padding-left: 1.4rem;
    margin: 0.35rem 0;
  }

  .net {
    display: none;
  }

  .dg:has(input[value='walk']:checked) :is(.net--walk, .panel--walk),
  .dg:has(input[value='bike']:checked) :is(.net--bike, .panel--bike),
  .dg:has(input[value='bus']:checked) :is(.net--bus, .panel--bus),
  .dg:has(input[value='car']:checked) :is(.net--car, .panel--car),
  .dg:has(input[value='all']:checked) :is(.net--all, .panel--all) {
    display: block;
  }

  figcaption {
    margin-top: 0.6rem;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  @media (forced-colors: active) {
    .net .route {
      stroke: Highlight;
    }

    input:checked + span {
      background: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }
  }

  @media print {
    .panel {
      display: block;
    }
  }
</style>
