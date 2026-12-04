"""Métricas da revisão 2025 × 2026 (régua do Panorama + ECI da Epoch AI). Método: ../METODO.md.

Uso: python metricas.py <dump-gviz.js> <decisoes.tsv> <eci_scores.csv> [--corte MM-DD] [--ensaio revisao.json ...]
  dump:  https://docs.google.com/spreadsheets/d/<planilha>/gviz/tq?sheet=Lancamentos&tqx=responseHandler:cb
  eci:   https://epoch.ai/data/eci_scores.csv
  --corte   último dia contado em cada ano (padrão 12-04)
  --ensaio  aplica em memória as `mudancas` de uma revisão ainda não aplicada na planilha
"""
import sys, json, csv, re, random, datetime as dt
from collections import Counter, defaultdict

args = sys.argv[1:]
dump, tsv, ecif = args[:3]
CORTE = args[args.index('--corte') + 1] if '--corte' in args else '12-04'
ENSAIOS = [args[i + 1] for i, a in enumerate(args) if a == '--ensaio']
A1, A2 = 2025, 2026
D0 = lambda a: dt.date.fromisoformat(a)

# ── régua ──
b = open(dump, encoding='utf-8').read(); j = json.loads(b[b.index('cb(') + 3:b.rindex(')')])
cols = [c['label'] for c in j['table']['cols']]
def iso(v):
    m = re.match(r'Date\((\d+),(\d+),(\d+)', str(v)); return f"{m[1]}-{int(m[2])+1:02d}-{int(m[3]):02d}" if m else ''
L = []
for r in j['table']['rows']:
    x = {c: (r['c'][k] or {}).get('v') if r['c'][k] else None for k, c in enumerate(cols)}
    x['data'] = iso(x['data']); L.append(x)
for arq in ENSAIOS:
    for m in json.load(open(arq, encoding='utf-8'))['mudancas']:
        for x in L:
            if (x['data'], x['empresa'], x['modelo']) == (m['data'], m['empresa'], m['modelo']):
                x.update(m['set'])
    for p_ in json.load(open(arq, encoding='utf-8')).get('pendentes', []):
        L.append(dict(data=p_['data'], empresa=p_['empresa'], modelo=p_['modelo'], categoria=p_['categoria'],
                      status='publicado' if p_['sugestao'] == 'marco' else 'secundario'))
D = {(r['empresa'], r['modelo']): r for r in csv.DictReader(open(tsv, encoding='utf-8'), delimiter='\t')}
EUA = ['OpenAI', 'Anthropic', 'Google', 'xAI', 'Meta']; CN = ['DeepSeek', 'Alibaba', 'Moonshot AI', 'Zhipu AI']
G9 = EUA + CN; G12 = G9 + ['MiniMax', 'ByteDance', 'Tencent']
JAN = [(f'{a}, 1º jan.–{CORTE[3:]}/{CORTE[:2]}', f'{a}-01-01', f'{a}-{CORTE}') for a in (A1, A2)]
MOV = [(f'12 meses até {CORTE[3:]}/{CORTE[:2]}/{a}', (D0(f'{a-1}-{CORTE}') + dt.timedelta(days=1)).isoformat(), f'{a}-{CORTE}') for a in (A1, A2)]
dec = lambda x: D.get((x['empresa'], x['modelo']))
status = lambda x: dec(x)['nivel'] if dec(x) else x['status']
eh_versao = lambda x: bool(dec(x)) and dec(x)['tipo'] == 'versao'
out = []; p = lambda *a: out.append(' '.join(str(s) for s in a))
f1 = lambda v: f'{v:.1f}'.replace('.', ',')

p('# Métricas'); p()
p(f'Corte: {CORTE[3:]}/{CORTE[:2]} de cada ano. Ensaios aplicados em memória: {", ".join(ENSAIOS) or "nenhum"}.'); p()
p('## Régua'); p()
p('Só janelas de 1º de janeiro ao corte: dezembro de 2024 não passou pela curadoria simétrica, então a janela de 12 meses não serve para a régua.'); p()
p('| janela | lançamentos (marcos + secundários) | empresas | versões novas, 9 labs (EUA / China) | versões novas, 12 labs | marcos de linguagem, 9 labs |'); p('|---|---|---|---|---|---|')
for nome, a, z in JAN:
    sel = [x for x in L if a <= x['data'] <= z and status(x) in ('publicado', 'secundario')]
    v9 = [x for x in sel if eh_versao(x) and x['empresa'] in G9]; v12 = [x for x in sel if eh_versao(x) and x['empresa'] in G12]
    ml = [x for x in sel if dec(x) and dec(x)['nivel'] == 'publicado' and x['empresa'] in G9]
    p(f"| {nome} | {len(sel)} | {len({x['empresa'] for x in sel})} | {len(v9)} ({sum(x['empresa'] in EUA for x in v9)} / {sum(x['empresa'] in CN for x in v9)}) | {len(v12)} | {len(ml)} |")
