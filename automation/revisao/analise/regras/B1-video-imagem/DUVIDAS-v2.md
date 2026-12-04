# Dúvidas e ambiguidades — lote B1 (vídeo e imagem), com a regra M nova

Reapliquei a regra M nova às 169 linhas de `LOTE.md`, partindo de `decisoes-v1.tsv`. O resultado está em `decisoes.tsv`: **122 publicados, 44 secundários e 3 descartados** (a v1 tinha 86/80/3). As mudanças estão no fim.

## Como li a regra nova

- **Trilha**: usei a tabela "Trilha de mídia por empresa", no fim de `LOTE.md`, que soma imagem + vídeo + áudio. Deixei de usar o cabeçalho de cada bloco, que conta um tipo só. Isso dá trilha a empresas que a v1 tratava como sem trilha no tipo da linha (Adobe 6, Amazon 5, Kyutai 8, Luma 6, Meituan 5, Meta 6, Midjourney 5, MiniMax 15, OpenAI 18, Stability 4, StepFun 9, NVIDIA 8, Zhipu 7, Shengshu 10).
- **Série**: toda série de geração conta; não existe mais "série principal". Série nova (nome novo) é versão nova, inclusive o primeiro modelo da empresa num tipo. Foi o que promoveu Imagen 4, Kolors 2.0, HappyHorse, H3, Aleph, Vidu S2 etc.
- **Variante**: edição, avatar, lip-sync, efeitos, upscaler, try-on, controle de câmera, tradução de imagem e referências continuam M2. Nível menor (Turbo, Lite, Flash, Fast, Mini), snapshot datado e patch de terceira casa (0.9.5 → 0.9.6) também.
- **Versão**: mudança de número com uma casa decimal é versão nova (M1), mesmo que o impacto diga "atualização". Mantive as leituras decimais da v1 (Pika 2.1, Midjourney V8.1, Ray3.14 etc.).
- **M3**: só primeiro de um tipo no mercado, com fonte independente do marketing da empresa.

## Ambiguidades que restam

### 1. Série nova × variante

A regra nova resolveu o "série principal", mas não a fronteira entre uma série própria e uma variante. Estes casos continuam discutíveis:

- **`FLUX.1 Krea [dev]`**: tratei como **Krea 1**, primeira versão da série Krea, e portanto M1. A leitura alternativa é que é uma variante do FLUX.1 (M2) ou um ajuste fino de terceiro (I2/derivado, descartado).
- **`Aleph`, `Aleph 2.0` e `Step Image Edit 2`**: são modelos de edição com nome próprio. Tratei como séries independentes (M1). A leitura alternativa é que "edição" é variante pela M2, e os três voltariam a secundário.
- **`AURA`**: é um modelo de fala para vídeo que gera avatares falantes. Tratei como série nova (M1). A leitura alternativa é "avatar" = variante (M2).
- **`H3-Image`**: tratei como série nova em imagem (M1); a leitura alternativa é que é a variante de imagem do H3 (M2).
- **`Gemini 2.0 Flash Experimental Image Generation`**: tratei como primeira liberação da série de imagem do Gemini 2.0 Flash (M1). A leitura alternativa é que é um modo experimental dentro do Gemini 2.0 Flash (I2/recurso, descartado).
- **`Qwen-MT-Image` e `Qwen-MT-Image-2.0`**: tratei como variante de tradução de imagem (M2). A leitura alternativa é que é serviço especializado de tradução, não modelo generativo (I2/não-generativo, descartado).

Ficaram como variantes claras (M2): `Qwen-Image-Layered`, `HunyuanImage 3.0-Instruct`, `LongCat-Video-Avatar 1.5/1.6`, `Ray3 Modify`, `Vidu Q3 Reference-to-Video`, `Runway Gen-4 References` e `Hailuo 01 Director`. Ficaram como M1 as versões que só saíram num nível ou edição: `Kling AI 2.0 Master Edition`, `Kling AI 2.5 Turbo` e `Seedance 1.5 pro`.

### 2. Nível de cima e a janela de 30 dias

A regra do nível de cima continua igual, e alguns casos dependem de saber qual é o nível superior e quando ele chegou:

