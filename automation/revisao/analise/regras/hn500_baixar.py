import json, urllib.request, urllib.parse, datetime as dt, time
out = {}
d = dt.datetime(2024, 12, 20)
fim = dt.datetime(2026, 12, 19)
while d < fim:
    e = min(d + dt.timedelta(days=10), fim)
    a, b = int(d.timestamp()), int(e.timestamp())
    for p in range(10):
        url = 'https://hn.algolia.com/api/v1/search_by_date?' + urllib.parse.urlencode({'tags': 'story', 'numericFilters': f'created_at_i>={a},created_at_i<{b},points>=500', 'hitsPerPage': 1000, 'page': p})
        for t in range(3):
            try: r = json.load(urllib.request.urlopen(url, timeout=40)); break
            except Exception: time.sleep(3); r = {'hits': [], 'nbPages': 0}
        for h in r['hits']: out[h['objectID']] = dict(t=h.get('title'), p=h.get('points'), d=h.get('created_at')[:10], u=h.get('url'))
        if p + 1 >= r.get('nbPages', 0): break
    d = e; time.sleep(0.2)
json.dump(out, open('hn500.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(len(out))