p(); p('Por categoria:'); p()
ANTIGA = {'modelo': 'linguagem', 'open-weight': 'linguagem', 'reasoning': 'linguagem', '': 'linguagem'}  # valores antigos (CRITERIO.md, "Tipo")
cat = lambda x: ANTIGA.get(x.get('categoria') or '', x.get('categoria'))
cats = sorted({cat(x) for x in L})
p('Total e, entre parênteses, marcos (régua padrão) e a proporção de marcos.'); p()
p('| categoria | ' + ' | '.join(n for n, _, _ in JAN) + ' |'); p('|---|---|---|')
for c in cats:
    v = [sum(1 for x in L if a <= x['data'] <= z and status(x) in ('publicado', 'secundario') and cat(x) == c) for _, a, z in JAN]
    mk = [sum(1 for x in L if a <= x['data'] <= z and status(x) == 'publicado' and cat(x) == c) for _, a, z in JAN]
    if any(v): p(f"| {c} | {v[0]} ({mk[0]}; {round(100*mk[0]/max(1,v[0]))}%) | {v[1]} ({mk[1]}; {round(100*mk[1]/max(1,v[1]))}%) |")
p(); p('Versões novas e marcos de linguagem por laboratório (1º jan. ao corte):'); p()
p(f'| laboratório | versões {A1} | versões {A2} | marcos {A1} | marcos {A2} |'); p('|---|---|---|---|---|')
for lab in G12:
    vv = [sum(1 for x in L if a <= x['data'] <= z and x['empresa'] == lab and eh_versao(x)) for _, a, z in JAN]
    mm = [sum(1 for x in L if a <= x['data'] <= z and x['empresa'] == lab and dec(x) and dec(x)['nivel'] == 'publicado') for _, a, z in JAN]
    p(f'| {lab} | {vv[0]} | {vv[1]} | {mm[0]} | {mm[1]} |')

# ── ECI ──
ORG = {'OpenAI': 'OpenAI', 'Anthropic': 'Anthropic', 'Google DeepMind': 'Google', 'Google': 'Google', 'Google DeepMind,Google': 'Google',
       'xAI': 'xAI', 'Meta AI': 'Meta', 'DeepSeek': 'DeepSeek', 'DeepSeek,Peking University': 'DeepSeek', 'Alibaba': 'Alibaba',
       'Moonshot': 'Moonshot AI', 'Z.ai (Zhipu AI)': 'Zhipu AI', 'MiniMax': 'MiniMax', 'ByteDance': 'ByteDance', 'Tencent': 'Tencent'}
MODO = re.compile(r'(^o\d.*-pro$|^GPT-[\d.]+ Pro$| Heavy| Deep Think)', re.I)  # modos de mais computação
E = []; semorg = Counter()
for r in csv.DictReader(open(ecif, encoding='utf-8')):
    if not (r['date'] and r['eci']): continue
    if r['Organization'] and r['Organization'] not in ORG: semorg[r['Organization']] += 1
    E.append(dict(nome=r['Display name'], d=r['date'][:10], v=float(r['eci']), lab=ORG.get(r['Organization']),
                  aberto='Open' in r['Accessibility group'], cn='China' in r['Country (of organization)'], modo=bool(MODO.search(r['Display name']))))
E.sort(key=lambda r: (r['d'], -r['v']))
def melhor(ate, f=lambda r: True):
    c = [r for r in E if r['d'] <= ate and f(r)]; return max(c, key=lambda r: r['v']) if c else None
