> **Histórico.** Estas são as regras como foram passadas aos lotes em 04/12/2026. Elas ainda têm a exigência de "trilha" (3 linhas da empresa no tipo), que saiu antes da consolidação; as decisões que ainda a usavam foram corrigidas na segunda revisão externa (`revisao2.py`). A regra vigente é `automation/radar/CRITERIO.md`.

# Regras de inclusão e nível: ferramentas, mídia, ciência e modelos de linguagem de outras empresas

Estas regras completam as regras N1 a N8 (modelos de linguagem dos 12 grandes laboratórios, em
`CRITERIO.md`). O objetivo é que outra pessoa, lendo só as regras e a linha, chegue à mesma
decisão, e que 2025 e 2026 sejam julgados do mesmo jeito. **Não há exceções por nome.** Opinião
sobre a qualidade de um produto não entra; só entram fatos verificáveis (nome, número de versão,
data, quem lançou, o que o lançamento é, sinais listados abaixo).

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

Três decisões possíveis por linha: `publicado` (marco), `secundario` ou `descartado` (não é um
lançamento pela regra de inclusão; a linha fica guardada, fora das contagens e do site).

**Trilha**: uma empresa tem trilha num tipo quando a régua tem **3 linhas ou mais** dela naquele
tipo (contando 2022 a 2026). O número vem pronto em cada bloco do lote ("trilha: N linhas").

## I. Inclusão (vale para todos os tipos)

**I1. Entra** (é lançamento): modelo novo (pesos ou API); produto novo com nome próprio (app,
agente, IDE, CLI, navegador, plataforma); versão nova anunciada de um produto ou modelo; cliente
do produto para uma plataforma nova (web, desktop, celular, IDE, Slack); extensão, plugin ou
integração que se instala ou se acessa à parte; padrão ou protocolo aberto com especificação
própria.

**I2. Descartado** (não é lançamento):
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

## F. Ferramentas (agentes, IDEs, CLIs, navegadores, apps, plataformas)

**Trilha de ferramentas**: a empresa tem 3 linhas ou mais de ferramenta na régua (o número vem
no cabeçalho do bloco).

| Regra | Nível | Quando |
|---|---|---|
| **F1** | marco | Produto novo (primeira linha da régua com esse nome) ou recurso (ver I2) com **post no Hacker News de 500 pontos ou mais** sobre o lançamento, de 3 dias antes a 14 dias depois. Os candidatos vêm no lote; confira se o post é mesmo sobre este lançamento. |
| **F2** | marco | **Versão inteira nova** de um produto (ver o topo). |
| **F3** | secundário | Produto novo sem o sinal de F1; versão menor (1.5, 2.1); cliente para outra plataforma; extensão, plugin, integração; padrão ou protocolo; ferramenta de empresa sem trilha que não cumpre F1 ou F4. |
| **F4** | marco | **Primeiro de um tipo no mercado**: capacidade que nenhum produto anterior tinha. Diga qual e dê uma fonte que não seja só o material da própria empresa. "Primeiro da empresa" não conta. |

## M. Mídia (imagem, vídeo, áudio: voz, fala, música) e "outros" (ciência, robótica)

**Série**: a família com o mesmo nome (Veo, Kling Video, Kling O1, Wan, Seedance, Imagen, Nano
Banana, FLUX, Sora, Eleven v, Lyria...). Uma empresa pode ter várias séries.

| Regra | Nível | Quando |
|---|---|---|
| **M1** | marco | **Versão inteira nova** de uma série (ver o topo). Se a versão só saiu como Turbo, Lite ou Fast, ela conta; se abriu com um nível menor e o de cima chegou até 30 dias depois, o marco é o de cima; no mesmo dia, o de cima; prévia pública abre a versão. |
| **M2** | secundário | Versão decimal (3.1, 2.5); série nova (inclusive o primeiro modelo da empresa num tipo); nível menor; atualização, snapshot, patch; variante (edição, avatar, lip-sync, efeitos, upscaler, try-on, controle de câmera, referências, tradução de imagem). |
| **M3** | marco | **Primeiro de um tipo no mercado**: capacidade nova que nenhum lançamento anterior tinha. Diga qual e dê uma fonte que não seja só o material de marketing da própria empresa. |

## L. Modelos de linguagem de outras empresas (fora dos 12 laboratórios)

| Regra | Nível | Quando |
|---|---|---|
| **L1** | marco | **Versão inteira nova** de uma série (ver o topo), com as cláusulas da N1 sobre nível de cima em 30 dias, mesmo dia e prévia pública. Na Mistral, cada nível com numeração própria (Large, Medium, Small, Ministral) é uma série. |
| **N7** | marco | Recorde da ECI, geral ou dos modelos abertos, na data (a lista dos recordes abertos está no fim do lote). |
| **N8** | marco | Primeiro de um tipo no mercado, com fonte independente. |
| **L2** | secundário | Todo o resto: versão decimal, primeira versão de série nova, nível menor, atualização, variante especializada, modo de raciocínio, modelo aberto que não bate recorde. |

## Formato da decisão

Um arquivo TSV com cabeçalho `chave	decisao	regra	tipo	nota`:
- `chave`: exatamente a CHAVE da linha no lote (data|empresa|modelo);
- `decisao`: `publicado`, `secundario` ou `descartado`;
- `regra`: I2, F1, F2, F3, F4, M1, M2, M3, L1, L2, N7 ou N8;
- `tipo`: `novo`, `versao`, `versao-menor`, `cliente`, `extensao`, `nivel`, `atualizacao`,
  `variante`, `serie-secundaria`, `sem-trilha`, `primeiro`, `recurso`, `duplicata`, `nao-generativo`,
  `derivado`, `recorde`, `aberto`, `superior`, `modo`, `especializada`;
- `nota`: uma frase com o fato que decidiu (o número da versão anterior, a pontuação do HN e o id
  do post, a série principal, a fonte do "primeiro").
