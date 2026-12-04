# Dúvidas e decisões frágeis — lote C-linguagem

As 220 linhas do lote estão decididas em `decisoes.tsv`: **39 publicados**, **174 secundários** e **7 descartados**.

Método: usei a seção **L** de `REGRAS.md` como regra específica para modelos fora dos 12 laboratórios — **L1** (versão inteira nova de uma série que já tem versão anterior na régua), **L2** (todo o resto), **N7** (recorde da ECI) e **N8** (primeiro de um tipo no mercado, com fonte independente). Não apliquei N1–N6 como regras de nível a estas empresas; elas entram apenas nas cláusulas que a L1 expressamente importa (nível de cima em 30 dias, mesmo dia e prévia pública). A "trilha" do cabeçalho não foi usada como condição para linguagem.

## Ambiguidades

### 1. Primeiro modelo de empresa ou primeira versão de série x L2

**Chaves:** `2026-12-01|Amazon|Amazon Ergo`, `2026-07-15|Thinking Machines|Inkling`, `2025-08-28|Microsoft|MAI-1-preview`, `2025-09-09|MBZUAI|K2 Think`, `2025-10-29|Cursor|Composer`, `2025-05-15|Windsurf|SWE-1`, `2025-12-05|Essential AI|Rnj-1`, `2025-07-31|StepFun|Step3`, `2025-04-30|Xiaomi|MiMo-7B`, `2025-01-15|iFlytek|Spark X1`, `2025-01-15|Shanghai AI Laboratory|InternLM3-8B-Instruct`, `2025-05-21|Technology Innovation Institute|Falcon-H1`, `2025-09-02|Swiss AI Initiative|Apertus`, `2025-03-10|Reka|Reka Flash 3`, `2025-12-01|Arcee AI|Trinity Mini`, `2025-03-05|AMD|Instella`, `2025-12-09|Inception (G42)|Jais 2` (entre outros primeiros de série/empresa).

**O que é ambíguo:** o `CRITERIO.md` diz, na seção Marco e na N8, que "primeiro modelo de uma empresa" é um "primeiro claro" e dá Amazon Ergo e Inkling como exemplos. A tabela L do `REGRAS.md`, porém, define N8 como "primeiro de um tipo no mercado, com fonte independente" e a L2 manda para secundário a "primeira versão de série nova".

**Leitura A (adotada):** primeiro modelo de uma empresa ou primeira versão de uma série não é marco por si; só é marco o primeiro de um **tipo** no mercado. Por isso os casos acima ficam em L2/serie-secundaria.

**Leitura B:** primeiro modelo de cada empresa é marco; os casos acima voltariam a publicado (com N8/primeiro), e a L2 valeria só para séries novas de empresas que já tinham modelo.

**Decisão:** A, pela leitura literal da tabela L, que é a regra específica do lote. Este é o ponto que mais muda o resultado. Se a intenção do critério for a leitura B, é preciso corrigir a tabela L ou o `CRITERIO.md`; a divergência não é de julgamento caso a caso.

### 2. Prévia pública abre a versão ou só a versão estável abre?

**Chaves:** `2025-05-02|IBM|Granite 4.0 Tiny Preview` x `2025-10-02|IBM|Granite 4.0`; `2026-04-20|Meituan|LongCat-2.0-Preview` x `2026-06-30|Meituan|LongCat-2.0`; `2026-09-20|StepFun|Step 5 Preview` x `2026-12-01|StepFun|Step 5`.

**O que é ambíguo:** a L1 importa a N1: "prévia que já é pública por chat, API ou pesos abre a versão"; e "se a versão abre com um nível menor ou uma prévia e o nível de cima chega até 30 dias depois, o marco é o de cima". Nos três casos a versão estável/topo chega 71 a 153 dias depois, fora da janela de 30 dias.

**Leitura A (adotada):** a prévia pública abre a versão e continua sendo o marco; a liberação estável posterior é a mesma versão e fica em L2 (tipo `nivel`, por ser o nível superior da versão).

**Leitura B:** a prévia é uma linha inferior separada; o marco é a versão estável completa, e a prévia fica secundária (L2).

**Decisão:** A. Consequência: `Granite 4.0 Tiny Preview`, `LongCat-2.0-Preview` e `Step 5 Preview` ficam publicados; `Granite 4.0`, `LongCat-2.0` e `Step 5` ficam secundários. É o resultado mais contraintuitivo do lote, mas é o que a cláusula da prévia pública diz literalmente.

### 3. Nível de cima fora dos 30 dias

