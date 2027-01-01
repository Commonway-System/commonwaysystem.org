# Independent fact-check, 2027.01

You didn't write these pages. Try to prove them wrong.

Read `docs/review/patterns/transit-2027/BRIEF.md` (voice, sources, blocked sites) and `docs/decisions.md`. For each page:

1. Reopen the source behind every number, date, legal statement and study result you can reach (the page's own link; if it is blocked, one other copy). Find the exact passage. Check the number, unit, place, year, what was measured and how strongly the page states it. Check arithmetic. Put most effort where an error would matter: safety, law, accessibility, dimensions, headline claims.
2. Check the page against `docs/decisions.md` and the patterns it links: no contradictions, no Commonway rule credited to a source, no rule presented as sourced that is the system's own.
3. Check that each link target is the document the reference names.
4. Read it as a beginner: an unclear sentence, jargon with no plain word, a claim that overreaches. Fix small ones.

Fix clear errors directly in the page, as small edits; keep the voice; no em-dashes. If a figure can't be confirmed and isn't marked, mark what was read, or remove it. Don't touch `<PatternViewer>` lines or frontmatter ids. Don't add sections. No build, no check, no git changes, no subagents, no browser panes.

Write `docs/review/patterns/transit-2027/fact-checks/<GROUP>.md`: per page, counts (checked, confirmed, corrected, could not reach), then each correction as old, new, and the source passage's location. Run `python3 docs/review/patterns/rewrites/lint.py <pages>` at the end (dead links to pages still being written are fine). Report under 150 words: the corrections that matter, and anything only Kevin can settle.
