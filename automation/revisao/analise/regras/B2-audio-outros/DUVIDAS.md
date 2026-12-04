# Dúvidas e mudanças — lote B2 (áudio e outros), rodada 2

Reapliquei a regra M a todas as 207 linhas, partindo de `decisoes-v1.tsv` e relendo a seção I (inclusão). Resultado: **37 publicados** (34 M1 + 3 M3), **165 secundários** (164 M2 + 1 F3) e **5 descartados** (2 por recurso, 1 por não generativo, 1 por derivado e 1 por duplicata). A v1 tinha 150 publicados, 53 secundários e 4 descartados.

A regra nova tira a trilha da conta: o que decide o M1 é só a **versão inteira nova de uma série que já tem versão anterior no histórico do bloco** (qualquer nível), ou a sucessora direta com outro nome que a empresa apresente como tal. Toda primeira versão de série e toda versão decimal virou M2. Isso explica a maior parte das mudanças: 114 linhas que eram `publicado` passaram a `secundario`.

Segui a seção M e o resumo do `PEDIDO-r2`, não os exemplos nominais do `CRITERIO.md` geral. Onde os dois divergem — por exemplo, o CRITERIO.md lista Eleven v4 e Voxtral 3 como secundários de mídia e GPT-Live-1 e CellGemma como marcos, e também trata "continuidade de série que já é marco" como marco —, vale a regra M pedida para este lote: Eleven v4 e Voxtral 3 são M1 por versão inteira (3 → 4 e 1 → 3), e GPT-Live-1 e CellGemma são M2 por serem a primeira versão de uma série nova (GPT-Live) e o primeiro modelo do Google num tipo (biologia celular).

O resultado linha a linha está em `decisoes.tsv`.

## Ambiguidades que restam

### 1. "Na régua" é o histórico do bloco, não o mercado

**Chaves (exemplos):** `2025-03-07|Cartesia|Sonic-2`, `2025-02-12|Deepgram|Nova-3`, `2025-04-15|Deepgram|Aura-2`, `2025-05-01|NVIDIA|Parakeet TDT v2`, `2025-10-15|ByteDance|Seed-TTS 2.0`, `2025-01-21|Tencent|Hunyuan3D 2.0`, `2026-11-19|Google|Genie 4`, `2026-12-03|Google|MedGemma 2`, `2025-10-01|Hume AI|EVI 4 mini`, `2025-09-10|Stability AI|Stable Audio 2.5`, `2025-05-01|Suno|v4.5`, `2025-06-20|MiniMax|Music-1.5`, `2025-03-18|Udio|Allegro v1.5`.

**Ambíguo:** a M1 exige "série que já tem versão anterior na régua (veja o histórico do bloco)". Várias linhas são a versão 2, 3 ou 4 de séries que existem no mercado, mas cuja versão anterior não é uma linha do bloco (o histórico começa em 2025). A leitura literal usa só o bloco; a leitura de mercado usaria a versão anterior mesmo fora da régua.

**Leituras:**
- (a) **Escolhida:** só conta a versão anterior listada no histórico do bloco. Sonic-2, Nova-3, Aura-2, Parakeet TDT v2, Seed-TTS 2.0, Hunyuan3D 2.0, Genie 4, MedGemma 2, EVI 4 mini, Stable Audio 2.5, Suno v4.5, Music-1.5 e Allegro v1.5 são M2/série nova.
- (b) Conta a versão anterior do mercado. Nessa leitura, esses casos com número inteiro (Sonic-2, Nova-3, Aura-2, Parakeet v2, Seed-TTS 2.0, Hunyuan3D 2.0, Genie 4, MedGemma 2, EVI 4 mini) voltariam a M1, e os decimais (Stable Audio 2.5, Suno v4.5) continuariam M2.

### 2. Fronteira da série: família × sub-marca

**Chaves:** `2026-03-26|Google|Gemini 3.1 Flash Live`, `2026-04-15|Google|Gemini 3.1 Flash TTS`, `2026-09-15|Google|Gemini 3.8 Live`, `2026-09-22|Google|Gemini 3.8 Flash TTS`, `2026-12-02|Google|Gemini 4 Live`, `2026-07-30|Google|Gemini Robotics 2`, `2026-06-01|NVIDIA|Cosmos 3`, `2025-10-06|NVIDIA|Cosmos Transfer2.5`, `2026-11-27|Tencent|Hy3D 3.6`, `2026-07-09|Cartesia|Ink-2`, `2026-08-20|Adobe|Firefly Music Model`.

