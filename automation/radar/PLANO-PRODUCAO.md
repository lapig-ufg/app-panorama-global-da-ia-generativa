# Plano: radar de lançamentos em produção (02/12/2026)

> **Como ficou depois da revisão do GPT-6.2 Astra:** nesta publicação o radar só escreve em `Pendentes` (marco sugerido e destaque); a publicação direta como `secundario` (seção 3) ficou implementada e desligada; a trilha automática (seção 4) ficou para depois, só no relatório; a `manutencao` genérica (seção 5) virou a ação `migrar_base`, com operações fixas no código. O estado de produção está descrito no `LEIA-ME.md`.

O protótipo (`automation/radar/`, ver `LEIA-ME.md`) foi aprovado pelo Victor. Este plano liga o radar em produção e faz os ajustes na base atual da planilha. O Victor pediu a revisão do GPT-6.2 Astra antes de implementar e publicar.

## Decisões do Victor que valem aqui

- Ele não quer mudanças visuais grandes. A régua padrão e a régua ampliada continuam separadas.
- Quer menos humano no meio do processo. Marco continua decisão dele.
- Quer a IA cuidando de empresa nova (logo e trilha) sem abrir o repositório.
- Não quer rodar o agente Claude todo dia. Rodar código sem LLM no GitHub é aceitável, porque o repositório é público e não gasta cota.
- Usar a AA com atribuição basta.
- A planilha deve ter só lançamentos, não anúncios.
- A revisão dos marcos atuais fica para depois.

## 1. Workflow `radar.yml`

- Relógio do Apps Script a cada 3 h (`workflow_dispatch` com `relogio=true`), cron `41 5,17 * * *` como reserva e disparo manual (`workflow_dispatch` com `desde` e `escrever`). Grupo de concorrência para não sobrepor rodadas.
- `permissions: contents: write`. O workflow só faz commit de `automation/radar/estado.json`, do bloco gerado em `assets/data.js` e do `?v=` do data.js nos HTML.
- Janela: os últimos 10 dias.
- IA: Ollama Cloud pela API compatível com OpenAI (`https://ollama.com/v1`, `deepseek-v4.1-flash`, chave no secret `RADAR_IA_CHAVE`), fora da assinatura Claude; sem o secret, `claude -p --model haiku` como antes. Só roda para:
  - (a) candidatos de nível marco sugerido ou destaque que ainda não têm ficha no estado;
  - (b) postagens do HN com 300 pontos ou mais que ainda não foram triadas.
  
  Em rodada sem novidade, não há nenhuma chamada de LLM.
- Variável `RADAR_ESCREVER` (padrão `true`): com qualquer outro valor, a rodada é só ensaio (relatório no log e artefato).

## 2. Estado (`automation/radar/estado.json`, versionado)

- `enviados`: chave do candidato → destino, data e nível. Evita reenviar.
- `fichas`: chave → ficha da IA. Evita pagar duas vezes.
- `hn_triados`: ids de postagens já triadas, com o resultado.
- `empresas`: empresas cadastradas pelo radar (a mesma ficha de `cadastro.mjs`).

## 3. Destino de cada candidato

| Nível | Condição | Destino |
|---|---|---|
| marco sugerido | sempre, assim que aparece | `Pendentes`, com a coluna `radar` (nível, motivos, sinais) e o impacto da ficha. O Victor decide na PWA: Marco, Ampliada ou Rejeitar. |
| destaque | maduro (72 h) e ficha válida: lançamento público, fonte oficial vinda do material, confiança ≥ 0,7 e sem conflito de data entre as fontes acima de 7 dias | `Lancamentos` com `status=secundario` e `origem=radar`. Aparece só na régua ampliada dos dois sites. |
| destaque | ficha inválida, conflito de data ou visto só pelo HN | `Pendentes`, com o motivo |
| registro | — | não escreve. Fica no relatório, e o catálogo da AA já cobre os LLMs na ampliada. |

Isso muda um princípio da `ARQUITETURA.md`: até hoje "a automação nunca escreve em Lancamentos". Passa a escrever, mas só como `secundario` (nunca marco) e só com as travas acima. Para desfazer, a PWA ganha uma seção "Publicados pelo radar (14 dias)" com os botões Promover a marco, Manter e Remover.

Tradução: a ficha passa a trazer também `impacto_en`, gravado em `Lancamentos_EN`.

## 4. Empresa nova sem abrir o repositório

- O workflow regenera um bloco marcado no fim de `assets/data.js`:

  ```js
  // <radar-empresas> gerado por automation/radar — não editar à mão
  Object.assign(BENCH_ONLY_COLORS, {...});  // cor sem trilha
  Object.assign(LOGO_PATHS, {...}); Object.assign(LOGO_MAP, {...});
  Object.assign(CREATOR_COUNTRY, {...});
  Object.assign(COMPANY_ALIASES, {...});
  // </radar-empresas>
  ```

  O Observatório já avalia o `data.js` inteiro (`panoramaConfigFromDataJs`) e usa `benchOnlyColors` e `logoPaths`. O Panorama usa os mesmos objetos em tempo de execução. Logo em imagem (avatar do HF) não entra em `LOGO_PATHS`, que só aceita vetor: a régua mostra a inicial.
