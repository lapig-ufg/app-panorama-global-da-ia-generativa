# Dúvidas do lote C-linguagem

Método: apliquei `REGRAS.md` e as regras N1 a N8 do `CRITERIO.md` linha a linha, com a leitura mais literal de cada regra. Onde a regra não fecha, registro abaixo a chave, o que é ambíguo e as duas leituras. As decisões finais estão em `decisoes.tsv`.

## 1. Versão decimal x atualização (N1 x N4)

A N1 diz que "o número muda" já é versão nova (5 → 5.1); a N4 diz que "atualização" de um modelo que já está na régua é secundária. Vários nomes têm número novo, mas o impacto descreve uma atualização/revisão.

- Chaves: `2026-11-23|Aleph Alpha|Bienenelfe 1.1`, `2025-12-12|Allen AI|Olmo 3.1`, `2026-11-18|Inception Labs|Mercury 2.5`, `2026-11-09|LG AI Research|K-EXAONE 2.5`, `2025-03-17|Mistral|Mistral Small 3.1`, `2025-06-20|Mistral|Mistral Small 3.2`, `2025-08-12|Mistral|Mistral Medium 3.1`, `2025-09-17|Mistral|Magistral Medium 1.2`, `2025-09-17|Mistral|Magistral Small 1.2`, `2025-07-10|Mistral|Devstral Small 1.1`, `2025-09-03|Shanghai AI Laboratory|InternVL3.5`, `2025-07-10|Reka|Reka Flash 3.1`, `2026-10-22|iFlytek|Spark X2.6`, `2025-04-30|Kyutai|Helium 1`.
- Leitura A (N1): o número mudou; pela N1, é versão nova, mesmo que o texto fale em atualização.
- Leitura B (N4): o texto diz "atualização", "revisão" ou "versão aberta do preview"; é a mesma linha sendo atualizada, não uma geração nova.
- Decisão: N4 quando o impacto chama de atualização/revisão e a linha é a mesma; N1 quando o anúncio é de geração/versão nova. Os casos mais frágeis são `Mistral Small 3.1` e `Magistral Medium 1.2`, porque o impacto não usa a palavra "atualização", mas descreve um acréscimo incremental. Se a regra for lida só pelo número, os dois viram N1.

## 2. Nível de cima que chega depois, sem nota ECI (N2 x N3)

A N2 exige superar o melhor modelo anterior do laboratório por 1 ponto ou mais "na nota" (ECI). A N3 é a regra de sobra para o nível que não atende a N2.

- Chaves: `2026-01-27|Arcee AI|Trinity Large` (57 dias depois do Mini), `2025-04-30|Amazon|Amazon Nova Premier` (meses depois da família Nova), `2026-03-11|NVIDIA|Nemotron 3 Super` (86 dias depois do Nano), `2026-10-15|NVIDIA|Nemotron 3.5 Super VL` (65 dias depois do Lightning), `2026-03-19|Xiaomi|MiMo-V2-Pro` (89 dias depois do Flash).
- Leitura A (N2): são os modelos de cima da mesma versão e claramente mais capazes; deveriam ser marcos.
- Leitura B (N3): não há nota ECI do modelo anterior que comprove 1 ponto; a N2 não pode ser afirmada.
- Decisão: N3, com a nota começando por "(N1/N2 examinadas)". É a leitura literal da N2, que depende da nota.

## 3. N2 contra o melhor anterior medido (Nemotron 3 Ultra)

- Chave: `2026-06-04|NVIDIA|Nemotron 3 Ultra`.
- Ambiguidade: "melhor modelo anterior do próprio laboratório" pode ser o melhor anterior **medido** na ECI (Nemotron-4 15B, 99,63) ou o antecessor imediato da mesma família (Nemotron 3 Super, que não está na ECI fornecida).
- Leitura A (N2): 146,97 contra 99,63 é +47,3; o Ultra bate o melhor anterior medido e é marco.
- Leitura B (N3): o antecessor real é o Super, sem nota; comparar com um modelo de 2024 de 15B não prova o ganho de 1 ponto sobre o melhor anterior de 2026.
- Decisão: N2, com a nota dizendo "melhor anterior medido". É o caso mais frágil dos três N2 do lote.