**Ambíguo:** a regra diz que a série é "a família com o mesmo nome" e cita Kling Video e Kling O1 como séries diferentes. Não diz se "Gemini 2.5 Flash Native Audio" é a versão 2.5 da série Gemini Live, se "Gemini 2.5 Flash Preview TTS" é a 2.5 da série Gemini TTS, se "Gemini Robotics-ER 1.5/1.6" é a versão anterior de "Gemini Robotics 2", se "Cosmos Transfer1" é a versão 1 de "Cosmos Transfer2.5", se "Hunyuan3D 2.1" é a versão anterior de "Hy3D 3.6" e se "Ink-Whisper" é a versão 1 de "Ink-2".

**Leituras:**
- (a) **Escolhida:** quando o número continua e a função é a mesma, tratei como a mesma família. Assim, 2.5 → 3.1 (Gemini Live/TTS), 1.6 → 2.0 (Gemini Robotics), 1 → 2.5 (Cosmos Transfer), 2.1 → 3.6 (Hunyuan3D/Hy3D) e 1 → 2 (Ink) são M1. O Firefly Audio Model → Firefly Music Model ficou M2 porque não há número nem declaração de sucessão.
- (b) Cada sub-marca é uma série própria. Nessa leitura, Gemini 3.1 Flash Live/TTS, Gemini Robotics 2, Cosmos Transfer2.5, Hy3D 3.6 e Ink-2 seriam primeiras versões de série nova (M2), e só Gemini 4 Live, Cosmos 3 e os casos com versão anterior no mesmo nome continuariam M1.

### 3. Sucessora direta com outro nome

**Chaves:** `2026-08-20|Adobe|Firefly Music Model` (M2), `2026-07-28|OpenAI|GPT-Transcribe` (M1), `2026-02-04|Mistral|Voxtral Transcribe 2` (M1), `2026-05-26|ElevenLabs|Music v2` (M1), `2026-02-12|Kyutai|Hibiki-Zero` (M2), `2026-07-09|Cartesia|Ink-2` (M1).

**Ambíguo:** a M1 aceita "geração nova com outro nome que a empresa apresenta como sucessora direta de uma série". O que conta como "apresenta"? O impacto de `GPT-Transcribe` diz que ele "substitui" o gpt-4o-transcribe; o de `Voxtral Transcribe 2` diz "segunda geração da transcrição"; o de `Music v2` diz "nova geração do modelo de música"; o de `Firefly Music Model` só diz "modelo de música"; o de `Hibiki-Zero` só diz "modelo ... treinado sem dados alinhados".

**Leituras:**
- (a) **Escolhida:** só aceitei a sucessão quando o texto da linha ou da fonte a declara ("segunda geração", "nova geração", "substitui"). Isso dá M1 a GPT-Transcribe, Voxtral Transcribe 2 e Music v2; Firefly Music e Hibiki-Zero ficam M2. Ink-2 entra por número (1 → 2), não por sucessão.
- (b) Aceitar também a sucessão implícita pela função (Firefly Audio → Music; Hibiki → Hibiki-Zero): as duas voltariam a M1. No limite, toda renomeação viraria M1 e a regra da "primeira versão de série nova" perderia efeito.

### 4. MAI Transcribe 2.5: a variante Streaming conta como a versão 2 na régua?

**Chave:** `2026-12-03|Microsoft|MAI Transcribe 2.5`.

**Ambíguo:** a única linha com o número 2 no bloco é `2026-10-01|Microsoft|MAI Transcribe 2 Streaming`, uma variante em streaming da MAI-Transcribe-2 batch (que não está no bloco). Se a variante conta como a versão 2, a 2.5 é decimal (M2); se não conta, a 2.5 é a primeira liberação 2.x e o inteiro 1 → 2 a tornaria M1.

