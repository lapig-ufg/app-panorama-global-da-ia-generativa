# Critério de curadoria da régua

Este é o critério usado para decidir o que entra na régua e com qual peso. A primeira versão foi
escrita em dezembro de 2026, quando a fila de pendentes foi revisada. Em 04/12/2026 ele foi
reescrito como **regras escritas aplicadas igual a 2025 e 2026**, para que a régua sirva para
comparar anos: o que conta como lançamento (I), o nível dos modelos de linguagem dos 12 grandes
laboratórios (N1 a N8), das ferramentas (F), da mídia e da ciência (M) e dos modelos de linguagem
das demais empresas (L). O radar sugere um nível; quem decide é o curador, na PWA (`admin/`),
seguindo estas regras. **Não há exceções por nome**: um caso que as regras resolvem mal muda a
regra, para todas as linhas dos dois anos. O método da revisão de 04/12/2026, as decisões linha a
linha e como refazê-la estão em [`../revisao/METODO.md`](../revisao/METODO.md).

## O que conta como lançamento

Entra o que **qualquer pessoa pode usar**: pesos para baixar, API aberta, app, beta
pública ou assinatura paga (inclusive cara). Não entra, por enquanto, o que só
parceiros escolhidos, governos ou uma lista de espera podem usar. Quando abrir ao
público, entra com a **data da abertura**, e a data do anúncio fica no impacto.

## Os destinos

| Decisão | Status na planilha | Onde aparece |
|---|---|---|
| **Marco** | `publicado` | Régua padrão e ampliada, em pílula cheia |
| **Secundário** | `secundario` | Só na régua ampliada, em pílula compacta |
| **Restrito** | `restrito` | Em lugar nenhum. Lançamento real, mas só para parceiros, governos ou lista de espera; volta quando abrir ao público |
| **Rejeitado** | `rejeitado` (em `Lancamentos`) ou linha apagada (em `Pendentes`) | Em lugar nenhum. Não é lançamento pela regra I2; a linha fica guardada para auditoria |

## Regras