## 4. "Linha principal" em empresa com várias séries

A N1 fala em "linha principal"; a N5 trata "VL" e "Omni" como variantes especializadas. Empresas com duas famílias fortes ficam no meio.

- Chaves: `2025-12-11|Allen AI|Molmo 2`, `2026-12-03|Allen AI|Molmo 3`, `2025-04-16|Shanghai AI Laboratory|InternVL3`.
- Leitura A (N1): Molmo e InternVL são séries principais, com gerações próprias e pesos abertos; a nova geração é versão nova da linha principal.
- Leitura B (N5): são famílias de visão e linguagem, portanto variantes especializadas da linha principal de texto (Olmo/InternLM).
- Decisão: N1 para Molmo 2/3 e InternVL3, porque são séries próprias, não variantes de um modelo de texto. Para Omni de uma família existente (Ming-Lite-Omni, SEED 8B Omni, Nemotron 3 Nano Omni, MiMo-V2-Omni) mantive N5.

## 5. Derivado de modelo de outra empresa (I2)

A I2 manda descartar "quantização, ajuste fino ou derivado de modelo de outra empresa, feito por terceiros". Aplicada ao pé da letra, atinge produtos conhecidos que são pós-treinamentos de modelos abertos de outra empresa.

- Chaves descartadas: `2025-02-14|Nous Research|DeepHermes 3` (Llama 3.1), `2025-08-26|Nous Research|Hermes 4` (Qwen3-14B e Llama 3.1), `2025-12-03|Nous Research|Hermes 4.3` (Seed-OSS-36B), `2025-12-09|Nous Research|Nomos 1` (Qwen3-30B-A3B-Thinking), `2025-09-09|MBZUAI|K2 Think` (Qwen2.5-32B; MarkTechPost, 9/9/2025), `2026-09-10|Cognition|SWE-2` (Kimi K3; blog da Cognition/CellCog), `2026-11-04|Cognition|SWE-2 Flash` (Inkling-Small da Thinking Machines), `2026-11-24|Cognition|SWE-2.1` (Kimi K3; blog da Cognition).
- Leitura A (I2): são derivados de modelo de outra empresa, feitos por terceiros; não são lançamentos de modelo pela regra de inclusão.
- Leitura B (N1/N5): são produtos novos e importantes, com treino e marca próprios; deveriam ser julgados como modelos.
- Decisão: I2 para os oito. `Jais 3` (`2026-10-15|Inception (G42)|Jais 3`) **não** entrou aqui: ele é adaptação do K2 Horizon do próprio grupo IFM/MBZUAI, não de outra empresa; ficou secundário por falta de trilha.

## 6. Não generativo: Docling e Falcon Perception

A I2 lista OCR, embeddings, classificação, reranqueamento e detecção como não generativos. Docling gera DocTags/DocLang e Falcon Perception faz segmentação; os dois produzem saída, mas a tarefa é de percepção/conversão.

- Chaves: `2025-09-17|IBM|Granite Docling 258M`, `2026-11-30|IBM|Granite Docling V2`, `2026-05-03|Technology Innovation Institute|Falcon Perception`.
- Leitura A (I2): são OCR/conversão de documento e segmentação/detecção; não generativos, descartados.
- Leitura B (N5): são VLMs que geram texto estruturado (DocTags, JSON) ou máscaras; seriam variantes especializadas secundárias.
- Decisão: I2 para os três. `2026-11-30|IBM|Granite Vision 5.0` ficou N5: ele devolve JSON/CSV/HTML e é apresentado como modelo de visão generativo, não como OCR.

## 7. Recurso interno x modelo: Mu

- Chave: `2025-06-13|Microsoft|Mu`.
- Leitura A (I2): o modelo local entrou em uso dentro do agente de Configurações do Windows; é recurso de um produto que já existe, não um modelo lançado ao público.
- Leitura B: é um modelo novo, ainda que só usado internamente.
- Decisão: I2, tipo `recurso`. A linha não tem API, pesos nem app próprio.

