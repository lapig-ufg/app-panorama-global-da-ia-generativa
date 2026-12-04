# Método da revisão de 2025 × 2026

Revisão feita em 04/12/2026 para a Retrospectiva 2026 do Observatório. Ela responde a duas
perguntas: **2026 teve mais lançamentos de IA que 2025?** e **os grandes laboratórios
aceleraram?** Este arquivo diz o que foi feito, com quais dados, o que se pode afirmar, o que
não se pode e como refazer a conta mais tarde.

## 1. Por que foi preciso revisar

A régua foi montada de jeitos diferentes em cada ano. 2025 veio de uma curadoria exaustiva
feita de uma vez; 2026 veio do radar, lançamento a lançamento, com outro olhar sobre o que é
marco. Comparar os dois anos assim media a diferença de régua, não a diferença de ritmo. Dois
exemplos que apareceram na primeira conta: o Gemini 2.5 Flash era secundário em 2025, e o
radar marcou como marco os Gemini 3.5 a 3.8 Flash em 2026 (que, conferido, estavam certos: essas
versões só saíram como Flash).

## 2. O que foi feito

1. **Curadoria simétrica** (revisão `2026-12-04-contagem`). 2025 e 2026 foram levantados com o
   mesmo pedido e as mesmas fontes, em duas rodadas: **direta** (a IA curadora lista o que saiu
   em cada mês) e **inversa** (parte de catálogos externos, como Artificial Analysis, Epoch AI,
   Hugging Face e blogs dos laboratórios, e procura o que faltou na régua). Entraram 832 linhas;
   6 linhas existentes mudaram de data ou nome. Curadores: GPT-6.2 Astra e Sol (Codex) e
   DeepSeek V4.1 Flash (opencode); conferência por amostragem do Claude.
2. **Granularidade única** (`../radar/CRITERIO.md`, "Granularidade"): tamanhos e variantes
   técnicas do mesmo lançamento numa linha; irmãos do mesmo dia que só diferem por sufixo de
   tamanho ou velocidade contam uma vez.
3. **Nível por regra escrita** (revisão `2026-12-04-niveis`). Cada linha de modelo de linguagem
   dos 12 laboratórios com trilha própria, de dez. 2024 a dez. 2026, recebeu uma regra (N1 a N8
   ou C1, em `../radar/CRITERIO.md`). A tabela linha a linha está em
   [`2026-12-04-niveis-decisoes.tsv`](2026-12-04-niveis-decisoes.tsv) (colunas `empresa`,
   `modelo`, `tipo`, `nivel`, `regra`, `nota`). A coluna `tipo` diz o papel da linha:
   `versao` (versão nova da linha principal, N1), `superior`, `nivel`, `atualizacao`,
   `especializada`, `modo`, `aberto`, `recorde`. 27 linhas mudaram de nível; a lista com o
   motivo de cada uma está em [`2026-12-04-niveis.md`](2026-12-04-niveis.md).
4. **Conferência independente da régua**: o catálogo da Artificial Analysis, que ninguém da
   revisão curou, também cresceu de um ano para o outro (192 → 227 modelos; 34 → 47 empresas,
   1º jan. a 4 dez.). Ele serve só como sinal de direção: o índice da AA mudou de versão no
   meio do período, então as notas dele não foram usadas.

## 3. Grupos e janelas

- **9 laboratórios de fronteira**: os que tiveram, em algum momento de 2025 ou 2026, um modelo
  a até 10 pontos do melhor modelo do mundo na ECI naquela data. EUA: OpenAI, Anthropic, Google,
  xAI, Meta. China: DeepSeek, Alibaba, Moonshot AI, Zhipu AI.
- **12 laboratórios**: os 9 mais MiniMax, ByteDance e Tencent (trilha própria na régua, mas
  sem chegar a 10 pontos da fronteira).
- **Janelas**: 1º de janeiro a 4 de dezembro de cada ano (a revisão foi feita em 4/12/2026) e,
  para conferir que o corte não distorce, os 12 meses até 4 de dezembro.

## 4. Métricas

Geradas por [`analise/metricas.py`](analise/metricas.py) a partir da planilha (aba
`Lancamentos`, pelo gviz), da tabela de decisões e do `eci_scores.csv` da Epoch AI baixado em
04/12/2026. Resultado de 04/12/2026, já com o renivelamento:

| Medida | 2025 (1º jan.–4 dez.) | 2026 (1º jan.–4 dez.) | 12 meses até dez. 2025 | 12 meses até dez. 2026 |
|---|---|---|---|---|
| Lançamentos na régua (marcos + secundários, acesso público) | 503 | 509 | 507 | 556 |
| Empresas com lançamento | 91 | 90 | 91 | 91 |
| Versões novas da linha principal, 9 labs (EUA / China) | 23 (15 / 8) | 46 (29 / 17) | 25 (16 / 9) | 48 (30 / 18) |
| Versões novas da linha principal, 12 labs | 29 | 55 | 31 | 59 |
| Marcos de modelos de linguagem, 9 labs | 31 | 56 | 33 | 58 |
| Recordes próprios na ECI, 9 labs (+1 ponto) | 26 | 41 | 29 | 43 |
| Recordes próprios na ECI, 9 labs (+2 pontos) | 20 | 35 | 23 | 37 |
| Modelos dos 9 labs medidos pela ECI | 61 | 85 | 65 | 89 |
| Melhor nota da ECI, início → fim | 141,2 → 153,0 | 157,3 → 172,9 | 135,3 → 153,0 | 153,0 → 172,9 |
| Avanço da fronteira (pontos) | +11,8 | +15,5 | +17,7 | +19,9 |
| Recordes gerais da ECI | 6 | 7 | 7 | 8 |
| Distância melhor fechado – melhor aberto, início → fim | 9,5 → 6,8 | 11,1 → 12,0 | 7,4 → 6,8 | 6,8 → 12,0 |