**Leituras:**
- (a) **Escolhida:** a M1 manda contar "qualquer nível"; a variante Streaming é a versão 2 na régua, então 2.5 é decimal e fica M2. Usei o mesmo critério para Scribe v3 (v2 Realtime na régua), mas ali o inteiro 1 → 3 dá M1 de qualquer jeito.
- (b) Uma variante não abre a versão; só a liberação principal conta. Nessa leitura, MAI Transcribe 2.5 seria M1 (1 → 2.5).

### 5. M3: "primeiro" × "um dos primeiros"

**Chaves:** `2025-11-12|World Labs|Marble`, `2025-04-22|IBM|TerraMind`, `2026-07-06|Kyutai|MIRA`.

**Ambíguo:** mantive os três como M3, mas a fonte de Marble diz "first commercial 3D world model" e também "one of the first commercially available"; a de TerraMind é o paper do ICCV 2025 assinado por IBM/ESA; a de MIRA é a cobertura da Cinevva/Neurohive. "Primeiro de um tipo no mercado" exige uma capacidade que nenhum lançamento anterior tinha e uma fonte que não seja só o marketing da empresa; a fronteira entre "primeiro" e "um dos primeiros" não está na regra.

**Leituras:**
- (a) **Escolhida:** a cobertura independente e o paper bastam, e os três continuam M3.
- (b) "Um dos primeiros" não é "o primeiro": Marble cairia para M2/série nova; no limite, TerraMind e MIRA também, se a fonte for considerada alegação dos autores.

### 6. Chirp 3: HD voices: geração de modelo × recurso dentro do TTS

**Chave:** `2025-03-06|Google|Chirp 3: HD voices`.

**Ambíguo:** a linha acrescenta oito vozes em 31 locales ao serviço de TTS do Google Cloud, sem API ou produto separado. A I2 descarta "recurso, modo ou melhoria dentro de um produto que já existe" e "ampliação de acesso", mas a linha descreve a geração Chirp 3, não só um botão. Não há post de 500+ pontos no HN sobre ela para acionar a exceção da F1.

**Leituras:**
- (a) **Escolhida:** é uma geração nova de vozes (modelo), então M2/atualizacao da série Chirp 3.
- (b) É uma melhoria dentro do Cloud TTS, acessada no mesmo serviço: I2/recurso, descartado.

### 7. Suno v4.5-all: plano gratuito × variante de modelo

**Chave:** `2025-10-21|Suno|v4.5-all`.

**Ambíguo:** é a geração 4.5 oferecida no plano gratuito. A I2 descarta "novos planos de preço" e "ampliação de acesso ... de algo que já está na régua"; a M2 chama de variante/nível uma versão como "v4.5-all". A v1 tratou como M2/nivel.

**Leituras:**
- (a) **Escolhida:** como a 4.5 já está na régua e a linha só abre o acesso no plano gratuito, é I2/recurso, descartado.
- (b) É uma variante de modelo (v4.5-all), então M2/nivel.

### 8. Grok Voice Agent API: ferramenta × modelo de áudio

**Chave:** `2025-12-17|xAI|Grok Voice Agent API`.

**Ambíguo:** a linha está no bloco de áudio, mas descreve uma API/plataforma para desenvolvedores criarem agentes falados, não um modelo com pesos ou versão. Apliquei F3 (produto novo sem sinal de F1). Se for lida como modelo/série de áudio, seria a primeira versão da série Grok Voice Agent e ficaria M2/série nova.

**Leituras:**
- (a) **Escolhida:** F3/novo, secundário, como na v1.
- (b) M2/série nova, também secundário; mudam a regra e o tipo, não a decisão.

### 9. Categorias que parecem erradas

- `2025-09-24|NVIDIA|Audio2Face-3D`: é animação facial 3D a partir de fala; pode ser `audio` (fala) ou `outros` (geometria 3D). Mantive `outros`, como o lote; a decisão (M2) não muda.
- `2026-11-05|Meta|Muse Realtime Voice`: é um modo de voz dentro do app Muse, não um modelo autônomo; descartei por I2/recurso. Se a planilha quiser uma linha de modelo, falta o nome/API.
- `2025-12-17|xAI|Grok Voice Agent API`: já discutido na seção 8; é API/plataforma, não modelo de áudio.

## Mudanças da v1

Há **116 mudanças de decisão** e **26 mudanças só de regra/tipo** (o trio decisão/regra/tipo mudou em 142 linhas). A lista abaixo usa `decisão/regra/tipo`.