## 8. Janela de 30 dias: Trinity Mini x Trinity Large

- Chaves: `2025-12-01|Arcee AI|Trinity Mini`, `2026-01-27|Arcee AI|Trinity Large`.
- Leitura A: o Mini é a primeira liberação da linha e abre a versão; como o Large chegou 57 dias depois (fora dos 30 dias), o marco fica com o Mini e o Large é N3.
- Leitura B: o Large é o modelo principal da linha Trinity; o Mini era um checkpoint de treino, e o marco deveria ser o Large.
- Decisão: leitura A, literal. O impacto do Mini diz que os pesos saíram "durante o treinamento do futuro Trinity Large", o que reforça a ideia de prévia; mas a janela de 30 dias da N1 não foi cumprida.

## 9. Prévia x versão

- Chaves: `2026-11-11|Baidu|ERNIE 5.5 Flash Preview`, `2026-11-05|Baidu|ERNIE 5.5 Flash Base`, `2026-09-20|StepFun|Step 5 Preview`, `2026-04-20|Meituan|LongCat-2.0-Preview`, `2026-09-25|Meituan|LongCat-2.5-Preview`, `2025-05-02|IBM|Granite 4.0 Tiny Preview`, `2026-10-06|Mistral|Mistral Large 4`.
- Leitura A (N1): a N1 diz que prévia pública por chat, API ou pesos abre a versão.
- Leitura B (N4): a prévia é uma linha separada e a versão estável é que abre a versão; a prévia fica secundária.
- Decisão: N4 para as prévias que têm versão estável próxima e/ou uma base já aberta (ERNIE 5.5, Step 5, LongCat 2.0/2.5, Granite 4.0 Tiny). N1 para `Mistral Large 4`, porque a linha é o lançamento da versão 4 com prévia pública por API e os pesos chegaram 23 dias depois, dentro da janela de 30 dias.

## 10. Empresa sem trilha

A regra L diz que N1, N2 e N6 só valem para empresa com 3 linhas ou mais; sem trilha, o modelo é secundário, salvo N7 ou N8 (este só como "primeiro de um tipo no mercado"). Não há um código próprio para essa condição na coluna `regra`; usei N3 (regra de sobra) ou N4/N5 quando o caso também era atualização/variante, e o `tipo` `sem-trilha` para marcar o motivo.

- Exemplos: `2025-03-05|AMD|Instella`, `2025-06-09|Apple|Apple Foundation Model – On-device`, `2026-06-08|Apple|Apple Foundation Models 3`, `2025-10-29|Cursor|Composer`, `2025-12-05|Essential AI|Rnj-1`, `2025-07-08|Hugging Face|SmolLM3`, `2025-12-09|Inception (G42)|Jais 2`, `2026-10-15|Inception (G42)|Jais 3`, `2025-01-13|Kyutai|Helium-1 Preview`, `2026-01-27|MBZUAI|K2 Think V2`, `2025-05-19|Marin|Marin 8B`, `2026-07-21|Poolside|Laguna S 2.1`, `2026-10-16|Reflection AI|Beam 1.0`, `2026-11-04|Ricursive|Ripple 65B Preview`, `2025-09-02|Swiss AI Initiative|Apertus`, `2025-05-15|Windsurf|SWE-1`.
- Leitura A: são modelos novos/versões novas e deveriam ser N1/N6.
- Leitura B: a empresa tem menos de 3 linhas na régua; pela regra L, ficam secundários.
- Decisão: B. O caso mais visível é `2025-07-08|Hugging Face|SmolLM3`, que tem 388 pontos no HN, mas o HN não é sinal das regras N.

## 11. Primeiro modelo x versão nova (N8 x N1)

A N8 dá marco ao primeiro modelo de uma empresa; a N1 dá marco à primeira liberação de uma linha nova. Quando o primeiro modelo também abre uma linha, as duas se aplicam.

