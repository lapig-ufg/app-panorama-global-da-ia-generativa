# Dúvidas e ambiguidades — lote B2 (áudio e outros)

Decidi as 207 linhas aplicando `REGRAS.md` (para áudio e outros; não há linha de linguagem neste lote). O resultado está em `decisoes.tsv`: **150 publicados, 53 secundários e 4 descartados**.

## Como li as regras (para a leitura poder ser refeita)

- **Trilha**: usei a tabela "Trilha de mídia por empresa", no fim do `LOTE.md`, que soma imagem + vídeo + áudio. Para "outros", usei a contagem da tabela de outros. Isso importa em quatro empresas cujo bloco de áudio tem 1–2 linhas mas cuja soma de mídia passa de 3: Meituan (5), ByteDance (11), Tencent (9) e Zhipu AI (7). Todas foram tratadas como tendo trilha.
- **Série**: não existe "série principal"; toda série de geração conta. Nome novo = série nova = M1; número mudou, inclusive uma casa decimal, = M1 (mesmo quando o impacto diz "atualização"; patch de três componentes ou snapshot datado = M2).
- **Nível × versão**: Turbo, Lite, Flash, Fast, Mini, Plus, Edge e afins são níveis (M2) quando a versão já saiu com o nível de cima; se a versão só existe naquele nível, ele abre a versão (M1). Variantes (edição, avatar, lip-sync, efeitos, upscaler, try-on, controle de câmera, tradução) são M2.
- **Prévia pública**: abre a versão quando é uma versão nova (M1); prévia sem número novo de uma série já aberta é M2.
- **Sem trilha**: empresa com menos de 3 linhas no tipo é M2, salvo M3.
- **M3**: só "primeiro de um tipo no mercado", com fonte que não seja apenas o marketing da empresa.
- **I2**: recurso/modo dentro de app, duplicata, modelo não generativo e derivado de modelo de outra empresa por terceiro foram descartados.

## Ambiguidades

### 1. O cabeçalho do bloco ("trilha: N linhas") contra a tabela que soma mídia

**Chaves:** `2026-03-30|Meituan|LongCat-AudioDiT`, `2025-10-15|ByteDance|Seed-TTS 2.0`, `2026-11-30|ByteDance|Seed Audio 1.5`, `2025-08-28|Tencent|HunyuanVideo-Foley`, `2026-11-13|Tencent|Hy Realtime`, `2025-04-23|Zhipu AI|GLM-ASR`, `2025-12-11|Zhipu AI|GLM-TTS`.

**Ambíguo:** o bloco de áudio diz "trilha: 1" (Meituan), "trilha: 2" (ByteDance, Tencent, Zhipu), mas a tabela do fim do lote dá 5, 11, 9 e 7 linhas de mídia para essas empresas. A REGRAS manda somar imagem + vídeo + áudio e diz que a tabela já traz a soma; o cabeçalho do bloco parece contar só o tipo.

**Leituras:**
- (a) **Escolhida:** vale a tabela; as quatro empresas têm trilha de mídia, e as linhas novas dessas empresas são M1.
- (b) Vale o cabeçalho do bloco; as quatro não teriam trilha e as linhas seriam M2/sem-trilha (como o nível atual indicava em quase todas).

### 2. M1 × M2: decimal chamado de "atualização"

**Chaves (exemplos):** `2026-08-27|Cartesia|Sonic 3.6`, `2026-03-26|Suno|v5.5`, `2026-12-03|Microsoft|MAI Transcribe 2.5`, `2026-10-21|IBM|Granite Speech 5.0`, `2026-04-10|MiniMax|Music-2.6`, `2026-04-29|IBM|Granite Speech 4.1`, `2026-09-20|Alibaba|Qwen-Audio-3.1`.

**Ambíguo:** a M1 diz que "o número muda, inclusive decimal" é versão nova; a M2 diz que "atualização" é secundária. Várias linhas têm número novo e o impacto as chama de atualização.

**Leituras:**
- (a) **Escolhida:** mudou o número de versão com uma casa decimal = versão nova = M1, mesmo que o texto diga "atualização"; só é M2 o patch de três componentes (0.9.5 → 0.9.6), o snapshot datado e a atualização que não muda o número.
- (b) Toda atualização, inclusive decimal, é M2; só a mudança de número inteiro é M1. Nessa leitura, Sonic 3.6, v5.5, MAI Transcribe 2.5, Music-2.6, Granite 4.1/5.0 e Qwen-Audio-3.1 voltariam a secundário.

### 3. Versão que só existe em nível menor (Flash, mini, Fast, Plus)

