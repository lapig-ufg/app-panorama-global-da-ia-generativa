# Dúvidas e ambiguidades — lote B1 (vídeo e imagem)

Decidi as 169 linhas aplicando REGRAS.md e, para o que é modelo de linguagem, CRITERIO.md (não houve linha de linguagem neste lote). O resultado está em `decisoes.tsv`: **86 publicados, 80 secundários e 3 descartados**.

## Como li as regras (para a leitura poder ser refeita)

- **Trilha**: usei o número que vem no cabeçalho de cada bloco ("trilha: N linhas"), inclusive quando uma linha do bloco foi descartada. Empresa com 2 linhas ou menos no tipo é "sem trilha" e recebe M2, salvo M3.
- **Série principal**: a série com mais linhas da empresa no tipo no histórico do bloco. Série secundária recebe M2. Série nova que é continuada no lugar da antiga também conta como principal (foi o caso da Omni, que a própria linha 1.2 diz substituir o Veo 3.1).
- **M1**: primeira liberação de uma versão nova da série principal, com empresa com trilha. Tratei mudança de número com uma casa decimal (3.0 → 3.1, 2.0 → 2.1, V8 → V8.1, 2.0 → 2.3) como versão nova; tratei a terceira casa (0.9.5 → 0.9.6), snapshots datados (2511, 2512) e níveis (Turbo, Lite, Flash, Fast, Mini, Pro, Max, Klein, Prime) como M2. Prévia pública abre a versão. Versão que só saiu como Turbo/Lite/Flash conta como a versão (M1).
- **M2**: nível menor de versão já lançada, atualização/snapshot/patch, variante, série secundária e qualquer modelo de empresa sem trilha no tipo.
- **M3**: usei M3(a) para o "primeiro claro" de mercado (Kling O1) e M3(b) só para o primeiro modelo de uma empresa que já tem trilha no próprio tipo (MAI-Image-1).
- **I2**: recurso/modo dentro de produto existente foi descartado; atualização de modelo, variante com pesos e modelo acessível à parte foram tratados como lançamento (M2).

## Ambiguidades

### 1. M1 × M2: "versão nova" × "atualização"

Esta é a ambiguidade que mais muda o resultado. A M1 diz "o número muda, inclusive decimal"; a M2 diz "atualização ou snapshot". Várias linhas têm número novo e o impacto as chama de "atualização".

**Leitura A (escolhida)**: mudou o número de versão (com uma casa decimal) = versão nova = M1, mesmo que o texto diga "atualização". Foram decididas por essa leitura (várias estavam secundárias e passaram a publicado): `Pika 2.1`, `Pika 2.2`, `Pika 2.5`, `Midjourney V8.1`, `Midjourney V8.2`, `Ideogram 4.6`, `Nano Banana 2.1`, `FLUX 3.1 Image`, `Seedream 4.5`, `Seedream 5.5`, `Ray3.14`, `Ray3.2`, `Kling 2.1`, `Hailuo 2.3`, `LTX-2.3`, `LTX-2.5`, `Step1X-Edit v1.2`, `HunyuanVideo 1.5`, `HunyuanImage 2.1`, `Vidu Q1`, `Vidu Q2`, `Vidu Q3`, `Vidu Q4 Preview`, `Qwen-Image-2.1`, `GPT Image 1.5`, `ChatGPT Images 2.5`, `MAI-Image-2`, `MAI-Image-2.5`, `Gemini Omni 1.1 Flash`, `Gemini Omni 1.2 Flash`, `Seedance 1.5 pro`, `Seedance 2.0`, `Seedance 2.5`, `Seedream 3.0`, `Seedream 4.0`.

**Leitura B**: só uma geração nova (número inteiro) é M1; qualquer decimal é atualização e vai para M2. Se essa for a intenção, todas as linhas acima voltam a secundário (menos as que já eram M1 por outro motivo). A favor da leitura B está o uso de "atualização" nos impactos; a favor da A está a letra expressa da M1 ("inclusive decimal: Veo 3 → 3.1") e o fato de as empresas chamarem esses lançamentos de versão (a Midjourney chama V8.1 de "our next version of V8"; a Luma chama Ray3.14 de "major update" e "Ray3 Pi").

**Caso especial — patches de três componentes**: `LTX-Video 0.9.5`, `0.9.6`, `0.9.7`, `0.9.8` foram tratados como patches da série 0.9 (M2), porque o repositório da Lightricks os anuncia como "new checkpoint" dentro da 0.9, não como geração nova. Se a leitura for "qualquer número que muda é versão", os quatro viram M1. O mesmo raciocínio de patch não foi aplicado a `Ray3.14` (tratei como 3.14, uma versão decimal, e não como 3.1.4).