- Chaves: `2025-12-01|Arcee AI|Trinity Mini`, `2025-09-01|Meituan|LongCat-Flash-Chat`, `2025-04-30|Xiaomi|MiMo-7B`, `2026-07-15|Thinking Machines|Inkling`, `2025-06-09|Motif Technologies|Motif 2.6B`, `2025-02-26|Inception Labs|Mercury Coder Small`, `2025-08-28|Microsoft|MAI-1-preview`.
- Leitura A (N1): o modelo abre uma linha/versão nova; `versao` é o tipo que define o marco.
- Leitura B (N8): é o primeiro modelo da empresa; `primeiro` é o tipo que define o marco.
- Decisão: N1 para as linhas que abrem a linha principal (Trinity, LongCat, MiMo, Inkling). N8 para `Motif 2.6B` e `Mercury Coder Small` (primeiros modelos de empresas com trilha, mas sem uma linha principal nova) e para `MAI-1-preview` (primeiro modelo de fundação da Microsoft AI, não uma versão da linha Phi).

## 12. Linha de código/raciocínio: N1 x N5

A N5 trata "Codex, Coder, VL, Omni" como variante especializada; a N1 dá marco a uma linha nova. Nem toda linha de código é variante: depende de ela ser a linha principal da empresa.

- Chaves: `2025-05-21|Mistral|Devstral` (N5), `2025-12-09|Mistral|Devstral 2` (N5), `2025-06-10|Mistral|Magistral Medium` (N1), `2025-03-16|Baidu|ERNIE X1` (N5), `2025-01-15|iFlytek|Spark X1` (N1), `2025-10-14|InclusionAI|Ring-1T` (N5), `2025-05-28|InclusionAI|Ming-Lite-Omni` (N5).
- Leitura A: Devstral, ERNIE X1, Ring e Ming-Lite-Omni são linhas próprias e deveriam ser N1.
- Leitura B: são variantes especializadas de código/raciocínio/omni da linha principal; N5.
- Decisão: N5 para Devstral, ERNIE X1, Ring e Ming-Lite-Omni; N1 para Magistral (linha principal de raciocínio da Mistral) e Spark X1 (linha principal de raciocínio da iFlytek). A diferença é que Magistral/Spark X1 são apresentados como o modelo principal da empresa, enquanto Devstral/ERNIE X1/Ring são recortes de uma linha existente.

## 13. Versão que só saiu como Flash/Mini/Small (N1 x N3)

A N3 diz que "uma versão que só saiu como Flash ou mini é N1". Apliquei isso a Small, Lightning e Lite também, por analogia.

- Chaves: `2025-01-30|Mistral|Mistral Small 3`, `2026-03-16|Mistral|Mistral Small 4`, `2026-02-02|StepFun|Step 3.5 Flash`, `2026-05-29|StepFun|Step 3.7 Flash`, `2026-07-23|InclusionAI|Ling-3.0-flash`, `2026-10-22|InclusionAI|Ling-3.1-flash`, `2026-11-13|InclusionAI|Ling-3.2-flash`, `2026-08-11|NVIDIA|Nemotron 3.5 Lightning`, `2025-12-02|Amazon|Amazon Nova 2 Lite`, `2026-11-20|Thinking Machines|Inkling 2 Mini`, `2025-12-20|Xiaomi|MiMo-V2-Flash`.
- Leitura A (N1): a versão só saiu nesse nível; pela exceção da N3, é marco.
- Leitura B (N3): é um nível menor de uma versão que tem (ou terá) um nível de cima.
- Decisão: N1 nos casos em que não há, no lote, nível de cima da mesma versão; N3 quando o nível de cima está no mesmo anúncio ou já existe (`MiMo-V2.6-Flash`, `Ling-mini-2.0`, `Ministral 3`, `MAI Code 2 Flash`, `Granite 4.0 Nano`).

## 14. N6 x N1 em modelo aberto

A N6 dá marco à "liberação aberta principal de cada versão nova, quando a versão não saiu aberta já pela N1". Se o primeiro lançamento da versão já é aberto, vale N1, não N6.