**Chaves:** `2025-09-08|Alibaba|Qwen3-ASR-Flash`, `2025-09-22|Alibaba|Qwen3-TTS-Flash`, `2026-05-19|Alibaba|Qwen3.5-LiveTranslate-Flash-Realtime`, `2026-03-26|Google|Gemini 3.1 Flash Live`, `2026-04-15|Google|Gemini 3.1 Flash TTS`, `2026-09-22|Google|Gemini 3.8 Flash TTS`, `2025-10-01|Hume AI|EVI 4 mini`, `2026-07-29|xAI|Grok Voice Think Fast 2.0`.

**Ambíguo:** a M2 chama Flash, Mini, Fast e Plus de "nível menor de uma versão que já saiu com o nível de cima"; a M1 diz que a versão que só saiu como Turbo, Lite ou Fast conta, e a N1 (que a M1 manda seguir) diz que uma versão que só saiu como Flash ou mini é N1.

**Leituras:**
- (a) **Escolhida:** se não há, no histórico, uma liberação não-menor da mesma versão, o nível menor abre a versão e é M1 (EVI 4 mini, Qwen3-ASR-Flash, Qwen3-TTS-Flash, Gemini 3.1/3.8 Flash, Grok Voice Think Fast 2.0).
- (b) Esses casos são sempre M2/nivel, e o marco fica com uma versão "de cima" que não está no lote; nessa leitura, as oito linhas voltam a secundário.

### 4. Sub-marcas: série nova ou variante de outra série?

**Chaves:** `2025-03-18|NVIDIA|Cosmos Transfer1`, `2025-10-06|NVIDIA|Cosmos Transfer2.5`, `2025-05-17|NVIDIA|Cosmos-Reason1-7B`, `2026-01-05|NVIDIA|Cosmos Reason 2`, `2025-09-24|NVIDIA|Audio2Face-3D`, `2026-01-21|Microsoft|VibeVoice-ASR`.

**Ambíguo:** a M1 diz que nome novo é série nova; a M2 manda para secundário a variante "que não gera do zero ou é recorte de outra série". Cosmos Transfer, Cosmos Reason e Audio2Face-3D são nomes novos, mas herdam a família Cosmos; VibeVoice-ASR é um novo membro da família VibeVoice.

**Leituras:**
- (a) **Escolhida:** cada sub-marca com nome e numeração próprios é uma série (como Kling Video e Kling O1, citados na própria regra), então é M1.
- (b) São recortes/variantes da série maior (Cosmos, VibeVoice) e vão para M2. Nessa leitura, Cosmos Transfer1/2.5, Cosmos Reason 1/2 e Audio2Face-3D ficam secundários; VibeVoice-ASR também.

### 5. Variante de tarefa (ASR/TTS) × variante de nível

**Chaves:** `2025-11-11|ElevenLabs|Scribe v2 Realtime`, `2026-10-01|Microsoft|MAI Transcribe 2 Streaming`, `2025-12-03|Microsoft|VibeVoice-Realtime`, `2025-08-29|StepFun|Step-Audio 2 mini`, `2026-07-23|Microsoft|MAI-Voice-2-Flash`.

**Ambíguo:** "Realtime", "Streaming" e "mini" podem ser lidos como nível/variante da mesma versão (M2) ou como uma nova série. O caso oposto é VibeVoice-ASR, que muda de tarefa (TTS → ASR) e foi tratado como série nova.

**Leituras:**
- (a) **Escolhida:** mesmo tipo de tarefa + descritor de implantação/qualidade (Realtime, Streaming, mini, Flash) = M2; tarefa diferente (ASR × TTS) = série nova (M1).
- (b) Todo descritor é variante (M2) — inclusive VibeVoice-ASR; ou todo descritor é série nova (M1) — inclusive Scribe v2 Realtime e MAI Transcribe 2 Streaming.

### 6. Prévia sem número de versão

**Chave:** `2026-11-17|Cartesia|ink-preview`.

**Ambíguo:** a M1 diz que "prévia pública abre a versão"; a M2/N4 diz que a prévia de um modelo que já está na régua é secundária. "ink-preview" é uma prévia de um novo modelo da série Ink, mas não traz número de versão.

**Leituras:**
- (a) **Escolhida:** como a série Ink já está aberta (Ink-2) e não há número novo, é atualização/prévia da mesma série → M2.
- (b) É a prévia da próxima geração do Ink, que abre uma versão nova → M1.

### 7. M3 para linhas sem trilha: primeiro de mercado ou "primeiro da empresa"

