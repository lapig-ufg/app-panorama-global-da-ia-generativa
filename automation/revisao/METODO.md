# Método das revisões da régua (2022–2026)

As seções 1 a 9 descrevem a revisão de 2025 × 2026, feita em 04/12/2026. A seção 10 descreve a
régua de 2022–2024, feita em 05/12/2026 com o mesmo método. Os números de 2025 nas seções 1 a 9 são
a fotografia de 04/12; o ajuste de 05/12 está na seção 10: versões de 2025 passam de 24 para 23,
as dos 12 laboratórios de 30 para 29 e as da DeepSeek em 2025 de 3 para 2 (a DeepSeek fica 2 → 2: estável, e não mais a única que caiu).

Revisão feita em 04/12/2026 para a Retrospectiva 2026 do Observatório. Ela responde a duas
perguntas: **2026 teve mais lançamentos de IA que 2025?** e **os grandes laboratórios
aceleraram?** Este arquivo diz o que foi feito, com quais dados, o que se pode afirmar, o que
não se pode e como refazer a conta mais tarde. Ele foi revisado duas vezes pelo GPT-6.2 Astra e pelo
Gemini 4 Neon (seção 9).

## 1. Por que foi preciso revisar

A régua foi montada de jeitos diferentes em cada ano. 2025 veio de uma curadoria exaustiva
feita de uma vez; 2026 veio do radar, lançamento a lançamento, com outro olhar sobre o que é
marco. Comparar os dois anos assim media a diferença de régua, não a diferença de ritmo. Dois
exemplos da primeira conta: o Gemini 2.5 Flash era secundário em 2025, e o radar marcou como
marco os Gemini 3.5 a 3.8 Flash em 2026 (que, conferido, estavam certos: essas versões só
saíram como Flash).

## 2. O que foi feito

1. **Curadoria simétrica** (revisão `2026-12-04-contagem`). 2025 e 2026 foram levantados com o
   mesmo pedido e as mesmas fontes, em duas rodadas: **direta** (a IA curadora lista o que saiu
   em cada mês, por lote de empresas) e **inversa** (parte de catálogos externos, como Artificial
   Analysis, Epoch AI, Hugging Face e blogs dos laboratórios, e procura o que faltou na régua).
   Entraram 832 linhas; 6 linhas existentes mudaram de data ou nome. Curadores: GPT-6.2 Astra e
   Sol (Codex) e DeepSeek V4.1 Flash (opencode); conferência por amostragem do Claude. Os pedidos
   e as listas intermediárias ficaram na pasta de trabalho da sessão e **não foram arquivados**
   (ver seção 7).
2. **Granularidade única** (`../radar/CRITERIO.md`, "Granularidade"): tamanhos e variantes
   técnicas do mesmo lançamento numa linha; irmãos do mesmo dia que só diferem por sufixo de
   tamanho ou velocidade contam uma vez.
3. **Nível por regra escrita** (revisões `2026-12-04-niveis` e `2026-12-04-niveis-2`). Cada linha
   pública de modelo de linguagem dos 12 laboratórios com trilha própria, de dez. 2024 a dez.
   2026, recebeu uma regra (N1 a N8, em `../radar/CRITERIO.md`). A tabela linha a linha
   está em [`2026-12-04-niveis-decisoes.tsv`](2026-12-04-niveis-decisoes.tsv), colunas:
   - `empresa`, `modelo`: a chave da linha na aba `Lancamentos` (com a data);
   - `tipo`: o papel da linha — `versao` (versão nova da linha principal, N1; é o que se conta
     como "versão nova"), `superior` (N2), `nivel` (N3), `atualizacao` (N4), `especializada` e
     `modo` (N5), `aberto` (N6), `recorde` (N7), `primeiro` (N8);
   - `nivel`: `publicado` (marco) ou `secundario`;
   - `regra` e `nota`: a regra que decidiu e o porquê, com as notas da ECI quando usadas.
   A primeira revisão (27 mudanças) foi substituída antes de ser aplicada pela segunda, que
   incorpora as correções das revisões externas: 34 mudanças de nível ou data e 2 lançamentos
   que faltavam (QwQ-32B e GPT-5 Pro, achados ao cruzar com a ECI). Lista com o motivo de cada
   uma em [`2026-12-04-niveis-2.md`](2026-12-04-niveis-2.md).
