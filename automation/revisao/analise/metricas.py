"""Métricas da revisão de 2025 x 2026 (régua do Panorama + ECI da Epoch AI).
Uso: python metricas.py <dump-gviz.js> <decisoes.tsv> <eci_scores.csv>
dump: https://docs.google.com/spreadsheets/d/<planilha>/gviz/tq?sheet=Lancamentos&tqx=responseHandler:cb
eci:  https://epoch.ai/data/eci_scores.csv"""
import sys, json, csv, re, collections, datetime as dt, random
dump, tsv, ecif = sys.argv[1:4]
b = open(dump, encoding='utf-8').read(); j = json.loads(b[b.index('cb(')+3:b.rindex(')')])
cols = [c['label'] for c in j['table']['cols']]
def iso(v):
    m = re.match(r'Date\((\d+),(\d+),(\d+)', str(v)); return f"{m[1]}-{int(m[2])+1:02d}-{int(m[3]):02d}" if m else ''
L = []
for r in j['table']['rows']:
    x = {c: (r['c'][k] or {}).get('v') if r['c'][k] else None for k, c in enumerate(cols)}
    x['data'] = iso(x['data']); L.append(x)
D = {(r['empresa'], r['modelo']): r for r in csv.DictReader(open(tsv, encoding='utf-8'), delimiter='\t')}
EUA = ['OpenAI', 'Anthropic', 'Google', 'xAI', 'Meta']; CN = ['DeepSeek', 'Alibaba', 'Moonshot AI', 'Zhipu AI']
G9 = EUA + CN; G12 = G9 + ['MiniMax', 'ByteDance', 'Tencent']
J = [('2025, 1º jan.–4 dez.', '2025-01-01', '2025-12-04'), ('2026, 1º jan.–4 dez.', '2026-01-01', '2026-12-04'),
     ('12 meses até 4 dez. 2025', '2024-12-05', '2025-12-04'), ('12 meses até 4 dez. 2026', '2025-12-05', '2026-12-04')]
out = []; p = lambda *a: out.append(' '.join(str(x) for x in a))
p('# Métricas'); p()
p('## Régua (status depois do renivelamento)'); p()
p('| janela | total na régua (marcos+secundários) | empresas | versões novas, 9 labs (EUA/China) | versões novas, 12 labs | marcos dos 9 labs (só modelos de linguagem) | marcos dos 9 labs (tudo) | marcos dos 12 labs (tudo) |'); p('|---|---|---|---|---|---|---|---|')
def status(x):
    d = D.get((x['empresa'], x['modelo'])); return d['nivel'] if d else x['status']
for nome, a, z in J:
    sel = [x for x in L if a <= x['data'] <= z and status(x) in ('publicado', 'secundario')]
    dec = [(x, D[(x['empresa'], x['modelo'])]) for x in sel if (x['empresa'], x['modelo']) in D]
    v9 = [x for x, d in dec if d['tipo'] == 'versao' and x['empresa'] in G9]
    v12 = [x for x, d in dec if d['tipo'] == 'versao' and x['empresa'] in G12]
    m9 = [x for x in sel if status(x) == 'publicado' and x['empresa'] in G9]
    ml9 = [x for x, d in dec if d['nivel'] == 'publicado' and x['empresa'] in G9]
    m12 = [x for x in sel if status(x) == 'publicado' and x['empresa'] in G12]
    p(f"| {nome} | {len(sel)} | {len({x['empresa'] for x in sel})} | {len(v9)} ({sum(x['empresa'] in EUA for x in v9)}/{sum(x['empresa'] in CN for x in v9)}) | {len(v12)} | {len(ml9)} | {len(m9)} | {len(m12)} |")
# ECI
ORG = {'OpenAI': 'OpenAI', 'Anthropic': 'Anthropic', 'Google DeepMind': 'Google', 'Google': 'Google', 'Google DeepMind,Google': 'Google',
       'xAI': 'xAI', 'Meta AI': 'Meta', 'DeepSeek': 'DeepSeek', 'Alibaba': 'Alibaba', 'Moonshot': 'Moonshot AI', 'Z.ai (Zhipu AI)': 'Zhipu AI',
       'MiniMax': 'MiniMax', 'ByteDance': 'ByteDance', 'Tencent': 'Tencent'}