**Caso especial — `Step1X-Edit v1.2`**: tratei como versão 1.2 (M1); a leitura alternativa é "revisão de 1.0" (M2).

**Caso especial — `Qwen-Image-2.1`**: saiu depois do 3.0 e é um modelo aberto compacto de 7B. Tratei como versão 2.1 da linha 2.x (M1). A leitura alternativa é que é uma atualização/versão menor do 2.0, lançada depois do flagship, e portanto M2.

### 2. A janela de 30 dias e o "nível de cima"

- **`FLUX.2 [pro]` × `FLUX.2 [max]`**: a 2.0 abriu em 25/11/2025 com [pro], [dev] e [flex]; o [max], "highest quality", chegou em 16/12/2025, 21 dias depois. Pela M1, o marco é o nível de cima: **`[max]` publicado (M1/superior)** e **`[pro]` secundário (M2/nivel)**. A leitura alternativa é o [pro] como abertura da versão e o [max] como nível posterior (foi o que o nível atual da planilha indicava).
- **`GPT Image 2.6 Flare` × `GPT Image 2.6 Sunburst`**: os dois saíram no mesmo dia (04/11/2026). O Sunburst é o nível de qualidade e o Flare o de velocidade; pela regra do nível de cima, **Sunburst M1/superior** e **Flare M2/nivel**. A leitura alternativa é o Flare como primeiro da API (M1) e o Sunburst como irmão (M2), ou os dois como irmãos do mesmo anúncio (só o mais capaz é marco).
- **`Wan3.0` × `Wan3.0-Video-Prime`**: o Prime chegou 14 dias depois e "aceita quatro modalidades de referência". Tratei o Prime como variante de referências, não como nível de cima declarado, então **Wan3.0 M1** e **Prime M2**. Se o Prime for o nível de cima, a regra dos 30 dias inverteria: Prime M1 e Wan3.0 M2.
- **`Seedream 5.0` (Pro)**: o impacto diz que a 5.0 abriu com a Lite em fevereiro e a Pro em julho. Como a Pro chegou mais de 30 dias depois, tratei a Pro como nível posterior (M2). A leitura alternativa é que a Lite não faz parte da mesma "versão 5.0" (é outra variante), e aí a Pro seria a abertura da versão (M1).
- **`Wan2.6 Flash`**: a base 2.6 (t2v/i2v) saiu em 03/12/2025 e o Flash em 15/01/2026, então o Flash é nível menor (M2). Confirmei no changelog do Alibaba Cloud Model Studio. A leitura alternativa (só o Flash no lote) faria dele a abertura da 2.6 (M1), que era o nível atual.

### 3. Versões que só saíram como Turbo/Flash

- **`Kling AI 2.5 Turbo`**: a API da Kling lista a 2.5 apenas como "Kling 2.5 Turbo"; não achei uma 2.5 não-Turbo. Pela M1 ("se a versão só saiu como Turbo... ela conta"), fica **M1**. Se existir uma 2.5 não-Turbo fora do lote, vira M2/nivel.
- **`Wan2.6 Flash`**: existe base 2.6, então M2 (ver acima).
- **`Recraft V4.1 Flash`**: a Recraft tem só 2 linhas em imagem (sem trilha), então é M2 de qualquer forma; se tivesse trilha, o fato de só aparecer Flash no lote a faria M1 pela mesma regra da Kling.

### 4. Série principal × série secundária

