# Dúvidas e ambiguidades — lote A-ferramentas

Decisões em `decisoes.tsv`. Abaixo, os casos em que a regra não fecha sozinha, com a chave, o que é ambíguo e as duas leituras. Também listo linhas cuja **categoria** parece errada (produto de mídia/robótica/ciência registrado como ferramenta).

## 1. F2 contra o exemplo do CRITERIO ("versão nova de ferramenta que já está na régua")

**Chaves:** `2026-07-10|Anomaly|OpenCode 2.0`, `2025-10-31|Anomaly|OpenCode 1.0`, `2025-09-29|Anthropic|Claude Code 2.0`, `2025-10-29|Cursor|Cursor 2.0`, `2026-04-02|Cursor|Cursor 3`, `2026-09-28|Manus|Manus 2.0`, `2026-08-13|Suno|Studio 2.0`, `2026-10-05|Cohere|North 2`, `2026-01-27|Mistral|Mistral Vibe 2.0`, `2026-10-01|Earendil|Pi 1.0`, `2026-04-29|Zed|Zed 1.0`, `2026-09-11|Sakana AI|Fugu Ultra v2.0`, `2026-08-30|OpenClaw|OpenClaw 2.0`, `2026-05-19|Google|Antigravity 2.0`.

**Ambíguo:** a regra F2 diz que versão principal nova (o inteiro muda) de ferramenta com linha de marco é **marco**. O CRITERIO, na seção "Secundário", diz que "cliente ou versão nova de uma ferramenta que já está na régua" é **secundário** e cita nominalmente **OpenCode 2.0** e **Antigravity CLI**.

**Leituras:**
- (a) F2 prevalece por ser a regra específica e posterior: versão de inteiro de ferramenta com marco é marco. Foi a leitura aplicada. Consequência: OpenCode 2.0 vira marco, ao contrário do exemplo do CRITERIO; Antigravity CLI continua secundário por ser cliente/CLI, não versão do Antigravity.
- (b) O exemplo do CRITERIO prevalece: toda versão nova de ferramenta já na régua é secundária, e F2 só valeria para "versão principal" no sentido de geração nova, não para 2.0/3.0. Nessa leitura, OpenCode 1.0/2.0, Claude Code 2.0, Cursor 2.0/3, Manus 2.0, Studio 2.0, North 2, Vibe 2.0, Pi 1.0, Zed 1.0, Fugu Ultra v2.0 e OpenClaw 2.0 seriam secundários.

## 2. F2 usa o nível do histórico ou o nível decidido nesta revisão?

**Chaves:** `2025-08-06|Cohere|North` + `2026-10-05|Cohere|North 2`; `2025-11-25|Earendil|Pi` + `2026-10-01|Earendil|Pi 1.0`; `2025-11-24|OpenClaw|OpenClaw` + `2026-08-30|OpenClaw|OpenClaw 2.0`; `2026-06-22|Sakana AI|Fugu Ultra` + `2026-09-11|Sakana AI|Fugu Ultra v2.0`; `2025-05-07|Zed|Zed Agent` + `2026-04-29|Zed|Zed 1.0`.

**Ambíguo:** "de uma ferramenta que **já tem** linha de marco na régua (veja o histórico do bloco)". O histórico mostra o nível atual (antes desta revisão), mas a própria revisão pode rebaixar a linha anterior.

**Leituras:**
- (a) Vale o histórico como está no bloco ([pub]/[sec]). Foi a leitura aplicada: North, Pi, OpenClaw, Fugu Ultra e Zed Agent são rebaixados a secundário por F3, mas suas versões 2.0/1.0 continuam marco por F2, porque o histórico as marcava como marco.
- (b) Vale o resultado final da revisão. Nessa leitura, North 2, Pi 1.0, OpenClaw 2.0, Fugu Ultra v2.0 e Zed 1.0 seriam secundários, porque a linha anterior deixou de ser marco. O problema é que Zed 1.0 tem 2.153 pontos no HN e Pi 1.0 tem 1.689, o que produziria um secundário difícil de defender.

## 3. F1: post "sobre o lançamento" ou post sobre o produto/incidente?

**Chave:** `2026-01-12|Anthropic|Claude Cowork`.

