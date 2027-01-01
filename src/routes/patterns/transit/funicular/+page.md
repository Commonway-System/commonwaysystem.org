---
title: "Funicular"
description: "A short cable railway up a steep slope, with two cars joined by one cable so that the car going down helps pull the car going up."
patternId: TRN-FUN-06
status: situational
date: 2027-01-01
image: /patterns/trn-fun-06-funicular.png
llms: "A short cable railway up a steep slope (an incline), with two cars joined by one cable so the car going down helps pull the car going up. It needs level, step-free cars, safety checks by someone independent of the operator, a brake that holds without the cable, and a rescue plan."
---

<script>
  import viewerData from '$lib/data/street-configs/trn-fun-06'
  import { Citation, DensityChip, EvidenceChip, GuidanceTable, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'

  const columns = [
    { label: 'Commonway System', highlight: true },
    { label: 'Federal / State rules' },
    { label: 'US agency practice' },
    { label: 'Practice abroad' },
  ]
  const notResearched = { summary: 'Not researched.', content: [{ note: 'No source was read for this.' }] }

  const guidanceRows = [
    {
      label: 'Where it fits',
      cells: [
        { summary: 'One steep, straight climb with many riders at both ends.', content: ['Use it where a hill separates two busy places and the climb is direct. Fit it into the transit fare system. The Commonway System\'s own rule.'] },
        notResearched,
        { summary: 'Pittsburgh still runs two as transit and heritage.', content: ['Pittsburgh\'s Monongahela Incline runs every 15 minutes and carries more than half a million riders a year.', { cite: 1 }] },
        { summary: 'Luxembourg links a rail station to a plateau of jobs.', content: ['Luxembourg\'s funicular, opened in 2017, connects a station in a valley to the Kirchberg plateau, with its tram and buses. It is free.', { cite: 2 }, ' It had about 7,000 riders each weekday in 2022.', { cite: 3 }] },
      ],
    },
    {
      label: 'Access',
      cells: [
        { summary: 'Step-free from street to seat, with level floors.', content: ['New cars have flat floors level with flat platforms. Stepped cars get an equal step-free way in, and an old line that can\'t has an accessible bus or elevator beside it.'] },
        { summary: 'Accessible features must be kept working.', content: ['State and local governments must keep required accessible features in working order. Short interruptions for repair are allowed.', { cite: 4 }] },
        notResearched,
        { summary: 'Luxembourg is accessible; Graz adds a stair lift.', content: ['Luxembourg takes wheelchairs, strollers and bikes.', { cite: 2 }, ' Graz, Austria, has a step-free station entrance, then a separate stair lift up to one compartment.', { cite: 5 }] },
      ],
    },
    {
      label: 'Who checks safety',
      cells: [
        { summary: 'An inspector independent of the operator.', content: ['An independent body approves the design and checks the line. The cable and its fittings are certified for carrying people, every safety-critical part can be inspected, and a brake that stops a full car without the cable is tested.'] },
        { summary: 'Pennsylvania inspects Pittsburgh\'s incline.', content: ['State example: Pennsylvania\'s Department of Labor and Industry inspects the Monongahela Incline before it reopens after a failure.', { cite: 6 }] },
        { summary: 'A review asked for better records, training and coordination.', content: ['A consultant reviewing repeated Monongahela breakdowns recommended stronger record keeping, more training and better communication with contractors.', { cite: 7 }] },
        { summary: 'EU rules cover funiculars; Lisbon\'s old lines were left out.', content: ['The EU regulation on cableways covers funicular railways.', { cite: 8 }, ' Portugal had left two old Lisbon lines, classed as heritage installations, outside that supervision.', { cite: 9 }] },
      ],
    },
    {
      label: 'Breakdowns and rescue',
      cells: [
        { summary: 'A written rescue plan for every point on the line.', content: ['Cars can stop anywhere on the slope. The line needs a way out from any point, a drill with the fire department, and replacement transit when closed.'] },
        notResearched,
        { summary: 'Pittsburgh used ropes, a ladder truck and shuttle buses.', content: ['In November 2025 a failed motor controller stranded 27 riders. Crews brought them down with ropes and a fire ladder truck over several hours, then ran shuttle buses.', { cite: 6 }] },
        { summary: 'Luxembourg runs two separate installations.', content: ['Luxembourg has two independent pairs of cars, so one can keep running during maintenance. The cable is checked by camera monthly and with a magnetic test three times a year.', { cite: 3 }] },
      ],
    },
  ]
</script>

A funicular, or incline, is a short cable railway up a steep slope, with two cars joined by one cable so that the car going down helps pull the car going up.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="transit" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

A steep slope matters more than density.

</div>

## Layered guidance across sources

No design standard for city funiculars was read in full, so this table rests on individual lines.

<GuidanceTable columns={columns} rows={guidanceRows} caption="Funicular guidance by source, from the Commonway System answer through federal and state rules, US agency practice and practice abroad" />

## Design notes

### How it works

A motor at one end moves the cable, and the weight of one car balances the other. Some lines give each car its own track side by side. Others share one track with a passing loop halfway.<Citation index={10} /> Slopes can be very steep: the American Society of Mechanical Engineers records a 71.5% grade for the Monongahela Incline's original track of 1870.<Citation index={10} />

Newer lines can run without a driver. Luxembourg's is automatic, with departures every three minutes at busy times.<Citation index={2} />

### The Lisbon crash, 2025

On September 3, 2025, a car of Lisbon's Glória funicular ran away down its street after the cable broke, killing 16 people and injuring about 20.<Citation index={9} /> Glória is an unusual design, with motors in the cars rather than at the top. Portugal's transport safety investigator, GPIAAF, published a preliminary report on October 20, 2025. Its findings so far include:<Citation index={9} />

- The cable did not meet the operator's own specification and was not certified for carrying people.
- It was not a type to use with the swivel fittings that held its ends, as its maker's certificate said.
- It broke inside the swivel on one car, a place that could not be seen without taking the fitting apart.
- The metal socket holding that cable end had thin or empty spots, and the sockets were not made to European standards.
- Maintenance tasks recorded as done had not always been done as recorded.<Citation index={11} />
- No independent body supervised the line, and no effective legal rules applied to it.

The car's brakes were applied and did not stop it, and the operator had no record of ever testing the emergency brake against a broken cable. The investigator said it could not yet tell whether the wrong cable played any part, since identical cables had run for 601 days on the same line without incident, and that other factors must have been involved.<Citation index={9} /> It recommended that Lisbon's operator not restart such lines until experts had reassessed the cable attachments and brakes, and that all funiculars be brought under supervision.<Citation index={9} /><Citation index={12} /> The final report is expected near the end of March 2027.<Citation index={13} />

The Commonway System takes four rules from it, as its own: independent oversight, certified and inspectable cables and fittings, a tested brake that does not depend on the cable, and checks that records match the work.

### At both ends

The Commonway System's own advice: put each station at street level on a walking route, with a sheltered place to wait, a bus stop close by and the same fare card as the rest of the transit system. Run the line for the same hours as the transit it connects. Where the slope allows, a walkway or stair beside the track gives a way out for stranded riders and a second way up when the line is closed.

### Step-free travel

A car built in steps to match the slope is hard or impossible to use with a wheelchair. Level floors, level platforms, and an elevator or ramp from the street are part of the design, not an extra. Historic lines can keep their cars if an equal accessible way up runs nearby.

### When something else is better

- **[Urban Cable Car](/patterns/transit/urban-cable-car/)** <IdPill id="TRN-UCC-05" /> where the barrier is a river, a valley or buildings, and there is no clear strip of slope for a track.
- **[Public elevator](/patterns/facilities/hillside-stairs-public-elevators/)** <IdPill id="FAC-HSE-15" /> where the rise is short and nearly vertical.
- **A bus** where a street already climbs the hill and demand is modest. It can stop along the way, which a funicular mostly cannot.

Existing inclines are worth keeping. Keeping one running takes money and care, and a closed line needs a bus in its place.<Citation index={6} />

## Related patterns

<div class="cw-links">

- [Urban Cable Car](/patterns/transit/urban-cable-car/) <IdPill id="TRN-UCC-05" /> (cabins hung from a cable)
- [Hillside Stairs and Public Elevators](/patterns/facilities/hillside-stairs-public-elevators/) <IdPill id="FAC-HSE-15" /> (the walk up, and the stairs beside the track)
- [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" /> (level boarding)
- [Transit Hub / Station](/patterns/facilities/transit-hub-station/) <IdPill id="FAC-THS-03" /> (the transfer at either end)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Pittsburgh Regional Transit, "Riding the Inclines."](https://www.rideprt.org/Services/Riding-the-Inclines/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Government of Luxembourg, "Funicular."](https://transports.public.lu/en/se-deplacer/transports-publics/funiculaire.html)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [CFL (Luxembourg railways), "The funicular is one of a kind" (December 2022).](https://blogcfl.lu/en/cfl-group/the-funicular-is-one-of-a-kind)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [28 CFR § 35.133, "Maintenance of accessible features."](https://www.law.cornell.edu/cfr/text/28/35.133)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [Graz Tourism, *Schlossbergbahn: Accessibility* (2022).](https://www.graztourismus.at/Barrierefrei/PDFs_ENGLISCH/allgemein/en_schlossbergbahn_barrierefrei-2022.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [CBS News Pittsburgh, "Mon Incline undergoes repairs, testing after nearly 30 passengers were stuck on board" (November 2025).](https://www.cbsnews.com/amp/pittsburgh/news/mon-incline-stuck-rescue)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [CBS News Pittsburgh, report on the Talson review of the Monongahela Incline.](https://www.cbsnews.com/pittsburgh/news/more-training-better-communication-and-record-keeping-among-recommendations-to-keep-mon-incline-open) The review itself was not read.
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [Regulation (EU) 2016/424 on cableway installations.](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0424)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [GPIAAF (Portugal's transport safety investigator), *Preliminary Report*, derailment of the Glória funicular, file F_Inv20250903 (October 20, 2025).](https://www.gpiaaf.gov.pt/upload/processos/d054264.pdf) The English version; the Portuguese original prevails.
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [American Society of Mechanical Engineers, "Monongahela Incline," engineering landmark 26.](https://www.asme.org/about-asme/engineering-history/landmarks/26-monongahela-incline)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [RTP, "Investigação deteta falhas e falta de supervisão na manutenção" (October 2025, in Portuguese).](https://www.rtp.pt/noticias/pais/investigacao-deteta-falhas-e-falta-de-supervisao-na-manutencao_n1692518)
12. <span id="ref-12"></span><EvidenceChip tier="precedent" /> [RTP, "GPIAAF formalizou recomendações de segurança aceites por Carris e IMT" (2026, in Portuguese).](https://www.rtp.pt/noticias/pais/gpiaaf-formalizou-recomendacoes-de-seguranca-aceites-por-carris-e-imt_n1760910)
13. <span id="ref-13"></span><EvidenceChip tier="precedent" /> [RTP, report that the final Glória report is expected by the end of March 2027 (August 2026, in Portuguese).](https://www.rtp.pt/noticias/pais/elevador-da-gloria-relatorio-final-do-gpiaaf-deve-ser-publicado-ate-final-de-marco-de-2027_n1760909)