**Chaves:** `2026-03-19|Xiaomi|MiMo-V2-Pro` (89 dias depois do Flash), `2026-03-11|NVIDIA|Nemotron 3 Super` (86 dias) e `2026-06-04|NVIDIA|Nemotron 3 Ultra` (171 dias) depois do Nano, além dos casos de prévia da seção 2.

**O que é ambíguo:** a N1 só transfere o marco para o nível de cima se ele chegar em até 30 dias. Passado esse prazo, o primeiro nível lançado fica com o marco, ou o nível de cima é sempre o "modelo principal" da versão?

**Leitura A (adotada):** o primeiro nível público abre a versão e permanece o marco; o nível superior posterior é L2 (`nivel`). Assim, `MiMo-V2-Flash` e `Nemotron 3 Nano` são publicados; `MiMo-V2-Pro`, `Nemotron 3 Super` e `Nemotron 3 Ultra` são secundários.

**Leitura B:** o nível de cima é o modelo principal da versão e deve ser o marco mesmo meses depois; os três voltariam a publicado.

**Decisão:** A, pela leitura literal da janela de 30 dias. A mesma lógica já está aplicada em `Arcee AI|Trinity Mini`/`Trinity Large` (o Mini é primeiro da série e o Large chega 57 dias depois), mas ali o Mini também não é L1 por ser a primeira versão da série; o resultado é secundário de qualquer forma.

### 4. Derivado de modelo de outra empresa (I2)

**Chaves descartadas:** `2025-02-14|Nous Research|DeepHermes 3`, `2025-08-26|Nous Research|Hermes 4`, `2025-12-03|Nous Research|Hermes 4.3`, `2025-12-09|Nous Research|Nomos 1`, `2026-11-04|Cognition|SWE-2 Flash`, `2026-11-24|Cognition|SWE-2.1`.

**Chaves limítrofes mantidas:** `2025-09-09|MBZUAI|K2 Think` (base Qwen2.5-32B, fonte externa), `2026-09-10|Cognition|SWE-2` (base Kimi K3, fonte externa), `2026-10-15|Inception (G42)|Jais 3` (base K2 Horizon, do grupo/parceria) e `2025-07-26|Shanghai AI Laboratory|Intern-S1` (backbone Qwen3-235B, da Alibaba, fonte externa).

**O que é ambíguo:** a I2 manda descartar "quantização, ajuste fino ou derivado de modelo de outra empresa, feito por terceiros". Um modelo com treino próprio, nome próprio e produto próprio que usa uma base aberta de outra empresa é "derivado" para a I2 ou é um lançamento novo?

**Leitura A (adotada para os casos explícitos):** sim, é derivado e não é lançamento. O impacto de cada linha diz "baseada no Llama 3.1", "baseada no Qwen3-14B e no Llama 3.1", "baseada no Seed-OSS-36B", "especialização do Qwen3-30B-A3B-Thinking", "construída sobre o Inkling-Small" ou "treinada com reforço sobre o Kimi K3".

**Leitura B:** o modelo é um produto novo da empresa que o treinou; a I2 só quer excluir quantizações e republicações menores, não modelos de fronteira com pós-treino próprio. Nesse caso os seis voltariam a secundário.

**Decisão:** A para os seis explícitos. `K2 Think`, `SWE-2`, `Jais 3` e `Intern-S1` ficaram fora porque o lote não afirma que a base é de outra empresa; se a fonte externa for aceita, eles também seriam descartados e as linhas dependentes precisariam ser reavaliadas — `Intern-S1` perderia o N8, `K2 Think V2` cairia para L2 (sem versão anterior na régua) e `SWE-2` deixaria a série SWE sem marco. É uma fronteira que a regra não resolve sozinha.

### 5. V2, 2.0 e Motif-2: versão inteira?

**Chaves:** `2026-01-08|AI21|Jamba2`, `2026-11-30|IBM|Granite Docling V2`, `2026-01-27|MBZUAI|K2 Think V2`, `2026-10-15|Inception (G42)|Jais 3`, `2026-04-20|Meituan|LongCat-2.0-Preview`, `2025-11-05|Motif Technologies|Motif-2-12.7B`, `2025-12-20|Xiaomi|MiMo-V2-Flash`, `2025-12-15|NVIDIA|NVIDIA Nemotron 3 Nano`.

**O que é ambíguo:** a L1 fala em "o número antes do ponto muda". Um "V2" sem ponto, um "2.0" ou um "Motif-2" contam como versão inteira? E "Jamba2" é a versão 2 da série Jamba ou uma série nova?