**Ambíguo:** o post de 870 pontos é "Claude Cowork exfiltrates files" (id 46622328), publicado dois dias depois do lançamento; é sobre uma falha de segurança do produto, não sobre o anúncio. O post de lançamento ("First impressions of Claude Cowork") tem 238 pontos.

**Leituras:**
- (a) Só conta post cujo assunto é o lançamento/anúncio. Foi a leitura aplicada: F1 não atendida, Cowork fica secundário (F3). É a leitura literal de "sobre o lançamento".
- (b) Conta qualquer post de 500+ sobre o produto na janela, inclusive reação/incidente. Nessa leitura, Cowork seria marco (F1), e o sinal de 870 pontos seria tratado como evidência de repercussão do lançamento.

**Casos parecidos, mesma dúvida:** `2025-09-25|OpenAI|ChatGPT Pulse` (627 pts, mas é feed/modo dentro do ChatGPT; aplicado I2), `2026-02-02|OpenAI|Codex app` (805 pts, mas é cliente desktop do Codex; aplicado F3), `2025-10-20|Anthropic|Claude Code on the web` (578 pts, cliente web; F3).

## 4. F1 contra F3 para cliente/app de produto existente

**Chaves:** `2026-02-02|OpenAI|Codex app` (805 pts), `2025-10-20|Anthropic|Claude Code on the web` (578 pts), `2026-09-01|Amazon|Kiro Web`, `2026-11-12|Amazon|Kiro Mobile`, `2025-06-30|Cursor|Cursor Agent para web`, `2025-08-07|Cursor|Cursor Agent CLI`, `2026-10-02|DeepSeek|DeepSeek Harness Desktop` (417 pts), `2025-05-19|OpenAI|Codex no ChatGPT para iOS`, `2026-06-17|Microsoft|GitHub Copilot app`.

**Ambíguo:** F1 lista "app" entre os produtos de uso direto e exige 500+ no HN; F3 lista "cliente para outra plataforma" como secundário. Um app desktop/web de um produto que já existe é as duas coisas.

**Leituras:**
- (a) A regra específica de cliente (F3) prevalece: o app é o mesmo produto em outra plataforma, não um produto novo. Foi a leitura aplicada; Codex app e Claude Code on the web ficam secundários apesar dos 500+.
- (b) F1 prevalece para qualquer app com 500+ no HN, mesmo sendo cliente. Nessa leitura, Codex app (805) e Claude Code on the web (578) seriam marcos.

## 5. F4(b): o que é "a primeira ferramenta de uma empresa que tem trilha"?

**Chaves promovidas por F4(b):** `2025-05-14|Anomaly|OpenCode`, `2025-04-16|JetBrains|Junie`, `2025-05-12|Manus|Manus`, `2025-04-29|Meta|Meta AI app`, `2025-10-21|Moonshot AI|Kimi CLI`, `2025-09-18|Notion|Notion Agent`, `2025-01-23|OpenAI|Operator`, `2025-01-23|Perplexity|Perplexity Assistant`, `2026-03-09|Runway|Runway Characters`, `2025-09-25|Suno|Suno Studio`.

**Ambíguo:** "primeira ferramenta" pode ser (a) a primeira linha da empresa no bloco, (b) o primeiro produto novo da empresa na régua, (c) a primeira ferramenta da história da empresa (mesmo antes de 2022), ou (d) o primeiro produto novo, contando rebrands/relançamentos como produto novo.

