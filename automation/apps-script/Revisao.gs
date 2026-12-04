/* Revisão da régua (2026-12-04-contagem). GERADO por automation/revisao/gerar.mjs a partir de
   automation/revisao/2026-12-04-contagem.json: edite o JSON e gere de novo, não este arquivo.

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
 "id": "2026-12-04-contagem",
 "direto": true,
 "mudancas": [
  {
   "grupo": "A",
   "data": "2025-06-01",
   "empresa": "MiniMax",
   "modelo": "MiniMax-M1",
   "set": {
    "data": "2025-06-16",
    "impacto": "O MiniMax-M1 foi aberto em variantes com orçamentos de raciocínio de 40 mil e 80 mil tokens e janela de entrada de um milhão de tokens."
   },
   "motivo": "A referência do lote situa a abertura pública das duas variantes em 16 de junho. https://www.minimax.io/news/minimaxm1"
  },
  {
   "grupo": "A",
   "data": "2025-06-10",
   "empresa": "Mistral",
   "modelo": "Magistral",
   "set": {
    "modelo": "Magistral Medium"
   },
   "motivo": "O anúncio identifica Magistral Medium como o modelo mais capaz, acessível no Le Chat e pela API. Magistral Small tem pesos públicos e entra em linha própria. https://mistral.ai/news/magistral"
  },
  {
   "grupo": "A",
   "data": "2025-10-29",
   "empresa": "Cursor",
   "modelo": "Cursor 2.0",
   "set": {
    "status": "secundario"
   },
   "motivo": "Versão nova do IDE já registrado como Cursor 1.0, comparável a OpenCode 2.0 na régua de 2026. Composer é outro produto e já tem linha própria."
  },
  {
   "grupo": "A",
   "data": "2026-04-24",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek V4",
   "set": {
    "modelo": "DeepSeek-V4-Pro"
   },
   "motivo": "O changelog identifica dois modelos na estreia. A linha principal corresponde ao Pro e a proposta separada registra o Flash. https://api-docs.deepseek.com/updates/"
  },
  {
   "grupo": "A",
   "data": "2026-07-01",
   "empresa": "Mistral",
   "modelo": "Leanstral 1.5",
   "set": {
    "data": "2026-07-02"
   },
   "motivo": "O anúncio oficial no blog da Mistral é de 2 de julho de 2026, não de 1º de julho."
  },
  {
   "grupo": "A",
   "data": "2026-10-05",
   "empresa": "Reflection AI",
   "modelo": "Beam 1.0",
   "set": {
    "data": "2026-10-16"
   },
   "motivo": "O anúncio de 5 de outubro era prévia com lista de espera; os pesos e o acesso público só saíram em 16 de outubro."
  }
 ],
 "pendentes": [
  {
   "data": "2025-01-06",
   "empresa": "NVIDIA",
   "modelo": "NVIDIA Cosmos",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-world-foundation-model-platform-to-accelerate-physical-ai-development?_bhlid=9bc62148150b31a980f6e1ddf53de9db25910323",
   "impacto": "A NVIDIA abriu os primeiros pesos de modelos de mundo Cosmos para gerar vídeos de ambientes físicos a partir de texto, imagens e vídeo. A distribuição incluiu modelos de difusão e autorregressivos.",
   "motivo": "Primeira geração aberta da série de simulação física Cosmos."
  },
  {
   "data": "2025-01-08",
   "empresa": "Stability AI",
   "modelo": "Stable Point Aware 3D",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stable-point-aware-3d",
   "impacto": "O SPAR3D gera objetos tridimensionais a partir de uma imagem e permite editar a nuvem de pontos durante a reconstrução. A empresa ofereceu pesos, código e API.",
   "motivo": "Modelo especializado em geração de objetos 3D com acesso público."
  },
  {
   "data": "2025-01-13",
   "empresa": "Kyutai",
   "modelo": "Helium-1 Preview",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/blog/2025-01-13-helium/",
   "impacto": "Modelo multilíngue de 2 bilhões de parâmetros para execução local, lançado em prévia com pesos abertos.",
   "motivo": "Prévia pública de modelo compacto de laboratório sem trilha própria."
  },
  {
   "data": "2025-01-13",
   "empresa": "Mistral",
   "modelo": "Codestral 25.01",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/codestral-2501",
   "impacto": "Atualizou a geração e o preenchimento de trechos de código no editor, com acesso pela API Codestral.",
   "motivo": "Atualização relevante da série especializada em programação."
  },
  {
   "data": "2025-01-15",
   "empresa": "MiniMax",
   "modelo": "MiniMax-01",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "A família aberta inclui o Text-01, com atenção híbrida e até 4 milhões de tokens na inferência, e o VL-01, que combina imagens e texto na conversa.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-01-15",
   "empresa": "Shengshu",
   "modelo": "Vidu 2.0",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://www.prnewswire.com/news-releases/shengshu-technology-announces-vidu-2-0--offering-the-industrys-fastest-generative-video-302351677.html",
   "impacto": "Nova geração do Vidu para animar imagens e criar vídeos mantendo a identidade de múltiplos elementos de referência.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-01-15",
   "empresa": "Luma",
   "modelo": "Ray2",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://lumalabs.ai/changelog/introducing-ray2",
   "impacto": "Geração de vídeo com nova arquitetura multimodal, disponível na Dream Machine para assinantes na web e no iOS.",
   "motivo": "Nova geração principal da família de vídeo da Luma."
  },
  {
   "data": "2025-01-15",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM3-8B-Instruct",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.shlab.org.cn/news/5444043",
   "impacto": "Terceira geração da família InternLM, com 8 bilhões de parâmetros treinados em apenas 4 trilhões de tokens e um modo de raciocínio profundo integrado à conversa. Os pesos foram abertos sob Apache 2.0 e o modelo ficou disponível no chat da InternLM.",
   "motivo": "Nova geração do modelo principal de linguagem do laboratório; marco pela regra de modelo principal de laboratório acompanhado."
  },
  {
   "data": "2025-01-15",
   "empresa": "iFlytek",
   "modelo": "Spark X1",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "http://ah.news.cn/20250115/45c5f881faab48d8b4995064bfd8cfea/c.html",
   "impacto": "Primeiro modelo de raciocínio profundo da iFlytek e o primeiro modelo generalista chinês desse porte treinado inteiramente em computação doméstica (Huawei Ascend 910B). Ficou disponível no app e na API.",
   "motivo": "Primeiro modelo de raciocínio da empresa, um “primeiro” claro."
  },
  {
   "data": "2025-01-15",
   "empresa": "Microsoft",
   "modelo": "Microsoft 365 Copilot Chat",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.microsoft.com/en-us/copilot/blog/2025/01/15/copilot-for-all-introducing-microsoft-365-copilot-chat/?msockid=2ecf837c9b5b6cce30c595ce9a726d89",
   "impacto": "O chat de trabalho passou a reunir conversas com fontes da web e agentes com cobrança por uso para organizações com conta Microsoft.",
   "motivo": "Nova edição de uma ferramenta existente com distribuição e acesso próprios."
  },
  {
   "data": "2025-01-15",
   "empresa": "iFlytek",
   "modelo": "Spark Voice Simultaneous Interpretation",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "http://ah.news.cn/20250115/45c5f881faab48d8b4995064bfd8cfea/c.html",
   "impacto": "Modelo de interpretação simultânea de fala de ponta a ponta, com latência abaixo de 5 segundos, lançado junto com o X1 e usado em educação e saúde.",
   "motivo": "Lançamento de mídia fora da linha principal de linguagem."
  },
  {
   "data": "2025-01-21",
   "empresa": "Google",
   "modelo": "Gemini 2.0 Flash Thinking Experimental (01-21)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "A prévia do Flash Thinking passou a aceitar até um milhão de tokens de entrada na API.",
   "motivo": "Atualização relevante da janela de contexto do experimental aberto em dezembro de 2024."
  },
  {
   "data": "2025-01-21",
   "empresa": "Tencent",
   "modelo": "Hunyuan3D 2.0",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Sistema aberto de geração de ativos 3D que combina um modelo de forma com síntese de textura para produzir ativos texturizados em alta resolução a partir de imagens.",
   "motivo": "Lançamento de mídia 3D fora da linha principal do laboratório."
  },
  {
   "data": "2025-01-22",
   "empresa": "ByteDance",
   "modelo": "Doubao-1.5-pro",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Modelo de mistura de especialistas que foi o principal da ByteDance no início de 2025, com visão e fala de ponta a ponta e foco em custo por token. Chegou pelo Volcano Engine.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-01-23",
   "empresa": "OpenAI",
   "modelo": "Operator",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-operator/",
   "impacto": "Assinantes Pro nos Estados Unidos puderam delegar tarefas a um agente que lia páginas, clicava e preenchia formulários em um navegador próprio.",
   "motivo": "Marco pelo novo modo de uso do navegador. O acesso por assinatura já valia na prévia."
  },
  {
   "data": "2025-01-23",
   "empresa": "Perplexity",
   "modelo": "Perplexity Assistant",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://twitter.com/perplexity_ai/status/1882466907938541596",
   "impacto": "O assistente para Android usa contexto da tela ou da câmera e executa tarefas em outros aplicativos a partir de um pedido.",
   "motivo": "Agente que expande a busca da Perplexity para ações no telefone."
  },
  {
   "data": "2025-01-23",
   "empresa": "OpenAI",
   "modelo": "Computer-Using Agent (CUA)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/computer-using-agent/",
   "impacto": "O modelo de uso de computador estreou no Operator para assinantes Pro nos EUA. Recebia a tela do navegador e gerava ações de mouse e teclado.",
   "motivo": "Modelo especializado com uso público por meio de uma ferramenta distinta."
  },
  {
   "data": "2025-01-27",
   "empresa": "DeepSeek",
   "modelo": "Janus-Pro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/deepseek-ai/Janus",
   "impacto": "Os modelos de 1B e 7B interpretam imagens e também geram imagens a partir de texto.",
   "motivo": "Modelo multimodal especializado fora da linha principal de linguagem da DeepSeek."
  },
  {
   "data": "2025-01-27",
   "empresa": "Pika",
   "modelo": "Pika 2.1",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://twitter.com/pika_labs/status/1883922956818211082",
   "impacto": "A atualização do gerador de vídeo acrescentou saída em 1080p e melhorias na representação de pessoas e movimentos, com acesso no site da Pika.",
   "motivo": "Atualização relevante da geração Pika 2.0."
  },
  {
   "data": "2025-01-28",
   "empresa": "Alibaba",
   "modelo": "Qwen2.5-Max",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://qwenlm.github.io/blog/qwen2.5-max/",
   "impacto": "A Alibaba abriu seu modelo de mistura de especialistas no Qwen Chat e na API do Model Studio.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-01-28",
   "empresa": "Alibaba",
   "modelo": "Qwen2.5-VL",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen3-VL",
   "impacto": "A família visual responde a perguntas sobre imagens, documentos e vídeos nas variantes Instruct de 3B, 7B, 32B e 72B.",
   "motivo": "Família especializada em compreensão visual dentro da série Qwen2.5."
  },
  {
   "data": "2025-01-30",
   "empresa": "Mistral",
   "modelo": "Mistral Small 3",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/mistral-small-3",
   "impacto": "Modelo de 24 bilhões de parâmetros otimizado para baixa latência, lançado por API e com pesos sob Apache 2.0.",
   "motivo": "Geração nova da série Small, que também aparece como marco em 2026."
  },
  {
   "data": "2025-02-02",
   "empresa": "OpenAI",
   "modelo": "Deep research",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-deep-research/",
   "impacto": "O ChatGPT Pro passou a pesquisar em várias etapas na web e a entregar um relatório com referências para o usuário conferir.",
   "motivo": "Agente de pesquisa que introduziu um fluxo de trabalho próprio no ChatGPT."
  },
  {
   "data": "2025-02-04",
   "empresa": "Physical Intelligence",
   "modelo": "π₀",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://www.physicalintelligence.company/blog/openpi",
   "impacto": "Modelo de visão, linguagem e ação para diferentes robôs, apresentado em 2024. A empresa publicou os pesos e o código de inferência em fevereiro.",
   "motivo": "Primeiro modelo principal do laboratório, datado pela liberação pública."
  },
  {
   "data": "2025-02-05",
   "empresa": "Google",
   "modelo": "Gemini 2.0 Pro Experimental",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-model-updates-february-2025/",
   "impacto": "O modelo experimental de maior capacidade da geração 2.0 chegou ao AI Studio, ao Vertex AI e ao Gemini Advanced, com contexto de dois milhões de tokens.",
   "motivo": "Nível Pro da geração 2.0, distinto do Flash que inaugurou a série em 2024."
  },
  {
   "data": "2025-02-06",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot agent mode",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://github.blog/changelog/2025-02-06-next-edit-suggestions-agent-mode-and-prompts-files-for-github-copilot-in-vs-code-january-release-v0-24/",
   "impacto": "A edição Insiders do VS Code passou a permitir que o Copilot editasse vários arquivos, propusesse comandos e corrigisse erros durante a tarefa.",
   "motivo": "Novo modo de programar com um agente dentro do IDE, distinto do agente assíncrono de issues lançado em maio."
  },
  {
   "data": "2025-02-06",
   "empresa": "Kyutai",
   "modelo": "Hibiki",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://kyutai.org/assets/pdfs/CP_060225_ENG.pdf#page=1",
   "impacto": "Modelo aberto para tradução simultânea de fala do francês para o inglês, preservando características da voz. O comunicado da Kyutai já registra a distribuição de código e pesos em 6 de fevereiro.",
   "motivo": "Primeira família do laboratório para tradução simultânea de voz no dispositivo."
  },
  {
   "data": "2025-02-06",
   "empresa": "Mistral",
   "modelo": "Le Chat para iOS e Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/all-new-le-chat/",
   "impacto": "O assistente Le Chat passou a ter aplicativos para iPhone e Android, com busca na web e geração de conteúdo.",
   "motivo": "Novos clientes do assistente lançado em 2024."
  },
  {
   "data": "2025-02-11",
   "empresa": "MiniMax",
   "modelo": "Hailuo 01 Director",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "As variantes T2V-01-Director e I2V-01-Director permitem controlar movimentos de câmera em vídeos gerados a partir de texto ou de uma imagem.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-02-11",
   "empresa": "Allen AI",
   "modelo": "OLMoE para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/olmoe-app",
   "impacto": "Aplicativo aberto que executa o OLMoE localmente em iPhones e iPads compatíveis, com conversa privada no dispositivo.",
   "motivo": "Cliente móvel de uso direto, distinto dos pesos do modelo."
  },
  {
   "data": "2025-02-12",
   "empresa": "Adobe",
   "modelo": "Firefly Video Model",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://news.adobe.com/news/2025/02/firefly-web-app-commercially-safe",
   "impacto": "O modelo de vídeo da Adobe abriu em beta pública no Firefly para gerar filmagens a partir de texto ou imagem.",
   "motivo": "Primeiro modelo público de geração de vídeo da família Firefly."
  },
  {
   "data": "2025-02-12",
   "empresa": "Deepgram",
   "modelo": "Nova-3",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://developers.deepgram.com/changelog/2025/2/12",
   "impacto": "Nova geração de transcrição multilíngue por API, com suporte à incorporação de termos específicos do usuário.",
   "motivo": "Versão principal da família de reconhecimento de fala da Deepgram."
  },
  {
   "data": "2025-02-13",
   "empresa": "Google",
   "modelo": "Veo 2",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://blog.youtube/news-and-events/veo-2-shorts/?_bhlid=c925693fd137326bc4e0fe63c9aac048838f44af",
   "impacto": "O modelo anunciado em dezembro chegou aos criadores de Shorts pelo Dream Screen, para gerar fundos e clipes independentes a partir de texto.",
   "motivo": "Nova geração da família de vídeo Veo. A integração do YouTube abriu um canal público após a lista de espera do VideoFX."
  },
  {
   "data": "2025-02-14",
   "empresa": "Perplexity",
   "modelo": "Deep Research",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.perplexity.ai/en-GB/hub/blog/introducing-perplexity-deep-research",
   "impacto": "Agente que faz buscas sucessivas, consulta fontes e prepara um relatório, com acesso gratuito limitado e cota maior para assinantes.",
   "motivo": "Primeiro fluxo de pesquisa autônoma da Perplexity aberto ao público."
  },
  {
   "data": "2025-02-14",
   "empresa": "Nous Research",
   "modelo": "DeepHermes 3",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/NousResearch/DeepHermes-3-Llama-3-8B-Preview",
   "impacto": "Prévia de 8 bilhões de parâmetros baseada no Llama 3.1, que alterna entre respostas diretas e raciocínio longo no mesmo checkpoint por meio de um prompt de sistema. Os pesos foram publicados no Hugging Face sob a licença Llama 3.",
   "motivo": "Prévia de modelo compacto de raciocínio; secundário pela regra de versão/variante e de modelo aberto de laboratório sem trilha própria."
  },
  {
   "data": "2025-02-15",
   "empresa": "MiniMax",
   "modelo": "Image-01",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "Modelo de texto para imagem disponível na API em múltiplos formatos.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-02-17",
   "empresa": "StepFun",
   "modelo": "Step-Audio",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/stepfun-ai/Step-Audio",
   "impacto": "A família aberta inclui Chat para diálogo falado em múltiplos turnos e TTS-3B para síntese de fala expressiva.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-02-17",
   "empresa": "StepFun",
   "modelo": "Step-Video",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/stepfun-ai/Step-Video-T2V",
   "impacto": "O gerador aberto de 30B estreou com as variantes T2V e T2V-Turbo para vídeo a partir de texto e recebeu depois a variante TI2V para usar imagens como ponto de partida.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-02-17",
   "empresa": "Mistral",
   "modelo": "Mistral Saba",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/mistral-saba",
   "impacto": "Modelo de 24 bilhões de parâmetros voltado ao árabe e a idiomas do sul da Ásia, com acesso por API.",
   "motivo": "Modelo especializado por idioma e região."
  },
  {
   "data": "2025-02-19",
   "empresa": "Microsoft",
   "modelo": "Muse",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://www.microsoft.com/en-us/research/blog/introducing-muse-our-first-generative-ai-model-designed-for-gameplay-ideation/?msockid=2a0e188118286f731e580ecc19c26ebf",
   "impacto": "A Microsoft publicou pesos e um demonstrador do modelo treinado em Bleeding Edge para gerar sequências de jogo condicionadas a imagens e comandos de controle.",
   "motivo": "Primeiro modelo generativo próprio da Microsoft para simular jogabilidade."
  },
  {
   "data": "2025-02-19",
   "empresa": "Google",
   "modelo": "PaliGemma 2 mix",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/introducing-paligemma-2-mix/",
   "impacto": "A família aberta recebeu versões ajustadas para responder sobre imagens, criar legendas e executar várias tarefas visuais sem ajuste adicional.",
   "motivo": "Atualização da família PaliGemma 2 com capacidade de uso direto."
  },
  {
   "data": "2025-02-20",
   "empresa": "Hugging Face",
   "modelo": "SmolVLM2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/blog/smolvlm2",
   "impacto": "Modelos compactos de visão e linguagem que descrevem vídeos e respondem a perguntas sobre os quadros. A família inclui versões de 256 milhões, 500 milhões e 2,2 bilhões de parâmetros.",
   "motivo": "Família multimodal aberta para uso local."
  },
  {
   "data": "2025-02-25",
   "empresa": "Alibaba",
   "modelo": "Wan2.1",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://github.com/Wan-Video/Wan2.1",
   "impacto": "A geração de vídeo com pesos abertos inclui T2V de 1,3B e 14B e I2V de 14B em 480p e 720p, com adições posteriores para transição entre quadros (FLF2V de 14B em 720p) e criação e edição condicionadas (VACE de 1,3B e 14B).",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-02-25",
   "empresa": "Google",
   "modelo": "Gemini Code Assist for individuals",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-code-assist-free/",
   "impacto": "A edição gratuita para desenvolvedores individuais levou assistência de programação ao VS Code e aos IDEs da JetBrains.",
   "motivo": "Nova edição pública de uma ferramenta de programação existente."
  },
  {
   "data": "2025-02-25",
   "empresa": "Replit",
   "modelo": "Replit Agent v2",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://replit.com/blog/agent-v2",
   "impacto": "A versão 2 trouxe prévia visual do aplicativo durante a geração. Qualquer assinante podia ativar o Explorer Mode para experimentar.",
   "motivo": "Versão nova de agente existente, com adesão direta à prévia paga."
  },
  {
   "data": "2025-02-26",
   "empresa": "Hume AI",
   "modelo": "Octave",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://www.hume.ai/blog/octave-the-first-text-to-speech-model-that-understands-what-its-saying",
   "impacto": "Modelo de síntese que usa o contexto do texto para determinar a interpretação, criar vozes e variar a emoção.",
   "motivo": "Estreia de uma família de síntese de fala com controle por instruções."
  },
  {
   "data": "2025-02-26",
   "empresa": "Inception Labs",
   "modelo": "Mercury Coder Small",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.inceptionlabs.ai/blog/introducing-mercury",
   "impacto": "O primeiro lançamento da Inception Labs levou geração de código por difusão ao playground, produzindo blocos de texto em paralelo.",
   "motivo": "Estreia comercial do laboratório, com o nível mais capaz da dupla Small e Mini."
  },
  {
   "data": "2025-02-26",
   "empresa": "IBM",
   "modelo": "Granite Vision 3.2",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://newsroom.ibm.com/2025-02-26-ibm-expands-granite-model-family-with-new-multi-modal-and-reasoning-ai-built-for-the-enterprise",
   "impacto": "O modelo visual de dois bilhões de parâmetros passou a responder perguntas sobre gráficos, tabelas e documentos, com pesos Apache 2.0.",
   "motivo": "Irmão multimodal especializado do Granite 3.2 de linguagem."
  },
  {
   "data": "2025-02-26",
   "empresa": "ElevenLabs",
   "modelo": "Scribe v1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/meet-scribe",
   "impacto": "Primeiro modelo de transcrição da ElevenLabs, com identificação de locutores e marcação de eventos sonoros em 99 idiomas.",
   "motivo": "Modelo especializado de reconhecimento de fala, modalidade coberta pela categoria áudio."
  },
  {
   "data": "2025-02-27",
   "empresa": "OpenAI",
   "modelo": "GPT-4.5",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-gpt-4-5/",
   "impacto": "A prévia chegou ao ChatGPT Pro e à API. A OpenAI ampliou o pré-treinamento para melhorar o diálogo e a precisão factual.",
   "motivo": "Versão principal da série GPT com acesso público desde a prévia."
  },
  {
   "data": "2025-02-27",
   "empresa": "Sesame",
   "modelo": "Conversational Speech Model",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://www.sesame.com/journal/crossing-the-uncanny-valley-of-voice",
   "impacto": "Demonstração pública de conversa por voz com timbre e prosódia expressivos, oferecida pelos personagens Maya e Miles.",
   "motivo": "Primeira demonstração utilizável da família de voz da Sesame."
  },
  {
   "data": "2025-02-27",
   "empresa": "Cohere",
   "modelo": "Command R7B Arabic",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/command-r7b-arabic",
   "impacto": "Modelo compacto de pesos abertos dedicado ao árabe, com suporte a tarefas de geração e recuperação de informação.",
   "motivo": "Especialização linguística da família Command R7B."
  },
  {
   "data": "2025-02-27",
   "empresa": "Ideogram",
   "modelo": "Ideogram 2a",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://replicate.com/ideogram-ai/ideogram-v2a?prediction=1yv65m0qx5rmc0cn8wr9eqa3vw",
   "impacto": "Versão rápida e de menor custo para gerar imagens com texto e composições de design. A API de distribuição registra uma geração feita no dia da estreia.",
   "motivo": "Variante da geração Ideogram 2, com uso público confirmado na API."
  },
  {
   "data": "2025-02-27",
   "empresa": "Pika",
   "modelo": "Pika 2.2",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://twitter.com/pika_labs/status/1895156950431867318",
   "impacto": "Passou a gerar vídeos de até dez segundos em 1080p e a interpolar imagens de referência com Pikaframes.",
   "motivo": "Revisão da geração Pika 2 com controle temporal novo."
  },
  {
   "data": "2025-03-04",
   "empresa": "Cohere",
   "modelo": "Aya Vision",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://docs.cohere.com/changelog/aya-vision-announcement",
   "impacto": "Família multilíngue de visão e linguagem, em versões de 8 e 32 bilhões de parâmetros, que responde em texto sobre imagens.",
   "motivo": "Expansão multimodal relevante de uma família aberta de pesquisa."
  },
  {
   "data": "2025-03-04",
   "empresa": "Zhipu AI",
   "modelo": "CogView-4",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/zai-org/CogView4",
   "impacto": "Modelo aberto de 6B parâmetros para texto-imagem, com suporte nativo a chinês e geração de caracteres chineses, licença Apache 2.0. Foi o primeiro modelo de imagem da Zhipu sob Apache 2.0.",
   "motivo": "Lançamento de mídia fora da linha principal de linguagem da Zhipu; secundário pela regra de mídia especializada."
  },
  {
   "data": "2025-03-05",
   "empresa": "AMD",
   "modelo": "Instella",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://rocm.blogs.amd.com/artificial-intelligence/introducing-instella-3B/README.html",
   "impacto": "Família de modelos de linguagem de 3 bilhões de parâmetros treinados pela AMD, com pesos, dados, configurações e código públicos.",
   "motivo": "Primeira família desse porte integralmente aberta pelo laboratório."
  },
  {
   "data": "2025-03-05",
   "empresa": "Lightricks",
   "modelo": "LTX-Video 0.9.5",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/Lightricks/LTX-Video",
   "impacto": "A nova distribuição dos pesos do LTX-Video melhorou a qualidade e passou a permitir uso comercial sob OpenRAIL-M.",
   "motivo": "Snapshot com mudança nas condições de uso e na qualidade."
  },
  {
   "data": "2025-03-06",
   "empresa": "Amazon",
   "modelo": "Amazon Q Developer CLI agent",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2025/03/amazon-q-developer-cli-agent-command-line/",
   "impacto": "O cliente de terminal ganhou um agente capaz de ler e escrever arquivos, chamar ferramentas e executar comandos para concluir uma tarefa.",
   "motivo": "Primeiro fluxo de trabalho com agente executor no terminal do Amazon Q."
  },
  {
   "data": "2025-03-06",
   "empresa": "AI21",
   "modelo": "Jamba Large 1.6",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://www.ai21.com/blog/introducing-jamba-1-6/",
   "impacto": "Nova versão do modelo híbrido de atenção e camadas de espaço de estados, com contexto de 256 mil tokens e acesso pelo AI21 Studio ou pelos pesos.",
   "motivo": "Versão principal da família Jamba e nível mais capaz do anúncio."
  },
  {
   "data": "2025-03-06",
   "empresa": "Google",
   "modelo": "Chirp 3: HD voices",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.cloud.google.com/text-to-speech/docs/release-notes",
   "impacto": "O serviço de voz do Google Cloud passou a oferecer oito vozes em 31 variantes linguísticas na geração Chirp 3.",
   "motivo": "Versão relevante da família de síntese de fala, com cobertura multilíngue ampliada."
  },
  {
   "data": "2025-03-06",
   "empresa": "AI21",
   "modelo": "Jamba Mini 1.6",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.ai21.com/blog/introducing-jamba-1-6/",
   "impacto": "Nível compacto da geração Jamba 1.6 para trabalhar com documentos longos, também disponível para download.",
   "motivo": "Irmão Mini do Jamba Large 1.6."
  },
  {
   "data": "2025-03-06",
   "empresa": "Tencent",
   "modelo": "HunyuanVideo-I2V",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Modelo aberto de imagem para vídeo baseado no HunyuanVideo, publicado com código de inferência, pesos e código de treino de LoRA.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-03-07",
   "empresa": "Cartesia",
   "modelo": "Sonic-2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://docs.cartesia.ai/build-with-cartesia/tts-models/older-models",
   "impacto": "Segunda geração da síntese de fala em tempo real da Cartesia, com voz multilíngue por API.",
   "motivo": "Geração principal de uma família de voz de referência."
  },
  {
   "data": "2025-03-07",
   "empresa": "Cartesia",
   "modelo": "Sonic Turbo",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.cartesia.ai/build-with-cartesia/tts-models/older-models",
   "impacto": "Nível de baixa latência da síntese de voz da Cartesia, disponibilizado na mesma data de Sonic-2.",
   "motivo": "Irmão Turbo de primeira ordem."
  },
  {
   "data": "2025-03-10",
   "empresa": "Reka",
   "modelo": "Reka Flash 3",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://reka.ai/news/introducing-reka-flash",
   "impacto": "Modelo de raciocínio de 21 bilhões de parâmetros para conversa, código e chamadas de funções, publicado sob Apache 2.0.",
   "motivo": "Geração nova de uma família própria da Reka com acesso público aos pesos."
  },
  {
   "data": "2025-03-11",
   "empresa": "OpenAI",
   "modelo": "GPT-4o mini search preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/new-tools-for-building-agents/",
   "impacto": "A versão mini ofereceu busca na web e respostas com fontes com menor custo na API de chat.",
   "motivo": "Nível mini com nome e preço próprios no anúncio de busca."
  },
  {
   "data": "2025-03-11",
   "empresa": "OpenAI",
   "modelo": "GPT-4o search preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/new-tools-for-building-agents/",
   "impacto": "A API de chat passou a oferecer uma versão do GPT-4o que consulta a web e traz referências nas respostas.",
   "motivo": "Variante especializada em busca do modelo de linguagem."
  },
  {
   "data": "2025-03-12",
   "empresa": "Google",
   "modelo": "Gemma 3",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-3/?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "O Google publicou pesos de 1, 4, 12 e 27 bilhões de parâmetros. As três versões maiores recebem imagens e texto e aceitam até 128 mil tokens.",
   "motivo": "Nova geração principal da família aberta Gemma."
  },
  {
   "data": "2025-03-12",
   "empresa": "Google",
   "modelo": "Gemini 2.0 Flash Experimental Image Generation",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "Desenvolvedores puderam testar geração e edição de imagens em diálogo com o Flash no AI Studio e na API.",
   "motivo": "Variante experimental de mídia com saída diferente da do Flash de texto."
  },
  {
   "data": "2025-03-13",
   "empresa": "Cohere",
   "modelo": "Command A",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://cohere.com/blog/command-a",
   "impacto": "Modelo de 111 bilhões de parâmetros para geração de texto, busca em documentos e uso de ferramentas. Chegou à plataforma da Cohere e ao Hugging Face.",
   "motivo": "Nova geração principal da família Command."
  },
  {
   "data": "2025-03-13",
   "empresa": "Allen AI",
   "modelo": "Olmo 2 32B",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://docs.allenai.org/release_notes/olmo-release-notes/index.html",
   "impacto": "A família aberta ganhou um modelo de 32 bilhões de parâmetros, treinado com até seis trilhões de tokens. Pesos, dados e receita de treinamento foram publicados.",
   "motivo": "Expansão em lançamento próprio da geração de 2024, com novo patamar de capacidade para a família."
  },
  {
   "data": "2025-03-13",
   "empresa": "Sesame",
   "modelo": "CSM-1B",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/SesameAILabs/csm",
   "impacto": "A Sesame disponibilizou os pesos da variante de 1 bilhão de parâmetros para gerar fala condicionada a texto e áudio.",
   "motivo": "Lançamento aberto com capacidade e distribuição distintas da demonstração conversacional."
  },
  {
   "data": "2025-03-16",
   "empresa": "Baidu",
   "modelo": "ERNIE 4.5",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://www.prnewswire.com/news-releases/baidu-unveils-ernie-4-5-and-reasoning-model-ernie-x1--makes-ernie-bot-free-ahead-of-schedule-302402490.html?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "A Baidu liberou gratuitamente seu novo modelo multimodal no ERNIE Bot.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-03-16",
   "empresa": "Baidu",
   "modelo": "ERNIE X1",
   "categoria": "modelo",
   "sugestao": "secundario",
   "referencia": "https://www.prnewswire.com/news-releases/baidu-unveils-ernie-4-5-and-reasoning-model-ernie-x1--makes-ernie-bot-free-ahead-of-schedule-302402490.html?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "Primeiro modelo de raciocínio profundo da Baidu, disponibilizado no mesmo chat público do ERNIE 4.5.",
   "motivo": "Modelo de raciocínio anunciado com o ERNIE 4.5, que é o modelo principal da Baidu no lançamento."
  },
  {
   "data": "2025-03-16",
   "empresa": "NVIDIA",
   "modelo": "SANA-1.5",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/NVlabs/Sana",
   "impacto": "A NVIDIA liberou os pesos da SANA-1.5, família de difusão linear para texto-imagem em alta resolução, com versões de 1.6B e 4.8B sob licença Apache 2.0.",
   "motivo": "Modelo de imagem especializado da NVIDIA, sem mudar o topo da comparação; secundário pela regra de mídia que não é a principal da empresa."
  },
  {
   "data": "2025-03-17",
   "empresa": "Mistral",
   "modelo": "Mistral Small 3.1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/mistral-small-3-1",
   "impacto": "Acrescentou compreensão de imagens e ampliou a janela de contexto para 128 mil tokens. Os pesos foram publicados sob Apache 2.0.",
   "motivo": "Atualização multimodal relevante da geração Small 3."
  },
  {
   "data": "2025-03-18",
   "empresa": "NVIDIA",
   "modelo": "Isaac GR00T N1",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Isaac-GR00T-N1--the-Worlds-First-Open-Humanoid-Robot-Foundation-Model--and-Simulation-Frameworks-to-Speed-Robot-Development/default.aspx",
   "impacto": "A NVIDIA publicou um modelo para robôs humanoides que combina interpretação visual e de linguagem com geração de sequências de ações.",
   "motivo": "Primeiro modelo aberto da família GR00T para controle generalista de humanoides."
  },
  {
   "data": "2025-03-18",
   "empresa": "Google",
   "modelo": "Canvas no Gemini",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/gemini-collaboration-features/",
   "impacto": "O Gemini ganhou um espaço para editar documentos e código em diálogo e visualizar o resultado de páginas e aplicativos.",
   "motivo": "Novo ambiente de edição com uso direto dentro de um app existente."
  },
  {
   "data": "2025-03-18",
   "empresa": "NVIDIA",
   "modelo": "Cosmos Transfer1",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Major-Release-of-Cosmos-World-Foundation-Models-and-Physical-AI-Data-Tools/",
   "impacto": "Os pesos abertos permitiram gerar cenas fisicamente plausíveis com controle por entradas como mapas de profundidade e segmentação.",
   "motivo": "Ramificação especializada de Cosmos para geração controlada."
  },
  {
   "data": "2025-03-18",
   "empresa": "LG AI Research",
   "modelo": "EXAONE Deep",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://github.com/LG-AI-EXAONE/K-EXAONE-2.0/blob/main/README.md",
   "impacto": "Família de raciocínio com pesos de 2,4, 7,8 e 32 bilhões de parâmetros.",
   "motivo": "Série especializada de raciocínio do laboratório."
  },
  {
   "data": "2025-03-18",
   "empresa": "Stability AI",
   "modelo": "Stable Virtual Camera",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/introducing-stable-virtual-camera-multi-view-video-generation-with-3d-camera-control",
   "impacto": "Modelo de difusão que gera novas vistas em vídeo a partir de imagens e trajetórias de câmera. Os pesos e o código foram liberados para pesquisa.",
   "motivo": "Modelo especializado de vídeo disponível em prévia com pesos públicos."
  },
  {
   "data": "2025-03-18",
   "empresa": "Udio",
   "modelo": "Allegro v1.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://help.udio.com/en/articles/10748731-changelog-what-s-new-with-udio",
   "impacto": "Versão da família v1.5 voltada à geração mais rápida de músicas.",
   "motivo": "Variante de velocidade de uma geração existente."
  },
  {
   "data": "2025-03-20",
   "empresa": "OpenAI",
   "modelo": "gpt-4o-mini-transcribe",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-our-next-generation-audio-models/",
   "impacto": "Versão mini de transcrição oferecida na mesma API de áudio, com custo menor por minuto.",
   "motivo": "Nível mini com nome próprio no lançamento de transcrição."
  },
  {
   "data": "2025-03-20",
   "empresa": "OpenAI",
   "modelo": "gpt-4o-mini-tts",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-our-next-generation-audio-models/",
   "impacto": "Modelo de síntese de fala que aceita instruções sobre entonação, ritmo e estilo de voz.",
   "motivo": "Modelo especializado de áudio com saída distinta da dos transcritores."
  },
  {
   "data": "2025-03-20",
   "empresa": "OpenAI",
   "modelo": "gpt-4o-transcribe",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-our-next-generation-audio-models/",
   "impacto": "Modelo de fala para texto lançado na API com melhor reconhecimento de palavras e sotaques em relação ao Whisper.",
   "motivo": "Modelo especializado em transcrição, modalidade prevista no critério de áudio."
  },
  {
   "data": "2025-03-21",
   "empresa": "Kyutai",
   "modelo": "MoshiVis",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/moshivis/",
   "impacto": "O modelo de conversa por voz passou a interpretar imagens enquanto conversa. A Kyutai publicou pesos e código.",
   "motivo": "Extensão multimodal da família de voz Moshi."
  },
  {
   "data": "2025-03-24",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V3-0324",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "A atualização do V3 melhorou a escrita, a programação e a resolução de problemas matemáticos na API e no chat.",
   "motivo": "Atualização de um modelo anterior da mesma série."
  },
  {
   "data": "2025-03-25",
   "empresa": "Google",
   "modelo": "TxGemma",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://developers.googleblog.com/introducing-txgemma-open-models-improving-therapeutics-development/",
   "impacto": "O Google abriu modelos de 2B, 9B e 27B para pesquisa de terapias, incluindo variantes de conversa que respondem e explicam resultados em texto.",
   "motivo": "Primeira família Gemma aberta dedicada à análise conversacional de dados terapêuticos."
  },
  {
   "data": "2025-03-25",
   "empresa": "OpenAI",
   "modelo": "4o Image Generation",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-4o-image-generation/",
   "impacto": "O ChatGPT passou a gerar e editar imagens em diálogo, inclusive texto legível dentro da cena. A mesma tecnologia chegou depois à API como gpt-image-1.",
   "motivo": "Nova geração do gerador de imagens padrão do ChatGPT. O nome da API corresponde ao mesmo lançamento."
  },
  {
   "data": "2025-03-26",
   "empresa": "Ideogram",
   "modelo": "Ideogram 3.0",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://ideogram.ai/features/about/",
   "impacto": "Nova geração de imagens da Ideogram, com renderização de texto, fotorrealismo e referências de estilo.",
   "motivo": "Geração principal de uma família de imagem de referência."
  },
  {
   "data": "2025-03-31",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Act",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.aboutamazon.com/news/innovation-at-amazon/amazon-nova-website-sdk",
   "impacto": "O modelo que gera ações para operar um navegador ficou disponível aos desenvolvedores nos EUA por meio do SDK de pesquisa.",
   "motivo": "Modelo especializado com execução pública. O SDK é o meio de acesso ao modelo."
  },
  {
   "data": "2025-04-01",
   "empresa": "Runway",
   "modelo": "Gen-4",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://runway.com/changelog",
   "impacto": "A nova geração de vídeo chegou aos planos pagos, com controle de cenas e continuidade visual de personagens e objetos.",
   "motivo": "Geração principal da família de vídeo da Runway. O histórico do produto registra a abertura em 1º de abril."
  },
  {
   "data": "2025-04-02",
   "empresa": "MiniMax",
   "modelo": "Speech-02",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "O sintetizador de fala foi lançado em duas variantes, HD para fidelidade de voz e prosódia e Turbo para menor latência.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-04-03",
   "empresa": "Midjourney",
   "modelo": "Midjourney V7",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version",
   "impacto": "A sétima geração do modelo de imagem estreou em alfa pública antes de se tornar a versão padrão do Midjourney.",
   "motivo": "Nova geração principal da família de imagem do laboratório."
  },
  {
   "data": "2025-04-04",
   "empresa": "Microsoft",
   "modelo": "Copilot Search no Bing",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blogs.bing.com/search/2025/4/Introducing-Copilot-Search-in-Bing/",
   "impacto": "O Bing passou a combinar pesquisa tradicional e respostas geradas com links diretos para as fontes e sugestões de continuidade.",
   "motivo": "Nova interface de busca generativa de uso público."
  },
  {
   "data": "2025-04-05",
   "empresa": "Meta",
   "modelo": "Llama 4 Maverick",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://ai.meta.com/blog/llama-4-multimodal-intelligence/",
   "impacto": "A Meta publicou o modelo multimodal de mistura de especialistas, com 17 bilhões de parâmetros ativos e 128 especialistas.",
   "motivo": "Modelo de maior capacidade entre os dois Llama 4 disponibilizados no lançamento."
  },
  {
   "data": "2025-04-05",
   "empresa": "Meta",
   "modelo": "Llama 4 Scout",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/llama-4-multimodal-intelligence/",
   "impacto": "O Scout chegou com pesos para download, 17 bilhões de parâmetros ativos, 16 especialistas e contexto de até dez milhões de tokens.",
   "motivo": "Nível com nome próprio lançado junto ao Maverick."
  },
  {
   "data": "2025-04-07",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Reel 1.1",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2025/04/amazon-nova-reel-1-1/",
   "impacto": "A atualização do Bedrock passou a gerar vídeos com vários planos e até dois minutos, com instruções por plano ou um único texto para o conjunto.",
   "motivo": "Atualização relevante na duração e no controle da geração de vídeo."
  },
  {
   "data": "2025-04-07",
   "empresa": "Runway",
   "modelo": "Gen-4 Turbo",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://runway.com/changelog",
   "impacto": "Variante de geração de vídeo mais rápida e econômica, disponibilizada inclusive no plano gratuito.",
   "motivo": "Primeira variante Turbo da geração Gen-4."
  },
  {
   "data": "2025-04-07",
   "empresa": "Sakana AI",
   "modelo": "The AI Scientist-v2",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://sakana.ai/ai-scientist-first-publication/",
   "impacto": "O agente que conduz experimentos computacionais e redige artigos ganhou código aberto. A publicação científica havia sido anunciada em março.",
   "motivo": "Nova versão de um agente de pesquisa, datada pela entrega pública da implementação."
  },
  {
   "data": "2025-04-08",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Sonic",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2025/04/amazon-nova-sonic-speech-to-speech-conversations-bedrock/",
   "impacto": "O Bedrock recebeu um modelo que entende e gera fala em tempo real, preservando sinais como tom de voz e ritmo da conversa.",
   "motivo": "Primeiro modelo de fala para fala da família Nova."
  },
  {
   "data": "2025-04-09",
   "empresa": "Google",
   "modelo": "Firebase Studio",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://firebase.blog/posts/2025/04/introducing-firebase-studio",
   "impacto": "O ambiente de desenvolvimento no navegador incorporou o Project IDX e um agente para criar, testar e publicar protótipos de apps a partir de instruções.",
   "motivo": "IDE com um novo fluxo de desenvolvimento do protótipo à publicação."
  },
  {
   "data": "2025-04-10",
   "empresa": "Moonshot AI",
   "modelo": "Kimi-VL",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://www.kimi.com/en/blog/",
   "impacto": "O modelo visual A3B foi lançado nas variantes Instruct, para responder a instruções, e Thinking, para raciocinar sobre imagens e documentos.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-04-14",
   "empresa": "Microsoft",
   "modelo": "BitNet b1.58 2B4T",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://github.com/microsoft/BitNet",
   "impacto": "A Microsoft publicou o modelo de dois bilhões de parâmetros treinado desde o início com pesos ternários e quatro trilhões de tokens.",
   "motivo": "Primeiro BitNet oficial dessa escala com pesos públicos. O treinamento já usa a representação de baixa precisão."
  },
  {
   "data": "2025-04-14",
   "empresa": "NVIDIA",
   "modelo": "Nemotron-H",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/nvidia/Nemotron-H-8B-Base-8K/blob/9cfc14362311dccfb986cfeacccdea384d5fab8d/README.md",
   "impacto": "A família aberta de modelos de linguagem combinou camadas Mamba e Transformer para reduzir o custo de inferência. O primeiro modelo da série tinha 8 bilhões de parâmetros.",
   "motivo": "Nova família de linguagem própria da NVIDIA, com arquitetura e pesos públicos."
  },
  {
   "data": "2025-04-14",
   "empresa": "OpenAI",
   "modelo": "GPT-4.1",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/gpt-4-1/",
   "impacto": "A API recebeu um modelo com janela de um milhão de tokens e ganhos em programação e seguimento de instruções.",
   "motivo": "Modelo principal do anúncio da família GPT-4.1."
  },
  {
   "data": "2025-04-14",
   "empresa": "Zhipu AI",
   "modelo": "GLM-4-0414 / GLM-Z1",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://github.com/zai-org/GLM-4",
   "impacto": "O lançamento reuniu GLM-4 de 32B para diálogo e ferramentas, GLM-Z1 de 9B e 32B para raciocínio e Rumination de 32B para pesquisa prolongada, além das opções GLM-4 Air e Flash e GLM-Z1 Air, AirX e Flash na API.",
   "motivo": "Revisão da linha GLM-4 acompanhada de variantes especializadas em raciocínio."
  },
  {
   "data": "2025-04-14",
   "empresa": "ByteDance",
   "modelo": "Seed-Thinking-v1.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Primeiro modelo de raciocínio da Seed, treinado com aprendizado por reforço em larga escala para matemática, código, ciência e escrita. O Volcano Engine o serviu como Doubao-1.5-thinking-pro.",
   "motivo": "Versão especializada de raciocínio dentro da família Seed; entra como secundária."
  },
  {
   "data": "2025-04-15",
   "empresa": "Kuaishou",
   "modelo": "Kling AI 2.0 Master Edition",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-advances-20-era-empowering-everyone-tell-great-stories/",
   "impacto": "A nova geração ampliou o controle de movimento e permitiu editar elementos do vídeo com texto e imagens.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-04-15",
   "empresa": "Anthropic",
   "modelo": "Research no Claude",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/research",
   "impacto": "A beta nos planos pagos passou a combinar várias buscas na web e no contexto de trabalho para produzir respostas com referências.",
   "motivo": "Agente de pesquisa em beta aberta por assinatura nos países atendidos."
  },
  {
   "data": "2025-04-15",
   "empresa": "Google",
   "modelo": "Whisk Animate",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/video-generation/",
   "impacto": "Assinantes do Google One AI Premium puderam transformar imagens do Whisk em clipes de oito segundos com o Veo 2.",
   "motivo": "Nova ferramenta de animação em um produto criativo existente."
  },
  {
   "data": "2025-04-15",
   "empresa": "Kuaishou",
   "modelo": "Kolors 2.0",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-advances-20-era-empowering-everyone-tell-great-stories/",
   "impacto": "O gerador de imagens da Kuaishou incorporou redesenho local, expansão do enquadramento e transferência de estilo.",
   "motivo": "Nova versão da linha de imagem da Kuaishou, cuja principal família de mídia é a de vídeo Kling."
  },
  {
   "data": "2025-04-15",
   "empresa": "Lightricks",
   "modelo": "LTX-Video 0.9.6",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/Lightricks/LTX-Video",
   "impacto": "Novos pesos incluíram uma versão destilada para gerar vídeo em até oito passos e uma resolução padrão de 1216 × 704 a 30 quadros por segundo.",
   "motivo": "Atualização relevante de velocidade e resolução da família aberta."
  },
  {
   "data": "2025-04-15",
   "empresa": "Deepgram",
   "modelo": "Aura-2",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://deepgram.com/blog/introducing-aura-2-enterprise-text-to-speech",
   "impacto": "A Deepgram lançou o Aura-2, TTS para aplicações empresariais em tempo real, com mais de 40 vozes, pronúncia de termos e formatos específicos e latência abaixo de 200 ms. Disponível por API, com opções de nuvem, VPC e on-premise.",
   "motivo": "TTS fora da linha principal da Deepgram (a empresa é conhecida pelo STT Nova/Flux); secundário pela regra de mídia especializada."
  },
  {
   "data": "2025-04-16",
   "empresa": "IBM",
   "modelo": "Granite 3.3",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://community.ibm.com/community/user/blogs/nickolus-plowden/2025/04/16/ibm-granite-33-speech-recognition-refined-reason",
   "impacto": "A IBM publicou modelos de linguagem de 2B e 8B com raciocínio revisado e capacidade de completar lacunas no meio do texto.",
   "motivo": "Nova versão principal da série aberta Granite, entre os marcos 3.2 e 4.0."
  },
  {
   "data": "2025-04-16",
   "empresa": "IBM",
   "modelo": "Granite Speech 3.3",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://community.ibm.com/community/user/blogs/nickolus-plowden/2025/04/16/ibm-granite-33-speech-recognition-refined-reason",
   "impacto": "O modelo aberto de 8B combinou o Granite de linguagem com um codificador de áudio para transcrever e traduzir fala em texto.",
   "motivo": "Primeiro modelo de fala da série Granite. A modalidade é distinta da do modelo de linguagem."
  },
  {
   "data": "2025-04-16",
   "empresa": "JetBrains",
   "modelo": "Junie",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://blog.jetbrains.com/blog/2025/04/16/jetbrains-ides-go-ai/",
   "impacto": "Agente capaz de planejar e executar mudanças de código nos IDEs da JetBrains. A abertura pela assinatura veio após o programa de acesso antecipado.",
   "motivo": "Primeiro agente de programação integrado da JetBrains com acesso por assinatura."
  },
  {
   "data": "2025-04-16",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternVL3",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.shlab.org.cn/news/5444073",
   "impacto": "Terceira geração da família multimodal InternVL, com versões de 1B a 78B parâmetros e pré-treinamento nativo de texto e imagem. A versão de 78B alcançou 72,2 no MMMU e a família foi publicada com pesos abertos.",
   "motivo": "Nova geração principal da família multimodal do laboratório; marco pela regra de modelo principal."
  },
  {
   "data": "2025-04-16",
   "empresa": "ByteDance",
   "modelo": "Seedream 3.0",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Modelo de texto para imagem bilíngue, com saída nativa em 2K, geração mais rápida e melhor renderização de texto pequeno que o Seedream 2.0.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-04-17",
   "empresa": "Google",
   "modelo": "Gemini 2.5 Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/en/start-building-with-gemini-25-flash/",
   "impacto": "A prévia no AI Studio, Vertex AI e app Gemini acrescentou raciocínio com orçamento ajustável ao nível Flash.",
   "motivo": "Nível de menor latência da família 2.5, cujo Pro já consta na régua."
  },
  {
   "data": "2025-04-17",
   "empresa": "Meta",
   "modelo": "Perception Language Model",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/meta-fair-updates-perception-localization-reasoning/?s=08",
   "impacto": "A Meta publicou modelos de 1B, 3B e 8B para responder perguntas sobre imagens e vídeos e descrever ações e sua localização ao longo do tempo.",
   "motivo": "Família aberta especializada em geração de respostas e descrições visuais."
  },
  {
   "data": "2025-04-21",
   "empresa": "Shengshu",
   "modelo": "Vidu Q1",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://www.prnewswire.com/news-releases/vidu-q1-model-launches-globally-offering-unmatched-realistic-vfx-capabilities-from-generating-cinematic-transitions-to-high-fidelity-sound-effects-with-just-a-few-simple-inputs-302433278.html",
   "impacto": "A nova linha trouxe vídeo em 1080p, transições entre quadros e controles de efeitos cinematográficos.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-04-21",
   "empresa": "iFlytek",
   "modelo": "Spark X1 (upgrade 0420)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://news.qq.com/rain/a/20250421A03G6Q00",
   "impacto": "Atualização do X1 que unificou os modos de pensamento rápido e lento em um único modelo e aproximou o desempenho em matemática, código e raciocínio do o1 e do R1, com API aberta.",
   "motivo": "Atualização de um modelo já registrado, com mudança de capacidade documentada."
  },
  {
   "data": "2025-04-22",
   "empresa": "IBM",
   "modelo": "TerraMind",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://research.ibm.com/blog/terramind-esa-earth-observation-model?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "A IBM e a Agência Espacial Europeia publicaram pesos para gerar dados de observação da Terra em diferentes modalidades a partir de outras, como imagens de satélite.",
   "motivo": "Primeiro modelo generativo da série a traduzir entre múltiplas modalidades de observação da Terra."
  },
  {
   "data": "2025-04-23",
   "empresa": "Microsoft",
   "modelo": "Analyst",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.microsoft.com/en-us/microsoft-365/blog/2025/04/23/microsoft-365-copilot-built-for-the-era-of-human-agent-collaboration/?msockid=193d5a19a586614b06fe4cf8a46f602f",
   "impacto": "O agente do Microsoft 365 Copilot passou a analisar conjuntos de dados, executar Python e explicar os resultados pelo programa Frontier.",
   "motivo": "Agente especializado em análise de dados com função e nome próprios."
  },
  {
   "data": "2025-04-23",
   "empresa": "Microsoft",
   "modelo": "Researcher",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.microsoft.com/en-us/microsoft-365/blog/2025/04/23/microsoft-365-copilot-built-for-the-era-of-human-agent-collaboration/?msockid=193d5a19a586614b06fe4cf8a46f602f",
   "impacto": "Assinantes do Microsoft 365 Copilot passaram a delegar pesquisas que combinam a web com arquivos e dados de trabalho pelo programa Frontier.",
   "motivo": "Agente especializado em pesquisa, distribuído inicialmente em prévia pública por assinatura."
  },
  {
   "data": "2025-04-23",
   "empresa": "Zhipu AI",
   "modelo": "GLM-ASR",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "Modelo de transcrição de fala com reconhecimento em ambientes ruidosos.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-04-24",
   "empresa": "Adobe",
   "modelo": "Firefly Image Model 4 Ultra",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://news.adobe.com/news/2025/04/adobe-revolutionizes-ai-assisted-creativity-firefly",
   "impacto": "Nível voltado a cenas complexas e imagens detalhadas da quarta geração Firefly, disponível no aplicativo web.",
   "motivo": "Nível de maior capacidade da nova geração principal de imagem."
  },
  {
   "data": "2025-04-24",
   "empresa": "NAVER Cloud",
   "modelo": "HyperCLOVA X SEED",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://www.navercorp.com/en/media/pressReleasesDetail?seq=32495",
   "impacto": "A NAVER abriu sua família compacta em 0,5, 1,5 e 3 bilhões de parâmetros, com uso comercial permitido. O maior modelo também interpreta imagens e vídeos.",
   "motivo": "Abertura da família própria HyperCLOVA X em pesos utilizáveis por desenvolvedores."
  },
  {
   "data": "2025-04-24",
   "empresa": "Adobe",
   "modelo": "Firefly Boards",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/2025/04/adobe-revolutionizes-ai-assisted-creativity-firefly",
   "impacto": "Tela colaborativa para montar painéis de referência, gerar variações e explorar conceitos visuais, aberta em beta pública.",
   "motivo": "Ferramenta em beta pública com uso criativo direto."
  },
  {
   "data": "2025-04-24",
   "empresa": "Lovable",
   "modelo": "Lovable 2.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lovable.dev/blog/lovable-2-0",
   "impacto": "A plataforma de criação de aplicativos por instruções ganhou colaboração entre pessoas e novos controles sobre o projeto.",
   "motivo": "Versão principal de ferramenta já existente."
  },
  {
   "data": "2025-04-25",
   "empresa": "Baidu",
   "modelo": "Xinxiang (心响)",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://home.baidu.com/home/index/news_detail/id/18023",
   "impacto": "O aplicativo Android reúne agentes que planejam e executam tarefas como criar livros ilustrados e jogos.",
   "motivo": "Ferramenta que muda a forma de executar a tarefa para o usuário."
  },
  {
   "data": "2025-04-25",
   "empresa": "Baidu",
   "modelo": "ERNIE 4.5 Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://home.baidu.com/home/index/news_detail/id/18023",
   "impacto": "Versão de menor custo e maior velocidade do modelo multimodal ERNIE 4.5.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-04-25",
   "empresa": "Baidu",
   "modelo": "ERNIE X1 Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://home.baidu.com/home/index/news_detail/id/18023",
   "impacto": "O modelo de raciocínio X1 ganhou uma versão mais rápida e barata para desenvolvedores.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-04-25",
   "empresa": "Moonshot AI",
   "modelo": "Kimi-Audio",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/MoonshotAI/Kimi-Audio",
   "impacto": "A família aberta de 7B inclui a versão Instruct, que responde a entradas de áudio por texto ou voz, e os pesos pré-treinados para adaptação.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-04-25",
   "empresa": "StepFun",
   "modelo": "Step1X-Edit",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/stepfun-ai/Step1X-Edit",
   "impacto": "O editor de imagens por instruções foi liberado com código e pesos.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-04-29",
   "empresa": "Meta",
   "modelo": "Meta AI app",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://about.fb.com/news/2025/04/introducing-meta-ai-app-new-way-access-ai-assistant/",
   "impacto": "O assistente ganhou aplicativo independente, com conversas por voz e um feed para descobrir e reutilizar criações de outras pessoas.",
   "motivo": "Primeiro app dedicado ao assistente da Meta, com fluxo próprio de criação e compartilhamento."
  },
  {
   "data": "2025-04-30",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Premier",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://docs.aws.amazon.com/nova/latest/userguide/additional-resources.html",
   "impacto": "A Amazon disponibilizou no Bedrock seu nível de maior capacidade para interpretar texto, imagens e vídeo e responder em texto, com até um milhão de tokens.",
   "motivo": "Modelo principal da geração Nova em lançamento próprio."
  },
  {
   "data": "2025-04-30",
   "empresa": "Xiaomi",
   "modelo": "MiMo-7B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/xiaomi",
   "impacto": "Primeira série aberta de modelos de linguagem da Xiaomi, voltada a matemática e código, publicada em checkpoints base, SFT, RL-Zero e RL.",
   "motivo": "Primeiro modelo de linguagem da empresa, um “primeiro” claro."
  },
  {
   "data": "2025-04-30",
   "empresa": "Microsoft",
   "modelo": "Phi-4-mini-reasoning",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://azure.microsoft.com/en-us/blog/one-year-of-phi-small-language-models-making-big-leaps-in-ai/?_hsmi=359692658",
   "impacto": "Modelo aberto de 3,8 bilhões de parâmetros voltado a raciocínio matemático com menor custo de execução.",
   "motivo": "Nível mini do anúncio Phi-4 de raciocínio."
  },
  {
   "data": "2025-04-30",
   "empresa": "Kyutai",
   "modelo": "Helium 1",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/blog/2025-04-30-helium/",
   "impacto": "Versão aberta do modelo multilíngue de 2 bilhões de parâmetros, com arquitetura modular e material para reproduzir o treinamento.",
   "motivo": "Lançamento completo com novos artefatos depois da prévia de janeiro."
  },
  {
   "data": "2025-04-30",
   "empresa": "Runway",
   "modelo": "Gen-4 References",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://runway.com/changelog",
   "impacto": "Modelo de imagem que usa referências para preservar personagens, locais e objetos em composições diferentes, inicialmente nos planos pagos.",
   "motivo": "Produto de imagem com uso distinto do modelo Gen-4 de vídeo."
  },
  {
   "data": "2025-05-01",
   "empresa": "Google",
   "modelo": "AI Mode na Busca Google",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://blog.google/products-and-platforms/products/search/ai-mode-updates-may-2025/",
   "impacto": "O Google retirou a lista de espera nos EUA. Usuários do Search Labs puderam fazer buscas em várias etapas e continuar a consulta em diálogo.",
   "motivo": "Mudança no uso do buscador com acesso público após a fase por convite."
  },
  {
   "data": "2025-05-01",
   "empresa": "FutureHouse",
   "modelo": "FutureHouse Platform",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.futurehouse.org/news/launching-futurehouse-platform-ai-agents",
   "impacto": "Plataforma web e API que reúne agentes para buscar e sintetizar literatura científica e responder a perguntas de pesquisa.",
   "motivo": "Primeira oferta pública de agentes científicos da instituição."
  },
  {
   "data": "2025-05-01",
   "empresa": "Suno",
   "modelo": "v4.5",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://suno.com/blog/introducing-v4-5",
   "impacto": "A nova versão ampliou a variedade de gêneros, o controle por descrição e a duração das músicas geradas.",
   "motivo": "Versão principal da família de música da Suno."
  },
  {
   "data": "2025-05-01",
   "empresa": "NVIDIA",
   "modelo": "Parakeet TDT v2",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/nvidia/parakeet-tdt-0.6b-v2/blob/main/README.md",
   "impacto": "O modelo de transcrição em inglês de 600 milhões de parâmetros passou a gerar texto com pontuação e marcação temporal.",
   "motivo": "Versão especializada de reconhecimento de fala com pesos públicos."
  },
  {
   "data": "2025-05-02",
   "empresa": "IBM",
   "modelo": "Granite 4.0 Tiny Preview",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://newsroom.ibm.com/index.php?item=2245&s=34141",
   "impacto": "A IBM antecipou a arquitetura híbrida da geração 4.0 em pesos que podiam ser executados em hardware de consumo, meses antes da família completa.",
   "motivo": "Prévia pública com identidade e data próprias. O lançamento principal de outubro já está na régua."
  },
  {
   "data": "2025-05-05",
   "empresa": "Lightricks",
   "modelo": "LTX-Video 0.9.7",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/Lightricks/LTX-Video",
   "impacto": "O lançamento de 13 bilhões de parâmetros introduziu renderização em várias escalas e melhor seguimento das instruções.",
   "motivo": "Atualização relevante da família em distribuição própria."
  },
  {
   "data": "2025-05-06",
   "empresa": "Google",
   "modelo": "Gemini 2.5 Pro Preview (I/O edition)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/gemini-2-5-pro-updates/",
   "impacto": "A atualização do Pro melhorou a geração de interfaces e o desenvolvimento de aplicativos web a partir de instruções.",
   "motivo": "Snapshot com ganho concreto em programação."
  },
  {
   "data": "2025-05-06",
   "empresa": "Moonshot AI",
   "modelo": "kimi-thinking-preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://platform.kimi.com/blog/posts/changelog",
   "impacto": "A plataforma Kimi abriu uma prévia de seu modelo de raciocínio para chamadas por API.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-05-07",
   "empresa": "Mistral",
   "modelo": "Mistral Medium 3",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/mistral-medium-3",
   "impacto": "A nova geração multimodal da série Medium chegou à API da Mistral para uso em aplicações de texto e visão.",
   "motivo": "Versão principal de uma família de uso geral de laboratório acompanhado."
  },
  {
   "data": "2025-05-07",
   "empresa": "Zed",
   "modelo": "Zed Agent",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://zed.dev/blog/fastest-ai-code-editor?x=60",
   "impacto": "Agente integrado ao editor Zed que usa ferramentas para ler, editar e executar código. A implementação foi publicada com o editor.",
   "motivo": "Novo agente nativo que permite delegar tarefas completas no IDE."
  },
  {
   "data": "2025-05-13",
   "empresa": "StepFun",
   "modelo": "Step1X-3D",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://github.com/stepfun-ai/Step1X-3D",
   "impacto": "O projeto aberto reúne Geometry para gerar a geometria tridimensional a partir de imagens e Texture para aplicar texturas aos objetos.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-05-13",
   "empresa": "Notion",
   "modelo": "AI Meeting Notes",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.notion.com/releases/2025-05-13",
   "impacto": "O Notion 2.51 adicionou o AI Meeting Notes, bloco que transcreve reuniões, resume a conversa e extrai itens de ação, com integração ao Notion Calendar. Podia ser experimentado de graça e entrou nos planos Business e Enterprise.",
   "motivo": "Recurso/produto de notas de reunião do Notion, antecessor direto do Notetaker de 2026; secundário pela regra de ferramenta especializada."
  },
  {
   "data": "2025-05-14",
   "empresa": "Stability AI",
   "modelo": "Stable Audio Open Small",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stability-ai-and-arm-release-stable-audio-open-small-enabling-real-world-deployment-for-on-device-audio-control",
   "impacto": "Modelo aberto e compacto para gerar áudio no próprio dispositivo, inclusive em CPUs Arm.",
   "motivo": "Variante voltada à execução local da família Stable Audio."
  },
  {
   "data": "2025-05-15",
   "empresa": "Sourcegraph",
   "modelo": "Amp",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://ampcode.com/news/amp-is-now-available",
   "impacto": "O agente de programação da Sourcegraph encerrou a lista de espera e abriu o cadastro para trabalhar em repositórios.",
   "motivo": "Novo agente de programação com acesso geral."
  },
  {
   "data": "2025-05-15",
   "empresa": "Windsurf",
   "modelo": "SWE-1",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://windsurf.com/blog/windsurf-wave-9-swe-1",
   "impacto": "Primeiro modelo principal da Windsurf para engenharia de software, oferecido aos usuários pagos no editor Cascade.",
   "motivo": "Primeiro modelo próprio da empresa e nível mais capaz do anúncio."
  },
  {
   "data": "2025-05-15",
   "empresa": "Cognition",
   "modelo": "Devin 2.1",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cognition.com/blog/devin-2-1",
   "impacto": "O Devin 2.1 passou a mostrar notas de confiança (verde, amarelo e vermelho) antes e durante as tarefas e incorporou a inteligência de código do DeepWiki. Também melhorou as integrações com Linear e Jira.",
   "motivo": "Atualização de versão de uma ferramenta que já está na régua (Devin 2.0); secundária pela regra de versão nova."
  },
  {
   "data": "2025-05-16",
   "empresa": "OpenAI",
   "modelo": "codex-1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-codex/",
   "impacto": "Versão do o3 treinada para engenharia de software que passou a executar tarefas nos repositórios dos assinantes do Codex.",
   "motivo": "Modelo especializado distinto do agente Codex já registrado."
  },
  {
   "data": "2025-05-16",
   "empresa": "OpenAI",
   "modelo": "codex-mini-latest",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-codex/",
   "impacto": "A API passou a oferecer a versão de o4-mini ajustada para tarefas de programação no Codex CLI.",
   "motivo": "Modelo de código com distribuição própria pela API."
  },
  {
   "data": "2025-05-17",
   "empresa": "NVIDIA",
   "modelo": "Cosmos-Reason1-7B",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/nvidia/Cosmos-Reason1-7B",
   "impacto": "Modelo aberto de 7B parâmetros para raciocínio físico, treinado para entender espaço, tempo e física e planejar ações de robôs e veículos. Pesos e dados liberados no Hugging Face sob licença comercial da NVIDIA.",
   "motivo": "Variante especializada da família Cosmos, sem mudar o topo de nenhuma comparação; secundário."
  },
  {
   "data": "2025-05-19",
   "empresa": "Google",
   "modelo": "NotebookLM para Android e iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/notebooklm-app/",
   "impacto": "O aplicativo móvel permitiu consultar cadernos fora do navegador, adicionar fontes pelo menu de compartilhamento e ouvir resumos em áudio offline.",
   "motivo": "Novo cliente de um produto já disponível na web."
  },
  {
   "data": "2025-05-19",
   "empresa": "Microsoft",
   "modelo": "Magentic-UI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.microsoft.com/en-us/research/blog/magentic-ui-an-experimental-human-centered-web-agent/",
   "impacto": "A Microsoft Research abriu o código de um agente em que o usuário revisa o plano e acompanha ou assume as ações no navegador.",
   "motivo": "Ferramenta experimental com interface utilizável e código público."
  },
  {
   "data": "2025-05-19",
   "empresa": "OpenAI",
   "modelo": "Codex no ChatGPT para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/codex/changelog/",
   "impacto": "O cliente móvel passou a iniciar tarefas, mostrar alterações e enviar pull requests diretamente do telefone.",
   "motivo": "Novo cliente móvel de uma ferramenta já registrada."
  },
  {
   "data": "2025-05-19",
   "empresa": "Marin",
   "modelo": "Marin 8B",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://marin.community/blog/2025/05/19/announcement/",
   "impacto": "Projeto aberto de modelo de linguagem treinado do zero, com dados, código e registro das decisões de treinamento disponíveis para reprodução.",
   "motivo": "Modelo aberto relevante de equipe sem trilha própria na régua."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Flow",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/products/google-flow-veo-ai-filmmaking-tool/",
   "impacto": "O app reuniu geração de clipes, controles de câmera e composição de cenas em um ambiente de produção audiovisual para assinantes nos EUA.",
   "motivo": "Ferramenta de criação cinematográfica com fluxo próprio, distinta do modelo Veo."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Imagen 4",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/products/google-io-2025-all-our-announcements/",
   "impacto": "O novo gerador de imagens chegou ao Gemini e ao Whisk, com mais detalhe em texturas e melhor reprodução de texto.",
   "motivo": "Nova geração da família de referência Imagen."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "MedGemma",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/release-notes",
   "impacto": "A família aberta para aplicações médicas chegou ao Model Garden, com modelos que geram texto a partir de dados clínicos e, na versão multimodal de 4B, de imagens.",
   "motivo": "Primeira família Gemma dedicada à geração e interpretação de conteúdo médico."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Project Mariner",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://blog.google/products-and-platforms/products/google-one/google-ai-ultra/",
   "impacto": "O protótipo de agente de navegador passou a integrar o plano AI Ultra nos EUA, com um painel para delegar até dez tarefas em paralelo.",
   "motivo": "Agente que ampliou o uso do navegador para a execução de tarefas delegadas."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Veo 3",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/products/google-flow-veo-ai-filmmaking-tool/",
   "impacto": "Assinantes Ultra nos EUA puderam gerar cenas com diálogo, som ambiente e efeitos sonoros sincronizados no Flow.",
   "motivo": "Nova geração da família de referência do Google em vídeo."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Gemini 2.5 Flash Native Audio",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "A Live API recebeu prévias de diálogo que produzem áudio diretamente, incluindo uma variante com raciocínio.",
   "motivo": "Variante de áudio conversacional. As configurações técnicas ficam na mesma linha."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Gemini 2.5 Flash Preview TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "A prévia Flash ofereceu síntese de um ou mais locutores com controle de voz em linguagem natural.",
   "motivo": "Nível Flash do anúncio de síntese de fala."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Gemma 3n",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/en/introducing-gemma-3n/",
   "impacto": "A família voltada a celulares estreou em prévia no AI Studio. As versões E2B e E4B foram projetadas para reduzir a memória usada na inferência.",
   "motivo": "Variante da série Gemma para dispositivos. A prévia utilizável antecedeu a publicação dos pesos."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Lyria 2",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/release-notes",
   "impacto": "O modelo de música instrumental ficou disponível na API do Vertex AI e no estúdio. A prévia de abril dependia de aprovação.",
   "motivo": "Música é uma modalidade secundária na régua do Google."
  },
  {
   "data": "2025-05-20",
   "empresa": "Google",
   "modelo": "Stitch",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/stitch-a-new-way-to-design-uis/?source=post_page-----8358ace0655b-----------------------------------------",
   "impacto": "Experimento público do Google Labs que transforma descrições e imagens de referência em interfaces e código de front-end.",
   "motivo": "Ferramenta de design com uso direto em prévia pública."
  },
  {
   "data": "2025-05-21",
   "empresa": "Mistral",
   "modelo": "Devstral",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/devstral",
   "impacto": "A Mistral e a All Hands AI lançaram um modelo aberto para agentes que exploram repositórios e modificam código em vários arquivos.",
   "motivo": "Estreia da família de modelos para engenharia de software da Mistral, com pesos e API."
  },
  {
   "data": "2025-05-21",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon-H1",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/blog/tiiuae/falcon-h1",
   "impacto": "Família aberta que combina atenção com camadas de espaço de estados. Os tamanhos do lançamento vão de meio bilhão a 34 bilhões de parâmetros.",
   "motivo": "Nova família principal do laboratório que desenvolve os modelos Falcon."
  },
  {
   "data": "2025-05-21",
   "empresa": "Google",
   "modelo": "Gemini in Chrome",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/gemini-app-updates-io-2025/?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "A integração começou a chegar aos assinantes Pro e Ultra nos EUA para explicar e resumir a página aberta no Chrome.",
   "motivo": "Novo cliente de navegador do assistente Gemini."
  },
  {
   "data": "2025-05-21",
   "empresa": "Udio",
   "modelo": "Udio para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://help.udio.com/en/articles/10748731-changelog-what-s-new-with-udio",
   "impacto": "A Udio levou a criação de músicas ao iPhone com seu aplicativo oficial na App Store.",
   "motivo": "Cliente móvel de um produto de geração musical existente."
  },
  {
   "data": "2025-05-26",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "VeBrain",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://internvl.github.io/blog/2025-05-26-VeBrain",
   "impacto": "Framework multimodal que unifica percepção, raciocínio espacial e controle de robôs, com um adaptador que converte decisões do modelo em comandos de movimento. O modelo e o dataset VeBrain-600k foram publicados com pesos e código.",
   "motivo": "Modelo especializado em robótica, distinto da linha principal de linguagem; secundário pela categoria outros."
  },
  {
   "data": "2025-05-28",
   "empresa": "NVIDIA",
   "modelo": "Isaac GR00T N1.5",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/nvidia/GR00T-N1.5-3B/commit/9736835537347db8b088bae5d19ec8d01187d39b",
   "impacto": "A NVIDIA disponibilizou o checkpoint de 3B da atualização do modelo de visão, linguagem e ação para humanoides, após o anúncio de maio.",
   "motivo": "Continuidade da série principal GR00T com novos pesos para manipulação robótica."
  },
  {
   "data": "2025-05-28",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-R1-0528",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "A revisão do R1 passou a responder melhor a problemas de matemática e programação e ganhou suporte a chamadas de funções.",
   "motivo": "Atualização de um modelo anterior da mesma série."
  },
  {
   "data": "2025-05-28",
   "empresa": "InclusionAI",
   "modelo": "Ming-Lite-Omni",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/inclusionAI/Ming-Lite-Omni",
   "impacto": "Modelo omni aberto de 19B parâmetros que processa imagem, texto, áudio e vídeo e também gera fala e imagens, com decodificadores dedicados e roteadores por modalidade.",
   "motivo": "Modelo multimodal especializado de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2025-05-29",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.1 Kontext [max]",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://bfl.ai/blog/flux-1-kontext",
   "impacto": "O nível mais capaz da família Kontext gera e edita imagens a partir de referências visuais e instruções em texto. Estreou no Playground e em serviços parceiros.",
   "motivo": "Nova família de edição contextual de um laboratório de referência em imagem."
  },
  {
   "data": "2025-05-29",
   "empresa": "Perplexity",
   "modelo": "Perplexity Labs",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.perplexity.ai/en-GB/hub/blog/introducing-perplexity-labs",
   "impacto": "Ambiente para assinantes Pro que pesquisa, executa código e produz arquivos, painéis e pequenos aplicativos a partir de um pedido.",
   "motivo": "Ferramenta que amplia o uso de respostas de busca para a execução e entrega de projetos."
  },
  {
   "data": "2025-05-29",
   "empresa": "Kuaishou",
   "modelo": "Kling 2.1",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://ir.kuaishou.com/system/files-encrypted/nasdaq_kms/assets/2026/05/07/20-07-51/4Q25%20MP_EN_20260326.pdf#page=10",
   "impacto": "A revisão da série Kling aprimorou a representação de movimento em vídeo.",
   "motivo": "Revisão incremental da série Kling 2 com melhoria na representação de movimentos."
  },
  {
   "data": "2025-05-29",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.1 Kontext [pro]",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/flux-1-kontext",
   "impacto": "Versão de produção do Kontext para criar e editar imagens em várias etapas mantendo elementos da referência.",
   "motivo": "Nível Pro do mesmo lançamento encabeçado pelo Max."
  },
  {
   "data": "2025-05-30",
   "empresa": "Sakana AI",
   "modelo": "Darwin Gödel Machine",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://sakana.ai/dgm/",
   "impacto": "Agente experimental de programação que avalia e modifica seu próprio código. A Sakana AI e colaboradores publicaram a implementação.",
   "motivo": "Agente de pesquisa que pode ser executado a partir do código aberto."
  },
  {
   "data": "2025-05-30",
   "empresa": "Xiaomi",
   "modelo": "MiMo-VL-7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/xiaomi",
   "impacto": "Série aberta de modelos visão-linguagem, com checkpoints SFT e RL treinados com aprendizado por reforço misto para percepção, localização, raciocínio e preferência.",
   "motivo": "Variante multimodal especializada dentro da família MiMo; secundária pela regra de versão."
  },
  {
   "data": "2025-06-02",
   "empresa": "Microsoft",
   "modelo": "Bing Video Creator",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blogs.bing.com/search/2025/6/Introducing-Bing-Video-Creator/",
   "impacto": "O aplicativo móvel do Bing passou a gerar vídeos gratuitamente a partir de texto usando o Sora da OpenAI.",
   "motivo": "Ferramenta da Microsoft que oferece um novo canal de criação com um modelo de outro laboratório."
  },
  {
   "data": "2025-06-03",
   "empresa": "ElevenLabs",
   "modelo": "Eleven v3 (alpha)",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/eleven-v3",
   "impacto": "A nova síntese de voz aceita indicações de emoção e interpretação e gera diálogos com vários locutores. A alfa abriu no site da ElevenLabs.",
   "motivo": "Mesma família e mesmo nível de Eleven v4 na régua de 2026."
  },
  {
   "data": "2025-06-03",
   "empresa": "Hugging Face",
   "modelo": "SmolVLA",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/blog/smolvla",
   "impacto": "Modelo aberto de 450 milhões de parâmetros que converte observações visuais e instruções em ações de robôs de baixo custo.",
   "motivo": "Modelo especializado para robótica, treinado sobre a família própria SmolVLM."
  },
  {
   "data": "2025-06-04",
   "empresa": "Cursor",
   "modelo": "Bugbot",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cursor.com/changelog/1-0",
   "impacto": "Agente de revisão de pull requests que aponta problemas no GitHub e permite levar a correção ao editor Cursor.",
   "motivo": "Produto de revisão com instalação e uso próprios, lançado com a versão 1.0 do IDE."
  },
  {
   "data": "2025-06-04",
   "empresa": "Luma",
   "modelo": "Modify Video",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lumalabs.ai/changelog",
   "impacto": "A Dream Machine ganhou edição de vídeos por instrução com preservação do movimento original.",
   "motivo": "Novo fluxo de transformação de filmagens dentro de um produto existente."
  },
  {
   "data": "2025-06-09",
   "empresa": "Apple",
   "modelo": "Apple Foundation Model – On-device",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://images.apple.com/uk/newsroom/2025/06/apple-supercharges-its-tools-and-technologies-for-developers/",
   "impacto": "O modelo local de cerca de 3 bilhões de parâmetros do Apple Intelligence ganhou acesso direto por aplicativos. A versão de testes ficou disponível aos participantes do Apple Developer Program.",
   "motivo": "Primeira abertura do modelo local da Apple a desenvolvedores por uma interface de geração de uso geral."
  },
  {
   "data": "2025-06-09",
   "empresa": "Motif Technologies",
   "modelo": "Motif 2.6B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/Motif-Technologies/Motif-2.6B",
   "impacto": "Primeiro modelo da Motif, com 2,6 bilhões de parâmetros, treinado do zero em 2,4 trilhões de tokens em 384 GPUs AMD MI250 e publicado com pesos. Foi oferecido no Model Hub da empresa e marcou a estreia do laboratório coreano.",
   "motivo": "Modelo compacto de estreia, abaixo do nível principal da família; secundário pela regra de versão/variante e de modelo aberto de laboratório sem trilha de fronteira."
  },
  {
   "data": "2025-06-10",
   "empresa": "OpenAI",
   "modelo": "o3-pro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "O nível Pro do o3 passou a usar mais computação por resposta para problemas que exigem raciocínio consistente.",
   "motivo": "Variante com orçamento de inferência ampliado da série o3."
  },
  {
   "data": "2025-06-10",
   "empresa": "Cartesia",
   "modelo": "Ink-Whisper",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.cartesia.ai/blog/introducing-ink-speech-to-text",
   "impacto": "A Cartesia lançou a família Ink de reconhecimento de fala em streaming, com o Ink-Whisper como primeiro modelo: uma versão do Whisper otimizada para baixa latência e conversas em tempo real, disponível por API. A empresa vinha do TTS Sonic.",
   "motivo": "Mídia de áudio fora da linha principal da Cartesia (Sonic é o TTS da casa); secundária pela regra de mídia especializada."
  },
  {
   "data": "2025-06-11",
   "empresa": "NVIDIA",
   "modelo": "Cosmos Predict2",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://developer.nvidia.com/blog/develop-custom-physical-ai-foundation-models-with-nvidia-cosmos-predict-2/",
   "impacto": "A segunda geração do ramo preditivo do Cosmos abriu modelos para sintetizar sequências de vídeo a partir de texto, imagens ou quadros anteriores.",
   "motivo": "Nova geração dos modelos de mundo que inauguraram a série Cosmos."
  },
  {
   "data": "2025-06-11",
   "empresa": "ByteDance",
   "modelo": "Seedance 1.0",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Modelo de fundação de vídeo da ByteDance, com 1080p a partir de texto ou imagem, narrativa em vários planos e inferência rápida. Chegou ao app e à API.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-06-11",
   "empresa": "Meta",
   "modelo": "Edição de vídeo com Meta AI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://about.fb.com/?p=43699&shareadraft=684896a7e27d0",
   "impacto": "O app Meta AI, o site e o Edits passaram a aplicar transformações generativas a vídeos enviados pelos usuários usando instruções predefinidas.",
   "motivo": "Nova capacidade de edição generativa com uso direto."
  },
  {
   "data": "2025-06-13",
   "empresa": "Microsoft",
   "modelo": "Agente de Configurações do Windows",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blogs.windows.com/windows-insider/2025/06/13/announcing-windows-11-insider-preview-build-26200-5651-dev-channel/",
   "impacto": "O Windows Insider começou a distribuir em PCs Copilot+ com Snapdragon um agente local para encontrar e alterar configurações descritas em linguagem natural.",
   "motivo": "Ferramenta de controle do sistema em prévia pública para hardware compatível."
  },
  {
   "data": "2025-06-13",
   "empresa": "Microsoft",
   "modelo": "Mu",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blogs.windows.com/windows-insider/2025/06/13/announcing-windows-11-insider-preview-build-26200-5651-dev-channel/",
   "impacto": "O modelo local da Microsoft entrou em uso com o agente de Configurações, traduzindo pedidos em chamadas de funções no próprio PC.",
   "motivo": "Modelo especializado acessível dentro do produto. A descrição técnica com o nome Mu saiu em 23 de junho."
  },
  {
   "data": "2025-06-13",
   "empresa": "Tencent",
   "modelo": "Hunyuan3D 2.1",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Sistema de geração 3D totalmente aberto, com pesos e código de treino e um pipeline de materiais PBR no lugar do modelo de textura RGB.",
   "motivo": "Atualização de um item já registrado, com mudança de capacidade documentada."
  },
  {
   "data": "2025-06-17",
   "empresa": "Google",
   "modelo": "Gemini 2.5 Flash-Lite",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/gemini-2-5-model-family-expands/",
   "impacto": "A prévia chegou ao AI Studio e ao Vertex AI para tarefas de alto volume e baixa latência.",
   "motivo": "Nível Lite com nome próprio da geração 2.5."
  },
  {
   "data": "2025-06-17",
   "empresa": "Adobe",
   "modelo": "Firefly para dispositivos móveis",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/2025/06/adobe-firefly-revolutionizes-creative-ideation-new-mobile-app",
   "impacto": "O aplicativo Firefly levou geração de imagem e vídeo ao iOS e ao Android.",
   "motivo": "Novo cliente móvel do produto existente."
  },
  {
   "data": "2025-06-17",
   "empresa": "All Hands AI",
   "modelo": "OpenHands CLI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://hub.openhands.dev/blog/the-openhands-cli-ai-powered-development-in-your-terminal",
   "impacto": "O agente de desenvolvimento OpenHands ganhou interface de terminal para executar tarefas em repositórios.",
   "motivo": "Cliente novo de uma ferramenta de programação existente."
  },
  {
   "data": "2025-06-18",
   "empresa": "Midjourney",
   "modelo": "V1 Video Model",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://updates.midjourney.com/introducing-our-v1-video-model/",
   "impacto": "Primeiro modelo de vídeo do Midjourney, capaz de animar uma imagem em um clipe curto e estender a sequência.",
   "motivo": "Primeira família de vídeo da empresa, distinta da série de imagens."
  },
  {
   "data": "2025-06-18",
   "empresa": "MiniMax",
   "modelo": "MiniMax Hailuo 02",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "O gerador de vídeo passou a oferecer saída em 1080p e clipes de até dez segundos, conforme a configuração.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-06-19",
   "empresa": "MiniMax",
   "modelo": "MiniMax Agent",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.minimax.io/news/minimax-agent",
   "impacto": "Agente de uso geral aberto sem lista de espera, com planejamento em várias etapas, geração de sites e conteúdo multimodal, integração com MCP e modos Lightning e Pro. Foi a base do MiniMax Code de 2026.",
   "motivo": "Ferramenta que muda a forma de executar tarefas, na mesma linha do Xinxiang; agente de uso geral aberto a qualquer pessoa."
  },
  {
   "data": "2025-06-19",
   "empresa": "Kyutai",
   "modelo": "Kyutai STT",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/blog/",
   "impacto": "A Kyutai abriu os modelos de transcrição contínua que alimentam o Unmute.",
   "motivo": "Família de áudio distinta, com acesso pelos pesos."
  },
  {
   "data": "2025-06-20",
   "empresa": "Google",
   "modelo": "Magenta RealTime",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://magenta.withgoogle.com/magenta-realtime",
   "impacto": "O Google liberou pesos de um modelo para criar música instrumental continuamente, permitindo mudar as instruções durante a execução.",
   "motivo": "Modelo de música aberto, com distribuição distinta da API Lyria."
  },
  {
   "data": "2025-06-20",
   "empresa": "MiniMax",
   "modelo": "Music-1.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "A beta pública gerava canções a partir de descrições e letras, e a versão de setembro ampliou a duração para até quatro minutos.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-06-20",
   "empresa": "Mistral",
   "modelo": "Mistral Small 3.2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.mistral.ai/resources/release-notes",
   "impacto": "A revisão dos pesos melhorou o seguimento de instruções e o uso de funções. A API recebeu a versão em 23 de junho.",
   "motivo": "Atualização relevante da série Small 3, datada pela distribuição anterior à API."
  },
  {
   "data": "2025-06-21",
   "empresa": "Recraft",
   "modelo": "Natural Language Editing",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.recraft.ai/blog/introducing-prompt-based-editing-the-ingenious-shortcut-for-your-ai-images",
   "impacto": "O editor passou a aceitar instruções em linguagem natural para alterar partes de uma imagem e refinar seu estilo.",
   "motivo": "Novo modo de edição com uso direto no produto existente."
  },
  {
   "data": "2025-06-24",
   "empresa": "Warp",
   "modelo": "Warp 2.0",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.warp.dev/blog/reimagining-coding-agentic-development-environment",
   "impacto": "O terminal passou a oferecer um ambiente para delegar tarefas de programação e acompanhar vários agentes simultaneamente.",
   "motivo": "Mudança do uso central do produto, de terminal assistido para ambiente de trabalho multiagente."
  },
  {
   "data": "2025-06-24",
   "empresa": "OpenAI",
   "modelo": "o3-deep-research",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "O changelog da API registra a abertura do modelo de pesquisa que combina raciocínio com busca e síntese de várias fontes.",
   "motivo": "Modelo especializado com identificador próprio, distinto da ferramenta Deep research do ChatGPT."
  },
  {
   "data": "2025-06-24",
   "empresa": "OpenAI",
   "modelo": "o4-mini-deep-research",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "A API passou a oferecer uma opção de pesquisa aprofundada com menor custo e latência.",
   "motivo": "Nível econômico no mesmo lançamento dos modelos de pesquisa."
  },
  {
   "data": "2025-06-24",
   "empresa": "ElevenLabs",
   "modelo": "ElevenLabs app",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/introducing-the-elevenlabs-app",
   "impacto": "Aplicativo de criação de locuções por texto no iOS e no Android, com acesso às vozes da ElevenLabs pelo celular.",
   "motivo": "Novo cliente móvel de uma ferramenta de criação já disponível."
  },
  {
   "data": "2025-06-25",
   "empresa": "ByteDance",
   "modelo": "Seed1.6",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Série de uso geral que combinou entendimento multimodal, raciocínio profundo adaptativo, interação por GUI e contexto de 256K, com as variantes Thinking e Flash no Volcano Engine.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-06-25",
   "empresa": "Anthropic",
   "modelo": "Artifacts com aplicativos de IA",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/build-artifacts",
   "impacto": "O Claude passou a criar, hospedar e compartilhar aplicativos interativos que chamam o próprio modelo, com acesso pelo espaço Artifacts.",
   "motivo": "Atualização substantiva de uma ferramenta existente que levou da criação de artefatos à execução de aplicativos."
  },
  {
   "data": "2025-06-25",
   "empresa": "ElevenLabs",
   "modelo": "Voice Design v3",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/voice-design-v3",
   "impacto": "Gera vozes a partir de descrições de timbre, sotaque e interpretação e permite reutilizá-las na síntese de fala.",
   "motivo": "Série especializada em criação de vozes, distinta da leitura de um roteiro."
  },
  {
   "data": "2025-06-25",
   "empresa": "LM Studio",
   "modelo": "LM Studio 0.3.17",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lmstudio.ai/blog/lmstudio-v0.3.17",
   "impacto": "O aplicativo passou a ligar modelos locais a servidores MCP para usar ferramentas e consultar dados durante a conversa.",
   "motivo": "Atualização que permite ações externas em um cliente existente."
  },
  {
   "data": "2025-06-26",
   "empresa": "Google",
   "modelo": "Doppl",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/doppl/",
   "impacto": "O app experimental para iOS e Android nos EUA passou a simular roupas em uma foto do usuário e animar o resultado.",
   "motivo": "Ferramenta de prova virtual em lançamento público do Google Labs."
  },
  {
   "data": "2025-06-26",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.1 Kontext [dev]",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/flux-1-kontext-dev",
   "impacto": "A edição contextual do FLUX chegou aos pesos abertos em um modelo de 12 bilhões de parâmetros para uso não comercial.",
   "motivo": "Distribuição aberta com data e condições de uso próprias, posterior aos níveis hospedados."
  },
  {
   "data": "2025-06-26",
   "empresa": "Inception Labs",
   "modelo": "Mercury",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openrouter.ai/inception/mercury",
   "impacto": "Modelo de difusão para conversa de uso geral, com acesso por API depois da estreia dos modelos especializados em código.",
   "motivo": "Produto de linguagem de laboratório sem trilha própria, no nível aplicado a Mercury 3 em 2026."
  },
  {
   "data": "2025-06-26",
   "empresa": "Udio",
   "modelo": "Sessions",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.udio.com/blog/sessions",
   "impacto": "Editor em linha do tempo para selecionar trechos, substituí-los e comparar tomadas da mesma música, aberto a todos os assinantes.",
   "motivo": "Ferramenta pública de edição dentro de um serviço existente."
  },
  {
   "data": "2025-06-27",
   "empresa": "Tencent",
   "modelo": "Hunyuan-A13B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Modelo aberto de mistura de especialistas com 80B totais e 13B ativos, que alterna raciocínio rápido e lento e foi pensado para rodar em ambientes com poucos recursos.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-06-30",
   "empresa": "Cursor",
   "modelo": "Cursor Agent para web",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cursor.com/blog/agent-web",
   "impacto": "O agente de programação passou a receber e acompanhar tarefas no navegador, inclusive no celular, conectado aos repositórios do usuário.",
   "motivo": "Novo cliente do agente do Cursor."
  },
  {
   "data": "2025-06-30",
   "empresa": "Lovable",
   "modelo": "Agent Mode (Beta)",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lovable.dev/blog/agent-mode-beta",
   "impacto": "Modo em que o agente pesquisa o projeto, examina arquivos e executa mudanças em várias etapas para implementar um pedido.",
   "motivo": "Beta pública de um modo de trabalho novo dentro da ferramenta."
  },
  {
   "data": "2025-07-02",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Canvas (virtual try-on)",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2025/07/amazon-nova-canvas-virtual-try-on-style-options-image-generation/",
   "impacto": "A atualização do modelo no Bedrock passou a vestir uma pessoa em uma foto com a peça de outra imagem e acrescentou estilos visuais predefinidos.",
   "motivo": "Atualização de um modelo de imagem existente que introduziu prova virtual."
  },
  {
   "data": "2025-07-02",
   "empresa": "Zhipu AI",
   "modelo": "GLM-4.1V",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://github.com/zai-org/GLM-4",
   "impacto": "Modelo aberto de 9 bilhões de parâmetros para raciocínio sobre entradas visuais.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-07-03",
   "empresa": "Kyutai",
   "modelo": "Kyutai TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/blog/",
   "impacto": "A empresa publicou o modelo de síntese em fluxo contínuo de 1,6 bilhão de parâmetros usado pelo Unmute.",
   "motivo": "Modelo público de síntese, distinto da família de transcrição."
  },
  {
   "data": "2025-07-08",
   "empresa": "Hugging Face",
   "modelo": "SmolLM3",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/blog/smollm3",
   "impacto": "Modelo aberto de 3 bilhões de parâmetros com alternância entre respostas diretas e raciocínio. A equipe também publicou a receita de treinamento.",
   "motivo": "Nova geração principal da família aberta SmolLM."
  },
  {
   "data": "2025-07-08",
   "empresa": "Moonvalley",
   "modelo": "Marey",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://www.moonvalley.com/beyondtheframe",
   "impacto": "A Moonvalley abriu seu gerador de vídeo para o público, depois da fase inicial voltada a produção em estúdio.",
   "motivo": "Primeiro modelo de vídeo do laboratório em acesso público."
  },
  {
   "data": "2025-07-08",
   "empresa": "Reka",
   "modelo": "Reka Vision",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://reka.ai/news/reka-vision-intelligence-made-visible",
   "impacto": "Plataforma que permite carregar imagens e vídeos, buscar cenas e obter respostas sobre o conteúdo visual e sonoro.",
   "motivo": "Produto de uso direto para consultar acervos audiovisuais."
  },
  {
   "data": "2025-07-09",
   "empresa": "Perplexity",
   "modelo": "Comet",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.perplexity.ai/en-GB/hub/blog/introducing-comet",
   "impacto": "Navegador com assistente integrado para pesquisar e realizar tarefas nas páginas abertas. Assinantes Max tiveram acesso enquanto os demais dependiam de convite.",
   "motivo": "Novo navegador com agente, datado pelo primeiro plano pago com acesso."
  },
  {
   "data": "2025-07-09",
   "empresa": "Google",
   "modelo": "T5Gemma",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/t5gemma/",
   "impacto": "A coleção aberta adaptou modelos Gemma à arquitetura com codificador e decodificador separados para geração condicionada.",
   "motivo": "Família especializada distinta da arquitetura de geração do Gemma principal."
  },
  {
   "data": "2025-07-09",
   "empresa": "xAI",
   "modelo": "Grok 4 Heavy",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-4",
   "impacto": "O plano SuperGrok Heavy deu acesso à versão do Grok 4 que usa mais computação e avalia o problema com vários agentes.",
   "motivo": "Nível de computação ampliada da geração Grok 4, tratado como as edições Pro dos GPT."
  },
  {
   "data": "2025-07-10",
   "empresa": "Upstage",
   "modelo": "Solar Pro 2",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://www.upstage.ai/news/solar-pro-2",
   "impacto": "Modelo de linguagem de 31 bilhões de parâmetros para conversas, raciocínio e tarefas multilíngues, oferecido pela Upstage.",
   "motivo": "Nova geração do modelo principal da empresa."
  },
  {
   "data": "2025-07-10",
   "empresa": "Liquid AI",
   "modelo": "LFM2",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://www.liquid.ai/blog/liquid-foundation-models-v2-our-second-series-of-generative-ai-models",
   "impacto": "Família para inferência no dispositivo com pesos de 350 milhões, 700 milhões e 1,2 bilhão de parâmetros no lançamento.",
   "motivo": "Modelo aberto relevante de laboratório sem trilha própria, no nível aplicado a Liquid AI em 2026."
  },
  {
   "data": "2025-07-10",
   "empresa": "Mistral",
   "modelo": "Devstral Medium",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/devstral-2507",
   "impacto": "Nível de maior capacidade do Devstral para editar código com ferramentas, disponível na API da Mistral.",
   "motivo": "Novo nível de uma família especializada que já havia estreado em maio."
  },
  {
   "data": "2025-07-10",
   "empresa": "Mistral",
   "modelo": "Devstral Small 1.1",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/devstral-2507",
   "impacto": "Atualização do Devstral Small com melhor desempenho ao usar diferentes instruções e estruturas de agentes. Os pesos continuaram disponíveis sob Apache 2.0.",
   "motivo": "Revisão relevante do modelo aberto no mesmo anúncio do nível Medium."
  },
  {
   "data": "2025-07-10",
   "empresa": "Reka",
   "modelo": "Reka Flash 3.1",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://reka.ai/news/reka-flash-3-1-and-reka-quant",
   "impacto": "A Reka abriu os pesos da atualização do Flash 3 treinada com aprendizado por reforço.",
   "motivo": "Atualização da geração Flash 3."
  },
  {
   "data": "2025-07-10",
   "empresa": "Reka",
   "modelo": "Reka Research",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://reka.ai/news/reka-research-knowledge-made-accessible",
   "impacto": "Agente que pesquisa na web e em documentos privados e sintetiza respostas. O lançamento ofereceu créditos para novas contas.",
   "motivo": "Ferramenta de pesquisa com acesso direto e função distinta do modelo Flash 3.1."
  },
  {
   "data": "2025-07-15",
   "empresa": "LG AI Research",
   "modelo": "EXAONE 4.0",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://github.com/LG-AI-EXAONE/K-EXAONE-2.0/blob/main/README.md",
   "impacto": "Nova geração com raciocínio híbrido e suporte ao uso de ferramentas, lançada em 1,2 e 32 bilhões de parâmetros.",
   "motivo": "Geração principal da família EXAONE."
  },
  {
   "data": "2025-07-15",
   "empresa": "Zhipu AI",
   "modelo": "CogVideoX-3",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "O gerador da Zhipu passou a produzir vídeo a partir de texto ou imagem na plataforma da empresa.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-07-15",
   "empresa": "Liquid AI",
   "modelo": "Liquid Apollo",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.liquid.ai/blog/liquid-ai-launches-leap-and-apollo-bringing-edge-ai-to-every-developer",
   "impacto": "Aplicativo para baixar e conversar com modelos inteiramente no celular, lançado pela Liquid AI em Android e iOS após a aquisição do aplicativo.",
   "motivo": "Cliente público que leva a inferência local aos usuários de celular."
  },
  {
   "data": "2025-07-15",
   "empresa": "Mistral",
   "modelo": "Voxtral",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/voxtral",
   "impacto": "Modelo aberto de 24 bilhões de parâmetros para transcrever, resumir e responder a perguntas sobre gravações, também oferecido por API.",
   "motivo": "Família de áudio de um laboratório cuja série principal é de linguagem, como Voxtral 3 na régua de 2026."
  },
  {
   "data": "2025-07-16",
   "empresa": "Lightricks",
   "modelo": "LTX-Video 0.9.8",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/Lightricks/LTX-Video",
   "impacto": "Pesos de 2 e 13 bilhões de parâmetros passaram a permitir planos de até um minuto na versão maior.",
   "motivo": "Atualização que ampliou a duração suportada dos vídeos."
  },
  {
   "data": "2025-07-17",
   "empresa": "Moonshot AI",
   "modelo": "Kimi Playground",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://platform.kimi.com/blog/posts/changelog",
   "impacto": "O ambiente interativo da plataforma passou a permitir testar modelos com servidores MCP.",
   "motivo": "Prévia pública ou nova versão de uma ferramenta existente."
  },
  {
   "data": "2025-07-17",
   "empresa": "Mistral",
   "modelo": "Le Chat – Deep Research",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/le-chat-dives-deep",
   "impacto": "O Le Chat ganhou um modo de pesquisa que consulta fontes e redige relatórios, lançado junto com voz e projetos.",
   "motivo": "Novo fluxo de trabalho em um assistente existente."
  },
  {
   "data": "2025-07-17",
   "empresa": "Runway",
   "modelo": "Act-Two",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://runway.com/changelog",
   "impacto": "A segunda geração da captura de atuação transfere expressões e movimentos de rosto, corpo e mãos de um vídeo para um personagem.",
   "motivo": "Série especializada de animação de personagens."
  },
  {
   "data": "2025-07-21",
   "empresa": "Alibaba",
   "modelo": "Qwen3-2507",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen3",
   "impacto": "A revisão distribuiu pesos distintos para resposta direta (Instruct) e raciocínio (Thinking) nos tamanhos 235B-A22B, 30B-A3B e 4B.",
   "motivo": "Atualização da família Qwen 3, já registrada, com pesos dedicados aos dois modos."
  },
  {
   "data": "2025-07-21",
   "empresa": "Motif Technologies",
   "modelo": "Motif Vision 6B Preview",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/Motif-Technologies/Motif-Image-6B-Preview",
   "impacto": "Modelo de texto para imagem de 6 bilhões de parâmetros, com arquitetura MMDiT e flow matching, treinado do zero em 96 GPUs MI250. A prévia foi publicada com checkpoints e demo no Model Hub da Motif.",
   "motivo": "Mídia que não é a principal da empresa (o foco da Motif é linguagem); secundária pelo critério."
  },
  {
   "data": "2025-07-22",
   "empresa": "NAVER Cloud",
   "modelo": "HyperCLOVA X SEED 14B Think",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://www.navercorp.com/en/media/pressReleasesDetail?seq=33144",
   "impacto": "Modelo aberto de raciocínio em coreano e inglês, liberado também para uso comercial.",
   "motivo": "Variante de raciocínio compacta da família SEED, com lançamento próprio."
  },
  {
   "data": "2025-07-22",
   "empresa": "Alibaba",
   "modelo": "Qwen3-Coder",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen3-coder/",
   "impacto": "Modelo aberto de código com 480B parâmetros totais e 35B ativos, contexto nativo de 256K e foco em tarefas agênticas de programação. Foi lançado ao lado do CLI Qwen Code.",
   "motivo": "Modelo especializado de código de uma família já registrada; entra como secundário pela regra de variante."
  },
  {
   "data": "2025-07-23",
   "empresa": "Microsoft",
   "modelo": "GitHub Spark",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.blog/changelog/2025-07-23-github-spark-in-public-preview-for-copilot-pro-subscribers/?_bhlid=531804f41773fc4fa7663aed2776746b2fa55888",
   "impacto": "Assinantes Copilot Pro+ passaram a construir e publicar aplicativos completos por instruções em linguagem natural.",
   "motivo": "Ferramenta em prévia pública para criar e hospedar apps."
  },
  {
   "data": "2025-07-24",
   "empresa": "Google",
   "modelo": "Opal",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/en/introducing-opal/?product=crm",
   "impacto": "A beta pública nos EUA permitiu criar, testar e compartilhar miniaplicativos de IA descrevendo o fluxo em linguagem natural.",
   "motivo": "Ferramenta experimental com acesso público."
  },
  {
   "data": "2025-07-26",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "Intern-S1",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.shlab.org.cn/news/5444185",
   "impacto": "Modelo científico multimodal de 241 bilhões de parâmetros (235B de linguagem + 6B de visão), com tokenizer dinâmico para fórmulas químicas, proteínas e sinais sísmicos. Foi publicado com pesos abertos e alcançou 77,7 no MMMU, à frente do InternVL3-78B.",
   "motivo": "Primeiro modelo científico multimodal aberto da família Intern-S, novo tipo de modelo do laboratório; marco pela regra de 'primeiro' claro."
  },
  {
   "data": "2025-07-26",
   "empresa": "Tencent",
   "modelo": "HunyuanWorld 1.0",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Modelo aberto que gera mundos 3D exploráveis de 360 graus a partir de texto ou imagem, combinando panorama, camadas semânticas e reconstrução 3D hierárquica.",
   "motivo": "Lançamento de mídia 3D fora da linha principal do laboratório."
  },
  {
   "data": "2025-07-28",
   "empresa": "Alibaba",
   "modelo": "Wan2.2",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://github.com/Wan-Video/Wan2.2",
   "impacto": "A geração usa mistura de especialistas nos modelos A14B para texto e imagem como entrada (T2V e I2V) e inclui TI2V de 5B, com adições posteriores de animação por áudio (S2V) e transferência de movimento (Animate), ambas de 14B.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-07-28",
   "empresa": "Microsoft",
   "modelo": "Copilot Mode no Edge",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blogs.windows.com/msedgedev/2025/07/28/introducing-copilot-mode-in-edge-a-new-way-to-browse-the-web/?LanguageId=1",
   "impacto": "O Edge para Windows e macOS ganhou um modo experimental que usa o contexto de abas e comandos de voz para navegar.",
   "motivo": "Novo modo público de operar um navegador existente."
  },
  {
   "data": "2025-07-29",
   "empresa": "Google",
   "modelo": "Video Overviews do NotebookLM",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/notebooklm-video-overviews-studio-upgrades/?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "O NotebookLM passou a transformar as fontes de um caderno em apresentações de slides narradas.",
   "motivo": "Atualização de produto com uma nova forma de saída para o usuário."
  },
  {
   "data": "2025-07-29",
   "empresa": "OpenAI",
   "modelo": "Study mode no ChatGPT",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/chatgpt-study-mode/",
   "impacto": "O modo de estudo passou a conduzir sessões com perguntas, exercícios e pistas progressivas, inclusive no plano gratuito.",
   "motivo": "Novo fluxo de tutoria dentro de um app existente."
  },
  {
   "data": "2025-07-30",
   "empresa": "Mistral",
   "modelo": "Codestral 25.08",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/codestral-25-08",
   "impacto": "Atualização de julho do modelo de programação, com melhorias na velocidade e na precisão das sugestões de código.",
   "motivo": "Snapshot com mudança mensurável em uma série especializada."
  },
  {
   "data": "2025-07-30",
   "empresa": "Ollama",
   "modelo": "Ollama app",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://ollama.com/blog/new-app",
   "impacto": "Aplicativo gráfico de conversa com modelos locais no macOS e no Windows, com suporte a arquivos.",
   "motivo": "Novo cliente de uso direto para a infraestrutura local do Ollama."
  },
  {
   "data": "2025-07-31",
   "empresa": "StepFun",
   "modelo": "Step3",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://chat.stepfun.com/research/en/step3",
   "impacto": "O novo modelo principal usa uma arquitetura esparsa para raciocinar sobre texto e imagens.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-07-31",
   "empresa": "Runway",
   "modelo": "Aleph",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://runway.com/changelog",
   "impacto": "Modelo de edição que transforma vídeos por instrução, permitindo alterar objetos e cenas a partir da filmagem. O histórico registra acesso pelos planos pagos em 31 de julho.",
   "motivo": "Estreia de uma família da Runway dedicada à edição generativa de filmagens."
  },
  {
   "data": "2025-07-31",
   "empresa": "Cohere",
   "modelo": "Command A Vision",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/command-a-vision",
   "impacto": "Variante multimodal do Command A para responder a perguntas sobre imagens e documentos, disponível na plataforma e com pesos para pesquisa.",
   "motivo": "Especialização em visão da família Command A."
  },
  {
   "data": "2025-07-31",
   "empresa": "Krea",
   "modelo": "FLUX.1 Krea [dev]",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://www.krea.ai/blog/flux-krea-open-source-release",
   "impacto": "A Krea e a Black Forest Labs publicaram pesos de uma versão do Krea 1 voltada a controle estético, compatível com ferramentas FLUX.1.",
   "motivo": "Lançamento aberto desenvolvido com a própria autora da família FLUX, com distribuição distinta do serviço Krea 1."
  },
  {
   "data": "2025-08-01",
   "empresa": "Google",
   "modelo": "Gemini 2.5 Deep Think",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/gemini-2-5-deep-think/",
   "impacto": "Assinantes Ultra receberam uma versão de raciocínio paralelo para explorar hipóteses antes de responder.",
   "motivo": "Variante de raciocínio do Gemini 2.5 com acesso por assinatura."
  },
  {
   "data": "2025-08-01",
   "empresa": "Moonshot AI",
   "modelo": "Kimi K2 Turbo Preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://platform.kimi.com/blog/posts/changelog",
   "impacto": "A API passou a oferecer uma versão de alta velocidade do K2.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-08-01",
   "empresa": "Alibaba",
   "modelo": "Qwen3-Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Flash da API combinou modos de pensamento e resposta direta, com contexto de 1 milhão de tokens e preço por faixa de contexto. O snapshot qwen-flash-2025-07-28 foi a primeira versão.",
   "motivo": "Variante Flash da família Qwen3; secundária pela regra de versão."
  },
  {
   "data": "2025-08-04",
   "empresa": "Alibaba",
   "modelo": "Qwen-Image",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://github.com/QwenLM/Qwen-Image",
   "impacto": "A primeira geração da família Qwen-Image abriu os pesos para síntese de imagens com texto legível, inclusive em chinês.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-08-05",
   "empresa": "Anthropic",
   "modelo": "Claude Opus 4.1",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/claude-opus-4-1",
   "impacto": "A atualização do Opus chegou aos planos pagos, ao Claude Code e à API com melhorias em programação e tarefas com agentes.",
   "motivo": "Continuidade da série Opus, já registrada como marco."
  },
  {
   "data": "2025-08-05",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Music",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://elevenlabs.io/blog/eleven-music-is-here",
   "impacto": "Primeiro modelo musical da ElevenLabs, lançado no site para gerar músicas instrumentais ou com vocais a partir de instruções.",
   "motivo": "Estreia da empresa na geração de faixas musicais completas."
  },
  {
   "data": "2025-08-06",
   "empresa": "Cohere",
   "modelo": "North",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://cohere.com/blog/north-ga",
   "impacto": "A Cohere abriu em geral o North, plataforma de agentes que conecta dados corporativos (Gmail, Slack, Salesforce, SharePoint) e permite criar agentes e automações com implantação privada, em nuvem ou on-premise. Estava em acesso antecipado desde janeiro de 2025.",
   "motivo": "Plataforma de agentes que vira infraestrutura para empresas, na linha de ferramenta marcante (agente/app que muda o uso); é a primeira plataforma do tipo da Cohere e ficou amplamente disponível em agosto de 2025."
  },
  {
   "data": "2025-08-07",
   "empresa": "Cursor",
   "modelo": "Cursor Agent CLI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cursor.com/blog/cli",
   "impacto": "O agente do Cursor passou a funcionar diretamente no terminal, em modo interativo ou sem interface para automação.",
   "motivo": "Cliente de terminal de uma ferramenta já presente na régua."
  },
  {
   "data": "2025-08-11",
   "empresa": "Zhipu AI",
   "modelo": "GLM-4.5V",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "A versão visual do GLM-4.5 combina compreensão de imagens e raciocínio.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-08-12",
   "empresa": "Allen AI",
   "modelo": "MolmoAct",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/molmoact",
   "impacto": "Modelo aberto de raciocínio para robótica que usa a observação visual e a instrução para representar trajetórias e gerar ações.",
   "motivo": "Modelo especializado com saída para controle de robôs."
  },
  {
   "data": "2025-08-12",
   "empresa": "Liquid AI",
   "modelo": "LFM2-VL",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.liquid.ai/blog/lfm2-vl-efficient-vision-language-models",
   "impacto": "A família LFM2 passou a aceitar imagens e texto, com modelos multimodais compactos para execução local.",
   "motivo": "Especialização multimodal com pesos públicos."
  },
  {
   "data": "2025-08-12",
   "empresa": "Mistral",
   "modelo": "Mistral Medium 3.1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.mistral.ai/resources/release-notes",
   "impacto": "A Mistral disponibilizou a revisão 3.1 de seu modelo multimodal Medium na API.",
   "motivo": "Atualização de uma geração Medium já registrada."
  },
  {
   "data": "2025-08-14",
   "empresa": "Google",
   "modelo": "Imagen 4 Fast",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "A API passou a oferecer o nível Fast do Imagen 4 para geração de imagens com menor latência.",
   "motivo": "Nível de velocidade da família de imagem já registrada."
  },
  {
   "data": "2025-08-14",
   "empresa": "NVIDIA",
   "modelo": "Canary-1B-v2",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/nvidia/canary-1b-v2",
   "impacto": "O modelo aberto passou a combinar transcrição em 25 idiomas europeus e tradução de fala entre inglês e as demais línguas cobertas.",
   "motivo": "Nova versão de uma família especializada de fala."
  },
  {
   "data": "2025-08-14",
   "empresa": "NVIDIA",
   "modelo": "Parakeet TDT v3",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3",
   "impacto": "O novo checkpoint passou a transcrever fala em 25 idiomas europeus com identificação automática da língua.",
   "motivo": "Atualização relevante de cobertura linguística da série de transcrição."
  },
  {
   "data": "2025-08-18",
   "empresa": "NVIDIA",
   "modelo": "NVIDIA Nemotron Nano 2",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/nvidia/NVIDIA-Nemotron-Nano-9B-v2",
   "impacto": "A NVIDIA abriu o modelo híbrido de 9B com contexto de 128 mil tokens e raciocínio configurável para tarefas de linguagem e agentes.",
   "motivo": "Nova geração pública do nível Nano de Nemotron em lançamento próprio."
  },
  {
   "data": "2025-08-20",
   "empresa": "Aleph Alpha",
   "modelo": "TFree-HAT 7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://aleph-alpha.com/en/blog/introducing-tfree-hat-7b-tokenizer-free-models-achieving-top-tier-multilingual-performance",
   "impacto": "Dois checkpoints abertos de 7 bilhões de parâmetros com arquitetura HAT sem tokenizer, treinados do zero em inglês e alemão: a base e uma versão pós-treinada por DPO. A empresa também abriu a implementação de inferência em vLLM e 200 checkpoints de pré-treinamento.",
   "motivo": "Modelo de pesquisa de 7B com pesos públicos, não é a geração principal do laboratório; entra como secundário pela regra de modelo aberto relevante de laboratório sem trilha de fronteira."
  },
  {
   "data": "2025-08-20",
   "empresa": "ByteDance",
   "modelo": "Seed-OSS-36B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Série aberta de 36B parâmetros treinada em 12 trilhões de tokens, com contexto nativo de 512K e orçamento de raciocínio controlável pelo usuário. Pesos abertos.",
   "motivo": "Modelo aberto relevante de um laboratório acompanhado; entra como secundário."
  },
  {
   "data": "2025-08-21",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V3.1",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "Um único modelo passou a atender os modos de resposta direta e de raciocínio no chat e na API.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-08-21",
   "empresa": "Cohere",
   "modelo": "Command A Reasoning",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.cohere.com/changelog/2025-08-21-command-a-reasoning",
   "impacto": "Variante com raciocínio híbrido, janela de 256 mil tokens e uso de ferramentas em 23 idiomas, disponível na API de chat.",
   "motivo": "Especialização em raciocínio do modelo principal."
  },
  {
   "data": "2025-08-25",
   "empresa": "Microsoft",
   "modelo": "VibeVoice",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/microsoft/VibeVoice",
   "impacto": "A Microsoft abriu o modelo de síntese de diálogos com até quatro vozes e duração de até 90 minutos.",
   "motivo": "Família de mídia especializada em fala longa com vários locutores."
  },
  {
   "data": "2025-08-26",
   "empresa": "Google",
   "modelo": "Gemini 2.5 Flash Image (Nano Banana)",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://developers.googleblog.com/en/introducing-gemini-2-5-flash-image/?pubDate=20250905",
   "impacto": "O modelo chegou à API e ao AI Studio para gerar e editar imagens preservando a aparência de pessoas e objetos ao longo de várias instruções.",
   "motivo": "Primeira geração da série de edição de imagens Nano Banana."
  },
  {
   "data": "2025-08-26",
   "empresa": "Allen AI",
   "modelo": "Asta",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://allenai.org/blog/asta",
   "impacto": "Agentes de pesquisa científica passaram a buscar artigos e sintetizar evidências a partir de perguntas sobre a literatura.",
   "motivo": "Ferramenta pública que muda o fluxo de revisão de literatura."
  },
  {
   "data": "2025-08-26",
   "empresa": "Nous Research",
   "modelo": "Hermes 4",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://nousresearch.com/releases/",
   "impacto": "Família de modelos híbridos de raciocínio com 14B, 70B e 405B parâmetros, baseada no Qwen3-14B e no Llama 3.1, com modo de pensamento explícito e alinhamento neutro. Os pesos foram publicados e o modelo ficou disponível no Nous Chat e em provedores como OpenRouter.",
   "motivo": "Modelo aberto relevante de um laboratório que pós-treina modelos de terceiros, sem trilha de fronteira própria; secundário pela regra do laboratório sem trilha própria."
  },
  {
   "data": "2025-08-27",
   "empresa": "OpenAI",
   "modelo": "Codex IDE extension",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/codex/changelog/",
   "impacto": "A extensão levou o agente ao VS Code, Cursor e Windsurf e permitiu alternar entre tarefas locais e na nuvem.",
   "motivo": "Novo cliente do Codex, como o aplicativo de desktop na referência de 2026."
  },
  {
   "data": "2025-08-27",
   "empresa": "Krea",
   "modelo": "Realtime Video",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.krea.ai/blog/announcing-realtime-video",
   "impacto": "Ferramentas de pintura, webcam ou captura de tela passaram a alimentar a geração de vídeo em tempo real enquanto o usuário altera a entrada.",
   "motivo": "Família de vídeo interativo de empresa acompanhada na régua ampliada."
  },
  {
   "data": "2025-08-27",
   "empresa": "Alibaba",
   "modelo": "Qwen-MT-Image",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://302.ai/product/detail/tongyiwanxiang-qwen-mt-image",
   "impacto": "Serviço de tradução de texto dentro de imagens entre 11 idiomas, preservando layout e tipografia, com glossário e filtro de termos; entrou na API do Model Studio.",
   "motivo": "Modelo de imagem fora da linha principal do laboratório; secundário pela regra de mídia especializada."
  },
  {
   "data": "2025-08-28",
   "empresa": "OpenAI",
   "modelo": "gpt-realtime",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-gpt-realtime/",
   "impacto": "O novo modelo de voz entrou em disponibilidade geral na Realtime API, com entrada de imagem, instruções faladas mais precisas e chamadas de ferramentas.",
   "motivo": "Versão de produção da série de áudio em tempo real para desenvolvedores."
  },
  {
   "data": "2025-08-28",
   "empresa": "xAI",
   "modelo": "Grok Code Fast 1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-code-fast-1",
   "impacto": "O modelo para programação com agentes pôde ser usado em ferramentas como GitHub Copilot e Cursor para editar código e trabalhar com o terminal.",
   "motivo": "Modelo especializado em programação, com nome e distribuição próprios."
  },
  {
   "data": "2025-08-28",
   "empresa": "Allen AI",
   "modelo": "OLMoASR",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/olmoasr",
   "impacto": "Família de reconhecimento de fala com pesos, dados e receita de treinamento abertos para transcrição de áudio.",
   "motivo": "Família de áudio de laboratório cuja série principal é de linguagem."
  },
  {
   "data": "2025-08-28",
   "empresa": "Cohere",
   "modelo": "Command A Translate",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/command-a-translate",
   "impacto": "Modelo especializado em tradução, lançado na plataforma da Cohere e com pesos disponíveis para pesquisa.",
   "motivo": "Variante de tradução da família Command A."
  },
  {
   "data": "2025-08-28",
   "empresa": "Tencent",
   "modelo": "HunyuanVideo-Foley",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/tencent/HunyuanVideo-Foley",
   "impacto": "Modelo aberto de áudio para vídeo que gera efeitos sonoros sincronizados a partir do vídeo e de uma descrição textual, com saída em 48 kHz e versão XL em setembro.",
   "motivo": "Lançamento de mídia de áudio fora da linha principal do laboratório; secundário pela regra de mídia especializada."
  },
  {
   "data": "2025-08-29",
   "empresa": "StepFun",
   "modelo": "Step-Audio 2 mini",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/stepfun-ai/Step-Audio2",
   "impacto": "O modelo aberto de diálogo falado e uso de ferramentas foi lançado com pesos Base para adaptação e recebeu depois a variante Think, que aplica raciocínio a perguntas sobre áudio.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-08-29",
   "empresa": "Google",
   "modelo": "Chirp 3: Transcription",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.cloud.google.com/speech-to-text/docs/release-notes",
   "impacto": "A nova geração de ASR do Google Cloud entrou em prévia pública com diarização, detecção automática de idioma e transcrição em mais de 85 idiomas. Ficou GA em 13/10/2025.",
   "motivo": "Nova geração de uma família de fala, especializada em transcrição; secundário pela regra de mídia/variante que não é a principal da empresa."
  },
  {
   "data": "2025-09-01",
   "empresa": "Meituan",
   "modelo": "LongCat-Flash-Chat",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://www.meituan.com/news/NN250901129002898",
   "impacto": "A Meituan abriu sua família de modelos de conversa com um modelo de 560 bilhões de parâmetros que ativa diferentes especialistas por token.",
   "motivo": "Primeiro modelo público desta linha do laboratório."
  },
  {
   "data": "2025-09-02",
   "empresa": "Swiss AI Initiative",
   "modelo": "Apertus",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://www.swisscom.ch/en/about/news/2025/09/02-apertus.html",
   "impacto": "ETH Zürich, EPFL e CSCS lançaram modelos multilíngues de 8 e 70 bilhões de parâmetros com pesos e documentação de treinamento abertos.",
   "motivo": "Primeira família aberta de grande escala da iniciativa suíça."
  },
  {
   "data": "2025-09-03",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternVL3.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.shlab.org.cn/news/5444207",
   "impacto": "Atualização da família InternVL com nove tamanhos de 1B a 241B parâmetros e foco em agentes de GUI, raciocínio espacial e gráficos vetoriais. O modelo principal, de 241B-A28B, alcançou 77,7 no MMMU e foi publicado com pesos abertos.",
   "motivo": "Atualização relevante da geração InternVL3, sem ser uma nova geração; secundária pela regra de snapshot/atualização."
  },
  {
   "data": "2025-09-05",
   "empresa": "Moonshot AI",
   "modelo": "Kimi-K2-Instruct-0905",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://platform.kimi.com/blog/posts/changelog",
   "impacto": "A atualização do K2 ampliou a janela de contexto para 256 mil tokens e reforçou a programação com ferramentas.",
   "motivo": "Atualização de um modelo anterior da mesma série."
  },
  {
   "data": "2025-09-08",
   "empresa": "Physical Intelligence",
   "modelo": "π0.5",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://github.com/Physical-Intelligence/openpi/commit/e061c093e78a0ffff60b4adca71a9ba466ba4243",
   "impacto": "A Physical Intelligence abriu os pesos do π0.5 no openpi (checkpoints base, LIBERO e DROID), com suporte a JAX e PyTorch. O modelo de 3 bilhões de parâmetros generaliza para casas e objetos novos, com 94% de sucesso nas tarefas fora da distribuição.",
   "motivo": "Continuidade de uma série que já é marco (π0 é marco na régua); a nova versão com pesos abertos mantém o peso de marco pela regra de continuidade."
  },
  {
   "data": "2025-09-08",
   "empresa": "StepFun",
   "modelo": "Step1X-Edit v1.2",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/stepfun-ai/Step1X-Edit",
   "impacto": "A revisão introduziu raciocínio para planejar edições de imagem na prévia de setembro e chegou à versão final em novembro.",
   "motivo": "Atualização pública do editor com planejamento das edições, registrada na data da prévia."
  },
  {
   "data": "2025-09-08",
   "empresa": "Tencent",
   "modelo": "HunyuanImage 2.1",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Modelo aberto de difusão de 17B parâmetros que gera imagens em 2K, com um LLM multimodal e um codificador multilíngue sensível a caracteres para alinhamento e renderização de texto.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-09-08",
   "empresa": "Alibaba",
   "modelo": "Qwen3-ASR-Flash",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://help.aliyun.com/en/model-studio/newly-released-models",
   "impacto": "Modelo de reconhecimento de fala multilíngue construído sobre o Qwen3-Omni, com 11 idiomas, viés de contexto e reconhecimento de canto; ficou disponível na API do Model Studio.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2025-09-09",
   "empresa": "MBZUAI",
   "modelo": "K2 Think",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.prnewswire.com/news-releases/mbzuai-and-g42-launch-k2-think-a-leading-open-source-system-for-advanced-ai-reasoning-302551074.html",
   "impacto": "A MBZUAI e a G42 lançaram o K2 Think, sistema aberto de raciocínio de 32 bilhões de parâmetros que iguala modelos muito maiores em matemática. Pesos, dados e código ficaram disponíveis no Hugging Face e em k2think.ai.",
   "motivo": "Primeiro modelo de fronteira da MBZUAI/Instituto de Modelos de Fundação, aberto de ponta a ponta; marco pela regra de primeiro modelo de uma empresa."
  },
  {
   "data": "2025-09-09",
   "empresa": "ByteDance",
   "modelo": "Seedream 4.0",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Unificou geração e edição de imagens em uma arquitetura, com raciocínio de senso comum, referências múltiplas e saída de até 4K.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-09-10",
   "empresa": "Replit",
   "modelo": "Agent 3",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://replit.com/blog/introducing-agent-3-our-most-autonomous-agent-yet",
   "impacto": "O agente passou a testar a aplicação em um navegador e corrigir seu trabalho durante execuções mais longas.",
   "motivo": "Nova versão do agente de desenvolvimento da Replit."
  },
  {
   "data": "2025-09-10",
   "empresa": "Stability AI",
   "modelo": "Stable Audio 2.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stability-ai-introduces-stable-audio-25-the-first-audio-model-built-for-enterprise-sound-production-at-scale",
   "impacto": "Gera música e efeitos sonoros a partir de descrições, com acesso pelo Stable Audio e por API.",
   "motivo": "Atualização da família de áudio da Stability AI."
  },
  {
   "data": "2025-09-10",
   "empresa": "InclusionAI",
   "modelo": "Ling-mini-2.0",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.siliconflow.com/zh-tw/models/ling-flash-2-0",
   "impacto": "Modelo aberto de 16B parâmetros da arquitetura Ling 2.0, com 1/32 de ativação e foco em eficiência para uso local e em lote.",
   "motivo": "Variante Mini da família Ling; secundária pela regra de versão."
  },
  {
   "data": "2025-09-11",
   "empresa": "Alibaba",
   "modelo": "Qwen3-Next",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://llmlineage.com/en/models/qwen3-next-80b-a3b",
   "impacto": "Série aberta de 80B parâmetros totais e 3B ativos, com atenção híbrida Gated DeltaNet e MoE ultraesparso, contexto nativo de 262 mil tokens e variantes Instruct e Thinking. Foi a base arquitetural da geração Qwen3.5.",
   "motivo": "Modelo aberto relevante de um laboratório acompanhado, com arquitetura nova; entra como secundário por ser uma prévia de eficiência, não o flagship."
  },
  {
   "data": "2025-09-15",
   "empresa": "OpenAI",
   "modelo": "GPT-5-Codex",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-upgrades-to-codex/",
   "impacto": "O Codex passou a usar uma versão do GPT-5 treinada para programar, revisar código e sustentar tarefas longas.",
   "motivo": "Primeira geração GPT-5 da série de modelos Codex, acompanhada como principal em 2026."
  },
  {
   "data": "2025-09-17",
   "empresa": "Mistral",
   "modelo": "Magistral Medium 1.2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.mistral.ai/resources/release-notes",
   "impacto": "O nível Medium de raciocínio passou a aceitar imagens além de texto.",
   "motivo": "Atualização multimodal relevante da série Magistral."
  },
  {
   "data": "2025-09-17",
   "empresa": "Mistral",
   "modelo": "Magistral Small 1.2",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://docs.mistral.ai/resources/release-notes",
   "impacto": "A revisão aberta do Magistral Small acrescentou entrada visual ao modelo de raciocínio de 24 bilhões de parâmetros.",
   "motivo": "Revisão relevante do nível aberto da família, lançada com a atualização do Medium."
  },
  {
   "data": "2025-09-17",
   "empresa": "IBM",
   "modelo": "Granite Docling 258M",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/ibm-granite/granite-docling-258M",
   "impacto": "Modelo aberto de 258M parâmetros que converte páginas em DocTags preservando layout, tabelas, fórmulas e código. Pesos Apache 2.0 no Hugging Face, integrado à biblioteca Docling.",
   "motivo": "Modelo especializado da família Granite para documentos; secundário pela regra de variante especializada."
  },
  {
   "data": "2025-09-18",
   "empresa": "Luma",
   "modelo": "Ray3",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://lumalabs.ai/news/ray3",
   "impacto": "Nova geração de vídeo da Dream Machine, com geração em HDR e modo de rascunho para explorar movimentos e composição.",
   "motivo": "Continuidade da família principal Ray, com acesso anunciado na Dream Machine."
  },
  {
   "data": "2025-09-18",
   "empresa": "Notion",
   "modelo": "Notion Agent",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.notion.com/en-gb/releases/2025-09-18",
   "impacto": "O agente do Notion 3.0 passou a atuar sobre páginas e bases de dados, executando tarefas com o contexto do espaço de trabalho.",
   "motivo": "Agente para usuários de um aplicativo de trabalho que permite delegar ações em vários documentos."
  },
  {
   "data": "2025-09-18",
   "empresa": "InclusionAI",
   "modelo": "Ling-flash-2.0",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.siliconflow.com/zh-tw/models/ling-flash-2-0",
   "impacto": "Modelo aberto de 100B parâmetros com 6,1B ativos, treinado em mais de 20 trilhões de tokens e voltado a raciocínio, código e uso agêntico com contexto de 128K.",
   "motivo": "Variante Flash da família Ling 2.0; secundária pela regra de versão."
  },
  {
   "data": "2025-09-19",
   "empresa": "xAI",
   "modelo": "Grok 4 Fast",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-4-fast",
   "impacto": "A xAI lançou o nível econômico com contexto de dois milhões de tokens e configurações com e sem raciocínio.",
   "motivo": "Variante Fast do Grok 4. As configurações técnicas são um só lançamento."
  },
  {
   "data": "2025-09-19",
   "empresa": "Xiaomi",
   "modelo": "MiMo-Audio",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/xiaomi",
   "impacto": "Modelo de linguagem de áudio aberto, pré-treinado em mais de 100 milhões de horas de áudio, com aprendizado few-shot para conversão de voz, transferência de estilo e continuação de fala.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-09-22",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V3.1-Terminus",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "A revisão do V3.1 reduziu a mistura de idiomas nas respostas e melhorou o uso de ferramentas.",
   "motivo": "Atualização de um modelo anterior da mesma série."
  },
  {
   "data": "2025-09-22",
   "empresa": "Alibaba",
   "modelo": "Qwen3-TTS-Flash",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://theaidatabase.com/m/alibaba-qwen3-tts.html",
   "impacto": "A API de síntese de fala da Qwen abriu com 17 vozes em 10 idiomas e vários dialetos chineses, com latência de 97 ms no primeiro pacote. Os pesos da família Qwen3-TTS só seriam abertos em janeiro de 2026.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2025-09-22",
   "empresa": "Alibaba",
   "modelo": "Qwen3-Omni",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwen.ai/blog?id=qwen3-omni",
   "impacto": "Modelo omni aberto de 30B-A3B que entende texto, imagem, áudio e vídeo e gera fala em tempo real, com desempenho de topo em 36 benchmarks de áudio e áudio-visual.",
   "motivo": "Linha multimodal especializada da Qwen, paralela ao flagship de texto; entra como secundária."
  },
  {
   "data": "2025-09-22",
   "empresa": "Meituan",
   "modelo": "LongCat-Flash-Thinking",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://tech.meituan.com/2025/09/22/LongCat-Flash-Thinking.html",
   "impacto": "Modelo de raciocínio aberto de 560B parâmetros (cerca de 27B ativos em média), com pensamento profundo e chamada de ferramentas; chegou ao LongCat e ao Hugging Face.",
   "motivo": "Variante de raciocínio da família LongCat-Flash, cujo modelo principal já é marco; secundária pela regra de versão."
  },
  {
   "data": "2025-09-23",
   "empresa": "Suno",
   "modelo": "v5",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://suno.com/release-notes/introducing-v5-the-world-s-best-music-model",
   "impacto": "Nova geração de músicas com vocais e arranjos mais consistentes e opção de remasterizar faixas anteriores.",
   "motivo": "Geração principal da família musical."
  },
  {
   "data": "2025-09-23",
   "empresa": "Google",
   "modelo": "Mixboard",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/mixboard/",
   "impacto": "O Google Labs abriu nos EUA um quadro visual em que é possível gerar, editar e combinar imagens para explorar ideias.",
   "motivo": "Ferramenta criativa em beta pública."
  },
  {
   "data": "2025-09-23",
   "empresa": "Alibaba",
   "modelo": "Qwen3-VL",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen3-VL",
   "impacto": "A família interpreta imagens e vídeos em versões Instruct para resposta direta e Thinking para raciocínio, nos tamanhos 2B, 4B, 8B, 32B, 30B-A3B e 235B-A22B.",
   "motivo": "Família especializada em compreensão visual dentro da série Qwen3."
  },
  {
   "data": "2025-09-23",
   "empresa": "Kuaishou",
   "modelo": "Kling AI 2.5 Turbo",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-launches-25-turbo-video-model-industry-leading",
   "impacto": "A versão Turbo reduziu o custo de gerar vídeo e melhorou movimentos de câmera e de personagens.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-09-23",
   "empresa": "Alibaba",
   "modelo": "Qwen3-LiveTranslate-Flash",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/blog/602585",
   "impacto": "Modelo de interpretação simultânea em 18 idiomas e 6 dialetos, com cerca de 3 segundos de latência e uso de pistas visuais como lábios, gestos e texto na tela.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2025-09-24",
   "empresa": "Alibaba",
   "modelo": "Qwen3-Max",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://frontierlog.ai/event/2025-09-24-qwen3-max",
   "impacto": "O flagship de texto da Qwen chegou com mais de 1 trilhão de parâmetros, pré-treinado em 36 trilhões de tokens, disponível no Qwen Chat e na API do Alibaba Cloud Model Studio. Uma prévia tinha aberto em 5 de setembro.",
   "motivo": "Versão principal da família de modelos do laboratório, na mesma linha do Qwen2.5-Max registrado em 2025."
  },
  {
   "data": "2025-09-24",
   "empresa": "Alibaba",
   "modelo": "Wan2.5 Preview",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://baike.baidu.com/en/item/Wan%202.5/1772615",
   "impacto": "A geração 2.5 do Wan trouxe vídeo de até 10 segundos com áudio nativo, a partir de texto ou imagem, e foi apresentada no Yunqi Conference. Chegou como prévia na API e no app.",
   "motivo": "Nova geração de uma família de mídia de referência, como Wan2.1 e Wan2.2."
  },
  {
   "data": "2025-09-24",
   "empresa": "Meta",
   "modelo": "Code World Model (CWM)",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/research/publications/cwm",
   "impacto": "A Meta abriu um modelo de 32B treinado com trajetórias de execução de Python e ambientes de desenvolvimento para gerar e raciocinar sobre código.",
   "motivo": "Modelo aberto especializado em programação, distinto da família Llama de uso geral."
  },
  {
   "data": "2025-09-24",
   "empresa": "NVIDIA",
   "modelo": "Audio2Face-3D",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://developer.nvidia.com/blog/nvidia-open-sources-audio2face-animation-model",
   "impacto": "A NVIDIA abriu os modelos de animação facial que geram movimentos tridimensionais sincronizados com um trecho de fala.",
   "motivo": "A publicação dos pesos permitiu integrar a geração de animação a outras ferramentas."
  },
  {
   "data": "2025-09-25",
   "empresa": "Suno",
   "modelo": "Suno Studio",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://suno.com/blog/suno-studio",
   "impacto": "Estação de trabalho musical generativa com linha do tempo multipista para editar, combinar e gerar partes de músicas, aberta a assinantes Premier.",
   "motivo": "Ferramenta que muda a criação de uma faixa completa para a produção por pistas."
  },
  {
   "data": "2025-09-25",
   "empresa": "Google",
   "modelo": "Gemini Robotics-ER 1.5",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "A prévia pública permitiu usar o modelo de raciocínio espacial para interpretar cenas e planejar ações robóticas.",
   "motivo": "Modelo especializado em robótica acessível pela API."
  },
  {
   "data": "2025-09-25",
   "empresa": "Meta",
   "modelo": "Vibes",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://about.fb.com/news/2025/09/introducing-vibes-ai-videos/?pp=iaqb",
   "impacto": "O feed do app Meta AI e do site passou a permitir criar, remixar e compartilhar vídeos gerados por IA.",
   "motivo": "Ferramenta de criação e remix em prévia pública."
  },
  {
   "data": "2025-09-25",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot CLI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.blog/changelog/2025-09-25-github-copilot-cli-is-now-in-public-preview/?lid=9tS4oiy7oHzDBjk5",
   "impacto": "O novo agente de terminal passou a ler o repositório, editar arquivos e executar comandos mediante autorização.",
   "motivo": "Cliente de terminal em prévia pública da família Copilot."
  },
  {
   "data": "2025-09-25",
   "empresa": "OpenAI",
   "modelo": "ChatGPT Pulse",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-chatgpt-pulse/",
   "impacto": "A prévia para assinantes Pro passou a preparar atualizações personalizadas durante a noite e apresentá-las ao usuário no celular.",
   "motivo": "Ferramenta de pesquisa proativa em prévia pública."
  },
  {
   "data": "2025-09-25",
   "empresa": "Sakana AI",
   "modelo": "ShinkaEvolve",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://sakana.ai/shinka-evolve/",
   "impacto": "Sistema aberto que propõe programas com modelos de linguagem e usa avaliações sucessivas para selecionar soluções melhores.",
   "motivo": "Ferramenta executável de busca de algoritmos, com uso direto em problemas computacionais."
  },
  {
   "data": "2025-09-26",
   "empresa": "Tencent",
   "modelo": "Hunyuan3D-Omni",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Framework aberto para geração 3D controlável que herda a estrutura do Hunyuan3D 2.1 e adiciona um codificador de controle para nuvem de pontos, voxel, esqueleto e caixa delimitadora.",
   "motivo": "Lançamento de mídia 3D fora da linha principal do laboratório."
  },
  {
   "data": "2025-09-28",
   "empresa": "Tencent",
   "modelo": "HunyuanImage 3.0",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Modelo aberto de geração de imagens nativamente multimodal, descrito pela Tencent como o maior MoE aberto de geração de imagem no lançamento.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-09-29",
   "empresa": "Anthropic",
   "modelo": "Claude Code 2.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/enabling-claude-code-to-work-more-autonomously?cid=13079",
   "impacto": "A atualização do agente de terminal acrescentou checkpoints para desfazer mudanças e reformulou a interface de acompanhamento das tarefas.",
   "motivo": "Versão nova de agente já registrado, com mudança operacional concreta."
  },
  {
   "data": "2025-09-29",
   "empresa": "Anthropic",
   "modelo": "Claude Code para VS Code",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/enabling-claude-code-to-work-more-autonomously?cid=13079",
   "impacto": "A extensão nativa em beta passou a mostrar diferenças de código e acompanhar a sessão do agente na barra lateral do editor.",
   "motivo": "Novo cliente de IDE com distribuição própria."
  },
  {
   "data": "2025-09-29",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V3.2-Exp",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "Versão experimental com atenção esparsa, liberada no chat, na API e para execução com pesos públicos.",
   "motivo": "Prévia pública do V3.2 com mudança na arquitetura de atenção, lançada antes da versão principal."
  },
  {
   "data": "2025-09-30",
   "empresa": "Shengshu",
   "modelo": "Vidu Q2",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://www.prnewswire.com/news-releases/starring-ai-vidu-q2-brings-performances-to-life-302570537.html",
   "impacto": "A geração oferece controle mais fino de expressões e movimentos de câmera e recebeu depois a variante Reference-to-Video na API para preservar personagens e cenas entre planos.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-10-01",
   "empresa": "Hume AI",
   "modelo": "Octave 2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://www.hume.ai/blog/octave-2-launch?refer=similarlabs_ai-audio_best-ai-voice-generators-2026",
   "impacto": "Segunda geração de síntese expressiva, com prévia disponível no playground e na API.",
   "motivo": "Continuidade da família principal de síntese de fala."
  },
  {
   "data": "2025-10-01",
   "empresa": "Hume AI",
   "modelo": "EVI 4 mini",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.hume.ai/blog/octave-2-launch?refer=similarlabs_ai-audio_best-ai-voice-generators-2026",
   "impacto": "Modelo de interação por voz que usa um modelo de linguagem externo para gerar o conteúdo da resposta, disponível no playground e na API de fala.",
   "motivo": "Nível Mini de uma série de conversação, distinto do Octave 2 lançado no mesmo dia."
  },
  {
   "data": "2025-10-01",
   "empresa": "Liquid AI",
   "modelo": "LFM2-Audio",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.liquid.ai/blog/lfm2-audio-an-end-to-end-audio-foundation-model",
   "impacto": "Modelo de 1,5 bilhão de parâmetros que recebe e gera áudio e texto para conversas de voz no dispositivo.",
   "motivo": "Modalidade de áudio distinta da família principal de linguagem."
  },
  {
   "data": "2025-10-01",
   "empresa": "StackBlitz",
   "modelo": "Bolt v2",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://bolt.new/blog/introducing-bolt-v2",
   "impacto": "A nova versão do construtor de aplicativos integrou geração por agente e serviços de nuvem ao ambiente de criação.",
   "motivo": "Versão nova de ferramenta existente. O comunicado de 2 de outubro situa a liberação no dia anterior."
  },
  {
   "data": "2025-10-02",
   "empresa": "Google",
   "modelo": "Jules Tools",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/jules-tools-jules-api/",
   "impacto": "O cliente de linha de comando passou a iniciar e acompanhar tarefas do agente Jules a partir do terminal.",
   "motivo": "Novo cliente de uma ferramenta já publicada na régua."
  },
  {
   "data": "2025-10-02",
   "empresa": "Deepgram",
   "modelo": "Flux",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://developers.deepgram.com/changelog/2025/10/2",
   "impacto": "Modelo de reconhecimento de fala conversacional que detecta quando termina o turno de quem está falando, disponível por API.",
   "motivo": "Especialização da transcrição para agentes de voz."
  },
  {
   "data": "2025-10-06",
   "empresa": "NVIDIA",
   "modelo": "Cosmos Predict2.5",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://github.com/nvidia-cosmos/cosmos-predict2.5/blob/main/README.md",
   "impacto": "A nova versão pública dos modelos de simulação unificou tarefas de geração condicionadas a texto, imagens e vídeo.",
   "motivo": "Continuidade do ramo principal de predição do Cosmos."
  },
  {
   "data": "2025-10-06",
   "empresa": "OpenAI",
   "modelo": "Sora 2",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://community.openai.com/t/devday-2025-apps-sdk-sora-2-gpt-5-pro-agentkit-new-image-generation-and-speech-to-speech-mini-models-and-more/1361279",
   "impacto": "O modelo de vídeo com áudio sincronizado chegou à API após o anúncio e a estreia por convite do aplicativo em 30 de setembro.",
   "motivo": "Nova geração da família Sora. A prévia da API ofereceu acesso independente do convite para o app."
  },
  {
   "data": "2025-10-06",
   "empresa": "NVIDIA",
   "modelo": "Cosmos Transfer2.5",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://github.com/nvidia-cosmos/cosmos-predict2.5/blob/main/README.md",
   "impacto": "A atualização dos pesos de transferência trouxe geração controlada de vídeos para a nova geração do Cosmos.",
   "motivo": "Ramo especializado do mesmo lançamento do Predict2.5."
  },
  {
   "data": "2025-10-06",
   "empresa": "OpenAI",
   "modelo": "Agent Builder",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-agentkit/",
   "impacto": "A beta abriu um editor visual para compor, testar e publicar fluxos de agentes.",
   "motivo": "Ferramenta interativa em beta pública com uso direto pelo desenvolvedor."
  },
  {
   "data": "2025-10-06",
   "empresa": "OpenAI",
   "modelo": "gpt-audio-mini",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "A API de chat ganhou uma opção econômica para processar e gerar áudio em requisições de conversação.",
   "motivo": "Modelo de áudio do endpoint de chat, com nome próprio e modo de uso distinto do Realtime."
  },
  {
   "data": "2025-10-06",
   "empresa": "OpenAI",
   "modelo": "gpt-image-1-mini",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "A API de imagens ganhou uma alternativa econômica para gerar e editar imagens.",
   "motivo": "Nível mini do modelo de imagem com identificador próprio."
  },
  {
   "data": "2025-10-06",
   "empresa": "OpenAI",
   "modelo": "gpt-realtime-mini",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "A API em tempo real passou a oferecer o nível mini para conversas de voz com custo menor.",
   "motivo": "Nível econômico da família de áudio em tempo real."
  },
  {
   "data": "2025-10-07",
   "empresa": "Google",
   "modelo": "Gemini 2.5 Computer Use",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-computer-use-model/",
   "impacto": "A API passou a receber capturas de tela e devolver ações para operar interfaces gráficas.",
   "motivo": "Variante especializada do Gemini 2.5 que gera instruções de interação."
  },
  {
   "data": "2025-10-08",
   "empresa": "AI21",
   "modelo": "Jamba Reasoning 3B",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://www.ai21.com/blog/introducing-jamba-reasoning-3B/",
   "impacto": "Modelo compacto de raciocínio com pesos sob Apache 2.0, projetado para uso local e entradas longas.",
   "motivo": "Especialização da família Jamba em raciocínio no dispositivo."
  },
  {
   "data": "2025-10-09",
   "empresa": "Amazon",
   "modelo": "Amazon Quick Suite",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-quick-suite-agentic-ai-powered-workspace/",
   "impacto": "O novo ambiente reuniu pesquisa, inteligência de negócios e automação de tarefas com agentes em uma interface de trabalho.",
   "motivo": "App que passou a ligar pesquisa em fontes empresariais à execução de fluxos de trabalho."
  },
  {
   "data": "2025-10-09",
   "empresa": "The Browser Company",
   "modelo": "Dia",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.diabrowser.com/changelog/mac/1-0-1",
   "impacto": "Navegador para macOS com IA integrada às abas. A versão 1.0.1 encerrou a lista de espera e permitiu criar conta e começar a usar.",
   "motivo": "Novo navegador com assistente, datado pela abertura geral confirmada."
  },
  {
   "data": "2025-10-11",
   "empresa": "InclusionAI",
   "modelo": "Ling-1T",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.siliconflow.com/zh-tw/models/ling-flash-2-0",
   "impacto": "Primeiro modelo aberto de 1 trilhão de parâmetros da InclusionAI, com cerca de 50B ativos e licença MIT. Foi a base do Ring-1T.",
   "motivo": "Modelo aberto de fronteira de um laboratório acompanhado, com escala de 1 trilhão de parâmetros."
  },
  {
   "data": "2025-10-13",
   "empresa": "Amazon",
   "modelo": "Amazon Bedrock AgentCore",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-bedrock-agentcore-available/",
   "impacto": "A AWS abriu em geral o AgentCore, plataforma para construir, implantar e operar agentes com runtime isolado, memória, gateway de ferramentas, identidade e observabilidade. Funciona com qualquer framework ou modelo, dentro ou fora do Bedrock.",
   "motivo": "Plataforma que vira infraestrutura para agentes de outros projetos; marco pela regra de ferramenta marcante (harness/agente que muda o jeito de trabalhar)."
  },
  {
   "data": "2025-10-14",
   "empresa": "InclusionAI",
   "modelo": "Ring-1T",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.siliconflow.com/zh-tw/models/ling-flash-2-0",
   "impacto": "Modelo de raciocínio aberto de 1 trilhão de parâmetros construído sobre o Ling-1T, com 128K de contexto e desempenho de nível prata em problemas do IMO 2025.",
   "motivo": "Continuidade de uma série que já é marco e primeiro modelo aberto de raciocínio nessa escala."
  },
  {
   "data": "2025-10-15",
   "empresa": "Anthropic",
   "modelo": "Claude Haiku 4.5",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/claude-haiku-4-5?_bhlid=00ca4520736d0b24b93ccc415e4d5313c0607828",
   "impacto": "O modelo compacto chegou aos aplicativos, ao Claude Code e à API, com desempenho em programação próximo ao Sonnet 4 segundo a Anthropic.",
   "motivo": "Nova geração do nível Haiku lançada em anúncio próprio, como o Haiku 5.5 na referência."
  },
  {
   "data": "2025-10-15",
   "empresa": "Google",
   "modelo": "Veo 3.1",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/products/veo-updates-flow/?refer=similarlabs_ai-video_kling-3-omni-review",
   "impacto": "A atualização no Flow ampliou o controle das cenas com imagens de referência, extensão de clipes e áudio gerado.",
   "motivo": "Continuidade da família de vídeo Veo com novas formas de dirigir e editar cenas."
  },
  {
   "data": "2025-10-15",
   "empresa": "ByteDance",
   "modelo": "Seed-TTS 2.0",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Síntese de fala e clonagem de voz do Doubao, com abordagem conversacional que usa o contexto do diálogo e instruções em linguagem natural para controlar tom, emoção e ritmo. Lançado junto com o Seed-ICL 2.0.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-10-16",
   "empresa": "Anthropic",
   "modelo": "Agent Skills",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/skills",
   "impacto": "Usuários dos planos pagos passaram a instalar e criar conjuntos reutilizáveis de instruções, scripts e recursos que o Claude carrega conforme a tarefa.",
   "motivo": "Mudança no uso direto de Claude e Claude Code que permite distribuir competências reutilizáveis."
  },
  {
   "data": "2025-10-16",
   "empresa": "Manus",
   "modelo": "Manus 1.5",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://manus.im/blog/manus-1.5-release",
   "impacto": "O Manus 1.5 reconstruiu o motor do agente, cortou o tempo médio de tarefa de cerca de 15 para 4 minutos e passou a criar aplicações web full-stack. O Manus-1.5-Lite abriu para todos; a versão completa ficou para assinantes.",
   "motivo": "Atualização de versão de uma ferramenta que já está na régua (Manus), com motor reconstruído; secundária pela regra de versão nova."
  },
  {
   "data": "2025-10-20",
   "empresa": "Anthropic",
   "modelo": "Claude Code on the web",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://claude.com/resources/articles/claude-code-on-the-web?fcdaa149_sort_date=desc&sort_Plus+ancien=asc",
   "impacto": "Usuários Pro e Max passaram a delegar tarefas de programação em repositórios do GitHub pelo navegador.",
   "motivo": "Novo cliente em prévia pública de uma ferramenta já registrada."
  },
  {
   "data": "2025-10-20",
   "empresa": "Anthropic",
   "modelo": "Claude for Life Sciences",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/claude-for-life-sciences",
   "impacto": "A Anthropic lançou um conjunto de conectores e Agent Skills para ciências da vida, com acesso a Benchling, BioRender, PubMed, Scholar Gateway, Synapse e 10x Genomics. Ficou disponível no Claude.com e no AWS Marketplace.",
   "motivo": "Ferramenta vertical de uma família já existente, sem novo modelo principal; secundário pela regra de ferramenta especializada."
  },
  {
   "data": "2025-10-21",
   "empresa": "OpenAI",
   "modelo": "ChatGPT Atlas",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-chatgpt-atlas/?stream=top",
   "impacto": "Navegador para macOS com o ChatGPT integrado às páginas e um modo agente para assinantes.",
   "motivo": "App que leva o agente para o fluxo de navegação do usuário."
  },
  {
   "data": "2025-10-21",
   "empresa": "Suno",
   "modelo": "v4.5-all",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://suno.com/release-notes/v4-5-all-a-new-free-model-for-everyone",
   "impacto": "Versão da geração 4.5 oferecida no plano gratuito para criar canções com vocais e instrumentação.",
   "motivo": "Variante identificada pelo próprio fornecedor como modelo."
  },
  {
   "data": "2025-10-23",
   "empresa": "ByteDance",
   "modelo": "Seed3D 1.0",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Modelo de geração 3D baseado em DiT que cria ativos prontos para simulação, com texturas e materiais detalhados, a partir de uma única imagem. Voltado a world simulators e IA incorporada.",
   "motivo": "Lançamento de mídia 3D fora da linha principal do laboratório."
  },
  {
   "data": "2025-10-24",
   "empresa": "Runway",
   "modelo": "Workflows",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://runway.com/changelog",
   "impacto": "Editor visual que encadeia modelos, modalidades e etapas de processamento para criar fluxos reutilizáveis nos planos pagos.",
   "motivo": "Ferramenta com uso direto para montar processos de criação multimodal."
  },
  {
   "data": "2025-10-25",
   "empresa": "Meituan",
   "modelo": "LongCat-Video",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/meituan-longcat/LongCat-Video",
   "impacto": "A família abriu os pesos para gerar e continuar vídeos a partir de texto ou imagem e recebeu em dezembro a variante Avatar, que anima personagens a partir de áudio.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-10-26",
   "empresa": "Google",
   "modelo": "Build no Google AI Studio (vibe coding)",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/introducing-vibe-coding-in-google-ai-studio/",
   "impacto": "A atualização do ambiente Build passou a configurar recursos de IA e criar aplicativos completos a partir da descrição do usuário.",
   "motivo": "Atualização pública do construtor de aplicativos com mudança no fluxo de desenvolvimento."
  },
  {
   "data": "2025-10-27",
   "empresa": "MiniMax",
   "modelo": "MiniMax-M2",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "Nova geração principal voltada a programação e ao uso de ferramentas, aberta também na API.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-10-27",
   "empresa": "Cartesia",
   "modelo": "Sonic-3",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://docs.cartesia.ai/build-with-cartesia/tts-models/older-models",
   "impacto": "Nova geração da síntese de voz em tempo real, com suporte a mais idiomas na API.",
   "motivo": "Continuidade da família principal Sonic."
  },
  {
   "data": "2025-10-28",
   "empresa": "Adobe",
   "modelo": "Firefly Image Model 5",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://news.adobe.com/news/2025/10/adobe-max-2025-firefly",
   "impacto": "A quinta geração de imagem abriu em beta pública com saída nativa de quatro megapixels e edição por instruções.",
   "motivo": "Nova geração da família de imagem de referência da Adobe."
  },
  {
   "data": "2025-10-28",
   "empresa": "Google",
   "modelo": "Pomelli",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/pomelli/",
   "impacto": "Empresas de quatro países puderam testar a criação de campanhas de marketing a partir do próprio site e da identidade visual da marca.",
   "motivo": "Ferramenta de marketing em beta pública do Google Labs."
  },
  {
   "data": "2025-10-28",
   "empresa": "IBM",
   "modelo": "Granite 4.0 Nano",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/blog/ibm-granite/granite-4-nano?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "A IBM acrescentou o nível Nano à série Granite 4.0 para execução local, com opções de 350 milhões e um bilhão de parâmetros.",
   "motivo": "Nível lançado separadamente para dispositivos de poucos recursos. Os tamanhos e arquiteturas ficam juntos."
  },
  {
   "data": "2025-10-28",
   "empresa": "Microsoft",
   "modelo": "App Builder",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.microsoft.com/en-us/copilot/blog/2025/10/28/microsoft-365-copilot-now-enables-you-to-build-apps-and-workflows/",
   "impacto": "O Agent Store do Microsoft 365 Copilot passou a oferecer criação de aplicativos interativos por conversa aos clientes do Frontier.",
   "motivo": "Construtor de aplicativos com uso direto em prévia."
  },
  {
   "data": "2025-10-28",
   "empresa": "Microsoft",
   "modelo": "Workflows",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.microsoft.com/en-us/copilot/blog/2025/10/28/microsoft-365-copilot-now-enables-you-to-build-apps-and-workflows/",
   "impacto": "Usuários do Frontier passaram a criar automações entre serviços do Microsoft 365 descrevendo o trabalho ao agente.",
   "motivo": "Ferramenta de automação com função distinta do App Builder."
  },
  {
   "data": "2025-10-28",
   "empresa": "NVIDIA",
   "modelo": "NVIDIA Nemotron Nano 2 VL",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://developer.nvidia.com/blog/?p=107757",
   "impacto": "Modelo multimodal de 12B que responde sobre documentos, imagens e vídeos e combina camadas Mamba e Transformer.",
   "motivo": "Variante de visão e linguagem do Nemotron Nano 2."
  },
  {
   "data": "2025-10-28",
   "empresa": "MiniMax",
   "modelo": "MiniMax Hailuo 2.3",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "A versão aprimorou movimentos corporais, expressões faciais e aderência à descrição, com uma variante Fast para animar imagens em menos tempo.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-10-28",
   "empresa": "Adobe",
   "modelo": "Firefly Audio Model",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/2025/10/adobe-max-2025-firefly",
   "impacto": "O modelo musical da Adobe passou a gerar trilhas instrumentais com duração ajustada ao vídeo por meio da beta pública de Generate Soundtrack.",
   "motivo": "Nova modalidade de mídia fora da série principal de imagem."
  },
  {
   "data": "2025-10-28",
   "empresa": "Adobe",
   "modelo": "Firefly Speech Model",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/2025/10/adobe-max-2025-firefly",
   "impacto": "O modelo próprio de síntese de fala da Adobe chegou à beta pública de Generate Speech para criar locuções com controle de ritmo e emoção.",
   "motivo": "Modelo de voz distinto do modelo musical apresentado na mesma ocasião."
  },
  {
   "data": "2025-10-29",
   "empresa": "Cognition",
   "modelo": "SWE-1.5",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://cognition.com/blog/swe-1-5",
   "impacto": "A equipe da Windsurf, já na Cognition, lançou seu novo modelo para agentes de engenharia de software, servido em infraestrutura da Cerebras.",
   "motivo": "Continuidade da família principal SWE-1."
  },
  {
   "data": "2025-10-29",
   "empresa": "MiniMax",
   "modelo": "Music-2.0",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "O modelo de música passou a oferecer maior controle sobre a expressão vocal e o arranjo.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-10-29",
   "empresa": "MiniMax",
   "modelo": "MiniMax Speech-2.6",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "Atualização da síntese de fala da MiniMax com áudio HD, prosódia mais natural e geração mais rápida; sucedeu o Speech 2.5, de agosto, que ampliou a clonagem de voz para mais de 40 idiomas.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-10-31",
   "empresa": "Anomaly",
   "modelo": "OpenCode 1.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/anomalyco/opencode/releases/tag/v1.0.0",
   "impacto": "A versão 1.0 reescreveu a interface de terminal sobre o OpenTUI, mantendo a conexão com o servidor OpenCode.",
   "motivo": "Versão nova de uma ferramenta que já aparece na régua."
  },
  {
   "data": "2025-11-03",
   "empresa": "Meituan",
   "modelo": "LongCat-Flash-Omni",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://tech.meituan.com/2025/11/03/longcat-flash-omni.html",
   "impacto": "Modelo omni aberto de 560B parâmetros (cerca de 27B ativos) que entende texto, imagem, vídeo e áudio e gera fala em tempo real, com contexto de 128K e mais de 8 minutos de interação.",
   "motivo": "Variante multimodal da família LongCat, com história própria de áudio; entra como secundária por ser especializada."
  },
  {
   "data": "2025-11-04",
   "empresa": "Microsoft",
   "modelo": "MAI-Image-1",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://microsoft.ai/news/introducing-mai-image-1-debuting-in-the-top-10-on-lmarena/?trk=public_post_comment-text",
   "impacto": "O Bing Image Creator passou a oferecer o primeiro gerador de imagens desenvolvido inteiramente pela Microsoft, selecionável pelo nome. A empresa havia divulgado o resultado no ranking da LMArena em outubro.",
   "motivo": "Primeiro modelo próprio da empresa nessa modalidade. O anúncio distingue a avaliação de outubro da abertura nos produtos."
  },
  {
   "data": "2025-11-05",
   "empresa": "Edison Scientific",
   "modelo": "Kosmos",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://edisonscientific.com/news/announcing-kosmos",
   "impacto": "Agente de pesquisa científica que combina análise de dados, busca na literatura e síntese de resultados, liberado na plataforma da Edison.",
   "motivo": "Nova ferramenta de pesquisa que realiza etapas integradas de um estudo."
  },
  {
   "data": "2025-11-05",
   "empresa": "Motif Technologies",
   "modelo": "Motif-2-12.7B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://view.asiae.co.kr/en/article/2025110517042820433",
   "impacto": "Modelo de 12,7 bilhões de parâmetros com atenção diferencial agrupada, treinado em 5,5 trilhões de tokens e publicado com pesos Apache 2.0. A versão Instruct ficou disponível no chat da Motif e a variante de raciocínio chegou em dezembro.",
   "motivo": "Nova geração principal da família Motif, sucessora do 2.6B e antecessora do Motif 3; marco pela regra de modelo principal de laboratório acompanhado."
  },
  {
   "data": "2025-11-06",
   "empresa": "iFlytek",
   "modelo": "Spark X1.5",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://baike.baidu.com/en/item/Spark/8119011",
   "impacto": "Geração seguinte do X1, com arquitetura MoE de cerca de 293B parâmetros totais e 30B ativos, treinada em computação doméstica e apresentada como referência nacional em matemática e multilinguismo.",
   "motivo": "Nova versão principal da série Spark, que é marco."
  },
  {
   "data": "2025-11-07",
   "empresa": "OpenAI",
   "modelo": "GPT-5-Codex-Mini",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://help.openai.com/en/articles/9624314-model-release-notes",
   "impacto": "O Codex CLI e a extensão de IDE ganharam um modelo mais econômico para prolongar o uso da assinatura.",
   "motivo": "Nível mini da série especializada de código com lançamento próprio."
  },
  {
   "data": "2025-11-10",
   "empresa": "Meta",
   "modelo": "Omnilingual ASR",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/omnilingual-asr-advancing-automatic-speech-recognition/",
   "impacto": "A Meta abriu uma família de transcrição que cobre mais de 1.600 idiomas, incluindo modelos que geram texto a partir de fala e de exemplos de uma língua.",
   "motivo": "Família especializada de áudio com pesos públicos, agrupada em uma linha."
  },
  {
   "data": "2025-11-11",
   "empresa": "ElevenLabs",
   "modelo": "Scribe v2 Realtime",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/introducing-scribe-v2-realtime",
   "impacto": "Modelo de transcrição em fluxo contínuo, disponível pela API para exibir texto enquanto a pessoa fala.",
   "motivo": "Variante especializada em baixa latência da família Scribe."
  },
  {
   "data": "2025-11-12",
   "empresa": "World Labs",
   "modelo": "Marble",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://worldlabs.ai/blog/marble-world-model",
   "impacto": "Gera mundos tridimensionais exploráveis e editáveis a partir de imagens, texto ou vídeo. A abertura geral veio depois de uma prévia limitada em setembro.",
   "motivo": "Primeiro modelo de mundo da empresa aberto a qualquer pessoa."
  },
  {
   "data": "2025-11-13",
   "empresa": "OpenAI",
   "modelo": "GPT-5.1-Codex",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://developers.openai.com/codex/changelog/",
   "impacto": "A versão de programação da geração 5.1 chegou à API, ao terminal e à extensão do Codex para executar tarefas longas em repositórios.",
   "motivo": "Continuidade da série principal de modelos do Codex."
  },
  {
   "data": "2025-11-13",
   "empresa": "Google",
   "modelo": "Deep Research no NotebookLM",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/notebooklm-deep-research-file-types/",
   "impacto": "O NotebookLM passou a pesquisar novas fontes na web, preparar um relatório e adicioná-lo ao caderno para consultas posteriores.",
   "motivo": "Agente de pesquisa integrado ao fluxo de trabalho de um produto existente."
  },
  {
   "data": "2025-11-17",
   "empresa": "xAI",
   "modelo": "Grok 4.1",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://x.ai/news/grok-4-1",
   "impacto": "A versão 4.1 passou a ser selecionável no site, no X e nos apps após testes silenciosos em parte do tráfego.",
   "motivo": "Nova versão principal da família Grok com abertura identificável ao público."
  },
  {
   "data": "2025-11-17",
   "empresa": "Amazon",
   "modelo": "Kiro CLI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://kiro.dev/blog/general-availability/",
   "impacto": "A Amazon levou o agente do Kiro ao terminal e ofereceu uma transição aos usuários do Amazon Q Developer CLI.",
   "motivo": "Novo cliente de um IDE já registrado."
  },
  {
   "data": "2025-11-18",
   "empresa": "Allen AI",
   "modelo": "DR Tulu-8B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/dr-tulu",
   "impacto": "A Ai2 liberou o DR Tulu-8B, modelo aberto treinado de ponta a ponta para pesquisa profunda de longa duração, com a receita de RLER e uma biblioteca de agentes baseada em MCP. Pesos, dados e código saíram sob licença permissiva.",
   "motivo": "Modelo aberto especializado em pesquisa profunda, de um laboratório que já tem trilha própria (Olmo); secundário pela regra de variante especializada."
  },
  {
   "data": "2025-11-19",
   "empresa": "OpenAI",
   "modelo": "GPT-5.1-Codex-Max",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/gpt-5-1-codex-max/?trk=public_post_comment-text",
   "impacto": "O novo modelo padrão do Codex passou a trabalhar por várias janelas de contexto em tarefas longas de programação.",
   "motivo": "Modelo principal da série Codex, com mudança na duração das tarefas que podia executar."
  },
  {
   "data": "2025-11-19",
   "empresa": "Meta",
   "modelo": "SAM 3D Objects",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/sam-3d/",
   "impacto": "A Meta publicou o modelo que reconstrói a forma, a textura e a disposição de objetos em 3D a partir de uma foto, além de um playground para testá-lo.",
   "motivo": "Modelo generativo especializado em objetos e cenas tridimensionais."
  },
  {
   "data": "2025-11-19",
   "empresa": "OpenAI",
   "modelo": "GPT-5.1 Pro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
   "impacto": "O ChatGPT substituiu o nível GPT-5 Pro por uma versão 5.1 voltada a trabalhos complexos.",
   "motivo": "Atualização do nível Pro, secundário na referência da série GPT."
  },
  {
   "data": "2025-11-19",
   "empresa": "xAI",
   "modelo": "Grok 4.1 Fast",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-4-1-fast",
   "impacto": "O nível Fast da série 4.1 chegou à API com foco em tarefas de agentes e uso de ferramentas, com e sem raciocínio.",
   "motivo": "Variante de velocidade do Grok 4.1."
  },
  {
   "data": "2025-11-19",
   "empresa": "Xiaomi",
   "modelo": "MiMo-Embodied",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/xiaomi",
   "impacto": "Modelo visão-linguagem aberto para IA incorporada, descrito pela Xiaomi como o primeiro a integrar direção autônoma e tarefas de robótica, como planejamento e previsão de affordance.",
   "motivo": "Modelo especializado de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2025-11-20",
   "empresa": "Google",
   "modelo": "Nano Banana Pro (Gemini 3 Pro Image)",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/products/nano-banana-pro/?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "O sucessor do Nano Banana chegou ao app Gemini com geração de imagens baseada no Gemini 3 Pro, texto mais legível e uso de informações da busca.",
   "motivo": "Nova geração da série de imagem e edição Nano Banana."
  },
  {
   "data": "2025-11-20",
   "empresa": "Allen AI",
   "modelo": "Olmo 3",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://allenai.org/blog/olmo3",
   "impacto": "Nova geração com modelos de 7 e 32 bilhões de parâmetros para uso geral, instruções e raciocínio. A Ai2 publicou pesos, dados e etapas intermediárias de treinamento.",
   "motivo": "Nova geração principal da família aberta Olmo."
  },
  {
   "data": "2025-11-20",
   "empresa": "Perplexity",
   "modelo": "Comet para Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.perplexity.ai/en-GB/hub/blog/category/news?page=8",
   "impacto": "O navegador com assistente da Perplexity chegou ao Android com interface própria para o celular.",
   "motivo": "Novo cliente de uma ferramenta já registrada."
  },
  {
   "data": "2025-11-20",
   "empresa": "Tencent",
   "modelo": "HunyuanVideo 1.5",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Modelo aberto e leve de 8,3B parâmetros para texto e imagem para vídeo, projetado para rodar em GPUs de consumo.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-11-21",
   "empresa": "Cursor",
   "modelo": "Cursor 2.1",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cursor.com/changelog/2-1",
   "impacto": "O Cursor 2.1 trouxe modo de planejamento com perguntas de esclarecimento, revisão de código por IA dentro do editor e busca instantânea (Instant Grep) para o agente. A atualização era gratuita para os usuários do app.",
   "motivo": "Atualização de versão de uma ferramenta que já está na régua (Cursor 2.0); secundária pela regra de versão nova."
  },
  {
   "data": "2025-11-24",
   "empresa": "Anthropic",
   "modelo": "Claude Code no aplicativo desktop",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/claude-opus-4-5?_bhlid=47f62724b19055aa5c5127989197673412855fd1",
   "impacto": "O aplicativo de desktop passou a executar várias sessões locais ou remotas de programação em paralelo.",
   "motivo": "Novo cliente de uma ferramenta já registrada."
  },
  {
   "data": "2025-11-24",
   "empresa": "Anthropic",
   "modelo": "Claude for Chrome",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/claude-opus-4-5?_bhlid=47f62724b19055aa5c5127989197673412855fd1",
   "impacto": "A extensão para operar abas e páginas passou a atender todos os assinantes Max. O teste iniciado em agosto exigia lista de espera.",
   "motivo": "Agente de navegador em prévia com abertura por assinatura."
  },
  {
   "data": "2025-11-24",
   "empresa": "Anthropic",
   "modelo": "Claude for Excel",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/claude-opus-4-5?_bhlid=47f62724b19055aa5c5127989197673412855fd1",
   "impacto": "O suplemento para analisar e editar planilhas passou a atender todos os clientes Max, Team e Enterprise após a lista de espera de outubro.",
   "motivo": "Cliente especializado de uso direto em beta pública."
  },
  {
   "data": "2025-11-24",
   "empresa": "OpenAI",
   "modelo": "Shopping research no ChatGPT",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/chatgpt-shopping-research/?facet1=excel",
   "impacto": "O ChatGPT passou a consultar produtos, recolher preferências e gerar guias de compra personalizados, inclusive para contas gratuitas.",
   "motivo": "Agente especializado em pesquisa de compras com uso direto."
  },
  {
   "data": "2025-11-25",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.2 [pro]",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://bfl.ai/blog/flux-2",
   "impacto": "A nova geração integrou criação e edição com múltiplas referências e saída de até quatro megapixels. O nível Pro estreou por API e no Playground.",
   "motivo": "Geração principal da família de imagem de referência FLUX."
  },
  {
   "data": "2025-11-25",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.2 [dev]",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/flux-2",
   "impacto": "Modelo de 32 bilhões de parâmetros com pesos para execução local, geração e edição de imagens com referências.",
   "motivo": "Nível aberto com distribuição própria dentro da geração FLUX.2."
  },
  {
   "data": "2025-11-25",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.2 [flex]",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/flux-2",
   "impacto": "Nível com controle sobre passos de geração e intensidade da orientação para ajustar tipografia, detalhes e tempo de resposta.",
   "motivo": "Irmão do nível Pro com controles de inferência próprios."
  },
  {
   "data": "2025-11-27",
   "empresa": "StepFun",
   "modelo": "Step-Audio-R1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/stepfun-ai/Step-Audio-R1",
   "impacto": "Modelo aberto de 33B parâmetros para raciocínio em áudio, com destilação de raciocínio ancorado em pistas acústicas; pesos e código saíram em 27 de novembro, após o relatório e a demo de 19 de novembro.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem; secundário pela regra de mídia."
  },
  {
   "data": "2025-12-01",
   "empresa": "Kuaishou",
   "modelo": "Kling O1",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://ir.kuaishou.com/news-releases/news-release-details/kling-o1-launches-worlds-first-unified-multimodal-video-model-0/",
   "impacto": "Unificou geração e edição de vídeo com instruções, imagens, trechos de vídeo e referências a personagens.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-12-01",
   "empresa": "Arcee AI",
   "modelo": "Trinity Mini",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://www.arcee.ai/blog/the-trinity-manifesto?src=hn",
   "impacto": "Modelo aberto de mistura de especialistas para texto e raciocínio. Os pesos ficaram disponíveis durante o treinamento do futuro Trinity Large.",
   "motivo": "Estreia da família Trinity e nível mais capaz com acesso público naquele anúncio."
  },
  {
   "data": "2025-12-01",
   "empresa": "NVIDIA",
   "modelo": "NVIDIA DRIVE Alpamayo-R1",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://blogs.nvidia.com/blog/2025/12/01/neurips-open-source-digital-physical-ai/",
   "impacto": "VLA aberto de raciocínio para direção autônoma: recebe vídeo e gera trajetórias com traços de raciocínio. Pesos e código no GitHub e Hugging Face, com o simulador AlpaSim e dados de direção; no CES 2026 foi renomeado Alpamayo 1.",
   "motivo": "Primeiro VLA aberto de raciocínio em escala para veículos autônomos; marco pela regra do primeiro claro."
  },
  {
   "data": "2025-12-01",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V3.2-Speciale",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "Versão do V3.2 com maior orçamento de raciocínio, oferecida também por uma API temporária.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-12-01",
   "empresa": "Shengshu",
   "modelo": "Vidu Q2 Image",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://www.prnewswire.com/news-releases/vidu-launches-q2-image-generation-with-unlimited-free-access-challenging-top-global-image-models-302629015.html",
   "impacto": "A plataforma abriu geração e edição de imagens em 1080p a partir de texto e referências.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-12-01",
   "empresa": "Alibaba",
   "modelo": "Qwen-Plus",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://help.aliyun.com/en/model-studio/newly-released-models",
   "impacto": "O nível Plus da API ganhou o snapshot qwen-plus-2025-12-01, com raciocínio e uso de ferramentas melhores que o de julho e contexto de até 1 milhão de tokens.",
   "motivo": "Variante comercial da família Qwen, abaixo do Max; entra como secundária pela regra de versão."
  },
  {
   "data": "2025-12-02",
   "empresa": "Amazon",
   "modelo": "Amazon Nova 2 Lite",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://www.aboutamazon.com/news/aws/aws-agentic-ai-amazon-bedrock-nova-models",
   "impacto": "A nova geração chegou ao Bedrock com entrada de texto, imagem e vídeo e orçamento de raciocínio ajustável.",
   "motivo": "Modelo de texto da nova geração Nova com acesso público no lançamento."
  },
  {
   "data": "2025-12-02",
   "empresa": "Amazon",
   "modelo": "Amazon Nova 2 Sonic",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://www.aboutamazon.com/news/aws/aws-agentic-ai-amazon-bedrock-nova-models",
   "impacto": "A segunda geração do modelo de fala para fala ampliou os recursos de conversação em tempo real da família Nova.",
   "motivo": "Continuidade do primeiro Nova Sonic, com modalidade distinta de Nova 2 Lite."
  },
  {
   "data": "2025-12-02",
   "empresa": "Amazon",
   "modelo": "AWS DevOps Agent",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2025/12/devops-agent-preview-frontier-agent-operational-excellence/",
   "impacto": "A AWS abriu a prévia de um agente para investigar incidentes reunindo sinais de monitoramento, mudanças de código e dados operacionais.",
   "motivo": "Agente especializado disponível em prévia pública."
  },
  {
   "data": "2025-12-02",
   "empresa": "Amazon",
   "modelo": "AWS Security Agent",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2025/12/aws-security-agent-preview/?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "A prévia ofereceu revisões de arquitetura e código para equipes de desenvolvimento pelo console da AWS.",
   "motivo": "Ferramenta de revisão de aplicações em prévia pública."
  },
  {
   "data": "2025-12-02",
   "empresa": "Amazon",
   "modelo": "Kiro autonomous agent",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://kiro.dev/changelog/web/introducing-kiro-autonomous-agent/",
   "impacto": "Assinantes individuais Pro, Pro+ e Power passaram a delegar tarefas assíncronas a um agente que trabalha em repositórios. O acesso para equipes começou por lista de espera.",
   "motivo": "Agente em prévia pública por assinatura individual, distinto do IDE e do CLI."
  },
  {
   "data": "2025-12-03",
   "empresa": "Kuaishou",
   "modelo": "Kling Video 2.6",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-launches-video-26-model-simultaneous-audio-visual/",
   "impacto": "A família Kling passou a gerar vídeo e áudio sincronizados em uma única operação.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2025-12-03",
   "empresa": "Microsoft",
   "modelo": "VibeVoice-Realtime",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/microsoft/VibeVoice",
   "impacto": "A Microsoft publicou pesos de 0,5 bilhão de parâmetros para síntese contínua de voz enquanto o texto ainda chega.",
   "motivo": "Variante especializada para síntese de baixa latência."
  },
  {
   "data": "2025-12-03",
   "empresa": "Nous Research",
   "modelo": "Hermes 4.3",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://nousresearch.com/releases/",
   "impacto": "Atualização de 36 bilhões de parâmetros baseada no Seed-OSS-36B, com contexto de até 512 mil tokens e desempenho próximo ao Hermes 4 70B. Foi o primeiro modelo de produção pós-treinado inteiramente na rede distribuída Psyche.",
   "motivo": "Atualização de uma família já registrada, sem mudança no topo das comparações; secundária."
  },
  {
   "data": "2025-12-03",
   "empresa": "ByteDance",
   "modelo": "Seedream 4.5",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Atualização do Seedream 4.0 que aumentou a consistência de sujeito em edições com várias imagens, preservou detalhes das referências e reforçou a tipografia e o texto denso.",
   "motivo": "Atualização de um item já registrado, com mudança de capacidade documentada."
  },
  {
   "data": "2025-12-04",
   "empresa": "Google",
   "modelo": "Gemini 3 Deep Think",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/gemini-3-deep-think/",
   "impacto": "Assinantes Ultra puderam usar o modo de raciocínio aprofundado da geração Gemini 3 no aplicativo.",
   "motivo": "Variante para tarefas difíceis da família Gemini 3."
  },
  {
   "data": "2025-12-05",
   "empresa": "Essential AI",
   "modelo": "Rnj-1",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://essential.ai/research/rnj-1",
   "impacto": "Família de modelos densos de 8 bilhões de parâmetros para programação, matemática e ciência, com versões base e ajustada a instruções.",
   "motivo": "Primeiro modelo aberto treinado pela Essential AI."
  },
  {
   "data": "2025-12-05",
   "empresa": "Meituan",
   "modelo": "LongCat-Image",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/meituan-longcat/LongCat-Image",
   "impacto": "A família inclui geração de imagens com suporte a texto em chinês, pesos Dev para adaptação e a variante Edit para modificar imagens por instruções.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-12-08",
   "empresa": "Anthropic",
   "modelo": "Claude Code no Slack",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://claude.com/resources/articles/claude-code-and-slack",
   "impacto": "Equipes puderam mencionar o Claude em uma conversa e iniciar uma tarefa de programação usando o contexto da discussão.",
   "motivo": "Novo canal de operação do agente em prévia pública."
  },
  {
   "data": "2025-12-08",
   "empresa": "Zhipu AI",
   "modelo": "GLM-4.6V",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "Nova versão visual para interpretar imagens e usar ferramentas em tarefas multimodais.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-12-08",
   "empresa": "Recraft",
   "modelo": "Agentic mode",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.recraft.ai/blog/introducing-chat-mode-create-through-conversation",
   "impacto": "O usuário passou a criar e revisar composições na tela do Recraft em uma conversa com um agente.",
   "motivo": "Modo de trabalho com agente dentro de um editor já disponível."
  },
  {
   "data": "2025-12-09",
   "empresa": "Inception (G42)",
   "modelo": "Jais 2",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://www.cerebras.ai/press-release/cerebras-delivers-end-to-end-training-and-inference-for-jais-2-the-world-s-leading-open-arabic",
   "impacto": "Modelo aberto de 70 bilhões de parâmetros para árabe e inglês, desenvolvido com a MBZUAI e a Cerebras.",
   "motivo": "Nova geração da família árabe Jais."
  },
  {
   "data": "2025-12-09",
   "empresa": "Mistral",
   "modelo": "Devstral 2",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/devstral-2-vibe-cli",
   "impacto": "Nova geração do modelo para agentes de programação, com 123 bilhões de parâmetros, pesos abertos e acesso por API.",
   "motivo": "Continuidade da série Devstral e nível mais capaz do anúncio."
  },
  {
   "data": "2025-12-09",
   "empresa": "Mistral",
   "modelo": "Mistral Vibe CLI",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/devstral-2-vibe-cli",
   "impacto": "Agente de terminal que usa o contexto do repositório para ler e modificar arquivos e executar comandos.",
   "motivo": "Primeiro agente de terminal da Mistral, um produto distinto dos modelos Devstral."
  },
  {
   "data": "2025-12-09",
   "empresa": "Mistral",
   "modelo": "Devstral Small 2",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/devstral-2-vibe-cli",
   "impacto": "Modelo de 24 bilhões de parâmetros para engenharia de software, distribuído sob Apache 2.0 e executável em uma GPU.",
   "motivo": "Irmão de nível Small lançado com Devstral 2."
  },
  {
   "data": "2025-12-09",
   "empresa": "Nous Research",
   "modelo": "Nomos 1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://nousresearch.com/releases/",
   "impacto": "Especialização do Qwen3-30B-A3B-Thinking para matemática e redação de provas, com pesos Apache 2.0 e um harness de raciocínio aberto. Com o harness, marcou 87/120 na Putnam 2025, contra 24/120 do modelo base nas mesmas condições.",
   "motivo": "Modelo especializado em matemática, não a geração principal; secundário pela regra de modelo especializado."
  },
  {
   "data": "2025-12-11",
   "empresa": "Allen AI",
   "modelo": "Molmo 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://allenai.org/blog/molmo2",
   "impacto": "A família de visão e linguagem passou a responder sobre vídeos, localizar objetos e acompanhar trajetórias. Inclui a versão de 7 bilhões de parâmetros baseada no próprio Olmo.",
   "motivo": "Nova geração da série multimodal do laboratório, com uma implementação totalmente própria disponível."
  },
  {
   "data": "2025-12-11",
   "empresa": "Runway",
   "modelo": "Gen-4.5",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://runway.com/changelog",
   "impacto": "A revisão principal de vídeo chegou aos planos pagos. A Runway havia apresentado o modelo em 1º de dezembro.",
   "motivo": "Continuidade da família Gen-4. A data vem da liberação no produto."
  },
  {
   "data": "2025-12-11",
   "empresa": "Google",
   "modelo": "Gemini Deep Research Agent",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/deep-research-agent-gemini-api/",
   "impacto": "A Interactions API passou a expor um agente de pesquisa configurável para desenvolvedores integrarem investigação e relatórios com fontes a outros produtos.",
   "motivo": "Distribuição programável de um agente de pesquisa, além do recurso já existente no app Gemini."
  },
  {
   "data": "2025-12-11",
   "empresa": "Zhipu AI",
   "modelo": "GLM-TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "A família de síntese de fala da plataforma BigModel inclui a variante Clone para reproduzir uma voz de referência.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-12-11",
   "empresa": "Zhipu AI",
   "modelo": "SCAIL-Preview",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/zai-org/SCAIL",
   "impacto": "Framework aberto de animação de personagens de 14B parâmetros, que transfere movimento de um vídeo de referência para uma imagem com pose 3D consistente e suporte a várias pessoas. Código saiu em 8 de dezembro e os pesos em 11 de dezembro.",
   "motivo": "Mídia de vídeo fora da linha principal de linguagem; secundária pela regra de mídia especializada."
  },
  {
   "data": "2025-12-12",
   "empresa": "Allen AI",
   "modelo": "Olmo 3.1",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/olmo3",
   "impacto": "A atualização trouxe raciocínio e seguimento de instruções em 32 bilhões de parâmetros e novos checkpoints de 7 bilhões para código e matemática.",
   "motivo": "Revisão da geração Olmo 3, reunida em uma linha pela atualização de 12 de dezembro na fonte."
  },
  {
   "data": "2025-12-12",
   "empresa": "Thinking Machines",
   "modelo": "Tinker",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://thinkingmachines.ai/news/tinker-general-availability/",
   "impacto": "Serviço de treinamento de modelos que abriu o cadastro a qualquer pessoa e acrescentou entrada visual. A versão de outubro exigia lista de espera.",
   "motivo": "Serviço utilizável para ajustar e executar modelos, datado pelo fim da lista de espera."
  },
  {
   "data": "2025-12-15",
   "empresa": "NVIDIA",
   "modelo": "Isaac GR00T N1.6",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://research.nvidia.com/labs/gear/gr00t-n1_6/",
   "impacto": "A NVIDIA publicou a atualização do modelo de visão, linguagem e ação para robôs, com novos pesos e código de inferência.",
   "motivo": "Continuidade da série principal de robótica GR00T."
  },
  {
   "data": "2025-12-15",
   "empresa": "NVIDIA",
   "modelo": "NVIDIA Nemotron 3 Nano",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://nvidianews.nvidia.com/news/nvidia-debuts-nemotron-3-family-of-open-models",
   "impacto": "Primeiro nível público da geração Nemotron 3, com arquitetura híbrida de especialistas, cerca de 30B de parâmetros totais e 3B ativos.",
   "motivo": "Nova geração principal de Nemotron. O anúncio distinguiu os pesos disponíveis dos níveis prometidos para depois."
  },
  {
   "data": "2025-12-16",
   "empresa": "Microsoft",
   "modelo": "TRELLIS.2",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://github.com/microsoft/TRELLIS.2/actions/runs/20281659190",
   "impacto": "A Microsoft publicou a nova geração do modelo de 4B que transforma imagens em objetos 3D com geometria e materiais, com código e pesos para execução local.",
   "motivo": "Nova geração da família aberta de síntese tridimensional TRELLIS."
  },
  {
   "data": "2025-12-16",
   "empresa": "OpenAI",
   "modelo": "GPT Image 1.5",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/new-chatgpt-images-is-here/",
   "impacto": "O novo gerador chegou ao ChatGPT e à API com edição mais precisa e maior preservação dos detalhes da imagem original.",
   "motivo": "Continuidade do gerador de imagem de referência do ChatGPT."
  },
  {
   "data": "2025-12-16",
   "empresa": "Meta",
   "modelo": "SAM Audio",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/sam-audio",
   "impacto": "A Meta abriu um modelo de difusão que gera a faixa-alvo e o áudio residual a partir de uma mistura e de instruções em texto, imagem ou tempo.",
   "motivo": "Modelo de edição de áudio com saída generativa e pesos públicos."
  },
  {
   "data": "2025-12-16",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.2 [max]",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://openrouter.ai/black-forest-labs/flux.2-max",
   "impacto": "Novo nível de maior qualidade da família FLUX.2 para geração e edição de imagens, disponível por API.",
   "motivo": "Nível adicional lançado após a estreia da geração FLUX.2."
  },
  {
   "data": "2025-12-16",
   "empresa": "Mistral",
   "modelo": "Mistral Small Creative",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.mistral.ai/resources/release-notes",
   "impacto": "Modelo experimental para escrita criativa e diálogos de personagens, disponibilizado no Mistral Labs.",
   "motivo": "Variante especializada da família Small."
  },
  {
   "data": "2025-12-16",
   "empresa": "ByteDance",
   "modelo": "Seedance 1.5 pro",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Versão do Seedance com geração conjunta de áudio e vídeo, sincronia labial e de fala em vários idiomas e dialetos, e narrativa mais coerente.",
   "motivo": "Variante Pro de uma família de vídeo já registrada; secundária pela regra de versão."
  },
  {
   "data": "2025-12-17",
   "empresa": "xAI",
   "modelo": "Grok Voice Agent API",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-voice-agent-api",
   "impacto": "A xAI abriu a interface de conversação de voz em tempo real do Grok para desenvolvedores criarem agentes falados.",
   "motivo": "Oferta especializada de voz com acesso público por API."
  },
  {
   "data": "2025-12-17",
   "empresa": "Tencent",
   "modelo": "HY-World 1.5 (WorldPlay)",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Modelo aberto de difusão de vídeo em streaming para world modeling interativo em tempo real, com consistência geométrica de longo prazo. Estende o HunyuanWorld 1.0 para além da geração 3D offline.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2025-12-18",
   "empresa": "OpenAI",
   "modelo": "GPT-5.2-Codex",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-gpt-5-2-codex/",
   "impacto": "Assinantes do ChatGPT receberam o modelo da geração 5.2 nas interfaces do Codex, com melhorias em refatorações e tarefas longas.",
   "motivo": "Continuidade da série principal de modelos para o Codex."
  },
  {
   "data": "2025-12-18",
   "empresa": "ByteDance",
   "modelo": "Seed1.8",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/bytedance-seed",
   "impacto": "Modelo agêntico generalista que combinou busca, código e uso de GUI com visão nativa, em três modos de raciocínio para equilibrar latência e profundidade.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-12-18",
   "empresa": "Google",
   "modelo": "FunctionGemma",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/functiongemma/",
   "impacto": "Modelo aberto de 270 milhões de parâmetros treinado para converter instruções em chamadas de funções em dispositivos locais.",
   "motivo": "Variante especializada de Gemma com objetivo próprio."
  },
  {
   "data": "2025-12-18",
   "empresa": "Google",
   "modelo": "T5Gemma 2",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/t5gemma-2/",
   "impacto": "A nova família aberta de codificador e decodificador passou a receber imagens e texto e a trabalhar com contexto longo.",
   "motivo": "Evolução da ramificação especializada T5Gemma."
  },
  {
   "data": "2025-12-18",
   "empresa": "Luma",
   "modelo": "Ray3 Modify",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://lumalabs.ai/news/ray3-modify",
   "impacto": "A edição de vídeo com Ray3 passou a aceitar quadros-chave e referências de personagem para controlar transformações de filmagens.",
   "motivo": "Variante especializada da geração Ray3."
  },
  {
   "data": "2025-12-19",
   "empresa": "Google",
   "modelo": "MedASR",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://developers.google.com/health-ai-developer-foundations/blog",
   "impacto": "O Google lançou um modelo aberto para transcrever ditado clínico, pré-treinado com cinco mil horas de áudio médico.",
   "motivo": "Modelo especializado de transcrição com pesos públicos."
  },
  {
   "data": "2025-12-19",
   "empresa": "Alibaba",
   "modelo": "Qwen-Image-Layered",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen-Image",
   "impacto": "Decompõe uma imagem em camadas RGBA que podem ser movidas ou editadas separadamente.",
   "motivo": "Modelo especializado dentro de uma família já acompanhada."
  },
  {
   "data": "2025-12-22",
   "empresa": "MiniMax",
   "modelo": "MiniMax-M2.1",
   "categoria": "modelo",
   "sugestao": "marco",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "A nova versão principal ampliou o suporte a linguagens de programação e a refatoração de código.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2025-12-23",
   "empresa": "Alibaba",
   "modelo": "Qwen-Image-Edit-2511",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen-Image",
   "impacto": "A revisão aprimorou a preservação da aparência dos personagens durante a edição de imagens.",
   "motivo": "Atualização de um modelo anterior da mesma série."
  },
  {
   "data": "2025-12-29",
   "empresa": "NAVER Cloud",
   "modelo": "HyperCLOVA X SEED 8B Omni",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.navercorp.com/en/media/pressReleasesDetail?seq=34256",
   "impacto": "Primeiro modelo nativamente omnimodal da NAVER, treinado com texto, imagem e áudio e publicado com pesos abertos.",
   "motivo": "Primeira arquitetura omnimodal do laboratório, uma história própria no anúncio de dezembro."
  },
  {
   "data": "2025-12-29",
   "empresa": "NAVER Cloud",
   "modelo": "HyperCLOVA X SEED 32B Think",
   "categoria": "open-weight",
   "sugestao": "secundario",
   "referencia": "https://www.navercorp.com/en/media/pressReleasesDetail?seq=34256",
   "impacto": "Novo modelo de raciocínio da NAVER com capacidades de visão, voz e uso de ferramentas.",
   "motivo": "Ampliação relevante da série Think em lançamento posterior."
  },
  {
   "data": "2025-12-30",
   "empresa": "Tencent",
   "modelo": "HY-Motion 1.0",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Série aberta de geração de movimento humano 3D a partir de texto, baseada em Diffusion Transformer e flow matching, que produz animações de esqueleto.",
   "motivo": "Lançamento de mídia 3D fora da linha principal do laboratório."
  },
  {
   "data": "2025-12-30",
   "empresa": "Tencent",
   "modelo": "HY-MT1.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/tencent",
   "impacto": "Segunda geração de modelos abertos de tradução da Tencent, com versões de 1,8B e 7B que traduzem entre 33 idiomas e cinco variações étnicas e dialetais.",
   "motivo": "Modelo especializado de tradução da família Hy; entra como secundário."
  },
  {
   "data": "2025-12-31",
   "empresa": "LG AI Research",
   "modelo": "K-EXAONE",
   "categoria": "open-weight",
   "sugestao": "marco",
   "referencia": "https://github.com/LG-AI-EXAONE/K-EXAONE-2.0/blob/main/README.md",
   "impacto": "Novo modelo aberto de mistura de especialistas com 236 bilhões de parâmetros totais e 23 bilhões ativos.",
   "motivo": "Nova família de grande porte do laboratório, com pesos públicos."
  },
  {
   "data": "2025-12-31",
   "empresa": "Alibaba",
   "modelo": "Qwen-Image-2512",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen-Image",
   "impacto": "A atualização da geração de imagens melhorou o realismo de pessoas, as texturas e a composição tipográfica.",
   "motivo": "Atualização de um modelo anterior da mesma série."
  },
  {
   "data": "2026-01-05",
   "empresa": "NVIDIA",
   "modelo": "Alpamayo 1",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://blogs.nvidia.com/blog/open-models-data-tools-accelerate-ai/",
   "impacto": "Primeira família aberta da NVIDIA para veículos autônomos: o Alpamayo 1 é um modelo de visão, linguagem e ação que entende o entorno e explica as ações, acompanhado do simulador AlpaSim e de mais de 1.700 horas de dados de direção. Pesos e código disponíveis no GitHub e no Hugging Face.",
   "motivo": "Primeiro modelo aberto de raciocínio para veículos autônomos da NVIDIA, um primeiro claro em IA física."
  },
  {
   "data": "2026-01-05",
   "empresa": "NVIDIA",
   "modelo": "Cosmos Reason 2",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://blogs.nvidia.com/blog/open-models-data-tools-accelerate-ai/",
   "impacto": "Modelo aberto de raciocínio visual para IA física, com melhor entendimento espaço-temporal, detecção de objetos com localização 2D e 3D e contexto de até 256 mil tokens. Complementa o Cosmos Transfer 2.5 e o Predict 2.5 na geração de dados sintéticos.",
   "motivo": "Modelo de mundo especializado, distinto da linha principal de geração; secundário pela regra de mídia/robótica."
  },
  {
   "data": "2026-01-05",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon-H1 Arabic",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.tii.ae/news/abu-dhabis-tii-launches-falcon-h1-arabic-establishing-worlds-leading-arabic-ai-model",
   "impacto": "Família de 3B, 7B e 34B parâmetros baseada na arquitetura híbrida H1 e especializada em árabe, com contexto de até 256K tokens e pesos abertos.",
   "motivo": "Variante linguística da família Falcon-H1, que era marco em 2025; secundária."
  },
  {
   "data": "2026-01-05",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon H1R 7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.tii.ae/news/tii-launches-falcon-reasoning-best-7b-ai-model-globally-also-outperforms-larger-models",
   "impacto": "Variante de raciocínio de 7 bilhões de parâmetros construída sobre o Falcon-H1, com treino em duas etapas e pesos abertos.",
   "motivo": "Variante compacta de raciocínio da família H1; secundária."
  },
  {
   "data": "2026-01-05",
   "empresa": "Liquid AI",
   "modelo": "LFM2.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.liquid.ai/blog/introducing-lfm2-5-the-next-generation-of-on-device-ai",
   "impacto": "Nova geração da família on-device, com modelos de 1,2B base, instruct e japonês, além de variantes VL de 1,6B e áudio de 1,5B, todas com pesos abertos.",
   "motivo": "Continuidade do LFM2, que era secundário em 2025; nova geração da mesma família, secundária."
  },
  {
   "data": "2026-01-06",
   "empresa": "Lightricks",
   "modelo": "LTX-2",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://github.com/Lightricks/ltx-video",
   "impacto": "Modelo aberto de 19 bilhões de parâmetros que gera vídeo e áudio sincronizados em uma passada, com 4K nativo e pesos, código de inferência e treino disponíveis.",
   "motivo": "Geração nova de uma família de mídia e primeiro modelo aberto de áudio e vídeo da empresa; marco."
  },
  {
   "data": "2026-01-08",
   "empresa": "AI21",
   "modelo": "Jamba2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.ai21.com/blog/introducing-jamba2/",
   "impacto": "A AI21 publicou pesos Apache 2.0 em dois tamanhos, 3B denso e Mini com 52B parâmetros totais e 12B ativos. Ambos têm contexto de 256 mil tokens.",
   "motivo": "Nova geração principal da família Jamba. A AI21 apresenta 3B e Mini como tamanhos do mesmo lançamento."
  },
  {
   "data": "2026-01-13",
   "empresa": "Kyutai",
   "modelo": "Pocket TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/blog/2026-01-13-pocket-tts/",
   "impacto": "Modelo de síntese de fala de cerca de 100 milhões de parâmetros com clonagem de voz, capaz de rodar em tempo real em CPU e publicado com pesos.",
   "motivo": "Nova família aberta de TTS; a série TTS anterior era secundária."
  },
  {
   "data": "2026-01-14",
   "empresa": "Zhipu AI",
   "modelo": "GLM-Image",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "Modelo de imagem com arquitetura híbrida de compreensão autorregressiva e decodificação por difusão, treinado inteiramente em chips domésticos. A Zhipu destaca a renderização de texto em chinês.",
   "motivo": "Mídia fora da linha principal de linguagem da Zhipu; entra como secundária."
  },
  {
   "data": "2026-01-14",
   "empresa": "Meituan",
   "modelo": "LongCat-Flash-Thinking-2601",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://longcat.chat/platform/docs/ChangeLog.html",
   "impacto": "A revisão abriu os pesos e acrescentou o modo Heavy Thinking, que explora mais de um caminho de raciocínio antes da resposta.",
   "motivo": "Atualização com mudança de capacidade documentada."
  },
  {
   "data": "2026-01-14",
   "empresa": "StepFun",
   "modelo": "Step-Audio-R1.1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/stepfun-ai/Step-Audio-R1",
   "impacto": "A StepFun publicou pesos e código de inferência para diálogo falado. O modelo raciocina sobre o áudio enquanto começa a responder.",
   "motivo": "Atualização com mudança de capacidade documentada."
  },
  {
   "data": "2026-01-15",
   "empresa": "NVIDIA",
   "modelo": "PersonaPlex 7B",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://research.nvidia.com/labs/adlr/personaplex/",
   "impacto": "Modelo aberto de fala para fala em tempo real, com escuta e fala simultâneas, controle de persona por texto e voz. Pesos e código liberados no Hugging Face e no GitHub.",
   "motivo": "Primeiro modelo aberto de conversa full-duplex da NVIDIA nessa escala, um primeiro claro em áudio."
  },
  {
   "data": "2026-01-15",
   "empresa": "Alibaba",
   "modelo": "Qwen-Image-Edit-Max",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Max chegou à API de edição de imagens por instruções.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-01-15",
   "empresa": "Alibaba",
   "modelo": "Wan2.6 Flash",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "A versão rápida estreou na animação de imagens. A API ganhou depois a geração por referências.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-01-15",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.2 [klein]",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/flux2-klein-towards-interactive-visual-intelligence?_bhlid=b70bf8b0c19e7b03dd64a74737ad61048f9bb39a",
   "impacto": "Família compacta de geração e edição de imagens em 4B e 9B, com pesos para execução local.",
   "motivo": "Variante de primeiro nível da família, com uso e nome próprios."
  },
  {
   "data": "2026-01-16",
   "empresa": "MiniMax",
   "modelo": "Music-2.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "Nova versão do modelo de música da MiniMax, com foco em controle de detalhes e realismo da mixagem antes da geração 3.0.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-01-19",
   "empresa": "Zhipu AI",
   "modelo": "GLM-4.7-Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "A plataforma abriu uma versão gratuita do GLM-4.7 para uso frequente, com raciocínio e chamadas de ferramentas.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-01-21",
   "empresa": "Microsoft",
   "modelo": "VibeVoice-ASR",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/microsoft/VibeVoice",
   "impacto": "Modelo aberto de reconhecimento de fala que transcreve até 60 minutos de áudio em uma passada e devolve quem falou, quando e o quê, com mais de 50 idiomas e termos personalizados. Pesos MIT e integração com Transformers e vLLM.",
   "motivo": "Mídia de áudio secundária na régua; a família VibeVoice migrou de TTS para reconhecimento em 2026."
  },
  {
   "data": "2026-01-21",
   "empresa": "World Labs",
   "modelo": "World API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://worldlabs.ai/blog/announcing-the-world-api",
   "impacto": "API pública para gerar mundos 3D navegáveis com o Marble a partir de texto, imagens, panoramas, múltiplas vistas e vídeo, com exportação para splats e malhas.",
   "motivo": "API de uma ferramenta que já está na régua (Marble); secundária."
  },
  {
   "data": "2026-01-22",
   "empresa": "Alibaba",
   "modelo": "Qwen3-TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen3-TTS",
   "impacto": "A equipe abriu cinco conjuntos de pesos, de 0,6 e 1,7 bilhão de parâmetros, para criar, imitar e dirigir vozes.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2026-01-23",
   "empresa": "MiniMax",
   "modelo": "Speech-2.8",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://platform.minimax.io/docs/release-notes/models",
   "impacto": "A síntese de fala ganhou tags de som naturais, voz mais realista e áudio mais limpo para diálogos e narração.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-01-23",
   "empresa": "Ollama",
   "modelo": "ollama launch",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://ollama.com/blog/launch",
   "impacto": "Novo comando que configura e inicia ferramentas de código como Claude Code, OpenCode e Codex com modelos locais ou na nuvem, sem variáveis de ambiente ou arquivos de configuração.",
   "motivo": "Versão nova de uma ferramenta que já está na régua (o app Ollama); secundária."
  },
  {
   "data": "2026-01-25",
   "empresa": "Alibaba",
   "modelo": "Qwen3-Max-Thinking",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwen.ai/blog?id=qwen3-max-thinking",
   "impacto": "O Qwen Chat e a API passaram a oferecer raciocínio com busca e execução de código escolhidas pelo modelo.",
   "motivo": "Atualização com mudança de capacidade documentada."
  },
  {
   "data": "2026-01-26",
   "empresa": "Upstage",
   "modelo": "Solar Pro 3",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.upstage.ai/blog/en/solar-pro-3-0127",
   "impacto": "Modelo de mistura de especialistas com 102 bilhões de parâmetros totais e 12 bilhões ativos, contexto de 128 mil tokens e foco em agentes; disponível por API e OpenRouter.",
   "motivo": "Nova geração da família Solar Pro, sucessora do Solar Pro 2, marco de 2025."
  },
  {
   "data": "2026-01-26",
   "empresa": "Tencent",
   "modelo": "HunyuanImage 3.0-Instruct",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/tencent/HunyuanImage-3.0-Instruct",
   "impacto": "Versão de edição do HunyuanImage 3.0, com 80 bilhões de parâmetros, raciocínio para reescrever prompts e edição com várias imagens de referência. Os pesos foram abertos.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-01-26",
   "empresa": "Luma",
   "modelo": "Ray3.14",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://lumalabs.ai/news/ray3_14",
   "impacto": "Atualização do Ray3 com geração nativa em 1080p, 4x mais rápida e 3x mais barata, além de melhor consistência no Modify Video.",
   "motivo": "Snapshot de um modelo já registrado, com ganho relevante de custo e qualidade; secundário."
  },
  {
   "data": "2026-01-27",
   "empresa": "Arcee AI",
   "modelo": "Trinity Large",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.arcee.ai/blog/trinity-large",
   "impacto": "Modelo de 398 bilhões de parâmetros totais e 13 bilhões ativos, com pesos abertos e checkpoints de pré-treino, base e versão de raciocínio; lançado primeiro como preview.",
   "motivo": "Novo modelo principal da família Trinity, que já era marco com o Trinity Mini em 2025."
  },
  {
   "data": "2026-01-27",
   "empresa": "MBZUAI",
   "modelo": "K2 Think V2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://mbzuai.ac.ae/news-events/news/mbzuai-launches-k2-think-v2-uaes-fully-sovereign-next-generation-reasoning-system",
   "impacto": "Sistema de raciocínio com 70 bilhões de parâmetros baseado no K2-V2, com pesos, dados e receitas de treinamento abertos pelo Institute of Foundation Models.",
   "motivo": "Nova geração do modelo principal da família."
  },
  {
   "data": "2026-01-27",
   "empresa": "OpenAI",
   "modelo": "Prism",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-prism/",
   "impacto": "Workspace gratuito para escrita científica com LaTeX, colaboração e GPT-5.2 integrado ao documento. Aberto a qualquer pessoa com conta ChatGPT.",
   "motivo": "Ferramenta vertical de ciência com uso direto, mas não é modelo nem muda o fluxo geral de trabalho."
  },
  {
   "data": "2026-01-27",
   "empresa": "Mistral",
   "modelo": "Mistral Vibe 2.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/mistral-vibe-2-0/",
   "impacto": "Atualização do agente de terminal da Mistral, com subagentes personalizados, esclarecimentos de múltipla escolha, skills por comando de barra e modos unificados. Disponível nos planos Le Chat Pro e Team e com uso pago por consumo.",
   "motivo": "Versão nova de uma ferramenta que já está na régua; pelo critério, cliente ou versão nova de ferramenta entra como secundário."
  },
  {
   "data": "2026-01-28",
   "empresa": "Google",
   "modelo": "Gemini in Chrome com auto browse",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/",
   "impacto": "O Gemini no Chrome ganhou painel lateral, integração com Gmail, Calendar, YouTube, Maps e Flights, edição de imagens com Nano Banana e uma prévia do auto browse, que executa tarefas no navegador mediante confirmação.",
   "motivo": "Versão nova de uma ferramenta já registrada em 2025."
  },
  {
   "data": "2026-01-28",
   "empresa": "LM Studio",
   "modelo": "LM Studio 0.4.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lmstudio.ai/blog/0.4.0",
   "impacto": "Nova geração do app, com daemon sem interface gráfica, requisições paralelas, API REST stateful e interface reformulada.",
   "motivo": "Versão nova de uma ferramenta que já está na régua; secundária."
  },
  {
   "data": "2026-01-29",
   "empresa": "Alibaba",
   "modelo": "Qwen3-ASR",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen3-ASR",
   "impacto": "A equipe abriu modelos de 0,6 e 1,7 bilhão de parâmetros para transcrição multilíngue, inclusive em fluxo contínuo.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2026-01-30",
   "empresa": "Shengshu",
   "modelo": "Vidu Q3",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://prnewswire.com/news-releases/vidu-showcases-china-speed-in-advancing-ai-video-into-production-at-global-creativity-week-302675040.html",
   "impacto": "Primeiro modelo da Vidu a gerar até 16 segundos de vídeo com áudio nativo em uma única passada, em 1080p, com sincronia labial, controle de câmera e transições. A empresa o apresentou como a nova geração da família.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2026-01-31",
   "empresa": "Kuaishou",
   "modelo": "Kling Video 3.0",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/kuaishou",
   "impacto": "A geração 3.0 do Kling gera vídeos de até 15 segundos com áudio nativo em vários idiomas e consistência de personagens; a variante Omni acrescentou referências de vídeo para rosto e voz. O anúncio oficial saiu em 5 de fevereiro.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2026-01-31",
   "empresa": "Kuaishou",
   "modelo": "Kling Image 3.0",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/kuaishou",
   "impacto": "A linha de imagem do Kling 3.0 passou a gerar direto em 2K e 4K, com edição e consistência de personagens dentro da mesma família.",
   "motivo": "Mídia de imagem fora da linha principal de vídeo da Kuaishou."
  },
  {
   "data": "2026-02-02",
   "empresa": "StepFun",
   "modelo": "Step 3.5 Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/stepfun",
   "impacto": "Modelo aberto de 196B totais e 11B ativos, com contexto de 256K, MTP-3 e pesos Apache 2.0. Chegou à API e ao Hugging Face.",
   "motivo": "Variante Flash da família Step 3, já registrada; secundária pela regra de versão."
  },
  {
   "data": "2026-02-04",
   "empresa": "Amazon",
   "modelo": "Alexa+",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.aboutamazon.com/news/devices/new-alexa-plus-amazon-devices",
   "impacto": "A Amazon abriu a assistente generativa a qualquer cliente nos Estados Unidos, por voz, app ou navegador. A versão completa foi incluída no Prime e oferecida por assinatura avulsa.",
   "motivo": "Abertura pública de uma assistente de uso geral antes distribuída em acesso antecipado."
  },
  {
   "data": "2026-02-04",
   "empresa": "Mistral",
   "modelo": "Voxtral Transcribe 2",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/voxtral-transcribe-2/",
   "impacto": "Segunda geração da transcrição da Mistral, com as variantes Mini Transcribe V2 (lote) e Realtime (baixa latência), diarização e timestamps por palavra. A variante Realtime saiu com pesos Apache 2.0.",
   "motivo": "Mídia de voz que não é o produto principal da empresa; entra como secundária, como as demais variantes de áudio."
  },
  {
   "data": "2026-02-05",
   "empresa": "Meituan",
   "modelo": "LongCat-Flash-Lite",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/meituan",
   "impacto": "Modelo não-pensante de 68,5B totais e 3B ativos, com tabela de embeddings N-gram e contexto de 256K. Foco em ferramentas e código, com pesos MIT.",
   "motivo": "Variante Lite da família LongCat, já registrada; secundária pela regra de versão."
  },
  {
   "data": "2026-02-06",
   "empresa": "Baidu",
   "modelo": "ERNIE 5.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://ernie.baidu.com/research/posts/ernie5.0/",
   "impacto": "Modelo unificado de 2,4 trilhões de parâmetros que trata texto, imagem, vídeo e áudio no mesmo espaço autorregressivo, com MoE ultraesparso e cerca de 3% dos parâmetros ativos por token.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2026-02-10",
   "empresa": "Warp",
   "modelo": "Oz",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.warp.dev/blog/oz-orchestration-platform-cloud-agents",
   "impacto": "Plataforma de orquestração de agentes de código na nuvem, com ambientes isolados, execução paralela, agendamento e trilha de auditoria; disponível a usuários free e pagos.",
   "motivo": "Ferramenta marcante que leva o Warp de terminal para infraestrutura de agentes; novo produto principal."
  },
  {
   "data": "2026-02-11",
   "empresa": "iFlytek",
   "modelo": "Spark X2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://startrise.io/models/iflytek",
   "impacto": "Novo flagship treinado inteiramente em computação doméstica, com arquitetura MoE de cerca de 293B parâmetros totais e 30B ativos. A iFlytek apontou ganho de 50% sobre o X1.5.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2026-02-11",
   "empresa": "Shengshu",
   "modelo": "Vidu Q3 Turbo",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.gradually.ai/en/ai-models/shengshu-technology/",
   "impacto": "Versão Turbo do Vidu Q3, para texto, imagem, quadros inicial e final e referência, com geração mais rápida e barata.",
   "motivo": "Variante Turbo de uma família já registrada; secundária pela regra de versão."
  },
  {
   "data": "2026-02-12",
   "empresa": "Kyutai",
   "modelo": "Hibiki-Zero",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://kyutai.org/blog/2026-02-12-hibiki-zero/",
   "impacto": "Modelo de tradução simultânea de fala para fala treinado sem dados alinhados, com suporte a quatro idiomas e publicação aberta.",
   "motivo": "Continuidade do Hibiki, marco de 2025."
  },
  {
   "data": "2026-02-12",
   "empresa": "OpenAI",
   "modelo": "GPT-5.3-Codex-Spark",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-gpt-5-3-codex-spark/",
   "impacto": "Versão menor do GPT-5.3-Codex feita para programação em tempo real, com mais de 1.000 tokens por segundo em hardware Cerebras. Estreou como prévia de pesquisa para ChatGPT Pro no app, CLI e VS Code.",
   "motivo": "Variante rápida e menor da série de código já registrada; secundária pela regra de irmãos e variantes."
  },
  {
   "data": "2026-02-12",
   "empresa": "ByteDance",
   "modelo": "Seedance 2.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://startrise.io/models/bytedance",
   "impacto": "A geração 2.0 do Seedance uniu geração de vídeo e áudio em uma única passada, com foco em sincronia entre imagem e som.",
   "motivo": "Mídia fora da linha principal do laboratório; a versão 2.5, já na régua, também entrou como secundária."
  },
  {
   "data": "2026-02-14",
   "empresa": "ByteDance",
   "modelo": "Seed 2.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://seed.bytedance.com/en/blog/seed-2-0-official-launch",
   "impacto": "A família Seed 2.0 (Pro, Lite, Mini e Code) trouxe compreensão multimodal de documentos, gráficos e vídeos e foco em tarefas longas de agente. Chegou ao Doubao, ao TRAE e à API do Volcano Engine.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2026-02-15",
   "empresa": "Alibaba",
   "modelo": "Qwen3.5-Plus",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Plus levou compreensão de imagens e raciocínio da geração 3.5 à API.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-02-17",
   "empresa": "Recraft",
   "modelo": "Recraft V4",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://www.recraft.ai/docs/recraft-models/recraft-V4",
   "impacto": "Reconstrução do modelo de imagem da Recraft, com foco em composição, tipografia e design, além de saída vetorial SVG; disponível na plataforma e por API.",
   "motivo": "Modelo principal de imagem da Recraft, mas de um laboratório fora da fronteira; secundário."
  },
  {
   "data": "2026-02-18",
   "empresa": "Google",
   "modelo": "Lyria 3",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/gemini-app/lyria-3",
   "impacto": "Modelo de música do Google estreou em beta no app Gemini, criando faixas de 30 segundos com letra, voz e capa a partir de texto ou imagem. Também chegou ao Dream Track do YouTube.",
   "motivo": "Música é mídia secundária na régua do Google; nova geração da família Lyria, sem ser o modelo principal."
  },
  {
   "data": "2026-02-20",
   "empresa": "Alibaba",
   "modelo": "Qwen3-Coder-Next",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "Geração seguinte do modelo de código da série Qwen3, aberta no Model Studio com foco em entender repositórios inteiros, interagir com ferramentas em vários turnos e funcionar bem em agentes de programação. A Alibaba diz que o desempenho chega perto do Qwen3-Coder-Plus.",
   "motivo": "Modelo especializado de código de uma família já registrada; entra como secundário pela regra de variante."
  },
  {
   "data": "2026-02-23",
   "empresa": "Alibaba",
   "modelo": "Qwen3.5-Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Flash ofereceu texto e visão na API com foco em respostas rápidas.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-02-24",
   "empresa": "Notion",
   "modelo": "Notion Custom Agents",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.notion.com/releases/2026-02-24",
   "impacto": "Agentes autônomos que rodam por gatilho ou agenda, trabalham com o contexto do workspace e podem ser compartilhados pelo time; disponíveis nos planos empresariais.",
   "motivo": "Evolução do Notion Agent, marco de 2025, para uma plataforma de agentes autônomos; ferramenta marcante."
  },
  {
   "data": "2026-02-24",
   "empresa": "Inception Labs",
   "modelo": "Mercury 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.inceptionlabs.ai/blog/introducing-mercury-2",
   "impacto": "Primeiro modelo de raciocínio por difusão da Inception, com geração em paralelo a mais de 1.000 tokens por segundo e API compatível com OpenAI.",
   "motivo": "Geração nova da família Mercury, que já era marco com o Mercury Coder Small em 2025."
  },
  {
   "data": "2026-02-24",
   "empresa": "Cognition",
   "modelo": "Devin 2.2",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cognition.com/blog/introducing-devin-2-2",
   "impacto": "O agente ganhou um desktop remoto para executar e testar aplicações com interface gráfica.",
   "motivo": "Versão de um produto já acompanhado, com mudança de capacidade disponível ao público."
  },
  {
   "data": "2026-02-25",
   "empresa": "Perplexity",
   "modelo": "Perplexity Computer",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.perplexity.ai/hub/blog/introducing-perplexity-computer",
   "impacto": "Sistema que reúne busca, raciocínio e execução em um trabalhador digital que opera as mesmas interfaces do usuário. Disponível inicialmente para assinantes Perplexity Max.",
   "motivo": "Ferramenta marcante que muda o uso da Perplexity, de busca para agente geral."
  },
  {
   "data": "2026-02-26",
   "empresa": "Google",
   "modelo": "Nano Banana 2",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/technology/ai/nano-banana-2",
   "impacto": "Sucessor do Nano Banana, tecnicamente Gemini 3.1 Flash Image. Virou o padrão de imagem no Gemini, Search, Lens e Flow, com texto legível, até 4K e consistência de cinco personagens e 14 objetos.",
   "motivo": "Continuidade da série de imagem Nano Banana, que já era marco em 2025."
  },
  {
   "data": "2026-02-27",
   "empresa": "Google",
   "modelo": "Gemini 3.1 Deep Think",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/gemini-app/gemini-drop-february-2026/",
   "impacto": "Modo de raciocínio aprofundado da geração 3.1, voltado a ciência e engenharia e disponível para assinantes Google AI Ultra. Complementa o Gemini 3.1 Pro.",
   "motivo": "Variante de raciocínio da família Gemini 3.1, com acesso por assinatura; secundária."
  },
  {
   "data": "2026-03-03",
   "empresa": "Alibaba",
   "modelo": "Qwen-Image-2.0-Pro",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Pro reuniu geração e edição por texto em um só modelo. A API registra o identificador datado já em março.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2026-03-03",
   "empresa": "OpenAI",
   "modelo": "GPT-5.3 Instant",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/gpt-5-3-instant/",
   "impacto": "Atualização do modelo padrão do ChatGPT, com menos recusas desnecessárias e respostas mais diretas. Chegou a todos os usuários e à API como gpt-5.3-chat-latest.",
   "motivo": "Atualização do nível Instant, usado no dia a dia, sem mudar o topo da comparação; entra como secundário pela regra de snapshot."
  },
  {
   "data": "2026-03-03",
   "empresa": "Google",
   "modelo": "Gemini 3.1 Flash-Lite",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-flash-lite",
   "impacto": "Nível econômico da série Gemini 3.1 chegou em prévia ao AI Studio e ao Vertex AI, com foco em alto volume, baixa latência e custo de US$ 0,25 por milhão de tokens de entrada.",
   "motivo": "Variante Lite de uma família já registrada; secundária pela regra de níveis."
  },
  {
   "data": "2026-03-04",
   "empresa": "Microsoft",
   "modelo": "Phi-4-Reasoning-Vision-15B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/microsoft/Phi-4-reasoning-vision-15B",
   "impacto": "Modelo aberto multimodal de 15B que combina o Phi-4-Reasoning com o codificador SigLIP-2 e alterna raciocínio estendido e resposta direta. Pesos MIT no Hugging Face, com foco em matemática visual, documentos e uso de computador.",
   "motivo": "Continuidade da linha Phi-4 em variante especializada de visão; modelo aberto relevante, portanto secundário."
  },
  {
   "data": "2026-03-04",
   "empresa": "Google",
   "modelo": "Cinematic Video Overviews do NotebookLM",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/notebooklm/generate-your-own-cinematic-video-overviews-in-notebooklm/",
   "impacto": "O NotebookLM passou a gerar vídeos animados em vez de só slides narrados, combinando Gemini 3 como diretor criativo, Nano Banana Pro e Veo 3. Estreou em inglês para assinantes Google AI Ultra.",
   "motivo": "Evolução de uma ferramenta já registrada em 2025 (os Video Overviews), com formato de mídia novo."
  },
  {
   "data": "2026-03-04",
   "empresa": "MiniMax",
   "modelo": "MiniMax Music 2.5+",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.minimax.io/news/minimax-music-25-2",
   "impacto": "O gerador passou a compor faixas instrumentais completas, com controle de estilo e estrutura musical.",
   "motivo": "Atualização com mudança de capacidade documentada."
  },
  {
   "data": "2026-03-05",
   "empresa": "OpenAI",
   "modelo": "ChatGPT for Excel",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/chatgpt-for-excel/",
   "impacto": "Suplemento beta que leva o ChatGPT para dentro do Excel, criando e atualizando modelos, fórmulas e análises nas células. Depois ganhou versão para Google Sheets.",
   "motivo": "Novo cliente de planilha de uma ferramenta já registrada, em beta público por assinatura."
  },
  {
   "data": "2026-03-05",
   "empresa": "Amazon",
   "modelo": "Amazon Connect Health",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-connect-health-agentic-ai-healthcare/?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "Serviço de agentes para atendimento em saúde. Entre os recursos iniciais, a documentação clínica transforma o diálogo da consulta em notas.",
   "motivo": "Produto especializado com disponibilidade comercial em duas regiões da AWS."
  },
  {
   "data": "2026-03-05",
   "empresa": "Allen AI",
   "modelo": "OLMo Hybrid",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/olmo-hybrid",
   "impacto": "Modelo de 7 bilhões de parâmetros que combina atenção transformer e RNNs lineares, alcançando a precisão do Olmo 3 7B com 49% menos tokens de treino; pesos e receita abertos.",
   "motivo": "Variante arquitetural da família Olmo, não uma nova geração principal; secundária."
  },
  {
   "data": "2026-03-05",
   "empresa": "Lightricks",
   "modelo": "LTX-2.3",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/Lightricks/ltx-video",
   "impacto": "Refinamento do LTX-2 com vídeo mais nítido, retrato nativo e áudio mais limpo, acompanhado do app local LTX Desktop; pesos abertos.",
   "motivo": "Atualização de uma família já registrada; secundária."
  },
  {
   "data": "2026-03-06",
   "empresa": "OpenAI",
   "modelo": "Codex Security",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/codex-security-now-in-research-preview",
   "impacto": "Agente de segurança do Codex que analisa repositórios, valida vulnerabilidades e propõe correções. Estreou em prévia de pesquisa para os planos ChatGPT Pro, Business, Enterprise e Edu.",
   "motivo": "Ferramenta especializada em prévia pública por assinatura, distinta do modelo de código já registrado."
  },
  {
   "data": "2026-03-09",
   "empresa": "JetBrains",
   "modelo": "JetBrains Air",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://blog.jetbrains.com/air/2026/03/air-launches-as-public-preview-a-new-wave-of-dev-tooling-built-on-26-years-of-experience/",
   "impacto": "Ambiente de desenvolvimento agêntico que orquestra vários agentes em paralelo, com suporte a Codex, Claude Agent, Gemini CLI e Junie; lançado em prévia pública para macOS.",
   "motivo": "Ferramenta marcante e novo produto da JetBrains, continuidade da aposta em agentes que começou com o Junie."
  },
  {
   "data": "2026-03-09",
   "empresa": "Runway",
   "modelo": "Runway Characters",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://runway.com/news/introducing-runway-characters",
   "impacto": "API de agentes de vídeo em tempo real que transforma uma única imagem em um personagem conversacional, com voz, expressões e ações, a 24 fps.",
   "motivo": "Ferramenta marcante que abre uma categoria nova de agentes de vídeo para a Runway."
  },
  {
   "data": "2026-03-09",
   "empresa": "JetBrains",
   "modelo": "Junie CLI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.jetbrains.com/junie/2026/03/junie-cli-the-llm-agnostic-coding-agent-is-now-in-beta/",
   "impacto": "Transforma o Junie em um agente de terminal independente de IDE, com BYOK, suporte a vários modelos, MCP e migração de Claude Code e Codex; beta pública.",
   "motivo": "Cliente novo de uma ferramenta que já está na régua, em beta público; secundário."
  },
  {
   "data": "2026-03-10",
   "empresa": "Hume AI",
   "modelo": "TADA",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://www.hume.ai/blog/opensource-tada",
   "impacto": "Primeiro modelo de fala de código aberto da Hume, com alinhamento texto-áudio que reduz alucinações e permite geração em tempo real; código e pesos disponíveis.",
   "motivo": "Primeiro modelo aberto de TTS da empresa e um 'primeiro claro' do critério."
  },
  {
   "data": "2026-03-11",
   "empresa": "NVIDIA",
   "modelo": "Nemotron 3 Super",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://developer.nvidia.com/blog/introducing-nemotron-3-super-an-open-hybrid-mamba-transformer-moe-for-agentic-reasoning/",
   "impacto": "Modelo aberto de 120B parâmetros totais e 12B ativos, com arquitetura híbrida Mamba-Transformer, contexto de 1 milhão de tokens e pesos, dados e receitas publicados.",
   "motivo": "Nível intermediário da geração Nemotron 3, que já é marco; modelo aberto grande de laboratório relevante."
  },
  {
   "data": "2026-03-11",
   "empresa": "Meituan",
   "modelo": "LongCat-Flash-Omni-2603",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://longcat.chat/platform/docs/ChangeLog.html",
   "impacto": "A revisão multimodal chegou ao chat e à API, com interação por voz e compreensão de vídeo em tempo real.",
   "motivo": "Atualização com mudança de capacidade documentada."
  },
  {
   "data": "2026-03-11",
   "empresa": "Reka",
   "modelo": "Reka Edge",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://reka.ai/news",
   "impacto": "Modelo visão-linguagem de 7 bilhões de parâmetros para uso em borda, com entrada de imagem, vídeo e texto e pesos abertos para implantação local.",
   "motivo": "Modelo aberto de borda; a série Flash, principal da Reka, não teve nova geração em 2026."
  },
  {
   "data": "2026-03-13",
   "empresa": "Replit",
   "modelo": "Replit Agent 4",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://docs.replit.com/updates/2026/03/13/changelog",
   "impacto": "Nova versão do agente da Replit, com canvas de design, modo de planejamento, agentes em paralelo e criação de apps web, mobile e dashboards a partir de linguagem natural.",
   "motivo": "Versão nova de um agente que já estava na régua como secundário (Agent v2 e Agent 3)."
  },
  {
   "data": "2026-03-15",
   "empresa": "Zhipu AI",
   "modelo": "GLM-5-Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "Versão do GLM-5 otimizada para o cenário OpenClaw, com chamada de ferramentas e Skills, divisão de tarefas em vários passos e coordenação entre agentes.",
   "motivo": "Variante Turbo de uma família já registrada; secundária pela regra de versão."
  },
  {
   "data": "2026-03-16",
   "empresa": "NVIDIA",
   "modelo": "Isaac GR00T N1.7",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://nvidianews.nvidia.com/news/nvidia-expands-open-model-families-to-power-the-next-wave-of-agentic-physical-and-healthcare-ai",
   "impacto": "Atualização do modelo de visão, linguagem e ação para humanoides, com novo backbone Cosmos-Reason2 e licença comercial. Liberado em acesso antecipado com pesos e código.",
   "motivo": "Continuidade da série principal de robótica GR00T, já marco em 2025."
  },
  {
   "data": "2026-03-16",
   "empresa": "NVIDIA",
   "modelo": "Nemotron 3 Nano 4B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-4B-BF16",
   "impacto": "Versão compacta de 4B da família Nemotron 3, para execução local em Jetson, GeForce RTX e DGX Spark, com contexto de 262 mil tokens e raciocínio configurável.",
   "motivo": "Variante de tamanho do Nemotron 3 Nano, já registrado; secundária pela regra de níveis."
  },
  {
   "data": "2026-03-16",
   "empresa": "Mistral",
   "modelo": "Leanstral",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/leanstral/",
   "impacto": "Primeiro agente de código aberto da Mistral para Lean 4, com 6 bilhões de parâmetros ativos, pesos Apache 2.0, endpoint gratuito e modo agente no Vibe.",
   "motivo": "Modelo especializado para provas formais; a versão 1.5 já está na régua como secundária."
  },
  {
   "data": "2026-03-17",
   "empresa": "Midjourney",
   "modelo": "Midjourney V8",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version",
   "impacto": "Nova geração do modelo de imagem da Midjourney, cerca de cinco vezes mais rápida que a V7, com resolução nativa 2K e mais detalhe; lançada em alfa para assinantes.",
   "motivo": "Continuidade da V7, marco de 2025."
  },
  {
   "data": "2026-03-17",
   "empresa": "OpenAI",
   "modelo": "GPT-5.4 mini e nano",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "Dois níveis econômicos da família GPT-5.4: o mini leva a capacidade do GPT-5.4 a cargas de alto volume, com busca de ferramentas e computer use; o nano é otimizado para tarefas simples e baratas. Ambos suportam compactação nativa de contexto.",
   "motivo": "Níveis mini e nano de uma família já registrada; secundários pela regra de tamanhos e variantes."
  },
  {
   "data": "2026-03-18",
   "empresa": "Google",
   "modelo": "Stitch (vibe design)",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design",
   "impacto": "O Stitch virou um canvas de design nativo de IA, com canvas infinito, agente de design, edição por voz, DESIGN.md para levar o sistema de design entre ferramentas e exportação para AI Studio e Antigravity.",
   "motivo": "Versão nova de uma ferramenta já registrada, com mudança concreta de uso."
  },
  {
   "data": "2026-03-18",
   "empresa": "Google",
   "modelo": "Google AI Studio Build full-stack",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/full-stack-vibe-coding-google-ai-studio/",
   "impacto": "O Build do AI Studio ganhou o agente do Antigravity com backend Firebase, banco Firestore e autenticação, permitindo criar e publicar apps full-stack e até apps Android a partir de um prompt.",
   "motivo": "Versão nova de uma ferramenta já registrada em 2025, com mudança concreta de uso."
  },
  {
   "data": "2026-03-18",
   "empresa": "Xiaomi",
   "modelo": "MiMo-V2-Omni",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/xiaomi",
   "impacto": "Modelo omniagente com codificadores de imagem, vídeo e áudio no mesmo backbone, contexto de 256K e foco em percepção e ação.",
   "motivo": "Variante omni especializada dentro da família MiMo; secundária pela regra de versão."
  },
  {
   "data": "2026-03-18",
   "empresa": "Xiaomi",
   "modelo": "MiMo-V2-TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://mimo.xiaomi.com/mimo-v2-tts",
   "impacto": "A API de síntese de voz gera fala e canto no mesmo modelo, com instruções sobre a interpretação vocal.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2026-03-18",
   "empresa": "Perplexity",
   "modelo": "Comet para iPhone",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.perplexity.ai/hub/blog/meet-comet-for-ios",
   "impacto": "Versão do navegador Comet para iPhone, com o assistente e a busca da Perplexity integrados; lançada para iOS 18 ou superior.",
   "motivo": "Cliente novo de uma ferramenta que já está na régua; secundário."
  },
  {
   "data": "2026-03-19",
   "empresa": "Adobe",
   "modelo": "Firefly custom models",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.adobe.com/en/publish/2026/03/19/adobe-firefly-expands-video-image-creation-with-new-ai-capabilities-custom-models",
   "impacto": "A beta pública permitiu treinar um modelo com imagens próprias para reproduzir personagens e estilos no Firefly.",
   "motivo": "Ferramenta em beta pública."
  },
  {
   "data": "2026-03-22",
   "empresa": "Baidu",
   "modelo": "DuMate",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://baike.baidu.com/en/item/DuMate/1948191",
   "impacto": "Agente de uso geral da Baidu, lançado em março e aberto a todos os usuários, que opera arquivos, planilhas, apresentações e o navegador para entregar tarefas completas.",
   "motivo": "Ferramenta que muda a forma de executar a tarefa, na mesma linha do Xinxiang, que entrou como marco em 2025."
  },
  {
   "data": "2026-03-23",
   "empresa": "Luma",
   "modelo": "Uni-1",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://lumalabs.ai/news/uni-1-1-api",
   "impacto": "Primeiro modelo de imagem da Luma, que combina raciocínio e geração no mesmo modelo e liderou o ranking de preferência humana na Image Arena; acesso pela Luma e pela API.",
   "motivo": "Primeiro modelo de imagem da empresa e resultado de fronteira; 'primeiro claro' do critério."
  },
  {
   "data": "2026-03-23",
   "empresa": "Mistral",
   "modelo": "Voxtral TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/voxtral-tts/",
   "impacto": "Primeiro modelo de síntese de fala da Mistral, com 4 bilhões de parâmetros, vozes multilíngues e clonagem a partir de referência curta; API e pesos com licença não comercial.",
   "motivo": "Mídia de voz, não o produto principal da Mistral; secundário pelo critério."
  },
  {
   "data": "2026-03-24",
   "empresa": "Allen AI",
   "modelo": "MolmoWeb",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/molmoweb",
   "impacto": "Agente aberto para automatizar tarefas na web, com modelos de 4B e 8B construídos sobre o Molmo e pesos, dados e código publicados.",
   "motivo": "Modelo/agente especializado em navegação, uma extensão da família Molmo; secundário."
  },
  {
   "data": "2026-03-25",
   "empresa": "Meituan",
   "modelo": "LongCat-Next",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/meituan",
   "impacto": "Modelo nativo multimodal que trata texto, visão e áudio no mesmo objetivo autorregressivo, com tokenizadores discretos para entender e gerar. Cerca de 3B ativos e pesos MIT.",
   "motivo": "Variante multimodal especializada dentro da família LongCat; secundária pela regra de versão."
  },
  {
   "data": "2026-03-26",
   "empresa": "Google",
   "modelo": "Gemini 3.1 Flash Live",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-flash-live",
   "impacto": "Modelo de voz em tempo real entrou em prévia na Live API e passou a alimentar Gemini Live e Search Live, com mais precisão, menor latência e melhor compreensão de tom.",
   "motivo": "Modelo de áudio da família Gemini; mídia secundária na régua."
  },
  {
   "data": "2026-03-26",
   "empresa": "Alibaba",
   "modelo": "Qwen3.5-Omni-Plus",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Plus interpreta texto, imagem, áudio e vídeo e gera respostas em texto ou voz. A API oferece interação em tempo real.",
   "motivo": "Evolução da linha omni, que responde em texto; variante especializada dentro da família Qwen."
  },
  {
   "data": "2026-03-26",
   "empresa": "Suno",
   "modelo": "v5.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://suno.com/release-notes/introducing-v5-5-voices-custom-models-and-my-taste",
   "impacto": "O modelo musical passou a usar a voz do usuário e a aprender preferências e estilos de suas gravações.",
   "motivo": "Versão de um produto já acompanhado, com mudança de capacidade disponível ao público."
  },
  {
   "data": "2026-03-26",
   "empresa": "Cohere",
   "modelo": "Cohere Transcribe",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/transcribe",
   "impacto": "Primeiro modelo de reconhecimento de fala da Cohere, com 14 idiomas, pesos Apache 2.0 e acesso pela API de transcrição.",
   "motivo": "Primeiro modelo de áudio da empresa, mas mídia secundária em relação à linha principal de linguagem; secundário."
  },
  {
   "data": "2026-03-30",
   "empresa": "Meituan",
   "modelo": "LongCat-AudioDiT",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/meituan",
   "impacto": "TTS por difusão não autorregressiva no espaço latente da forma de onda, com clonagem zero-shot. Versões de 1B e 3,5B, com pesos MIT.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-03-31",
   "empresa": "Google",
   "modelo": "Veo 3.1 Lite",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "Versão mais barata do Veo 3.1 chegou em prévia à API para geração de vídeo em alto volume e iteração rápida.",
   "motivo": "Nível Lite de uma família de vídeo já registrada; secundário."
  },
  {
   "data": "2026-04-01",
   "empresa": "Alibaba",
   "modelo": "Qwen3.6-Plus",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Plus da geração 3.6 trouxe programação com ferramentas e interpretação visual à API.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-04-01",
   "empresa": "Alibaba",
   "modelo": "Wan2.7-Image",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-wan2-7-redefining-personalized-and?_p_lc=1",
   "impacto": "O gerador aceita instruções e imagens de referência para compor e editar imagens em sequência.",
   "motivo": "Modelo de imagem fora da linha principal do laboratório."
  },
  {
   "data": "2026-04-01",
   "empresa": "Arcee AI",
   "modelo": "Trinity-Large-Thinking",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.arcee.ai/blog/trinity-large-thinking",
   "impacto": "Variante de raciocínio do Trinity Large, com cadeia de pensamento e treino agêntico, publicada com pesos abertos e disponível por API e OpenRouter.",
   "motivo": "Variante de um modelo que já é marco; secundária pelo critério."
  },
  {
   "data": "2026-04-02",
   "empresa": "Cursor",
   "modelo": "Cursor 3",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://cursor.com/blog/cursor-3",
   "impacto": "Reformulação do Cursor como um espaço unificado para trabalhar com agentes, com vários agentes em paralelo, handoff entre local e nuvem e revisão de mudanças até o PR.",
   "motivo": "Ferramenta marcante que muda o jeito de trabalhar do usuário; nova geração do produto principal."
  },
  {
   "data": "2026-04-02",
   "empresa": "Zhipu AI",
   "modelo": "GLM-5V-Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "Modelo multimodal para programação visual, com leitura de telas, entendimento de geometria e ferramentas de captura e leitura de páginas.",
   "motivo": "Variante visual e Turbo da família GLM-5; secundária por ser especializada."
  },
  {
   "data": "2026-04-03",
   "empresa": "Alibaba",
   "modelo": "Wan2.7",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "A geração 2.7 do Wan passou a aceitar texto, imagem e referências mistas de imagem e vídeo, com edição por instruções e clonagem de timbre. É a nova geração da família de vídeo da Alibaba.",
   "motivo": "Nova geração de uma família de mídia de referência, como Wan2.1 e Wan2.2 em 2025."
  },
  {
   "data": "2026-04-07",
   "empresa": "Allen AI",
   "modelo": "WildDet3D",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/wilddet3d",
   "impacto": "Modelo aberto de detecção 3D em mundo aberto a partir de uma única imagem, voltado a robótica e percepção espacial.",
   "motivo": "Modelo especializado de visão 3D; secundário pelo critério."
  },
  {
   "data": "2026-04-07",
   "empresa": "Cognition",
   "modelo": "SWE-1.6",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cognition.com/blog/swe-1-6",
   "impacto": "A Cognition abriu o modelo de programação a todos no Windsurf, depois da prévia restrita de março.",
   "motivo": "Versão de um produto já acompanhado, com mudança de capacidade disponível ao público."
  },
  {
   "data": "2026-04-08",
   "empresa": "Google",
   "modelo": "Notebooks no Gemini",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/gemini-app/notebooks-gemini-notebooklm",
   "impacto": "O app Gemini ganhou cadernos que sincronizam com o NotebookLM, organizando chats, arquivos e instruções por projeto. Começou nos planos pagos e chegou aos gratuitos.",
   "motivo": "Novo cliente e integração de uma ferramenta já registrada, em beta público."
  },
  {
   "data": "2026-04-09",
   "empresa": "LG AI Research",
   "modelo": "EXAONE 4.5",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.lgresearch.ai/blog/view?seq=641",
   "impacto": "Primeiro modelo visão-linguagem aberto da LG, com 33 bilhões de parâmetros, codificador visual próprio e foco em documentos, STEM e contexto coreano.",
   "motivo": "Primeiro VLM da empresa e novo patamar da família EXAONE, que já era marco em 2025."
  },
  {
   "data": "2026-04-10",
   "empresa": "MiniMax",
   "modelo": "Music-2.6",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.minimax.io/news/music-26",
   "impacto": "Adicionou o modo Cover, que recria uma música mantendo a melodia, reforçou o grave e reduziu a latência do primeiro pacote para menos de 20 segundos. A beta global ficou 14 dias aberta.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-04-13",
   "empresa": "Shengshu",
   "modelo": "Vidu Q3 Reference-to-Video",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.prnewswire.com/news-releases/shengshu-launches-vidu-q3-reference-to-video-with-expanded-visual-and-audio-capabilities-302740489.html",
   "impacto": "A geração por referências passou a combinar informações visuais e sonoras para manter personagens e vozes entre cenas.",
   "motivo": "Atualização com mudança de capacidade documentada."
  },
  {
   "data": "2026-04-14",
   "empresa": "Google",
   "modelo": "Gemini Robotics-ER 1.6",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://deepmind.google/blog/gemini-robotics-er-1-6/",
   "impacto": "Atualização do modelo de raciocínio robótico, com leitura de instrumentos, raciocínio multi-câmera e detecção de sucesso. Liberado na API e no AI Studio.",
   "motivo": "Continuidade da linha Robotics-ER, já secundária em 2025."
  },
  {
   "data": "2026-04-14",
   "empresa": "Anthropic",
   "modelo": "Claude Code desktop redesenhado",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://claude.com/resources/articles/claude-code-desktop-redesign",
   "impacto": "O app desktop do Claude Code foi reconstruído para orquestrar sessões em paralelo, com barra lateral de sessões, terminal e editor integrados, visualizador de diffs mais rápido e preview de HTML e PDF. Ficou disponível a todos os planos pagos.",
   "motivo": "Versão nova de um cliente já registrado (o app desktop de 2025), com mudança concreta de uso."
  },
  {
   "data": "2026-04-14",
   "empresa": "Alibaba",
   "modelo": "Qwen3.6-Max-Preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "A prévia pública abriu a parte textual do Max para experimentar programação e execução de tarefas com agentes.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-04-14",
   "empresa": "Midjourney",
   "modelo": "Midjourney V8.1",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version",
   "impacto": "Versão do gerador de imagens da série V8 que ofereceu geração em resolução HD e passou a ser a padrão em junho.",
   "motivo": "Versão de um produto já acompanhado, com mudança de capacidade disponível ao público."
  },
  {
   "data": "2026-04-15",
   "empresa": "Google",
   "modelo": "Gemini 3.1 Flash TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-flash-tts",
   "impacto": "Modelo de síntese de fala com tags de áudio para controlar estilo, ritmo e emoção, em prévia na API, no Vertex AI e no Google Vids.",
   "motivo": "Modelo de voz especializado da família Gemini; secundário pela regra de mídia."
  },
  {
   "data": "2026-04-15",
   "empresa": "Google",
   "modelo": "Gemini para Mac",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/gemini-app/gemini-app-now-on-mac-os",
   "impacto": "App nativo do Gemini para macOS, com atalho Option+Space e compartilhamento de janela. Gratuito para todos os usuários em macOS 15 ou superior.",
   "motivo": "Novo cliente desktop de um produto já registrado."
  },
  {
   "data": "2026-04-15",
   "empresa": "Baidu",
   "modelo": "ERNIE-Image",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://ernie.baidu.com/research/posts/ernie-image/",
   "impacto": "Novo modelo de geração de imagens da linha ERNIE, apresentado pela Baidu em abril de 2026.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-04-16",
   "empresa": "Physical Intelligence",
   "modelo": "π0.7",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://www.pi.website/blog/pi07",
   "impacto": "Modelo de visão-linguagem-ação de 5 bilhões de parâmetros com condicionamento multimodal, que mostra generalização composicional e transfere tarefas entre robôs.",
   "motivo": "Geração nova da família π0, marco de 2025."
  },
  {
   "data": "2026-04-16",
   "empresa": "Alibaba",
   "modelo": "Qwen3.6-Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O Model Studio abriu o nível Flash da geração multimodal 3.6.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-04-16",
   "empresa": "Perplexity",
   "modelo": "Personal Computer",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.perplexity.ai/hub/blog/personal-computer-is-here",
   "impacto": "Expansão do Computer para o Mac, capaz de operar arquivos locais, apps nativos e a web; rollout para assinantes Max.",
   "motivo": "Versão/cliente novo do Computer, secundária pelo critério."
  },
  {
   "data": "2026-04-17",
   "empresa": "Anthropic",
   "modelo": "Claude Design",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/claude-design-anthropic-labs",
   "impacto": "Produto do Anthropic Labs para criar designs, protótipos, slides e peças visuais em conversa, com exportação para Canva, PDF, PPTX e HTML. Ficou em prévia de pesquisa para planos Pro, Max, Team e Enterprise.",
   "motivo": "Ferramenta de criação visual em beta por assinatura, distinta dos modelos Claude."
  },
  {
   "data": "2026-04-17",
   "empresa": "Alibaba",
   "modelo": "Qwen3.6",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "A Alibaba abriu os pesos do Qwen3.6 em 35B-A3B e 27B, com visão nativa, atenção linear híbrida e melhora em código agêntico e inteligência espacial.",
   "motivo": "Versão aberta da família Qwen3.6, cujo Max já está na régua; entra como secundária por ser variante de tamanho."
  },
  {
   "data": "2026-04-20",
   "empresa": "Meituan",
   "modelo": "LongCat-2.0-Preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://longcat.chat/platform/docs/ChangeLog.html",
   "impacto": "A prévia da segunda geração abriu para testes na plataforma antes da edição estável de junho.",
   "motivo": "Prévia pública de uma nova geração, anterior à versão estável."
  },
  {
   "data": "2026-04-21",
   "empresa": "Google",
   "modelo": "Deep Research agent (04-2026)",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "Novas versões do agente de pesquisa profunda da API Gemini, com planejamento colaborativo, visualizações, integração com servidores MCP e File Search. São duas variantes: uma rápida, para streaming, e uma max, para relatórios completos.",
   "motivo": "Versão nova de um agente já registrado em dezembro de 2025."
  },
  {
   "data": "2026-04-22",
   "empresa": "OpenAI",
   "modelo": "Workspace agents",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-workspace-agents-in-chatgpt/",
   "impacto": "Times de ChatGPT Business, Enterprise e Edu passaram a criar agentes compartilhados que rodam na nuvem, no ChatGPT e no Slack, com permissões, memória e agendamento.",
   "motivo": "Evolução dos GPTs para agentes de equipe; ferramenta nova, mas sem mudar o topo dos modelos."
  },
  {
   "data": "2026-04-22",
   "empresa": "Essential AI",
   "modelo": "Rnj-1.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/EssentialAI/rnj-1.5-instruct",
   "impacto": "Atualização do Rnj-1 com contexto ampliado de 32 mil para 160 mil tokens, atenção local intercalada e ganhos em código e tarefas agênticas; pesos Apache 2.0.",
   "motivo": "Atualização da família Rnj-1, marco de 2025, sem nova geração; secundária."
  },
  {
   "data": "2026-04-23",
   "empresa": "InclusionAI",
   "modelo": "Ling-2.6",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://opper.ai/model-releases/inclusionai",
   "impacto": "A série 2.6 chegou em versões 1T e flash, com 262K de contexto e foco em custo por tarefa. Os pesos são abertos sob MIT.",
   "motivo": "Versão principal da família Ling, que já é acompanhada na régua."
  },
  {
   "data": "2026-04-23",
   "empresa": "xAI",
   "modelo": "Grok Voice 1.0",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-voice-think-fast-1",
   "impacto": "Modelo de voz para agentes, com conversa em tempo real, mais de 25 idiomas e chamadas de ferramentas em fluxos de atendimento. Liberado pela API da xAI.",
   "motivo": "Oferta especializada de voz com acesso público por API, como o Grok Voice Agent API em 2025."
  },
  {
   "data": "2026-04-23",
   "empresa": "Xiaomi",
   "modelo": "MiMo-V2.5-TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/xiaomi",
   "impacto": "Família de três modelos de fala: vozes prontas, criação de voz por descrição e clonagem, com instruções de estilo e tags de áudio.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-04-27",
   "empresa": "Lovable",
   "modelo": "Lovable para iOS e Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lovable.dev/blog/lovable-mobile-app",
   "impacto": "Aplicativo móvel da Lovable para criar e editar apps por conversa no iPhone e no Android.",
   "motivo": "Cliente novo de uma ferramenta que já está na régua; secundário."
  },
  {
   "data": "2026-04-28",
   "empresa": "Amazon",
   "modelo": "Amazon Quick",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.aboutamazon.com/news/aws/amazon-quick-desktop-ai-assistant",
   "impacto": "Assistente de trabalho da AWS ganhou app desktop, planos gratuitos e pagos sem conta AWS, criação de documentos e imagens e agentes que seguem trabalhando com o laptop fechado. Substitui a linha Quick Suite.",
   "motivo": "Continuidade do Quick Suite, que era marco em 2025, com novo acesso público e novo modo de uso no desktop."
  },
  {
   "data": "2026-04-28",
   "empresa": "IBM",
   "modelo": "IBM Bob",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://newsroom.ibm.com/2026-04-28-introducing-ibm-bob-ai-development-partner-that-takes-enterprises-from-ai-assisted-coding-to-production-ready-software?_bhlid=91aa897f7da11eaa001632a6932a2e597ce1a6fa",
   "impacto": "A IBM abriu comercialmente seu agente de desenvolvimento, que acompanha tarefas de planejamento, programação, testes e modernização de software.",
   "motivo": "Agente de desenvolvimento com fluxo próprio que passou do piloto à disponibilidade mundial."
  },
  {
   "data": "2026-04-28",
   "empresa": "Mistral",
   "modelo": "Mistral Medium 3.5",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5/",
   "impacto": "Novo modelo principal da Mistral, denso de 128 bilhões de parâmetros e pesos abertos sob licença MIT modificada, com contexto de 256 mil tokens e foco em código agêntico. Virou o padrão do Vibe e do Le Chat.",
   "motivo": "Versão principal nova de uma família que já era marco em 2025 (Mistral Medium 3); a release note da Mistral registra o modelo em 28/04, e o blog de 22/05 anunciou os agentes remotos no Vibe."
  },
  {
   "data": "2026-04-28",
   "empresa": "Alibaba",
   "modelo": "HappyHorse 1.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/blog/alibaba-rolls-out-happyhorse-1-0-in-limited-beta_603068/",
   "impacto": "O gerador de vídeo passou a atender usuários do aplicativo Qwen, além de criadores no site e na API.",
   "motivo": "Modelo de vídeo fora da linha principal do laboratório."
  },
  {
   "data": "2026-04-28",
   "empresa": "Poolside",
   "modelo": "Laguna M.1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://poolside.ai/blog/introducing-laguna-xs2-m1",
   "impacto": "Modelo aberto de 225 bilhões de parâmetros totais e 23 bilhões ativos para código agêntico, lançado junto do menor Laguna XS.2, de 33 bilhões.",
   "motivo": "Modelo aberto relevante de um laboratório de coding; secundário pelo critério."
  },
  {
   "data": "2026-04-29",
   "empresa": "IBM",
   "modelo": "Granite Vision 4.1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://research.ibm.com/blog/granite-4-1-ai-foundation-models",
   "impacto": "Modelo visual aberto para interpretar tabelas e gráficos e responder a perguntas sobre documentos.",
   "motivo": "A linha Vision teve entrada própria em 2025 e tem finalidade distinta do modelo de texto."
  },
  {
   "data": "2026-04-29",
   "empresa": "IBM",
   "modelo": "Granite Speech 4.1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://research.ibm.com/blog/granite-4-1-ai-foundation-models",
   "impacto": "Família aberta para transcrição e tradução de fala. Inclui variantes de 2B com transcrição enriquecida e decodificação não autorregressiva.",
   "motivo": "Modelo de fala especializado. As variantes técnicas ficam na mesma linha."
  },
  {
   "data": "2026-04-29",
   "empresa": "StepFun",
   "modelo": "Step Image Edit 2",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/stepfun",
   "impacto": "Editor de imagens de 3,5B parâmetros que gera ou edita em 0,5 a 2 segundos, com texto em chinês e inglês, edições locais e transferência de estilo. Ficou na API até outubro.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-04-29",
   "empresa": "ElevenLabs",
   "modelo": "ElevenMusic",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/introducing-elevenmusic",
   "impacto": "Plataforma de descoberta, remix e criação musical da ElevenLabs, com catálogo de artistas independentes e publicação; lançada com o Eleven Album Vol. 2.",
   "motivo": "App/produto novo de música, distinto do modelo; secundário."
  },
  {
   "data": "2026-04-29",
   "empresa": "Zed",
   "modelo": "Zed 1.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://zed.dev/blog/zed-1-0",
   "impacto": "O editor chegou à versão 1.0 com agentes nativos, agentes em paralelo, ACP e uma oferta para empresas, depois de cinco anos de desenvolvimento.",
   "motivo": "Marco de versão de uma ferramenta que já está na régua; secundário pelo critério."
  },
  {
   "data": "2026-04-29",
   "empresa": "Deepgram",
   "modelo": "Flux Multilingual",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://deepgram.com/blog/deepgram-launches-flux-multilingual-press-release",
   "impacto": "Expansão do Flux para 10 idiomas em um único modelo de reconhecimento conversacional, com detecção e troca de idioma em tempo real.",
   "motivo": "Atualização da família Flux, que era secundária em 2025; sem mudança no topo."
  },
  {
   "data": "2026-04-30",
   "empresa": "Anthropic",
   "modelo": "Claude Security",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://claude.com/changelog/claude-security-public-beta",
   "impacto": "Beta público para qualquer organização Claude Enterprise que varre o código em busca de vulnerabilidades e propõe correções, com página de achados por severidade.",
   "motivo": "Ferramenta de segurança com uso direto por assinatura, distinta dos modelos."
  },
  {
   "data": "2026-05-03",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon Perception",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.tii.ae/news/tii-launches-falcon-perception-new-multimodal-ai-model-helps-machines-see-and-understand-world",
   "impacto": "Modelo multimodal de 600 milhões de parâmetros para segmentação e compreensão densa de imagens, com pesos abertos e foco em robótica e documentos.",
   "motivo": "Modelo multimodal especializado; secundário pelo critério."
  },
  {
   "data": "2026-05-04",
   "empresa": "Cartesia",
   "modelo": "Sonic 3.5",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://docs.cartesia.ai/build-with-cartesia/tts-models/sonic-3-5",
   "impacto": "Nova geração da síntese de fala da Cartesia, com fala mais natural, controle de emoção e 42 idiomas; disponível em 4 de maio.",
   "motivo": "Nova versão principal de uma família que já era marco (Sonic-3)."
  },
  {
   "data": "2026-05-05",
   "empresa": "OpenAI",
   "modelo": "GPT-5.5 Instant",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/gpt-5-5-instant/",
   "impacto": "Substituiu o GPT-5.3 Instant como padrão do ChatGPT, com menos alucinações e mais personalização a partir de conversas e arquivos. Disponível a todos os usuários e na API.",
   "motivo": "Nova versão do nível Instant, sem nova geração principal da série GPT."
  },
  {
   "data": "2026-05-05",
   "empresa": "Allen AI",
   "modelo": "MolmoAct 2",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/molmoact2",
   "impacto": "Segunda geração do modelo de ação e raciocínio para robôs, com pesos, dados e código abertos; roda até 37 vezes mais rápido que o MolmoAct e adiciona controle bimanual.",
   "motivo": "Continuidade do MolmoAct, que era secundário em 2025; modelo especializado de robótica."
  },
  {
   "data": "2026-05-06",
   "empresa": "Alibaba",
   "modelo": "Fun-Music v1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "A API gera canções completas em chinês ou inglês a partir de letras ou de uma descrição.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2026-05-07",
   "empresa": "Anthropic",
   "modelo": "Claude for Excel, PowerPoint e Word",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://claude.com/changelog/claude-for-excel-powerpoint-word-generally-available",
   "impacto": "Os suplementos de Excel, PowerPoint e Word saíram do beta para todos os planos pagos, com o contexto da conversa compartilhado entre os três apps. O Claude for Outlook entrou em beta público na mesma leva.",
   "motivo": "Novos clientes do Claude no Microsoft 365, continuidade do Claude for Excel de 2025."
  },
  {
   "data": "2026-05-07",
   "empresa": "OpenAI",
   "modelo": "GPT-Realtime-2",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "Nova geração do modelo de voz em tempo real, com raciocínio configurável para agentes de fala, acompanhada das variantes Translate, para tradução em streaming, e Whisper, para transcrição. A versão mini e a 2.1 chegaram depois.",
   "motivo": "Nova geração de uma linha de voz já registrada; mídia secundária na régua."
  },
  {
   "data": "2026-05-08",
   "empresa": "InclusionAI",
   "modelo": "Ring-2.6",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://opper.ai/model-releases/inclusionai",
   "impacto": "Modelo de raciocínio de 1 trilhão de parâmetros da família Ring, com 262K de contexto e pesos abertos.",
   "motivo": "Linha de raciocínio paralela à Ling; entra como secundária por não ser o modelo principal da família."
  },
  {
   "data": "2026-05-09",
   "empresa": "Baidu",
   "modelo": "ERNIE 5.1",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://ernie.baidu.com/research/posts/ernie-5.1-0508-release/",
   "impacto": "Derivado do ERNIE 5.0, com cerca de um terço dos parâmetros e metade dos ativos, pós-treinamento agêntico e 4º lugar global no Arena Search. Chegou ao chat da ERNIE e ao AI Studio.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2026-05-19",
   "empresa": "Google",
   "modelo": "Gemini Omni Flash",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni",
   "impacto": "Primeiro modelo da família Omni, que combina texto, imagem, áudio e vídeo para gerar e editar vídeos por conversa. Estreou no app Gemini, Flow, YouTube Shorts e YouTube Create.",
   "motivo": "Nova família multimodal de mídia do Google, com geração de vídeo como primeiro produto."
  },
  {
   "data": "2026-05-19",
   "empresa": "Google",
   "modelo": "Pomelli Agent",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/pomelli-agentic-capabilities/",
   "impacto": "O Pomelli ganhou um agente que monta o Business DNA da marca, gera brand books e sites completos. Depois passou a publicar no Instagram e a enviar criativos para o Google Ads.",
   "motivo": "Novo modo de uso de uma ferramenta já registrada em 2025."
  },
  {
   "data": "2026-05-19",
   "empresa": "Alibaba",
   "modelo": "Qwen3.5-LiveTranslate-Flash-Realtime",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O modelo traduz fala em tempo real para aplicações de interpretação simultânea.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2026-05-20",
   "empresa": "Cohere",
   "modelo": "Command A+",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://cohere.com/blog/command-a-plus",
   "impacto": "Modelo aberto de mistura de especialistas com 218 bilhões de parâmetros totais e 25 bilhões ativos, contexto de 128 mil tokens e entrada de imagem; pesos Apache 2.0 e disponível no Model Vault.",
   "motivo": "Sucessor direto da família Command A, que era marco em 2025, e novo modelo principal da Cohere."
  },
  {
   "data": "2026-05-20",
   "empresa": "Stability AI",
   "modelo": "Stable Audio 3.0",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/meet-stable-audio-3-the-model-family-built-for-artistic-experimentation-with-open-weight-models",
   "impacto": "Terceira geração da família de áudio da Stability, com modelos de pesos abertos treinados em dados licenciados e geração de músicas de até seis minutos. Small e Medium estão no Hugging Face; Large sai por API.",
   "motivo": "Mídia de áudio que não é o produto principal da empresa; a geração anterior, Stable Audio 2.5, entrou como secundária."
  },
  {
   "data": "2026-05-21",
   "empresa": "Runway",
   "modelo": "Aleph 2.0",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://runway.com/news/introducing-aleph-2-and-edit-studio",
   "impacto": "Atualização do modelo de edição de vídeo da Runway, com edições localizadas em clipes de até 30 s em 1080p, controle por frame de referência e aplicação em várias tomadas. Disponível nos planos pagos.",
   "motivo": "Continuidade do Aleph, marco de 2025, e nova versão principal da família de edição."
  },
  {
   "data": "2026-05-21",
   "empresa": "Meituan",
   "modelo": "LongCat-Video-Avatar 1.5",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/meituan",
   "impacto": "Atualização do modelo aberto de vídeo com avatar da Meituan, que gera vídeos de personagens falantes a partir de áudio, com suporte a um e vários falantes. Pesos MIT.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-05-21",
   "empresa": "Runway",
   "modelo": "Edit Studio",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://runway.com/news/introducing-aleph-2-and-edit-studio",
   "impacto": "Novo app de edição da Runway construído em torno do Aleph 2.0, para pré-visualizar a edição como imagem antes de renderizar e aplicar mudanças em várias tomadas.",
   "motivo": "Produto novo em torno de um modelo que já é marco; ferramenta secundária."
  },
  {
   "data": "2026-05-26",
   "empresa": "ElevenLabs",
   "modelo": "Music v2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://elevenlabs.io/blog/introducing-music-v2",
   "impacto": "Nova geração do modelo de música da ElevenLabs, com vocais e arranjos melhores, inpainting por seção e composição completa; disponível na ElevenMusic, na API e na ElevenCreative.",
   "motivo": "Continuidade do Eleven Music, marco de 2025."
  },
  {
   "data": "2026-05-27",
   "empresa": "Sourcegraph",
   "modelo": "Amp, Rebuilt",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://ampcode.com/news/drop-the-neo",
   "impacto": "Reconstrução do Amp, lançada como Amp Neo e aberta a todos, com novo CLI, agentes em paralelo e foco em ambientes remotos e orbes.",
   "motivo": "Nova geração de uma ferramenta que já era marco em 2025; marco pela continuidade."
  },
  {
   "data": "2026-05-28",
   "empresa": "Mistral",
   "modelo": "Vibe",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/vibe-agent/",
   "impacto": "Transformou o Le Chat no Vibe, um agente único com modo Trabalho (web e celular) e modo Código (agentes remotos), além de extensão para VS Code e CLI atualizada. Disponível nos planos free, Pro, Team e Enterprise.",
   "motivo": "Ferramenta marcante: unifica assistente e agente de código e muda o uso do produto; continuidade do Vibe CLI, marco de 2025."
  },
  {
   "data": "2026-05-28",
   "empresa": "ElevenLabs",
   "modelo": "Dubbing v2",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/introducing-dubbing-v2",
   "impacto": "Nova geração do modelo de dublagem da ElevenLabs, que condiciona na performance original para preservar tom, ritmo e emoção em mais de 90 idiomas.",
   "motivo": "Modelo de áudio especializado, não o principal da empresa; secundário."
  },
  {
   "data": "2026-05-29",
   "empresa": "MiniMax",
   "modelo": "MiniMax Code",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://ai-deck.app/blog/minimax-code",
   "impacto": "O MiniMax Agent virou MiniMax Code, um agente de programação para terminal e desktop, com subagentes, MCP, plugins e navegador integrado. A parte de terminal foi aberta em MIT em setembro.",
   "motivo": "Ferramenta nova de um laboratório que já tem trilha na régua; entra como secundária por ser um cliente/agente derivado do MiniMax Agent."
  },
  {
   "data": "2026-05-29",
   "empresa": "StepFun",
   "modelo": "Step 3.7 Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/stepfun",
   "impacto": "Modelo de 198B totais e 11B ativos com visão nativa, contexto de 256K e três níveis de raciocínio; pesos Apache 2.0.",
   "motivo": "Variante Flash da família Step 3, já registrada; secundária pela regra de versão."
  },
  {
   "data": "2026-06-01",
   "empresa": "NVIDIA",
   "modelo": "Cosmos 3",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Cosmos-3-the-Open-Frontier-Foundation-Model-for-Physical-AI/default.aspx",
   "impacto": "Terceira geração dos modelos de mundo abertos da NVIDIA, unindo raciocínio visual, geração de vídeo, áudio e ações em uma só arquitetura. Disponível em versões Nano e Super.",
   "motivo": "Nova geração da família Cosmos, que inaugurou a linha de modelos de mundo da empresa."
  },
  {
   "data": "2026-06-02",
   "empresa": "Microsoft",
   "modelo": "MAI-Image-2.5",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://microsoft.ai/news/building-a-hillclimbing-machine-launching-seven-new-mai-models",
   "impacto": "Nova geração do gerador de imagens da Microsoft, com edição imagem-a-imagem e variante Flash. Entrou no Foundry e passou a alimentar Bing, PowerPoint e OneDrive.",
   "motivo": "Versão da família de imagem MAI já registrada; o nível Pro saiu depois como linha própria."
  },
  {
   "data": "2026-06-02",
   "empresa": "Microsoft",
   "modelo": "MAI-Voice-2",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://microsoft.ai/news/mai-voice-2",
   "impacto": "Modelo de voz com 15 idiomas, controle de emoção e clonagem a partir de uma amostra curta. Disponível no Foundry e integrado ao VS Code e ao Dynamics 365.",
   "motivo": "Nova geração da família de voz MAI; secundário pela regra de mídia."
  },
  {
   "data": "2026-06-02",
   "empresa": "Cognition",
   "modelo": "Devin Desktop",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cognition.com/blog/introducing-devin-desktop?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "Aplicativo que reúne a IDE Windsurf e sessões do Devin local e na nuvem.",
   "motivo": "Novo cliente de uma ferramenta já acompanhada."
  },
  {
   "data": "2026-06-03",
   "empresa": "Ideogram",
   "modelo": "Ideogram 4.0",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://ideogram.ai/news/ideogram-4.0/",
   "impacto": "Novo modelo de imagem da Ideogram, com pesos abertos e licença comercial, focado em design, texto multilíngue e layout; fecha a lacuna para os modelos abertos.",
   "motivo": "Continuidade do Ideogram 3.0, marco de 2025, e nova geração principal."
  },
  {
   "data": "2026-06-03",
   "empresa": "Moonshot AI",
   "modelo": "Kimi Work",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.kimi.com/en/products/kimi-work",
   "impacto": "Agente de desktop para trabalho de conhecimento, em macOS e Windows, que usa arquivos locais, dirige o navegador pela extensão Kimi e executa tarefas agendadas em segundo plano. Roda sobre o K2.6 e pode orquestrar até 300 subagentes via Agent Swarm; a Moonshot o mantém em beta público.",
   "motivo": "Ferramenta em beta público, na mesma linha do Claude Science e do DeepSeek Harness Desktop; entra como secundária pela regra de ferramenta em beta."
  },
  {
   "data": "2026-06-03",
   "empresa": "All Hands AI",
   "modelo": "Agent Canvas",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/OpenHands/docs/issues/657",
   "impacto": "Beta pública do Agent Canvas, o novo workspace visual local do OpenHands, com agentes em paralelo, automações e conexão a Claude Code, Codex e outros harnesses via ACP.",
   "motivo": "Evolução do OpenHands CLI em um cliente visual; ferramenta em beta público, secundária pelo critério."
  },
  {
   "data": "2026-06-04",
   "empresa": "NVIDIA",
   "modelo": "Nemotron 3.5 ASR",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b",
   "impacto": "Modelo aberto de transcrição em streaming com 40 locales, detecção de idioma, pontuação e timestamps. Pesos de 600 milhões de parâmetros no Hugging Face.",
   "motivo": "Modelo especializado de fala, mídia secundária na régua."
  },
  {
   "data": "2026-06-06",
   "empresa": "Moonshot AI",
   "modelo": "Kimi Code",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://marktechpost.com/2026/06/06/moonshot-ai-releases-kimi-code-cli-a-terminal-ai-coding-agent-built-in-typescript-for-next-gen-agents",
   "impacto": "Agente de programação para o terminal, aberto em MIT e escrito em TypeScript, com subagentes, MCP, modo de planejamento e hooks. É a nova geração do kimi-cli, agora com subagentes e configuração de MCP por conversa.",
   "motivo": "Ferramenta marcante: agente de terminal aberto, com uso direto e uma reformulação que muda o fluxo de trabalho; entra como marco pela regra de ferramenta."
  },
  {
   "data": "2026-06-08",
   "empresa": "Apple",
   "modelo": "Apple Foundation Models 3",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models",
   "impacto": "Terceira geração da família AFM, com modelos no dispositivo (Core e Core Advanced, de 3B e 20B esparsos) e na Private Cloud Compute (Cloud e Cloud Pro), além do novo Siri.",
   "motivo": "Terceira geração do modelo principal da Apple, continuidade do AFM de 2025."
  },
  {
   "data": "2026-06-08",
   "empresa": "Apple",
   "modelo": "ADM 3 Cloud",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models",
   "impacto": "Modelo de imagem da terceira geração, que gera e edita imagens e Genmoji na Private Cloud Compute, com adaptadores para recursos do sistema.",
   "motivo": "Modelo de imagem de uma família cujo foco é linguagem; secundário pelo critério."
  },
  {
   "data": "2026-06-09",
   "empresa": "Luma",
   "modelo": "Ray3.2",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://lumalabs.ai/news/introducing-ray-3-2",
   "impacto": "Atualização do Ray3 com controle quadro a quadro, HDR/EXR e superfície completa via API, para edição e geração em pipelines profissionais.",
   "motivo": "Versão principal nova de uma família que já era marco (Ray3)."
  },
  {
   "data": "2026-06-09",
   "empresa": "Zhipu AI",
   "modelo": "SCAIL-2",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/z-ai",
   "impacto": "Modelo aberto de animação de personagens que unifica animação controlada e substituição de personagem em um único framework de geração de vídeo. Sucede o SCAIL-Preview e teve inferência com múltiplas referências adicionada em 13 de junho; pesos MIT.",
   "motivo": "Nova geração da linha de vídeo da Zhipu, que substituiu o CogVideoX; mídia fora da linha principal de linguagem."
  },
  {
   "data": "2026-06-09",
   "empresa": "Cohere",
   "modelo": "North Mini Code",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/north-mini-code",
   "impacto": "Primeiro modelo de código da Cohere, um MoE de 30 bilhões de parâmetros totais e 3 bilhões ativos, com 256K de contexto e pesos Apache 2.0.",
   "motivo": "Modelo especializado em código de um laboratório cuja linha principal é a Command; secundário."
  },
  {
   "data": "2026-06-11",
   "empresa": "iFlytek",
   "modelo": "Spark X2-VL",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://baike.baidu.com/en/item/Spark/8119011",
   "impacto": "Modelo multimodal da linha Spark X2, apresentado como a versão visual do flagship para entender imagens junto com texto.",
   "motivo": "Variante multimodal especializada da família X2; secundária por ser derivada do modelo principal."
  },
  {
   "data": "2026-06-11",
   "empresa": "Perplexity",
   "modelo": "Deep Research no Computer",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.perplexity.ai/hub/blog/deep-research-now-in-computer",
   "impacto": "Integração do Deep Research ao Computer, que transforma a pesquisa em relatórios, dashboards e apresentações dentro do mesmo fluxo; disponível a todos.",
   "motivo": "Atualização de uma ferramenta que já é marco (Deep Research), sem nova geração do modelo."
  },
  {
   "data": "2026-06-15",
   "empresa": "Amazon",
   "modelo": "Agentes SRE personalizados no AWS DevOps Agent",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2026/06/aws-devops-agent-custom-agents/",
   "impacto": "Equipes passaram a criar agentes para rotinas de confiabilidade e conectá-los ao agente de operações da AWS.",
   "motivo": "Recurso de produto que permite delegar novos fluxos de trabalho."
  },
  {
   "data": "2026-06-16",
   "empresa": "Microsoft",
   "modelo": "Copilot Cowork",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.microsoft.com/en-us/copilot/blog/2026/06/16/copilot-cowork-is-now-generally-available/",
   "impacto": "Modo do Copilot que executa tarefas longas de ponta a ponta na nuvem, com escolha de modelos, plugins e cobrança por uso. Ficou disponível mundialmente para clientes Microsoft 365 Copilot.",
   "motivo": "Novo modo de trabalho agêntico no Copilot, comparável ao Cowork da Anthropic e ao Codex da OpenAI."
  },
  {
   "data": "2026-06-16",
   "empresa": "Alibaba",
   "modelo": "HappyHorse 1.1",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "A nova versão da API gera vídeo por texto, imagem inicial ou referências visuais.",
   "motivo": "Atualização com mudança de capacidade documentada."
  },
  {
   "data": "2026-06-16",
   "empresa": "Luma",
   "modelo": "Luma Skills",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lumalabs.ai/news/luma-skills",
   "impacto": "Fluxos de trabalho repetíveis dentro do Luma Agents, que transformam um resultado aprovado em um método reaplicável a novos assets.",
   "motivo": "Ferramenta nova de um produto que já está na régua; secundária."
  },
  {
   "data": "2026-06-17",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot app",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.github.com/changelog/2026-06-17-github-copilot-app-generally-available/",
   "impacto": "App desktop para macOS, Windows e Linux que coordena sessões paralelas de agentes em repositórios, com revisão de diffs, terminal e pull requests. Depois abriu a todos os planos.",
   "motivo": "Novo cliente de uma ferramenta já registrada, como o app do Codex em 2026."
  },
  {
   "data": "2026-06-17",
   "empresa": "Amazon",
   "modelo": "AgentCore harness",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-agentcore-harness-generally-available/",
   "impacto": "O Bedrock AgentCore ganhou um harness gerenciado que monta o loop do agente, executa ferramentas, guarda estado e isola sessões a partir de uma definição em configuração.",
   "motivo": "Ferramenta de agentes em disponibilidade geral, distinta dos modelos; entra como secundária."
  },
  {
   "data": "2026-06-17",
   "empresa": "Amazon",
   "modelo": "Threat modeling no AWS Security Agent",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2026/06/aws-security-agent-threat-modeling/",
   "impacto": "A prévia pública passou a gerar modelos de ameaças a partir de documentos de arquitetura ou código. A função passou a integrar o AWS Continuum.",
   "motivo": "Recurso com resultado próprio e uso direto em prévia pública."
  },
  {
   "data": "2026-06-17",
   "empresa": "Amazon",
   "modelo": "Agentes autônomos no Amazon Quick",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-quick/",
   "impacto": "Usuários passaram a definir tarefas recorrentes em linguagem natural e a escolher quais ações exigem aprovação.",
   "motivo": "Novo modo de execução contínua da ferramenta de trabalho."
  },
  {
   "data": "2026-06-17",
   "empresa": "Kuaishou",
   "modelo": "Kling 3.0 Turbo",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/kuaishou",
   "impacto": "Versão Turbo da série 3.0, mais rápida e barata, lançada junto com melhorias de edição no Kling 3.0 Omni.",
   "motivo": "Variante Turbo de uma família já registrada; secundária pela regra de versão."
  },
  {
   "data": "2026-06-17",
   "empresa": "Allen AI",
   "modelo": "MolmoMotion",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/molmo-motion",
   "impacto": "Modelo aberto de 4 bilhões de parâmetros que prevê trajetórias 3D de objetos a partir de alguns segundos de vídeo e uma instrução em linguagem natural; pesos publicados.",
   "motivo": "Modelo especializado de robótica e visão, como o MolmoAct em 2025; secundário."
  },
  {
   "data": "2026-06-23",
   "empresa": "ByteDance",
   "modelo": "Seed 2.1",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://seed.bytedance.com/en/blog/seed2-1-officially-released-advancing-ai-productivity",
   "impacto": "Sucessora da Seed 2.0, com foco em produtividade agêntica: coding de ponta a ponta, uso de computador e entendimento de vídeo. Disponível no Doubao e no Volcano Engine.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2026-06-23",
   "empresa": "Anthropic",
   "modelo": "Claude Tag",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/introducing-claude-tag",
   "impacto": "Claude passou a atuar como membro de equipe no Slack, com identidade compartilhada, memória dos canais e tarefas assíncronas agendadas. Beta para clientes Enterprise e Team.",
   "motivo": "Novo canal de trabalho do agente em beta público por assinatura, como o Claude Code no Slack em 2025."
  },
  {
   "data": "2026-06-30",
   "empresa": "Meituan",
   "modelo": "LongCat-2.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/meituan",
   "impacto": "Modelo de 1,6 trilhão de parâmetros totais e 48B ativos, com contexto de 1M, LongCat Sparse Attention e treinamento em superpods de ASIC. Pesos MIT e API no mesmo dia.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2026-07-06",
   "empresa": "Kyutai",
   "modelo": "MIRA",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://mira-wm.com/blog-post/",
   "impacto": "World model interativo multijogador que simula partidas 2v2 de Rocket League a 20 fps, com quatro jogadores controlando o mesmo mundo gerado em tempo real.",
   "motivo": "Primeira família de world model interativo do laboratório, um tipo novo no portfólio."
  },
  {
   "data": "2026-07-07",
   "empresa": "Cohere",
   "modelo": "Cohere Transcribe Arabic",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/transcribe-arabic",
   "impacto": "Variante do Transcribe especializada em árabe, com 2 bilhões de parâmetros, suporte a dialetos regionais e pesos Apache 2.0.",
   "motivo": "Variante especializada de um modelo de áudio já registrado; secundária."
  },
  {
   "data": "2026-07-08",
   "empresa": "ByteDance",
   "modelo": "Seedream 5.0",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://seed.bytedance.com/en/blog/beyond-generation-it-understands-design-introducing-seedream-5-0-pro",
   "impacto": "A geração 5.0 do Seedream chegou com uma versão Lite em fevereiro e a Pro em julho, com layouts complexos, texto denso e edição em camadas. A Pro foi lançada no Dreamina e na API do Volcano Ark.",
   "motivo": "Mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-07-09",
   "empresa": "Cartesia",
   "modelo": "Ink-2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://www.cartesia.ai/blog/ink-2",
   "impacto": "Primeiro modelo de reconhecimento de fala da Cartesia, em streaming e com detecção de turno, voltado a agentes de voz; chegou ao topo de rankings de STT para agentes.",
   "motivo": "Primeiro de um tipo e nova família da empresa; marco pelo critério."
  },
  {
   "data": "2026-07-09",
   "empresa": "OpenAI",
   "modelo": "ChatGPT desktop com navegador embutido",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://techcrunch.com/2026/07/09/openai-is-shutting-down-atlas-but-its-ai-browser-ambitions-are-still-growing",
   "impacto": "O app desktop do ChatGPT ganhou um navegador embutido que abre sites, faz login, baixa arquivos e deixa o agente trabalhando, além de um navegador em nuvem para tarefas longas. Assumiu as funções do Atlas, aposentado em 09/08/2026, junto com a extensão do Chrome.",
   "motivo": "Novo cliente de navegador do ChatGPT, substituto de uma ferramenta já registrada."
  },
  {
   "data": "2026-07-09",
   "empresa": "Pika",
   "modelo": "Pika 2.5",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://pika.art/apps/pika-2-5",
   "impacto": "Atualização do gerador de vídeo da Pika com visuais mais nítidos, movimento de câmera e física melhores; disponível no app.",
   "motivo": "Continuidade de uma série que já era secundária (Pika 2.1/2.2)."
  },
  {
   "data": "2026-07-10",
   "empresa": "Kyutai",
   "modelo": "MuScriptor",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/blog/2026-07-10-muscriptor/",
   "impacto": "Modelo aberto para transcrição automática de múltiplos instrumentos, com código e pesos publicados.",
   "motivo": "Modelo de áudio especializado; secundário pelo critério."
  },
  {
   "data": "2026-07-14",
   "empresa": "Alibaba",
   "modelo": "Qwen-Audio-3.0",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "A versão Plus da síntese melhora a pronúncia de dialetos e o controle de emoção, ritmo e intensidade.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2026-07-21",
   "empresa": "Alibaba",
   "modelo": "Qwen3.7-Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Flash melhorou o reconhecimento de objetos, a compreensão espacial e o uso de ferramentas em tarefas visuais.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-07-23",
   "empresa": "Runway",
   "modelo": "Runway Media Router",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://runway.com/news/company-news/introducing-runway-media-router",
   "impacto": "Roteador que escolhe automaticamente o melhor modelo de vídeo, imagem ou áudio para cada pedido, segundo metas de custo, latência e qualidade.",
   "motivo": "Ferramenta de plataforma, não um modelo; secundária pelo critério."
  },
  {
   "data": "2026-07-24",
   "empresa": "AMD",
   "modelo": "Instella-MoE",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://rocm.blogs.amd.com/artificial-intelligence/instella-moe/README.html",
   "impacto": "Modelo de mistura de especialistas com 16 bilhões de parâmetros totais e 2,8 bilhões ativos, treinado do zero em GPUs Instinct e publicado com pesos, dados e código de todas as etapas.",
   "motivo": "Geração nova da família Instella, marco de 2025, e novo modelo principal aberto da AMD."
  },
  {
   "data": "2026-07-24",
   "empresa": "Midjourney",
   "modelo": "Midjourney V8.2",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version",
   "impacto": "Atualização da V8 com foco em estética, qualidade e personalização, além de 2K nativo; virou o modelo padrão.",
   "motivo": "Snapshot da geração V8; secundário."
  },
  {
   "data": "2026-07-24",
   "empresa": "Swiss AI Initiative",
   "modelo": "Apertus 1.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/blog/swiss-ai/apertus-v15-release-notes",
   "impacto": "Atualização dos modelos de 8B e 70B que adiciona entrada de imagens e áudio, modo de raciocínio e contexto de 262 mil tokens, com pesos e dados abertos.",
   "motivo": "Atualização da geração Apertus 1.0, marco de 2025; secundária."
  },
  {
   "data": "2026-07-28",
   "empresa": "OpenAI",
   "modelo": "GPT-Transcribe",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "Novos modelos de transcrição da OpenAI: o GPT-Transcribe para arquivos e transcritos finais de turnos, e o GPT-Live-Transcribe para streaming de baixa latência. Aceitam contexto livre, palavras-chave e vários idiomas esperados, e substituem os modelos gpt-4o-transcribe, descontinuados em 2027.",
   "motivo": "Modelo especializado de fala, mídia secundária na régua."
  },
  {
   "data": "2026-07-29",
   "empresa": "Replit",
   "modelo": "Replit Design",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://replit.com/blog/introducing-replit-design?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "Sucessor do Canvas, com geração de interfaces e materiais gráficos por agentes no mesmo projeto.",
   "motivo": "Versão de um produto já acompanhado, com mudança de capacidade disponível ao público."
  },
  {
   "data": "2026-07-31",
   "empresa": "LG AI Research",
   "modelo": "K-EXAONE 2.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.lgresearch.ai/news/view?seq=678",
   "impacto": "Modelo de 750 bilhões de parâmetros, o maior já desenvolvido na Coreia, publicado com pesos abertos sob Apache 2.0 e avaliado em 24 benchmarks.",
   "motivo": "Continuidade do K-EXAONE, marco de 2025, e nova geração do modelo soberano coreano."
  },
  {
   "data": "2026-08-03",
   "empresa": "NVIDIA",
   "modelo": "NemotronLabs VoiceChat 11B",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/nvidia/NVIDIA-NemotronLabs-VoiceChat-11B",
   "impacto": "Modelo aberto de 11B que conversa em tempo real e chama ferramentas durante a fala, com latência de cerca de 450 ms. Pesos no Hugging Face sob OpenMDW.",
   "motivo": "Primeiro modelo aberto full-duplex com chamada de ferramentas, um primeiro claro em áudio."
  },
  {
   "data": "2026-08-04",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX 3 Video",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://bfl.ai/blog/flux-3-video",
   "impacto": "Primeira liberação geral das capacidades de geração de vídeo do FLUX 3, com clipes de até 20 segundos em HD, áudio nativo e acesso pela API da BFL.",
   "motivo": "Geração nova de uma família de mídia de referência; o vídeo é uma capacidade nova do FLUX 3."
  },
  {
   "data": "2026-08-06",
   "empresa": "Alibaba",
   "modelo": "Wan3.0",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "Modelo tudo-em-um que reúne referência, edição, replicação e condução de vídeo, com entrada de quatro modalidades, clipes de até 30 segundos e áudio sincronizado. A Alibaba o descreve como a nova geração da família Wan.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2026-08-06",
   "empresa": "Upstage",
   "modelo": "Solar Pro 4",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://console.upstage.ai/docs/models/history",
   "impacto": "Novo modelo principal da Upstage, com contexto de 512 mil tokens, até 128 mil tokens de saída e foco em trabalho agêntico, documentos e código em inglês, coreano e japonês.",
   "motivo": "Versão principal nova da série Solar, que já é marco; continuidade da linha em 2026."
  },
  {
   "data": "2026-08-11",
   "empresa": "Luma",
   "modelo": "Luma Scenes",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lumalabs.ai/news/introducing-luma-scenes",
   "impacto": "Editor de vídeo por storyboard que gera keyframes editáveis com o Uni-1 e só renderiza depois da aprovação de cada cena.",
   "motivo": "Ferramenta em torno de modelos já registrados; secundária."
  },
  {
   "data": "2026-08-11",
   "empresa": "Lightricks",
   "modelo": "LTX-2.5",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/Lightricks/ltx-video",
   "impacto": "Atualização do LTX-2 com geração multi-shot, áudio sincronizado e foco em world models para treino de robótica; pesos abertos.",
   "motivo": "Snapshot de uma família já registrada; secundário."
  },
  {
   "data": "2026-08-12",
   "empresa": "Alibaba",
   "modelo": "Qwen3.8-2.4T-A95B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "Versão aberta do Qwen3.8, com 2,4 trilhões de parâmetros totais e 95 bilhões ativos, contexto de 1 milhão de tokens e resultados de topo em ciência, código e uso de computador.",
   "motivo": "Modelo aberto de fronteira de um laboratório relevante, com escala de 2,4 trilhões de parâmetros; história diferente da versão Max fechada."
  },
  {
   "data": "2026-08-12",
   "empresa": "Deepgram",
   "modelo": "Flux TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://deepgram.com/blog/text-to-speech-comes-of-age-deepgram-launches-conversation-native-speech",
   "impacto": "Primeiro modelo de síntese de fala da Deepgram, integrado à família Flux para agentes de voz; disponível com uso gratuito até 12 de setembro.",
   "motivo": "Mídia de voz, não o produto principal de transcrição da empresa; secundário."
  },
  {
   "data": "2026-08-13",
   "empresa": "Suno",
   "modelo": "Studio 2.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://suno.com/blog/studio-2",
   "impacto": "Versão 2.0 do estúdio da Suno, com MIDI, chat de produção, separação de stems e efeitos; disponível aos usuários do Studio.",
   "motivo": "Versão nova de uma ferramenta que já está na régua; secundária."
  },
  {
   "data": "2026-08-18",
   "empresa": "Stability AI",
   "modelo": "Stable Audio 3.0 para DAW",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/sharing-a-new-way-to-work-with-stable-audio",
   "impacto": "Levou a geração do Stable Audio 3.0 para um plug-in de DAW e ampliou o editor web com variações, múltiplas faixas e extensão de duração. Ambos estão em beta público.",
   "motivo": "Cliente novo de uma ferramenta que já está na régua, em beta público; secundário pelo critério."
  },
  {
   "data": "2026-08-20",
   "empresa": "Alibaba",
   "modelo": "Wan3.0-Video-Prime",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Prime aceita quatro modalidades de referência para gerar clipes de até 30 segundos.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-08-20",
   "empresa": "Adobe",
   "modelo": "Firefly Music Model",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://blog.adobe.com/en/publish/2026/08/20/adobe-firefly-expands-its-creative-ai-studio-generate-music-speech-and-sound-effects-in-one-place",
   "impacto": "Modelo de música da Adobe que gera faixas originais licenciadas, ajustadas à duração e ao clima do vídeo; disponível no Firefly.",
   "motivo": "Mídia de áudio que não é o produto principal da Adobe; secundária."
  },
  {
   "data": "2026-08-21",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V4-Flash-Vision-Exp",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "Versão experimental do V4-Flash com entrada de imagens, disponível na API como deepseek-v4-flash-vision-exp. Mantém o desempenho de texto do V4-Flash e dá um salto em tarefas de agente que exigem leitura de tela e documentos.",
   "motivo": "Variante experimental de um modelo já registrado, sem mudar o topo da comparação; entra como secundária pela regra de variante."
  },
  {
   "data": "2026-08-25",
   "empresa": "IBM",
   "modelo": "Granite 4.2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://research.ibm.com/blog/introducing-granite-4-2",
   "impacto": "Nova geração da família Granite, em 3B, 8B e 30B, com raciocínio nativo e treinamento por reforço em ambientes de código e terminal. Pesos Apache 2.0 no Hugging Face.",
   "motivo": "Nova versão principal da série Granite, que já é marco na régua."
  },
  {
   "data": "2026-08-26",
   "empresa": "Google",
   "modelo": "Gemini 3.5 Transcribe",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5-transcribe/",
   "impacto": "Modelos de transcrição em tempo real e de áudio gravado, com mais de 85 idiomas, diarização, timestamps e correção de disfluências. Prévia pública na API e no AI Studio.",
   "motivo": "Modelo de áudio especializado, sem mudar o topo dos modelos de linguagem."
  },
  {
   "data": "2026-08-26",
   "empresa": "Anthropic",
   "modelo": "Claude in Chrome",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://claude.com/changelog/claude-in-chrome-generally-available",
   "impacto": "A extensão saiu do beta e passou a todos os planos pagos, com o Claude executando ações sozinho no navegador mediante um classificador de segurança por ação. Ganhou painel lateral e continuidade de sessão entre desktop, mobile e web.",
   "motivo": "Abertura geral de uma ferramenta já registrada em beta em 2025."
  },
  {
   "data": "2026-08-27",
   "empresa": "Cartesia",
   "modelo": "Sonic 3.6",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.cartesia.ai/changelog/2026",
   "impacto": "Atualização do Sonic 3.5 com expressividade e naturalidade multilíngue melhores em 44 idiomas; disponível em 27 de agosto.",
   "motivo": "Snapshot de uma família já registrada; secundário."
  },
  {
   "data": "2026-08-28",
   "empresa": "Alibaba",
   "modelo": "Qwen-MT-Image-2.0",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O serviço traduz o texto da imagem preservando a disposição e a tipografia. Aceita 55 idiomas de origem.",
   "motivo": "Modelo de imagem fora da linha principal do laboratório."
  },
  {
   "data": "2026-08-30",
   "empresa": "OpenClaw",
   "modelo": "OpenClaw 2.0",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://docs.openclaw.ai/releases/2026.8.1",
   "impacto": "Reconstrução completa do OpenClaw, com nova interface web, onboarding, memória e continuidade de sessão, apps nativos e mudanças em automações, navegador e segurança.",
   "motivo": "Nova geração de uma ferramenta que já era marco em 2025; marco pela continuidade."
  },
  {
   "data": "2026-09-01",
   "empresa": "Amazon",
   "modelo": "Kiro Web",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://kiro.dev/changelog/web/kiro-web-is-now-generally-available",
   "impacto": "Kiro ganhou uma versão web para iniciar, acompanhar e dirigir sessões de programação no navegador, com sessões em nuvem que continuam após fechar o laptop.",
   "motivo": "Novo cliente de uma ferramenta já registrada, como o Kiro CLI em 2025."
  },
  {
   "data": "2026-09-01",
   "empresa": "Meta",
   "modelo": "Muse Voice Transcribe",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://research.meta.ai/blog/introducing-muse-voice-transcribe",
   "impacto": "Primeiro modelo de percepção de áudio em tempo real da Meta Superintelligence Labs, com transcrição em streaming, diarização de mais de 20 falantes e detecção de fim de fala. Disponível na Meta Model API.",
   "motivo": "Modelo especializado de fala, mídia secundária na régua."
  },
  {
   "data": "2026-09-02",
   "empresa": "Alibaba",
   "modelo": "Qwen3.8-Max-0902",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "A revisão melhorou a leitura de gráficos e documentos e a coordenação de ferramentas em projetos de programação longos.",
   "motivo": "Atualização com mudança de capacidade documentada."
  },
  {
   "data": "2026-09-07",
   "empresa": "iFlytek",
   "modelo": "Spark X2.5",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://en.tmtpost.com/news/8122532",
   "impacto": "Base de 293 bilhões de parâmetros com foco em coding e agentes, treinada em computação doméstica. A versão 4B e a 1.7B para dispositivos foram abertas em 1º de setembro.",
   "motivo": "Nova versão principal da série Spark, que já é marco."
  },
  {
   "data": "2026-09-08",
   "empresa": "Meta",
   "modelo": "Muse",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/",
   "impacto": "Agente pessoal da Meta que executa tarefas em apps e sites, com máquina virtual própria, navegador, memória e aprovação antes de ações sensíveis. Estreou nos EUA no app e no WhatsApp.",
   "motivo": "Novo app de agente pessoal, continuidade do Meta AI app que era marco em 2025."
  },
  {
   "data": "2026-09-08",
   "empresa": "OpenAI",
   "modelo": "ChatGPT Images 2.5",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-chatgpt-images-2-5/",
   "impacto": "Nova versão do gerador de imagens do ChatGPT, com edição mais precisa e geração até 50% mais rápida. Chegou a todos os planos e à API como GPT-Image-2.5 Flare e Sunburst.",
   "motivo": "Continuidade da série GPT Image, que é marco; a versão 2.5 é atualização e entra como secundária."
  },
  {
   "data": "2026-09-09",
   "empresa": "Suno",
   "modelo": "v6",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://suno.com/blog/introducing-v6",
   "impacto": "Nova geração dos modelos de música da Suno, com mais qualidade, expressividade e controle, desenvolvida com gravadoras parceiras. Disponível para todos os usuários.",
   "motivo": "Continuidade da série de música que já era marco (v5)."
  },
  {
   "data": "2026-09-09",
   "empresa": "Suno",
   "modelo": "v6-wild",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://help.suno.com/en/articles/13924801",
   "impacto": "Variante experimental para combinar gêneros e explorar interpretações do prompt nos planos Pro e Premier.",
   "motivo": "Variante de primeiro nível da família, com uso e nome próprios."
  },
  {
   "data": "2026-09-10",
   "empresa": "Cognition",
   "modelo": "SWE-2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://cognition.com/blog/swe-2",
   "impacto": "Nova geração do modelo de engenharia de software da Cognition, treinada para trabalho agêntico de longa duração e disponível no Devin Desktop, CLI e web.",
   "motivo": "Continuidade do SWE-1.5, marco de 2025, e novo modelo principal da empresa."
  },
  {
   "data": "2026-09-10",
   "empresa": "Cohere",
   "modelo": "North Small Translate",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/north-small-translate",
   "impacto": "Modelo aberto de tradução automática com 218 bilhões de parâmetros totais e 25 bilhões ativos, mais de 50 idiomas e pesos para uso não comercial.",
   "motivo": "Sucessor do Command A Translate, que era secundário em 2025; continua secundário."
  },
  {
   "data": "2026-09-14",
   "empresa": "Shengshu",
   "modelo": "Vidu Image",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "Modelo de imagem da Vidu que unifica geração por texto, referência e edição, com até 10 imagens de referência e renderização precisa de texto em chinês e inglês. Entrou na API do Alibaba Cloud Model Studio.",
   "motivo": "Mídia de imagem fora da linha principal de vídeo da Shengshu."
  },
  {
   "data": "2026-09-14",
   "empresa": "StackBlitz",
   "modelo": "Bolt Forge",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://support.bolt.new/release-notes",
   "impacto": "Terceiro agente do Bolt, ao lado de Standard e Max, rodando apenas modelos abertos como GLM-5.3, Kimi K3 e DeepSeek V4 Pro, com até 50 vezes mais uso em troca de sessões anonimizadas para treino.",
   "motivo": "Ferramenta em prévia de pesquisa, como o critério trata betas e previews; secundária."
  },
  {
   "data": "2026-09-15",
   "empresa": "Shengshu",
   "modelo": "Vidu S2",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://prnewswire.com/news-releases/shengshu-technology-unveils-vidu-s2-bringing-real-time-interaction-and-editing-to-ai-video-302879976.html",
   "impacto": "Nova linha de vídeo em tempo real com o S2-Avatar, que anima personagens digitais interativos em 720p e aceita novas imagens de referência durante a conversa, e o S2-Editing, que edita um fluxo de vídeo ao vivo. A dupla chegou à web e à API.",
   "motivo": "Primeiro modelo de vídeo interativo em tempo real da Shengshu, um 'primeiro' claro na linha da empresa."
  },
  {
   "data": "2026-09-15",
   "empresa": "StepFun",
   "modelo": "StepAudio 3",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/stepfun",
   "impacto": "Família com cinco modelos (Realtime, ASR, TTS, Gen e Music) para conversa full-duplex, transcrição, síntese, geração de cenas sonoras e música. Todos chegaram à plataforma da StepFun.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-09-16",
   "empresa": "Anthropic",
   "modelo": "Claude Docs e Claude Slides",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://support.claude.com/en/articles/12138966-release-notes",
   "impacto": "O Claude ganhou dois tipos de artefato próprios: Claude Docs, para documentos vivos editáveis com a equipe, e Claude Slides, com ponto de partida próprio para apresentações. Passaram a funcionar em qualquer conversa e em todos os planos, inclusive o gratuito.",
   "motivo": "Continuidade dos artifacts com aplicativos de IA de 2025, agora com produtos próprios de documento e apresentação."
  },
  {
   "data": "2026-09-17",
   "empresa": "Alibaba",
   "modelo": "HappyOyster 1.0",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "Primeira linha de world models da Alibaba, com três variantes (Adventure, Directing e Acting) que geram cenários 3D exploráveis e personagens interativos em tempo real a partir de texto ou imagem. Ficou disponível na API do Model Studio.",
   "motivo": "Tipo novo de produto (world model) fora da linha principal de linguagem; secundário pela regra de mídia especializada."
  },
  {
   "data": "2026-09-17",
   "empresa": "Pika",
   "modelo": "New Pika",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://pika.art/blog/welcome-to-the-new-pika",
   "impacto": "Reformulação da plataforma que reúne vídeo, imagem e som em um só lugar, com mais de 100 modelos e apps criativos.",
   "motivo": "Versão nova de uma ferramenta já na régua; secundária."
  },
  {
   "data": "2026-09-20",
   "empresa": "StepFun",
   "modelo": "Step 5 Preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/stepfun",
   "impacto": "Prévia do flagship de 600B totais e 27B ativos, com contexto de 1M, entrada de texto, imagem e vídeo e pesos abertos em 15 de outubro.",
   "motivo": "Prévia pública do modelo principal; a versão final entra como marco separadamente."
  },
  {
   "data": "2026-09-20",
   "empresa": "Alibaba",
   "modelo": "Qwen-Audio-3.1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O diálogo simultâneo ganhou oito vozes e contexto de até 262 mil tokens.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2026-09-22",
   "empresa": "Google",
   "modelo": "Gemini 3.8 Flash TTS",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-text-to-speech/",
   "impacto": "Síntese de fala com criação de vozes por prompt, mais de 2.000 vozes e controle por script, incluindo diálogo de dois locutores. Chegou à API e ao AI Studio.",
   "motivo": "Nova versão da linha TTS, mídia secundária na régua."
  },
  {
   "data": "2026-09-23",
   "empresa": "Anthropic",
   "modelo": "Claude Code cloud sessions",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://claude.com/changelog/claude-code-cloud-sessions-generally-available",
   "impacto": "As sessões em nuvem do Claude Code, antes Claude Code on the web, saíram da prévia de pesquisa e ficaram disponíveis em geral nos planos Pro, Max e Team, e para Enterprise com assentos premium. Seguem rodando com o laptop fechado e podem ser iniciadas pelo navegador, app mobile, desktop ou com claude --cloud.",
   "motivo": "Versão nova de uma ferramenta já registrada, como o Claude Code on the web em 2025."
  },
  {
   "data": "2026-09-23",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX 3 Action",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/flux-3-action",
   "impacto": "Modelo aberto de 7 bilhões de parâmetros derivado do FLUX 3 para previsão de ações e controle de robôs, com pesos e código publicados e liderança no RoboLab-120.",
   "motivo": "Modelo aberto relevante de um laboratório sem trilha própria em robótica; secundário pelo critério."
  },
  {
   "data": "2026-09-23",
   "empresa": "Recraft",
   "modelo": "Recraft V4.1 Flash",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://www.recraft.ai/docs/recraft-models/recraft-v4-1-flash",
   "impacto": "Variante rápida do V4.1 que gera uma imagem de cerca de 1.000 pixels em 1,5 segundo por US$ 0,007.",
   "motivo": "Variante de velocidade de uma família já registrada; secundária."
  },
  {
   "data": "2026-09-25",
   "empresa": "Meituan",
   "modelo": "LongCat-2.5-Preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://longcat.chat/platform/docs/ChangeLog.html",
   "impacto": "A plataforma disponibilizou a prévia 2.5 antes da versão estável de novembro.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-09-28",
   "empresa": "Manus",
   "modelo": "Manus 2.0",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.manus.im/blog/introducing-manus-2-0",
   "impacto": "Nova arquitetura do agente, com harness Cascade, computador na nuvem, automações por evento e o workspace Manus Studio com editor de vídeo e Game Dev; disponível na web, desktop e mobile.",
   "motivo": "Nova geração de uma ferramenta que já era marco em 2025; muda a arquitetura e o uso do produto."
  },
  {
   "data": "2026-10-01",
   "empresa": "Microsoft",
   "modelo": "MAI Transcribe 2 Streaming",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://microsoft.ai/news/our-first-streaming-transcription-model",
   "impacto": "Primeiro modelo de transcrição em streaming da Microsoft, com transcrições parciais e finais em 60 idiomas e detecção contínua de idioma. Ficou em primeiro lugar de precisão na Artificial Analysis e chegou ao Foundry.",
   "motivo": "Modelo especializado de fala, mídia secundária na régua."
  },
  {
   "data": "2026-10-01",
   "empresa": "Suno",
   "modelo": "Speech",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://suno.com/blog/introducing-speech-beta",
   "impacto": "Primeiro modelo de áudio da Suno que gera voz e música juntos na mesma faixa, para poemas, meditações e narrativas; em beta para a comunidade.",
   "motivo": "Mídia de voz em beta público, fora do produto principal de música; secundária."
  },
  {
   "data": "2026-10-01",
   "empresa": "Earendil",
   "modelo": "Pi 1.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://earendil.com/posts/pi-1-0/?ck_subscriber_id=4129391203",
   "impacto": "A versão estável do agente de terminal trouxe carregamento de ferramentas sob demanda e suporte a outros tipos de modelo.",
   "motivo": "Versão de um produto já acompanhado, com mudança de capacidade disponível ao público."
  },
  {
   "data": "2026-10-02",
   "empresa": "Allen AI",
   "modelo": "AstaBrief 8B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/astabrief",
   "impacto": "Modelo aberto de 8 bilhões de parâmetros que transforma uma pergunta de pesquisa e trechos de literatura em um relatório com citações; pesos e dados publicados.",
   "motivo": "Modelo especializado dentro da família Asta; secundário."
  },
  {
   "data": "2026-10-05",
   "empresa": "Amazon",
   "modelo": "Amazon Nova 2.5 Sonic",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2026/10/amazon-nova-2.5-Sonic",
   "impacto": "Nova versão do modelo de fala para fala da Amazon, com mais raciocínio, melhor uso de ferramentas e menor latência. Disponível no Bedrock em quatro regiões.",
   "motivo": "Atualização da família de voz Nova 2, já registrada; secundária."
  },
  {
   "data": "2026-10-05",
   "empresa": "Cohere",
   "modelo": "North 2",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/introducing-north-2",
   "impacto": "Reformulação da plataforma empresarial da Cohere, com novo harness de agentes, memória, skills, bibliotecas, automações e controles de custo; disponível em nuvem, on-premises e air-gapped.",
   "motivo": "Ferramenta nova de uma empresa cujos modelos já estão na régua; secundária por ser plataforma, não modelo."
  },
  {
   "data": "2026-10-06",
   "empresa": "Google",
   "modelo": "Nano Banana 2.1",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "Atualização do Nano Banana 2 com mais qualidade visual, aderência a prompts e consistência de personagens em várias edições. Disponível na API.",
   "motivo": "Atualização da série de imagem já registrada; secundária."
  },
  {
   "data": "2026-10-06",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon-ASR",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.tii.ae/news/tii-launches-falcon-emirati-alongside-new-arabic-ai-models-speech-and-visual-text",
   "impacto": "Modelo compacto de 1,6 bilhão de parâmetros para transcrição de árabe padrão e dialetos, além de inglês, francês, espanhol e português, com timestamps por palavra.",
   "motivo": "Família de áudio de um laboratório cuja série principal é de linguagem; secundária."
  },
  {
   "data": "2026-10-06",
   "empresa": "Sesame",
   "modelo": "Conversational Speech Model (2026)",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.sesame.com/journal/a-new-form-of-eyewear",
   "impacto": "Atualização do modelo de voz da Sesame, com fala mais expressiva e pronúncia melhor em conversas longas, usada pelos personagens no app para iOS e Android.",
   "motivo": "Atualização do CSM, marco de 2025, sem nova geração aberta; secundária."
  },
  {
   "data": "2026-10-06",
   "empresa": "The Browser Company",
   "modelo": "Dia para Windows",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.diabrowser.com/changelog",
   "impacto": "Versão do navegador Dia para Windows, com Chat, abas, perfis e integrações equivalentes às do Mac; chegou em outubro depois de uma beta curta.",
   "motivo": "Cliente novo de uma ferramenta que já está na régua; secundário."
  },
  {
   "data": "2026-10-07",
   "empresa": "Shengshu",
   "modelo": "Vidu Q4 Preview",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://prnewswire.com/news-releases/vidu-launches-q4-preview-making-flagship-ai-video-creation-accessible-to-everyone-302901266.html",
   "impacto": "Prévia pública do próximo flagship, com até 15 imagens e 3 áudios de referência, saída em 2K ou 4K com 10 bits e preço inicial de US$ 0,014 por segundo.",
   "motivo": "Prévia pública de uma nova geração; entra como secundária até a versão final."
  },
  {
   "data": "2026-10-13",
   "empresa": "Physical Intelligence",
   "modelo": "Pi API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.pi.website/blog/api-beta",
   "impacto": "API em beta para enviar dados, ajustar os modelos de robótica da empresa e rodar inferência hospedada nos próprios robôs.",
   "motivo": "Ferramenta nova de acesso aos modelos, não um modelo; secundária."
  },
  {
   "data": "2026-10-15",
   "empresa": "Kuaishou",
   "modelo": "Kling 4.0",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/kuaishou",
   "impacto": "Nova geração com até 30 segundos em uma única passada, 15 ativos de referência, 10 keyframes e saída HDR de 10 bits. Chegou primeiro ao app do Kling.",
   "motivo": "Nova geração de uma família de mídia de referência."
  },
  {
   "data": "2026-10-15",
   "empresa": "Inception (G42)",
   "modelo": "Jais 3",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/inception42/Jais-3-375B-A23B",
   "impacto": "Frota de seis modelos abertos de 0,9B a 375B parâmetros, treinados sobre a base K2 Horizon, com contexto de 512K e foco em árabe e agentes; inclui o Jais Speech.",
   "motivo": "Geração nova da família Jais, marco de 2025."
  },
  {
   "data": "2026-10-15",
   "empresa": "NVIDIA",
   "modelo": "Nemotron 3.5 Bolt",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blogs.nvidia.com/blog/nemotron-3.5-super-vl/",
   "impacto": "Nova família de modelos de borda, com Bolt 74B-A9B em 24 GB e Bolt E4B em 4 GB, para agentes locais em RTX, Jetson e DGX Spark.",
   "motivo": "Ramo de execução local da geração Nemotron 3.5; variante especializada, portanto secundária."
  },
  {
   "data": "2026-10-15",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX 3 Image Klein",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/flux-3-image-klein",
   "impacto": "Versão compacta de 5,6 bilhões de parâmetros do FLUX 3 Image, com pesos abertos, geração em 4K, edição e até dez imagens de referência; disponível na API e para download.",
   "motivo": "Variante de uma família que já está na régua; secundária."
  },
  {
   "data": "2026-10-16",
   "empresa": "Kyutai",
   "modelo": "REKI",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/blog",
   "impacto": "Modelo visão-linguagem-ação de 2,4 bilhões de parâmetros pré-treinado apenas com dados públicos, com memória do passado recente e pesos abertos.",
   "motivo": "Modelo aberto de robótica; secundário pelo critério."
  },
  {
   "data": "2026-10-19",
   "empresa": "Notion",
   "modelo": "Notion Agents (reconstruído)",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.notion.com/releases/2026-10-19",
   "impacto": "Reconstrução do harness dos agentes, que passaram a rodar por até 24 horas, com computador e navegador próprios, roteador Auto e novo sistema de créditos.",
   "motivo": "Atualização relevante de uma ferramenta que já está na régua; secundária."
  },
  {
   "data": "2026-10-20",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Realtime v1",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://elevenlabs.io/blog/realtime",
   "impacto": "Nova classe de modelos de fala para fala que entrega o agente de voz completo, nos níveis Mini (baixo custo) e Max (tarefas complexas), com mais de 90 idiomas e compatibilidade com a API Realtime da OpenAI.",
   "motivo": "Primeira família de modelos speech-to-speech da ElevenLabs, um tipo novo e de uso direto; marco."
  },
  {
   "data": "2026-10-21",
   "empresa": "IBM",
   "modelo": "Granite Speech 5.0",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/blog/ibm-granite/granite-speech-5",
   "impacto": "Nova geração da família de fala, com modelo de 2B para transcrição e tradução em seis idiomas e Turbo CTC de 470M para transcrição rápida na borda.",
   "motivo": "Atualização da linha de fala Granite, mídia secundária na régua."
  },
  {
   "data": "2026-10-22",
   "empresa": "iFlytek",
   "modelo": "Spark X2.6",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://baike.baidu.com/en/item/Spark/8119011",
   "impacto": "Atualização do X2.5 com MoE de 293B-A30B, contexto de 1M e foco em coding e agentes. O flagship ficou fechado e a variante 4B foi aberta em Apache 2.0.",
   "motivo": "Atualização de um modelo já registrado, sem mudar o topo da comparação."
  },
  {
   "data": "2026-10-22",
   "empresa": "InclusionAI",
   "modelo": "Ling-3.1-flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developer.ant-ling.com/en/docs/models/ling/",
   "impacto": "Versão flash de 560B totais e 25B ativos, com contexto de 1M e foco em tarefas longas de escritório, software e agentes.",
   "motivo": "Variante Flash da família Ling, já registrada; secundária pela regra de versão."
  },
  {
   "data": "2026-10-22",
   "empresa": "Ideogram",
   "modelo": "Ideogram Vector",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://ideogram.ai/features/about/",
   "impacto": "Ferramenta que converte um prompt ou uma imagem em SVG editável, com saída vetorial nativa para design e impressão.",
   "motivo": "Ferramenta nova de uma empresa cujos modelos de imagem já estão na régua; secundária."
  },
  {
   "data": "2026-10-23",
   "empresa": "Deepgram",
   "modelo": "Nova-3 Multilingual",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://developers.deepgram.com/changelog",
   "impacto": "Expansão do Nova-3 para 55 idiomas em um único modelo, com detecção automática e dicas de idioma.",
   "motivo": "Atualização de uma família que já é marco, sem mudar o topo; secundária."
  },
  {
   "data": "2026-10-27",
   "empresa": "Liquid AI",
   "modelo": "LFM3-VL-2B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.liquid.ai/blog/lfm3",
   "impacto": "Modelo visão-linguagem de 1,92 bilhão de parâmetros com entrada de imagens e vídeo, construído sobre o backbone LFM3 e publicado com pesos abertos.",
   "motivo": "Variante multimodal da família LFM3, que já está na régua; secundária."
  },
  {
   "data": "2026-10-27",
   "empresa": "Liquid AI",
   "modelo": "LFM3-Audio-2B",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.liquid.ai/blog/lfm3",
   "impacto": "Modelo de áudio de 2 bilhões de parâmetros que entende, transcreve, traduz e sintetiza fala em 18 idiomas, com codec próprio e pesos abertos.",
   "motivo": "Família de áudio de um laboratório cuja série principal é de linguagem; secundária."
  },
  {
   "data": "2026-10-27",
   "empresa": "Liquid AI",
   "modelo": "LFM3-Omni-2B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.liquid.ai/blog/lfm3",
   "impacto": "Primeiro modelo omni da Liquid, com 2,17 bilhões de parâmetros, que vê, ouve e responde em texto ou fala, unindo visão, áudio e linguagem em um só modelo aberto.",
   "motivo": "Variante omni da família LFM3; secundária pelo critério."
  },
  {
   "data": "2026-10-29",
   "empresa": "Marin",
   "modelo": "Snowball 67B-A2B v0.1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://marin.community/blog/2026/10/29/post-training-in-the-open/",
   "impacto": "Modelo aberto de mistura de especialistas com 67 bilhões de parâmetros totais e 2 bilhões ativos, treinado em 10 trilhões de tokens e pós-treinado com stack, código e dados abertos.",
   "motivo": "Modelo aberto relevante de um laboratório sem trilha de fronteira; secundário."
  },
  {
   "data": "2026-10-29",
   "empresa": "Cartesia",
   "modelo": "Managed Agents",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.cartesia.ai/blog/managed-agents",
   "impacto": "Plataforma gerenciada de agentes de voz que reúne os modelos de fala da Cartesia com orquestração, telefonia e ferramentas.",
   "motivo": "Produto novo de uma empresa cujos modelos já estão na régua; ferramenta secundária."
  },
  {
   "data": "2026-11-02",
   "empresa": "Meituan",
   "modelo": "LongCat-2.5",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://theaiengineering.com/releases/meituan",
   "impacto": "Sucessor do 2.0, também de 1,6T/48B, que adiciona entendimento de imagens e foco em coding agêntico e design. Chegou à API em novembro.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2026-11-02",
   "empresa": "Tencent",
   "modelo": "HunyuanVideo 2.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://ailaunchwatch.com/ai-tools/hunyuan-video-2-open-weights",
   "impacto": "Nova geração do gerador de vídeo aberto da Tencent, com pesos abertos para texto e imagem para vídeo, foco em consistência temporal e aderência ao prompt.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-11-03",
   "empresa": "Amazon",
   "modelo": "Kiro CLI 3.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://kiro.dev/changelog/cli/3-0/",
   "impacto": "Nova versão do agente de terminal do Kiro, com sessões em nuvem, memória, sandbox e modo autônomo. Aposentou a interface Classic e o app desktop do CLI.",
   "motivo": "Versão nova de uma ferramenta já registrada, com mudança operacional concreta."
  },
  {
   "data": "2026-11-04",
   "empresa": "Cognition",
   "modelo": "SWE-2 Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cognition.com/blog/swe-2-flash",
   "impacto": "Variante rápida e barata do SWE-2, construída sobre o Inkling-Small da Thinking Machines, com pesos fechados e uso gratuito no Devin até 30 de novembro.",
   "motivo": "Variante Flash de uma família que já é marco; secundária."
  },
  {
   "data": "2026-11-05",
   "empresa": "Meta",
   "modelo": "Muse Realtime Voice",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://about.fb.com/news/2026/11/introducing-muse-ai-voice-expressive-avatars?trk=public_post_comment-text",
   "impacto": "Usuários do Muse nos Estados Unidos passaram a conversar por voz em tempo real, interromper a fala e escolher vozes no aplicativo.",
   "motivo": "Modelo de fala com estreia pública no produto. O acesso demonstrado no Connect ainda era uma apresentação."
  },
  {
   "data": "2026-11-05",
   "empresa": "Meta",
   "modelo": "Muse Realtime Avatar",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://about.fb.com/news/2026/11/introducing-muse-ai-voice-expressive-avatars?trk=public_post_comment-text",
   "impacto": "O aplicativo Muse passou a gerar um avatar que reage à fala do usuário e sincroniza expressões e gestos com as respostas.",
   "motivo": "Modelo de vídeo com saída própria, distinto do modelo de voz do mesmo lançamento."
  },
  {
   "data": "2026-11-05",
   "empresa": "Baidu",
   "modelo": "ERNIE 5.5 Flash Base",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ernie.baidu.com/release/ernie-5-5-flash-base/",
   "impacto": "A Baidu abriu os pesos do modelo-base ao fim do pré-treinamento. Ele permite adaptar a geração de texto antes do ajuste para conversação.",
   "motivo": "Variante com nome próprio de uma família já registrada."
  },
  {
   "data": "2026-11-09",
   "empresa": "ByteDance",
   "modelo": "Seedream 5.5",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://seed.bytedance.com/en/blog/more-realistic-images-more-stable-editing-across-100-rounds-introducing-seedream-5-5",
   "impacto": "Adicionou preservação em nível de pixel em até 100 rodadas de edição, saída RGBA transparente nativa e melhor renderização de textos pequenos.",
   "motivo": "Mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-11-09",
   "empresa": "LG AI Research",
   "modelo": "K-EXAONE 2.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.lgresearch.ai/news/view?seq=678",
   "impacto": "Atualização do K-EXAONE 2.0 por pós-treinamento, com ganho de mais de 70% em 24 métricas e API gratuita para desenvolvedores.",
   "motivo": "Atualização de um modelo já registrado; secundária."
  },
  {
   "data": "2026-11-10",
   "empresa": "Adobe",
   "modelo": "Firefly AI Assistant",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/2026/11/adobe-firefly-expands",
   "impacto": "Assistente de criação que orquestra as ferramentas da Adobe e modelos de parceiros dentro do Firefly, com modo de planejamento e agentes em segundo plano. Abriu em beta pública no Adobe MAX.",
   "motivo": "Ferramenta em beta público que amplia o Firefly; não é um modelo novo."
  },
  {
   "data": "2026-11-10",
   "empresa": "Adobe",
   "modelo": "Firefly Design",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/2026/11/adobe-firefly-expands",
   "impacto": "Novo espaço de edição de design do Firefly, que reúne ilustração, edição de imagem, animação, 3D e impressão em uma única tela. Beta pública.",
   "motivo": "Novo produto de ferramenta em beta, como o Firefly Boards entrou em 2025."
  },
  {
   "data": "2026-11-10",
   "empresa": "Adobe",
   "modelo": "Firefly Graph",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/2026/11/adobe-firefly-expands",
   "impacto": "Ferramenta para montar fluxos de trabalho repetíveis com os modelos e recursos do Firefly, em beta pública.",
   "motivo": "Ferramenta em beta público; secundária pelo critério."
  },
  {
   "data": "2026-11-10",
   "empresa": "ElevenLabs",
   "modelo": "Scribe v3",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/scribe-v3",
   "impacto": "Terceira geração da transcrição da ElevenLabs, com as variantes padrão e Live (baixa latência) e a variante Medical anunciada no summit; disponível na ElevenAPI e no ElevenAgents.",
   "motivo": "Nova geração de uma família que já era secundária em 2025; continua secundária."
  },
  {
   "data": "2026-11-11",
   "empresa": "Runway",
   "modelo": "Praxis-1",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://runway.com/research/introducing-praxis-1",
   "impacto": "Modelo aberto de 27 bilhões de parâmetros que transforma o pré-treinamento em vídeo da Runway em um world-action model para robôs. Ficou no topo do RoboLab-120 entre os modelos abertos.",
   "motivo": "Primeiro modelo aberto do tipo da Runway e resultado de fronteira em robótica; 'primeiro claro' do critério."
  },
  {
   "data": "2026-11-11",
   "empresa": "Alibaba",
   "modelo": "Qwen Code 1.0 Preview",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/qwen-code/releases/tag/v1.0.0-preview",
   "impacto": "Prévia do Qwen Code 1.0, que reúne as capacidades de agente do Qoder e do Qwen Code para entender, implementar, depurar e testar código. Trouxe pacotes nativos para macOS, Linux e Windows, suporte a vários provedores de modelo e retomada de sessão.",
   "motivo": "Cliente/versão nova de uma ferramenta já registrada, em preview público; secundária pela regra de ferramenta em beta ou preview."
  },
  {
   "data": "2026-11-12",
   "empresa": "Amazon",
   "modelo": "Kiro Mobile",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://kiro.dev/changelog/mobile/kiro-mobile-for-android/",
   "impacto": "App do Kiro para Android que inicia e acompanha sessões em nuvem, revisa diffs e responde ao agente pelo celular. Disponível nos planos pagos.",
   "motivo": "Novo cliente móvel de uma ferramenta já registrada."
  },
  {
   "data": "2026-11-12",
   "empresa": "Anthropic",
   "modelo": "Claude Meetings",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://support.claude.com/en/articles/12138966-release-notes",
   "impacto": "Beta para Team e Enterprise que coloca o Claude como participante visível de chamadas do Google Meet, anotando, respondendo perguntas e montando artefatos como docs, whiteboards e slides durante a reunião.",
   "motivo": "Novo canal de uso do agente em beta público por assinatura."
  },
  {
   "data": "2026-11-13",
   "empresa": "Tencent",
   "modelo": "Hy Realtime",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://startrise.io/models/tencent",
   "impacto": "Modelo de voz em tempo real com chamada de ferramentas, busca na web e canto. Entrou nas chamadas de voz do Yuanbao e no atendimento da Tencent.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-11-13",
   "empresa": "InclusionAI",
   "modelo": "Ling-3.2-flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developer.ant-ling.com/en/docs/models/ling/",
   "impacto": "Versão nativa multimodal de 560B/25B, com entrada de imagem, texto e vídeo, contexto de 1M e foco em visual, 3D e medicina.",
   "motivo": "Variante Flash da família Ling, já registrada; secundária pela regra de versão."
  },
  {
   "data": "2026-11-13",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek ASR",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "A DeepSeek abriu a API de transcrição usada na interação por voz do aplicativo.",
   "motivo": "Modelo especializado de áudio de um laboratório cuja linha principal é de linguagem."
  },
  {
   "data": "2026-11-13",
   "empresa": "Suno",
   "modelo": "Suno Bridge",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://suno.com/blog/introducing-bridge",
   "impacto": "Aplicativo que leva os modelos da Suno para dentro do Ableton Live, gerando instrumentos e vocais alinhados ao tempo e ao tom do projeto; beta no Mac.",
   "motivo": "Cliente novo de uma ferramenta que já está na régua, em beta; secundário."
  },
  {
   "data": "2026-11-15",
   "empresa": "Meituan",
   "modelo": "LongCat-Video-Avatar 1.6",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/meituan",
   "impacto": "Atualização do modelo aberto de vídeo com avatar falante: mantém a base 1.5, acrescenta adaptadores LoRA para tarefas específicas e um checkpoint INT8 opcional, e passa a gerar vídeos com mais de 10 minutos mantendo identidade e qualidade. Pesos MIT no Hugging Face e no ModelScope.",
   "motivo": "Atualização relevante de um item já registrado (1.5), com mudança de capacidade documentada."
  },
  {
   "data": "2026-11-16",
   "empresa": "Alibaba",
   "modelo": "Qwen4-Max",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/token-plan-product-updates",
   "impacto": "O Max estável ficou disponível nos planos pessoais e empresariais após a prévia de novembro.",
   "motivo": "Nova versão principal de uma família acompanhada pela régua."
  },
  {
   "data": "2026-11-17",
   "empresa": "Microsoft",
   "modelo": "Novo Copilot (Home, Code e Autopilot)",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/",
   "impacto": "O Copilot ganhou uma experiência unificada com Home (chat e Cowork), Code para criar apps e Autopilot, agente persistente com identidade própria. Home e Office in Copilot ficaram disponíveis em geral no Ignite.",
   "motivo": "Mudança de produto que reorganiza o Copilot em torno de trabalho delegado e apps, equivalente a uma nova geração da ferramenta."
  },
  {
   "data": "2026-11-17",
   "empresa": "Kuaishou",
   "modelo": "Kling Image 4.0",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://theaiengineering.com/releases/kuaishou",
   "impacto": "Modelo de imagem com um único Transformer para entender e gerar, saída nativa em 2K, 4K e 8K, até 10 referências e 2.000 caracteres de texto por imagem.",
   "motivo": "Mídia de imagem fora da linha principal de vídeo da Kuaishou."
  },
  {
   "data": "2026-11-17",
   "empresa": "Suno",
   "modelo": "Visuals",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://suno.com/blog/introducing-visuals",
   "impacto": "Ferramenta da Suno para criar clipes, capas e vídeos líricos a partir das músicas, com clipes de até 15 segundos; disponível no app.",
   "motivo": "Ferramenta de mídia secundária, ligada ao produto de música."
  },
  {
   "data": "2026-11-17",
   "empresa": "Cartesia",
   "modelo": "ink-preview",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.cartesia.ai/changelog/2026",
   "impacto": "Prévia de um novo modelo de STT em streaming com 44 idiomas, troca de idioma no meio da frase e endpointing semântico.",
   "motivo": "Preview público de uma família já registrada; secundário."
  },
  {
   "data": "2026-11-18",
   "empresa": "Inception Labs",
   "modelo": "Mercury 2.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.inceptionlabs.ai/blog/introducing-mercury-2-5",
   "impacto": "Atualização do Mercury 2 com 40% mais inteligência, 260K de contexto e cerca de 1.100 tokens por segundo, mantendo o custo baixo; disponível na API, Baseten e OpenRouter.",
   "motivo": "Atualização de um modelo já registrado, sem nova geração; secundária."
  },
  {
   "data": "2026-11-19",
   "empresa": "Google",
   "modelo": "Genie 4",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "Nova geração do modelo de mundo do Google, com mundos interativos em tempo real, áudio nativo e controle por texto. Ficou disponível na API paga após a prévia para testadores.",
   "motivo": "Nova geração de uma família de modelos de mundo, com primeira disponibilidade pública na API."
  },
  {
   "data": "2026-11-19",
   "empresa": "Ideogram",
   "modelo": "Ideogram 4.6",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://ideogram.ai/models/4.6/",
   "impacto": "Atualização do modelo de imagem da Ideogram com edição precisa em até 4K, até cinco referências e foco em consistência de personagem, cor e produto.",
   "motivo": "Snapshot da família 4.x já registrada; secundário."
  },
  {
   "data": "2026-11-20",
   "empresa": "Kyutai",
   "modelo": "AURA",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/blog/2026-11-20-aura/",
   "impacto": "Família de modelos causais de fala para vídeo que gera avatares falantes em streaming, nas versões 1.3B (576p em tempo real) e 5B (720p), com pesos e dataset abertos.",
   "motivo": "Mídia de vídeo especializada de um laboratório de áudio; secundária."
  },
  {
   "data": "2026-11-23",
   "empresa": "Zhipu AI",
   "modelo": "GLM-5.4",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://docs.bigmodel.cn/cn/update/new-releases",
   "impacto": "Primeiro flagship da Zhipu com arquitetura Loop Transformer, visão nativa, contexto de 1 milhão de tokens e 128 mil de saída. Chegou primeiro ao GLM Coding Plan e à API em 2 de dezembro.",
   "motivo": "Nova versão principal da família GLM, que já é marco."
  },
  {
   "data": "2026-11-23",
   "empresa": "Aleph Alpha",
   "modelo": "Bienenelfe 1.1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://aleph-alpha.com/en/news/bienenelfe-1-1-release/",
   "impacto": "Atualização do modelo alemão-inglês com 75 bilhões de parâmetros totais e 3 bilhões ativos, atenção esparsa e contexto de até 1 milhão de tokens; pesos Apache 2.0.",
   "motivo": "Atualização do Bienenelfe, que já está na régua como secundário; secundária."
  },
  {
   "data": "2026-11-24",
   "empresa": "NVIDIA",
   "modelo": "Nemotron-Labs-Image-30B-A3B",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/nvidia/Nemotron-Labs-Image-30B-A3B",
   "impacto": "Gerador de imagens autorregressivo aberto, com 30B parâmetros totais e 3B ativos, publicado com tokenizador visual e código de inferência.",
   "motivo": "Primeira incursão relevante da NVIDIA em geração de imagem aberta; mídia secundária e licença de pesquisa."
  },
  {
   "data": "2026-11-24",
   "empresa": "Cognition",
   "modelo": "SWE-2.1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cognition.com/blog/swe-2-1",
   "impacto": "Atualização do SWE-2 treinada com reforço sobre o Kimi K3, que mais que dobrou o resultado no Terminal-Bench 4.1 e ganhou uma versão acelerada na Cerebras.",
   "motivo": "Upgrade de um modelo já registrado, sem nova geração; secundário."
  },
  {
   "data": "2026-11-27",
   "empresa": "Tencent",
   "modelo": "Hy3D 3.6",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://startrise.io/models/tencent",
   "impacto": "Versão do gerador 3D da Tencent com geometria de alta densidade mais limpa, estrutura de peças e mapas de material PBR. Disponível na API do Tencent Cloud TokenHub.",
   "motivo": "Lançamento de mídia 3D fora da linha principal do laboratório."
  },
  {
   "data": "2026-11-30",
   "empresa": "IBM",
   "modelo": "Granite Vision 5.0",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://research.ibm.com/blog/new-granite-models-help-agents-put-enterprise-documents-to-work",
   "impacto": "Modelo aberto de 4B para extrair dados de gráficos, tabelas e formulários e devolver JSON, CSV ou HTML. Licença Apache 2.0 e pesos no Hugging Face.",
   "motivo": "Variante visual da família Granite, com foco em documentos; secundária pela regra de especialização."
  },
  {
   "data": "2026-11-30",
   "empresa": "IBM",
   "modelo": "Granite Docling V2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://research.ibm.com/blog/new-granite-models-help-agents-put-enterprise-documents-to-work",
   "impacto": "Os modelos abertos de 500M e 2B geram DocLang a partir de páginas, preservando hierarquia, posição, estrutura de tabelas e fórmulas.",
   "motivo": "Modelo multimodal especializado em gerar marcação estruturada. Os dois tamanhos compõem uma família."
  },
  {
   "data": "2026-11-30",
   "empresa": "ByteDance",
   "modelo": "Seed Audio 1.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://seed.bytedance.com/en/seedaudio1_5",
   "impacto": "Modelo de criação de áudio com referências de texto, áudio e vídeo, separação de faixas, dublagem em mais de 30 idiomas e gerações de até seis minutos.",
   "motivo": "Lançamento de mídia fora da linha principal do laboratório."
  },
  {
   "data": "2026-11-30",
   "empresa": "Allen AI",
   "modelo": "Olmicro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/blog/allenai/olmicro",
   "impacto": "Suíte de cinco modelos-base totalmente abertos, de 275 milhões a 2,7 bilhões de parâmetros, com 1.707 checkpoints intermediários, dados e código.",
   "motivo": "Modelos pequenos de pesquisa, sem mudança no topo; secundários."
  },
  {
   "data": "2026-12-01",
   "empresa": "StepFun",
   "modelo": "Step 5",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://ai-oriens.com/en/news/stepfun-step-5-official",
   "impacto": "Versão final do flagship de 600B parâmetros, com contexto de 1M, cinco níveis de esforço de raciocínio e foco em trabalho agêntico. Chegou à API por US$ 1 de entrada e US$ 2,70 de saída por milhão de tokens, sem pesos abertos.",
   "motivo": "Versão principal da família de modelos do laboratório."
  },
  {
   "data": "2026-12-01",
   "empresa": "Amazon",
   "modelo": "AWS Greenlight",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/",
   "impacto": "Serviço de raciocínio automatizado que transforma políticas em regras e verifica cada ação de um agente antes de executá-la. Prévia disponível como power do Kiro e plugin para Claude Code e Codex.",
   "motivo": "Ferramenta de governança de agentes em prévia pública, sem ser modelo generativo."
  },
  {
   "data": "2026-12-01",
   "empresa": "Notion",
   "modelo": "Notion Notetaker",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.notion.com/releases/2026-12-01",
   "impacto": "Gravador de reuniões integrado ao Notion, com transcrição, resumo, itens de ação e rótulos de falante, sincronizado com o calendário e os agentes.",
   "motivo": "Ferramenta nova de áudio/notas, distinta do agente principal; secundária."
  },
  {
   "data": "2026-12-01",
   "empresa": "Allen AI",
   "modelo": "DR Tulu 2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/dr-tulu2",
   "impacto": "Agente aberto de pesquisa profunda com 4 bilhões de parâmetros, treinado por reforço em ambientes simulados; pesos, dados, código e o framework DR-Anything publicados.",
   "motivo": "Agente novo da Ai2 sem par direto em 2025; modelo aberto relevante, secundário."
  },
  {
   "data": "2026-12-01",
   "empresa": "Mistral",
   "modelo": "Voxtral Transcribe 3",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/",
   "impacto": "Terceira geração da transcrição da Mistral, com 53 idiomas, diarização, viés de contexto e variantes Small, Mini e Realtime.",
   "motivo": "Nova geração de uma família de áudio que já era secundária; secundária."
  },
  {
   "data": "2026-12-02",
   "empresa": "Google",
   "modelo": "Gemini 4 Live",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
   "impacto": "Modelo de conversa em tempo real com latência de 0,39 segundo, níveis de raciocínio e mais de 2.000 vozes. Chegou ao app Gemini, Search, Antigravity e à Live API.",
   "motivo": "Nova geração da linha Live, mídia de áudio secundária."
  },
  {
   "data": "2026-12-02",
   "empresa": "Google",
   "modelo": "Gemini 4 Live Translate",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
   "impacto": "Tradução de fala em tempo real para mais de 70 idiomas, com início em menos de dois segundos. Entrou no Google Tradutor, no Meet e nos óculos com Gemini.",
   "motivo": "Modelo especializado de tradução por voz, distinto do Live geral."
  },
  {
   "data": "2026-12-02",
   "empresa": "Allen AI",
   "modelo": "MolmoWeb 2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/molmoweb2",
   "impacto": "Segunda geração do agente visual para a web, treinada com reforço e disponível em versões de 4B, 8B e 27B com pesos abertos.",
   "motivo": "Atualização de uma família já registrada no mesmo ano; secundária."
  },
  {
   "data": "2026-12-03",
   "empresa": "Allen AI",
   "modelo": "Molmo 3",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://allenai.org/blog/molmo3",
   "impacto": "Nova geração da família multimodal da Ai2, com modelos de 4B e 8B que unem compreensão de imagens e vídeo, geometria de cena e raciocínio espacial; pesos, dados e código abertos.",
   "motivo": "Continuidade do Molmo 2, marco de 2025, e nova geração principal da série multimodal."
  },
  {
   "data": "2026-12-03",
   "empresa": "Google",
   "modelo": "Pillowfort",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/try-pillowfort/",
   "impacto": "Canvas experimental do Google Labs para criar, remixar e exportar jogos 2D e 3D com os modelos Gemini 4. Liberado em sete países e com lista de espera nos demais.",
   "motivo": "Ferramenta experimental de criação de jogos, em beta pública limitada por país."
  },
  {
   "data": "2026-12-03",
   "empresa": "Microsoft",
   "modelo": "MAI Transcribe 2.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://microsoft.ai/news/mai-transcribe-2-5",
   "impacto": "Transcrição em 65 idiomas com diarização e 10.000 termos de viés, processando uma hora de áudio em menos de seis segundos. Disponível no Foundry, no OpenRouter e no Labs.",
   "motivo": "Atualização da linha de transcrição da Microsoft; secundária."
  },
  {
   "data": "2026-12-03",
   "empresa": "Google",
   "modelo": "MedGemma 2",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/",
   "impacto": "Segunda geração do modelo aberto de saúde do Google, em 26B MoE e E4B, com chamada nativa de ferramentas médicas, consulta a prontuários por FHIR, cálculo de escores clínicos e citação de diretrizes. Pesos e código liberados para rodar em servidores e em aparelhos.",
   "motivo": "Continuidade da linha MedGemma, modelo aberto especializado em saúde; secundário pela regra de modelo especializado."
  },
  {
   "data": "2026-12-03",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX 3.1 Image",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/flux-3-1",
   "impacto": "Atualização do modelo de imagem da BFL focada em velocidade, gerando em 3 segundos e editando com múltiplas referências; disponível para teste gratuito e por API.",
   "motivo": "Snapshot/atualização de um modelo já registrado, com ganho de velocidade; secundário."
  },
  {
   "data": "2026-12-03",
   "empresa": "Krea",
   "modelo": "Krea Bots",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.krea.ai/blog/introducing-krea-bots",
   "impacto": "Agentes persistentes com memória, ferramentas e computador próprio para produzir imagens, vídeo, som e 3D; disponíveis nos planos Max, Business e Enterprise.",
   "motivo": "Ferramenta nova de uma empresa cujos modelos de imagem já estão na régua; secundária."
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