**Recorde próprio** é um modelo que supera o melhor modelo anterior do próprio laboratório na
ECI. Ele não depende de nome nem do nível na régua, por isso é a medida mais robusta de
"lançamento que importa".

## 5. O que se pode afirmar

1. **O total de lançamentos ficou estável.** 503 em 2025 e 509 em 2026, de 1º de janeiro a
   4 de dezembro (+1%), com o mesmo número de empresas. Nos 12 meses até dezembro, +10%, porque
   dezembro de 2025 foi movimentado. Dá para dizer "mais de um lançamento por dia nos dois anos".
2. **Os grandes laboratórios aceleraram.** As versões novas da linha principal dobraram
   (23 → 46 nos 9 laboratórios; 29 → 55 nos 12), nos EUA (15 → 29) e na China (8 → 17). A
   medida que não depende de nome aponta na mesma direção: os recordes próprios na ECI subiram
   de 26 para 41 (+58%), e de 20 para 35 com a exigência de 2 pontos.
3. **A fronteira andou no mesmo ritmo ou pouco mais rápido.** +11,8 pontos em 2025 e +15,5 em
   2026 até 4 de dezembro; nos 12 meses, +17,7 e +19,9. Não há salto de ritmo na nota do
   melhor modelo; o que mudou foi a frequência com que cada laboratório lança.
4. **Os modelos abertos subiram junto, mas a distância parou de cair.** Ela caiu de 9,5 para
   6,8 pontos em 2025 e voltou a 12,0 em 2026.

## 6. O que não se pode afirmar

- **"As empresas reagiram umas às outras."** As datas não mostram isso além do acaso. Entre as
  versões novas de 2026, OpenAI e Anthropic tiveram 4 pares a até 7 dias um do outro, contra
  2,2 esperados se as datas fossem sorteadas (p ≈ 0,15, 5.000 sorteios); OpenAI × Google e
  Anthropic × Google ficaram no esperado. Pode haver reação, mas estes dados não a provam.
- **"Os americanos reagiram aos chineses."** Nenhum modelo chinês chegou a 3 pontos da
  fronteira em 2026; não há lançamento chinês que tenha ameaçado o topo para provocar resposta.
- **"2026 teve mais lançamentos de IA" (no total).** Só +1% na mesma janela.

## 7. Limites

- **Exaustividade da curadoria.** As rodadas direta e inversa reduzem, mas não zeram, o que
  falta. Os dois anos tiveram o mesmo processo, então a falta deve ser parecida.
- **A ECI mede mais modelos em 2026** (85 contra 61 dos 9 laboratórios). Parte do aumento de
  recordes próprios pode vir disso; a proporção de recordes entre os medidos também subiu
  (43% → 48%), o que sugere que o efeito não é só de medição.
- **Cobertura da ECI sobre as versões novas.** Com o nome exato, 15 de 23 versões de 2025 e 40
  de 46 de 2026 têm nota. Várias das que faltam estão na Epoch com tamanho ou data no nome
  (Gemini 2.5 Pro (Mar 2025), Qwen3-235B-A22B, Kimi K2 (Jul 2025), Qwen3.5 397B-A17B, Qwen 3.8
  Max, Grok 4.3 Beta); Grok-3, Grok 4.1, GLM-4.5, GLM-4.6, GLM-5.4 e GPT-5.3-Codex não têm nota.
  A cobertura menor de 2025 pesa contra 2025 só nos recordes próprios, que contam apenas o que
  a Epoch mediu.
- **Datas.** A régua usa a data do lançamento público; a Epoch às vezes usa outra (Gemini 4
  Argon: 30/09 na régua, 13/10 na Epoch). Para recordes, vale a data da Epoch.
- **Nomes.** "Versão nova" depende de como cada empresa numera. Por isso as afirmações sobre
  aceleração se apoiam também nos recordes próprios, que não dependem de nome.
- **Corte em 4 de dezembro.** Os números de 2026 vão mudar até 31/12; a comparação justa é com
  a mesma janela de 2025.

## 8. Como refazer

1. Baixar a aba `Lancamentos` (gviz, ver `scripts/retro-lancamentos.mjs` do Observatório) e o
   `https://epoch.ai/data/eci_scores.csv`.
2. Para cada linha nova de modelo de linguagem dos 12 laboratórios, acrescentar uma linha em
   `2026-12-04-niveis-decisoes.tsv` (ou num arquivo novo datado) com a regra N1 a N8.
   Linha sem decisão não entra nas contagens de versão e de marco de linguagem.
3. Rodar `python automation/revisao/analise/metricas.py <dump.js> <decisoes.tsv> <eci.csv>`.
4. Se algum nível da planilha divergir da tabela, criar uma revisão (`AAAA-MM-DD.json`) com
   `set: {status}`, `de: {status}` e a regra no motivo, e aplicar como diz o `LEIA-ME.md`.
5. Ao mudar uma regra, mudar primeiro o `../radar/CRITERIO.md`, reaplicar a regra a todas as
   linhas dos dois anos e só então recalcular. Mudar regra só para um ano recria o problema
   da seção 1.

## 9. Revisões externas

Depois de escrito, este método foi revisado pelo GPT-6.2 Astra (esforço alto) e pelo Gemini 4
Neon (esforço médio), em pasta separada, sem acesso ao histórico da conversa. O que mudou por
causa deles está em "Histórico", abaixo.

## Histórico

- **04/12/2026**: curadoria simétrica (`2026-12-04-contagem`), regras N1 a N8 e renivelamento
  (`2026-12-04-niveis`).
