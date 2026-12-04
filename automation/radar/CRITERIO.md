# Critério de curadoria da régua

Este é o critério usado para decidir o que entra na régua e com qual peso. Ele foi
escrito em dezembro de 2026, quando a fila de 75 pendentes foi revisada, e segue o
padrão do que já estava publicado. O radar sugere um nível; quem decide é o curador,
na PWA (`admin/`). Em 04/12/2026 entraram três regras: o que conta como acesso
público, como tratar irmãos do mesmo anúncio e quais ferramentas aparecem na régua
padrão. No mesmo dia entraram a regra de granularidade e as regras de nível dos modelos
de linguagem (N1 a N8, abaixo), aplicadas a 2025 e 2026 inteiros. O método da revisão
e como refazê-la estão em [`../revisao/METODO.md`](../revisao/METODO.md).

## O que conta como lançamento

Entra o que **qualquer pessoa pode usar**: pesos para baixar, API aberta, app, beta
pública ou assinatura paga (inclusive cara). Não entra, por enquanto, o que só
parceiros escolhidos, governos ou uma lista de espera podem usar. Quando abrir ao
público, entra com a **data da abertura**, e a data do anúncio fica no impacto.

## Os três destinos

| Decisão | Status na planilha | Onde aparece |
|---|---|---|
| **Marco** | `publicado` | Régua padrão e ampliada, em pílula cheia |
| **Secundário** | `secundario` | Só na régua ampliada, em pílula compacta (vale também para ferramentas) |
| **Restrito** | `restrito` | Em lugar nenhum. Lançamento real, mas só para parceiros, governos ou lista de espera; a linha fica guardada e volta como marco ou secundário quando abrir ao público |
| **Rejeitar** | linha apagada de `Pendentes` | Em lugar nenhum |

### Marco

Lançamento que muda o panorama. Na prática, um destes casos:

- **Modelo principal de um laboratório acompanhado**, seja uma geração nova ou uma versão
  principal nova. Exemplos: Gemini 4 Carbon, GPT-6.1 Sol, Claude Fable 5.1, Grok 4.7. Para
  os modelos de linguagem, o que é "principal" está nas regras N1 a N8.
- **Continuidade de uma série que já é marco.** Se a versão anterior é marco, a nova
  também é. Exemplos: Muse Spark 1.2 (o 1.3 é marco) e MAI Code 2 (o MAI-Code-1 é marco).
- **Um "primeiro" claro**: primeiro modelo de uma empresa ou primeiro de um tipo.
  Exemplos: Amazon Ergo (primeiro modelo aberto de fronteira da Amazon), Inkling (primeiro
  da Thinking Machines) e CellGemma (primeiro modelo aberto do Google para biologia celular).
- **Geração nova de uma família de mídia de referência**, como Qwen-Image-3.0, FLUX 3 e
  GPT-Live-1 (voz que virou o padrão do ChatGPT).
- **Ferramenta marcante**: agente, harness, IDE ou app que muda o uso. Exemplos: Claude Code,
  Codex, Antigravity, Dots e OpenCode. Vale também para harness que roda sobre modelos de
  outras empresas, quando muda o jeito de trabalhar do usuário (primeiro agente de terminal
  de um laboratório, agente para quem não programa) ou vira infraestrutura de outros
  projetos (o Pi, base do OpenClaw). Orquestradores vendidos como "modelo" (Sakana Fugu)
  são ferramenta: o desempenho vem dos modelos que eles coordenam.

Sinais que reforçam (nenhum decide sozinho): 500 pontos ou mais no Hacker News; nota
perto da fronteira na Artificial Analysis; modelo aberto grande de laboratório relevante.

### Irmãos do mesmo anúncio

Anúncio com vários modelos continua com **uma linha por modelo**, mas só o **mais capaz**
é marco; os outros são secundários. Exemplos: GPT-6.2 Astra (marco) e GPT-6.2 Sol;
GPT-6 Astra (marco) e GPT-6 Luna. Modelos de **versões diferentes** no mesmo anúncio são
julgados cada um pela regra N1 (o3 e o4-mini, abaixo).

Exceção: irmãos que contam **histórias diferentes** são julgados cada um pelo próprio
critério. São os casos de um modelo e uma ferramenta (Claude 3.7 Sonnet e Claude Code),
de um modelo aberto e um fechado, ou de tipos diferentes (texto e imagem).

### Nível dos modelos de linguagem (regras N1 a N8)

Valem para os modelos de linguagem de qualquer empresa e foram aplicadas linha a linha aos
12 laboratórios com trilha própria (OpenAI, Anthropic, Google, xAI, Meta, DeepSeek, Alibaba,
Moonshot AI, Zhipu AI, MiniMax, ByteDance e Tencent) em 2025 e 2026. A decisão de cada linha,
com a regra usada, está em [`../revisao/2026-12-04-niveis-decisoes.tsv`](../revisao/2026-12-04-niveis-decisoes.tsv).
"Nota" é o Epoch Capabilities Index (ECI) da Epoch AI.