Resumo das decisões: 114 linhas passaram de `publicado` para `secundario`; 1 passou de `secundario` para `publicado` (`2026-10-27|Liquid AI|LFM3-Audio-2B`, que virou M1 por 2 → 3 sem depender de trilha); 1 passou de `secundario` para `descartado` (`2025-10-21|Suno|v4.5-all`, I2).

### Mudanças de decisão

**Adobe**

- `2025-10-28|Adobe|Firefly Audio Model`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-10-28|Adobe|Firefly Speech Model`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-08-20|Adobe|Firefly Music Model`: publicado/M1/versao → secundario/M2/serie-secundaria

**Alibaba**

- `2025-09-08|Alibaba|Qwen3-ASR-Flash`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-09-22|Alibaba|Qwen3-TTS-Flash`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-09-23|Alibaba|Qwen3-LiveTranslate-Flash`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-05-06|Alibaba|Fun-Music v1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-05-19|Alibaba|Qwen3.5-LiveTranslate-Flash-Realtime`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-07-14|Alibaba|Qwen-Audio-3.0`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-09-20|Alibaba|Qwen-Audio-3.1`: publicado/M1/versao → secundario/M2/versao-menor

**Allen AI**

- `2025-08-12|Allen AI|MolmoAct`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-06-17|Allen AI|MolmoMotion`: publicado/M1/novo → secundario/M2/serie-secundaria

**Amazon**

- `2025-04-08|Amazon|Amazon Nova Sonic`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-10-05|Amazon|Amazon Nova 2.5 Sonic`: publicado/M1/versao → secundario/M2/versao-menor

**ByteDance**

- `2025-10-15|ByteDance|Seed-TTS 2.0`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-11-30|ByteDance|Seed Audio 1.5`: publicado/M1/novo → secundario/M2/serie-secundaria

**Cartesia**

- `2025-03-07|Cartesia|Sonic-2`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-05-04|Cartesia|Sonic 3.5`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-08-27|Cartesia|Sonic 3.6`: publicado/M1/versao → secundario/M2/versao-menor

**Deepgram**

- `2025-02-12|Deepgram|Nova-3`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-04-15|Deepgram|Aura-2`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-10-02|Deepgram|Flux`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-08-12|Deepgram|Flux TTS`: publicado/M1/novo → secundario/M2/serie-secundaria

**ElevenLabs**

- `2025-02-26|ElevenLabs|Scribe v1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-06-03|ElevenLabs|Eleven v3 (alpha)`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-06-25|ElevenLabs|Voice Design v3`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-08-05|ElevenLabs|Eleven Music`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-05-28|ElevenLabs|Dubbing v2`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-10-20|ElevenLabs|Eleven Realtime v1`: publicado/M1/novo → secundario/M2/serie-secundaria

**Google**

- `2026-09-15|Google|Gemini 3.8 Live`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-07-29|Google|Lyria 3.5`: publicado/M1/versao → secundario/M2/versao-menor
- `2025-05-20|Google|Lyria 2`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-06-20|Google|Magenta RealTime`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-08-29|Google|Chirp 3: Transcription`: publicado/M1/versao → secundario/M2/variante
- `2025-12-19|Google|MedASR`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-08-26|Google|Gemini 3.5 Transcribe`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-09-22|Google|Gemini 3.8 Flash TTS`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-12-02|Google|CellGemma`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-03-25|Google|TxGemma`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-09-25|Google|Gemini Robotics-ER 1.5`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-04-14|Google|Gemini Robotics-ER 1.6`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-11-19|Google|Genie 4`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-12-03|Google|MedGemma 2`: publicado/M1/versao → secundario/M2/serie-secundaria

**Hume AI**

- `2025-02-26|Hume AI|Octave`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-10-01|Hume AI|EVI 4 mini`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-03-10|Hume AI|TADA`: publicado/M1/novo → secundario/M2/serie-secundaria

**IBM**

- `2025-04-16|IBM|Granite Speech 3.3`: publicado/M1/versao → secundario/M2/serie-secundaria

**Kyutai**