- **`Imagen 4` e `Imagen 4 Fast`**: a série Imagen tem 2 linhas contra 5 da Nano Banana/Gemini Image. Tratei Imagen como série secundária (**M2**), inclusive a geração 4. Leitura alternativa: em maio de 2025 a Imagen era a série principal da Google, e a Nano Banana só a substituiu depois; se a série principal for julgada na data do lançamento, `Imagen 4` seria M1. A regra, porém, manda olhar o histórico do bloco, e a Nano Banana tem mais linhas.
- **`Aleph` e `Aleph 2.0`**: a série Gen tem 3 linhas (Gen-4, Gen-4 Turbo, Gen-4.5) contra 2 da Aleph. Tratei Aleph como série secundária (**M2**), apesar de ser um modelo de edição de vídeo e de o nível atual estar publicado. Leitura alternativa: Aleph é uma capacidade/série nova e principal, e aí `Aleph` e `Aleph 2.0` seriam M1.
- **`Vidu S2`**: a linha Vidu/Q tem 7 linhas contra 1 da S2. Tratei S2 como série secundária (**M2**). Leitura alternativa: S2 é uma série nova de tempo real que passa a ser continuada e vira principal (M1), como estava no nível atual.
- **`MiniMax H3`**: a série Hailuo tem 3 linhas contra 1 da H3. Tratei H3 como série secundária (**M2**). Leitura alternativa: H3 é a Hailuo 3/sucessora e deveria ser M1.
- **`Gemini Omni 1.1 Flash` e `1.2 Flash`**: a Omni tem 3 linhas contra 4 do Veo, mas o impacto da 1.2 diz que ela "substitui o Veo 3.1 como motor de geração de vídeo em produtos do Google". Pela cláusula "série nova que passa a ser continuada no lugar da antiga também é principal", tratei a Omni como principal e as duas versões como **M1**. Leitura alternativa: o Veo é a principal por ter mais linhas, e a Omni seria secundária (M2).
- **`LongCat-Video-Avatar 1.5` e `1.6`**: a série Avatar tem 2 linhas contra 1 do LongCat-Video, mas Avatar é variante (avatar/lip-sync), e a M2 manda variante para secundário. Tratei as duas como **M2/variante**. Leitura alternativa: contar linhas literalmente faria do Avatar a série principal e as duas versões seriam M1.
- **`Kling Image 3.0` e `4.0`**: Kling Image tem 2 linhas contra 1 da Kolors; tratei Kling Image como principal (**M1**) e Kolors como secundária. Leitura alternativa: Kolors é a série de imagem mais antiga e a Kling Image é a nova; se a nova não for considerada continuada no lugar da antiga, Kling Image seria secundária.
- **`HY-World 1.5 (WorldPlay)`**: 1 linha contra 3 da HunyuanVideo; **M2/série secundária**. Leitura alternativa: world model é outro tipo (ver §8).
- **`CogVideoX-3`**: 1 linha contra 2 da SCAIL; **M2/série secundária**.
- **`Step Image Edit 2`**: 1 linha contra 2 da Step1X-Edit; **M2/série secundária**.
- **`Qwen-MT-Image`/`Qwen-MT-Image-2.0`** (2 linhas contra 8 da Qwen-Image), **`Wan2.7-Image`** (1 linha em imagem contra 8 da Qwen-Image), **`HappyHorse 1.0/1.1`** (2 contra 7 da Wan): todos **M2/série secundária**.

### 5. O corte de trilha (3 linhas)

- **Adobe**: 2 linhas em imagem e 1 em vídeo. Pelo corte de 3, `Firefly Image Model 4 Ultra`, `Firefly Image Model 5` e `Firefly Video Model` são **M2** (sem-trilha/nivel). Se o corte fosse 2, os dois de imagem seriam M1. Essa é a maior divergência em relação ao nível atual, que tinha os três como publicado.
- **`Sora 2`**: a OpenAI tem só 2 linhas em vídeo (Sora e Sora 2), então é **M2/sem-trilha**, apesar de ser uma versão 2.0 e de estar publicado no nível atual. Se o corte fosse 2, seria M1.
- **`Uni-1` (Luma, imagem 1)**, **`Muse Image` (Meta, imagem 1)**, **`V1 Video Model` (Midjourney, vídeo 1)**, **`Marey` (Moonvalley, vídeo 1)**, **`FLUX 3 Video` (BFL, vídeo 1)**, **`AURA` (Kyutai, vídeo 1)**, **`Stable Virtual Camera` (Stability, vídeo 1)**, **`Firefly Video Model`**, **`Runway Gen-4 References` (Runway, imagem 1)**: todos **M2/sem-trilha**. Vários estão publicados no nível atual; a regra da trilha os derruba. Leitura alternativa: o corte de 3 não vale para o primeiro modelo de uma empresa no tipo (M3), o que promoveria alguns deles.

### 6. M3(b): "primeiro modelo de uma empresa no tipo em que ela tem trilha"

- Apliquei M3(b) só a **`MAI-Image-1`**: o impacto diz "primeiro gerador de imagens desenvolvido inteiramente pela Microsoft" e a Microsoft tem 5 linhas em imagem. É um caso claro.
- Não apliquei a **`Uni-1`** (primeiro modelo de imagem da Luma, mas Luma tem 1 linha em imagem), **`Muse Image`** (primeiro do Meta Superintelligence Labs, mas Meta tem 1), **`V1 Video Model`** (primeiro vídeo do Midjourney, mas 1 linha) nem **`Marey`** (1 linha), porque li "no tipo em que ela tem trilha" como exigindo 3+ linhas naquele tipo.
- A regra é circular: se a trilha conta a própria linha, o primeiro modelo de uma empresa que venha a ter 3+ linhas seria sempre M3(b). A leitura alternativa é essa (retroativa), e nesse caso Uni-1, Muse Image e V1 Video seriam M3. A leitura escolhida é a que exige que a empresa já tenha a trilha no tipo.
- **`Kling O1`** não é M3(b): é M3(a), primeiro modelo de um tipo no mercado. A Kuaishou o anuncia como "world's first unified multimodal video model" (release de 02/12/2025 e release notes da Kling; cobertura independente do The Decoder). Se a alegação for só marketing, O1 vira M2/série secundária (1 linha contra 7 da Kling).

