import json, csv, re, sys, time, urllib.request, urllib.parse, datetime as dt
L = json.load(open('../final/linhas-ensaio.json', encoding='utf-8'))
D = {(r['empresa'], r['modelo']) for r in csv.DictReader(open(sys.argv[1], encoding='utf-8'), delimiter='\t')}
s = [x for x in L if '2025-01-01' <= x['data'] <= '2026-12-04' and x['status'] in ('publicado', 'secundario') and (x['empresa'], x['modelo']) not in D]
def termos(nome):
    n = re.sub(r'\(.*?\)', '', nome).strip()
    return n
def norm(t): return re.sub(r'[^a-z0-9.]+', ' ', t.lower()).strip()
out = {}
for i, x in enumerate(s):
    q = termos(x['modelo']); d = dt.datetime.fromisoformat(x['data'])
    a, b = int((d - dt.timedelta(days=3)).timestamp()), int((d + dt.timedelta(days=14)).timestamp())
    url = 'https://hn.algolia.com/api/v1/search?' + urllib.parse.urlencode({'query': q, 'tags': 'story', 'numericFilters': f'created_at_i>{a},created_at_i<{b}', 'hitsPerPage': 20})
    for t in range(3):
        try: hits = json.load(urllib.request.urlopen(url, timeout=30))['hits']; break
        except Exception as e: time.sleep(3); hits = []
    nq = norm(q); cand = []
    for h in hits:
        if nq and re.search(r'(^| )' + re.escape(nq) + r'($| )', norm(h.get('title') or '')):
            cand.append(dict(points=h.get('points') or 0, title=h['title'], id=h['objectID']))
    cand.sort(key=lambda c: -c['points'])
    out[f"{x['data']}|{x['empresa']}|{x['modelo']}"] = cand[:3]
    if i % 100 == 0: print(i, flush=True)
    time.sleep(0.15)
json.dump(out, open('hn.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('fim', len(out), sum(1 for v in out.values() if v and v[0]['points'] >= 500))
