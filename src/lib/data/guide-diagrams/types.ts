// The shapes a Guide diagram can take, drawn by Diagram.svelte.
// Each page's diagrams live in src/lib/data/guide-diagrams/<page>.ts.
// Words and numbers must already be on the page, with their citation there.

export interface DiagramItem {
  /** A few words, shown in bold. Unique within one diagram. */
  title: string
  /** One or two short, plain sentences. */
  text?: string
  points?: string[]
  /** A scene from static/diagrams/, made by scripts/color-scene.mjs, tab-scenes.mjs or part-shots.mjs. */
  image?: string
  /** What the scene shows. Needed whenever there is an image. */
  alt?: string
  /** Site link on the title. */
  href?: string
}

export interface DiagramBar {
  label: string
  /** Sets the bar's length. */
  value: number
  /** The number as readers see it, with its unit. */
  display: string
  note?: string
  /** The bar the chart is about. */
  strong?: boolean
}

export interface DiagramOption extends DiagramItem {
  /** The button's words. Unique within one diagram. */
  label: string
  /** Every answer has a picture that shows its point before the words are read. */
  image: string
  alt: string
  bars?: DiagramBar[]
}

interface Base { title: string, intro?: string, caption?: string }

export type DiagramData = Base & (
  /** Cards side by side: a picture grid, or a comparison with two items and `wide`. */
  | { kind: 'grid', items: DiagramItem[], wide?: boolean }
  /** Numbered steps with arrows. `loop` is the line that says it starts again. */
  | { kind: 'steps', items: DiagramItem[], loop?: string }
  /** Cards in order along a line, from one end to the other. */
  | { kind: 'scale', from: string, to: string, items: DiagramItem[] }
  /** A bar chart. Bars start at zero; `max` fixes the full length. */
  | { kind: 'bars', bars: DiagramBar[], max?: number }
  /**
   * Interactive: press a button, see its answer. 2 to 9 options. `matrix` lays
   * the buttons out as a grid, row by row, so options must number rows x cols.
   * `max` keeps one scale across every option's bars.
   */
  | { kind: 'pick', prompt: string, options: DiagramOption[], start?: number, max?: number, matrix?: { across: string, cols: string[], rows: string[] } }
)
