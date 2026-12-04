/* Revisão da régua (2026-12-04-regras-2). GERADO por automation/revisao/gerar.mjs a partir de
   automation/revisao/2026-12-04-regras-2.json: edite o JSON e gere de novo, não este arquivo.

   Uso, no editor do Apps Script:
   1) revisaoReguaEnsaio(): não muda nada; escreve na aba "Revisao" o que seria feito.
   2) revisaoReguaAplicar(): aplica as mudanças em Lancamentos e insere os novos
      (direto em Lancamentos se "direto", senão em Pendentes para a PWA).
   O relógio do radar chama revisaoNoRelogio_(), que aplica cada revisão uma única
   vez (marca REVISAO_APLICADA nas Script Properties) sem ninguém abrir o editor.
   Cada mudança só vale se a linha (data|empresa|modelo) existir uma única vez e o valor
   de partida ("de") ainda for o esperado; senão é pulada e registrada. Pendente cuja
   chave já existe em Lancamentos ou Pendentes também é pulado. Rodar duas vezes é seguro. */

var REVISAO_REGUA = {
 "id": "2026-12-04-regras-2",
 "direto": true,
 "mudancas": [
  {
   "grupo": "D",
   "data": "2025-07-21",
   "empresa": "Alibaba",
   "modelo": "Qwen3-2507",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N7: o Qwen3-235B-A22B-Thinking-2507 (25/7) bateu o recorde dos abertos na ECI: 143,3 contra 141,2 do Kimi K2."
  },
  {
   "grupo": "D",
   "data": "2025-09-24",
   "empresa": "Alibaba",
   "modelo": "Qwen3-Max",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: (N1/N2 examinadas) nível superior que chegou depois, mas não superou o melhor da Alibaba no ECI (142,5 contra 143,3 do Qwen3-235B-Thinking-2507)."
  },
  {
   "grupo": "D",
   "data": "2026-04-17",
   "empresa": "Alibaba",
   "modelo": "Qwen3.6",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N6: primeira liberação aberta da versão 3.6 (o Plus e o Max são fechados)."
  },
  {
   "grupo": "D",
   "data": "2026-06-01",
   "empresa": "Alibaba",
   "modelo": "Qwen3.7-Plus",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 3.7, chegou depois."
  },
  {
   "grupo": "D",
   "data": "2026-08-14",
   "empresa": "Alibaba",
   "modelo": "Qwen3.8-27B",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N6: tamanho menor da mesma geração aberta 3.8."
  },
  {
   "grupo": "D",
   "data": "2026-08-26",
   "empresa": "Alibaba",
   "modelo": "Qwen3.8-Flash-Next",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 3.8."
  },
  {
   "grupo": "D",
   "data": "2026-11-11",
   "empresa": "Alibaba",
   "modelo": "Qwen4-Max (Preview)",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N4: prévia do Qwen4-Max, que abriu 5 dias depois."
  },
  {
   "grupo": "D",
   "data": "2025-10-15",
   "empresa": "Anthropic",
   "modelo": "Claude Haiku 4.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 4.5."
  },
  {
   "grupo": "D",
   "data": "2026-02-17",
   "empresa": "Anthropic",
   "modelo": "Claude Sonnet 4.6",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 4.6."
  },
  {
   "grupo": "D",
   "data": "2026-06-30",
   "empresa": "Anthropic",
   "modelo": "Claude Sonnet 5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 5."
  },
  {
   "grupo": "D",
   "data": "2026-09-28",
   "empresa": "Anthropic",
   "modelo": "Claude Sonnet 5.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 5.5."
  },
  {
   "grupo": "D",
   "data": "2026-10-07",
   "empresa": "Anthropic",
   "modelo": "Claude Haiku 5.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 5.5."
  },
  {
   "grupo": "D",
   "data": "2025-08-20",
   "empresa": "ByteDance",
   "modelo": "Seed-OSS-36B",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N6: primeiro modelo de linguagem aberto da ByteDance Seed."
  },
  {
   "grupo": "D",
   "data": "2025-05-28",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-R1-0528",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N7: recorde dos modelos abertos na ECI: 140,7 contra 138,6 do DeepSeek-R1."
  },
  {
   "grupo": "D",
   "data": "2025-09-29",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V3.2-Exp",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N1: primeira liberação pública da versão 3.2 (chat, API e pesos); também recorde dos abertos na ECI (144,4 contra 143,3)."
  },
  {
   "grupo": "D",
   "data": "2026-07-31",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V4-Flash-0731",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N4: atualização datada."
  },
  {
   "grupo": "D",
   "data": "2026-08-13",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V4-Pro-0813",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N4: atualização datada."
  },
  {
   "grupo": "D",
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "MedGemma",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5: variante médica do Gemma 3 (N8 examinada: não é o primeiro modelo aberto de saúde no mercado)."
  },
  {
   "grupo": "D",
   "data": "2025-12-17",
   "empresa": "Google",
   "modelo": "Gemini 3 Flash",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 3 (152,3 contra 153,0 do 3 Pro)."
  },
  {
   "grupo": "D",
   "data": "2026-06-10",
   "empresa": "Google",
   "modelo": "DiffusionGemma",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5: variante de arquitetura (difusão) do Gemma (N8 examinada: o LLaDA, aberto e por difusão, saiu antes, em fev. 2025)."
  },
  {
   "grupo": "D",
   "data": "2026-09-30",
   "empresa": "Google",
   "modelo": "Gemini 4 Argon",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: (N1 examinada) a versão 4 abriu ao público com o Argon (13/10); o Carbon, acima dele, abriu 28 dias depois: o marco da versão é o Carbon."
  },
  {
   "grupo": "D",
   "data": "2026-11-12",
   "empresa": "Google",
   "modelo": "Gemini 4 Hydrogen",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível rápido da versão 4, sem ganho sobre o melhor do Google (166,3 contra 168,9)."
  },
  {
   "grupo": "D",
   "data": "2026-08-10",
   "empresa": "Meta",
   "modelo": "Muse Glimmer",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N6: modelo aberto menor da família Muse (30B); o principal aberto é o Muse Spark Open."
  },
  {
   "grupo": "D",
   "data": "2026-10-12",
   "empresa": "Meta",
   "modelo": "Muse Wonder Full",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5: variante de maior esforço do mesmo anúncio, só para assinantes do Muse Code; sem medição própria."
  },
  {
   "grupo": "D",
   "data": "2026-10-12",
   "empresa": "Meta",
   "modelo": "Muse Wonder",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N2: nível acima do Spark, acesso por API; superou o melhor da Meta por 3,6 pontos (161,7 contra 158,1)."
  },
  {
   "grupo": "D",
   "data": "2026-11-09",
   "empresa": "Meta",
   "modelo": "Muse Ember",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: sem ganho sobre o melhor da Meta (158,1 contra 161,7)."
  },
  {
   "grupo": "D",
   "data": "2025-04-16",
   "empresa": "OpenAI",
   "modelo": "o4-mini",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N1: versão o4, que só saiu como mini; é versão diferente do o3, lançado no mesmo dia (N1 vale por versão, não por anúncio)."
  },
  {
   "grupo": "D",
   "data": "2025-09-15",
   "empresa": "OpenAI",
   "modelo": "GPT-5-Codex",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5: variante de código."
  },
  {
   "grupo": "D",
   "data": "2025-11-13",
   "empresa": "OpenAI",
   "modelo": "GPT-5.1-Codex",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5: variante de código."
  },
  {
   "grupo": "D",
   "data": "2025-11-19",
   "empresa": "OpenAI",
   "modelo": "GPT-5.1-Codex-Max",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5: variante de código."
  },
  {
   "grupo": "D",
   "data": "2025-12-11",
   "empresa": "OpenAI",
   "modelo": "GPT-5.2 Pro",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5: modo de mais computação do GPT-5.2 (recorde geral da ECI, mas modo de mais computação não entra pela N7)."
  },
  {
   "grupo": "D",
   "data": "2025-12-18",
   "empresa": "OpenAI",
   "modelo": "GPT-5.2-Codex",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5: variante de código."
  },
  {
   "grupo": "D",
   "data": "2026-09-22",
   "empresa": "OpenAI",
   "modelo": "GPT-6 Sol",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 6 (163,5 contra 168,9 do Astra)."
  },
  {
   "grupo": "D",
   "data": "2026-10-26",
   "empresa": "OpenAI",
   "modelo": "GPT-6.1 Terra",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível da versão 6.1 sem ganho sobre o 6.1 Sol (167,1 contra 168,3)."
  },
  {
   "grupo": "D",
   "data": "2026-07-06",
   "empresa": "Tencent",
   "modelo": "Hunyuan Hy3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N1: versão Hy3."
  },
  {
   "grupo": "D",
   "data": "2026-08-26",
   "empresa": "Zhipu AI",
   "modelo": "GLM-5.3-Flash",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: nível menor da versão 5.3."
  },
  {
   "grupo": "E",
   "data": "2025-04-24",
   "empresa": "Adobe",
   "modelo": "Firefly Boards",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Tela colaborativa dentro do Firefly em beta, sem post de 500+ no HN; recurso do produto, I2."
  },
  {
   "grupo": "E",
   "data": "2026-03-19",
   "empresa": "Adobe",
   "modelo": "Firefly custom models",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Treino de modelo próprio dentro do Firefly em beta, sem post de 500+ no HN; recurso do produto, I2."
  },
  {
   "grupo": "E",
   "data": "2026-11-10",
   "empresa": "Adobe",
   "modelo": "Firefly AI Assistant",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Assistente dentro do Firefly em beta, sem post de 500+ no HN; modo do produto, I2."
  },
  {
   "grupo": "E",
   "data": "2026-11-10",
   "empresa": "Adobe",
   "modelo": "Firefly Design",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Espaço de edição dentro do Firefly em beta, sem post de 500+ no HN; recurso do produto, I2."
  },
  {
   "grupo": "E",
   "data": "2026-11-10",
   "empresa": "Adobe",
   "modelo": "Firefly Graph",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Fluxos de trabalho dentro do Firefly em beta, sem post de 500+ no HN; recurso do produto, I2."
  },
  {
   "grupo": "E",
   "data": "2026-11-11",
   "empresa": "Alibaba",
   "modelo": "Qwen Code 1.0 Preview",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Prévia pública da versão 1.0 (0.x → 1.0) do Qwen Code, que já está na régua (2025-07-22); prévia pública abre a versão; F2."
  },
  {
   "grupo": "E",
   "data": "2025-08-26",
   "empresa": "Allen AI",
   "modelo": "Asta",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente de pesquisa novo, 3 pts no HN (id 45052832); Allen AI com 2 linhas (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2025-07-14",
   "empresa": "Amazon",
   "modelo": "Kiro",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 1063 pts no HN: 'Kiro: A new agentic IDE' (id 44560662), dentro da janela; F1."
  },
  {
   "grupo": "E",
   "data": "2025-03-06",
   "empresa": "Amazon",
   "modelo": "Amazon Q Developer CLI agent",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo agente acrescentado ao Amazon Q Developer CLI existente, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2025-10-09",
   "empresa": "Amazon",
   "modelo": "Amazon Quick Suite",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Ambiente novo, mas 3 pts no HN (id 45530980); sem F4; F3."
  },
  {
   "grupo": "E",
   "data": "2025-10-13",
   "empresa": "Amazon",
   "modelo": "Amazon Bedrock AgentCore",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Plataforma nova, sem post de 500+ no HN; sem F4; F3."
  },
  {
   "grupo": "E",
   "data": "2025-12-02",
   "empresa": "Amazon",
   "modelo": "Kiro autonomous agent",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Agente assíncrono dentro do Kiro, sem post de 500+ no HN (2 pts, id 46125570); recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2026-02-04",
   "empresa": "Amazon",
   "modelo": "Alexa+",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Assistente novo aberto ao público, mas 2 pts no HN (id 46897093); sem F4; F3."
  },
  {
   "grupo": "E",
   "data": "2026-04-28",
   "empresa": "Amazon",
   "modelo": "Amazon Quick",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: App desktop que substitui o Quick Suite, 2 pts no HN (id 47944871); sem F4; F3."
  },
  {
   "grupo": "E",
   "data": "2026-06-15",
   "empresa": "Amazon",
   "modelo": "Agentes SRE personalizados no AWS DevOps Agent",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Agentes personalizados dentro do AWS DevOps Agent, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2026-06-17",
   "empresa": "Amazon",
   "modelo": "AgentCore harness",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Harness gerenciado dentro do AgentCore, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2026-06-17",
   "empresa": "Amazon",
   "modelo": "Threat modeling no AWS Security Agent",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modelagem de ameaças dentro do AWS Security Agent, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2026-06-17",
   "empresa": "Amazon",
   "modelo": "Agentes autônomos no Amazon Quick",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Agentes autônomos dentro do Amazon Quick, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2026-11-03",
   "empresa": "Amazon",
   "modelo": "Kiro CLI 3.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão principal 3.0 (2.x → 3.0) do Kiro CLI; Amazon com trilha (19 linhas); F2."
  },
  {
   "grupo": "E",
   "data": "2025-05-14",
   "empresa": "Anomaly",
   "modelo": "OpenCode",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente de terminal novo, 3 pts no HN (id 43988566); F4(b) não existe mais e não é primeiro de tipo no mercado; F3."
  },
  {
   "grupo": "E",
   "data": "2026-07-10",
   "empresa": "Anomaly",
   "modelo": "OpenCode 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão principal 2.0 (1.x → 2.0) do OpenCode; Anomaly com trilha (3 linhas); F2."
  },
  {
   "grupo": "E",
   "data": "2025-10-31",
   "empresa": "Anomaly",
   "modelo": "OpenCode 1.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão principal 1.0 (0.x → 1.0) do OpenCode; Anomaly com trilha (3 linhas); F2."
  },
  {
   "grupo": "E",
   "data": "2026-06-30",
   "empresa": "Anthropic",
   "modelo": "Claude Science",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 564 pts no HN: 'Claude Science' (id 48735770), dentro da janela; F1."
  },
  {
   "grupo": "E",
   "data": "2025-04-15",
   "empresa": "Anthropic",
   "modelo": "Research no Claude",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo de pesquisa dentro do Claude, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2025-06-25",
   "empresa": "Anthropic",
   "modelo": "Artifacts com aplicativos de IA",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Aplicativos dentro do Artifacts/Claude, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2025-09-29",
   "empresa": "Anthropic",
   "modelo": "Claude Code 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão principal 2.0 (1.x → 2.0) do Claude Code; Anthropic com trilha (23 linhas); F2."
  },
  {
   "grupo": "E",
   "data": "2025-10-16",
   "empresa": "Anthropic",
   "modelo": "Agent Skills",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 816 pts no Hacker News ('Claude Skills', id 45607117); recurso com o sinal da F1 entra como marco. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-10-20",
   "empresa": "Anthropic",
   "modelo": "Claude Code on the web",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 578 pts no Hacker News ('Claude Code on the web', id 45647166); F1 vale também para cliente novo. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-04-14",
   "empresa": "Anthropic",
   "modelo": "Claude Code desktop redesenhado",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Redesenho do app desktop do Claude Code, sem post de 500+ no HN; I2 (redesenho)."
  },
  {
   "grupo": "E",
   "data": "2026-04-17",
   "empresa": "Anthropic",
   "modelo": "Claude Design",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 1235 pts no HN: 'Claude Design' (id 47806725); produto novo do Anthropic Labs; F1."
  },
  {
   "grupo": "E",
   "data": "2026-05-07",
   "empresa": "Anthropic",
   "modelo": "Claude for Excel, PowerPoint e Word",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Saída do beta e ampliação de acesso dos suplementos; I2."
  },
  {
   "grupo": "E",
   "data": "2026-08-26",
   "empresa": "Anthropic",
   "modelo": "Claude in Chrome",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Extensão saiu do beta e foi ampliada a todos os planos pagos; I2 (ampliação de acesso)."
  },
  {
   "grupo": "E",
   "data": "2026-09-16",
   "empresa": "Anthropic",
   "modelo": "Claude Docs e Claude Slides",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Novos tipos de artefato dentro do Claude, sem post de 500+ no HN; I2 (recurso)."
  },
  {
   "grupo": "E",
   "data": "2026-09-23",
   "empresa": "Anthropic",
   "modelo": "Claude Code cloud sessions",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Sessões em nuvem do Claude Code saíram da prévia; ampliação de acesso do 'on the web'; I2."
  },
  {
   "grupo": "E",
   "data": "2025-04-25",
   "empresa": "Baidu",
   "modelo": "Xinxiang (心响)",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: App novo, sem post de 500+ no HN; Baidu com 2 linhas (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2026-03-22",
   "empresa": "Baidu",
   "modelo": "DuMate",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo, sem post de 500+ no HN; Baidu com 2 linhas (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2025-04-03",
   "empresa": "Cognition",
   "modelo": "Devin 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: versão inteira nova pelo nome (Devin 2.0); o número ≥ 2 mostra que houve versão anterior; F2."
  },
  {
   "grupo": "E",
   "data": "2025-08-06",
   "empresa": "Cohere",
   "modelo": "North",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Plataforma nova, mas os posts do HN são sobre a Coreia do Norte; Cohere com 2 linhas (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2026-10-05",
   "empresa": "Cohere",
   "modelo": "North 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão inteira nova (1 → 2) do North, que já está na régua (2025-08-06); F2."
  },
  {
   "grupo": "E",
   "data": "2025-10-29",
   "empresa": "Cursor",
   "modelo": "Cursor 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão principal 2.0 (1.x → 2.0) do Cursor; Cursor com trilha (7 linhas); F2."
  },
  {
   "grupo": "E",
   "data": "2026-08-13",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek Harness",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 747 pts no HN: 'DeepSeek Harness developer preview' (id 49285244); F1."
  },
  {
   "grupo": "E",
   "data": "2025-11-25",
   "empresa": "Earendil",
   "modelo": "Pi",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo, mas os posts de 293/170/89 pts são sobre Raspberry Pi; Earendil com 2 linhas (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2026-10-01",
   "empresa": "Earendil",
   "modelo": "Pi 1.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão inteira nova (0.x → 1.0) do Pi, que já está na régua (2025-11-25); F2."
  },
  {
   "grupo": "E",
   "data": "2025-11-05",
   "empresa": "Edison Scientific",
   "modelo": "Kosmos",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo, 60 pts no HN (id 45823358); Edison com 1 linha (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2025-05-01",
   "empresa": "FutureHouse",
   "modelo": "FutureHouse Platform",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Plataforma nova, 2 pts no HN (id 43859193); FutureHouse com 1 linha (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Jules",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 534 pts no HN: 'Jules: An asynchronous coding agent' (id 44034918); F1."
  },
  {
   "grupo": "E",
   "data": "2025-02-25",
   "empresa": "Google",
   "modelo": "Gemini Code Assist for individuals",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Edição gratuita/novo plano do Gemini Code Assist, sem post de 500+ no HN; I2 (novo plano)."
  },
  {
   "grupo": "E",
   "data": "2025-03-18",
   "empresa": "Google",
   "modelo": "Canvas no Gemini",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Espaço de edição dentro do Gemini, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2025-04-09",
   "empresa": "Google",
   "modelo": "Firebase Studio",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Rebrand do Project IDX com agente; 296 pts no HN (id 43635783), abaixo de 500; F3."
  },
  {
   "grupo": "E",
   "data": "2025-04-15",
   "empresa": "Google",
   "modelo": "Whisk Animate",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Animação dentro do Whisk para assinantes, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2025-05-01",
   "empresa": "Google",
   "modelo": "AI Mode na Busca Google",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo de busca dentro da Busca Google, sem post de 500+ no HN; I2 (modo em produto existente)."
  },
  {
   "grupo": "E",
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Project Mariner",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente de navegador novo, mas 12 pts no HN (id 44045952); sem F4; F3."
  },
  {
   "grupo": "E",
   "data": "2025-07-29",
   "empresa": "Google",
   "modelo": "Video Overviews do NotebookLM",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Slides narrados dentro do NotebookLM, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-10-26",
   "empresa": "Google",
   "modelo": "Build no Google AI Studio (vibe coding)",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Atualização do Build dentro do AI Studio, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2025-11-13",
   "empresa": "Google",
   "modelo": "Deep Research no NotebookLM",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Pesquisa profunda dentro do NotebookLM, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-01-28",
   "empresa": "Google",
   "modelo": "Gemini in Chrome com auto browse",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Atualização do Gemini no Chrome com auto browse, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-03-04",
   "empresa": "Google",
   "modelo": "Cinematic Video Overviews do NotebookLM",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Novo formato de vídeo dentro do NotebookLM, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-03-18",
   "empresa": "Google",
   "modelo": "Stitch (vibe design)",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Reformulação do Stitch em canvas, sem post de 500+ no HN; I2 (redesenho)."
  },
  {
   "grupo": "E",
   "data": "2026-03-18",
   "empresa": "Google",
   "modelo": "Google AI Studio Build full-stack",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Atualização do Build do AI Studio, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-04-08",
   "empresa": "Google",
   "modelo": "Notebooks no Gemini",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Cadernos dentro do app Gemini, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-05-19",
   "empresa": "Google",
   "modelo": "Pomelli Agent",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Agente acrescentado ao Pomelli, sem post de 500+ no HN; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2026-04-28",
   "empresa": "IBM",
   "modelo": "IBM Bob",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo, 4 pts no HN (id 47935450); IBM com 1 linha (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2025-04-16",
   "empresa": "JetBrains",
   "modelo": "Junie",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo nos IDEs da JetBrains, 5 pts no HN (id 43714803); F4(b) não existe mais e não é primeiro de tipo no mercado; F3."
  },
  {
   "grupo": "E",
   "data": "2026-03-09",
   "empresa": "JetBrains",
   "modelo": "JetBrains Air",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Ambiente novo em prévia pública, 26 pts no HN (id 47310076); sem F4; F3."
  },
  {
   "grupo": "E",
   "data": "2025-04-24",
   "empresa": "Lovable",
   "modelo": "Lovable 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: versão inteira nova pelo nome (Lovable 2.0); o número ≥ 2 mostra que houve versão anterior; F2."
  },
  {
   "grupo": "E",
   "data": "2025-06-30",
   "empresa": "Lovable",
   "modelo": "Agent Mode (Beta)",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo agente dentro do Lovable, sem post de 500+ no HN sobre ele (os 93 pts são sobre o Copilot); I2."
  },
  {
   "grupo": "E",
   "data": "2025-06-04",
   "empresa": "Luma",
   "modelo": "Modify Video",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Edição de vídeo dentro do Dream Machine, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-06-16",
   "empresa": "Luma",
   "modelo": "Luma Skills",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Fluxos reutilizáveis dentro do Luma Agents, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-08-11",
   "empresa": "Luma",
   "modelo": "Luma Scenes",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Editor dentro do app do Luma, sem endereço, app ou API próprios e sem post de 500+ no HN; recurso. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-05-12",
   "empresa": "Manus",
   "modelo": "Manus",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente autônomo novo, sem post de 500+ no HN sobre o lançamento (os 5 pts são sobre a revisão do investimento da Benchmark); F4(b) não existe mais; F3."
  },
  {
   "grupo": "E",
   "data": "2025-04-29",
   "empresa": "Meta",
   "modelo": "Meta AI app",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Aplicativo cliente do assistente Meta AI, 98 pts no HN (id 43833783); F4(b) não existe mais; F3."
  },
  {
   "grupo": "E",
   "data": "2025-06-11",
   "empresa": "Meta",
   "modelo": "Edição de vídeo com Meta AI",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Transformações de vídeo dentro do app Meta AI, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-09-25",
   "empresa": "Meta",
   "modelo": "Vibes",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Feed de vídeos dentro do Meta AI, sem post de 500+ no HN sobre ele; I2."
  },
  {
   "grupo": "E",
   "data": "2025-02-06",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot agent mode",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo agente dentro do Copilot no VS Code, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-04-04",
   "empresa": "Microsoft",
   "modelo": "Copilot Search no Bing",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Busca com IA dentro do Bing, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-04-23",
   "empresa": "Microsoft",
   "modelo": "Analyst",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Agente dentro do Microsoft 365 Copilot (Frontier), sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-04-23",
   "empresa": "Microsoft",
   "modelo": "Researcher",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Agente dentro do Microsoft 365 Copilot (Frontier), sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-06-02",
   "empresa": "Microsoft",
   "modelo": "Bing Video Creator",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Geração de vídeo dentro do app Bing, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-06-13",
   "empresa": "Microsoft",
   "modelo": "Agente de Configurações do Windows",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Agente dentro do Windows Insider, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-07-28",
   "empresa": "Microsoft",
   "modelo": "Copilot Mode no Edge",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo dentro do Edge, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-10-28",
   "empresa": "Microsoft",
   "modelo": "App Builder",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Criação de apps dentro do Agent Store do Copilot, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-10-28",
   "empresa": "Microsoft",
   "modelo": "Workflows",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Automações dentro do Microsoft 365 Copilot, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-06-16",
   "empresa": "Microsoft",
   "modelo": "Copilot Cowork",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo do Copilot para tarefas longas, sem post de 500+ no HN (8 pts, id 48565505); I2."
  },
  {
   "grupo": "E",
   "data": "2026-11-17",
   "empresa": "Microsoft",
   "modelo": "Novo Copilot (Home, Code e Autopilot)",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Experiência unificada e redesenho do Copilot, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-06-19",
   "empresa": "MiniMax",
   "modelo": "MiniMax Agent",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo, sem post de 500+ no HN; MiniMax com 2 linhas (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2025-07-17",
   "empresa": "Mistral",
   "modelo": "Le Chat – Deep Research",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 664 pts no Hacker News ('Mistral Releases Deep Research, Voice, Projects in Le Chat', id 44594156); recurso com o sinal da F1 entra como marco. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-01-27",
   "empresa": "Mistral",
   "modelo": "Mistral Vibe 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão principal 2.0 (1.x → 2.0) do Vibe CLI; Mistral com trilha (5 linhas); F2."
  },
  {
   "grupo": "E",
   "data": "2026-05-28",
   "empresa": "Mistral",
   "modelo": "Vibe",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Rebrand do Le Chat para Vibe; os posts de 553 e 215 pts são sobre 'vibe coding' em geral, não sobre o lançamento; F3."
  },
  {
   "grupo": "E",
   "data": "2025-07-17",
   "empresa": "Moonshot AI",
   "modelo": "Kimi Playground",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Atualização do playground da plataforma, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-06-06",
   "empresa": "Moonshot AI",
   "modelo": "Kimi Code",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Nova geração do kimi-cli sem número de versão; sem post de 500+ no HN; F3."
  },
  {
   "grupo": "E",
   "data": "2025-05-13",
   "empresa": "Notion",
   "modelo": "AI Meeting Notes",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Bloco de notas de reunião dentro do Notion, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-09-18",
   "empresa": "Notion",
   "modelo": "Notion Agent",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo do Notion 3.0, 3 pts no HN (id 45292976); F4(b) não existe mais; F3."
  },
  {
   "grupo": "E",
   "data": "2026-02-24",
   "empresa": "Notion",
   "modelo": "Notion Custom Agents",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Agentes personalizados dentro do Notion, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-10-19",
   "empresa": "Notion",
   "modelo": "Notion Agents (reconstruído)",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Reconstrução do harness dos agentes do Notion, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-02-25",
   "empresa": "Nous Research",
   "modelo": "Hermes Agent",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo, 4 pts no HN (id 47264225); Nous com 1 linha (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2025-07-30",
   "empresa": "Ollama",
   "modelo": "Ollama app",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 560 pts no Hacker News ('Ollama's new app', id 44739632); F1. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-01-23",
   "empresa": "Ollama",
   "modelo": "ollama launch",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Novo comando dentro do Ollama, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-02-02",
   "empresa": "OpenAI",
   "modelo": "Codex app",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 805 pts no Hacker News ('The Codex App', id 46859054); F1 vale também para cliente novo. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-01-23",
   "empresa": "OpenAI",
   "modelo": "Operator",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente de navegador novo, 436 pts no HN (id 42806301), abaixo de 500; F4(b) não existe mais; F3."
  },
  {
   "grupo": "E",
   "data": "2025-07-29",
   "empresa": "OpenAI",
   "modelo": "Study mode no ChatGPT",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 1130 pts no Hacker News ('Study mode', id 44725764); recurso com o sinal da F1 entra como marco. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-09-25",
   "empresa": "OpenAI",
   "modelo": "ChatGPT Pulse",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: Recurso/feed dentro do ChatGPT com 627 pts no HN sobre o lançamento (id 45375477); exceção da I2; F1."
  },
  {
   "grupo": "E",
   "data": "2025-11-24",
   "empresa": "OpenAI",
   "modelo": "Shopping research no ChatGPT",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo de compras dentro do ChatGPT, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-01-27",
   "empresa": "OpenAI",
   "modelo": "Prism",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 781 pts no HN: 'Prism' (id 46783752); workspace novo; F1."
  },
  {
   "grupo": "E",
   "data": "2026-04-22",
   "empresa": "OpenAI",
   "modelo": "Workspace agents",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Agentes compartilhados dentro do ChatGPT, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-07-09",
   "empresa": "OpenAI",
   "modelo": "ChatGPT desktop com navegador embutido",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Navegador embutido no app desktop, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-11-24",
   "empresa": "OpenClaw",
   "modelo": "OpenClaw",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo, sem post de 500+ no HN; OpenClaw com 2 linhas (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2025-01-23",
   "empresa": "Perplexity",
   "modelo": "Perplexity Assistant",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Assistente novo para Android, 3 pts no HN (id 42880982); F4(b) não existe mais; F3."
  },
  {
   "grupo": "E",
   "data": "2025-02-14",
   "empresa": "Perplexity",
   "modelo": "Deep Research",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente de pesquisa novo, 368 pts no HN (id 43061827); F3."
  },
  {
   "grupo": "E",
   "data": "2025-05-29",
   "empresa": "Perplexity",
   "modelo": "Perplexity Labs",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Ambiente novo, 4 pts no HN (id 44135497); F3."
  },
  {
   "grupo": "E",
   "data": "2025-07-09",
   "empresa": "Perplexity",
   "modelo": "Comet",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Navegador novo, 291 pts no HN (id 44510913); F3."
  },
  {
   "grupo": "E",
   "data": "2026-02-25",
   "empresa": "Perplexity",
   "modelo": "Perplexity Computer",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Produto novo, 11 pts no HN (id 47153775); F3."
  },
  {
   "grupo": "E",
   "data": "2026-06-11",
   "empresa": "Perplexity",
   "modelo": "Deep Research no Computer",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Integração do Deep Research ao Computer, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-09-17",
   "empresa": "Pika",
   "modelo": "New Pika",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Reformulação da plataforma Pika, sem post de 500+ no HN; I2 (redesenho)."
  },
  {
   "grupo": "E",
   "data": "2025-06-21",
   "empresa": "Recraft",
   "modelo": "Natural Language Editing",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Edição por linguagem natural dentro do editor, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-12-08",
   "empresa": "Recraft",
   "modelo": "Agentic mode",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo agente dentro do Recraft, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-02-25",
   "empresa": "Replit",
   "modelo": "Replit Agent v2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: versão inteira nova pelo nome (Replit Agent 2); o número ≥ 2 mostra que houve versão anterior; F2."
  },
  {
   "grupo": "E",
   "data": "2025-09-10",
   "empresa": "Replit",
   "modelo": "Agent 3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão principal 3 (2 → 3) do Replit Agent; Replit com trilha (4 linhas); F2."
  },
  {
   "grupo": "E",
   "data": "2026-03-13",
   "empresa": "Replit",
   "modelo": "Replit Agent 4",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão principal 4 (3 → 4) do Replit Agent; Replit com trilha (4 linhas); F2."
  },
  {
   "grupo": "E",
   "data": "2025-10-24",
   "empresa": "Runway",
   "modelo": "Workflows",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Editor visual de fluxos dentro do Runway, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-03-09",
   "empresa": "Runway",
   "modelo": "Runway Characters",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: API de personagens de vídeo, sem post de 500+ no HN; F4 exige fonte independente para o 'primeiro do mercado', que não há; F3."
  },
  {
   "grupo": "E",
   "data": "2026-06-22",
   "empresa": "Sakana AI",
   "modelo": "Fugu Ultra",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Versão de topo do Fugu, 4 pts no HN (id 48630823); F3 (variante)."
  },
  {
   "grupo": "E",
   "data": "2025-04-07",
   "empresa": "Sakana AI",
   "modelo": "The AI Scientist-v2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: versão inteira nova pelo nome (The AI Scientist v2); o número ≥ 2 mostra que houve versão anterior; F2."
  },
  {
   "grupo": "E",
   "data": "2025-05-15",
   "empresa": "Sourcegraph",
   "modelo": "Amp",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Agente novo, 21 pts no HN (id 43996099); Sourcegraph com 2 linhas (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2026-05-27",
   "empresa": "Sourcegraph",
   "modelo": "Amp, Rebuilt",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Reconstrução do Amp sem número de versão; F3."
  },
  {
   "grupo": "E",
   "data": "2025-10-01",
   "empresa": "StackBlitz",
   "modelo": "Bolt v2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: versão inteira nova pelo nome (Bolt v2); o número ≥ 2 mostra que houve versão anterior; F2."
  },
  {
   "grupo": "E",
   "data": "2025-09-25",
   "empresa": "Suno",
   "modelo": "Suno Studio",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: DAW generativo novo, 208 pts no HN (id 45388822); F4 exige fonte independente para o 'primeiro do mercado' e só há a alegação da Suno; F3."
  },
  {
   "grupo": "E",
   "data": "2026-08-13",
   "empresa": "Suno",
   "modelo": "Studio 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão principal 2.0 (1 → 2) do Suno Studio; Suno com trilha (4 linhas); F2."
  },
  {
   "grupo": "E",
   "data": "2026-11-17",
   "empresa": "Suno",
   "modelo": "Visuals",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Clipes e capas dentro do app Suno, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2025-10-09",
   "empresa": "The Browser Company",
   "modelo": "Dia",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Navegador novo, sem post de 500+ no HN; Browser Company com 2 linhas (sem trilha); F3."
  },
  {
   "grupo": "E",
   "data": "2025-06-26",
   "empresa": "Udio",
   "modelo": "Sessions",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Editor de trechos dentro da Udio, sem post de 500+ no HN; I2."
  },
  {
   "grupo": "E",
   "data": "2026-02-10",
   "empresa": "Warp",
   "modelo": "Oz",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra F3, ferramenta sem sinal de marco: Plataforma nova, sem post de 500+ no HN sobre ela (os 56 pts são sobre o Dr. Oz); F3."
  },
  {
   "grupo": "E",
   "data": "2026-04-29",
   "empresa": "Zed",
   "modelo": "Zed 1.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra F2, versão inteira nova: Versão 1.0 do Zed, que teve versões 0.x públicas desde 2023 (fora da régua); 0.x → 1.0 é versão inteira nova; 2153 pts no Hacker News ('Zed 1.0', id 47949027); F2. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-02-12",
   "empresa": "Adobe",
   "modelo": "Firefly Video Model",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova (vídeo da Adobe); M2."
  },
  {
   "grupo": "E",
   "data": "2025-08-04",
   "empresa": "Alibaba",
   "modelo": "Qwen-Image",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova; M2."
  },
  {
   "grupo": "E",
   "data": "2025-07-28",
   "empresa": "Alibaba",
   "modelo": "Wan2.2",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (2.2); M2."
  },
  {
   "grupo": "E",
   "data": "2025-09-24",
   "empresa": "Alibaba",
   "modelo": "Wan2.5 Preview",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (2.5); M2."
  },
  {
   "grupo": "E",
   "data": "2026-04-03",
   "empresa": "Alibaba",
   "modelo": "Wan2.7",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (2.7); M2."
  },
  {
   "grupo": "E",
   "data": "2025-07-02",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Canvas (virtual try-on)",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Virtual try-on é um modo/recurso dentro do Nova Canvas, recebido sem instalar nada à parte; I2."
  },
  {
   "grupo": "E",
   "data": "2026-06-08",
   "empresa": "Apple",
   "modelo": "ADM 3 Cloud",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Terceira geração do ADM pelo nome oficial; o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-05-29",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.1 Kontext [max]",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova (Kontext); M2."
  },
  {
   "grupo": "E",
   "data": "2026-08-04",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX 3 Video",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: o número do nome é o da família (FLUX 3, em imagem), lançada antes em outro tipo; nesta mídia é série nova; M2."
  },
  {
   "grupo": "E",
   "data": "2025-04-16",
   "empresa": "ByteDance",
   "modelo": "Seedream 3.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Seedream 3.0); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-09-09",
   "empresa": "ByteDance",
   "modelo": "Seedream 4.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Seedream 4.0); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-06-11",
   "empresa": "ByteDance",
   "modelo": "Seedance 1.0",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova; M2."
  },
  {
   "grupo": "E",
   "data": "2026-02-12",
   "empresa": "ByteDance",
   "modelo": "Seedance 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Seedance 2.0); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-08-26",
   "empresa": "Google",
   "modelo": "Gemini 2.5 Flash Image (Nano Banana)",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (2.5) da linha de imagem do Gemini, depois do 2.0 Flash; M2."
  },
  {
   "grupo": "E",
   "data": "2026-02-26",
   "empresa": "Google",
   "modelo": "Nano Banana 2",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: O nome técnico oficial é Gemini 3.1 Flash Image; a geração 3 de imagem abriu com o Gemini 3 Pro Image (Nano Banana Pro, 20/11/2025); decimal; M2. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-10-15",
   "empresa": "Google",
   "modelo": "Veo 3.1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (3.1); M2."
  },
  {
   "grupo": "E",
   "data": "2026-05-19",
   "empresa": "Google",
   "modelo": "Gemini Omni Flash",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova (Gemini Omni); M2."
  },
  {
   "grupo": "E",
   "data": "2026-06-23",
   "empresa": "Krea",
   "modelo": "Krea 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Krea 2; o Krea 1 é o FLUX.1 Krea [dev]); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2026-10-15",
   "empresa": "Krea",
   "modelo": "Krea 3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Krea 3); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-08-27",
   "empresa": "Krea",
   "modelo": "Realtime Video",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Geração em tempo real é um modo/recurso dentro da ferramenta de vídeo da Krea, sem produto à parte; I2."
  },
  {
   "grupo": "E",
   "data": "2025-04-15",
   "empresa": "Kuaishou",
   "modelo": "Kolors 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Kolors 2.0); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2026-11-17",
   "empresa": "Kuaishou",
   "modelo": "Kling Image 4.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Kling Image 4.0); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-12-01",
   "empresa": "Kuaishou",
   "modelo": "Kling O1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: M3 negada: o Wan2.1-VACE (maio de 2025) já unia geração e edição de vídeo com texto, imagem e vídeo; série nova é M2. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-12-03",
   "empresa": "Kuaishou",
   "modelo": "Kling Video 2.6",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (2.6); M2."
  },
  {
   "grupo": "E",
   "data": "2026-03-23",
   "empresa": "Luma",
   "modelo": "Uni-1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova; M2."
  },
  {
   "grupo": "E",
   "data": "2026-06-09",
   "empresa": "Luma",
   "modelo": "Ray3.2",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (3.2); M2."
  },
  {
   "grupo": "E",
   "data": "2026-11-05",
   "empresa": "Meta",
   "modelo": "Muse Realtime Avatar",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Avatar que reage à fala é um modo/recurso dentro do aplicativo Muse, sem produto à parte; I2."
  },
  {
   "grupo": "E",
   "data": "2026-04-02",
   "empresa": "Microsoft",
   "modelo": "MAI-Image-2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (MAI-Image-2); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2026-11-17",
   "empresa": "Microsoft",
   "modelo": "MAI Image 2.7",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (2.7); M2."
  },
  {
   "grupo": "E",
   "data": "2025-11-04",
   "empresa": "Microsoft",
   "modelo": "MAI-Image-1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova; M2."
  },
  {
   "grupo": "E",
   "data": "2025-06-18",
   "empresa": "Midjourney",
   "modelo": "V1 Video Model",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova; M2."
  },
  {
   "grupo": "E",
   "data": "2026-07-31",
   "empresa": "MiniMax",
   "modelo": "MiniMax H3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (H3, depois do Hailuo 2.3); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-06-18",
   "empresa": "MiniMax",
   "modelo": "MiniMax Hailuo 02",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Hailuo 02); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-07-08",
   "empresa": "Moonvalley",
   "modelo": "Marey",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeiro modelo da série Marey, sem número de versão; série nova é M2. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-03-25",
   "empresa": "OpenAI",
   "modelo": "4o Image Generation",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova (geração de imagens do GPT-4o); M2."
  },
  {
   "grupo": "E",
   "data": "2025-12-16",
   "empresa": "OpenAI",
   "modelo": "GPT Image 1.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (1.5); M2."
  },
  {
   "grupo": "E",
   "data": "2026-02-17",
   "empresa": "Recraft",
   "modelo": "Recraft V4",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão inteira 4 da série Recraft pelo nome oficial (V3 é de 2024); M1. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-07-17",
   "empresa": "Runway",
   "modelo": "Act-Two",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Act-Two, depois do Act-One); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-07-31",
   "empresa": "Runway",
   "modelo": "Aleph",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova; M2."
  },
  {
   "grupo": "E",
   "data": "2025-12-11",
   "empresa": "Runway",
   "modelo": "Gen-4.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: versão decimal (4.5); M2."
  },
  {
   "grupo": "E",
   "data": "2025-04-21",
   "empresa": "Shengshu",
   "modelo": "Vidu Q1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: série nova (série Q, número 1); M2."
  },
  {
   "grupo": "E",
   "data": "2026-10-07",
   "empresa": "Shengshu",
   "modelo": "Vidu Q4 Preview",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Vidu Q4; prévia pública abre a versão); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2026-04-29",
   "empresa": "StepFun",
   "modelo": "Step Image Edit 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Step Image Edit 2, depois do Step1X-Edit); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-09-28",
   "empresa": "Tencent",
   "modelo": "HunyuanImage 3.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (HunyuanImage 3.0); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2026-11-02",
   "empresa": "Tencent",
   "modelo": "HunyuanVideo 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (HunyuanVideo 2.0); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-03-04",
   "empresa": "Zhipu AI",
   "modelo": "CogView-4",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (CogView-4); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2025-07-15",
   "empresa": "Zhipu AI",
   "modelo": "CogVideoX-3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (CogVideoX-3); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2026-06-09",
   "empresa": "Zhipu AI",
   "modelo": "SCAIL-2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (SCAIL-2); o número ≥ 2 mostra que houve versão anterior; M1."
  },
  {
   "grupo": "E",
   "data": "2026-07-14",
   "empresa": "Alibaba",
   "modelo": "Qwen-Audio-3.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Qwen-Audio 3.0, depois do Qwen2-Audio); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-04-07",
   "empresa": "Allen AI",
   "modelo": "WildDet3D",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modelo de detecção 3D; detecção é explicitamente não generativa na I2."
  },
  {
   "grupo": "E",
   "data": "2026-05-05",
   "empresa": "Allen AI",
   "modelo": "MolmoAct 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 2 da série MolmoAct (1 → 2): número inteiro novo e MolmoAct (1) na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-04-08",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Sonic",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Nova Sonic na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2025-10-15",
   "empresa": "ByteDance",
   "modelo": "Seed-TTS 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Seed-TTS 2.0); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-06-10",
   "empresa": "Cartesia",
   "modelo": "Ink-Whisper",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Versão do Whisper da OpenAI rearquitetada pela Cartesia; derivado de modelo de outra empresa por terceiro, I2."
  },
  {
   "grupo": "E",
   "data": "2026-05-04",
   "empresa": "Cartesia",
   "modelo": "Sonic 3.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Versão 3.5 da série Sonic (3.0 → 3.5): decimal; M2."
  },
  {
   "grupo": "E",
   "data": "2025-04-15",
   "empresa": "Deepgram",
   "modelo": "Aura-2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Aura-2); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-09-28",
   "empresa": "ElevenLabs",
   "modelo": "Eleven v4",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 4 da série Eleven (3 → 4): inteiro novo e Eleven v3 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-06-03",
   "empresa": "ElevenLabs",
   "modelo": "Eleven v3 (alpha)",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Eleven v3; prévia pública abre a versão); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-06-25",
   "empresa": "ElevenLabs",
   "modelo": "Voice Design v3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Voice Design v3); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-08-05",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Music",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Eleven Music na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2026-05-28",
   "empresa": "ElevenLabs",
   "modelo": "Dubbing v2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Dubbing v2); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-10-20",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Realtime v1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Eleven Realtime na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2026-11-10",
   "empresa": "ElevenLabs",
   "modelo": "Scribe v3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3 da série Scribe (v1 → v3, com a v2 Realtime na régua): inteiro novo; M1."
  },
  {
   "grupo": "E",
   "data": "2025-03-06",
   "empresa": "Google",
   "modelo": "Chirp 3: HD voices",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Primeira liberação da geração Chirp 3 (o Chirp 2 é de 2024); M1. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Lyria 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Lyria 2); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-02-18",
   "empresa": "Google",
   "modelo": "Lyria 3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3 da série Lyria (2 → 3): inteiro novo e Lyria 2 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-03-26",
   "empresa": "Google",
   "modelo": "Gemini 3.1 Flash Live",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3.1 da série Gemini Live (2.5 → 3.1): inteiro novo (2 → 3) e Gemini 2.5 Flash Native Audio na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-04-15",
   "empresa": "Google",
   "modelo": "Gemini 3.1 Flash TTS",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3.1 da série Gemini TTS (2.5 → 3.1): inteiro novo (2 → 3) e Gemini 2.5 Flash Preview TTS na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-12-02",
   "empresa": "Google",
   "modelo": "Gemini 4 Live",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 4 da série Gemini Live (3.8 → 4.0): inteiro novo e Gemini 3.8 Live na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-12-02",
   "empresa": "Google",
   "modelo": "CellGemma",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série CellGemma na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2026-07-30",
   "empresa": "Google",
   "modelo": "Gemini Robotics 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 2 da família Gemini Robotics (1.6 → 2.0): inteiro novo e Gemini Robotics-ER 1.5/1.6 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-03-25",
   "empresa": "Google",
   "modelo": "TxGemma",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série TxGemma na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2025-02-26",
   "empresa": "Hume AI",
   "modelo": "Octave",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Octave na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2025-10-01",
   "empresa": "Hume AI",
   "modelo": "EVI 4 mini",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (EVI 4, que só saiu como mini); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-03-10",
   "empresa": "Hume AI",
   "modelo": "TADA",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série TADA na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2025-04-16",
   "empresa": "IBM",
   "modelo": "Granite Speech 3.3",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Granite Speech na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2026-10-21",
   "empresa": "IBM",
   "modelo": "Granite Speech 5.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 5.0 da série Granite Speech (4.1 → 5.0): inteiro novo e 4.1 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-04-22",
   "empresa": "IBM",
   "modelo": "TerraMind",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: M3 negada: a fonte é o artigo dos próprios autores e o recorte é de domínio (observação da Terra); série nova é M2. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-02-06",
   "empresa": "Kyutai",
   "modelo": "Hibiki",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Hibiki na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2026-02-12",
   "empresa": "Kyutai",
   "modelo": "Hibiki-Zero",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Variante da série Hibiki (treino sem dados alinhados, 4 idiomas), sem número de versão; M2."
  },
  {
   "grupo": "E",
   "data": "2026-07-06",
   "empresa": "Kyutai",
   "modelo": "MIRA",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: M3 negada: o pioneirismo só vale num recorte que soma qualificadores (multijogador + jogável + aberto); série nova é M2. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-10-27",
   "empresa": "Liquid AI",
   "modelo": "LFM3-Audio-2B",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3 da série LFM-Audio (LFM2 → LFM3): inteiro novo e LFM2-Audio na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-11-05",
   "empresa": "Meta",
   "modelo": "Muse Realtime Voice",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modo de voz em tempo real dentro do app Muse, sem modelo ou API à parte; recurso, I2."
  },
  {
   "grupo": "E",
   "data": "2025-08-28",
   "empresa": "Microsoft",
   "modelo": "MAI-Voice-1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série MAI-Voice na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2026-06-02",
   "empresa": "Microsoft",
   "modelo": "MAI-Voice-2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 2 da série MAI-Voice (1 → 2): inteiro novo e MAI-Voice-1 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-02-19",
   "empresa": "Microsoft",
   "modelo": "Muse",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Muse na régua; série nova é M2 (o primeiro de mercado é alegação da própria Microsoft)."
  },
  {
   "grupo": "E",
   "data": "2026-08-07",
   "empresa": "MiniMax",
   "modelo": "MiniMax Music 3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3 da série Music (2.6 → 3.0): inteiro novo e Music-2.6 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-04-02",
   "empresa": "MiniMax",
   "modelo": "Speech-02",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 02 da série Speech da MiniMax; o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua (como o Hailuo 02); M1. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-10-29",
   "empresa": "MiniMax",
   "modelo": "Music-2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 2.0 da série Music (1.5 → 2.0): inteiro novo (1 → 2) e Music-1.5 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-10-20",
   "empresa": "Mistral",
   "modelo": "Voxtral 3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3 da série Voxtral (1 → 3): inteiro novo e Voxtral (1) na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-02-04",
   "empresa": "Mistral",
   "modelo": "Voxtral Transcribe 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 2 da série de transcrição Voxtral (Voxtral → Voxtral Transcribe 2): inteiro novo e a antecessora Voxtral está na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-12-01",
   "empresa": "Mistral",
   "modelo": "Voxtral Transcribe 3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3 da série Voxtral Transcribe (2 → 3): inteiro novo e a 2 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-05-01",
   "empresa": "NVIDIA",
   "modelo": "Parakeet TDT v2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Parakeet TDT v2); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-08-14",
   "empresa": "NVIDIA",
   "modelo": "Canary-1B-v2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Canary v2); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-08-14",
   "empresa": "NVIDIA",
   "modelo": "Parakeet TDT v3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3 da série Parakeet TDT (v2 → v3): inteiro novo e v2 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-01-15",
   "empresa": "NVIDIA",
   "modelo": "PersonaPlex 7B",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série PersonaPlex na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2026-08-03",
   "empresa": "NVIDIA",
   "modelo": "NemotronLabs VoiceChat 11B",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série NemotronLabs VoiceChat na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2025-01-06",
   "empresa": "NVIDIA",
   "modelo": "NVIDIA Cosmos",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Cosmos na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2025-03-18",
   "empresa": "NVIDIA",
   "modelo": "Isaac GR00T N1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Isaac GR00T na régua; série nova é M2 (o primeiro de mercado é alegação da própria NVIDIA)."
  },
  {
   "grupo": "E",
   "data": "2025-05-28",
   "empresa": "NVIDIA",
   "modelo": "Isaac GR00T N1.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Versão 1.5 da série Isaac GR00T (1.0 → 1.5): decimal; M2."
  },
  {
   "grupo": "E",
   "data": "2025-10-06",
   "empresa": "NVIDIA",
   "modelo": "Cosmos Predict2.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Versão 2.5 da série Cosmos Predict (2.0 → 2.5): decimal; M2."
  },
  {
   "grupo": "E",
   "data": "2025-10-06",
   "empresa": "NVIDIA",
   "modelo": "Cosmos Transfer2.5",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 2.5 da série Cosmos Transfer (Transfer1 → Transfer2.5): inteiro novo (1 → 2) e Transfer1 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-12-01",
   "empresa": "NVIDIA",
   "modelo": "NVIDIA DRIVE Alpamayo-R1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Alpamayo na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2025-12-15",
   "empresa": "NVIDIA",
   "modelo": "Isaac GR00T N1.6",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Versão 1.6 da série Isaac GR00T (1.5 → 1.6): decimal; M2."
  },
  {
   "grupo": "E",
   "data": "2026-01-05",
   "empresa": "NVIDIA",
   "modelo": "Alpamayo 1",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Mesmo lançamento do DRIVE Alpamayo-R1 (01/12/2025), renomeado no CES 2026; duplicata, I2."
  },
  {
   "grupo": "E",
   "data": "2026-01-05",
   "empresa": "NVIDIA",
   "modelo": "Cosmos Reason 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 2 da série Cosmos Reason (1 → 2): inteiro novo e Cosmos-Reason1 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-03-16",
   "empresa": "NVIDIA",
   "modelo": "Isaac GR00T N1.7",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Versão 1.7 da série Isaac GR00T (1.6 → 1.7): decimal; M2."
  },
  {
   "grupo": "E",
   "data": "2026-07-08",
   "empresa": "OpenAI",
   "modelo": "GPT-Live-1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série GPT-Live na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2026-05-07",
   "empresa": "OpenAI",
   "modelo": "GPT-Realtime-2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 2 da série GPT-Realtime (1 → 2): inteiro novo e gpt-realtime na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-02-04",
   "empresa": "Physical Intelligence",
   "modelo": "π₀",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série π na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2025-09-08",
   "empresa": "Physical Intelligence",
   "modelo": "π0.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Versão 0.5 da série π (0 → 0.5): decimal; M2."
  },
  {
   "grupo": "E",
   "data": "2026-04-16",
   "empresa": "Physical Intelligence",
   "modelo": "π0.7",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Versão 0.7 da série π (0.5 → 0.7): decimal; M2."
  },
  {
   "grupo": "E",
   "data": "2026-11-11",
   "empresa": "Runway",
   "modelo": "Praxis-1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Praxis na régua; série nova é M2 (o FLUX 3 Action veio antes, então não é M3)."
  },
  {
   "grupo": "E",
   "data": "2025-02-27",
   "empresa": "Sesame",
   "modelo": "Conversational Speech Model",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Conversational Speech Model na régua; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2026-05-20",
   "empresa": "Stability AI",
   "modelo": "Stable Audio 3.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3.0 da série Stable Audio (2.5 → 3.0): inteiro novo e 2.5 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-09-15",
   "empresa": "StepFun",
   "modelo": "StepAudio 3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3 da série Step-Audio (2 → 3): inteiro novo e Step-Audio 2 (mini) na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-05-01",
   "empresa": "Suno",
   "modelo": "v4.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: Primeira versão da série Suno na régua (4.5), sem versão anterior; série nova é M2."
  },
  {
   "grupo": "E",
   "data": "2025-10-21",
   "empresa": "Suno",
   "modelo": "v4.5-all",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Versão gratuita da 4.5 já na régua, oferecida no plano gratuito; ampliação de acesso/plano dentro do app, I2."
  },
  {
   "grupo": "E",
   "data": "2025-01-21",
   "empresa": "Tencent",
   "modelo": "Hunyuan3D 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Hunyuan3D 2.0); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-11-12",
   "empresa": "World Labs",
   "modelo": "Marble",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2, mídia sem sinal de marco: M3 negada: o HunyuanWorld 1.0 (26/07/2025, na régua) já gerava mundos 3D exploráveis com pesos abertos; série nova é M2. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-07-29",
   "empresa": "xAI",
   "modelo": "Grok Voice Think Fast 2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: versão inteira nova pelo nome oficial (Grok Voice Think Fast 2.0); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1."
  },
  {
   "grupo": "E",
   "data": "2026-10-14",
   "empresa": "xAI",
   "modelo": "Grok Voice 3.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra M1, versão inteira nova: Versão 3.0 da série Grok Voice (1.0 → 3.0): inteiro novo e Grok Voice 1.0 na régua; M1."
  },
  {
   "grupo": "E",
   "data": "2025-03-06",
   "empresa": "AI21",
   "modelo": "Jamba Large 1.6",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão 1.6 é decimal e não há Jamba Large anterior na régua; primeira versão da série fica em L2."
  },
  {
   "grupo": "E",
   "data": "2025-03-05",
   "empresa": "AMD",
   "modelo": "Instella",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Instella na régua, sem versão anterior."
  },
  {
   "grupo": "E",
   "data": "2026-07-24",
   "empresa": "AMD",
   "modelo": "Instella-MoE",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Variante MoE com nome próprio, sem mudança do número inteiro da série Instella."
  },
  {
   "grupo": "E",
   "data": "2025-11-18",
   "empresa": "Allen AI",
   "modelo": "DR Tulu-8B",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Treinado sobre o Qwen3-8B da Alibaba; derivado de modelo de outra empresa. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-03-24",
   "empresa": "Allen AI",
   "modelo": "MolmoWeb",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Construído sobre o Molmo 2 de 8B, cuja base de linguagem é o Qwen3-8B (ficha do modelo); derivado de modelo de outra empresa. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-12-01",
   "empresa": "Allen AI",
   "modelo": "DR Tulu 2",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Treinado sobre o Qwen3.5-4B da Alibaba; derivado de modelo de outra empresa. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-12-02",
   "empresa": "Allen AI",
   "modelo": "MolmoWeb 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Versão inteira 2 da série MolmoWeb, após MolmoWeb na régua."
  },
  {
   "grupo": "E",
   "data": "2026-12-01",
   "empresa": "Amazon",
   "modelo": "Amazon Ergo",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Ergo; primeiro modelo aberto da Amazon não é primeiro de um tipo no mercado pela L/N8."
  },
  {
   "grupo": "E",
   "data": "2025-04-30",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Premier",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão do nível Premier na régua; não há Nova anterior na régua."
  },
  {
   "grupo": "E",
   "data": "2025-06-09",
   "empresa": "Apple",
   "modelo": "Apple Foundation Model – On-device",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão AFM na régua; o lançamento é o acesso por apps, sem versão anterior."
  },
  {
   "grupo": "E",
   "data": "2025-12-01",
   "empresa": "Arcee AI",
   "modelo": "Trinity Mini",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Trinity na régua; nível Mini."
  },
  {
   "grupo": "E",
   "data": "2026-01-27",
   "empresa": "Arcee AI",
   "modelo": "Trinity Large",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Nível Large da mesma geração Trinity, sem mudança do número inteiro."
  },
  {
   "grupo": "E",
   "data": "2025-03-16",
   "empresa": "Baidu",
   "modelo": "ERNIE 4.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 4.5, sem ERNIE 4 anterior na régua."
  },
  {
   "grupo": "E",
   "data": "2026-05-09",
   "empresa": "Baidu",
   "modelo": "ERNIE 5.1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 5.1 derivada da ERNIE 5.0, que já está na régua."
  },
  {
   "grupo": "E",
   "data": "2025-10-29",
   "empresa": "Cognition",
   "modelo": "SWE-1.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 1.5, sem SWE-1 da Cognition na régua."
  },
  {
   "grupo": "E",
   "data": "2026-09-10",
   "empresa": "Cognition",
   "modelo": "SWE-2",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Pós-treinado a partir do Kimi K3 da Moonshot AI, como o SWE-2.1; derivado de modelo de outra empresa. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-11-04",
   "empresa": "Cognition",
   "modelo": "SWE-2 Flash",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Variante do SWE-2 construída sobre o Inkling-Small da Thinking Machines, derivada de modelo de outra empresa."
  },
  {
   "grupo": "E",
   "data": "2026-11-24",
   "empresa": "Cognition",
   "modelo": "SWE-2.1",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Atualização do SWE-2 treinada com reforço sobre o Kimi K3, derivada de modelo de outra empresa."
  },
  {
   "grupo": "E",
   "data": "2025-03-13",
   "empresa": "Cohere",
   "modelo": "Command A",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da linha Command A; letra não conta como número de versão."
  },
  {
   "grupo": "E",
   "data": "2026-05-20",
   "empresa": "Cohere",
   "modelo": "Command A+",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: O + não muda o número da versão; nova linha Command A+ sem versão anterior."
  },
  {
   "grupo": "E",
   "data": "2026-05-18",
   "empresa": "Cursor",
   "modelo": "Composer 2.5",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Construído sobre o Kimi K2.5 da Moonshot AI, como o Composer 2 (Cursor); derivado de modelo de outra empresa. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-10-29",
   "empresa": "Cursor",
   "modelo": "Composer",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Composer na régua."
  },
  {
   "grupo": "E",
   "data": "2025-12-05",
   "empresa": "Essential AI",
   "modelo": "Rnj-1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Rnj na régua."
  },
  {
   "grupo": "E",
   "data": "2025-02-20",
   "empresa": "Hugging Face",
   "modelo": "SmolVLM2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: versão inteira nova pelo nome oficial (SmolVLM 2); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; L1."
  },
  {
   "grupo": "E",
   "data": "2025-02-26",
   "empresa": "IBM",
   "modelo": "Granite 3.2",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 3.2, sem Granite 3 anterior na régua."
  },
  {
   "grupo": "E",
   "data": "2025-10-02",
   "empresa": "IBM",
   "modelo": "Granite 4.0",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão 4.0 já aberta pela prévia pública Granite 4.0 Tiny Preview em 2025-05-02; esta é a liberação do nível superior, mais de 30 dias depois."
  },
  {
   "grupo": "E",
   "data": "2026-04-29",
   "empresa": "IBM",
   "modelo": "Granite 4.1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 4.1, após Granite 4.0 na régua."
  },
  {
   "grupo": "E",
   "data": "2025-04-16",
   "empresa": "IBM",
   "modelo": "Granite 3.3",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 3.3, após Granite 3.2 na régua."
  },
  {
   "grupo": "E",
   "data": "2025-05-02",
   "empresa": "IBM",
   "modelo": "Granite 4.0 Tiny Preview",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Prévia pública com pesos da versão inteira 4.0 de Granite, após Granite 3.3 na régua; abre a versão."
  },
  {
   "grupo": "E",
   "data": "2026-08-25",
   "empresa": "IBM",
   "modelo": "Granite 4.2",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 4.2, após Granite 4.1 na régua."
  },
  {
   "grupo": "E",
   "data": "2026-11-30",
   "empresa": "IBM",
   "modelo": "Granite Vision 5.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Versão inteira 5.0 da série Granite Vision, após Granite Vision 4.1 na régua."
  },
  {
   "grupo": "E",
   "data": "2026-11-30",
   "empresa": "IBM",
   "modelo": "Granite Docling V2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Versão V2 da série Granite Docling, após Granite Docling 258M na régua."
  },
  {
   "grupo": "E",
   "data": "2026-10-19",
   "empresa": "Inception Labs",
   "modelo": "Mercury 3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Versão inteira 3 da série Mercury, após Mercury 2 na régua."
  },
  {
   "grupo": "E",
   "data": "2026-07-23",
   "empresa": "InclusionAI",
   "modelo": "Ling-3.0-flash",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Versão inteira 3.0 da série Ling, após Ling-2.6 na régua; o nível Flash não impede a L1."
  },
  {
   "grupo": "E",
   "data": "2025-09-10",
   "empresa": "InclusionAI",
   "modelo": "Ling-mini-2.0",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Primeira liberação da versão Ling 2.0 (o Flash veio 8 dias depois); L1. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-10-11",
   "empresa": "InclusionAI",
   "modelo": "Ling-1T",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: 1T é tamanho (1 trilhão), não número de versão; nível da série Ling 2.x."
  },
  {
   "grupo": "E",
   "data": "2025-10-14",
   "empresa": "InclusionAI",
   "modelo": "Ring-1T",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Ring na régua."
  },
  {
   "grupo": "E",
   "data": "2026-04-23",
   "empresa": "InclusionAI",
   "modelo": "Ling-2.6",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 2.6, após Ling 2.0 na régua."
  },
  {
   "grupo": "E",
   "data": "2025-12-31",
   "empresa": "LG AI Research",
   "modelo": "K-EXAONE",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série K-EXAONE na régua."
  },
  {
   "grupo": "E",
   "data": "2026-04-09",
   "empresa": "LG AI Research",
   "modelo": "EXAONE 4.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 4.5, após EXAONE 4.0 na régua."
  },
  {
   "grupo": "E",
   "data": "2026-10-27",
   "empresa": "Liquid AI",
   "modelo": "LFM3-1.7B",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Versão inteira 3 da série LFM, após LFM2.5 na régua."
  },
  {
   "grupo": "E",
   "data": "2025-07-10",
   "empresa": "Liquid AI",
   "modelo": "LFM2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: versão inteira nova pelo nome oficial (LFM 2); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; L1."
  },
  {
   "grupo": "E",
   "data": "2025-09-09",
   "empresa": "MBZUAI",
   "modelo": "K2 Think",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Construído sobre o Qwen2.5-32B da Alibaba (artigo e ficha do modelo); derivado de modelo de outra empresa. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-09-01",
   "empresa": "Meituan",
   "modelo": "LongCat-Flash-Chat",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série LongCat na régua."
  },
  {
   "grupo": "E",
   "data": "2026-04-20",
   "empresa": "Meituan",
   "modelo": "LongCat-2.0-Preview",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Prévia pública da versão inteira 2.0 da LongCat, após a geração Flash na régua; abre a versão."
  },
  {
   "grupo": "E",
   "data": "2026-06-30",
   "empresa": "Meituan",
   "modelo": "LongCat-2.0",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Liberação estável da mesma versão 2.0 já aberta pela prévia, mais de 30 dias depois; nível superior da versão."
  },
  {
   "grupo": "E",
   "data": "2026-11-02",
   "empresa": "Meituan",
   "modelo": "LongCat-2.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 2.5, após LongCat 2.0 na régua; a prévia de 2.5 não muda o número inteiro."
  },
  {
   "grupo": "E",
   "data": "2025-04-30",
   "empresa": "Microsoft",
   "modelo": "Phi-4-reasoning",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Variante de raciocínio da Phi-4, mesma versão."
  },
  {
   "grupo": "E",
   "data": "2025-02-26",
   "empresa": "Microsoft",
   "modelo": "Phi-4-multimodal",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Variante multimodal da Phi-4, mesma versão."
  },
  {
   "grupo": "E",
   "data": "2025-08-28",
   "empresa": "Microsoft",
   "modelo": "MAI-1-preview",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série MAI na régua; primeiro modelo da Microsoft AI não é primeiro de um tipo no mercado."
  },
  {
   "grupo": "E",
   "data": "2026-06-02",
   "empresa": "Microsoft",
   "modelo": "MAI-Thinking-1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da linha MAI Thinking na régua."
  },
  {
   "grupo": "E",
   "data": "2026-11-17",
   "empresa": "Microsoft",
   "modelo": "MAI Code 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Versão inteira 2 da série MAI Code, após MAI-Code-1-Flash na régua."
  },
  {
   "grupo": "E",
   "data": "2026-11-17",
   "empresa": "Microsoft",
   "modelo": "MAI Cyber 2 Flash",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: versão inteira nova pelo nome oficial (MAI Cyber 2, que só saiu como Flash); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; L1."
  },
  {
   "grupo": "E",
   "data": "2025-04-14",
   "empresa": "Microsoft",
   "modelo": "BitNet b1.58 2B4T",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: N8 negada: o TriLM de 2,4B (Spectra, 2024) já era LLM aberto treinado com pesos ternários; variante de arquitetura; L2. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2025-06-13",
   "empresa": "Microsoft",
   "modelo": "Mu",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modelo usado dentro do agente de Configurações do Windows, sem modelo ou API próprios; recurso de produto existente."
  },
  {
   "grupo": "E",
   "data": "2025-06-10",
   "empresa": "Mistral",
   "modelo": "Magistral Medium",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Magistral Medium na régua."
  },
  {
   "grupo": "E",
   "data": "2025-12-02",
   "empresa": "Mistral",
   "modelo": "Ministral 3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: versão inteira nova pelo nome oficial (Ministral 3); o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; L1."
  },
  {
   "grupo": "E",
   "data": "2025-05-21",
   "empresa": "Mistral",
   "modelo": "Devstral",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Devstral na régua."
  },
  {
   "grupo": "E",
   "data": "2025-12-09",
   "empresa": "Mistral",
   "modelo": "Devstral Small 2",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Versão inteira 2 da série Devstral Small, após Devstral Small 1.1 na régua; cada nível tem numeração própria."
  },
  {
   "grupo": "E",
   "data": "2026-04-28",
   "empresa": "Mistral",
   "modelo": "Mistral Medium 3.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 3.5, após Mistral Medium 3.1 na régua."
  },
  {
   "grupo": "E",
   "data": "2025-04-24",
   "empresa": "NAVER Cloud",
   "modelo": "HyperCLOVA X SEED",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série HyperCLOVA X SEED na régua."
  },
  {
   "grupo": "E",
   "data": "2025-12-29",
   "empresa": "NAVER Cloud",
   "modelo": "HyperCLOVA X SEED 8B Omni",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Variante omni da série, mesma versão; primeiro omni da NAVER não é primeiro de um tipo no mercado."
  },
  {
   "grupo": "E",
   "data": "2026-04-28",
   "empresa": "NVIDIA",
   "modelo": "Nemotron 3 Nano Omni",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Variante omni do Nemotron 3 Nano, mesma versão."
  },
  {
   "grupo": "E",
   "data": "2026-06-04",
   "empresa": "NVIDIA",
   "modelo": "Nemotron 3 Ultra",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Nível Ultra da versão 3, mais de 30 dias após o Nano; nota 146,97 não bate o recorde aberto de 151,72."
  },
  {
   "grupo": "E",
   "data": "2026-10-15",
   "empresa": "NVIDIA",
   "modelo": "Nemotron 3.5 Super VL",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 3.5, após Nemotron 3 na régua; nível Super VL."
  },
  {
   "grupo": "E",
   "data": "2025-04-14",
   "empresa": "NVIDIA",
   "modelo": "Nemotron-H",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Nemotron-H na régua."
  },
  {
   "grupo": "E",
   "data": "2026-03-11",
   "empresa": "NVIDIA",
   "modelo": "Nemotron 3 Super",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Nível Super da versão 3, mais de 30 dias após o Nano."
  },
  {
   "grupo": "E",
   "data": "2025-02-14",
   "empresa": "Nous Research",
   "modelo": "DeepHermes 3",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Prévia baseada no Llama 3.1, derivado de modelo de outra empresa."
  },
  {
   "grupo": "E",
   "data": "2025-08-26",
   "empresa": "Nous Research",
   "modelo": "Hermes 4",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Família baseada no Qwen3-14B e no Llama 3.1, derivada de modelos de outras empresas."
  },
  {
   "grupo": "E",
   "data": "2025-12-03",
   "empresa": "Nous Research",
   "modelo": "Hermes 4.3",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Atualização baseada no Seed-OSS-36B, derivada de modelo de outra empresa."
  },
  {
   "grupo": "E",
   "data": "2025-12-09",
   "empresa": "Nous Research",
   "modelo": "Nomos 1",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Especialização do Qwen3-30B-A3B-Thinking, derivada de modelo de outra empresa."
  },
  {
   "grupo": "E",
   "data": "2025-07-26",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "Intern-S1",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Construído sobre o Qwen3-235B da Alibaba, com pré-treino continuado (ficha do modelo); derivado de modelo de outra empresa. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-09-20",
   "empresa": "StepFun",
   "modelo": "Step 5 Preview",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra L1, versão inteira nova: Prévia pública da versão inteira 5 da série Step, após Step 3.7 na régua; abre a versão."
  },
  {
   "grupo": "E",
   "data": "2026-12-01",
   "empresa": "StepFun",
   "modelo": "Step 5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Liberação final da mesma versão 5 já aberta pela prévia, mais de 30 dias depois."
  },
  {
   "grupo": "E",
   "data": "2025-09-02",
   "empresa": "Swiss AI Initiative",
   "modelo": "Apertus",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Apertus na régua."
  },
  {
   "grupo": "E",
   "data": "2025-05-21",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon-H1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Falcon-H1 na régua."
  },
  {
   "grupo": "E",
   "data": "2026-05-03",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon Perception",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2, não é lançamento pela regra de inclusão: Modelo de segmentação e percepção densa de imagens, como o WildDet3D; não generativo. [revisão externa 2]"
  },
  {
   "grupo": "E",
   "data": "2026-07-15",
   "empresa": "Thinking Machines",
   "modelo": "Inkling",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Inkling na régua; primeiro modelo da empresa não é primeiro de um tipo no mercado pela L/N8; nota 148,35 não bate o recorde aberto de 153,02."
  },
  {
   "grupo": "E",
   "data": "2025-05-15",
   "empresa": "Windsurf",
   "modelo": "SWE-1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série SWE na régua."
  },
  {
   "grupo": "E",
   "data": "2026-03-19",
   "empresa": "Xiaomi",
   "modelo": "MiMo-V2-Pro",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Nível Pro da versão 2, mais de 30 dias após o Flash."
  },
  {
   "grupo": "E",
   "data": "2026-04-22",
   "empresa": "Xiaomi",
   "modelo": "MiMo-V2.5-Pro",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 2.5, após MiMo-V2-Pro na régua."
  },
  {
   "grupo": "E",
   "data": "2026-09-22",
   "empresa": "Xiaomi",
   "modelo": "MiMo-V2.6-Pro",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 2.6, após MiMo-V2.5 na régua."
  },
  {
   "grupo": "E",
   "data": "2025-04-30",
   "empresa": "Xiaomi",
   "modelo": "MiMo-7B",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série MiMo na régua."
  },
  {
   "grupo": "E",
   "data": "2025-01-15",
   "empresa": "iFlytek",
   "modelo": "Spark X1",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Primeira versão da série Spark X na régua."
  },
  {
   "grupo": "E",
   "data": "2025-11-06",
   "empresa": "iFlytek",
   "modelo": "Spark X1.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 1.5, após Spark X1 na régua."
  },
  {
   "grupo": "E",
   "data": "2026-09-07",
   "empresa": "iFlytek",
   "modelo": "Spark X2.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2, modelo de linguagem sem sinal de marco: Versão decimal 2.5, após Spark X2 na régua."
  }
 ],
 "pendentes": [
  {
   "data": "2025-03-20",
   "empresa": "Anthropic",
   "modelo": "Pesquisa na web no Claude",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/web-search",
   "impacto": "O Claude passou a buscar na web e a citar as fontes nas respostas, primeiro em prévia para assinantes pagos nos Estados Unidos.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 1233 pts no Hacker News ('Claude can now search the web', id 43425655)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2025-05-01",
   "empresa": "Anthropic",
   "modelo": "Integrations no Claude",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/integrations",
   "impacto": "O Claude passou a se conectar a servidores MCP remotos de outros serviços (Jira, Asana, Zapier e outros) e ampliou a pesquisa avançada.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 734 pts no Hacker News ('Claude Integrations', id 43859536)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2025-09-09",
   "empresa": "Anthropic",
   "modelo": "Criação de arquivos no Claude",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/create-files",
   "impacto": "O Claude passou a criar e editar planilhas, documentos, apresentações e PDFs num ambiente de execução próprio.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 659 pts no Hacker News ('Claude now has access to a server-side container environment', id 45182381)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2025-09-10",
   "empresa": "OpenAI",
   "modelo": "Developer Mode no ChatGPT",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://platform.openai.com/docs/guides/developer-mode",
   "impacto": "Modo beta do ChatGPT que dá acesso completo a ferramentas MCP, inclusive de escrita, para usuários avançados.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 517 pts no Hacker News ('ChatGPT Developer Mode: Full MCP client access', id 45199713)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2025-10-23",
   "empresa": "Anthropic",
   "modelo": "Memória no Claude",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/memory",
   "impacto": "A memória entre conversas, antes restrita aos planos Team e Enterprise, chegou aos assinantes Pro e Max.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 559 pts no Hacker News ('Claude Memory', id 45684134)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2025-02-14",
   "empresa": "Zed",
   "modelo": "Edit Prediction (Zeta) no Zed",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://zed.dev/blog/edit-prediction",
   "impacto": "O editor Zed passou a prever a próxima edição do código com o Zeta, um modelo aberto próprio.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 516 pts no Hacker News ('Zed now predicts your next edit with Zeta, our new open model', id 43045606)",
   "grupo": "",
   "pais": ""
  },
  {
   "data": "2025-05-07",
   "empresa": "Mistral",
   "modelo": "Le Chat Enterprise",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/le-chat-enterprise",
   "impacto": "Versão corporativa do assistente da Mistral, com busca em dados da empresa, agentes e instalação na infraestrutura do cliente.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 508 pts no Hacker News ('Mistral ships Le Chat – enterprise AI assistant that can run on prem', id 43916098)",
   "grupo": "OUTROS PAÍSES",
   "pais": "França"
  },
  {
   "data": "2025-05-16",
   "empresa": "Tencent",
   "modelo": "HunyuanImage 2.0",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://www.eyeshenzhen.com/content/2025-05/20/content_31573157.htm",
   "impacto": "Modelo de imagem que gera em tempo real enquanto o usuário digita ou fala, com quadro de desenho que colore o esboço na hora.",
   "motivo": "Faltava na régua. Regra M1, versão inteira nova: Versão inteira 2 da série HunyuanImage; faltava na régua (achada na conferência do HunyuanImage 2.1).",
   "grupo": "ECOSSISTEMA CHINÊS",
   "pais": "China"
  },
  {
   "data": "2025-09-16",
   "empresa": "Tencent",
   "modelo": "Hunyuan3D 3.0",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://pandaily.com/tencent-unveils-hunyuan-3d-3-0-ai-model-tripling-modeling-accuracy-with-free-access",
   "impacto": "Nova geração do modelo de 3D da Tencent, com modelagem mais precisa, no motor Hunyuan 3D e na API da Tencent Cloud.",
   "motivo": "Faltava na régua. Regra M1, versão inteira nova: Versão inteira 3 da série Hunyuan3D, após a 2.1; faltava na régua (achada na conferência do Hy3D 3.6).",
   "grupo": "ECOSSISTEMA CHINÊS",
   "pais": "China"
  },
  {
   "data": "2026-02-13",
   "empresa": "ByteDance",
   "modelo": "Seedream 5.0 Lite",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://seed.bytedance.com/en/blog/deeper-thinking-more-accurate-generation-introducing-seedream-5-0-lite",
   "impacto": "Primeira liberação do Seedream 5.0, em nível Lite, com raciocínio antes de gerar a imagem.",
   "motivo": "Faltava na régua. Regra M1, versão inteira nova: Versão inteira 5 da série Seedream, aberta pela Lite; faltava na régua (apontada pela revisão do Astra).",
   "grupo": "ECOSSISTEMA CHINÊS",
   "pais": "China"
  },
  {
   "data": "2026-03-05",
   "empresa": "Lightricks",
   "modelo": "LTX Desktop",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/Lightricks/LTX-Desktop",
   "impacto": "Aplicativo de desktop aberto para gerar e editar vídeo com os modelos LTX no próprio computador, lançado junto com o LTX-2.3.",
   "motivo": "Faltava na régua. Regra F3, ferramenta sem sinal de marco: Produto novo sem post de 500+ no HN; faltava na régua (apontado pela revisão do Astra).",
   "grupo": "",
   "pais": ""
  },
  {
   "data": "2026-05-07",
   "empresa": "Anthropic",
   "modelo": "Claude for Outlook",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://claude.com/blog/collaborate-with-claude-across-excel-powerpoint-word-and-outlook",
   "impacto": "Extensão do Claude para o Outlook, em beta aberta a todos os planos pagos, anunciada junto com a disponibilidade geral para Excel, PowerPoint e Word.",
   "motivo": "Faltava na régua. Regra F3, ferramenta sem sinal de marco: Extensão nova sem post de 500+ no HN; faltava na régua (apontada pela revisão do Astra).",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2026-02-15",
   "empresa": "InclusionAI",
   "modelo": "Ring-2.5-1T",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.businesswire.com/news/home/20260215551663/en/Ant-Group-Releases-Ling-2.5-1T-and-Ring-2.5-1T-Evolving-Its-Open-Source-AI-Model-Family",
   "impacto": "Modelo de raciocínio aberto de 1 trilhão de parâmetros com arquitetura híbrida de atenção linear, sob licença MIT.",
   "motivo": "Faltava na régua. Regra L1, versão inteira nova: Primeira liberação do inteiro 2 da série Ring, após o Ring-1T; faltava na régua (achado na conferência do Ring-2.6).",
   "grupo": "ECOSSISTEMA CHINÊS",
   "pais": "China"
  },
  {
   "data": "2026-03-06",
   "empresa": "IBM",
   "modelo": "Granite 4.0 1B Speech",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/blog/ibm-granite/granite-4-speech",
   "impacto": "Modelo aberto de reconhecimento e tradução de fala com metade do tamanho do anterior, para uso em dispositivos.",
   "motivo": "Faltava na régua. Regra M1, versão inteira nova: Versão inteira 4 da série Granite Speech, após a 3.3; faltava na régua (achado na conferência do Granite Speech 4.1).",
   "grupo": "",
   "pais": ""
  },
  {
   "data": "2026-03-27",
   "empresa": "IBM",
   "modelo": "Granite 4.0 3B Vision",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/ibm-granite/granite-4.0-3b-vision",
   "impacto": "Modelo aberto de visão e linguagem para extrair dados de documentos, gráficos e tabelas.",
   "motivo": "Faltava na régua. Regra L1, versão inteira nova: Versão inteira 4 da série Granite Vision, após a 3.2; faltava na régua (achado na conferência do Granite Vision 4.1).",
   "grupo": "",
   "pais": ""
  },
  {
   "data": "2026-09-03",
   "empresa": "Microsoft",
   "modelo": "MAI-Transcribe-2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://microsoft.ai/news/mai-transcribe-2",
   "impacto": "Modelo de transcrição da Microsoft AI para 60 idiomas, com separação de falantes, em prévia pública no Foundry.",
   "motivo": "Faltava na régua. Regra M1, versão inteira nova: Versão inteira 2 da série MAI-Transcribe, após a 1; faltava na régua (achado na conferência do MAI Transcribe 2 Streaming).",
   "grupo": "",
   "pais": ""
  },
  {
   "data": "2026-02-25",
   "empresa": "Anthropic",
   "modelo": "Remote Control no Claude Code",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://code.claude.com/docs/en/remote-control",
   "impacto": "Permite continuar pelo celular ou pelo navegador uma sessão do Claude Code que roda no computador.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 544 pts no Hacker News ('Claude Code Remote Control', id 47148454)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2026-03-01",
   "empresa": "Anthropic",
   "modelo": "Importação de memória no Claude",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://claude.com/import-memory",
   "impacto": "Permite trazer para o Claude a memória e o histórico guardados no ChatGPT, no Gemini e no Copilot.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 592 pts no Hacker News ('Switch to Claude without starting over', id 47204571)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2026-03-17",
   "empresa": "Mistral",
   "modelo": "Mistral Forge",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/forge",
   "impacto": "Plataforma para empresas treinarem modelos próprios sobre os modelos abertos da Mistral, do pré-treino ao reforço.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 733 pts no Hacker News ('Mistral AI Releases Forge', id 47418295)",
   "grupo": "OUTROS PAÍSES",
   "pais": "França"
  },
  {
   "data": "2026-03-31",
   "empresa": "Ollama",
   "modelo": "Ollama com MLX no Apple Silicon",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://ollama.com/blog/mlx",
   "impacto": "Prévia do Ollama rodando modelos sobre o MLX nos Macs com Apple Silicon.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 648 pts no Hacker News ('Ollama is now powered by MLX on Apple Silicon in preview', id 47582482)",
   "grupo": "",
   "pais": ""
  },
  {
   "data": "2026-04-14",
   "empresa": "Anthropic",
   "modelo": "Routines no Claude Code",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://code.claude.com/docs/en/routines",
   "impacto": "Tarefas recorrentes e agendadas do Claude Code, que rodam sozinhas a partir de gatilhos.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 720 pts no Hacker News ('Claude Code Routines', id 47768133)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2026-04-16",
   "empresa": "OpenAI",
   "modelo": "Codex for (almost) everything",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/codex-for-almost-everything/",
   "impacto": "O app do Codex passou a usar outros aplicativos do computador, ganhou automações, navegador próprio, mais de 90 plugins e prévia de memória.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 1001 pts no Hacker News ('Codex for almost everything', id 47796469)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2026-05-13",
   "empresa": "Anthropic",
   "modelo": "Claude for Small Business",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/claude-for-small-business",
   "impacto": "Pacote de conectores e fluxos prontos no Claude Cowork para pequenas empresas, ligado a QuickBooks, PayPal, HubSpot e outros.",
   "motivo": "Faltava na régua. Regra F1, produto, cliente ou recurso com 500+ pontos no Hacker News: 541 pts no Hacker News ('Claude for Small Business', id 48130950)",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO",
   "pais": "Estados Unidos"
  },
  {
   "data": "2025-03-06",
   "empresa": "Alibaba",
   "modelo": "QwQ-32B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwq-32b/",
   "impacto": "Modelo de raciocínio de 32 bilhões de parâmetros com pesos abertos (Apache 2.0), da família Qwen2.5; a Alibaba o comparou ao DeepSeek-R1 com uma fração do tamanho.",
   "motivo": "Faltava na régua; achado na conferência com a ECI. Regra N5: modelo de raciocínio da família Qwen2.5, sem recorde dos abertos (136,5 contra 138,6 do DeepSeek-R1)."
  },
  {
   "data": "2025-08-07",
   "empresa": "OpenAI",
   "modelo": "GPT-5 Pro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-gpt-5/",
   "impacto": "Versão do GPT-5 com raciocínio estendido, lançada junto com o GPT-5 para assinantes do ChatGPT Pro e liberada na API em outubro de 2025.",
   "motivo": "Faltava na régua; achado na conferência com a ECI. Regra N5: modo de mais computação do GPT-5."
  }
 ]
};

function revisaoReguaEnsaio() { return _revisaoRegua_(true); }
function revisaoReguaAplicar() {
  var r = _revisaoRegua_(false);
  PropertiesService.getScriptProperties().setProperty('REVISAO_APLICADA', REVISAO_REGUA.id);
  return r;
}

function revisaoNoRelogio_() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('REVISAO_APLICADA') === REVISAO_REGUA.id) return;
  var r = _revisaoRegua_(false);
  props.setProperty('REVISAO_APLICADA', REVISAO_REGUA.id);
  console.log('[revisao] relogio: ' + r);
}

function _revisaoRegua_(ensaio) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) throw new Error('planilha ocupada; tente de novo em instantes');
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var lanc = ss.getSheetByName(TAB_LANC), pend = ss.getSheetByName(TAB_PEND);
    if (!lanc || !pend) throw new Error('abas Lancamentos/Pendentes nao encontradas');
    var destino = REVISAO_REGUA.direto ? lanc : pend;
    if (!ensaio) { _ensureExtraCols_(ss); _ensureCols_(destino, RADAR_COLS); }
    var agora = new Date(), rel = [];
    var R = REVISAO_REGUA;

    // ── mudanças em Lancamentos ──
    var h = _headers(lanc);
    var iD = _col(h, 'data'), iE = _col(h, 'empresa'), iM = _col(h, 'modelo'), iAt = _col(h, 'data_atualizacao');
    var last = lanc.getLastRow();
    var vals = last >= 2 ? lanc.getRange(2, 1, last - 1, lanc.getLastColumn()).getValues() : [];
    var porChave = {};
    vals.forEach(function (v, r) {
      var c = _chave_(v[iD], v[iE], v[iM]);
      (porChave[c] = porChave[c] || []).push(r);
    });
    R.mudancas.forEach(function (m) {
      var chave = _chave_(m.data, m.empresa, m.modelo);
      var achadas = porChave[chave] || [];
      if (achadas.length !== 1) { rel.push([R.id, m.grupo, chave, '', '', '', achadas.length ? 'pulada: chave repetida' : 'pulada: linha nao encontrada', m.motivo]); return; }
      var r = achadas[0], linha = r + 2, v = vals[r];
      var conferiu = Object.keys(m.de || {}).every(function (campo) {
        var i = _col(h, campo);
        return i >= 0 && String(v[i]).trim().toLowerCase() === String(m.de[campo]).trim().toLowerCase();
      });
      if (!conferiu) { rel.push([R.id, m.grupo, chave, '', JSON.stringify(m.de), '', 'pulada: valor atual mudou', m.motivo]); return; }
      Object.keys(m.set).forEach(function (campo) {
        var i = _col(h, campo);
        if (i < 0) { rel.push([R.id, m.grupo, chave, campo, '', m.set[campo], 'pulada: coluna ausente', m.motivo]); return; }
        var antes = campo === 'data' ? _fmtDate(v[i]) : String(v[i]);
        var novo = campo === 'data' ? _dataRevisao_(m.set[campo]) : _lit_(m.set[campo]);
        if (!ensaio) lanc.getRange(linha, i + 1).setValue(novo);
        rel.push([R.id, m.grupo, chave, campo, antes, m.set[campo], ensaio ? 'ensaio' : 'aplicada', m.motivo]);
      });
      if (!ensaio && iAt >= 0) lanc.getRange(linha, iAt + 1).setValue(agora);
    });

    // ── novos pendentes ──
    var existentes = _existingKeys(ss);
    var hp = _headers(destino);
    var novas = []; // gravadas de uma vez no fim: linha a linha, centenas de linhas estouram o tempo do Apps Script
    R.pendentes.forEach(function (p) {
      var chave = _chave_(p.data, p.empresa, p.modelo);
      if (existentes[chave]) { rel.push([R.id, 'pendente', chave, '', '', '', 'pulado: ja existe', p.motivo]); return; }
      var nivel = R.direto ? (p.sugestao === 'marco' ? 'publicado' : 'secundario')
                           : (p.sugestao === 'marco' ? 'MARCO SUGERIDO' : 'SECUNDÁRIO SUGERIDO');
      var obj = {
        data: REVISAO_REGUA.direto ? _dataRevisao_(p.data) : p.data, empresa: _lit_(p.empresa), modelo: _lit_(p.modelo), impacto: _lit_(p.impacto),
        referencia: _lit_(p.referencia), categoria: CATEGORIAS.indexOf(p.categoria) >= 0 ? p.categoria : 'linguagem',
        status: R.direto ? nivel : 'pendente', dias: '', origem: 'revisao', data_criacao: agora, data_atualizacao: agora,
        grupo: p.grupo || '', pais: p.pais ? _lit_(p.pais) : '',
        radar_id: R.id + ':' + _norm(p.empresa + '-' + p.modelo),
        radar: _lit_((R.direto ? 'NÍVEL ' + nivel.toUpperCase() : nivel) + ' · revisão da régua de ' + R.id + ' · ' + p.motivo + '\nCritério: automation/radar/CRITERIO.md')
      };
      if (!ensaio) novas.push(_rowFromObj(hp, obj));
      existentes[chave] = true;
      rel.push([R.id, 'pendente', chave, 'novo', '', nivel.toLowerCase(), ensaio ? 'ensaio' : 'inserido', p.motivo]);
    });

    if (!ensaio && novas.length) destino.getRange(destino.getLastRow() + 1, 1, novas.length, novas[0].length).setValues(novas);
    if (!ensaio) { SpreadsheetApp.flush(); _invalidarListar_(); }
    _relatorioRevisao_(ss, rel, ensaio);
    var resumo = (ensaio ? 'ENSAIO' : 'APLICADO') + ': ' + rel.length + ' itens. Detalhes na aba Revisao.';
    console.log(resumo);
    return resumo;
  } finally {
    lock.releaseLock();
  }
}

function _dataRevisao_(iso) {
  var p = String(iso).split('-');
  return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
}

function _relatorioRevisao_(ss, rel, ensaio) {
  var aba = ss.getSheetByName('Revisao') || ss.insertSheet('Revisao');
  if (aba.getLastRow() === 0) aba.appendRow(['revisao', 'grupo', 'chave', 'campo', 'antes', 'depois', 'resultado', 'motivo', 'quando']);
  var quando = new Date();
  var linhas = rel.map(function (l) { return l.concat([quando]); });
  if (linhas.length) aba.getRange(aba.getLastRow() + 1, 1, linhas.length, linhas[0].length).setValues(linhas);
}
