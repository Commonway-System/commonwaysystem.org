"""Rebuild tracker.md: which patterns have notes, by family. Run from the repo root."""
import pathlib, re
FAM = """L1 F LOC-DEF-01 LOC-YLD-07
L2 F LOC-LSW-06 LOC-FES-08 LOC-PED-09 FAC-PLZ-07
L3 F LOC-MST-05 LOC-LTR-10
L4 F LOC-BBG-12 LOC-SCH-11 ELM-MFP-44
L5 M LOC-ALY-02 LOC-CDS-03 LOC-FSR-04
L6 F LOC-SUP-13 CDR-RAG-05 CDR-RWT-04
A1 F ART-DEF-01 ART-PKY-07 ART-STD-05
A2 F ART-BLV-02 ART-OWS-06 ART-SCB-03
A3 F ART-ATR-04 CDR-TAC-06 FRE-FTR-04
F1 M FRE-DEF-01 FRE-BLT-03 FRE-EXP-02 INT-GSI-10
N1 M NET-GRD-01 NET-DEN-02 NET-RAD-03 NET-ORG-04
C1 M CDR-CTR-03 CDR-DSD-01 CDR-RTG-02
I1 F INT-RAB-01 INT-TRB-02 ELM-NTC-46
I2 F INT-SIG-03 ELM-TFS-14 ELM-PDS-15
I3 M INT-AWS-04 INT-SYD-05 INT-UNC-07
I4 M INT-MUT-12 INT-RCU-13 INT-DLT-14
I5 F INT-MPC-08 ELM-CRW-08 ELM-RRF-17 ELM-PHB-18 ELM-PSI-09
I6 M INT-CSJ-06 INT-DCC-09 ELM-CCA-04
I7 M INT-RGC-15
E1 M ELM-PBL-37 ELM-BBL-35 ELM-CBL-34 ELM-ABL-36 ELM-SHR-39
E2 F INT-PRI-11 ELM-BKB-42 ELM-TSQ-43 ELM-BCS-16 ELM-GPM-38
E3 M ELM-CRB-01 ELM-CRP-03 ELM-DWS-10
E4 M ELM-BIO-19 ELM-FTP-20 ELM-PVP-22 ELM-PVS-21
E5 M ELM-STT-28 ELM-TPT-29 ELM-LBS-30
E6 M ELM-STL-26 ELM-PSL-27
E7 S ELM-RGS-11 ELM-WNS-12 ELM-GDS-13
E8 M ELM-TRB-23 ELM-CCT-24 ELM-RMS-07
E9 M ELM-VSC-06 ELM-CBE-02 ELM-MDI-45
E10 S ELM-BOL-25 ELM-BCH-31 ELM-DRF-33 ELM-TRR-32
P1 M FAC-SPL-04 FAC-PGS-05 FAC-PNR-06 ELM-WHS-05
P2 M ELM-BPR-40 FAC-BPC-08 FAC-SBP-10 FAC-BSS-09
T1 M ELM-TBI-41 FAC-TPL-02 FAC-TSH-01 FAC-THS-03"""
root = pathlib.Path('docs/review/patterns')
pages = {}
for p in pathlib.Path('src/routes/patterns').glob('*/*/+page.md'):
    t = p.read_text()
    m = re.search(r'^patternId: *"?([A-Z]{3}-[A-Z]{3}-\d\d)', t, re.M)
    if m and 'collectors' not in p.parts:
        pages[m[1]] = (re.search(r'^title: *"?([^"\n]+)', t, re.M)[1], '/'.join(p.parts[-3:-1]))
skip = {'INT-GSW-16', 'INT-OVP-17'}
rows, seen = [], []
for line in FAM.splitlines():
    fam, depth, *ids = line.split()
    for i in ids:
        seen.append(i)
        f = root / 'notes' / f'{i}.md'
        words = len(f.read_text().split()) if f.exists() else 0
        rows.append((fam, {'F': 'Full', 'M': 'Medium', 'S': 'Short'}[depth], i, *pages[i], words))
assert len(seen) == len(set(seen)), 'duplicate id'
assert set(seen) == set(pages) - skip, set(pages) - skip ^ set(seen)
done = sum(1 for r in rows if r[5])
out = ['# Research tracker', '', f'{done} of {len(rows)} patterns have notes. Rebuild with `python3 docs/review/patterns/make-tracker.py`. Depth is the family ceiling; the lead pattern (listed first) gets the most.', '',
       'Not in this project: the seven Collectors, INT-GSW-16 and INT-OVP-17 (already researched).', '',
       '| Family | Depth | ID | Pattern | Page | Notes |', '|---|---|---|---|---|---|']
out += [f'| {a} | {b} | {c} | {d} | `{e}` | {str(w) + " words" if w else "to do"} |' for a, b, c, d, e, w in rows]
(root / 'tracker.md').write_text('\n'.join(out) + '\n')
print(done, 'of', len(rows))
