/* Revisão da régua (2026-12-04). GERADO por automation/revisao/gerar.mjs a partir de
   automation/revisao/2026-12-04.json: edite o JSON e gere de novo, não este arquivo.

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
 "id": "2026-12-04",
 "direto": true,
 "mudancas": [
  {
   "grupo": "A",
   "data": "2025-05-22",
   "empresa": "Anthropic",
   "modelo": "Claude 4 Opus",
   "set": {
    "modelo": "Claude Opus 4"
   },
   "motivo": "Nome oficial do modelo (cruza com ECI e AA)."
  },
  {
   "grupo": "A+B",
   "data": "2025-05-22",
   "empresa": "Anthropic",
   "modelo": "Claude 4 Sonnet",
   "set": {
    "modelo": "Claude Sonnet 4",
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Nome oficial; irmão do Claude Opus 4, o mais capaz do anúncio."
  },
  {
   "grupo": "A",
   "data": "2025-11-18",
   "empresa": "Google",
   "modelo": "Gemini 3",
   "set": {
    "modelo": "Gemini 3 Pro"
   },
   "motivo": "O lançamento de 18/11/2025 foi o Gemini 3 Pro (nome usado por ECI e AA)."
  },
  {
   "grupo": "A",
   "data": "2026-01-15",
   "empresa": "Moonshot AI",
   "modelo": "Kimi K2.5",
   "set": {
    "data": "2026-01-27"
   },
   "motivo": "Data do lançamento público segundo a Moonshot e a Epoch AI."
  },
  {
   "grupo": "A",
   "data": "2026-04-23",
   "empresa": "OpenAI",
   "modelo": "ChatGPT 5.5",
   "set": {
    "modelo": "GPT-5.5",
    "referencia": "https://openai.com/index/introducing-gpt-5-5/"
   },
   "motivo": "Nome oficial do modelo (ECI e AA usam GPT-5.5)."
  },
  {
   "grupo": "A",
   "data": "2026-05-28",
   "empresa": "Anthropic",
   "modelo": "Opus 4.8",
   "set": {
    "modelo": "Claude Opus 4.8"
   },
   "motivo": "Nome oficial, no padrão das outras linhas da Anthropic."
  },
  {
   "grupo": "A+B",
   "data": "2026-06-02",
   "empresa": "Microsoft",
   "modelo": "MAI-Code-1",
   "set": {
    "modelo": "MAI-Code-1-Flash",
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Nome oficial (microsoft.ai/news/introducingmai-code-1-flash); irmão do MAI-Thinking-1, o mais capaz do anúncio do Build."
  },
  {
   "grupo": "A",
   "data": "2026-06-26",
   "empresa": "OpenAI",
   "modelo": "GPT-5.6 Sol",
   "set": {
    "data": "2026-07-09",
    "impacto": "Topo da família GPT-5.6: raciocínio de fronteira e trabalho agêntico de longo horizonte, com novo modo de raciocínio máximo e um \"ultra mode\" que usa subagentes. Disponível no ChatGPT, no Codex e na API desde 09/07/2026; antes disso, de 26/06, houve só uma prévia para cerca de 20 parceiros aprovados."
   },
   "motivo": "Acesso público começou em 09/07 (openai.com/index/gpt-5-6); 26/06 foi prévia restrita."
  },
  {
   "grupo": "A+B",
   "data": "2026-06-26",
   "empresa": "OpenAI",
   "modelo": "GPT-5.6 Terra",
   "set": {
    "data": "2026-07-09",
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Disponibilidade geral em 09/07 (mesma data da ECI e da AA); irmão do GPT-5.6 Sol."
  },
  {
   "grupo": "A+B",
   "data": "2026-06-26",
   "empresa": "OpenAI",
   "modelo": "GPT-5.6 Luna",
   "set": {
    "data": "2026-07-09",
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Disponibilidade geral em 09/07; irmão do GPT-5.6 Sol."
  },
  {
   "grupo": "A",
   "data": "2026-10-05",
   "empresa": "Reflection AI",
   "modelo": "Beam",
   "set": {
    "modelo": "Beam 1.0"
   },
   "motivo": "Nome oficial (ECI e AA usam Beam 1.0)."
  },
  {
   "grupo": "B",
   "data": "2025-02-26",
   "empresa": "Microsoft",
   "modelo": "Phi-4-mini",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Irmão do Phi-4-multimodal no mesmo anúncio."
  },
  {
   "grupo": "B",
   "data": "2025-04-16",
   "empresa": "OpenAI",
   "modelo": "o4-mini",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Irmão do o3 (ECI 147,0 contra 145,2)."
  },
  {
   "grupo": "B",
   "data": "2025-12-02",
   "empresa": "Mistral",
   "modelo": "Ministral 3",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Irmãos menores do Mistral Large 3 no mesmo anúncio."
  },
  {
   "grupo": "B",
   "data": "2026-06-22",
   "empresa": "Sakana AI",
   "modelo": "Sakana Fugu",
   "set": {
    "status": "secundario",
    "categoria": "ferramenta",
    "impacto": "Sistema de orquestração da Sakana AI vendido como um modelo único: um modelo de linguagem treinado para montar, a cada pedido, uma equipe de agentes a partir de um conjunto de outros modelos, por uma API compatível com a da OpenAI. Quais modelos ele chama é segredo da empresa."
   },
   "de": {
    "status": "publicado",
    "categoria": "modelo"
   },
   "motivo": "Irmão do Fugu Ultra, a versão de topo do anúncio. Orquestrador: um modelo pequeno treinado para coordenar modelos de terceiros, não um modelo de fundação (sakana.ai/fugu, relatório técnico arXiv 2606.21228)."
  },
  {
   "grupo": "B",
   "data": "2026-07-21",
   "empresa": "Google",
   "modelo": "Gemini 3.5 Flash-Lite",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Irmão do Gemini 3.6 Flash (ECI 155,1 contra 145,6)."
  },
  {
   "grupo": "B",
   "data": "2026-09-11",
   "empresa": "Sakana AI",
   "modelo": "Fugu Max",
   "set": {
    "status": "secundario",
    "categoria": "ferramenta",
    "impacto": "Versão de custo-benefício do orquestrador Fugu (US$ 2/US$ 6 por milhão de tokens), que coordena sobretudo modelos de pesos abertos e especializados, como a família Nemotron da NVIDIA. Anunciada junto do Fugu Ultra v2.0."
   },
   "de": {
    "status": "publicado",
    "categoria": "modelo"
   },
   "motivo": "Versão de custo-benefício; o Fugu Ultra v2.0 é o topo do anúncio. Orquestrador: um modelo pequeno treinado para coordenar modelos de terceiros, não um modelo de fundação (sakana.ai/fugu, relatório técnico arXiv 2606.21228)."
  },
  {
   "grupo": "B",
   "data": "2026-09-22",
   "empresa": "OpenAI",
   "modelo": "GPT-6 Luna",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Irmão do GPT-6 Sol (ECI 163,5 contra 156,4)."
  },
  {
   "grupo": "B",
   "data": "2026-09-22",
   "empresa": "Xiaomi",
   "modelo": "MiMo-V2.6-Flash",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Irmão do MiMo-V2.6-Pro (AA 30 contra 27)."
  },
  {
   "grupo": "B",
   "data": "2026-10-12",
   "empresa": "Meta",
   "modelo": "Muse Wonder",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "O Muse Wonder Full é o mais capaz do anúncio (AA 50 contra 44) e é acessível por assinatura."
  },
  {
   "grupo": "B",
   "data": "2026-11-17",
   "empresa": "OpenAI",
   "modelo": "GPT-6.2 Sol",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Irmão do GPT-6.2 Astra (ECI 171,4 contra 168,1)."
  },
  {
   "grupo": "C",
   "data": "2026-07-21",
   "empresa": "Google",
   "modelo": "Gemini 3.5 Flash Cyber",
   "set": {
    "status": "restrito"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Acesso restrito a governos e parceiros (CodeMender). Volta quando abrir ao público."
  },
  {
   "grupo": "C",
   "data": "2026-08-10",
   "empresa": "OpenAI",
   "modelo": "GPT-5.6-Cyber",
   "set": {
    "status": "restrito"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Só parceiros aprovados (Daybreak Red)."
  },
  {
   "grupo": "C",
   "data": "2026-09-02",
   "empresa": "Google",
   "modelo": "Gemini 3.8 Flash Cyber",
   "set": {
    "status": "restrito"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Só testadores confiáveis (Fairwind Program)."
  },
  {
   "grupo": "C",
   "data": "2026-11-05",
   "empresa": "OpenAI",
   "modelo": "GPT-6 Cyber",
   "set": {
    "status": "restrito"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Disponibilidade restrita ao programa Daybreak Red."
  },
  {
   "grupo": "C",
   "data": "2026-11-09",
   "empresa": "Anthropic",
   "modelo": "Claude Mythos 5.2",
   "set": {
    "status": "restrito"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Só organizações verificadas (Life Sciences e Cyber Verification)."
  },
  {
   "grupo": "D",
   "data": "2026-10-17",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V4.1-Flash-1017",
   "de": {
    "status": "secundario"
   },
   "set": {
    "status": "publicado"
   },
   "motivo": "Recorde entre os modelos abertos na Epoch AI em outubro (ECI 159,2): snapshot que mudou o topo dos abertos."
  },
  {
   "grupo": "D",
   "data": "2026-11-17",
   "empresa": "Microsoft",
   "modelo": "MAI Image 2.7",
   "de": {
    "status": "secundario"
   },
   "set": {
    "status": "publicado"
   },
   "motivo": "1º lugar em edição de imagens na Artificial Analysis em novembro."
  },
  {
   "grupo": "D",
   "data": "2026-11-17",
   "empresa": "Microsoft",
   "modelo": "MAI Code 2",
   "de": {
    "status": "publicado"
   },
   "set": {
    "status": "secundario"
   },
   "motivo": "Série de código sem avaliação independente (os 96% são da própria Microsoft)."
  },
  {
   "grupo": "D",
   "data": "2026-04-02",
   "empresa": "Microsoft",
   "modelo": "MAI-Image-2",
   "de": {
    "status": "publicado"
   },
   "set": {
    "status": "secundario"
   },
   "motivo": "Mídia que não é a principal da empresa; estava no Playground desde 19/03."
  },
  {
   "grupo": "D",
   "data": "2026-04-02",
   "empresa": "Microsoft",
   "modelo": "MAI-Transcribe-1",
   "de": {
    "status": "publicado"
   },
   "set": {
    "status": "secundario"
   },
   "motivo": "Mídia que não é a principal da empresa."
  },
  {
   "grupo": "D",
   "data": "2026-06-22",
   "empresa": "Sakana AI",
   "modelo": "Fugu Ultra",
   "set": {
    "categoria": "ferramenta",
    "impacto": "Versão de topo do orquestrador Fugu, ajustada para a qualidade máxima em problemas difíceis. Segundo a Sakana AI, coordenando outros modelos ela empata com Claude Fable 5 e Mythos Preview e supera GPT-5.5, Gemini 3.1 Pro e Opus 4.8 em 10 de 11 testes divulgados. O desempenho vem do conjunto de modelos que ele orquestra."
   },
   "motivo": "Orquestrador: um modelo pequeno treinado para coordenar modelos de terceiros, não um modelo de fundação (sakana.ai/fugu, relatório técnico arXiv 2606.21228).",
   "de": {
    "categoria": "modelo"
   }
  },
  {
   "grupo": "D",
   "data": "2026-09-11",
   "empresa": "Sakana AI",
   "modelo": "Fugu Ultra v2.0",
   "set": {
    "categoria": "ferramenta"
   },
   "motivo": "Orquestrador: um modelo pequeno treinado para coordenar modelos de terceiros, não um modelo de fundação (sakana.ai/fugu, relatório técnico arXiv 2606.21228).",
   "de": {
    "categoria": "modelo"
   }
  }
 ],
 "pendentes": [
  {
   "data": "2025-04-16",
   "empresa": "OpenAI",
   "modelo": "Codex CLI",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-o3-and-o4-mini/",
   "impacto": "Agente de programação de terminal da OpenAI, de código aberto, que lê, edita e executa código na máquina do usuário. Lançado junto do o3 e do o4-mini; o Codex de 16/05/2025 é o agente na nuvem.",
   "motivo": "Primeiro agente de terminal da OpenAI; abriu a disputa dos CLIs."
  },
  {
   "data": "2025-04-03",
   "empresa": "Cognition",
   "modelo": "Devin 2.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cognition.com/blog/devin-2",
   "impacto": "Nova versão do agente de engenharia de software da Cognition, com ambiente de desenvolvimento próprio e vários Devins em paralelo, num plano de entrada bem mais barato que o anterior.",
   "motivo": "Agente autônomo de referência; versão nova de produto já conhecido.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2025-05-12",
   "empresa": "Manus",
   "modelo": "Manus",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://x.com/ManusAI_HQ/status/1921943525261742203",
   "impacto": "Agente autônomo de uso geral que executa tarefas de várias etapas num computador na nuvem. Anunciado em março de 2025 só para convidados, abriu ao público em 12/05/2025.",
   "motivo": "Primeiro agente geral de grande repercussão; data = abertura ao público.",
   "pais": "Singapura",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2025-05-14",
   "empresa": "Anomaly",
   "modelo": "OpenCode",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://news.ycombinator.com/item?id=43988566",
   "impacto": "Agente de programação de terminal de código aberto (MIT), do time do SST (hoje Anomaly), que funciona com modelos de vários provedores, inclusive locais. Virou um dos agentes abertos mais usados.",
   "motivo": "Harness aberto e agnóstico de modelo, central na história dos agentes de código. Conferir no card a data (apresentação do autor em 14/05/2025).",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2025-05-19",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot coding agent",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://github.blog/news-insights/product-news/github-copilot-meet-the-new-coding-agent/",
   "impacto": "Agente do GitHub Copilot que recebe uma issue, trabalha num ambiente próprio e abre um pull request para revisão humana.",
   "motivo": "Levou o fluxo issue → pull request por agente para a maior plataforma de código. Empresa: GitHub (Microsoft); ajustar no card se preferir."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Jules",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/jules/",
   "impacto": "Agente de programação assíncrono do Google, que trabalha num repositório clonado na nuvem e devolve as mudanças para revisão. Beta pública aberta no Google I/O 2025.",
   "motivo": "Agente de código de laboratório de fronteira, em beta pública."
  },
  {
   "data": "2025-06-25",
   "empresa": "Google",
   "modelo": "Gemini CLI",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-cli-open-source-ai-agent/",
   "impacto": "Agente de terminal de código aberto do Google, com uso gratuito do Gemini para contas pessoais. Em 2026 foi substituído pelo Antigravity CLI nos planos individuais.",
   "motivo": "Primeiro agente de terminal do Google, aberto e gratuito."
  },
  {
   "data": "2025-07-14",
   "empresa": "Amazon",
   "modelo": "Kiro",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://kiro.dev/changelog/ide/0-1/",
   "impacto": "IDE agêntica da AWS orientada a especificações: o agente escreve requisitos, desenho e tarefas antes do código. Prévia pública.",
   "motivo": "Ferramenta nova de empresa grande, em prévia."
  },
  {
   "data": "2025-07-17",
   "empresa": "OpenAI",
   "modelo": "ChatGPT agent",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://help.openai.com/en/articles/11794368-chatgpt-agent-release-notes",
   "impacto": "Modo agente do ChatGPT, que junta navegador, terminal e conectores num computador virtual para executar tarefas de várias etapas para o usuário.",
   "motivo": "Levou o agente que usa o computador ao produto de IA mais usado."
  },
  {
   "data": "2025-07-22",
   "empresa": "Alibaba",
   "modelo": "Qwen Code",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen3-coder/",
   "impacto": "Agente de programação de terminal de código aberto da Alibaba, derivado do Gemini CLI e ajustado para o Qwen3-Coder, lançado junto dele.",
   "motivo": "Agente de código de laboratório chinês."
  },
  {
   "data": "2025-10-21",
   "empresa": "Moonshot AI",
   "modelo": "Kimi CLI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/MoonshotAI/kimi-cli/releases/tag/0.33",
   "impacto": "Agente de programação de terminal de código aberto da Moonshot AI, base da oferta Kimi Code.",
   "motivo": "Agente de código de laboratório chinês. Data = primeira versão documentada encontrada; conferir no card."
  },
  {
   "data": "2025-11-25",
   "empresa": "Earendil",
   "modelo": "Pi",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://mariozechner.at/posts/2025-11-30-pi-coding-agent/",
   "impacto": "Agente de programação de terminal minimalista e de código aberto (MIT): quatro ferramentas (ler, escrever, editar e bash) e um prompt de sistema curto, extensível pelo usuário. Virou a base do OpenClaw. Criado por Mario Zechner, passou para a Earendil em abril de 2026.",
   "motivo": "Harness mínimo que virou infraestrutura de outros agentes. Data = lançamento público no changelog (25/11/2025). Empresa: Earendil (dona atual); trocar por Mario Zechner no card se preferir.",
   "pais": "Áustria",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2025-12-17",
   "empresa": "Google",
   "modelo": "Gemini 3 Flash",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/gemini-3-flash/",
   "impacto": "Modelo rápido da geração Gemini 3, com raciocínio de fronteira a custo baixo (US$ 0,50/US$ 3 por milhão de tokens). Na Epoch AI, 152,3 pontos: no nível do Gemini 3 Pro.",
   "motivo": "Ausente da planilha; ECI 152,3, perto do topo de dezembro de 2025."
  },
  {
   "data": "2026-01-12",
   "empresa": "Anthropic",
   "modelo": "Claude Cowork",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://support.claude.com/en/articles/12138966-release-notes",
   "impacto": "Agente de desktop da Anthropic para tarefas fora da programação (arquivos, documentos, pesquisa), construído sobre o motor do Claude Code. Estreou em prévia no macOS para assinantes Max e chegou aos assinantes Pro em 16/01.",
   "motivo": "Levou o agente do Claude Code para quem não programa."
  },
  {
   "data": "2026-02-02",
   "empresa": "OpenAI",
   "modelo": "Codex app",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-the-codex-app/",
   "impacto": "Aplicativo de desktop do Codex para macOS, que coordena vários agentes de programação em paralelo. A versão para Windows saiu em 04/03.",
   "motivo": "Cliente novo de ferramenta que já está na régua."
  },
  {
   "data": "2026-02-17",
   "empresa": "xAI",
   "modelo": "Grok 4.20",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.eweek.com/news/grok-4-20-multi-agent-ai-debate-architecture/",
   "impacto": "Modelo da xAI com arquitetura de vários agentes que debatem a resposta, lançado em beta para assinantes. Na Epoch AI, 152,2 pontos.",
   "motivo": "Ausente da planilha; ECI 152,2. Beta pago aberto em 17/02/2026 no grok.com e nos apps para assinantes SuperGrok e X Premium+ (conta como lançamento pela regra de acesso); API estável em março."
  },
  {
   "data": "2026-02-25",
   "empresa": "Nous Research",
   "modelo": "Hermes Agent",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://github.com/NousResearch/hermes-agent",
   "impacto": "Agente aberto (MIT) da Nous Research que roda de forma persistente, guarda memória entre sessões e cria as próprias habilidades; funciona com modelos de vários provedores.",
   "motivo": "Harness aberto de grande adoção em 2026."
  },
  {
   "data": "2026-05-14",
   "empresa": "xAI",
   "modelo": "Grok Build",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-build-cli",
   "impacto": "Primeiro agente de programação de terminal da xAI, em beta, com modo de plano e subagentes em paralelo. Começou pelos assinantes SuperGrok Heavy e foi ampliado em 25/05.",
   "motivo": "Agente de código de laboratório de fronteira, em beta."
  },
  {
   "data": "2026-05-19",
   "empresa": "Google",
   "modelo": "Antigravity CLI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/",
   "impacto": "Agente de terminal do Antigravity 2.0, reescrito em Go, que substituiu o Gemini CLI nos planos individuais a partir de 18/06/2026.",
   "motivo": "Cliente novo do Antigravity (que já é marco)."
  },
  {
   "data": "2026-07-09",
   "empresa": "Meta",
   "modelo": "Muse Spark 1.1",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://ai.meta.com/blog/introducing-muse-spark-meta-model-api/",
   "impacto": "Atualização do Muse Spark voltada a agentes de programação e uso do computador, lançada com a prévia pública da Meta Model API.",
   "motivo": "Ausente da planilha (o 1.2 e o 1.3 estão); ECI 154,8. Série Muse Spark é marco."
  },
  {
   "data": "2026-07-10",
   "empresa": "Anomaly",
   "modelo": "OpenCode 2.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://thenewstack.io/opencode-2-shared-service/",
   "impacto": "Nova geração do OpenCode, em beta pública desde julho e apresentada formalmente em 12/10/2026: terminal, desktop e web passam a usar um mesmo serviço, com subagentes em segundo plano.",
   "motivo": "Versão nova de ferramenta que entra como marco (OpenCode).",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2026-07-30",
   "empresa": "Thinking Machines",
   "modelo": "Inkling Small",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://thinkingmachines.ai/news/inkling-small/",
   "impacto": "Versão menor e de pesos abertos do Inkling, perto do desempenho do original com cerca de um quarto do tamanho.",
   "motivo": "Ausente da planilha; ECI 150,7. Variante do Inkling (que é marco)."
  },
  {
   "data": "2026-08-05",
   "empresa": "Meta",
   "modelo": "Muse Code",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://research.meta.ai/blog/introducing-muse-code-and-muse-spark-1-2",
   "impacto": "Agente de programação de terminal da Meta, movido pelo Muse Spark 1.2, com subagentes persistentes em segundo plano. Saiu da beta em 31/08.",
   "motivo": "Agente de código de laboratório de fronteira, em beta."
  },
  {
   "data": "2026-08-13",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek Harness",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://x.com/deepseek_ai/status/2087887408440164663",
   "impacto": "Primeira versão (0.1, prévia aberta) do harness de agentes da DeepSeek, lançada com o DeepSeek-V4-Pro-0813. A versão de desktop veio em 02/10.",
   "motivo": "Agente de laboratório chinês em prévia; o Desktop de 02/10 já está na régua."
  },
  {
   "data": "2025-12-11",
   "empresa": "OpenAI",
   "modelo": "GPT-5.2 Pro",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-gpt-5-2/",
   "impacto": "Versão de mais raciocínio do GPT-5.2, para assinantes Pro e pela API. Retomou a liderança da Epoch AI com o maior salto do período (ECI 157,3, contra 153,0 do Gemini 3 Pro). Em janeiro de 2026 foi o modelo usado para resolver, quase sozinho, problemas de Erdős que estavam abertos (#728 e #281), segundo Terence Tao: problemas acessíveis, mas a primeira vez que a IA resolveu questões abertas de matemática de forma inequívoca.",
   "motivo": "História própria, além do irmão: liderou a Epoch AI e marcou a entrada da IA na matemática de pesquisa."
  },
  {
   "data": "2026-03-05",
   "empresa": "OpenAI",
   "modelo": "GPT-5.4 Pro",
   "categoria": "modelo",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-gpt-5-4/",
   "impacto": "Versão de mais raciocínio do GPT-5.4, para assinantes Pro e pela API. Liderou a Epoch AI (ECI 160,2) até o GPT-5.5 Pro, em abril.",
   "motivo": "Irmão do GPT-5.4; liderou a Epoch AI por sete semanas."
  },
  {
   "data": "2026-04-23",
   "empresa": "OpenAI",
   "modelo": "GPT-5.5 Pro",
   "categoria": "modelo",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-gpt-5-5/",
   "impacto": "Versão de mais raciocínio do GPT-5.5, para assinantes Pro, Business e Enterprise e, desde 24/04, pela API. Liderou a Epoch AI (ECI 162,7) até o Claude Fable 5, em junho.",
   "motivo": "Irmão do GPT-5.5; liderou a Epoch AI por sete semanas."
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
      if (!ensaio) destino.appendRow(_rowFromObj(hp, obj));
      existentes[chave] = true;
      rel.push([R.id, 'pendente', chave, 'novo', '', nivel.toLowerCase(), ensaio ? 'ensaio' : 'inserido', p.motivo]);
    });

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