E = []
for r in csv.DictReader(open(ecif, encoding='utf-8')):
    if not (r['date'] and r['eci']): continue
    E.append(dict(nome=r['Display name'], d=r['date'][:10], v=float(r['eci']), lab=ORG.get(r['Organization']),
                  aberto='Open' in r['Accessibility group'], cn='China' in r['Country (of organization)']))
E.sort(key=lambda r: (r['d'], -r['v']))
p(); p('## ECI (Epoch AI)'); p()
def melhor(ate, f=lambda r: True):
    c = [r for r in E if r['d'] <= ate and f(r)]; m = max(c, key=lambda r: r['v']); return m
p('| janela | melhor geral (início → fim) | ganho | recordes gerais | melhor aberto (início → fim) | distância fechado–aberto (início → fim) |'); p('|---|---|---|---|---|---|')
for nome, a, z in J:
    ant = (dt.date.fromisoformat(a) - dt.timedelta(days=1)).isoformat()
    g0, g1 = melhor(ant), melhor(z); ab0, ab1 = melhor(ant, lambda r: r['aberto']), melhor(z, lambda r: r['aberto'])
    rec = 0; topo = g0['v']
    for r in E:
        if a <= r['d'] <= z and r['v'] > topo: rec += 1; topo = r['v']
    p(f"| {nome} | {g0['v']:.1f} ({g0['nome']}) → {g1['v']:.1f} ({g1['nome']}) | +{g1['v']-g0['v']:.1f} | {rec} | {ab0['v']:.1f} → {ab1['v']:.1f} | {g0['v']-ab0['v']:.1f} → {g1['v']-ab1['v']:.1f} |")
p(); p('Recordes próprios: modelo que supera o melhor anterior do próprio laboratório (nota ECI). Independe de nome e de status na régua.'); p()
p('| janela | +1 ponto, 9 labs | +2 pontos, 9 labs | +1 ponto, 12 labs | modelos medidos dos 9 labs |'); p('|---|---|---|---|---|')
def proprios(a, z, lim, grupo):
    n = 0
    for lab in grupo:
        es = [r for r in E if r['lab'] == lab]; topo = max([r['v'] for r in es if r['d'] < a], default=None)
        for r in es:
            if a <= r['d'] <= z:
                if topo is None or r['v'] > topo + lim: n += 1
                topo = r['v'] if topo is None else max(topo, r['v'])
    return n
for nome, a, z in J:
    med = sum(1 for r in E if r['lab'] in G9 and a <= r['d'] <= z)
    p(f"| {nome} | {proprios(a, z, 1, G9)} | {proprios(a, z, 2, G9)} | {proprios(a, z, 1, G12)} | {med} |")
# cobertura: versões novas com nota ECI
p(); p('## Cobertura da ECI sobre as versões novas dos 9 labs'); p()
nomes = {r['nome'].lower() for r in E}
for nome, a, z in J[:2]:
    v = [x for x in L if a <= x['data'] <= z and x['empresa'] in G9 and D.get((x['empresa'], x['modelo']), {}).get('tipo') == 'versao']
    com = [x for x in v if x['modelo'].lower() in nomes]
    p(f"- {nome}: {len(com)} de {len(v)} versões têm nota com o mesmo nome. Sem nota: {', '.join(x['modelo'] for x in v if x not in com) or '—'}")
# reação: lançamentos de versão OpenAI x Anthropic a até 7 dias
p(); p('## Proximidade de lançamentos (versões novas, 2026, 1º jan.–4 dez.)'); p()
def datas(lab, a='2026-01-01', z='2026-12-04'):
    return [dt.date.fromisoformat(x['data']) for x in L if a <= x['data'] <= z and x['empresa'] == lab and D.get((x['empresa'], x['modelo']), {}).get('tipo') == 'versao']
def pares(A, B, k=7): return sum(1 for x in A for y in B if abs((x - y).days) <= k)
random.seed(1)
for l1, l2 in [('OpenAI', 'Anthropic'), ('OpenAI', 'Google'), ('Anthropic', 'Google')]:
    A, B = datas(l1), datas(l2); obs = pares(A, B); ini = dt.date(2026, 1, 1); dur = 337
    sim = [pares([ini + dt.timedelta(days=random.randrange(dur)) for _ in A], B) for _ in range(5000)]
    pv = sum(s >= obs for s in sim) / len(sim)
    p(f"- {l1} × {l2}: {len(A)} e {len(B)} versões; {obs} pares a até 7 dias; esperado ao acaso {sum(sim)/len(sim):.1f}; p ≈ {pv:.2f}")
print('\n'.join(out))