**Chaves:** `2025-04-22|IBM|TerraMind`, `2026-07-06|Kyutai|MIRA`, `2025-11-12|World Labs|Marble` (mantidos publicados por M3); `2025-02-19|Microsoft|Muse`, `2025-12-16|Microsoft|TRELLIS.2`, `2026-11-11|Runway|Praxis-1` (rebaixados a M2/sem-trilha).

**Ambíguo:** "primeiro de um tipo no mercado" exige uma capacidade que nenhum lançamento anterior tinha e uma fonte que não seja só o marketing da empresa. Algumas linhas têm essa fonte; outras só têm a alegação da empresa, e uma (Praxis-1) chama a si de "primeiro world-action model aberto", mas o FLUX 3 Action, de 23/09/2026, veio antes.

**Leituras:**
- (a) **Escolhida:** mantive M3 só onde há fonte independente ou publicação revisada: TerraMind (paper do ICCV 2025/ESA, "first any-to-any generative multimodal foundation model for EO"), MIRA (Cinevva/Neurohive, "first open, playable, multiplayer world model") e Marble (SiliconANGLE/DeepLearning.AI/AIBase, "first commercial 3D world model"). Muse e TRELLIS.2 não têm fonte independente de primeiro de mercado; Praxis-1 não é primeiro porque o FLUX 3 Action veio antes.
- (b) Aceitar a alegação da empresa ou tratar "primeiro da empresa" como M3: Muse, TRELLIS.2 e Praxis-1 voltariam a publicado; e, no limite, Marble/TerraMind/MIRA poderiam cair se a fonte for considerada insuficiente.

### 8. M3: "primeiro comercial" de Marble

**Chave:** `2025-11-12|World Labs|Marble`.

**Ambíguo:** a World Labs chama Marble de "first-in-class"; a AIBase diz "first commercial 3D world model"; a AI Wiki diz "one of the first commercially available world models". "First-in-class" e "one of the first" não são a mesma coisa que "primeiro".

**Leituras:**
- (a) **Escolhida:** a cobertura independente permite ler como primeiro world model 3D comercial aberto ao público → M3.
- (b) É "um dos primeiros", não o primeiro → M2/sem-trilha (a World Labs tem só 1 linha em outros).

### 9. I2: recurso com nome próprio × atualização de modelo

**Chaves:** `2026-11-05|Meta|Muse Realtime Voice` (descartado), `2025-03-06|Google|Chirp 3: HD voices` (M2), `2025-10-21|Suno|v4.5-all` (M2), `2026-09-15|Google|Gemini 3.8 Live Extended Thinking` (M2).

**Ambíguo:** um recurso/modo com nome próprio dentro de um app pode ser I1 (produto novo com nome) ou I2 (recurso). A I2 manda perguntar se o usuário "escolhe, instala ou acessa isso como uma coisa distinta".

**Leituras:**
- (a) **Escolhida:** se o usuário só percebe a mudança dentro do produto e não há modelo/API à parte, é I2 (Muse Realtime Voice, modo de voz no app). Se é um modelo/nível acessível por API ou uma geração distinta, é M2/M1 (Chirp 3 HD voices, Suno v4.5-all, Gemini 3.8 Live Extended Thinking).
- (b) Todo recurso com nome é lançamento (Muse Realtime Voice viraria M2), ou toda atualização de modelo é recurso (Chirp HD voices e Suno v4.5-all seriam descartados).

## Categorias que parecem erradas

- **`2025-12-17|xAI|Grok Voice Agent API`**: é uma API/plataforma para desenvolvedores, não um modelo de áudio. Julguei como ferramenta (F3/secundário). Se a categoria for mantida como áudio, ela seria uma série nova e poderia ser M1.
- **`2025-09-24|NVIDIA|Audio2Face-3D`**: é animação facial 3D a partir de fala; pode ser `audio` (fala) ou `video` (animação), não necessariamente `outros`. Mantive em `outros` porque o lote é a fonte da categoria e o modelo gera geometria 3D.
- **`2026-11-05|Meta|Muse Realtime Voice`**: é um modo de voz dentro do aplicativo Muse, não um modelo autônomo. Descartei por I2/recurso; se a planilha quiser uma linha de modelo, falta o nome/API do modelo.
- **`2025-06-10|Cartesia|Ink-Whisper`**: é uma variante do Whisper da OpenAI, não um modelo novo da Cartesia. Descartei por I2/derivado; se for considerado modelo próprio, seria M1/série nova.
- **`2026-01-05|NVIDIA|Alpamayo 1`**: é o mesmo lançamento do DRIVE Alpamayo-R1, renomeado no CES 2026. Descartei por I2/duplicata.
- **`2026-04-07|Allen AI|WildDet3D`**: é um modelo de detecção 3D (não generativo). Descartei por I2/não-generativo; se a detecção for considerada percepção generativa, seria M1.