### 7. I2 × M2: recurso dentro do produto × atualização de modelo

- **`Amazon Nova Canvas (virtual try-on)`**: descartei como **I2/recurso**. O virtual try-on é um modo dentro do Nova Canvas, no Bedrock, sem produto à parte. Leitura alternativa: é uma atualização do modelo (M2/atualização), como estava no nível atual.
- **`Meta Muse Realtime Avatar`**: descartei como **I2/recurso**. O avatar que reage à fala é um modo dentro do aplicativo Muse. Leitura alternativa: modelo/variante de vídeo (M2).
- **`Krea Realtime Video`**: descartei como **I2/recurso**. Pintura, webcam e captura de tela alimentando o vídeo em tempo real é um modo dentro da ferramenta da Krea. Leitura alternativa: modelo novo (M2/sem-trilha).
- **`FLUX.1 Krea [dev]`**: mantive como **M2/série secundária**, porque é um modelo co-publicado pela Krea e pela BFL, com pesos, e a Krea o trata como produto. Leitura alternativa: é um ajuste fino do FLUX.1 da BFL feito por terceiro, o que seria **I2/derivado** (descarte). Se for descartado, a Krea cai de 3 para 2 linhas em imagem e, pela contagem literal, `Krea 2` e `Krea 3` perderiam a trilha e virariam M2 — por isso mantive o cabeçalho de 3 linhas como dado do lote.
- **`Qwen-MT-Image` e `Qwen-MT-Image-2.0`**: mantive como M2/série secundária. Leitura alternativa: é um serviço de tradução de texto em imagem, não um modelo generativo, e deveria ser I2/não-generativo (descarte). O impacto diz que ele preserva layout e tipografia, o que exige geração/edição de imagem; por isso não descartei.
- **`Stable Virtual Camera`**: mantive como M2/sem-trilha (modelo de difusão com pesos). Leitura alternativa: é `outros` (multi-view/3D), não `video`.

### 8. Categorias que parecem erradas

- **`2025-12-17|Tencent|HY-World 1.5 (WorldPlay)`**: é um world model (difusão de vídeo em streaming para world modeling). O CRITERIO coloca "world models" em `outros`, mas o bloco o agrupou em `video`. Mantive `video` porque o lote é a fonte da categoria; se a categoria for corrigida, a linha muda de tipo e a série principal de Tencent em `outros` precisa ser recontada.
- **`2026-11-05|Meta|Muse Realtime Avatar`**: é um recurso do aplicativo Muse, não um modelo de vídeo autônomo. Descartei por I2/recurso; se a categoria for "vídeo", falta um modelo separado.
- **`2025-07-02|Amazon|Amazon Nova Canvas (virtual try-on)`**: é um recurso do Nova Canvas, não um lançamento de modelo. Descartei por I2/recurso; se a planilha quiser uma linha de atualização, o tipo correto seria `atualizacao` (M2).
- **`2025-08-27|Krea|Realtime Video`**: é um modo da ferramenta de vídeo da Krea, não um modelo. Descartei por I2/recurso; se for modelo, falta o nome dele.
- **`2025-08-27|Alibaba|Qwen-MT-Image`** e **`2026-08-28|Alibaba|Qwen-MT-Image-2.0`**: são serviços especializados de tradução de texto dentro da imagem; podem ser `especializada` em vez de `imagem`.
- **`2025-03-18|Stability AI|Stable Virtual Camera`**: é geração de novas vistas/controle de câmera 3D; pode ser `outros` em vez de `video`.

### 9. Outras decisões pontuais que podem ser lidas de outro jeito

