"""Métricas da revisão 2025 × 2026 (régua do Panorama + ECI da Epoch AI). Método: ../METODO.md.

Uso: python metricas.py <dump-gviz.js> <decisoes.tsv> <eci_scores.csv> [--corte MM-DD] [--ensaio revisao.json ...]
  dump:  https://docs.google.com/spreadsheets/d/<planilha>/gviz/tq?sheet=Lancamentos&tqx=responseHandler:cb
  eci:   https://epoch.ai/data/eci_scores.csv
  --corte   último dia contado em cada ano (padrão 12-04)
  --ensaio  aplica em memória as `mudancas` e os `pendentes` de uma revisão ainda não aplicada na planilha,
            conferindo o valor de antes (`de`) como o Apps Script faz; conflitos e linhas já existentes são listados.
  O nível vem sempre da planilha (depois do ensaio). O TSV de níveis só dá o tipo (versão, nível, variante...);
  se o nível do TSV divergir do da planilha, a divergência é listada no fim.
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
b = open(dump, encoding='utf-8').read(); j = json.loads(b[b.index('(') + 1:b.rindex(')')])  # aceita cb(...) e setResponse(...)
cols = [c['label'] for c in j['table']['cols']]
def iso(v):
    m = re.match(r'Date\((\d+),(\d+),(\d+)', str(v)); return f"{m[1]}-{int(m[2])+1:02d}-{int(m[3]):02d}" if m else ''
L = []
for r in j['table']['rows']:
    x = {c: (r['c'][k] or {}).get('v') if r['c'][k] else None for k, c in enumerate(cols)}
    x['data'] = iso(x['data']); L.append(x)
AVISOS = []
for arq in ENSAIOS:
    R_ = json.load(open(arq, encoding='utf-8')); ok = 0
    idx = defaultdict(list)
    for x in L: idx[(x['data'], x['empresa'], x['modelo'])].append(x)
    for m in R_['mudancas']:
        ach = idx.get((m['data'], m['empresa'], m['modelo']), [])
        if len(ach) != 1: AVISOS.append(f"ensaio: {m['data']}|{m['empresa']}|{m['modelo']} {'repetida' if ach else 'não encontrada'}"); continue
        x = ach[0]
        if any(x.get(k) != v for k, v in m.get('de', {}).items()): AVISOS.append(f"ensaio: {m['data']}|{m['empresa']}|{m['modelo']} pulada, valor atual {x.get('status')} ≠ {m['de']}"); continue
        x.update(m['set']); ok += 1
    novos = 0
    for p_ in R_.get('pendentes', []):
        if idx.get((p_['data'], p_['empresa'], p_['modelo'])): AVISOS.append(f"ensaio: novo {p_['data']}|{p_['empresa']}|{p_['modelo']} já existe"); continue
        L.append(dict(data=p_['data'], empresa=p_['empresa'], modelo=p_['modelo'], categoria=p_['categoria'],
                      status='publicado' if p_['sugestao'] == 'marco' else 'secundario')); novos += 1
    AVISOS.append(f"ensaio {arq}: {ok} de {len(R_['mudancas'])} mudanças aplicadas, {novos} de {len(R_.get('pendentes', []))} linhas novas")
D = {(r['empresa'], r['modelo']): r for r in csv.DictReader(open(tsv, encoding='utf-8'), delimiter='\t')}
EUA = ['OpenAI', 'Anthropic', 'Google', 'xAI', 'Meta']; CN = ['DeepSeek', 'Alibaba', 'Moonshot AI', 'Zhipu AI']
G9 = EUA + CN; G12 = G9 + ['MiniMax', 'ByteDance', 'Tencent']
JAN = [(f'{a}, 1º jan.–{CORTE[3:]}/{CORTE[:2]}', f'{a}-01-01', f'{a}-{CORTE}') for a in (A1, A2)]
MOV = [(f'12 meses até {CORTE[3:]}/{CORTE[:2]}/{a}', (D0(f'{a-1}-{CORTE}') + dt.timedelta(days=1)).isoformat(), f'{a}-{CORTE}') for a in (A1, A2)]
dec = lambda x: D.get((x['empresa'], x['modelo']))
status = lambda x: x['status']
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
    ml = [x for x in sel if dec(x) and status(x) == 'publicado' and x['empresa'] in G9]
    p(f"| {nome} | {len(sel)} | {len({x['empresa'] for x in sel})} | {len(v9)} ({sum(x['empresa'] in EUA for x in v9)} / {sum(x['empresa'] in CN for x in v9)}) | {len(v12)} | {len(ml)} |")
p(); p('Mesma contagem por empresa-dia (vários lançamentos de uma empresa no mesmo dia contam uma vez): ' + ' · '.join(
    f"{nome}: {len({(x['empresa'], x['data']) for x in L if a <= x['data'] <= z and status(x) in ('publicado', 'secundario')})}" for nome, a, z in JAN) + '.')
p(); p('Dezembro do primeiro ano (fora das janelas da régua): ' + ', '.join(f"{a[8:]}–{z[8:]}/12: {sum(1 for x in L if a <= x['data'] <= z and status(x) in ('publicado', 'secundario'))} lançamentos"
    for a, z in [(f'{A1}-12-01', f'{A1}-12-31'), ((D0(f'{A1}-{CORTE}') + dt.timedelta(days=1)).isoformat(), f'{A1}-12-31')]) + '.')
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
    mm = [sum(1 for x in L if a <= x['data'] <= z and x['empresa'] == lab and dec(x) and status(x) == 'publicado') for _, a, z in JAN]
    p(f'| {lab} | {vv[0]} | {vv[1]} | {mm[0]} | {mm[1]} |')

# ── ECI ──
ORG = {'OpenAI': 'OpenAI', 'Anthropic': 'Anthropic', 'Google DeepMind': 'Google', 'Google': 'Google', 'Google DeepMind,Google': 'Google',
       'xAI': 'xAI', 'Meta AI': 'Meta', 'DeepSeek': 'DeepSeek', 'DeepSeek,Peking University': 'DeepSeek', 'Alibaba': 'Alibaba',
       'Moonshot': 'Moonshot AI', 'Z.ai (Zhipu AI)': 'Zhipu AI', 'MiniMax': 'MiniMax', 'ByteDance': 'ByteDance', 'Tencent': 'Tencent'}
SEMORG = {'PaLM 2': 'Google', 'Qwen': 'Alibaba', 'CodeQwen': 'Alibaba', 'DeepSeek': 'DeepSeek', 'chatglm': 'Zhipu AI'}  # notas da ECI sem organização, atribuídas pelo nome
MODO = re.compile(r'(^o\d.*-pro$|^GPT-[\d.]+ Pro$| Heavy| Deep Think)', re.I)  # modos de mais computação
E = []; semorg = Counter()
for r in csv.DictReader(open(ecif, encoding='utf-8')):
    if not (r['date'] and r['eci']): continue
    lab = ORG.get(r['Organization']) if r['Organization'] else next((v for k, v in SEMORG.items() if r['Display name'].startswith(k)), None)
    if r['Organization'] not in ORG: semorg[r['Organization'] or f"(vazia) {r['Display name']}" + (f' → {lab}' if lab else '')] += 1
    E.append(dict(nome=r['Display name'], d=r['date'][:10], v=float(r['eci']), lab=lab, org=r['Organization'] or r['Display name'],
                  lo=float(r['eci_ci_low'] or r['eci']), hi=float(r['eci_ci_high'] or r['eci']),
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
def meia(r): return (r['hi'] - r['lo']) / 2
p(); p('Diferença entre os avanços dos dois anos (2026 − 2025), com um intervalo aproximado: soma das quatro meias-larguras dos intervalos de 90% da ECI nas pontas '
       '(conservador; supõe o pior caso de erros que se somam) e raiz da soma dos quadrados (supõe erros independentes).'); p()
for rot, ja in [('1º jan. ao corte', JAN), ('12 meses', MOV)]:
    for sm, f_ in [('todos', lambda r: True), ('sem modos de mais computação', lambda r: not r['modo'])]:
        pts = []
        for nome, a, z in ja:
            antd = (D0(a) - dt.timedelta(days=1)).isoformat(); pts.append((melhor(antd, f_), melhor(z, f_)))
        dif = (pts[1][1]['v'] - pts[1][0]['v']) - (pts[0][1]['v'] - pts[0][0]['v'])
        ms = [meia(r) for par in pts for r in par]
        p(f"- {rot}, {sm}: {'+' if dif >= 0 else ''}{f1(dif)} pontos; ±{f1(sum(ms))} (soma) ou ±{f1(sum(m*m for m in ms) ** 0.5)} (independentes).")
gapd = []
for i in range((D0(f'{A2}-{CORTE}') - D0(f'{A2}-01-01')).days + 1):
    d = (D0(f'{A2}-01-01') + dt.timedelta(days=i)).isoformat(); gapd.append((melhor(d, fechado)['v'] - melhor(d, lambda r: r['aberto'])['v'], d))
mn = min(gapd); p(); p(f"Menor distância fechado − aberto dentro de {A2} (até o corte): {f1(mn[0])} em {mn[1]}.")
ant = f'{A2-1}-{CORTE}'
p(); p(f"Distância fechado − aberto em quatro pontos: 31/12/{A1-1} {f1(melhor(f'{A1-1}-12-31', fechado)['v']-melhor(f'{A1-1}-12-31', lambda r: r['aberto'])['v'])}; "
      f"{CORTE[3:]}/{CORTE[:2]}/{A1} {f1(melhor(ant, fechado)['v']-melhor(ant, lambda r: r['aberto'])['v'])}; 31/12/{A1} {f1(melhor(f'{A1}-12-31', fechado)['v']-melhor(f'{A1}-12-31', lambda r: r['aberto'])['v'])}; "
      f"{CORTE[3:]}/{CORTE[:2]}/{A2} {f1(melhor(f'{A2}-{CORTE}', fechado)['v']-melhor(f'{A2}-{CORTE}', lambda r: r['aberto'])['v'])}. \"Aberto\" inclui pesos com restrição de uso.")

# recordes próprios
GANHOS = defaultdict(list)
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
            if topo is not None and v > topo + lim:
                n[lab] += 1
                if lim == 1 and grupo is G9: GANHOS[(a, z)].append(v - topo)
            topo = v if topo is None else max(topo, v)
    return n if por_lab else (sum(n.values()), unid)
p(); p('Recorde próprio: dia em que o melhor modelo medido de um laboratório supera o melhor anterior do próprio laboratório por mais que o limiar. '
       'A estreia de um laboratório na ECI não conta (não há antecessor). Um ganho menor que o limiar também atualiza o máximo. Unidade: laboratório-dia.'); p()
p('| janela | +1 ponto, 9 labs (dias com modelo medido) | +2 | +3 | +4 | +5 | +1 ponto, 12 labs |'); p('|---|---|---|---|---|---|---|')
for nome, a, z in JAN + MOV:
    n1, u = proprios(a, z, 1, G9)
    p(f"| {nome} | {n1} ({u}; {round(100*n1/u)}%) | " + ' | '.join(str(proprios(a, z, k, G9)[0]) for k in (2, 3, 4, 5)) + f" | {proprios(a, z, 1, G12)[0]} |")
p(); p('Ganho mediano dos recordes próprios acima de 1 ponto, 9 labs: ' + ' · '.join(
    f"{nome}: {f1(sorted(GANHOS[(a, z)])[len(GANHOS[(a, z)])//2] if len(GANHOS[(a, z)]) % 2 else sum(sorted(GANHOS[(a, z)])[len(GANHOS[(a, z)])//2-1:len(GANHOS[(a, z)])//2+1])/2)} pontos em {len(GANHOS[(a, z)])} recordes"
    for nome, a, z in JAN + MOV) + '.')
p(); p('Por laboratório (+1 ponto, 1º jan. ao corte):'); p()
pl = [proprios(a, z, 1, G9, True) for _, a, z in JAN]
estreia = {lab: min((r['d'] for r in E if r['lab'] == lab), default='—') for lab in G9}
p(f'| laboratório | {A1} | {A2} | primeira nota na ECI |'); p('|---|---|---|---|')
for lab in G9: p(f'| {lab} | {pl[0][lab]} | {pl[1][lab]} | {estreia[lab]} |')
base = [lab for lab in G9 if estreia[lab] < f'{A1}-01-01' and any(r['lab'] == lab and f'{A1}-01-01' <= r['d'] <= f'{A1}-{CORTE}' for r in E)]
ub = [proprios(a, z, 1, base)[1] for _, a, z in JAN]
p(); p(f"Só laboratórios medidos antes de {A1} e também entre 1º jan. e o corte de {A1} ({len(base)}: {', '.join(base)}): {sum(pl[0][l] for l in base)} → {sum(pl[1][l] for l in base)} recordes, "
       f"em {ub[0]} → {ub[1]} laboratório-dias medidos ({round(100*sum(pl[0][l] for l in base)/ub[0])}% → {round(100*sum(pl[1][l] for l in base)/ub[1])}%).")

# grupo de fronteira, checado no CSV
p(); p('## Grupo de fronteira (checagem)'); p()
p('Menor distância, em 2025–2026, entre um modelo do laboratório e o melhor modelo do mundo no dia do lançamento dele:'); p()
dist = {}
for r in E:
    if f'{A1}-01-01' <= r['d'] <= f'{A2}-{CORTE}':
        k = r['lab'] or r['org']; dd = melhor(r['d'])['v'] - r['v']; dist[k] = min(dist.get(k, 99), dd)
p(' · '.join(f'{lab} {f1(v)}' for lab, v in sorted(dist.items(), key=lambda t: t[1]) if v < 15) + ' (só até 15 pontos; organizações fora dos 12 laboratórios aparecem pelo nome da ECI).')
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
def teste_semana(A, B, lo, hi, n=10000):
    # sorteia as datas de A mantendo quantas caem em cada dia da semana
    por = defaultdict(list)
    for d in DIAS: por[d.weekday()].append(d)
    q = Counter(d.weekday() for d in A); obs = pares(A, B, lo, hi); sim = []
    for _ in range(n): sim.append(pares([d for w, k in q.items() for d in random.sample(por[w], k)], B, lo, hi))
    return sum(sim) / n, sum(s >= obs for s in sim) / n
p(f'Sorteio sem reposição das datas do primeiro laboratório, as do segundo fixas, 10.000 vezes; calendário de {len(DIAS)} dias corridos ou {len(UTEIS)} dias úteis.'); p()
p('| par | versões | janela | observado | esperado (corridos) | p | esperado (úteis) | p | esperado (mesmos dias da semana) | p |'); p('|---|---|---|---|---|---|---|---|---|---|')
for l1, l2 in [('OpenAI', 'Anthropic'), ('OpenAI', 'Google'), ('Anthropic', 'Google')]:
    A, B = datas(l1), datas(l2)
    for rot, lo, hi in [('±7 dias', -7, 7), ('±8 dias', -8, 8), (f'{l1} 0 a 7 dias depois', 0, 7)]:
        o, e1, p1 = teste(A, B, lo, hi, DIAS); _, e2, p2 = teste(A, B, lo, hi, UTEIS); e3, p3 = teste_semana(A, B, lo, hi)
        p(f'| {l1} × {l2} | {len(A)} e {len(B)} | {rot} | {o} | {f1(e1)} | {p1:.3f} | {f1(e2)} | {p2:.3f} | {f1(e3)} | {p3:.3f} |')
p(); p('A janela direcional foi escolhida depois de ver os dados (revisão de 04/12/2026): é exploratória, não confirmatória. Nove testes na tabela: sem correção para comparações múltiplas.')
# divergências entre o TSV de níveis e a planilha
dv = [f"{x['data']}|{x['empresa']}|{x['modelo']}: planilha {x['status']}, TSV {dec(x)['nivel']}" for x in L
      if dec(x) and x['data'][:4] in (str(A1), str(A2)) and x['status'] in ('publicado', 'secundario', 'rejeitado', 'restrito') and x['status'] != dec(x)['nivel']]
p(); p('## Conferência'); p()
for a_ in AVISOS: p('- ' + a_)
p(f'- Linhas em que o nível da planilha diverge do TSV de níveis: {len(dv)}' + (': ' + '; '.join(dv) if dv else '.'))
print('\n'.join(out))