**Leitura A (adotada):** sim, quando a série tem versão anterior na régua; V2/2.0/Motif-2/Jamba2 são versões inteiras. O que importa é a geração, não a grafia.

**Leitura B:** só contam números decimais explícitos (1.5, 2.0, 3.5); V2 é rótulo, Motif-2 é nome e Jamba2 é série nova. Nesses casos, seriam L2/serie-secundaria.

**Decisão:** A. Os casos mais frágeis são `Granite Docling V2` (a linha anterior é "258M", sem V1 explícito), `Motif-2-12.7B` (o "2" pode ser geração ou parte do nome) e `Jamba2` (nome sem espaço). Se B, essas três linhas mudam de publicado para secundário.

### 6. Docling e Falcon Perception: generativo ou não generativo?

**Chaves:** `2025-09-17|IBM|Granite Docling 258M`, `2026-11-30|IBM|Granite Docling V2`, `2026-05-03|Technology Innovation Institute|Falcon Perception`.

**O que é ambíguo:** a I2 descarta OCR, embeddings, classificação, reranqueamento e detecção como não generativos. Docling gera DocTags/DocLang; Falcon Perception gera máscaras e segmentação.

**Leitura A (adotada):** são modelos generativos de documento/visão (geram texto estruturado ou máscaras), então entram pelas regras L/M; `Granite Docling V2` é L1, `Granite Docling 258M` e `Falcon Perception` são secundários.

**Leitura B:** são OCR/conversão de documento e segmentação, portanto não generativos; os três seriam descartados por I2 (`nao-generativo`), e `Granite Docling V2` perderia o marco.

**Decisão:** A. É uma fronteira de tipo, não de nível; se a categoria for corrigida para `outros`/`nao-generativo`, a decisão muda.

### 7. N8: primeiro de um tipo no mercado e a fonte independente

**Chaves resolvidas como N8:** `2025-04-14|Microsoft|BitNet b1.58 2B4T`, `2025-02-26|Inception Labs|Mercury Coder Small`, `2025-07-26|Shanghai AI Laboratory|Intern-S1` e `2025-11-19|Xiaomi|MiMo-Embodied`.

**Chaves que continuam em L2:** `2025-06-26|Inception Labs|Mercury`, `2026-03-16|Mistral|Leanstral`, `2025-11-18|Allen AI|DR Tulu-8B`, `2026-03-24|Allen AI|MolmoWeb`.

**O que é ambíguo:** as linhas sugerem um "primeiro" (difusão aplicada a conversa, agente aberto para Lean 4, pesquisa profunda aberta), mas o "primeiro" é da empresa, não do mercado, ou não vem com fonte independente.

**Leitura A (adotada para as chaves que restaram):** sem "primeiro de um tipo no mercado" explícito e sem fonte independente, não há N8; as linhas ficam em L2.

**Leitura B:** esses casos são primeiros de um tipo e deveriam ser publicados por N8 (`primeiro`).

