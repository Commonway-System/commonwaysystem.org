import type { DiagramData } from './types'

export const parts: DiagramData = {
  kind: 'pick',
  title: 'The parts of a pattern page',
  prompt: 'Pick a part to see what it tells you',
  options: [
    { label: 'ID card', title: 'The Pattern ID card', image: '/diagrams/part-pattern-id.jpg', alt: 'Screenshot: the green card at the top of the Default Collector page, with the ID COL-DEF-01 and a Recommended badge.', text: 'Opens each pattern with its ID, title, classification, status and a one-sentence summary. The header\u2019s color matches the group.', href: '/guide/pattern-ids/' },
    { label: 'Viewer', title: 'The Pattern viewer', image: '/diagrams/part-pattern-viewer.jpg', alt: 'Screenshot: the Pattern viewer showing a street cut across, with its parts labeled.', text: 'Drawings you can change: a cross-section, a top-down slice, and layers from the federal or state minimum up to the Commonway System\u2019s own answer.' },
    { label: 'Density', title: 'Density tier chips', image: '/diagrams/part-pattern-density.jpg', alt: 'Screenshot: three density tier chips that read Suburban, Urban and Core.', text: 'A small chip showing which density tiers a piece of guidance applies to, such as Suburban, Urban or Core.', href: '/guide/density-tiers/' },
    { label: 'Speed', title: 'The Speed & Modal Hierarchy card', image: '/diagrams/part-pattern-speed.jpg', alt: 'Screenshot: the Speed and modal hierarchy card, with 30 and 35 mph signs above a row of modes.', text: 'Section A shows the design speed and speed limit. Section B ranks the modes from left to right, with \u201c>\u201d for outranks and \u201c=\u201d for tied.', href: '/guide/design-speed/' },
    { label: 'Callouts', title: 'Admonitions', image: '/diagrams/part-pattern-callouts.jpg', alt: 'Screenshot: a note and a tip, each in its own colored box.', text: 'Five kinds of callout: note, tip, caution, avoid and unsourced. Amber is reserved for unsourced claims and pattern highlighting.' },
    { label: 'Citations', title: 'Citations', image: '/diagrams/part-pattern-citations.jpg', alt: 'Screenshot: a References list with a colored evidence label on each source.', text: 'Numbered badges that jump to the References list. A claim still waiting on a source is flagged in amber instead.' },
  ],
}