**Princípio comum.** Nos 12 grandes laboratórios de linguagem (regras N1 a N8), toda versão nova é
marco, inclusive decimal e linha nova, porque há uma medida comum (a ECI da Epoch AI) que mostra
que cada versão deles move a fronteira ou o próprio laboratório. No resto do mercado não há essa
medida para todos, então **marco por versão é só a versão inteira nova** (ver "Versão inteira
nova", abaixo). O resto vira marco só por um sinal
externo verificável (Hacker News para ferramentas, recorde da ECI para linguagem) ou por ser o
primeiro de um tipo no mercado.

**Versão inteira nova** (vale para F2, M1 e L1): a primeira liberação de um número inteiro maior
que o de qualquer versão anterior da série, lido no **nome oficial** (Veo 2, Gen-4, Midjourney V7,
Kling 2.0, Gemini 3 Pro Image, Cursor 3, Mistral Medium 3). Um número **2 ou maior** já mostra que
houve versão anterior, esteja ela na régua ou não: a régua quase não tem mídia nem ferramentas antes
de 2025, e exigir a antecessora na régua puniria 2025. A passagem de 0.x para **1.0** só conta se a
versão 0.x está na régua (OpenCode 1.0, Pi 1.0). Série sem número, que começa em 1 ou com nome
novo é **série nova**: secundário. Decimal (3.1, 2.5) é secundário. Letras antes do número fazem
parte do nome (Vidu Q2 é a versão 2 da série Q). Número que é da família e não da série não conta:
Qwen3-ASR é a primeira série de reconhecimento de fala da família Qwen3 (série nova); já o Gemini
3.1 Flash TTS vem depois de um Gemini 2.5 TTS na mesma série, então é versão inteira nova.

### I. Inclusão (vale para todos os tipos)

**I1. Entra** (é lançamento): modelo novo (pesos ou API); produto novo com nome próprio (app,
agente, IDE, CLI, navegador, plataforma); versão nova anunciada de um produto ou modelo; cliente
do produto para uma plataforma nova (web, desktop, celular, IDE, Slack); extensão, plugin ou
integração que se instala ou se acessa à parte; padrão ou protocolo aberto com especificação
própria.

**I2. Rejeitado** (não é lançamento; status `rejeitado`):
- recurso, modo ou melhoria **dentro** de um produto que já existe, acessado no mesmo app, site
  ou programa (novo modo ou botão, pesquisa profunda dentro do chat, sessões na nuvem, redesenho,
  memória, mais contexto, conectores, novos planos de preço). **Exceção:** o recurso que cumpre o
  sinal da F1 (post de 500 pontos ou mais no Hacker News sobre ele) entra, como marco. Assim um
  recurso só entra se teve repercussão comparável à de um produto novo, nos dois anos igual;
- ampliação de acesso ou de região, ou saída de beta, de algo que já está na régua (a data certa é
  a da abertura; o resto vai para o impacto da linha original);
- evento, pesquisa, artigo ou benchmark sem produto ou modelo que se possa usar;
- modelo não generativo (OCR, embeddings, classificação, reranqueamento, detecção);
- quantização, ajuste fino ou derivado de modelo de outra empresa, feito por terceiros;
- duplicata de outra linha (mesmo lançamento com outro nome).

Na dúvida entre I1 e I2, a pergunta é: **isso tem endereço, app, programa, extensão ou API
próprios?** Se sim, I1 (inclusive cliente novo de um produto: Claude Code para VS Code). Se é
acessado dentro de um produto que já existia, I2 (com a exceção do sinal da F1).

### N. Modelos de linguagem dos 12 grandes laboratórios (regras N1 a N8)

Não há exceções nominais: um caso que as regras resolvem mal muda a regra, para os dois anos.
Valem para os modelos de linguagem dos 12 laboratórios com trilha própria (os 9 que chegaram a
10 pontos da fronteira na ECI mais MiniMax, ByteDance e Tencent; ver `../revisao/METODO.md`), aplicadas linha a linha a eles (OpenAI, Anthropic, Google, xAI, Meta, DeepSeek, Alibaba,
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
| **N8** | marco | **Primeiro de um tipo no mercado**: capacidade que nenhum modelo anterior tinha, com fonte que não seja só o material da própria empresa. "Primeiro da empresa" não conta (uma empresa nova entra pelas outras regras). A nota da decisão diz o primeiro de quê. |

Quando duas regras de marco se aplicam, a coluna `regra` registra a que define o `tipo` (N1 antes
de N7: uma versão nova que também é recorde conta como versão). Quando uma regra de marco é
examinada e não atendida, a nota começa com "(N1/N2 examinadas)" e a regra registrada é a que
decidiu (N3). A regra N2 usa a nota só para decidir entre modelos da mesma versão; ela não reabre
versões novas (N1 independe da nota).

### Irmãos do mesmo anúncio

Anúncio com vários modelos continua com **uma linha por modelo**, mas só o **mais capaz**
é marco; os outros são secundários. Exemplos: GPT-6.2 Astra (marco) e GPT-6.2 Sol;
GPT-6 Astra (marco) e GPT-6 Luna. Modelos de **versões diferentes** no mesmo anúncio são
julgados cada um pela regra N1 (o3 e o4-mini, abaixo).

Exceção: irmãos que contam **histórias diferentes** são julgados cada um pelo próprio
critério. São os casos de um modelo e uma ferramenta (Claude 3.7 Sonnet e Claude Code),
de um modelo aberto e um fechado, ou de tipos diferentes (texto e imagem).

### F. Ferramentas (agentes, IDEs, CLIs, navegadores, apps, plataformas)

| Regra | Nível | Quando |
|---|---|---|
| **F1** | marco | Produto novo (primeira linha da régua com esse nome) ou recurso (ver I2) com **post no Hacker News de 500 pontos ou mais** sobre o lançamento, de 3 dias antes a 14 dias depois. Confira se o post é mesmo sobre este lançamento (busca no hn.algolia.com com o nome no título). |
| **F2** | marco | **Versão inteira nova** de um produto (ver o topo). |
| **F3** | secundário | Produto novo sem o sinal de F1; versão menor (1.5, 2.1); cliente para outra plataforma; extensão, plugin, integração; padrão ou protocolo; qualquer ferramenta que não cumpre F1, F2 ou F4. |
| **F4** | marco | **Primeiro de um tipo no mercado**: capacidade que nenhum produto anterior tinha. Diga qual e dê uma fonte que não seja só o material da própria empresa. "Primeiro da empresa" não conta. |

### M. Mídia (imagem, vídeo, áudio: voz, fala, música) e "outros" (ciência, robótica)

**Série**: a família com o mesmo nome (Veo, Kling Video, Kling O1, Wan, Seedance, Imagen, Nano
Banana, FLUX, Sora, Eleven v, Lyria...). Uma empresa pode ter várias séries.

| Regra | Nível | Quando |
|---|---|---|
| **M1** | marco | **Versão inteira nova** de uma série (ver o topo). Se a versão só saiu como Turbo, Lite ou Fast, ela conta; se abriu com um nível menor e o de cima chegou até 30 dias depois, o marco é o de cima; no mesmo dia, o de cima; prévia pública abre a versão. |
| **M2** | secundário | Versão decimal (3.1, 2.5); série nova (inclusive o primeiro modelo da empresa num tipo); nível menor; atualização, snapshot, patch; variante (edição, avatar, lip-sync, efeitos, upscaler, try-on, controle de câmera, referências, tradução de imagem). |
| **M3** | marco | **Primeiro de um tipo no mercado**: capacidade nova que nenhum lançamento anterior tinha. Diga qual e dê uma fonte que não seja só o material de marketing da própria empresa. |

### L. Modelos de linguagem de outras empresas (fora dos 12 laboratórios)

| Regra | Nível | Quando |
|---|---|---|
| **L1** | marco | **Versão inteira nova** de uma série (ver o topo), com as cláusulas da N1 sobre nível de cima em 30 dias, mesmo dia e prévia pública. Na Mistral, cada nível com numeração própria (Large, Medium, Small, Ministral) é uma série. |
| **N7** | marco | Recorde da ECI, geral ou dos modelos abertos, na data. |
| **N8** | marco | Primeiro de um tipo no mercado, com fonte independente. |
| **L2** | secundário | Todo o resto: versão decimal, primeira versão de série nova, nível menor, atualização, variante especializada, modo de raciocínio, modelo aberto que não bate recorde. |

### Granularidade

- Tamanhos e variantes técnicas do **mesmo lançamento** ficam numa linha só (Qwen3.8 com
  vários tamanhos no mesmo dia = uma linha; as diferenças vão no impacto).
- Irmãos do mesmo dia que só diferem por sufixo de tamanho ou velocidade contam uma vez.
- Cada série do Qwen-Audio é uma linha.
- Modelos com nome próprio no mesmo anúncio (GPT-6.2 Astra e GPT-6.2 Sol) seguem com uma
  linha cada, como em "Irmãos do mesmo anúncio".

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