- Chaves: `2025-10-02|IBM|Granite 4.0` (N1), `2025-12-02|Mistral|Mistral Large 3` (N1), `2026-04-22|Xiaomi|MiMo-V2.5-Pro` (N1), `2026-07-15|Thinking Machines|Inkling` (N1), `2026-10-06|Mistral|Mistral Large 4` (N1, prévia por API), `2025-03-13|Allen AI|Olmo 2 32B` (N6), `2026-11-30|Allen AI|Olmicro` (N6), `2026-11-05|Baidu|ERNIE 5.5 Flash Base` (N6).
- Leitura A: todo modelo aberto é N6.
- Leitura B: N6 só quando a versão não abriu aberta pela N1; se abriu, é N1.
- Decisão: B. Os três N6 são liberações abertas secundárias (um tamanho posterior, uma suíte pequena e um modelo-base), não a abertura da versão.

## 15. Coluna `tipo`

O `PEDIDO.md` lista `variante` e `especializada`; o arquivo de decisões dos 12 laboratórios usa `especializada` para N5 e `modo` para raciocínio/mais computação. Segui a convenção do projeto: `especializada` para VL/Omni/código/tradução/ciência, `modo` para raciocínio, `nivel` para N3, `atualizacao` para N4, `aberto` para N6, `recorde` para N7 (não houve caso no lote), `primeiro` para N8, `sem-trilha` para a regra L, `derivado`/`nao-generativo`/`recurso` para I2 e `serie-secundaria` para a família de borda Bolt.

## Categorias que parecem erradas

- `2025-09-17|IBM|Granite Docling 258M` e `2026-11-30|IBM|Granite Docling V2`: são modelos de conversão de documento/OCR (DocTags/DocLang), não modelos de linguagem no sentido da régua. Descartei por I2 (`nao-generativo`).
- `2026-05-03|Technology Innovation Institute|Falcon Perception`: é um modelo de percepção/segmentação de imagens, não de linguagem. Descartei por I2 (`nao-generativo`).
- `2025-06-13|Microsoft|Mu`: é um modelo local usado dentro de um recurso do Windows, não um modelo lançado ao público. Descartei por I2 (`recurso`).
- `2025-03-31|Amazon|Amazon Nova Act`: a linha descreve um modelo que gera ações de navegador, não uma ferramenta; mantive em `linguagem` como N5. Se a categoria fosse `ferramenta`, a decisão de nível seria F3, mas o objeto da linha é o modelo.
- `2026-04-28|NVIDIA|Nemotron 3 Nano Omni`, `2025-05-28|InclusionAI|Ming-Lite-Omni`, `2025-12-29|NAVER Cloud|HyperCLOVA X SEED 8B Omni`, `2025-11-19|Xiaomi|MiMo-Embodied`, `2026-03-25|Meituan|LongCat-Next`: são omni/multimodais, mas o `CRITERIO.md` inclui os "omni que também falam e geram imagem" em `linguagem`; não troquei a categoria.

## Decisões que dependem de fonte externa

- `2025-09-09|MBZUAI|K2 Think`: MarkTechPost (9/9/2025) e 36Kr descrevem o modelo como pós-treinamento do Qwen2.5-32B; por isso I2 `derivado`.
- `2026-09-10|Cognition|SWE-2` e `2026-11-24|Cognition|SWE-2.1`: o blog da Cognition e a cobertura (CellCog, Harel Asaf) dizem que o SWE-2 é pós-treinamento do Kimi K3; o SWE-2.1 também. Por isso I2 `derivado`.
- `2026-11-04|Cognition|SWE-2 Flash`: a própria linha diz que é construído sobre o Inkling-Small da Thinking Machines; I2 `derivado`.
- `2025-04-14|Microsoft|BitNet b1.58 2B4T`: Microsoft Foundry Labs e a cobertura independente o descrevem como o primeiro LLM aberto nativo de 1 bit em escala de 2B; por isso N8.
- `2026-10-15|Inception (G42)|Jais 3`: a cobertura diz que é adaptação do K2 Horizon do próprio IFM/MBZUAI; não é derivado de outra empresa, então não descartei.

## Observação sobre a ordem e a contagem

O `decisoes.tsv` tem as 220 chaves na ordem do `LOTE.md`. Não alterei `REGRAS.md`, `CRITERIO.md` nem `LOTE.md`.
