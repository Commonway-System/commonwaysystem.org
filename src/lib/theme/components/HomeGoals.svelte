<script lang="ts">
  import HomeSection from './HomeSection.svelte'
  import { thumbUrl } from '$lib/thumbs.js'

  interface Goal {
    href: string
    /** A picture from static/diagrams/ (1408x768). Decorative: the card's words say it all. */
    image: string
    title: string
    text: string
    /** Where the card goes, said plainly (shown under the text). */
    cta: string
  }

  interface Props {
    eyebrow?: string
    title: string
    goals: Goal[]
  }

  const { eyebrow, title, goals }: Props = $props()
</script>

<HomeSection {eyebrow} {title}>
  <ul class="hg">
    {#each goals as goal (goal.href)}
      <li>
        <!-- One link per card: title, text and destination read as one name. -->
        <a class="hg__card" href={goal.href}>
          <img
            class="hg__image"
            src={thumbUrl(goal.image, 768)}
            alt=""
            width="1408"
            height="768"
            loading="lazy"
            decoding="async"
          />
          <div class="hg__body">
            <h3 class="hg__title">{goal.title}</h3>
            <span class="hg__text">{goal.text}</span>
            <span class="hg__cta">{goal.cta} <span aria-hidden="true">&rarr;</span></span>
          </div>
        </a>
      </li>
    {/each}
  </ul>
</HomeSection>

<style>
  .hg {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  .hg li {
    margin: 0;
  }

  .hg__card {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    background: var(--hs-card);
    border: 1px solid var(--cw-hairline);
    border-radius: var(--cw-radius-lg);
    color: var(--hs-ink);
    text-decoration: none;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.05);
    transition: transform 0.15s ease, border-color 0.15s ease;
  }

  .hg__card:hover {
    border-color: var(--cw-primary);
    transform: translateY(-2px);
  }

  .hg__image {
    display: block;
    flex: none;
    width: 100%;
    height: auto;
    aspect-ratio: 11 / 6;
    object-fit: cover;
    border-bottom: 1px solid var(--cw-hairline);
  }

  .hg__body {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.3rem;
    padding: 1.1rem 1.4rem 1.3rem;
  }

  .hg__title {
    margin: 0;
    font-family: var(--cw-font-body);
    font-size: 1.0625rem;
    color: var(--hs-ink);
    font-weight: 600;
    line-height: 1.3;
  }

  .hg__text {
    font-size: 0.9375rem;
    line-height: 1.5;
    color: var(--hs-soft);
  }

  .hg__cta {
    margin-top: auto;
    padding-top: 0.4rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--hs-link);
  }

  .hg__card:hover .hg__cta {
    text-decoration: underline;
  }

  @media (prefers-reduced-motion: reduce) {
    .hg__card {
      transition: none;
    }

    .hg__card:hover {
      transform: none;
    }
  }

  @media (max-width: 1000px) {
    .hg {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .hg {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  :global(html[data-view='simple']) .hg {
    grid-template-columns: minmax(0, 1fr);
  }

  /* One wide column: picture beside the words, so six cards stay short. */
  @media (min-width: 641px) {
    :global(html[data-view='simple']) .hg__card {
      flex-direction: row;
    }

    :global(html[data-view='simple']) .hg__image {
      width: 40%;
      height: auto;
      aspect-ratio: auto;
      min-height: 9rem;
      border-bottom: 0;
      border-right: 1px solid var(--cw-hairline);
    }
  }
</style>