fechado = lambda r: not r['aberto']
p(); p('## ECI (Epoch AI)'); p()
p('| janela | melhor geral, início → fim | avanço | avanço sem modos de mais computação | recordes gerais | melhor fechado − melhor aberto: início → fim |'); p('|---|---|---|---|---|---|')
for nome, a, z in JAN + MOV:
    ant = (D0(a) - dt.timedelta(days=1)).isoformat()
    g0, g1 = melhor(ant), melhor(z); s0, s1 = melhor(ant, lambda r: not r['modo']), melhor(z, lambda r: not r['modo'])
    rec, topo = 0, g0['v']
    for r in E:
        if a <= r['d'] <= z and r['v'] > topo: rec += 1; topo = r['v']
    gap = lambda ate: melhor(ate, fechado)['v'] - melhor(ate, lambda r: r['aberto'])['v']
    p(f"| {nome} | {f1(g0['v'])} ({g0['nome']}) → {f1(g1['v'])} ({g1['nome']}) | +{f1(g1['v']-g0['v'])} | +{f1(s1['v']-s0['v'])} | {rec} | {f1(gap(ant))} → {f1(gap(z))} |")
ant = f'{A2-1}-{CORTE}'
p(); p(f"Distância fechado − aberto em três pontos: 31/12/{A1-1} {f1(melhor(f'{A1-1}-12-31', fechado)['v']-melhor(f'{A1-1}-12-31', lambda r: r['aberto'])['v'])}; "
      f"{CORTE[3:]}/{CORTE[:2]}/{A1} {f1(melhor(ant, fechado)['v']-melhor(ant, lambda r: r['aberto'])['v'])}; 31/12/{A1} {f1(melhor(f'{A1}-12-31', fechado)['v']-melhor(f'{A1}-12-31', lambda r: r['aberto'])['v'])}; "
      f"{CORTE[3:]}/{CORTE[:2]}/{A2} {f1(melhor(f'{A2}-{CORTE}', fechado)['v']-melhor(f'{A2}-{CORTE}', lambda r: r['aberto'])['v'])}. \"Aberto\" inclui pesos com restrição de uso.")

# recordes próprios
def proprios(a, z, lim, grupo, por_lab=False):
    n = Counter(); unid = 0
    for lab in grupo:
        es = [r for r in E if r['lab'] == lab]
        topo = max([r['v'] for r in es if r['d'] < a], default=None)
        dias = defaultdict(list)
        for r in es:
            if a <= r['d'] <= z: dias[r['d']].append(r['v'])
        for d in sorted(dias):
            v = max(dias[d]); unid += 1
            if topo is not None and v > topo + lim: n[lab] += 1
            topo = v if topo is None else max(topo, v)
    return n if por_lab else (sum(n.values()), unid)
p(); p('Recorde próprio: dia em que o melhor modelo medido de um laboratório supera o melhor anterior do próprio laboratório por mais que o limiar. '
       'A estreia de um laboratório na ECI não conta (não há antecessor). Um ganho menor que o limiar também atualiza o máximo. Unidade: laboratório-dia.'); p()
p('| janela | +1 ponto, 9 labs (dias com modelo medido) | +2 | +3 | +4 | +5 | +1 ponto, 12 labs |'); p('|---|---|---|---|---|---|---|')
for nome, a, z in JAN + MOV:
    n1, u = proprios(a, z, 1, G9)
    p(f"| {nome} | {n1} ({u}; {round(100*n1/u)}%) | " + ' | '.join(str(proprios(a, z, k, G9)[0]) for k in (2, 3, 4, 5)) + f" | {proprios(a, z, 1, G12)[0]} |")
p(); p('Por laboratório (+1 ponto, 1º jan. ao corte):'); p()
pl = [proprios(a, z, 1, G9, True) for _, a, z in JAN]
estreia = {lab: min((r['d'] for r in E if r['lab'] == lab), default='—') for lab in G9}
p(f'| laboratório | {A1} | {A2} | primeira nota na ECI |'); p('|---|---|---|---|')
for lab in G9: p(f'| {lab} | {pl[0][lab]} | {pl[1][lab]} | {estreia[lab]} |')
base = [lab for lab in G9 if estreia[lab] < f'{A1}-01-01' and any(r['lab'] == lab and r['d'].startswith(str(A1)) for r in E)]
p(); p(f"Só laboratórios medidos antes de {A1} e também em {A1} ({', '.join(base)}): {sum(pl[0][l] for l in base)} → {sum(pl[1][l] for l in base)}.")

# grupo de fronteira, checado no CSV
p(); p('## Grupo de fronteira (checagem)'); p()
p('Menor distância, em 2025–2026, entre um modelo do laboratório e o melhor modelo do mundo no dia do lançamento dele:'); p()
dist = {}
for r in E:
    if r['lab'] and f'{A1}-01-01' <= r['d'] <= f'{A2}-{CORTE}':
        dd = melhor(r['d'])['v'] - r['v']; dist[r['lab']] = min(dist.get(r['lab'], 99), dd)
