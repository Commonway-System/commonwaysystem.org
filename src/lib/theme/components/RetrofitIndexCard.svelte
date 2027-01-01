<script lang="ts">
  import PatternIndexCard from './PatternIndexCard.svelte'

  interface Props {
    href: string
    /** e.g. "RFT-CDR-01" */
    id: string
    title: string
    scale: 'corridor' | 'intersection' | 'network'
    /** Override for the picture; normally omitted, as on PatternIndexCard. */
    image?: string
  }

  const { href, id, title, scale, image }: Props = $props()
</script>

<!-- The Pattern Index card in the colors of the scale's Pattern peer, never
     with a status. The Retrofit Index itself uses IndexGroup. -->
<PatternIndexCard {href} {id} {title} {image} classification={scale === 'intersection' ? 'intersections' : scale} />