Antes do nível vem o acesso: linha `restrito` não recebe nível (ver "O que conta como lançamento").
A data de cada linha é a da abertura ao público, também para decidir as janelas abaixo.

| Regra | Nível | Quando |
|---|---|---|
| **N1** | marco | Primeira liberação de uma **versão nova da linha principal** (o número muda: 5 → 5.1, o3 → o4; ou uma linha nova, como Muse). A versão é o número, não o anúncio: o o4-mini é N1 mesmo tendo saído no dia do o3. Se a versão abre com um nível menor ou uma prévia e o nível de cima chega até **30 dias** depois, o marco é o de cima (Qwen 3.6: Plus em 31/03, Max 19 dias depois; Gemini 4: Argon em 13/10, Carbon 28 dias depois). Prévia que já é pública por chat, API ou pesos abre a versão (DeepSeek-V3.2-Exp). Irmãos do mesmo dia contam como um lançamento. Uma N1 cuja janela de 30 dias ainda está aberta no corte da contagem é provisória. |
| **N2** | marco | **Modelo posterior da mesma versão**, de qualquer nível ou nome, que supera o melhor modelo anterior do próprio laboratório por **1 ponto ou mais** na nota (diferença calculada antes de arredondar). Exemplos: o3 (depois do o3-mini), Gemini 4 Neon. |
| **N3** | secundário | Nível menor (Flash, Mini, Lite, Sonnet, Haiku, Sol abaixo do Astra) ou irmão menor da mesma versão; e modelo posterior da mesma versão que não atende N2 (Qwen3-Max, GPT-6.1 Terra). Uma versão que **só** saiu como Flash ou mini é N1 (Gemini 3.5 a 3.8 Flash, o4-mini). |
| **N4** | secundário | Atualização, snapshot datado (-0731) ou prévia de um modelo que já está na régua. |
| **N5** | secundário | Variante especializada (Codex, Coder, VL, Omni, busca, deep research, Computer Use, variante de arquitetura) e modo de mais computação ou de raciocínio (Pro, Heavy, Deep Think, Thinking, "Full" para assinantes). Exceção: a variante que **abre** uma versão é N1 (GPT-5.3-Codex). |
| **N6** | marco | A liberação **aberta** principal (o maior modelo com pesos para baixar) de cada versão nova, quando a versão não saiu aberta já pela N1. Tamanhos menores e liberações abertas menores da mesma família são secundários, mesmo que saiam antes (Muse Glimmer, 30B, antes do Muse Spark Open). |
| **N7** | marco | Modelo que bate o recorde geral da nota ou o recorde dos modelos abertos, inclusive atualização ou prévia (DeepSeek-R1-0528, Qwen3-2507, DeepSeek-V4.1-Flash-1017). Modo de mais computação não entra por esta regra. |
| **N8** | marco | Um "primeiro" claro: primeiro modelo de uma empresa, primeiro aberto de um laboratório de fronteira ou primeiro de um tipo no mercado (ver acima). É a regra de mais julgamento: a nota da decisão diz o primeiro de quê. |
| **C1** | conforme a nota | Decisão nominal do curador, com data, motivo e fonte. As contagens são publicadas com e sem C1. Hoje só uma: GPT-5.2 Pro é marco (decisão de 04/12/2026: liderou a nota no lançamento, em 11/12/2025; os problemas de Erdős em aberto que ele resolveu vieram em janeiro de 2026 e reforçam a decisão, mas não a sustentam sozinhos). |

Quando duas regras de marco se aplicam, a coluna `regra` registra a que define o `tipo` (N1 antes
de N7: uma versão nova que também é recorde conta como versão). Quando uma regra de marco é
examinada e não atendida, a nota começa com "(N1/N2 examinadas)" e a regra registrada é a que
decidiu (N3). A regra N2 usa a nota só para decidir entre modelos da mesma versão; ela não reabre
versões novas (N1 independe da nota).

### Granularidade

- Tamanhos e variantes técnicas do **mesmo lançamento** ficam numa linha só (Qwen3.8 com
  vários tamanhos no mesmo dia = uma linha; as diferenças vão no impacto).
- Irmãos do mesmo dia que só diferem por sufixo de tamanho ou velocidade contam uma vez.
- Cada série do Qwen-Audio é uma linha.
- Modelos com nome próprio no mesmo anúncio (GPT-6.2 Astra e GPT-6.2 Sol) seguem com uma
  linha cada, como em "Irmãos do mesmo anúncio".

### Secundário

Lançamento real e confirmado, mas que não muda o panorama:

- **Versão, variante ou modelo especializado** de uma família: Flash, Lite, Mini, Cyber,
  Turbo de primeira ordem. Exemplos: Nano Banana 2 Lite, Hunyuan Hy4 Flash, GPT-6 Cyber
  e MAI Code 2 Flash.
- **Snapshot ou atualização** de um modelo que já está na régua, quando não muda o topo
  de nenhuma comparação. Exceção: o DeepSeek-V4.1-Flash-1017 é marco porque bateu o
  recorde dos modelos abertos na Epoch AI.
- **Laboratório sem trilha própria, mas com sinal**: um modelo aberto relevante ou com
  repercussão no HN. Exemplos: Beam (Reflection AI), Bienenelfe (Aleph Alpha), Laguna
  S 2.1 (Poolside) e LFM3-1.7B (Liquid AI).
- **Mídia que não é a principal da empresa** (imagem, vídeo, voz, música). Exemplos:
  Lyria 3.5, Seedance 2.5, Eleven v4, Voxtral 3 e GPT Image 2.6 Flare/Sunburst.
- **Ferramenta em beta ou preview público**, como Claude Science e DeepSeek Harness Desktop,
  e **cliente ou versão nova** de uma ferramenta que já está na régua (app de desktop do
  Codex, OpenCode 2.0, Antigravity CLI).

### Rejeitar

- **Não generativo**: OCR, embeddings, classificadores e modelos de decisão
  (Unlimited-OCR, EmbeddingGemma 2, Clef).
- **Quantização ou derivado** de um modelo de outra empresa (Bonsai 27B, Edge0-145B,
  Ember-1, Atria Dawn Preview).
- **Variante de variante**: Turbo de um modelo que já é secundário (Qwen-Image-2.1-Turbo,
  Eleven v4 Turbo).
- **Duplicata** de algo já publicado com outro nome (Qwen3.8 Flash).
- **Lançamento não confirmado**: só anúncio, pesquisa sem modelo disponível, uso interno
  ou ficha com confiança baixa (Dessa, Robostral Navigate, GR00T 2, MAI-Cyber-1-Flash,
  K2 Horizon 0.9B).
- **Só lista de espera ou acesso restrito** a parceiros escolhidos (Claude Duet Research
  Preview). Volta quando abrir ao público, com a data da abertura.
- **Ferramenta sem uso direto**: SDK isolado, aquisição de empresa, troca de preço ou
  atualização cosmética. Uma aquisição relevante vira nota no impacto da ferramenta.
- **Sem relevância**: projeto pessoal ou empresa sem nenhum sinal (fx, Breeze TTS 2).

## Regras de registro

- **Um modelo por linha.** Anúncio com dois modelos vira duas linhas. Na PWA, isso se faz
  com o aprovar com `manter` (exemplo: MAI-Image-2.5-Pro e MAI-Voice-2-Flash).
- **Nome oficial** do modelo, com a grafia da empresa. Use o nome do anúncio, não o do
  repositório: Bienenelfe, e não Kolibri-1.
- **Empresa = quem desenvolveu**, não quem hospeda. Laboratório de um grupo maior entra
  com o próprio nome (InclusionAI, do Ant Group).
- **Data do lançamento público**, não da entrada no índice da AA nem da criação do
  repositório no HF.

## Tipo (coluna `categoria`)

O tipo vale para marco e secundário e alimenta o filtro "Tipos" dos dois sites.

| Valor | Quando |
|---|---|
| `linguagem` | Modelo de texto, código ou multimodal que responde em texto, inclusive os "omni" que também falam e geram imagem |
| `imagem` | Gera ou edita imagem |
| `video` | Gera vídeo |
| `audio` | Voz, fala, transcrição ou música |
| `ferramenta` | Agente, IDE, app ou produto, e não um modelo |
| `outros` | Ciência e robótica: biologia, proteínas, clima, world models, robôs |

Valores antigos (`modelo`, `open-weight`, `reasoning`, vazio) são lidos como `linguagem`.

O radar preenche o tipo sozinho (`categoria()` em `lib/publicar.mjs`), nesta ordem:

1. Ferramenta, quando a ficha ou a triagem do HN dizem isso.
2. Mídia que o modelo gera, segundo a ficha da IA, a tarefa do Hugging Face ou as
   modalidades de saída do OpenRouter.
3. Pistas no nome, como Image, Video, Voice, Music, Robotics e Cell.
4. Linguagem, quando nenhuma das anteriores se aplica.

O curador pode trocar o tipo no card antes de aprovar.

## Régua padrão × ampliada

- A **padrão** mostra os marcos de todos os tipos, inclusive as ferramentas que são marco.
  Ferramentas secundárias ficam só na ampliada, como os demais secundários.
- A **ampliada** acrescenta os secundários e o catálogo automático da Artificial Analysis.
- O filtro **Tipos** vale nos dois modos e vem com todos os tipos ligados.