**Decisão:** a fonte independente confirma quatro primeiros de tipo: BitNet é o primeiro LLM aberto treinado nativamente com pesos ternários em escala de 2B (Ars Technica, 18/04/2025, https://arstechnica.com/ai/2025/04/microsoft-researchers-create-super%e2%80%91efficient-ai-that-uses-up-to-96-less-energy/); Mercury Coder é o primeiro LLM comercial de difusão (TechCrunch, 26/02/2025, https://techcrunch.com/2025/02/26/inception-emerges-from-stealth-with-a-new-type-of-ai-model/); Intern-S1 é o primeiro modelo multimodal aberto com raciocínio científico (TMTPOST, 29/07/2025, https://en.tmtpost.com/news/7641214); MiMo-Embodied é o primeiro VLM aberto que integra direção autônoma e IA incorporada (SCMP, 22/11/2025, https://www.scmp.com/tech/big-tech/article/3333787/xiaomi-open-sources-ai-model-spanning-autonomous-driving-and-robotics). Os quatro ficam `publicado/N8/primeiro`. Para as demais, o lote não traz a fonte e o "primeiro" é da empresa; ficam em L2.

### 8. Mistral: cada nível é uma série ou só o mais capaz do anúncio é marco?

**Chaves:** `2025-12-09|Mistral|Devstral 2` e `2025-12-09|Mistral|Devstral Small 2`.

**O que é ambíguo:** a L1 diz "Hierarquia da Mistral: Large > Medium > Small > Ministral (cada nível com numeração própria conta como série própria)". A regra de "Irmãos do mesmo anúncio" do `CRITERIO.md` diz que só o mais capaz é marco; os outros são secundários, salvo versões diferentes.

**Leitura A (adotada):** `Devstral Small 2` é série própria (1.1 → 2) e é L1, mesmo tendo saído no mesmo anúncio do `Devstral 2`. Cada nível tem numeração própria.

**Leitura B:** `Devstral 2` é o mais capaz do anúncio; `Devstral Small 2` é irmão menor e fica secundário.

**Decisão:** A, pela cláusula específica da Mistral. Se B, `Devstral Small 2` volta a secundário. O mesmo critério de "cada nível é série" foi usado para `Mistral Small 4` e `Mistral Large 3/4`.

### 9. Acesso público x modelo que já existia

**Chaves:** `2025-06-09|Apple|Apple Foundation Model – On-device`, `2025-03-31|Amazon|Amazon Nova Act`, `2026-10-06|Mistral|Mistral Large 4`, `2026-11-11|Baidu|ERNIE 5.5 Flash Preview`.

**O que é ambíguo:** a I2 descarta "ampliação de acesso ou de região ... de algo que já está na régua"; a I1 inclui cliente para plataforma nova, beta pública e API. `Apple Foundation Model – On-device` é o Foundation Models framework (API para apps) de um modelo que já existia no Apple Intelligence; `Amazon Nova Act` é um SDK de pesquisa; `Mistral Large 4` é preview por API com pesos prometidos para depois; `ERNIE 5.5 Flash Preview` é API com pesos prometidos.

**Leitura A (adotada):** quando a linha é a primeira da série na régua e o acesso é público (mesmo via SDK/API/preview), ela entra e é julgada pela L. Apple AFM On-device fica secundário/cliente, Nova Act secundário, Mistral Large 4 L1 (versão 4) e ERNIE 5.5 Flash Preview secundário (versão decimal).

**Leitura B:** são apenas ampliações de acesso de modelos que já existiam; deveriam ser descartados por I2 (`recurso`), e a data correta seria a da abertura original. O caso mais frágil é Apple AFM On-device, que não é um modelo novo.

**Decisão:** A. Se a leitura B for aplicada, `Apple Foundation Model – On-device` vira `descartado/I2/recurso` e `Amazon Nova Act` também; `Mistral Large 4` e `ERNIE 5.5 Flash Preview` continuam entrando, porque a primeira abertura pública é a própria preview.

### 10. A trilha não é condição da L1

O cabeçalho de cada empresa traz "trilha: N linhas". Usei esse número apenas como informação. A L1 não exige trilha; exige uma versão anterior da série na régua. Se alguém ler a trilha como condição (3+ linhas), `Apple Foundation Models 3` (empresa com 2 linhas) perderia o marco, e o mesmo valeria para outras empresas com 2 linhas. Não foi o que fiz.

### 11. Versão anterior na régua x versão anterior no mundo

**Chaves:** `2025-01-30|Mistral|Mistral Small 3` (Small 2 existia), `2025-05-07|Mistral|Mistral Medium 3` (Medium 2 existia), `2025-07-15|LG AI Research|EXAONE 4.0` (EXAONE 3 existia), `2025-01-15|Shanghai AI Laboratory|InternLM3-8B-Instruct` (InternLM2 existia), `2025-04-16|Shanghai AI Laboratory|InternVL3` (InternVL2 existia), `2025-07-10|Upstage|Solar Pro 2` (Solar Pro 1 existia), `2025-07-31|StepFun|Step3` (Step-1/Step-2 existiam), `2025-12-09|Inception (G42)|Jais 2` (Jais 1 existia), entre outras.

**O que é ambíguo:** a L1 exige "uma série que já tem versão anterior **na régua**". O histórico do bloco só lista as linhas da régua. Várias séries têm versão anterior no mundo real, mas não no histórico fornecido.

**Leitura A (adotada):** só conta a versão anterior que está na régua. Uma série cuja versão anterior não está na régua é tratada como série nova e fica em L2/serie-secundaria. É o que acontece com `Mistral Small 3`, `Mistral Medium 3`, `EXAONE 4.0`, `InternLM3-8B-Instruct`, `InternVL3`, `Solar Pro 2`, `Step3`, `Jais 2` e outras.

**Leitura B:** conta a versão anterior real da série, mesmo fora da régua; nesse caso essas linhas seriam L1 e publicadas.

**Decisão:** A, pela leitura literal de "na régua". É a segunda maior fonte de rebaixamentos, depois do primeiro modelo de empresa. Casos decimais ou sem número — `Jamba Large 1.6`, `Granite 3.2`, `Nova Premier`, `Command A`, `K2 Think`, `Instella`, `Apertus`, `Falcon-H1` — não mudam com a leitura B, porque não são versão inteira de uma série com antecessora. Se a intenção for usar o histórico real da série e não só o histórico do bloco, a regra precisa dizer isso.

## Categorias suspeitas

O lote é declarado como **linguagem**. Estas linhas parecem ser de outro tipo; mantive a decisão pela regra L porque o lote as trata como linguagem, mas, se a categoria for corrigida, a regra aplicável muda:

- `2026-03-24|Allen AI|MolmoWeb` e `2026-12-02|Allen AI|MolmoWeb 2`: são agentes para tarefas na web, não apenas modelos. Como ferramenta, `MolmoWeb` seria F3 (produto novo sem 500 pontos no HN) e `MolmoWeb 2` seria F2 (versão inteira nova de produto com versão anterior). O resultado prático coincide com o meu (secundário e publicado), mas a regra seria outra.
- `2026-12-01|Allen AI|DR Tulu 2`: "agente aberto de pesquisa profunda com 4 bilhões de parâmetros"; pode ser ferramenta. Como ferramenta, seria F2 e ficaria publicado — de novo, o mesmo resultado.
- `2025-06-13|Microsoft|Mu`: é um modelo usado dentro do agente de Configurações do Windows, sem modelo ou API próprios. A categoria mais adequada é `ferramenta`/`recurso`; por isso ficou `descartado/I2/recurso`.
- `2025-03-31|Amazon|Amazon Nova Act`: é um modelo de ação para navegador, acessado por SDK de pesquisa. Se for lido como ferramenta, seria F3 (secundário), o mesmo resultado.
- `2025-06-09|Apple|Apple Foundation Model – On-device`: o lançamento é o Foundation Models framework (cliente/API), não um modelo novo. A categoria "linguagem" esconde que o fato é `cliente`; por isso o tipo ficou `cliente`, e não `serie-secundaria`.
- `2025-09-17|IBM|Granite Docling 258M` e `2026-11-30|IBM|Granite Docling V2`: conversão de documentos/OCR. Podem ser `nao-generativo` ou `outros`, não linguagem. Mantive como linguagem generativa; ver a ambiguidade 6.
- `2026-05-03|Technology Innovation Institute|Falcon Perception`: segmentação e compreensão densa de imagens, com foco em robótica e documentos. Pode ser `outros` ou `nao-generativo`; mantive como linguagem multimodal.
- `2026-03-16|Mistral|Leanstral` e `2026-07-02|Mistral|Leanstral 1.5`: são descritos como "agente de código aberto" para Lean 4, mas têm pesos e são modelos; a categoria `linguagem` é defensável, embora `ferramenta` também coubesse.
- `2026-07-14|Motif Technologies|Motif 3 (Beta)`: os pesos têm licença restrita a uso pessoal, educacional e pesquisa não comercial. Não é categoria errada, mas é um caso de acesso que pode ser lido como restrito; mantive como público porque os pesos são baixáveis por qualquer pessoa.

## Resumo dos publicados (39)

AI21: Jamba2. Allen AI: Olmo 3, DR Tulu 2, MolmoWeb 2, Molmo 3. Amazon: Nova 2 Lite. Apple: AFM 3. Baidu: ERNIE 5.0. Cognition: SWE-2. IBM: Granite 4.0 Tiny Preview, Granite Vision 5.0, Granite Docling V2. Inception (G42): Jais 3. Inception Labs: Mercury Coder Small, Mercury 2, Mercury 3. InclusionAI: Ling-3.0-flash. LG: K-EXAONE 2.0. Liquid AI: LFM3-1.7B. MBZUAI: K2 Think V2. Meituan: LongCat-2.0-Preview. Microsoft: MAI Code 2, BitNet b1.58 2B4T. Mistral: Mistral Large 3, Mistral Large 4, Mistral Small 4, Devstral 2, Devstral Small 2. Motif: Motif-2-12.7B, Motif 3. NVIDIA: Nemotron 3 Nano. Shanghai AI Laboratory: Intern-S1. StepFun: Step 5 Preview. Thinking Machines: Inkling 2 Mini. Upstage: Solar Pro 3, Solar Pro 4. Xiaomi: MiMo-V2-Flash, MiMo-Embodied. iFlytek: Spark X2.

Descartados (7): Mu, DeepHermes 3, Hermes 4, Hermes 4.3, Nomos 1, SWE-2 Flash, SWE-2.1. Os 174 restantes são secundários.
