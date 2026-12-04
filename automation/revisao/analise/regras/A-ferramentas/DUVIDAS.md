# Dúvidas e ambiguidades — lote A-ferramentas (r2)

Decisões em `decisoes.tsv`, com as regras I e F novas. Abaixo só o que ainda não fecha sozinho; o que a v1 discutia e as regras novas resolveram (F2 contra o exemplo do CRITERIO, F2 contra o histórico, F4(b), contagem de trilha) saiu.

## 1. F1 × F3 para cliente/app de produto existente

**Chaves com 500+:** `2026-02-02|OpenAI|Codex app` (805 pts), `2025-10-20|Anthropic|Claude Code on the web` (578). Os demais clientes do lote (`2026-10-02|DeepSeek|DeepSeek Harness Desktop`, `2026-06-17|Microsoft|GitHub Copilot app`, `2026-09-01|Amazon|Kiro Web`, `2026-11-12|Amazon|Kiro Mobile`) ficam F3 de qualquer forma, porque não têm 500+.

**Ambíguo:** a F1 chama de "produto novo" a primeira linha da régua com aquele nome; a F3 diz que cliente para outra plataforma é secundário. Um app desktop/web de um produto que já existe é as duas coisas.

**Leitura aplicada:** F3 (cliente), como no exemplo do CRITERIO para o app de desktop do Codex. Se a F1 prevalecer para qualquer app com 500+, Codex app e Claude Code on the web passam a marco.

## 2. F1: post "sobre o lançamento" × post sobre incidente

**Chave:** `2026-01-12|Anthropic|Claude Cowork`.

**Ambíguo:** o post de 870 pts é "Claude Cowork exfiltrates files" (id 46622328), sobre falha de segurança, não sobre o anúncio; o de lançamento tem 238 pts.

**Leitura aplicada:** só conta post sobre o lançamento, então a F1 não é atendida e o Cowork fica F3. Se qualquer post de 500+ sobre o produto na janela contar, ele vira F1 marco.

## 3. I2 × abertura ao público de modo/plano

**Chaves:** `2025-05-01|Google|AI Mode na Busca Google`, `2025-02-25|Google|Gemini Code Assist for individuals`; a fronteira também aparece em `2025-11-24|Anthropic|Claude for Chrome`, `2025-11-24|Anthropic|Claude for Excel`, `2026-08-26|Anthropic|Claude in Chrome` e `2026-05-07|Anthropic|Claude for Excel, PowerPoint e Word`.

**Ambíguo:** a I2 manda descartar modo/plano dentro de produto existente, mas o CRITERIO diz que a abertura ao público é a data do lançamento; uma primeira abertura pode ser lida como lançamento do produto, não como ampliação de acesso.

**Leitura aplicada:** AI Mode e Gemini Code Assist são modo/plano dentro de produto existente e ficam descartados (I2); as extensões da Anthropic ficam F3 na primeira linha e I2 nas saídas de beta/ampliações posteriores. Se a primeira abertura contar como lançamento, AI Mode e Gemini Code Assist voltam a F3 secundário.

## 4. I2: produto novo com nome próprio × recurso/modo dentro do app

**Chaves:** `2025-04-24|Adobe|Firefly Boards`, `2026-11-10|Adobe|Firefly Design`, `2026-11-10|Adobe|Firefly Graph`, `2026-09-16|Anthropic|Claude Docs e Claude Slides`, `2026-02-24|Notion|Notion Custom Agents`, `2026-06-16|Microsoft|Copilot Cowork`, `2026-11-17|Microsoft|Novo Copilot (Home, Code e Autopilot)`.

**Ambíguo:** todos têm nome próprio e alguns têm superfície distinta, mas são abertos dentro do produto que já existe; a I2 os descarta, salvo 500+ no HN, e nenhum tem.

**Leitura aplicada:** I2 (descartados). Se nome próprio bastar para I1, viram F3 secundários.

## 5. F4 não usada

Nenhuma linha cumpriu a F4 nova. As antigas F4(b) ("primeira ferramenta da empresa com trilha") foram todas para F3, porque nenhuma tinha 500+ no HN; os candidatos a "primeiro de mercado" — `2025-09-25|Suno|Suno Studio` ("primeiro DAW generativo", só a Suno diz) e `2026-03-09|Runway|Runway Characters` ("primeiro agente de vídeo da Runway", primeiro da empresa, não do mercado) — não têm fonte independente no lote e ficaram F3.

## 6. Categoria