- **`FLUX.2 [max]` × `FLUX.2 [pro]`**: a 2.0 abriu em 25/11/2025 com [pro], [dev] e [flex]; o [max] chegou em 16/12/2025, 21 dias depois. Mantive **[max] M1** e **[pro] M2**. Se o [pro] for a abertura da versão, os dois invertem.
- **`GPT Image 2.6 Sunburst` × `Flare`**: saíram no mesmo dia (04/11/2026). Mantive **Sunburst M1** (qualidade) e **Flare M2** (velocidade). Se os dois forem irmãos do mesmo anúncio, só o mais capaz é marco — que é a leitura escolhida.
- **`Wan3.0` × `Wan3.0-Video-Prime`**: o Prime chegou 14 dias depois e aceita quatro modalidades de referência. Mantive **Wan3.0 M1** e **Prime M2** por ser variante de referências, não nível de cima.
- **`Seedream 5.0` (Pro)**: a 5.0 abriu com a Lite em fevereiro e a Pro em julho, mais de 30 dias depois. Mantive **Pro M2**. Se a Lite não fizer parte da mesma versão 5.0, a Pro seria a abertura (M1).
- **`Wan2.6 Flash`**: a base 2.6 (t2v/i2v) saiu em 03/12/2025 e o Flash em 15/01/2026; mantive **M2** (changelog do Alibaba Cloud Model Studio). Se o Flash fosse a única liberação da 2.6, seria M1.
- **`Adobe Firefly Image Model 4 Ultra`**: tratei o Ultra como a abertura da versão 4.0 (M1). Se o Ultra for um nível posterior da 4ª geração, seria M2/nivel.
- **`Nano Banana Pro`**: tratei como geração nova (Gemini 3 Pro Image), M1. A leitura alternativa é nível Pro da mesma geração Nano Banana (M2/nivel).
- **`FLUX.1 Kontext [max]`**: tratei como primeira liberação da série Kontext, no nível [max], M1. A leitura alternativa é variante de edição do FLUX.1 (M2).
- **`MAI-Image-2.5-Pro`**: o Pro chegou 51 dias depois da 2.5; mantive **M2/nivel**.

### 3. M3

- **`Kling O1`**: mantive **M3/primeiro** com o anúncio da Kuaishou e a cobertura do The Decoder (01/12/2025) como fonte independente. Se essa cobertura for considerada insuficiente, o O1 cai para **M1** (série nova, Kuaishou com 11 linhas de mídia) — o nível continua publicado, mas a regra e o tipo mudam.

### 4. I2 × M2

- **`Amazon Nova Canvas (virtual try-on)`**, **`Meta Muse Realtime Avatar`** e **`Krea Realtime Video`**: mantive **I2/recurso** (descartados), porque são modos dentro de um produto que já existe. A leitura alternativa é que são variantes (try-on, avatar, modelo) e deveriam ser **M2**.
- **`FLUX.1 Krea [dev]`** também pode ser I2/derivado; ver §1.

### 5. Categoria

- **`HY-World 1.5 (WorldPlay)`**: está em `video`, mas é um world model, que o CRITERIO põe em `outros`. Se for `outros`, a Tencent tem 6 linhas em `outros` e a linha continua M1; muda só a trilha de referência.
- **`Stable Virtual Camera`**: está em `video`, mas é geração de novas vistas/controle de câmera 3D, que pode ser `outros`. Se for `outros`, a Stability tem 1 linha em `outros` e a linha volta a **M2/sem-trilha**.
- **`Qwen-MT-Image` e `Qwen-MT-Image-2.0`**: podem ser `especializada` em vez de `imagem`; nesse caso viram I2/não-generativo.

### 6. Prévia

- **`Vidu Q4 Preview`**, **`SCAIL-Preview`** e **`Wan2.5 Preview`**: mantive **M1**, porque a prévia pública abre a versão. A leitura alternativa é que uma prévia ainda não disponível é secundária (M2) até a versão final.

### 7. Versão decimal e "atualização"

- **`Qwen-Image-2.1`**: saiu depois do 3.0 e é um modelo aberto compacto de 7B. Mantive **M1** como versão 2.1 da linha 2.x. A leitura alternativa é que é atualização/versão menor do 2.0, lançada depois do flagship, e portanto M2.
- **`Step1X-Edit v1.2`**: mantive **M1** como versão 1.2; a leitura alternativa é "revisão de 1.0" (M2).
- **`Ray3.14`**: mantive **M1** como versão 3.14; a leitura alternativa é 3.1.4, um patch de terceira casa (M2).
- **`Ideogram 2a`**: mantive **M2/nivel** como versão rápida e barata da geração 2; a geração 2.0 é anterior ao lote. Se "só saiu como Fast" fosse lido ao pé da letra, seria M1.

## Nota sobre a trilha

A tabela do fim de `LOTE.md` conta linhas de toda a régua, não só as deste lote. Foi o que usei, como a regra manda. Se alguém contar só os blocos deste lote, Amazon (2), Kyutai (1), Meta (2), NVIDIA (2) e Stability (1) perdem a trilha e as linhas correspondentes voltam a M2; nas demais empresas o próprio lote já soma 3 ou mais. Essa é a maior fonte de divergência em relação à v1.