4. **Inclusão e nível por regra para todo o resto** (revisão `2026-12-04-regras`, depois
   substituída pela `2026-12-04-regras-2`; ver o item 5). As 841 linhas públicas de 2025 e 2026 fora da
   tabela anterior (245 ferramentas, 169 de vídeo e imagem, 207 de áudio, ciência e robótica, 220
   modelos de linguagem de outras empresas) receberam uma regra (I, F, M ou L, em
   `../radar/CRITERIO.md`). Como foi feito:
   - quatro lotes, um por tipo, com o histórico completo de cada empresa na régua e, para
     ferramentas, os posts do Hacker News com o nome no título de 3 dias antes a 14 dias depois do
     lançamento (busca no hn.algolia.com, `analise/hn.py`); o DeepSeek V4.1 Flash aplicou as regras
     linha a linha e listou as ambiguidades;
   - as ambiguidades mudaram as regras três vezes, sempre para os dois anos: a "série principal"
     saiu (escolha frágil); a "trilha de 3 linhas" saiu (deixava o Sora 2 de fora); o "primeiro da
     empresa" saiu (favorecia 2025, quando a régua começou a acompanhar ferramentas); e "versão
     inteira nova" passou a ser lida no nome oficial, porque exigir a versão anterior na régua
     punia 2025 (a régua quase não tem mídia, ferramentas e modelos de outras empresas antes de 2025:
     Veo 2, Kling 2.0, Gen-4, Midjourney V7, Mistral Small 3 e Olmo 2 ficavam secundários só por isso);
   - a última aplicação das regras foi conferida e, onde a regra é mecânica (número da versão),
     feita pelo Claude com scripts (`analise/regras/`), com a lista de diferenças para a rodada do
     DeepSeek; as notas de cada linha dizem o fato que decidiu.
   A tabela linha a linha está em [`2026-12-04-regras-decisoes.tsv`](2026-12-04-regras-decisoes.tsv)
   (colunas `chave`, `decisao`, `regra`, `tipo`, `nota`, `lote`; `descartado` = status `rejeitado`
   na planilha). Os lotes, as ambiguidades de cada rodada e os scripts estão em `analise/regras/`.
5. **Segunda revisão externa** (revisão `2026-12-04-regras-2`, a que vai para a planilha). O GPT-6.2
   Astra e o Gemini 4 Neon revisaram as regras, a aplicação e as contas (seção 9). As regras
   mudaram de novo para os dois anos (versão inteira nova, derivados, F1, "primeiro de um tipo"),
   45 decisões foram corrigidas e 23 lançamentos que faltavam entraram (9 de 2025 e 14 de 2026).
   O script [`analise/regras/revisao2.py`](analise/regras/revisao2.py) aplica as correções, com a
   regra e o fato de cada uma, e gera a revisão comparando **todas** as decisões (as duas tabelas)
   com a planilha inteira: 376 mudanças e 25 lançamentos novos (os 23 e os 2 da conferência com a
   ECI). Lista em [`2026-12-04-regras-2.md`](2026-12-04-regras-2.md). A busca no Hacker News foi
   refeita sem depender do nome da linha: [`analise/regras/HN-VARREDURA.md`](analise/regras/HN-VARREDURA.md).
6. **Conferência independente da direção**: o catálogo de modelos da Artificial Analysis também
   cresceu de um ano para o outro (192 → 227 modelos; 34 → 47 empresas, 1º jan. a 4 dez.). Ele
   não é independente da régua (serviu de fonte na rodada inversa) e cobre só modelos, não
   ferramentas nem mídia; as notas dele não foram usadas porque o índice mudou de versão no
   meio do período.

## 3. Grupos e janelas

- **9 laboratórios de fronteira**: os que tiveram, em 2025 ou 2026, um modelo a até 10 pontos
  do melhor modelo do mundo na ECI no dia do lançamento. EUA: OpenAI, Anthropic, Google, xAI,
  Meta. China: DeepSeek, Alibaba, Moonshot AI, Zhipu AI. O script confere o corte: os 9 ficam
  entre 0 e 7,5 pontos; o 10º (ByteDance) fica a 11,8. A escolha olha os dois anos de uma vez, e
  Meta, Moonshot e Zhipu se aproximaram ou passaram a ser medidas só no fim de 2025 ou em 2026;
  por isso a seção 4 mostra também o recorte dos laboratórios já medidos antes de 2025.
- **12 laboratórios**: os 9 mais MiniMax, ByteDance e Tencent (trilha própria na régua, mas
  longe da fronteira).
- **Janelas**: 1º de janeiro a 4 de dezembro de cada ano (a revisão foi feita em 4/12/2026).
  A janela de 12 meses até 4 de dezembro só serve para a ECI: dezembro de 2024 não passou pela
  curadoria simétrica (4 linhas públicas na régua, contra 62 em dezembro de 2025, 45 delas de 5 a 31/12).

### 3b. Camada "laboratórios de fronteira e sua história" no site (05/12/2026)

