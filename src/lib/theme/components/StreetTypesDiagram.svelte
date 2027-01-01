<script lang="ts">
  import { thumbUrl } from '$lib/thumbs.js'

  // The Street Types diagram: the four classes, side by side on the same four
  // questions. The words and numbers are real text, so they can be searched,
  // resized and corrected; only the street scenes are pictures. Every figure
  // here comes from the Default page of its class. When one of those pages
  // changes a figure, change it here too.
  interface Fact { label: string, level: number, value: string, detail: string }
  interface StreetClass { key: string, name: string, job: string, alt: string, facts: Fact[] }

  const classes: StreetClass[] = [
    {
      key: 'freeway',
      name: 'Freeway',
      job: 'Pure movement. Long, fast trips between cities, reached only by ramps.',
      alt: 'A divided highway crossing open country, with a fence-like barrier in its grass median.',
      facts: [
        { label: 'Speed', level: 4, value: 'Fastest', detail: 'Set by state and federal rules' },
        { label: 'Traffic', level: 4, value: 'Highest', detail: 'No Commonway limit' },
        { label: 'Driveways', level: 0, value: 'Never', detail: 'Ramps only' },
        { label: 'Kept apart from cars', level: 4, value: 'Fully', detail: 'People cross over or under it' },
      ],
    },
    {
      key: 'arterial',
      name: 'Arterial',
      job: 'Mostly movement. Carries traffic across town, not to the driveways along the way.',
      alt: 'A street with one lane each way, a planted median where an adult and child wait halfway across, and a bike lane behind planting on each side.',
      facts: [
        { label: 'Speed', level: 3, value: '30 to 55 mph', detail: 'Slower where more people live' },
        { label: 'Traffic', level: 3, value: 'Up to about 20,000 a day', detail: 'With one lane each way' },
        { label: 'Driveways', level: 0, value: 'None', detail: 'Use side streets instead' },
        { label: 'Kept apart from cars', level: 3, value: 'Yes', detail: 'Sidewalks and protected bike lanes' },
      ],
    },
    {
      key: 'collector',
      name: 'Collector',
      job: 'A middle step. Gathers traffic from Local streets and feeds it onto bigger roads.',
      alt: 'A two-lane street of shops. A planted strip separates the cars from a bike lane, which runs beside a wide sidewalk.',
      facts: [
        { label: 'Speed', level: 2, value: '30 mph', detail: '20 downtown' },
        { label: 'Traffic', level: 2, value: '1,500 to 6,000 a day', detail: 'Vehicles, both ways' },
        { label: 'Driveways', level: 1, value: 'Few', detail: 'One per block face, shared if possible' },
        { label: 'Kept apart from cars', level: 3, value: 'Yes', detail: 'Sidewalks and protected bike lanes' },
      ],
    },
    {
      key: 'local',
      name: 'Local street',
      job: 'All access. Getting to a home or a nearby shop is the whole point.',
      alt: 'A narrow street of houses and trees. An adult and child cross on a raised crosswalk while a person bikes in the roadway.',
      facts: [
        { label: 'Speed', level: 1, value: '20 mph or less', detail: '10 where people share the street' },
        { label: 'Traffic', level: 1, value: 'Up to 2,000 a day', detail: 'Up to 6,000 on a Main Street' },
        { label: 'Driveways', level: 4, value: 'Yes', detail: 'The sidewalk stays flat across them' },
        { label: 'Kept apart from cars', level: 1, value: 'Partly', detail: 'Sidewalks, but bikes share the road' },
      ],
    },
  ]
</script>