- Empresa só é cadastrada quando tem uma linha escrita na planilha, seja `secundario` ou pendente, e país conhecido (data.js, Wikidata ou ficha da IA). Sem país, a linha vai para `Pendentes` com a pergunta.
- **Trilha própria** pela regra de atividade (3 famílias em 2 trimestres nos últimos 24 meses, ou 1 marco). Para uma empresa ganhar trilha:
  - nos EUA e na China: entra em `COMPANY_COLORS` e em `KNOWN_COMPANIES`, e uma trilha `hideIfEmpty` é inserida antes de "Outros" no grupo do `LAYOUT_GROUPS`;
  - em Outros Países: o país entra em `PAIS_COM_TRILHA`, com uma trilha de país `hideIfEmpty`.
  
  No Observatório, ter `COMPANY_COLORS` já dá trilha. A trilha só é dada, nunca tirada sozinha: perder trilha fica para a revisão dos marcos.
- As linhas escritas levam `grupo` e `pais`. Sem isso, o "Outros" do Panorama não acha empresa sem cor.
- O `?v=` do `data.js` em `index.html` e `en/index.html` sobe quando o bloco muda.

## 5. Apps Script (`Codigo.gs`)

- Nova ação `radar` (com token): recebe `{ pendentes: [...], publicar: [...], traducoes: [...] }`. Grava com deduplicação pela chave `data|empresa|modelo` e preenche `categoria`, `data_criacao`, `data_atualizacao`, `grupo`, `pais`, `origem=radar` e `radar` (motivos).
- Correção do bug atual: a ingestão grava `tipo` e `timestamp`, mas `Lancamentos` tem `categoria` e `data_criacao`. É por isso que há 36 categorias vazias. `_promoverLinha_` passa a converter um no outro.
- `listar` devolve também `radar` e `origem`. Novo `?action=listar_radar` devolve os `secundario` com `origem=radar` dos últimos 14 dias.
- Novas ações `promover` (secundario → publicado) e `remover` (apaga a linha com `origem=radar` de `Lancamentos`).
- Nova ação `manutencao` (com token), para os ajustes da seção 7. Recebe uma lista explícita de operações (`atualizar`, `remover` e `inserir`, cada uma pela chave). Antes de mexer, copia a aba `Lancamentos` para `Lancamentos_backup_AAAA-MM-DD`.
- Publicação: `clasp push --force` + `clasp create-deployment -i <id atual>`, que mantém a URL.

## 6. PWA (`admin/`)

- O card de pendente mostra a sugestão do radar (nível, motivos, sinais) e tira o aviso "aplique o snippet em data.js".
- Nova seção "Publicados pelo radar" com Promover a marco, Manter e Remover.
- Sobe o `CACHE` do `sw.js`.

## 7. Ajustes na base atual (uma vez, pela ação `manutencao`)

- Correções:
  - remover a duplicata "ChatGPT (GPT-3.5)" (linhas 2 e 66);
  - `Publicado` → `publicado` (MiMo-V2.5-Pro) e preencher a referência dela;
  - preencher as 36 `categoria` vazias (`modelo` ou `ferramenta`);
  - trocar "Sora (Anúncio)" pelo lançamento público do Sora (09/12/2024, com fonte oficial);
  - trocar os 6 links 404 e o da Reuters por fontes válidas. A IA lê as páginas candidatas e o código confere o HTTP 200.
- Preenchimento retroativo de jun a dez/2026 pelas mesmas regras da seção 3:
  - marcos sugeridos em `Pendentes`: Ergo, Gemini 4 Carbon, Gemini 4 Argon, Claude Fable 5.1, Inkling 2 Mini, Particle-1;
  - destaques com ficha válida como `secundario`.
- Fila de 39 pendentes: grava a sugestão do radar na coluna `radar` de cada um, sem apagar nem aprovar nada.
- Divergências de data com o OpenRouter: ficam no relatório para o Victor (16 casos), sem correção automática.

## 8. O que NÃO muda

- O Observatório não muda de código.
- A régua padrão não ganha nada sem decisão do Victor, porque marco segue humano.
- O agente semanal antigo (`auto-update.yml`) continua disponível no botão da PWA.

## 9. Testes antes de publicar

- `node --test` dos nomes e da avaliação, incluindo destino e travas.
- Rodada local com `RADAR_ESCREVER=false` sobre os últimos 10 dias e sobre jun–dez.
- Avaliar `data.js` com o bloco gerado no Node, como o Observatório faz, e abrir o Panorama localmente para conferir que a régua padrão e a ampliada desenham.
- Apps Script: testar `radar` e `manutencao` primeiro numa cópia da planilha, ou com `dry_run` no corpo da requisição.
- Depois de publicar: disparar o workflow uma vez à mão e conferir a planilha, a PWA e as duas réguas.