**Leituras:**
- (a) Primeira linha do bloco: promoveria também `2025-04-03|Cognition|Devin 2.0`, `2025-04-24|Lovable|Lovable 2.0`, `2025-02-25|Replit|Replit Agent v2`, `2025-04-07|Sakana AI|The AI Scientist-v2`, `2025-06-25|LM Studio|LM Studio 0.3.17`, `2025-04-24|Adobe|Firefly Boards`, `2025-03-06|Amazon|Amazon Q Developer CLI agent`, `2025-02-25|Google|Gemini Code Assist for individuals`, etc. Isso produziria marcos para atualizações de ponto (LM Studio 0.3.17) e recursos, o que parece contrário a "primeiro claro".
- (b) Primeiro produto novo da empresa na régua, sem contar rebrand/relançamento: foi a leitura aplicada. Não contam versões de produto que já existia (Devin 2.0, Lovable 2.0, Replit Agent v2, AI Scientist-v2, LM Studio 0.3.17/0.4.0), clientes (Le Chat mobile, Firefly mobile), recursos (Firefly Boards, AI Meeting Notes, Kimi Playground, Runway Workflows), edição gratuita (Gemini Code Assist for individuals) nem rebrand/relançamento (`2025-04-09|Google|Firebase Studio`, rebrand do Project IDX, e `2025-01-15|Microsoft|Microsoft 365 Copilot Chat`, relançamento do Copilot gratuito). Os dois últimos ficaram secundários (F3).
- (c) Primeira ferramenta da história da empresa: quase nenhuma linha se qualificaria, porque OpenAI, Google, Microsoft, Meta etc. já tinham ferramentas antes de 2022. Nessa leitura, F4(b) praticamente não seria usado no lote.
- (d) Rebrand/relançamento conta como produto novo: Firebase Studio e Microsoft 365 Copilot Chat voltariam a ser F4(b) marco. É a leitura mais generosa com "produto novo"; contra ela, o CRITERIO usa "primeiro" no sentido de primeiro modelo/produto de uma empresa, e um rebrand não é um primeiro.

**Caso mais discutível:** `2025-04-09|Google|Firebase Studio` e `2025-01-15|Microsoft|Microsoft 365 Copilot Chat`. O Google diz "Project IDX is now part of Firebase Studio" / "the name has changed"; a Microsoft diz "a new offering", mas o The Verge descreve como "relaunching its free Copilot for businesses as Microsoft 365 Copilot Chat". Se rebrand contar como produto novo, os dois são F4(b) marco; se não, são F3 secundários. Optei por F3 pela leitura literal de "primeiro claro".

## 6. Trilha: o cabeçalho "trilha: N linhas" conta como trilha?

**Chaves afetadas (empresas com 1–2 linhas no bloco):** `2025-08-26|Allen AI|Asta`, `2025-08-06|Cohere|North`, `2025-04-25|Baidu|Xinxiang (心响)`, `2026-03-22|Baidu|DuMate`, `2026-04-28|IBM|IBM Bob`, `2025-11-05|Edison Scientific|Kosmos`, `2025-05-01|FutureHouse|FutureHouse Platform`, `2026-02-25|Nous Research|Hermes Agent`, `2025-11-24|OpenClaw|OpenClaw`, `2025-10-09|The Browser Company|Dia`, `2025-05-15|Sourcegraph|Amp`, `2025-06-19|MiniMax|MiniMax Agent`, `2025-06-24|ElevenLabs|ElevenLabs app`, `2025-07-08|Reka|Reka Vision`, `2025-10-01|StackBlitz|Bolt v2`, `2025-06-24|Warp|Warp 2.0`, `2026-05-14|xAI|Grok Build`.

**Ambíguo:** REGRAS diz que trilha é "3 linhas ou mais" e que "o número vem pronto em cada bloco ('trilha: N linhas')". Os blocos trazem "trilha: 1 linhas" e "trilha: 2 linhas", o que literalmente contradiz a definição se "trilha" ali significar "tem trilha".

**Leituras:**
- (a) O número é a contagem de linhas; trilha só com 3+. Foi a leitura aplicada. Empresas com 1–2 linhas não têm trilha, e F4(b) não se aplica: Asta, North, Xinxiang, DuMate, IBM Bob, Kosmos, FutureHouse, Hermes Agent, OpenClaw, Dia, Amp, MiniMax Agent, ElevenLabs, Reka, Bolt v2, Warp 2.0 e Grok Build ficam secundários.
- (b) O cabeçalho já declara que a empresa tem trilha, e o número é só informativo. Nessa leitura, essas empresas teriam trilha e muitas primeiras ferramentas virariam marco por F4(b) — por exemplo Asta, North, IBM Bob, Kosmos, Hermes Agent, OpenClaw, Dia, Amp, Grok Build.

**Consequência da leitura (a):** "Grok Build" é o "primeiro agente de programação de terminal da xAI", mas a xAI tem 1 linha; sem trilha, o primeiro da empresa não conta (F4(b) exige trilha). Fica F3 secundário.

## 7. I2: recurso/modo com nome próprio dentro de produto existente

