#!/usr/bin/env python3
"""Quick checks for rewritten pattern pages. Usage: lint.py FILE [FILE ...]"""
import os, re, sys
ROOT = os.path.dirname(os.path.abspath(__file__)).split('/docs/')[0]
ROUTES = ROOT + '/src/routes'
ids = {}
for d, _, fs in os.walk(ROUTES + '/patterns'):
    if '+page.md' in fs:
        m = re.search(r'^patternId:\s*"?([\w-]+)', open(d + '/+page.md', encoding='utf-8').read(), re.M)
        if m: ids[d[len(ROUTES):] + '/'] = m[1]
TABLE = ('/local-streets/', '/arterials/', '/intersections/')
bad = 0
for f in sys.argv[1:]:
    s = open(f, encoding='utf-8').read(); out = []
    fm, rest = s.split('\n---\n', 1)
    script = re.search(r'<script>.*?</script>', rest, re.S); script = script[0] if script else ''
    body = rest.replace(script, '')
    main, _, refs = body.partition('\n## References')
    if '—' in s: out.append('em-dash')
    for w in (r'\bKevin\b', r'\bD\d{1,3}\b(?!-)', r'\blocked decision', r'\baccidents?\b', r'\bthis (web)?site\b', r'\bthe notes say', r'\bTODO\b', r'\bPROPOSED\b', r'\bSECONDARY\b', r'\bTYPICAL\b', r'\bDERIVED\b'):
        for m in re.finditer(w, body + script): out.append('check wording: ' + (body + script)[max(0, m.start()-30):m.end()+30].replace('\n', ' '))
    defs = [int(n) for n in re.findall(r'<span id="ref-(\d+)">', refs)]
    order = []
    # order of first use follows the rendered page: prose before the table, table, prose after
    pre, tag, post = main.partition('<GuidanceTable')
    for part, pat in ((pre, r'<Citation index=\{(\d+)\}'), (script if tag else '', r'cite: ?(\d+)'), (post, r'<Citation index=\{(\d+)\}')):
        for n in re.findall(pat, part):
            if int(n) not in order: order.append(int(n))
    helper = re.search(r'cite: ?[a-zA-Z]', script)
    if defs != list(range(1, len(defs) + 1)): out.append(f'references not numbered 1..n: {defs}')
    if set(order) - set(defs): out.append(f'cited but not listed: {sorted(set(order) - set(defs))}')
    if set(defs) - set(order) and not helper: out.append(f'listed but never cited: {sorted(set(defs) - set(order))}')
    if order != sorted(order) and not helper and not tag: out.append(f'not in order of first use: {order}')
    for l in refs.split('\n'):
        if re.match(r'\d+\. ', l) and '](http' not in l and 'http' not in l: out.append('reference without link: ' + l[:90])
    for href, pid in re.findall(r'\]\((/patterns/[^)#]*)[^)]*\)\s*<IdPill id="([\w-]+)"', body):
        if ids.get(href) != pid: out.append(f'link/ID mismatch: {href} {pid} (is {ids.get(href)})')
    for href in re.findall(r'\]\((/[^)#]*)', body) + re.findall(r"href: ?'(/[^'#]*)", script):
        p = ROUTES + href.rstrip('/')
        if not (os.path.exists(p + '/+page.md') or os.path.exists(p + '/+page.svelte')): out.append('dead link: ' + href)
    if re.search(r'^\s*<[A-Z][A-Za-z]+(\s[^>]*)?$', body, re.M): out.append('component tag split over lines')
    imp = re.search(r'import \{([^}]*)\} from .\$lib/theme/components', script)
    if imp:
        names = {n.strip() for n in imp[1].split(',') if n.strip()}
        used = set(re.findall(r'<([A-Z]\w+)', body))
        if names - used: out.append(f'imported, unused: {names - used}')
        if used - names: out.append(f'used, not imported: {used - names}')
    if any(t in f for t in TABLE) and '<GuidanceTable' not in body: out.append('no guidance table')
    if '<GuidanceTable' in body:
        if '## Layered guidance across sources' not in body or body.index('## Layered') > body.index('## Design notes'): out.append('table heading missing or after Design notes')
    words = len(re.sub(r'<[^>]+>|\]\([^)]*\)', ' ', main).split())
    print(f'{f.split("/patterns/")[-1]}: {words} words, {len(defs)} refs' + ('' if out else ', OK'))
    for o in out: print('   -', o); bad = 1
sys.exit(bad)