- **`FLUX.1 Kontext [max]`**: tratei como **M1** por ser a primeira liberação da linha Kontext no nível [max] (nova linha da série principal FLUX). Leitura alternativa: é uma variante de edição da FLUX.1, sem número novo, e deveria ser M2/variante (o nível atual é publicado).
- **`Nano Banana Pro (Gemini 3 Pro Image)`**: tratei como **M1** por ser uma geração nova (Gemini 3 Pro Image) que sucede o Nano Banana. Leitura alternativa: é o nível Pro da mesma geração, e deveria ser M2/nivel.
- **`Vidu Q4 Preview` e `SCAIL-Preview`**: tratei como **M1** porque a prévia pública abre a versão. Leitura alternativa: prévia de um modelo que ainda não está disponível é secundária (M2) até a versão final.
- **`Wan2.5 Preview`**: idem; a prévia pública na API e no app abriu a 2.5, então M1.
- **`Seedance 1.5 pro`**: tratei como **M1** porque é a liberação oficial da versão 1.5 (não há uma 1.5 não-Pro no lote). Leitura alternativa: o "Pro" é um nível e a versão 1.5 não teria uma abertura "de cima"; ainda assim, a M1 conta versão que só saiu como um nível.
- **`Kling 2.5 Turbo`**: ver §3.
- **`HunyuanImage 2.1`**: tratei como **M1** (primeira liberação da 2.1, série principal HunyuanImage). Leitura alternativa: é uma atualização da 2.0, sem geração nova (M2).
- **`HunyuanVideo 1.5`**: idem, versão 1.5 (M1); leitura alternativa, atualização da 1.0 (M2).
- **`Ray3.2`**: versão 3.2 (M1); leitura alternativa, atualização da 3.14 (M2). O nível atual já era publicado, então mantive.
- **`Midjourney V8.2`**: versão 8.2 (M1); o texto da Midjourney chama de "update focused on aesthetics". Leitura alternativa, M2/atualização.
- **`Ideogram 4.6`**: versão 4.6 (M1); leitura alternativa, atualização da 4.0 (M2).
- **`Nano Banana 2.1`**: versão 2.1 (M1); leitura alternativa, atualização da 2 (M2).
- **`FLUX 3.1 Image`**: versão 3.1 (M1); leitura alternativa, atualização da 3 (M2).
- **`Seedream 4.5` e `5.5`**: versões decimais (M1); leitura alternativa, atualizações (M2).
- **`Pika 2.1`, `2.2`, `2.5`**: versões decimais (M1); leitura alternativa, atualizações (M2), que era o nível atual dos três.
- **`Vidu Q1`, `Q2`, `Q3`, `Q4`**: versões da linha principal (M1); leitura alternativa, atualizações (M2).
- **`GPT Image 1.5`, `ChatGPT Images 2.5`, `MAI-Image-2`, `MAI-Image-2.5`**: versões decimais (M1); leitura alternativa, atualizações (M2).
- **`Gemini Omni 1.1 Flash` e `1.2 Flash`**: versões decimais da Omni (M1); leitura alternativa, atualizações (M2).

### 10. Fontes web usadas para decidir fatos

- **Kling O1**: Kuaishou, "Kling O1 Launches as the World's First Unified Multimodal Video Model" (02/12/2025) e release notes da Kling; The Decoder, 01/12/2025. Confirmou o M3(a).
- **Kling 2.5 Turbo**: documentação da API da Kling (a 2.5 aparece só como "Kling 2.5 Turbo") e release notes de 23/09/2025. Confirmou o M1 por "versão que só saiu como Turbo".
- **Wan2.6**: Alibaba Cloud Model Studio, changelog (wan2.6-t2v/i2v em 03/12/2025; wan2.6-i2v-flash em 15/01/2026). Decidiu o M2 do Flash.
- **FLUX.2 [max]**: Black Forest Labs, release notes (FLUX.2 [pro]/[flex] em 25/11/2025; [max] em 16/12/2025, "highest quality"). Decidiu o M1 do [max] e o M2 do [pro].
- **Seedream 5.0**: ByteDance Seed, "Introducing Seedream 5.0 Lite" (13/02/2026) e "Seedream 5.0 Pro" (08/07/2026); BytePlus ModelArk. Decidiu o M2 da Pro.
- **LTX-Video 0.9.x**: GitHub da Lightricks, release notes ("new checkpoint v0.9.5/0.9.6", "new model 13B v0.9.7"). Confirmou o tratamento como patches (M2).
- **Midjourney V8.1**: Midjourney, "V8.1 Alpha" (14/04/2026), que chama V8.1 de "our next version of V8". Corroborou o M1.
- **Ray3.14**: Luma, "Ray3.14 is here" (26/01/2026) e guia ("Ray3 Pi", "major update to Ray3"). Corroborou o M1 como versão decimal.
- **Qwen-Image 2.0/2.1**: QwenCloud, changelog (qwen-image-2.0-pro-2026-03-03; qwen-image-2.1 em 20/09/2026) e blog da Qwen. Corroborou o M1 da 2.0 Pro e da 2.1.