**Chaves:** `2025-04-24|Adobe|Firefly Boards`, `2026-11-10|Adobe|Firefly Design`, `2026-11-10|Adobe|Firefly Graph`, `2026-11-10|Adobe|Firefly AI Assistant`, `2025-10-16|Anthropic|Agent Skills`, `2026-09-16|Anthropic|Claude Docs e Claude Slides`, `2026-02-24|Notion|Notion Custom Agents`, `2026-06-16|Microsoft|Copilot Cowork`, `2026-11-17|Microsoft|Novo Copilot (Home, Code e Autopilot)`, `2026-03-18|Google|Stitch (vibe design)`, `2025-12-08|Recraft|Agentic mode`, `2025-06-30|Lovable|Agent Mode (Beta)`.

**Ambíguo:** um recurso/modo com nome próprio pode parecer "produto novo com nome próprio" (I1) ou "recurso/modo dentro de produto existente" (I2). O teste é "o usuário escolhe, instala ou acessa isso como uma coisa distinta?", mas isso é subjetivo para abas, canvases e modos dentro de um app.

**Leituras:**
- (a) Se o usuário só abre o recurso dentro do produto e não instala/acessa nada à parte, é I2, mesmo com nome. Foi a leitura aplicada: Firefly Boards/Design/Graph, Claude Docs/Slides, Notion Custom Agents, Copilot Cowork e "Novo Copilot" ficam descartados.
- (b) Nome próprio basta para I1: esses casos seriam F3 secundários (ou F1, se tivessem 500+ no HN). Exemplos que mudariam: Firefly Design/Graph (F3), Notion Custom Agents (F3), Copilot Cowork (F3), Claude Docs/Slides (F3).

**Casos de fronteira mantidos como secundários (não descartados):** `2025-11-24|Anthropic|Claude for Excel`, `2025-11-24|Anthropic|Claude for Chrome`, `2025-09-29|Anthropic|Claude Code para VS Code`, `2025-10-20|Anthropic|Claude for Life Sciences`, `2025-12-08|Anthropic|Claude Code no Slack`, `2026-03-05|OpenAI|ChatGPT for Excel`, `2026-08-18|Stability AI|Stable Audio 3.0 para DAW`, `2026-11-13|Suno|Suno Bridge`. Nesses, a instalação/acesso é à parte (add-in, extensão, plug-in, integração), então I1 + F3.

## 8. I2: ampliação de acesso × data de abertura ao público

**Chaves:** `2026-08-26|Anthropic|Claude in Chrome`, `2026-05-07|Anthropic|Claude for Excel, PowerPoint e Word`, `2026-09-23|Anthropic|Claude Code cloud sessions` (descartadas); `2025-05-01|Google|AI Mode na Busca Google`, `2025-02-25|Google|Gemini Code Assist for individuals` (secundárias).

**Ambíguo:** o CRITERIO diz que, quando algo abre ao público, entra com a data da abertura; I2 diz que ampliação de acesso de algo que **já está na régua** é descartada e a data vai para o impacto da linha original. Uma beta que sai do beta e chega a todos os planos é "abertura ao público" ou "ampliação de acesso"?

**Leituras:**
- (a) Vale o "já está na régua": se o produto/extensão já tem linha anterior na régua, a abertura é ampliação de acesso (I2 descartado); se é a primeira linha do produto, a abertura é o lançamento (F3 secundário). Foi a leitura aplicada. Claude in Chrome, Claude for Excel/PowerPoint/Word e Claude Code cloud sessions são expansões de linhas que já existem (Claude for Chrome, Claude for Excel, Claude Code on the web) e ficam descartadas; AI Mode e Gemini Code Assist for individuals são as primeiras linhas dos respectivos produtos e ficam secundárias (F3), apesar de serem aberturas.
- (b) Toda abertura ao público é lançamento, mesmo que o produto já esteja na régua: nessa leitura, as três linhas da Anthropic seriam F3 secundárias, não descartadas.
- (c) Toda abertura de produto já existente é ampliação de acesso, mesmo sem linha anterior: nessa leitura, AI Mode e Gemini Code Assist for individuals seriam descartadas, como eu havia feito antes de rever o "já está na régua".

## 9. Categoria parece errada (produto de mídia/robótica/ciência na trilha de ferramenta)

O bloco inteiro é "ferramenta", mas alguns produtos são de outra categoria pela tabela do CRITERIO:

- `2026-10-13|Physical Intelligence|Pi API` — API dos modelos de robótica da Physical Intelligence (dados, ajuste e inferência nos robôs). Pela tabela, é `outros` (robótica), não `ferramenta`. Decidi como ferramenta só porque o bloco é de ferramentas; a categoria deveria ser revista.
- `2026-01-21|World Labs|World API` — API para gerar mundos 3D navegáveis com o Marble. Pela tabela, world models caem em `outros`, não `ferramenta`.
- `2026-03-09|Runway|Runway Characters` — API de personagens de vídeo em tempo real; gera vídeo, então a categoria pode ser `video` em vez de `ferramenta`. Decidi como ferramenta (API/produto), mas é fronteira.
- `2026-08-18|Stability AI|Stable Audio 3.0 para DAW` — modelo de áudio entregue como plug-in de DAW; pode ser `audio` (mídia) em vez de `ferramenta` (plug-in). Decidi como ferramenta/extensão.
- `2026-04-29|ElevenLabs|ElevenMusic` e `2025-09-25|Suno|Suno Studio` — plataformas/apps de música; podem ser `audio` (mídia) em vez de `ferramenta`. Decidi como ferramenta (plataforma/app).
- `2026-09-17|Pika|New Pika` — plataforma de vídeo; pode ser `video` em vez de `ferramenta`. Decidi como ferramenta (plataforma).
- `2025-11-05|Edison Scientific|Kosmos`, `2025-08-26|Allen AI|Asta`, `2025-05-01|FutureHouse|FutureHouse Platform` — agentes/plataformas de ciência; podem ser `outros` (ciência) em vez de `ferramenta`. Decidi como ferramenta (agente/produto).
- `2026-12-03|Google|Pillowfort` — canvas de criação de jogos; ferramenta parece correto.
- `2026-12-03|Krea|Krea Bots` — agentes que produzem imagem/vídeo/som/3D; é ferramenta (agentes), mas o produto final é mídia.
- `2026-10-29|Cartesia|Managed Agents` — agentes de voz; é ferramenta (plataforma), ainda que o modelo seja de áudio.

## 10. Casos em que as regras e o CRITERIO dão respostas diferentes

- **Pi (Earendil), `2025-11-25|Earendil|Pi`:** o CRITERIO cita o Pi como exemplo de "ferramenta marcante" ("vira infraestrutura de outros projetos, o Pi, base do OpenClaw"). Mas o Pi não tem post de 500+ sobre ele (os 293/170/89 pts são sobre Raspberry Pi), a Earendil tem 2 linhas (sem trilha) e não é um "primeiro de tipo". Pela leitura literal de F1/F3/F4, fica **secundário**. A linha seguinte, `2026-10-01|Earendil|Pi 1.0`, é marco por F2, porque o histórico traz o Pi como [pub] (ver item 2).
- **OpenClaw, `2025-11-24|OpenClaw|OpenClaw`:** o impacto fala em "explosão", mas o lote não traz post de 500+ com o nome, e a empresa tem 2 linhas (sem trilha). Fica **secundário**; `2026-08-30|OpenClaw|OpenClaw 2.0` é marco por F2 (histórico [pub]).
- **Zed Agent, `2025-05-07|Zed|Zed Agent`:** está [pub] no histórico, mas não tem post de 500+ e a Zed tem 2 linhas (sem trilha). Pela regra, fica **secundário**. `2026-04-29|Zed|Zed 1.0` é marco por F2 (histórico [pub]) e tem 2.153 pts no HN.
- **Kiro CLI 3.0, `2026-11-03|Amazon|Kiro CLI 3.0`:** é versão de inteiro (3.0), mas o Kiro CLI não tem linha de marco no histórico ([sec]) e o Kiro (IDE) também está [sec] no histórico. F2 não se aplica; fica **secundário**. Se o Kiro (IDE) for tratado como marco por F1 nesta mesma revisão e o Kiro CLI for considerado parte da mesma ferramenta, o 3.0 poderia ser F2 marco. Optei por tratar o Kiro CLI como produto separado (cliente de terminal), então F3.
- **Adobe:** o bloco tem trilha 6, mas nenhuma linha é lançamento de produto de ferramenta: Firefly Boards/Design/Graph/AI Assistant/custom models são recursos (I2) e o app mobile é cliente (F3). Resultado: a Adobe não tem marco neste lote.
- **Amazon Q Developer CLI agent, `2025-03-06|Amazon|Amazon Q Developer CLI agent`:** está [pub] no histórico, mas é modo agente acrescentado ao CLI existente; I2 descarta. Se for considerado produto/agente novo, seria F4(b) (primeira ferramenta da Amazon com trilha) e ficaria marco. Optei pela leitura literal de I2 (recurso dentro do produto).
- **ChatGPT Pulse, `2025-09-25|OpenAI|ChatGPT Pulse`:** 627 pts no HN, mas é feed/modo dentro do ChatGPT, não produto com acesso à parte; I2 descarta. Se for considerado produto (feed próprio), seria F1 marco.
- **Copilot Cowork, `2026-06-16|Microsoft|Copilot Cowork`:** está [pub] no histórico, mas o próprio impacto diz "Modo do Copilot"; I2 (novo modo no app) descarta. Se for considerado produto (agente de trabalho), seria F3 secundário (8 pts no HN), não marco.
- **Novo Copilot (Home, Code e Autopilot), `2026-11-17|Microsoft|Novo Copilot (Home, Code e Autopilot)`:** está [pub], mas é experiência unificada/redesenho do Copilot; I2 descarta. Se for considerado produto novo (três superfícies com nomes), seria F3 secundário.