Com a régua desde o ChatGPT (30/11/2022), a vista inicial do site deixou de usar o grupo da seção 3
como lista fixa. Regra única, discutida com o GPT-6.2 Astra high (duas rodadas, em
`C:\Users\amara\pesquisas-2026-12-05\fronteira\`):
- **Grupo recente:** laboratórios com um modelo público a até 10 pontos do líder na ECI nos
  **24 meses até o corte**. A camada mostra a história inteira deles.
- **Por ano:** laboratório fora do grupo recente que chegou a até 10 pontos do líder num ano civil
  entra na camada **só naquele ano**. A camada só soma; não tira nada da história do grupo recente.
- **Líder** é a maior nota entre os modelos públicos já abertos no dia. **Data** é a da abertura ao
  público (a da régua, como manda o `CRITERIO.md`), não a da API ou do artigo. Modelos restritos
  (LLaMA, fev./2023) e não lançados não contam. Laboratório-ano **sem modelo medido** não qualifica
  (é desconhecido, não "longe"); a tabela distingue os dois casos.

Resultado no corte de 04/12/2026 (`analise/camada.py`; tabela por laboratório e ano em
[`analise/camada-fronteira.md`](analise/camada-fronteira.md), com modelo, líder e distância): o
grupo recente são os mesmos 9 da seção 3 (ByteDance a 11,8; Microsoft a 11,9; Thinking Machines a
13,2), e por ano entra só a **Mistral em 2023 e 2024** (Mixtral 8x7B a 8,3 do GPT-4; Mistral Large 2
a 3,5 do Claude 3.5 Sonnet). A Microsoft só passaria do corte com as datas da ECI: o o1 abriu ao
público em 05/12/2024 (a ECI usa 17/12, da API), o que deixa o Phi-4 a 11,9; o phi-3-small abriu
em 21/05/2024 (a ECI usa a data do artigo, 23/04), depois do GPT-4o: 11,7. Na vista inicial do
site, 135 → 138 marcos de linguagem.

Se um laboratório do grupo recente passar 24 meses sem modelo a até 10 pontos, ele sai do grupo, e
os anos em que não chegou perto saem da camada (continuam em "Todas as empresas").

A seção 3 continua sendo a definição da comparação 2025 × 2026 e da Retrospectiva 2026 (lista fixa
em `scripts/retro-lancamentos.mjs` do Observatório). As regras N do `CRITERIO.md` valem para os 12
laboratórios desta revisão e não acompanham a camada do site. No site, a lista está em
`src/panoramaTimeline.ts` (`FRONTIER_LABS` e `FRONTIER_BY_YEAR`); recalcular com `camada.py` quando a
ECI ou a régua mudarem, e a cada ano.

## 4. Métricas

Geradas por [`analise/metricas.py`](analise/metricas.py) a partir da aba `Lancamentos` (gviz),
da tabela de decisões e do `eci_scores.csv` da Epoch AI, ambos de 04/12/2026, com a revisão
`2026-12-04-regras-2` aplicada em ensaio (`--ensaio`, que confere o valor de antes de cada mudança,
como o Apps Script). O nível vem da planilha; o script lista no fim qualquer divergência entre a
planilha e a tabela de níveis (zero nesta conta). Saída completa, com as tabelas por
laboratório e por categoria, em [`analise/metricas-2026-12-04.md`](analise/metricas-2026-12-04.md).

**Régua (1º jan. a 4 dez.)**

| Medida | 2025 | 2026 |
|---|---|---|
| Lançamentos na régua (marcos + secundários, acesso público) | 472 | 481 |
| Os mesmos, contados por empresa-dia | 394 | 424 |
| Empresas com lançamento | 88 | 90 |
| Versões novas da linha principal, 9 labs (EUA / China) | 24 (16 / 8) | 46 (29 / 17) |
| Versões novas da linha principal, 12 labs | 30 | 55 |
| Marcos de modelos de linguagem, 9 labs | 34 | 55 |

Por tipo, total e marcos (proporção de marcos):

| Tipo | 2025 | 2026 |
|---|---|---|
| Linguagem | 191 (61; 32%) | 213 (91; 43%) |
| Ferramentas | 106 (37; 35%) | 88 (29; 33%) |
| Áudio | 68 (18; 26%) | 82 (25; 30%) |
| Imagem | 37 (13; 35%) | 45 (14; 31%) |
| Vídeo | 41 (13; 32%) | 34 (12; 35%) |
| Ciência e robótica | 29 (4; 14%) | 19 (5; 26%) |

A mesma regra não obriga as proporções a coincidirem: elas dependem do que cada ano lançou. A alta
na linguagem vem da cadência dos grandes laboratórios (item 2 da seção 5); em ciência e robótica as
bases são pequenas (4 e 5 marcos).

Versões novas por laboratório, 2025 → 2026: OpenAI 6 → 7, Anthropic 4 → 7, Google 2 → 6,
xAI 3 → 5, Meta 1 → 4, DeepSeek 3 → 2, Alibaba 1 → 5, Moonshot 2 → 5, Zhipu 2 → 5. Subiu em
8 dos 9; só a DeepSeek caiu.

**ECI (Epoch AI)**

| Medida | 2025 (1º jan.–4 dez.) | 2026 (1º jan.–4 dez.) | 12 meses até dez. 2025 | 12 meses até dez. 2026 |
|---|---|---|---|---|
| Melhor nota, início → fim | 141,2 → 153,0 | 157,3 → 172,9 | 135,3 → 153,0 | 153,0 → 172,9 |
| Avanço da fronteira (pontos) | +11,8 | +15,5 | +17,7 | +19,9 |
| Avanço sem modos de mais computação (Pro, Heavy) | +11,8 | +18,4 | +17,7 | +19,9 |
| Recordes gerais | 6 | 7 | 7 | 8 |
| Recordes próprios, 9 labs, ganho > 1 ponto | 25 | 41 | 27 | 43 |
| Idem, ganho > 2 / > 3 / > 4 / > 5 pontos | 19 / 15 / 12 / 8 | 35 / 20 / 12 / 5 | 21 / 17 / 14 / 10 | 37 / 22 / 14 / 7 |
| Laboratório-dias com modelo medido, 9 labs | 48 | 74 | 52 | 77 |
| Ganho mediano desses recordes (pontos) | 3,9 | 2,9 | 4,2 | 3,1 |
| Recordes próprios (> 1 ponto) dos 7 labs medidos antes de 2025 e também em 2025 até o corte | 24 em 46 laboratório-dias (52%) | 33 em 64 (52%) | — | — |

**Recorde próprio**: dia em que o melhor modelo medido de um laboratório supera o melhor
anterior do próprio laboratório por mais que o limiar. A estreia de um laboratório na ECI não
conta. Não depende de nome nem do nível na régua. As 16 notas da ECI sem organização (todas
anteriores a 2025) foram atribuídas pelo nome quando são de um dos 12 laboratórios (PaLM 2 ao
Google, Qwen e CodeQwen à Alibaba, DeepSeek-Coder à DeepSeek, chatglm2-6b à Zhipu); assim a Zhipu
passa a ter nota desde 2023, mas não entra no recorte dos 7 porque não teve modelo medido em 2025
até o corte.

**Diferença entre os avanços** (2026 − 2025), com intervalo aproximado a partir dos intervalos de
90% da ECI nas quatro pontas: +3,7 pontos de 1º de janeiro ao corte (±4,9 supondo erros
independentes; ±9,2 no pior caso, somando as meias-larguras); +6,6 sem modos de mais computação
(±4,5 ou ±8,5); +2,2 nos 12 meses (±4,7 ou ±9,0).

Distância entre o melhor fechado e o melhor aberto: 9,5 pontos em 31/12/2024; 6,8 em 4/12/2025;
11,1 em 31/12/2025 (o GPT-5.2 Pro, de 11/12, abriu a distância); 12,0 em 4/12/2026. Dentro de 2026
ela chegou a 5,6 pontos em 16/07 (Kimi K3) antes de abrir de novo.

## 5. O que se pode afirmar

1. **A régua registrou totais próximos nos dois anos.** De 1º de janeiro a 4 de dezembro, 472
   lançamentos em 2025 e 481 em 2026 (+2%): mais de um por dia nos dois anos. Contando uma vez por
   empresa e dia, 394 e 424 (+8%), porque 2025 teve mais anúncios em várias linhas. Os dois números
   estão dentro do que a cobertura da curadoria pode mudar (seção 7); por isso a afirmação é sobre
   o que a régua registrou, não sobre o total real do mercado. A composição mudou: mais modelos de
   linguagem (191 → 213) e áudio (68 → 82), menos ferramentas (106 → 88).
2. **Os laboratórios acompanhados lançaram versões principais com mais frequência.** As versões
   novas da linha principal quase dobraram (24 → 46 nos 9 de fronteira; 30 → 55 nos 12), nos EUA
   (16 → 29) e na China (8 → 17), e subiram em 8 dos 9 laboratórios. A medida que não depende de
   nome vai na mesma direção: os recordes próprios na ECI passaram de 25 para 41. A proporção de
   recordes entre os laboratório-dias medidos ficou parecida (52% e 55%; nos 7 laboratórios já
   medidos antes de 2025, 24 em 46 e 33 em 64, 52% nos dois anos): houve mais recordes porque houve
   mais lançamentos medidos, cada um com a mesma chance de ser recorde.
3. **O que aumentou foi a cadência, não o tamanho dos saltos.** Os recordes próprios com ganho
   de mais de 4 pontos ficaram iguais (12 e 12), os de mais de 5 pontos caíram (8 → 5) e o ganho
   mediano dos recordes caiu de 3,9 para 2,9 pontos. A afirmação vale para os recordes medidos pela
   Epoch, cuja cobertura cresceu (48 → 74 laboratório-dias).
4. **A fronteira continuou avançando, com estimativa central maior em 2026.** +11,8 pontos em 2025 e
   +15,5 em 2026 até 4 de dezembro (+18,4 sem contar modos de mais computação); +17,7 e +19,9 nos 12
   meses. A diferença entre os anos (+3,7; +6,6 sem modos; +2,2 nos 12 meses) fica dentro da
   incerteza combinada das quatro notas que entram na conta (cerca de ±4,5 a ±4,9 pontos supondo
   erros independentes). Não afirmamos nem aceleração nem desaceleração.
5. **Os modelos abertos subiram junto, mas a distância para os fechados era maior no corte de
   2026.** Ela caiu de 9,5 para 6,8 pontos ao longo de 2025, abriu para 11,1 em dezembro de 2025,
   voltou a cair até 5,6 em julho de 2026 (Kimi K3) e terminou o corte de 2026 em 12,0.

## 6. O que não se pode afirmar

- **"As empresas reagiram umas às outras."** O teste exploratório foi inconclusivo. Entre as
  versões novas de 2026, OpenAI e Anthropic tiveram 4 pares a até 7 dias um do outro, contra 2,2
  esperados num sorteio das datas (p ≈ 0,14; com 8 dias, 5 contra 2,4, p ≈ 0,07). Os 4 pares têm
  a OpenAI saindo de 0 a 7 dias depois da Anthropic (p ≈ 0,02 nesse recorte), mas essa direção
  foi escolhida depois de ver os dados, a amostra é de 7 versões de cada lado e os dois
  laboratórios lançaram quase todas as versões de 2026 às terças e quintas. Num sorteio que mantém
  os dias da semana de cada versão da OpenAI, os valores sobem para p ≈ 0,21 (±7 dias) e p ≈ 0,03
  (direcional). É um padrão a observar, não uma prova.
  OpenAI × Google e Anthropic × Google ficaram no esperado. O teste não diz quem respondeu a
  quem, nem cobre reação por preço ou por produto.
- **"Os americanos reagiram aos chineses."** Os dados não testam isso. O modelo chinês mais
  perto da fronteira em 2026 ficou a 5,6 pontos (Kimi K3, 16/07); pressão por preço ou por
  pesos abertos não aparece na ECI.
- **"2026 teve mais lançamentos de IA" (no total).** Foram 481 contra 472 na mesma janela, e a
  revisão externa achou mais lançamentos faltando em 2026 (14) que em 2025 (9).
- **"A fronteira acelerou"** (ou desacelerou). A diferença entre os avanços está dentro da
  incerteza (item 4 da seção 5).
- **"Os saltos de capacidade ficaram maiores."** Os grandes saltos não aumentaram (item 3).

## 7. Limites

- **Exaustividade da curadoria.** As rodadas direta e inversa reduzem, mas não zeram, o que
  falta, e não há como provar que a chance de achar um lançamento foi igual nos dois anos: em
  2025, a maioria das linhas veio da revisão simétrica; em 2026, uma parte maior veio do radar. Os
  curadores são IAs de 2026, que podem lembrar melhor de 2026. Uma diferença de poucas linhas
  empata os totais. A segunda revisão externa ainda achou 23 lançamentos faltando (9 de 2025 e 14
  de 2026): 14 pela varredura do Hacker News, simétrica, e 9 ao conferir versões e anúncios
  (Seedream 5.0 Lite, Claude for Outlook, LTX Desktop, Ring-2.5-1T, Granite 4.0 Speech e Vision,
  MAI-Transcribe-2, HunyuanImage 2.0, Hunyuan3D 3.0). Projetos de pessoas ou de empresas sem linha
  na régua com post de 500+ no HN ficaram de fora nos dois anos (4 em cada; lista em
  `analise/regras/HN-VARREDURA.md`).
- **Sinais externos.** O Hacker News mede repercussão entre desenvolvedores: favorece ferramentas
  de programação e quase não registra mídia (por isso a regra de mídia não usa o HN). O limiar de
  500 pontos é uma escolha. A busca baixa todos os posts de 500+ do período e os liga às linhas à
  mão (`analise/regras/HN-VARREDURA.md`); um post com título que não cita produto nem empresa de IA
  pode ter escapado. A janela vai até 14 dias depois do lançamento: as linhas de 20/11 a 04/12/2026
  ainda não a completaram (em 2025 a mesma faixa estava completa); refazer depois de 18/12/2026.
- **Derivados.** A I2 rejeita modelos que declaram partir dos pesos de outra empresa. A base foi
  conferida nos anúncios e fichas dos modelos de linguagem de outras empresas que eram marco ou
  citavam a base; um modelo que não declara a base entra.
- **Janela de 30 dias da N1.** Nos 12 laboratórios, o marco de uma versão que abre com nível menor
  passa para o nível de cima que chega em até 30 dias. Uma N1 de 2026 com a janela aberta no corte
  é provisória; em 2025 a janela já estava fechada. Para mídia, ferramentas e outras empresas não
  há janela (vale a primeira liberação), justamente para o corte não mudar a decisão.
- **Versão pelo nome.** "Versão inteira nova" depende de como cada empresa numera. O efeito é o
  mesmo nos dois anos, mas uma empresa que pula números ganha mais marcos.
- **Regras com julgamento.** N1 a N8 reduzem, mas não eliminam, a escolha do curador: o que é
  "nível de cima" (N1), o que é "família" (N6) e o que é "primeiro" (N8). As decisões
  discutíveis estão anotadas no TSV.
- **Granularidade.** Ainda há anúncios em duas linhas (Jamba Large 1.6 e Jamba Mini 1.6) e em
  uma (GPT-5.4 mini e nano). Contando uma vez por empresa e dia, o total vai de 394 para 424
  (+8%, contra +2% por linha): a direção é a mesma, a magnitude não. As duas unidades vão juntas
  na afirmação 1 da seção 5.
- **Cobertura e incerteza da ECI.** A Epoch mediu mais modelos em 2026 (74 laboratório-dias
  contra 48). A proporção de recordes entre os medidos ficou parecida (52% e 55%), então o
  aumento de recordes acompanha o aumento de lançamentos medidos. Das versões novas, 20 de 24
  (2025) e 44 de 46 (2026) têm nota, contando nomes equivalentes (Gemini 2.5 Pro (Mar 2025),
  Grok 3, Kimi K2 (Jul 2025), Qwen3.5 397B-A17B...); sem nota: Kimi K1.5, GLM-4.5, GLM-4.6,
  Grok 4.1, GPT-5.3-Codex e GLM-5.4. Cada nota tem um intervalo de 90% de alguns pontos (o do Claude Fable 5.2 vai de 169,5
  a 176,5); os limiares de 1 e 2 pontos usam só a estimativa central, e a diferença entre os
  avanços de dois anos soma a incerteza de quatro notas (seção 4).
- **Seleção do grupo de fronteira** olhando os dois anos (seção 3).
- **Datas.** A régua usa a data da abertura ao público; a Epoch às vezes usa outra. Os recordes
  usam a data da Epoch; versões e marcos, a da régua.
- **Nomes.** "Versão nova" depende de como cada empresa numera (a Meta passou de 1 para 4 versões e a
  Alibaba de 1 para 5; a Anthropic manteve duas linhas em paralelo, Opus e Fable). Por isso a cadência
  também é medida pelos recordes próprios, que não dependem de nome.
- **Corte em 4 de dezembro.** Os números de 2026 vão mudar até 31/12; a comparação justa é com
  a mesma janela de 2025. N1 aberta há menos de 30 dias no corte é provisória.
- **Material da curadoria.** Os pedidos e as listas intermediárias das rodadas direta e inversa
  não foram arquivados. A conta (seção 4) se refaz com os arquivos deste repositório; a busca de
  lançamentos, não.

## 8. Como refazer

1. Baixar a aba `Lancamentos` (gviz: `https://docs.google.com/spreadsheets/d/<planilha>/gviz/tq?sheet=Lancamentos&tqx=responseHandler:cb`)
   e o `https://epoch.ai/data/eci_scores.csv`, e guardar os dois com a data.
2. Decidir cada linha pública nova pela regra do `../radar/CRITERIO.md`: modelos de linguagem dos
   12 laboratórios na tabela `*-niveis-decisoes.tsv` (N1 a N8); o resto na tabela
   `*-regras-decisoes.tsv` (I, F, M, L). Para ferramentas e recursos, baixar os posts de 500+ do
   período (`analise/regras/hn500_baixar.py`) e ligar cada um à sua linha, como em
   `analise/regras/HN-VARREDURA.md`. Para versões x.y, conferir no histórico oficial se já saiu
   outra do mesmo inteiro. Para lotes grandes, o modelo de pedido está em
   `analise/regras/*/PEDIDO.md`. Comparar as decisões dos dois anos em casos parecidos (o mesmo
   tipo de nota, a mesma regra) é a conferência que achou mais erros.
3. Rodar `python automation/revisao/analise/metricas.py <dump.js> <decisoes.tsv> <eci.csv> [--corte MM-DD]`.
   Para ver o efeito de uma revisão antes de aplicá-la, `--ensaio <revisao.json>`.
4. Se algum nível da planilha divergir da tabela (o script lista as divergências no fim), gerar
   a revisão com um script como `analise/regras/revisao2.py`, que compara as duas tabelas com a
   planilha inteira, e aplicar como diz o `LEIA-ME.md`.
5. Ao mudar uma regra, mudar primeiro o `../radar/CRITERIO.md`, reaplicar a regra a todas as
   linhas dos dois anos e só então recalcular. Mudar regra só para um ano recria o problema
   da seção 1.
6. Para comparar 12 meses, curar antes dezembro do ano anterior com o mesmo processo.

## 9. Revisões externas

O método, as regras, a tabela e o script foram revisados em 04/12/2026 pelo GPT-6.2 Astra
(esforço alto) e pelo Gemini 4 Neon (esforço médio), em pasta separada, sem o histórico da
conversa. Os dois reproduziram o script. O que mudou por causa deles:

- **Níveis** (apontados pelos dois): DeepSeek-R1-0528, Qwen3-2507 e DeepSeek-V3.2-Exp bateram o
  recorde dos abertos e viraram marco (N7, que agora diz valer para atualizações); o o4-mini
  virou versão nova (N1 vale por versão, não por anúncio); o Gemini 4 Argon e o Carbon ganharam
  a data da abertura ao público (13/10 e 10/11) e o marco da versão 4 passou
  para o Carbon; N2 passou a valer para qualquer modelo posterior da mesma versão; N6 ganhou
  definição (a liberação aberta principal de cada versão), o que fez do Qwen3.6 aberto e do Muse
  Spark Open marcos e do Muse Glimmer secundário.
- **Script**: estreia na ECI não conta como recorde próprio; unidade laboratório-dia; limiares
  de 1 a 5 pontos; distância fechado–aberto calculada com o melhor fechado; sorteio sem
  reposição em 338 dias (o anterior usava 337) e em dias úteis; janelas de 7 e 8 dias e
  direcional; checagem do grupo de fronteira; nomes equivalentes na cobertura.
- **Conclusões**: "os grandes laboratórios aceleraram" virou "lançaram versões com mais
  frequência; os grandes saltos não aumentaram"; a reação entre empresas passou de "não se
  sustenta" para "inconclusivo, com um padrão direcional a observar"; a janela de 12 meses saiu
  da régua.
- **Sem exceções nominais** (decisão do Victor depois das revisões): a regra C1 saiu; o GPT-5.2 Pro
  segue a N5 e é secundário, como os outros Pro.
- **Não acatado**: o Neon propôs atualizar o máximo do recorde próprio só quando o limiar é
  superado. Mantivemos o máximo real (um modelo melhor é o novo melhor, mesmo por pouco), que é
  o mais conservador; a decisão está escrita na seção 4.

### Segunda rodada (04/12/2026, depois das regras I, F, M e L)

Mesmo processo: pasta separada com as regras, as duas tabelas, a revisão, o script e os dados. O
Neon apontou 12 problemas e o Astra 17; quase todos se confirmaram na conferência. Mudou:

- **Regra antiga ainda aplicada**: 5 decisões de imagem ainda usavam a "trilha" (ADM 3 Cloud e
  Recraft V4 viraram marco); a Speech-02 e a TRELLIS.2 ainda exigiam a antecessora na régua (marco,
  como o Hailuo 02); o Zed 1.0 ficou secundário enquanto o Cursor 1.0 era marco (os dois são marco).
- **Versão inteira nova**: o texto dizia ao mesmo tempo que "decimal é secundário" e que o Gemini
  3.1 Flash TTS abria a geração 3. Agora o decimal que abre o inteiro conta, conferido no histórico
  oficial (fora da régua também); a conferência achou HunyuanImage 2.1, Hy3D 3.6 e Granite Speech
  4.1 decimais de versões que faltavam na régua, e as versões que abriam o inteiro entraram. A
  primeira liberação passou a ser o marco em mídia, ferramentas e outras empresas (sem a janela de
  30 dias, que usava informação de depois do corte em 2025: FLUX.2). O nome técnico oficial manda
  (Nano Banana 2 é o Gemini 3.1 Flash Image: secundário). Olmo 2 32B: nível de versão de 2024.
- **Derivados**: K2 Think, Intern-S1, DR Tulu, MolmoWeb, SWE-2 e Composer 2.5 declaram base de
  outra empresa e saíram (I2), como já tinham saído o SWE-2.1 e os Hermes.
- **Primeiro de um tipo**: dos 8 marcos, só o Mercury Coder ficou; os outros tinham predecessor
  (BitNet, Kling O1, Marble), recorte de qualificadores (MiMo-Embodied, MIRA), fonte só dos autores
  (TerraMind) ou eram derivados (Intern-S1). A regra agora pede predecessor e fonte que compare.
- **Hacker News**: a busca exigia o nome da régua no título; refeita com todos os posts de 500+
  (14 linhas novas, 8 decisões; F1 passou a valer também para cliente novo, como o Codex app).
- **Conta**: a incerteza da ECI estava mal usada ("diferença menor que ±2", sendo de 3,7); agora há
  um intervalo para a diferença entre avanços. Entraram a mediana dos ganhos, a contagem por
  empresa-dia na afirmação principal, o mínimo da distância fechado–aberto em 2026, as notas da ECI
  sem organização, o sorteio que mantém os dias da semana (p = 0,21 e 0,03, contra 0,16 e 0,02) e
  a conferência do ensaio.
- **Não acatado**: o Neon sugeriu rebaixar o Vidu S2 (o Vidu S1, de julho de 2026, existe; o S2 é
  versão inteira da série S). O Astra sugeriu acrescentar o Composer 2 (é derivado do Kimi K2.5:
  fica fora pela I2).

## 10. A régua de 2022 a 2024 (05/12/2026)

A pedido do Victor, a régua foi completada para trás com o mesmo método de 2025 × 2026. A régua
começa no ChatGPT (30/11/2022), o início público do boom; 122 itens anteriores a ele ficaram de fora.

As seções 1 a 9 são a fotografia de 04/12/2026. O ajuste de 05/12/2026 muda a contagem de versões
de 2025 de 24 → 23 e a dos 12 laboratórios de 30 → 29; onde o texto antigo diz "só a DeepSeek
caiu" ou 24 → 46 / 30 → 55, vale esta nota.

- **Busca simétrica por ano.** Um GPT-6.2 Sol high fez a rodada direta (empresas dos lotes A, B e C)
  e um DeepSeek V4.1 Flash max fez a inversa (famílias de 2025 voltando no tempo e catálogos
  externos), em paralelo e sem ver um o outro. A junção somou os dois sem repetir o mesmo lançamento
  e aplicou a granularidade do critério.
- **Sinais e regras.** Varredura dos 2.811 posts de 500+ do Hacker News de 27/11/2022 a 14/01/2025
  e ECI da Epoch até 2024; quatro lotes de regras (N, C, B e A), como em 2025 e 2026, com as 35
  linhas que já estavam na régua decididas junto.
- **Revisões externas.** GPT-6.2 Astra (32 achados) e Gemini 4 Neon high (26), conferidos contra as
  decisões de 2025 e 2026; quando divergiram, valeu o que 2025 e 2026 fizeram. Resultado: 89
  correções e 29 lançamentos que faltavam.
- **Números.** A revisão insere 570 lançamentos e muda 17 linhas de 2022–2024; com os ajustes de
  2025 (JASCO e Runway Frames entram; Firefly Video e Jamba Mini 1.6 saem), o total fica em 12
  linhas em 2022, 198 em 2023, 392 em 2024 e 517 em 2025 (158 marcos).
- **Limite de comparação.** As regras de marco favorecem os anos em que as séries já estão na
  segunda versão: a primeira versão de uma série é secundária, e quase todas nasceram em 2023–2024.
  Comparar o total de linhas entre os anos é defensável; comparar marcos entre 2023–2024 e 2025–2026
  pede essa ressalva, ou uma contagem à parte de estreias de série.
- **Ajuste de 2025.** O DeepSeek-R1-Lite-Preview (20/11/2024) abriu a versão R1; o R1 de 20/01/2025
  continua marco, mas pela N6 (pesos abertos), e deixa de contar como versão nova de 2025. A
  Retrospectiva passa de 24 → 46 para 23 → 46, e a DeepSeek passa de 3 → 2 para 2 → 2 (estável; a alta continua em 8 dos 9).
- **Arquivos.** `automation/revisao/2026-12-05-anos-2022-2024.json` (revisão aplicada pelo relógio),
  `...-decisoes.tsv` (decisão de cada linha) e o relatório completo em
  `C:\Users\amara\pesquisas-2026-12-05\regua-2022-2024\RELATORIO.md`.

## Histórico

- **04/12/2026**: curadoria simétrica (`2026-12-04-contagem`); regras N1 a N8;
  renivelamento (`2026-12-04-niveis` e `2026-12-04-niveis-2`, não aplicadas); regras I, F, M e L
  para todo o resto e revisão `2026-12-04-regras`; segunda revisão externa e revisão
  `2026-12-04-regras-2`, a que vai para a planilha (substitui todas as anteriores não aplicadas).
