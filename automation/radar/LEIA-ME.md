# Radar de lançamentos (em produção desde dez/2026)

O radar descobre lançamentos sem depender de alguém disparar a busca na PWA e sem gastar cota de LLM nos dias sem novidade. Esta versão só lê fontes e gera relatório: não escreve na planilha nem no site.

## Por que existe

A busca semanal das segundas deixava a régua uma semana atrasada quando um modelo saía na terça. Por isso a busca passou a ser manual. Rodar o agente Claude todo dia gastaria a cota da assinatura, e um modelo local faria a automação depender do PC ligado. Exemplos do que escapou até dez/2026: Gemini 4 Carbon (nota máxima da AA em out/2026), Inkling da Thinking Machines (parado na fila desde julho por falta de cadastro da empresa) e Amazon Ergo.

## Como funciona

1. **Fontes sem LLM**, todas públicas. O repositório é público, então o GitHub Actions não cobra os minutos.
   - **OpenRouter** (`/api/v1/models`): data de entrada de cada modelo, inclusive fechado. Registra o lançamento no próprio dia (Ergo: 01/12 às 17h50 UTC). Também informa o repositório no Hugging Face. Limite: só lista modelos ainda ativos.
   - **Artificial Analysis**: o `assets/catalogo.json` que o cron de benchmarks já publica. Traz a nota de inteligência. A data é a de entrada no índice e pode vir semanas depois do lançamento.
   - **Hugging Face**: repositórios novos das organizações em `empresas.json`. Confirma pesos abertos e mede curtidas. A data é a de **criação** do repositório, que pode ser meses antes da publicação (o do Ergo foi criado privado). Só vale como data quando é a única fonte.
   - **Hacker News** (Algolia): mede a repercussão de cada lançamento, com histórico desde 2007. Uma varredura também acha postagens fortes sobre IA que não casam com nenhum catálogo: é assim que entram ferramentas como Claude Code e Antigravity.
   - **Planilha** (`Lancamentos` e `Pendentes`): para saber o que já existe.
2. **Identidade** (`lib/nomes.mjs`): decide se dois nomes são o mesmo lançamento ("Amazon Ergo" = `ergo-1.0` = `Ergo-bf16`). Classifica a novidade em relação ao histórico da empresa: família nova, geração nova, versão, variante ou repetição.
3. **Avaliação** (`lib/avaliacao.mjs`): sinais medidos (HN, nota relativa da AA, curtidas, novidade, se a empresa tem trilha) viram um nível com os motivos em texto:
   - **marco sugerido**: só vira marco com o sim do curador;
   - **destaque**: pode ser publicado sozinho;
   - **registro**: lançamento confirmado, sem sinal forte;
   - **ignorado**.
   
   Os limiares estão em `LIMIARES`. Lançamentos com menos de 3 dias ficam marcados para reavaliar, porque a repercussão ainda está crescendo.
4. **Empresa nova** (`lib/cadastro.mjs`): logo pelo Lobe Icons (MIT), Simple Icons ou avatar do Hugging Face; cor da versão colorida do ícone; país e site pelo Wikidata. Cada dado sai com a fonte. Substitui o "snippet para colar em data.js".
5. **Trilha própria por atividade**: três famílias em pelo menos dois trimestres nos últimos 24 meses, ou um marco.
6. **IA só quando há novidade** (`lib/ia.mjs`). A IA não pesquisa: o código baixa os textos e ela só lê e escreve. A fonte oficial que ela indicar precisa estar no material, senão é descartada. No GitHub Actions o backend é uma API compatível com OpenAI (`RADAR_IA=openai`, `RADAR_IA_URL`, `RADAR_IA_CHAVE`, `RADAR_IA_MODELO`): o **Ollama Cloud** (`https://ollama.com/v1`, `deepseek-v4.1-flash`), com a chave no secret `RADAR_IA_CHAVE`, para não gastar a assinatura Claude. Sem esse secret, o workflow cai no `claude -p` com Haiku, como antes. (O GitHub Models, que seria gratuito, foi desativado em 30/07/2026.)

## Rodar

```bash
node automation/radar/radar.mjs                          # últimos 10 dias, ensaio, sem IA
node automation/radar/radar.mjs --ia --ia-max 8          # com triagem e fichas (até 8 chamadas)
node automation/radar/radar.mjs --ia --escrever          # escreve em Pendentes e no data.js (exige APPS_SCRIPT_URL e APPS_SCRIPT_TOKEN)
node automation/radar/radar.mjs --desde 2026-06-01 --sem-estado   # ensaio histórico, sem mexer no estado
node --test automation/radar/teste-nomes.mjs automation/radar/teste-publicar.mjs
```

