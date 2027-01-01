// The "What's wrong with the street?" filter on /retrofits/: everyday problems,
// and the Retrofit Strategies that answer each one.
//
// A strategy gets a tag only when its own page says it helps with that problem;
// the words that support each tag are beside it. When a page is rewritten, check
// its tags here. A new strategy needs at least one, or the page fails to build.
// Read at prerender time only (src/routes/retrofits/+page.server.ts).

export const retrofitProblems = [
  { value: 'speeding', label: 'Cars go too fast' },
  { value: 'biking', label: 'No safe place to bike' },
  { value: 'walking', label: 'Not enough room to walk' },
  { value: 'crossing', label: 'Hard to walk across' },
  { value: 'lanes', label: 'Too many lanes, or lanes too wide' },
  { value: 'crashes', label: 'Crashes or risky turns' },
  { value: 'cut-through', label: 'Cut-through traffic' },
  { value: 'buses', label: 'Slow buses' },
  { value: 'barrier', label: 'A highway or railroad splits the area' },
] as const

export type RetrofitProblem = (typeof retrofitProblems)[number]['value']

export const problemsByStrategy: Record<string, RetrofitProblem[]> = {
  // Blocks shortcuts; full passage for people walking and biking, and filtered streets become bicycle boulevards.
  'RFT-NET-01': ['cut-through', 'biking'],
  // Through traffic goes around the edge; inside streets go to people walking and biking.
  'RFT-NET-02': ['cut-through', 'walking', 'biking'],
  // A new walking and biking link across a highway, rail line or cul-de-sacs: "adding a dedicated crossing directly addresses that fragmentation".
  'RFT-NET-03': ['barrier', 'walking', 'crossing', 'biking'],
  // People cross at ground level where the freeway divided the neighborhood. The page gives safer, more direct walking and biking as a benefit.
  'RFT-NET-04': ['barrier', 'walking', 'crossing'],
  // Joins the cross streets the freeway cut. Two lanes each way at most on the new street. "A street people can cross takes its place."
  'RFT-NET-05': ['barrier', 'crossing'],
  // Removes a lane; 19 to 47 percent fewer crashes; the width usually goes to a bike lane or wider sidewalk.
  'RFT-CDR-01': ['lanes', 'crashes', 'biking', 'walking'],
  // Removes through lanes; fewer conflict points and better sight lines for turning drivers.
  'RFT-CDR-02': ['lanes', 'crashes'],
  // Narrows lanes for a planted strip, wider sidewalk or buffer. Not tagged for biking (it only helps along with another change) or for speed (the page doesn't claim it).
  'RFT-CDR-03': ['lanes', 'walking'],
  // "Slows traffic"; usually narrows lanes and removes some. The page says the crash evidence is mixed, so no crash tag.
  'RFT-CDR-04': ['speeding', 'lanes'],
  // Parking becomes a bike lane, a bus lane, a parklet or plaza.
  'RFT-CDR-05': ['biking', 'buses', 'walking'],
  // A lane for buses stuck in general traffic.
  'RFT-CDR-06': ['buses'],
  // Protected bike lane from narrower lanes.
  'RFT-CDR-07': ['biking', 'lanes'],
  // Protected bike lane from a whole lane; the road diet's crash reduction applies.
  'RFT-CDR-08': ['biking', 'lanes', 'crashes'],
  // Protected bike lane from parking.
  'RFT-CDR-09': ['biking'],
  // Gravel "naturally discourages high speeds".
  'RFT-CDR-10': ['speeding'],
  // Head-on crashes on fast rural two-lane roads. It is for roads that stay fast, so no speed tag.
  'RFT-CDR-11': ['crashes'],
  // Gives bridge deck width to people walking and biking.
  'RFT-CDR-12': ['biking', 'walking'],
  // Builds walking and biking space when the bridge is rebuilt.
  'RFT-CDR-13': ['biking', 'walking'],
  // About 40 percent fewer injury crashes across 44 studies.
  'RFT-INT-01': ['crashes'],
  // Takes away the left turns behind many head-on and side crashes.
  'RFT-INT-02': ['crashes'],
  // For rural highways with a record of side road crashes.
  'RFT-INT-03': ['crashes'],
  // Tagged for the risky left turn it takes out of the intersection. Its crash studies conflict, and the page says so.
  'RFT-INT-04': ['crashes'],
  // "Makes an existing crossing safe to use, or adds one where people already cross"; usually takes out lanes; 25 to 55 percent fewer crashes with people walking, by treatment.
  'RFT-INT-05': ['crossing', 'lanes', 'crashes'],
}