<figure class="std">
  <p class="std__title">The four classes of street</p>
  <p class="std__end"><span aria-hidden="true">▲</span> More movement</p>
  <ul class="std__list">
    {#each classes as c (c.key)}
      <li class="std__row std__row--{c.key}">
        <img
          src={`/diagrams/street-types-${c.key}.jpg`}
          srcset={`${thumbUrl(`/diagrams/street-types-${c.key}.jpg`, 768)} 768w, ${thumbUrl(`/diagrams/street-types-${c.key}.jpg`, 1280)} 1280w`}
          sizes="(min-width: 42rem) 15rem, calc(100vw - 4rem)"
          alt={c.alt}
          width="1408"
          height="768"
          decoding="async"
        />
        <div class="std__head">
          <p class="std__name">{c.name}</p>
          <p class="std__job">{c.job}</p>
        </div>
        <dl class="std__facts">
          {#each c.facts as f (f.label)}
            <div>
              <dt>{f.label}</dt>
              <dd>
                <span class="std__pips" aria-hidden="true">
                  {#each [1, 2, 3, 4] as n (n)}<i class:on={n <= f.level}></i>{/each}
                </span>
                <strong>{f.value}</strong>
                <span class="std__detail">{f.detail}</span>
              </dd>
            </div>
          {/each}
        </dl>
      </li>
    {/each}
  </ul>
  <p class="std__end"><span aria-hidden="true">▼</span> More access</p>
  <figcaption>Typical figures for each class. Some patterns differ, and their pages say so. Scenes colored with Gemini from the Commonway System's own drawings.</figcaption>
</figure>

<style>
  .std {
    container-type: inline-size;
    margin: 0 0 2rem;
  }

  .std p {
    margin: 0;
  }

  .std .std__title {
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-2xl);
    font-weight: 600;
    line-height: 1.25;
    text-align: center;
    margin-bottom: 0.75rem;
  }

  .std__end {
    font-size: var(--cw-text-sm);
    font-weight: 600;
    color: var(--cw-ink-soft);
  }

  .std .std__list {
    list-style: none;
    margin: 0.5rem 0;
    padding: 0;
    display: grid;
    gap: 0.75rem;
  }

  .std .std__row {
    --std-color: var(--cw-local-core);
    display: grid;
    gap: 0.875rem 1.125rem;
    margin: 0;
    padding: 0.875rem;
    background: var(--cw-paper-raised);
    border: 1px solid var(--cw-hairline);
    border-left: 6px solid var(--std-color);
    border-radius: var(--cw-radius-lg);
  }

  .std .std__row--collector { --std-color: var(--cw-collector-core); }
  .std .std__row--arterial { --std-color: var(--cw-arterial-core); }
  .std .std__row--freeway { --std-color: var(--cw-freeway-core); }

  .std__row img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: var(--cw-radius-md, 6px);
  }

  .std__name {
    font-family: var(--cw-font-display);
    font-size: var(--cw-text-xl);
    font-weight: 600;
    line-height: 1.3;
  }

  .std__job {
    color: var(--cw-ink-soft);
  }

  .std__facts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.875rem;
    margin: 0;
    padding-top: 0.75rem;
    border-top: 1px solid var(--cw-hairline);
  }

  .std__facts dt {
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .std__facts dd {
    margin: 0;
    line-height: 1.35;
  }

  .std__facts strong,
  .std__detail {
    display: block;
  }

  .std__detail {
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  .std__pips {
    display: flex;
    gap: 3px;
    margin: 0.3rem 0 0.35rem;
  }

  .std__pips i {
    width: 1rem;
    height: 0.5rem;
    border: 1px solid var(--cw-ink-faint);
    border-radius: 2px;
  }

  .std__pips i.on {
    background: var(--cw-ink-soft);
    border-color: var(--cw-ink-soft);
  }

  figcaption {
    margin-top: 0.75rem;
    font-size: var(--cw-text-sm);
    color: var(--cw-ink-soft);
  }

  @container (min-width: 36rem) {
    .std .std__row {
      grid-template-columns: 15rem 1fr;
      align-items: center;
    }

    .std__facts {
      grid-column: 1 / -1;
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  @media (forced-colors: active) {
    .std__pips i.on {
      background: CanvasText;
      forced-color-adjust: none;
    }
  }
</style>