## Outras decisões pontuais que podem ser lidas de outro jeito

- **`2026-08-20|Adobe|Firefly Music Model`**: tratei como nova geração da série de música do Firefly (sucessora do Firefly Audio Model), não como série totalmente nova. As duas leituras dão M1, mas mudam o `tipo` (`versao` × `novo`).
- **`2025-03-06|Google|Chirp 3: HD voices`**: tratei como atualização da série Chirp 3 (M2), não como recurso I2. A linha é uma expansão de 8 vozes em 31 locales, sem modelo novo.
- **`2025-10-21|Suno|v4.5-all`**: tratei como variante gratuita da versão 4.5 (M2/nivel), não como "novo plano de preço" (I2). Se for lido como plano, seria descartado.
- **`2026-01-22|Alibaba|Qwen3-TTS` e `2026-01-29|Alibaba|Qwen3-ASR`**: são a liberação dos pesos da mesma versão 3 que já tinha saído como Flash; tratei como atualização (M2), não como nova versão.
- **`2025-02-19|Microsoft|Muse` e `2025-12-16|Microsoft|TRELLIS.2`**: estavam publicados, mas a Microsoft tem só 2 linhas em outros (sem trilha). Rebaixei a M2/sem-trilha; se "primeiro da empresa" contasse como M3, voltariam a publicado.
- **`2026-11-11|Runway|Praxis-1`**: estava publicado, mas a Runway tem só 1 linha em outros e o FLUX 3 Action já era um world-action model aberto antes. Rebaixei a M2/sem-trilha.
- **`2026-07-29|xAI|Grok Voice Think Fast 2.0`**: tratei "Think Fast" como uma linha de modelos (1.0 → 2.0), não como um modo do Grok Voice; por isso é M1/versao. Se for modo, seria M2.
- **`2025-10-01|Hume AI|EVI 4 mini`**: não há EVI 4 não-mini no histórico; por isso o mini abre a versão 4 (M1). Se existir um EVI 4 "cheio" fora do lote, o mini vira M2/nivel.
- **`2025-05-14|Stability AI|Stable Audio Open Small`**: tratei como nível pequeno da série Stable Audio Open (M2/nivel), não como abertura da série. Se "Open Small" for a primeira liberação da série Open e não houver uma versão não-Small no histórico, ele seria M1 pela regra da versão que só saiu em nível menor.

## Fontes web usadas para decidir fatos

- **TerraMind**: IBM Research/ESA, "TerraMind: Large-Scale Generative Multimodality for Earth Observation" (ICCV 2025) e página da ESA Φ-lab — confirma "first any-to-any generative multimodal foundation model for Earth observation".
- **MIRA**: Cinevva (14/07/2026) e Neurohive — "first open, playable, multiplayer neural game simulation" / "first interactive multiplayer world model".
- **Marble**: SiliconANGLE, DeepLearning.AI (The Batch) e AIBase — lançamento comercial em 12/11/2025 e "first commercial 3D world model".
- **Step-Audio 2 mini**: GitHub da StepFun — a versão completa Step-Audio 2 existe e o mini é a variante aberta; por isso M2/nivel.
- **Scribe v2 Realtime**: blog da ElevenLabs e cobertura do lançamento — Scribe v2 batch e Scribe v2 Realtime são dois modelos da mesma geração; por isso M2/variante.
- **EVI 4 mini**: changelog da Hume e cobertura do lançamento — EVI 4 só apareceu como mini; por isso M1/versao.
- **Qwen-Audio-3.0**: anúncio da Tongyi Lab e cobertura — a versão 3.0 saiu em Flash e Plus no mesmo dia; a linha é o Plus, por isso M1/versao.
- **MAI-Transcribe-2-Streaming**: Microsoft AI e Artificial Analysis — é a variante streaming do MAI-Transcribe-2 batch; por isso M2/variante.
- **Ink-Whisper**: blog da Cartesia e perfil do modelo — "variant of OpenAI's whisper-large-v3-turbo" rearquitetada pela Cartesia; por isso I2/derivado.
- **Chirp 3: HD voices**: release notes do Google Cloud TTS — 8 vozes em 31 locales em 06/03/2025, expansão da geração Chirp 3; por isso M2/atualizacao.
- **Praxis-1**: Runway e cobertura do lançamento — o FLUX 3 Action, de 23/09/2026, já era um world-action model aberto; por isso não é primeiro (M2/sem-trilha).