## 11. Produtos novos que ficaram secundários por não ter 500+ no HN nem F4(b)

Não é ambíguo pela letra da regra, mas é a maior fonte de rebaixamentos e vale registrar para revisão: F1 é o único caminho de marco para produto novo sem versão de inteiro (F2) ou primeiro claro (F4). Vários produtos que estavam [pub] no histórico têm menos de 500 pontos no HN e não são a primeira ferramenta da empresa, então caem para F3 secundário. Exemplos:

- `2025-10-09|Amazon|Amazon Quick Suite` (3 pts), `2025-10-13|Amazon|Amazon Bedrock AgentCore` (0), `2026-02-04|Amazon|Alexa+` (2), `2026-04-28|Amazon|Amazon Quick` (2). A Amazon já tinha Kiro (F1) antes; nenhum é primeiro.
- `2025-08-26|Allen AI|Asta` (3), `2025-11-05|Edison Scientific|Kosmos` (60), `2026-04-28|IBM|IBM Bob` (4), `2025-05-01|FutureHouse|FutureHouse Platform` (2), `2026-02-25|Nous Research|Hermes Agent` (4), `2025-04-25|Baidu|Xinxiang (心响)` (0), `2026-03-22|Baidu|DuMate` (0). São primeiras ferramentas das empresas, mas as empresas têm 1–2 linhas (sem trilha), então F4(b) não conta (item 6).
- `2025-08-06|Cohere|North` (posts do HN são sobre a Coreia do Norte), `2025-10-09|The Browser Company|Dia` (0), `2025-05-15|Sourcegraph|Amp` (21), `2025-11-24|OpenClaw|OpenClaw` (0), `2025-06-24|Warp|Warp 2.0` (12), `2026-02-10|Warp|Oz` (56), `2025-06-19|MiniMax|MiniMax Agent` (0). Empresas com 1–2 linhas.
- `2025-02-14|Perplexity|Deep Research` (368), `2025-05-29|Perplexity|Perplexity Labs` (4), `2025-07-09|Perplexity|Comet` (291), `2026-02-25|Perplexity|Perplexity Computer` (11). A Perplexity tem trilha, mas a primeira ferramenta é o Assistant (F4(b)); os demais não são primeiro e não têm 500+.
- `2026-03-09|JetBrains|JetBrains Air` (26), `2026-08-05|Meta|Muse Code` (333), `2026-07-16|LM Studio|LM Studio Bionic` (331), `2026-06-03|Moonshot AI|Kimi Work` (2), `2026-12-01|Notion|Notion Notetaker` (0), `2026-05-21|Runway|Edit Studio` (0), `2026-07-23|Runway|Runway Media Router` (0), `2026-06-22|Sakana AI|Sakana Fugu` (247), `2026-06-22|Sakana AI|Fugu Ultra` (4), `2026-09-11|Sakana AI|Fugu Max` (6).

Se a intenção for que produtos novos relevantes entrem como marco sem o sinal de 500+ no HN, a regra F1 precisa de outro sinal (por exemplo, nota da AA, número de estrelas, ou uma lista de "lançamentos de porte" por empresa). Como está, o corte é 500 pontos ou F4.
