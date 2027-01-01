import type { DiagramData } from './types'

export const parts: DiagramData = {
  kind: 'pick',
  title: 'The parts of a pattern page',
  prompt: 'Pick a part to see what it tells you',
  options: [
    { label: 'ID card', title: 'The Pattern ID card', text: 'Opens each pattern with its ID, title, classification, status and a one-sentence summary. The header\u2019s color matches the group.', href: '/guide/pattern-ids/' },
    { label: 'Viewer', title: 'The Pattern viewer', text: 'Drawings you can change: a cross-section, a top-down slice, and layers from the federal or state minimum up to the Commonway System\u2019s own answer.' },
    { label: 'Density', title: 'Density tier chips', text: 'A small chip showing which density tiers a piece of guidance applies to, such as Suburban, Urban or Core.', href: '/guide/density-tiers/' },
    { label: 'Speed', title: 'The Speed & Modal Hierarchy card', text: 'Section A shows the design speed and speed limit. Section B ranks the modes from left to right, with \u201c>\u201d for outranks and \u201c=\u201d for tied.', href: '/guide/design-speed/' },
    { label: 'Callouts', title: 'Admonitions', text: 'Five kinds of callout: note, tip, caution, avoid and unsourced. Amber is reserved for unsourced claims and pattern highlighting.' },
    { label: 'Citations', title: 'Citations', text: 'Numbered badges that jump to the References list. A claim still waiting on a source is flagged in amber instead.' },
  ],
}