Continuam no bloco de ferramentas, por decisão do lote, produtos que a tabela do CRITERIO poderia classificar como `outros` ou mídia: `2026-10-13|Physical Intelligence|Pi API` e `2026-01-21|World Labs|World API` (robótica/world models), `2025-11-05|Edison Scientific|Kosmos`, `2025-08-26|Allen AI|Asta` e `2025-05-01|FutureHouse|FutureHouse Platform` (ciência), `2026-03-09|Runway|Runway Characters`, `2026-08-18|Stability AI|Stable Audio 3.0 para DAW`, `2026-04-29|ElevenLabs|ElevenMusic`, `2025-09-25|Suno|Suno Studio` e `2026-09-17|Pika|New Pika` (mídia). A categoria não muda as decisões F acima.

## Mudanças da v1

- `2025-01-23|OpenAI|Operator`: publicado (F4) → secundario (F3)
- `2025-01-23|Perplexity|Perplexity Assistant`: publicado (F4) → secundario (F3)
- `2025-02-25|Google|Gemini Code Assist for individuals`: secundario (F3) → descartado (I2)
- `2025-02-25|Replit|Replit Agent v2`: secundario (F3) → publicado (F2)
- `2025-04-03|Cognition|Devin 2.0`: secundario (F3) → publicado (F2)
- `2025-04-07|Sakana AI|The AI Scientist-v2`: secundario (F3) → publicado (F2)
- `2025-04-16|JetBrains|Junie`: publicado (F4) → secundario (F3)
- `2025-04-24|Lovable|Lovable 2.0`: secundario (F3) → publicado (F2)
- `2025-04-29|Meta|Meta AI app`: publicado (F4) → secundario (F3)
- `2025-05-01|Google|AI Mode na Busca Google`: secundario (F3) → descartado (I2)
- `2025-05-12|Manus|Manus`: publicado (F4) → secundario (F3)
- `2025-05-14|Anomaly|OpenCode`: publicado (F4) → secundario (F3)
- `2025-09-10|Replit|Agent 3`: secundario (F3) → publicado (F2)
- `2025-09-18|Notion|Notion Agent`: publicado (F4) → secundario (F3)
- `2025-09-25|OpenAI|ChatGPT Pulse`: descartado (I2) → publicado (F1)
- `2025-09-25|Suno|Suno Studio`: publicado (F4) → secundario (F3)
- `2025-10-21|Moonshot AI|Kimi CLI`: publicado (F4) → secundario (F3)
- `2026-03-09|Runway|Runway Characters`: publicado (F4) → secundario (F3)
- `2026-03-13|Replit|Replit Agent 4`: secundario (F3) → publicado (F2)
- `2026-04-29|Zed|Zed 1.0`: publicado (F2) → secundario (F3)
- `2026-08-30|OpenClaw|OpenClaw 2.0`: publicado (F2) → secundario (F3)
- `2026-10-01|Earendil|Pi 1.0`: publicado (F2) → secundario (F3)
- `2026-10-05|Cohere|North 2`: publicado (F2) → secundario (F3)
- `2026-11-03|Amazon|Kiro CLI 3.0`: secundario (F3) → publicado (F2)

As quedas de `2026-10-05|Cohere|North 2`, `2026-10-01|Earendil|Pi 1.0`, `2026-04-29|Zed|Zed 1.0` e `2026-08-30|OpenClaw|OpenClaw 2.0` são a outra face da F2: a empresa tem 2 linhas, então a versão principal não é marco, mesmo com 2 a 2153 pontos no HN.

### Mudanças de regra sem mudança de decisão

- `2025-07-17|OpenAI|ChatGPT agent` e `2025-02-02|OpenAI|Deep research` continuam publicados, mas passam de F1 "novo" para F1 "recurso" (exceção da I2).
- As versões principais que já eram marcos — `2025-10-31|Anomaly|OpenCode 1.0`, `2026-07-10|Anomaly|OpenCode 2.0`, `2025-09-29|Anthropic|Claude Code 2.0`, `2025-10-29|Cursor|Cursor 2.0`, `2026-04-02|Cursor|Cursor 3`, `2026-09-28|Manus|Manus 2.0`, `2026-08-13|Suno|Studio 2.0`, `2026-05-19|Google|Antigravity 2.0`, `2026-01-27|Mistral|Mistral Vibe 2.0` e `2026-09-11|Sakana AI|Fugu Ultra v2.0` — agora se apoiam na trilha de ferramentas da empresa, não no nível da versão anterior.