## Mudanças da v1

36 linhas passaram de secundário para publicado e uma mudou de M3 para M1 sem mudar de nível. Em ordem do arquivo:

- `2025-04-24|Adobe|Firefly Image Model 4 Ultra`: secundario (M2/nivel) → publicado (M1/novo)
- `2025-10-28|Adobe|Firefly Image Model 5`: secundario (M2/sem-trilha) → publicado (M1/versao)
- `2025-02-12|Adobe|Firefly Video Model`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2026-04-01|Alibaba|Wan2.7-Image`: secundario (M2/serie-secundaria) → publicado (M1/versao)
- `2026-04-28|Alibaba|HappyHorse 1.0`: secundario (M2/serie-secundaria) → publicado (M1/novo)
- `2026-06-16|Alibaba|HappyHorse 1.1`: secundario (M2/serie-secundaria) → publicado (M1/versao)
- `2025-04-07|Amazon|Amazon Nova Reel 1.1`: secundario (M2/atualizacao) → publicado (M1/versao)
- `2026-08-04|Black Forest Labs|FLUX 3 Video`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2025-03-12|Google|Gemini 2.0 Flash Experimental Image Generation`: secundario (M2/serie-secundaria) → publicado (M1/novo)
- `2025-05-20|Google|Imagen 4`: secundario (M2/serie-secundaria) → publicado (M1/versao)
- `2025-07-31|Krea|FLUX.1 Krea [dev]`: secundario (M2/serie-secundaria) → publicado (M1/novo)
- `2025-04-15|Kuaishou|Kolors 2.0`: secundario (M2/serie-secundaria) → publicado (M1/versao)
- `2026-11-20|Kyutai|AURA`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2026-03-23|Luma|Uni-1`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2025-12-05|Meituan|LongCat-Image`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2026-07-07|Meta|Muse Image`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2025-11-04|Microsoft|MAI-Image-1`: publicado (M3/primeiro) → publicado (M1/novo)
- `2025-06-18|Midjourney|V1 Video Model`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2026-11-10|MiniMax|H3-Image`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2025-02-15|MiniMax|Image-01`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2026-07-31|MiniMax|MiniMax H3`: secundario (M2/serie-secundaria) → publicado (M1/novo)
- `2025-03-16|NVIDIA|SANA-1.5`: secundario (M2/sem-trilha) → publicado (M1/versao)
- `2026-11-24|NVIDIA|Nemotron-Labs-Image-30B-A3B`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2025-10-06|OpenAI|Sora 2`: secundario (M2/sem-trilha) → publicado (M1/versao)
- `2025-07-17|Runway|Act-Two`: secundario (M2/serie-secundaria) → publicado (M1/versao)
- `2025-07-31|Runway|Aleph`: secundario (M2/serie-secundaria) → publicado (M1/novo)
- `2026-05-21|Runway|Aleph 2.0`: secundario (M2/serie-secundaria) → publicado (M1/versao)
- `2025-12-01|Shengshu|Vidu Q2 Image`: secundario (M2/sem-trilha) → publicado (M1/versao)
- `2026-09-14|Shengshu|Vidu Image`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2026-09-15|Shengshu|Vidu S2`: secundario (M2/serie-secundaria) → publicado (M1/novo)
- `2025-03-18|Stability AI|Stable Virtual Camera`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2026-04-29|StepFun|Step Image Edit 2`: secundario (M2/serie-secundaria) → publicado (M1/novo)
- `2025-02-17|StepFun|Step-Video`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2025-12-17|Tencent|HY-World 1.5 (WorldPlay)`: secundario (M2/serie-secundaria) → publicado (M1/versao)
- `2025-03-04|Zhipu AI|CogView-4`: secundario (M2/sem-trilha) → publicado (M1/versao)
- `2026-01-14|Zhipu AI|GLM-Image`: secundario (M2/sem-trilha) → publicado (M1/novo)
- `2025-07-15|Zhipu AI|CogVideoX-3`: secundario (M2/serie-secundaria) → publicado (M1/versao)

### Ajustes sem mudança de nível

- `2025-08-27|Alibaba|Qwen-MT-Image`: tipo serie-secundaria → variante.
- `2026-08-28|Alibaba|Qwen-MT-Image-2.0`: tipo serie-secundaria → variante.
- `2025-08-14|Google|Imagen 4 Fast`: nota ajustada (o Imagen 4 virou M1; o Fast continua M2/nivel).
- `2025-04-30|Runway|Gen-4 References`: nota ajustada; a Runway tem trilha de mídia (7), então o M2 vem da variante de referências, não de "sem trilha".
- `2025-12-01|Kuaishou|Kling O1`: nota ajustada para citar a fonte independente (The Decoder).
