# Critério de curadoria da régua

Este é o critério usado para decidir o que entra na régua e com qual peso. Ele foi
escrito em dezembro de 2026, quando a fila de 75 pendentes foi revisada, e segue o
padrão do que já estava publicado. O radar sugere um nível; quem decide é o curador,
na PWA (`admin/`). Em 04/12/2026 entraram três regras: o que conta como acesso
público, como tratar irmãos do mesmo anúncio e quais ferramentas aparecem na régua
padrão.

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
  principal nova. Exemplos: Gemini 4 Argon, GPT-6.1 Terra, Claude Fable 5.1, Grok 4.7.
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
Claude Fable 5.2 (marco) e Mythos 5.2.

Exceção: irmãos que contam **histórias diferentes** são julgados cada um pelo próprio
critério. São os casos de um modelo e uma ferramenta (Claude 3.7 Sonnet e Claude Code),
de um modelo aberto e um fechado, ou de tipos diferentes (texto e imagem).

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