- `2025-02-06|Kyutai|Hibiki`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-06-19|Kyutai|Kyutai STT`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-07-03|Kyutai|Kyutai TTS`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-01-13|Kyutai|Pocket TTS`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-02-12|Kyutai|Hibiki-Zero`: publicado/M1/versao → secundario/M2/variante
- `2026-07-10|Kyutai|MuScriptor`: publicado/M1/novo → secundario/M2/serie-secundaria

**Liquid AI**

- `2026-10-27|Liquid AI|LFM3-Audio-2B`: secundario/M2/sem-trilha → publicado/M1/versao

**Meituan**

- `2026-03-30|Meituan|LongCat-AudioDiT`: publicado/M1/novo → secundario/M2/serie-secundaria

**Meta**

- `2025-11-10|Meta|Omnilingual ASR`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-12-16|Meta|SAM Audio`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-09-01|Meta|Muse Voice Transcribe`: publicado/M1/novo → secundario/M2/serie-secundaria

**Microsoft**

- `2025-08-28|Microsoft|MAI-Voice-1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-04-02|Microsoft|MAI-Transcribe-1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-11-17|Microsoft|MAI Realtime 1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-08-25|Microsoft|VibeVoice`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-01-21|Microsoft|VibeVoice-ASR`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-12-03|Microsoft|MAI Transcribe 2.5`: publicado/M1/versao → secundario/M2/versao-menor

**MiniMax**

- `2025-04-02|MiniMax|Speech-02`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-06-20|MiniMax|Music-1.5`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-10-29|MiniMax|MiniMax Speech-2.6`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-01-16|MiniMax|Music-2.5`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-01-23|MiniMax|Speech-2.8`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-04-10|MiniMax|Music-2.6`: publicado/M1/versao → secundario/M2/versao-menor

**Mistral**

- `2025-07-15|Mistral|Voxtral`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-03-23|Mistral|Voxtral TTS`: publicado/M1/novo → secundario/M2/serie-secundaria

**NVIDIA**

- `2025-05-01|NVIDIA|Parakeet TDT v2`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-08-14|NVIDIA|Canary-1B-v2`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-01-15|NVIDIA|PersonaPlex 7B`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-06-04|NVIDIA|Nemotron 3.5 ASR`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-08-03|NVIDIA|NemotronLabs VoiceChat 11B`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-01-06|NVIDIA|NVIDIA Cosmos`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-03-18|NVIDIA|Isaac GR00T N1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-03-18|NVIDIA|Cosmos Transfer1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-05-17|NVIDIA|Cosmos-Reason1-7B`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-05-28|NVIDIA|Isaac GR00T N1.5`: publicado/M1/versao → secundario/M2/versao-menor
- `2025-06-11|NVIDIA|Cosmos Predict2`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-09-24|NVIDIA|Audio2Face-3D`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-10-06|NVIDIA|Cosmos Predict2.5`: publicado/M1/versao → secundario/M2/versao-menor
- `2025-12-01|NVIDIA|NVIDIA DRIVE Alpamayo-R1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-12-15|NVIDIA|Isaac GR00T N1.6`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-03-16|NVIDIA|Isaac GR00T N1.7`: publicado/M1/versao → secundario/M2/versao-menor

**OpenAI**

- `2026-07-08|OpenAI|GPT-Live-1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-03-20|OpenAI|gpt-4o-transcribe`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-08-28|OpenAI|gpt-realtime`: publicado/M1/novo → secundario/M2/serie-secundaria

**Physical Intelligence**

- `2025-02-04|Physical Intelligence|π₀`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-09-08|Physical Intelligence|π0.5`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-04-16|Physical Intelligence|π0.7`: publicado/M1/versao → secundario/M2/versao-menor

**Sesame**

- `2025-02-27|Sesame|Conversational Speech Model`: publicado/M1/novo → secundario/M2/serie-secundaria

**Stability AI**

- `2025-09-10|Stability AI|Stable Audio 2.5`: publicado/M1/versao → secundario/M2/serie-secundaria

**StepFun**

- `2025-02-17|StepFun|Step-Audio`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-11-27|StepFun|Step-Audio-R1`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-01-14|StepFun|Step-Audio-R1.1`: publicado/M1/versao → secundario/M2/versao-menor

**Suno**

- `2025-05-01|Suno|v4.5`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-10-21|Suno|v4.5-all`: secundario/M2/nivel → descartado/I2/recurso
- `2026-03-26|Suno|v5.5`: publicado/M1/versao → secundario/M2/versao-menor
- `2026-10-01|Suno|Speech`: publicado/M1/novo → secundario/M2/serie-secundaria

