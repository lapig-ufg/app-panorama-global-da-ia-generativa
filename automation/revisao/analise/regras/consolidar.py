# Junta as decisões dos quatro lotes e gera a revisão 2026-12-04-regras contra a planilha (dump gviz).
import csv, json, re, sys, collections
REG, DUMP = sys.argv[1], sys.argv[2]
lotes = ['lote-A-ferramentas', 'lote-B1-video-imagem', 'lote-B2-audio-outros', 'lote-C-linguagem']
todas = []
for l in lotes:
    for r in csv.DictReader(open(f'{l}/decisoes.tsv', encoding='utf-8'), delimiter='\t'):
        r['lote'] = l[5:]; todas.append(r)
assert len({r['chave'] for r in todas}) == len(todas) == 841
F = ['chave', 'decisao', 'regra', 'tipo', 'nota', 'lote']
w = csv.DictWriter(open(f'{REG}/automation/revisao/2026-12-04-regras-decisoes.tsv', 'w', encoding='utf-8', newline=''), fieldnames=F, delimiter='\t', lineterminator='\n', extrasaction='ignore'); w.writeheader(); w.writerows(todas)
b = open(DUMP, encoding='utf-8').read(); j = json.loads(b[b.index('cb(') + 3:b.rindex(')')])
cols = [c['label'] for c in j['table']['cols']]; atual = {}
for r in j['table']['rows']:
    x = {c: (r['c'][k] or {}).get('v') if r['c'][k] else None for k, c in enumerate(cols)}
    m = re.match(r'Date\((\d+),(\d+),(\d+)', str(x['data'])); d = f"{m[1]}-{int(m[2])+1:02d}-{int(m[3]):02d}"
    atual[f"{d}|{x['empresa']}|{x['modelo']}"] = x['status']
N2 = json.load(open(f'{REG}/automation/revisao/2026-12-04-niveis-2.json', encoding='utf-8'))
mud = list(N2['mudancas']); chaves = {f"{m['data']}|{m['empresa']}|{m['modelo']}" for m in mud}
NOME = {'I2': 'I2, não é lançamento pela regra de inclusão', 'F1': 'F1, produto ou recurso com 500+ pontos no Hacker News', 'F2': 'F2, versão inteira nova', 'F3': 'F3, ferramenta sem sinal de marco', 'F4': 'F4, primeiro de um tipo no mercado',
        'M1': 'M1, versão inteira nova', 'M2': 'M2, mídia sem sinal de marco', 'M3': 'M3, primeiro de um tipo no mercado', 'L1': 'L1, versão inteira nova', 'L2': 'L2, modelo de linguagem sem sinal de marco', 'N7': 'N7, recorde da ECI', 'N8': 'N8, primeiro de um tipo no mercado'}
c = collections.Counter()
for r in todas:
    novo = {'descartado': 'rejeitado'}.get(r['decisao'], r['decisao']); a = atual[r['chave']]
    if a != novo and r['chave'] not in chaves:
        d, e, m = r['chave'].split('|', 2)
        mud.append(dict(grupo='E', data=d, empresa=e, modelo=m, set={'status': novo}, de={'status': a}, motivo=f"Regra {NOME.get(r['regra'], r['regra'])}: {r['nota']}"))
        c[(d[:4], a, novo)] += 1
for k, v in sorted(c.items()): print(k, v)
Rv = dict(titulo='Revisão da régua de 04/12/2026 (5): inclusão e nível de todos os lançamentos por regra escrita',
          criterio='automation/radar/CRITERIO.md (regras de inclusão I, ferramentas F, mídia M, linguagem L e N1 a N8); decisões linha a linha em automation/revisao/2026-12-04-regras-decisoes.tsv e 2026-12-04-niveis-decisoes.tsv. Substitui as revisões 2026-12-04-niveis e 2026-12-04-niveis-2, que não chegaram a ser aplicadas.',
          mudancas=mud, pendentes=N2['pendentes'], propostas=[], decididas=[], direto=True)
json.dump(Rv, open(f'{REG}/automation/revisao/2026-12-04-regras.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('mudanças', len(mud), 'pendentes', len(Rv['pendentes']))