p(' · '.join(f'{lab} {f1(v)}' for lab, v in sorted(dist.items(), key=lambda t: t[1])))
cn26 = [(melhor(r['d'])['v'] - r['v'], r['nome'], r['d']) for r in E if r['cn'] and f'{A2}-01-01' <= r['d'] <= f'{A2}-{CORTE}']
m = min(cn26); p(); p(f'Modelo chinês mais perto da fronteira em {A2}: {m[1]} ({m[2]}), a {f1(m[0])} pontos.')
if semorg: p(); p(f'Organizações da ECI sem laboratório atribuído: {dict(semorg)}')

# cobertura
p(); p('## Cobertura da ECI sobre as versões novas dos 9 labs'); p()
EQUIV = {'Gemini 2.5 Pro': 'Gemini 2.5 Pro (Mar 2025)', 'Qwen 3': 'Qwen3-235B-A22B', 'Grok-3': 'Grok 3', 'Kimi K2': 'Kimi K2 (Jul 2025)',
         'Qwen 3.5': 'Qwen3.5 397B-A17B', 'Qwen 3.6-Max': 'Qwen 3.6 Max (Preview)', 'Qwen3.8-Max': 'Qwen 3.8 Max', 'Grok 4.3 (Beta)': 'Grok 4.3 Beta'}
nomes = {r['nome'].lower() for r in E}
for nome, a, z in JAN:
    v = [x for x in L if a <= x['data'] <= z and x['empresa'] in G9 and eh_versao(x)]
    lit = [x for x in v if x['modelo'].lower() in nomes]; eq = [x for x in v if x not in lit and EQUIV.get(x['modelo'], '').lower() in nomes]
    p(f"- {nome}: {len(lit)} com o mesmo nome, {len(eq)} por equivalência ({', '.join(x['modelo'] for x in eq) or '—'}), "
      f"{len(v)-len(lit)-len(eq)} sem nota ({', '.join(x['modelo'] for x in v if x not in lit and x not in eq) or '—'}); total {len(v)}.")

# proximidade
p(); p(f'## Proximidade de lançamentos (versões novas, {A2}, 1º jan. ao corte)'); p()
ini, fim = D0(f'{A2}-01-01'), D0(f'{A2}-{CORTE}'); DIAS = [ini + dt.timedelta(days=i) for i in range((fim - ini).days + 1)]
UTEIS = [d for d in DIAS if d.weekday() < 5]
def datas(lab): return sorted(D0(x['data']) for x in L if ini.isoformat() <= x['data'] <= fim.isoformat() and x['empresa'] == lab and eh_versao(x))
def pares(A, B, lo, hi): return sum(1 for x in A for y in B if lo <= (x - y).days <= hi)
random.seed(1)
def teste(A, B, lo, hi, cal, n=10000):
    obs = pares(A, B, lo, hi); sim = [pares(random.sample(cal, len(A)), B, lo, hi) for _ in range(n)]
    return obs, sum(sim) / n, sum(s >= obs for s in sim) / n
p(f'Sorteio sem reposição das datas do primeiro laboratório, as do segundo fixas, 10.000 vezes; calendário de {len(DIAS)} dias corridos ou {len(UTEIS)} dias úteis.'); p()
p('| par | versões | janela | observado | esperado (corridos) | p | esperado (úteis) | p |'); p('|---|---|---|---|---|---|---|---|')
for l1, l2 in [('OpenAI', 'Anthropic'), ('OpenAI', 'Google'), ('Anthropic', 'Google')]:
    A, B = datas(l1), datas(l2)
    for rot, lo, hi in [('±7 dias', -7, 7), ('±8 dias', -8, 8), (f'{l1} 0 a 7 dias depois', 0, 7)]:
        o, e1, p1 = teste(A, B, lo, hi, DIAS); _, e2, p2 = teste(A, B, lo, hi, UTEIS)
        p(f'| {l1} × {l2} | {len(A)} e {len(B)} | {rot} | {o} | {f1(e1)} | {p1:.3f} | {f1(e2)} | {p2:.3f} |')
p(); p('A janela direcional foi escolhida depois de ver os dados (revisão de 04/12/2026): é exploratória, não confirmatória. Nove testes na tabela: sem correção para comparações múltiplas.')
print('\n'.join(out))