**Tencent**

- `2025-08-28|Tencent|HunyuanVideo-Foley`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-11-13|Tencent|Hy Realtime`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-01-21|Tencent|Hunyuan3D 2.0`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2025-06-13|Tencent|Hunyuan3D 2.1`: publicado/M1/versao → secundario/M2/versao-menor
- `2025-07-26|Tencent|HunyuanWorld 1.0`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-12-30|Tencent|HY-Motion 1.0`: publicado/M1/novo → secundario/M2/serie-secundaria

**Xiaomi**

- `2025-09-19|Xiaomi|MiMo-Audio`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2026-03-18|Xiaomi|MiMo-V2-TTS`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-04-23|Xiaomi|MiMo-V2.5-TTS`: publicado/M1/versao → secundario/M2/versao-menor

**Zhipu AI**

- `2025-04-23|Zhipu AI|GLM-ASR`: publicado/M1/novo → secundario/M2/serie-secundaria
- `2025-12-11|Zhipu AI|GLM-TTS`: publicado/M1/novo → secundario/M2/serie-secundaria

**xAI**

- `2026-07-29|xAI|Grok Voice Think Fast 2.0`: publicado/M1/versao → secundario/M2/serie-secundaria
- `2026-04-23|xAI|Grok Voice 1.0`: publicado/M1/novo → secundario/M2/serie-secundaria

### Mudanças só de regra/tipo

**Alibaba**

- `2026-09-17|Alibaba|HappyOyster 1.0`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Allen AI**

- `2025-08-28|Allen AI|OLMoASR`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Black Forest Labs**

- `2026-09-23|Black Forest Labs|FLUX 3 Action`: secundario/M2/sem-trilha → secundario/M2/variante

**ByteDance**

- `2025-10-23|ByteDance|Seed3D 1.0`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Cohere**

- `2026-03-26|Cohere|Cohere Transcribe`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria
- `2026-07-07|Cohere|Cohere Transcribe Arabic`: secundario/M2/sem-trilha → secundario/M2/variante

**DeepSeek**

- `2026-11-13|DeepSeek|DeepSeek ASR`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Deepgram**

- `2026-10-23|Deepgram|Nova-3 Multilingual`: secundario/M2/atualizacao → secundario/M2/variante

**Google**

- `2025-05-20|Google|Gemini 2.5 Flash Native Audio`: secundario/M2/nivel → secundario/M2/serie-secundaria
- `2025-05-20|Google|Gemini 2.5 Flash Preview TTS`: secundario/M2/nivel → secundario/M2/serie-secundaria

**Hugging Face**

- `2025-06-03|Hugging Face|SmolVLA`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Kyutai**

- `2026-10-16|Kyutai|REKI`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Liquid AI**

- `2025-10-01|Liquid AI|LFM2-Audio`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Meta**

- `2025-11-19|Meta|SAM 3D Objects`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Microsoft**

- `2025-02-19|Microsoft|Muse`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria
- `2025-12-16|Microsoft|TRELLIS.2`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Moonshot AI**

- `2025-04-25|Moonshot AI|Kimi-Audio`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**OpenAI**

- `2026-07-28|OpenAI|GPT-Transcribe`: publicado/M1/novo → publicado/M1/versao

**Runway**

- `2026-11-11|Runway|Praxis-1`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Shanghai AI Laboratory**

- `2026-11-16|Shanghai AI Laboratory|Sage S2.1 Flash`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria
- `2025-05-26|Shanghai AI Laboratory|VeBrain`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Stability AI**

- `2025-01-08|Stability AI|Stable Point Aware 3D`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**StepFun**

- `2025-05-13|StepFun|Step1X-3D`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Technology Innovation Institute**

- `2026-10-06|Technology Innovation Institute|Falcon-ASR`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**Udio**

- `2025-03-18|Udio|Allegro v1.5`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria

**iFlytek**

- `2025-01-15|iFlytek|Spark Voice Simultaneous Interpretation`: secundario/M2/sem-trilha → secundario/M2/serie-secundaria
