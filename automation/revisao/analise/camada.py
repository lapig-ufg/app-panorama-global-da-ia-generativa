# Camada "laboratórios de fronteira e sua história" (05/12/2026).
# Regra: (a) grupo recente = laboratórios com um modelo público a até 10 pontos do líder na ECI nos
# 24 meses até o corte; (b) por ano = laboratórios com um modelo público a até 10 pontos do líder
# naquele ano civil. Líder = maior nota entre os modelos públicos já abertos no dia.
# Data = abertura ao público (CRITERIO.md); acesso restrito e "Unreleased" não contam.
# Uso: python -X utf8 camada.py <eci_scores.csv> [corte AAAA-MM-DD]
import csv, sys, json, datetime as dt
ecif = sys.argv[1]; CORTE = sys.argv[2] if len(sys.argv) > 2 else '2026-12-04'
ORG = {'OpenAI': 'OpenAI', 'Anthropic': 'Anthropic', 'Google DeepMind': 'Google', 'Google': 'Google', 'Google DeepMind,Google': 'Google',
       'xAI': 'xAI', 'Meta AI': 'Meta', 'DeepSeek': 'DeepSeek', 'DeepSeek,Peking University': 'DeepSeek', 'Alibaba': 'Alibaba',
       'Moonshot': 'Moonshot AI', 'Z.ai (Zhipu AI)': 'Zhipu AI', 'MiniMax': 'MiniMax', 'ByteDance': 'ByteDance', 'Tencent': 'Tencent',
       'Mistral AI': 'Mistral', 'Microsoft': 'Microsoft', 'Microsoft Research': 'Microsoft'}
SEMORG = {'PaLM 2': 'Google', 'Qwen': 'Alibaba', 'CodeQwen': 'Alibaba', 'DeepSeek': 'DeepSeek', 'chatglm': 'Zhipu AI'}
# Datas de abertura ao público onde a da ECI é a da API ou do artigo e isso muda uma decisão perto
# do corte (conferidas na régua e nas fontes dos laboratórios).
DATA_PUBLICA = {'o1': '2024-12-05',                 # ChatGPT, 05/12/2024 (ECI: 17/12, API)
                'phi-3-small 7.4B': '2024-05-21',   # Azure, 21/05/2024 (ECI: 23/04, artigo)
                'phi-3-medium 14B': '2024-05-21'}
RESTRITO = ('LLaMA-',)  # LLaMA (fev./2023): só pesquisadores aprovados; restrito na régua
E = []
for r in csv.DictReader(open(ecif, encoding='utf-8')):
    if not (r['date'] and r['eci']) or r['Model accessibility'] == 'Unreleased' or r['Display name'].startswith(RESTRITO): continue
    lab = ORG.get(r['Organization']) if r['Organization'] else next((v for k, v in SEMORG.items() if r['Display name'].startswith(k)), None)
    E.append(dict(nome=r['Display name'], d=DATA_PUBLICA.get(r['Display name'], r['date'][:10]), v=float(r['eci']), lab=lab or r['Organization'] or r['Display name']))
E.sort(key=lambda r: (r['d'], -r['v']))
def lider(ate): return max((r for r in E if r['d'] <= ate), key=lambda r: r['v'])
def melhor_dist(f):
    out = {}
    for r in E:
        if not f(r): continue
        l = lider(r['d']); g = l['v'] - r['v']
        if r['lab'] not in out or g < out[r['lab']]['dist']:
            out[r['lab']] = dict(dist=round(g, 2), modelo=r['nome'], data=r['d'], nota=r['v'], lider=l['nome'], data_lider=l['d'], nota_lider=l['v'])
    return out
ini = (dt.date.fromisoformat(CORTE) - dt.timedelta(days=730)).isoformat()
recente = melhor_dist(lambda r: ini < r['d'] <= CORTE)
grupo = sorted(k for k, v in recente.items() if v['dist'] <= 10)
anos = {}
for a in ('2023', '2024', '2025', '2026'):
    m = melhor_dist(lambda r, a=a: r['d'][:4] == a and r['d'] <= CORTE)
    anos[a] = dict(sorted(m.items(), key=lambda t: t[1]['dist']))
extras = {a: sorted(k for k, v in m.items() if v['dist'] <= 10 and k not in grupo) for a, m in anos.items()}
print(f'grupo recente ({ini[:10]} a {CORTE}):', grupo)
print('mais perto fora do grupo:', sorted(((v['dist'], k) for k, v in recente.items() if v['dist'] > 10))[:3])
print('por ano, fora do grupo recente:', {a: v for a, v in extras.items() if v})
json.dump(dict(corte=CORTE, janela=[ini, CORTE], grupo=grupo, recente=recente, anos=anos, extras=extras),
          open('camada-fronteira.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
with open('camada-fronteira.md', 'w', encoding='utf-8') as f:
    f.write(f'| Laboratório | ' + ' | '.join(anos) + f' | 24 meses até {CORTE} |\n|---|' + '---|' * (len(anos) + 1) + '\n')
    labs = sorted(set(grupo) | {k for v in extras.values() for k in v} | {'ByteDance', 'Microsoft'})
    cel = lambda v: ('sem medição' if not v else f"{v['dist']:.1f}".replace('.', ',') + (f" ({v['modelo']}; líder {v['lider']})" if v['dist'] <= 12 else ''))
    for lab in labs:
        f.write(f'| {lab} | ' + ' | '.join(cel(anos[a].get(lab)) for a in anos) + f' | {cel(recente.get(lab))} |\n')
