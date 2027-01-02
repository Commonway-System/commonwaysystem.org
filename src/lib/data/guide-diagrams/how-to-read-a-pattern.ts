import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-how-to-read-a-pattern.jpg',
  alt: 'Screenshot in a browser window: the top of the Default Collector pattern page, with its ID COL-DEF-01, a Recommended badge and a short summary.',
  prompt: 'What does the top of a pattern page tell you?',
  showPrompt: true,
  choices: [
    {
      label: 'The Pattern ID',
      tag: 'Pattern ID',
      pin: [630, 141],
      tagAt: [440, 141],
      marks: ['M534 184H727V236H534Z', 'M630 171V182'],
      title: 'Each pattern has an ID.',
      text: 'It follows a fixed format: a prefix, a short code for the street type and a number.',
      href: '/guide/pattern-ids/',
      link: 'Pattern IDs',
    },
    {
      label: 'The status badge',
      tag: 'Status badge',
      pin: [998, 209],
      tagAt: [1154, 209],
      marks: ['M741 184H918V234H741Z', 'M919 209H968'],
      title: 'Most patterns show a status.',
      text: 'Recommended is the normal case. Others are Situational / Discouraged, Avoid or Descriptive.',
      href: '/guide/pattern-ids/#status-badges',
      link: 'Status badges',
    },
    {
      label: 'The summary',
      tag: 'Summary',
      pin: [1120, 381],
      tagAt: [986, 381],
      marks: ['M164 451H1196V655H164Z', 'M1120 412V449'],
      title: 'A short summary comes first.',
      text: 'It says what the pattern is. The drawings you can change come right after.',
      href: '#the-pattern-viewer',
      link: 'The Pattern viewer',
    },
  ],
}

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