Saída em `automation/radar/_saida/`: `relatorio.md`, `relatorio.html` (pílulas no visual da régua), `candidatos.json`, `empresas-novas.json`, `envio.json` (o que foi ou seria enviado, com os recibos), `bloco-empresas.js` e `resumo.md`. O cache das fontes fica em `_cache/`.

## Em produção

- **Workflow** `.github/workflows/radar.yml`: a cada 3 horas, disparado pelo **relógio do Apps Script** (função `radarRelogio`, gatilho de tempo, com `relogio=true`), e por disparo manual. O cron do GitHub neste repositório atrasa de 6 a 12 horas e, de 3 em 3 h, nunca chegou a disparar; ficou como reserva às 05:41 e 17:41 UTC. O relógio se controla pela ação `relogio` do web app (`op`: `status`, `ligar`, `desligar`, `disparar`, com o token da curadoria); o `setup()` também o reinstala. Só escreve com a variável do repositório `RADAR_ESCREVER = true` (ou com "escrever" marcado no disparo manual); sem ela, é ensaio.
- **Destino**: marco sugerido e destaque vão para **Pendentes**, com a coluna `radar` (nível, motivos, sinais e ficha da IA) e o `radar_id`. O Victor decide na PWA (Marco, Ampliada ou Rejeitar). Registro não escreve nada. Pendente de outra origem ganha só a anotação na coluna `radar`.
- **Memória** em `estado.json` (versionado, commitado pelo workflow): ids estáveis entre grafias, primeira vez visto, o que já foi enviado, fichas da IA e postagens do HN já triadas. Linha rejeitada na PWA não volta.
- **IA**: no máximo 8 chamadas por rodada, pelo Ollama Cloud (modelo na variável do repositório `RADAR_IA_MODELO`, padrão `deepseek-v4.1-flash`; o material de cada ficha tem teto em `RADAR_IA_MAX_CHARS`, padrão 60 mil caracteres). Rodada sem novidade não chama IA. O que não coube no orçamento fica para a rodada seguinte, e o mesmo vale quando o serviço recusa (HTTP 429, 401/403 ou 5xx): a rodada para de chamar a IA sem gastar as tentativas da ficha.
- **Falha fechada**: se a planilha não puder ser lida, a rodada para antes de escrever. Triagem que falhou não conta como triada.
- **Empresa nova**: quando uma linha dela entra em Pendentes, cor, logo vetorial (só `<path d>` com caracteres de desenho), país e apelidos vão para o bloco `// <radar-empresas>` no fim de `assets/data.js`, e o `?v=` sobe. O bloco só completa o que o `data.js` não define à mão.
- **Revisões em lote**: o mesmo `radarRelogio` aplica, uma vez, a revisão da régua que estiver em `apps-script/Revisao.gs` (ver `automation/revisao/LEIA-ME.md`). O radar trata linha `restrito` como já registrada e não volta a sugeri-la.
- **Publicação direta como `secundario`**: implementada e **desligada** (`RADAR_PUBLICAR` no workflow e Script Property `RADAR_PUBLICAR` no Apps Script). Antes de ligar: os dois sites precisam rotular a origem "radar" e é preciso medir a precisão dos destaques na fila.

## Ensaio de 01/06 a 02/12/2026

- Rodada completa: cerca de 4 min sem IA (a maior parte em consultas ao HN, que ficam em cache) e alguns minutos a mais com triagem e 25 fichas pela IA. Uma rodada diária de 7 dias, sem IA, leva cerca de 20 s.
- Conferência com a curadoria: dos 59 lançamentos publicados na planilha dentro da janela, o radar põe 48 como marco sugerido ou destaque. Os 11 restantes, como Sakana Fugu, Nemotron e MiMo, servem de material para a revisão dos marcos.
- Lançamentos de peso fora da planilha: Amazon Ergo, Gemini 4 Carbon, Gemini 4 Argon, Claude Fable 5.1, Inkling 2 Mini, Particle-1, GPT-6.1 Terra e Grok 4.7.
- Fila de 39 pendentes: 6 marcos sugeridos, 9 destaques, 4 registros e 20 ignorados.
- Limites conhecidos:
  - o HN tem viés para o Ocidente e para pesos abertos;
  - a nota relativa da AA só existe quando há pelo menos 8 modelos com nota no semestre;
  - o país de startups novas às vezes não aparece em lugar nenhum e fica para o curador;
  - a IA marcou Gemini 4 Argon e Gemini 4 Carbon como "não é lançamento público" pela página que leu. Eles continuam no relatório, marcados para conferir.

## Para depois

- Ligar a publicação direta de destaques como `secundario`, depois de rotular a origem nos dois sites e medir a precisão.
- Trilha própria automática pela regra de atividade (hoje só aparece no relatório).
- Revisão dos marcos atuais com os dados do radar.
- Endpoints de mídia da AA (imagem, vídeo, voz) com a chave que já está nos secrets do Actions.
