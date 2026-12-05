/* Revisão da régua (2026-12-05-anos-2022-2024). GERADO por automation/revisao/gerar.mjs a partir de
   automation/revisao/2026-12-05-anos-2022-2024.json: edite o JSON e gere de novo, não este arquivo.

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
 "id": "2026-12-05-anos-2022-2024",
 "direto": true,
 "mudancas": [
  {
   "grupo": "D",
   "data": "2023-02-24",
   "empresa": "Meta",
   "modelo": "LLaMA",
   "set": {
    "status": "restrito"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra acesso: Acesso oficial apenas caso a caso para pesquisadores. A publicação não autorizada dos pesos não conta como abertura da Meta. ECI 101,90 no 65B. https://ai.meta.com/blog/large-language-model-llama-meta-ai/ https://www.blumenthal.senate.gov/imo/media/doc/06062023metallamamodelleakletter.pdf"
  },
  {
   "grupo": "E",
   "data": "2023-03-16",
   "empresa": "Baidu",
   "modelo": "ERNIE Bot",
   "set": {
    "status": "secundario",
    "data": "2023-08-31",
    "categoria": "ferramenta"
   },
   "de": {
    "status": "publicado",
    "data": "2023-03-16",
    "categoria": "modelo"
   },
   "motivo": "Regra F3: Chatbot da Baidu (os modelos são ERNIE 3.5 e 4.0): em março só por convite; aberto ao público em 31/08/2023. Revisão externa."
  },
  {
   "grupo": "E",
   "data": "2023-06-20",
   "empresa": "Microsoft",
   "modelo": "Phi-1",
   "set": {
    "status": "secundario",
    "data": "2023-09-10"
   },
   "de": {
    "status": "publicado",
    "data": "2023-06-20"
   },
   "motivo": "Regra L2: Primeira versão da série Phi; pesos liberados em 10/09/2023 (junho era o artigo). Revisão externa (Astra)."
  },
  {
   "grupo": "E",
   "data": "2023-09-27",
   "empresa": "Mistral",
   "modelo": "Mistral 7B",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2: primeira versão da série Mistral 7B; ECI 103,11, abaixo do recorde aberto de 109,70"
  },
  {
   "grupo": "D",
   "data": "2023-10-15",
   "empresa": "Alibaba",
   "modelo": "Qwen-Chat",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra I2: Fica 2023-08-03|Alibaba|Qwen-7B, que inclui 7B-Chat. O repositório registra revisão em 25/9 e quantização em 17/10. https://github.com/QwenLM/Qwen"
  },
  {
   "grupo": "E",
   "data": "2023-11-01",
   "empresa": "NVIDIA",
   "modelo": "Nemotron-3 8B",
   "set": {
    "data": "2023-11-15"
   },
   "de": {
    "data": "2023-11-01"
   },
   "motivo": "Regra L1: versão inteira 3 da série Nemotron; pesos abertos em 15/11/2023"
  },
  {
   "grupo": "D",
   "data": "2023-11-04",
   "empresa": "xAI",
   "modelo": "Grok-1",
   "set": {
    "data": "2023-12-07"
   },
   "de": {
    "data": "2023-11-04"
   },
   "motivo": "Regra N1: Estreia pública da versão 1 na assinatura X Premium+ dos EUA. O anúncio de novembro oferecia acesso inicial restrito. https://x.ai/news/grok https://x.com/X/status/1732880272088076454"
  },
  {
   "grupo": "D",
   "data": "2023-11-06",
   "empresa": "OpenAI",
   "modelo": "GPT-4 Turbo",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3: (N1/N2 examinadas) Nível Turbo de GPT-4, aberto como 1106-preview. A ECI de 124,80 está datada de 25/1 e associada ao 0125 no catálogo. https://openai.com/index/new-models-and-developer-products-announced-at-devday/ https://epoch.ai/data-insights/gpt-4-longest-eci-lead"
  },
  {
   "grupo": "E",
   "data": "2023-12-11",
   "empresa": "Mistral",
   "modelo": "Mixtral 8x7B",
   "set": {
    "data": "2023-12-08"
   },
   "de": {
    "data": "2023-12-11"
   },
   "motivo": "Regra N7: Recorde dos abertos na ECI (113,35); pesos base por torrent em 08/12/2023. Revisão externa (Astra)."
  },
  {
   "grupo": "E",
   "data": "2024-03-04",
   "empresa": "Anthropic",
   "modelo": "Claude 3",
   "set": {
    "modelo": "Claude 3 Opus"
   },
   "de": {
    "modelo": "Claude 3"
   },
   "motivo": "Regra N1: Abertura da versão 3 pelo nível de cima (Opus), ECI 125,60 e recorde geral; o Sonnet do mesmo dia tem linha própria (N3). Revisão externa."
  },
  {
   "grupo": "D",
   "data": "2024-03-28",
   "empresa": "xAI",
   "modelo": "Grok-1.5",
   "set": {
    "data": "2024-05-15"
   },
   "de": {
    "data": "2024-03-28"
   },
   "motivo": "Regra N1: Versão 1.5 aberta a assinantes do X. O anúncio de 28/3 previa liberação posterior. https://x.ai/news/grok-1.5 https://economics.mit.edu/sites/default/files/2026-06/Do%20Markets%20Believe%20in%20Transformative%20AI_0.pdf#page=11"
  },
  {
   "grupo": "D",
   "data": "2024-04-12",
   "empresa": "xAI",
   "modelo": "Grok-1.5V",
   "set": {
    "status": "restrito"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra acesso: A xAI anunciou a variante visual para testes futuros. Sem abertura pública confirmada para o 1.5V. https://x.ai/news/grok-1.5v"
  },
  {
   "grupo": "D",
   "data": "2024-05-17",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V2",
   "set": {
    "data": "2024-05-06"
   },
   "de": {
    "data": "2024-05-17"
   },
   "motivo": "Regra N1: A versão V2 abriu com pesos em 6/5 (ECI 120,80). A data 17/5 é a da revisão V2-0517. https://github.com/deepseek-ai/DeepSeek-V2 https://api-docs.deepseek.com/updates/"
  },
  {
   "grupo": "E",
   "data": "2024-06-01",
   "empresa": "NVIDIA",
   "modelo": "Nemotron-4 340B",
   "set": {
    "data": "2024-06-14"
   },
   "de": {
    "data": "2024-06-01"
   },
   "motivo": "Regra L1: versão inteira 4 da série Nemotron; pesos abertos em 14/06/2024"
  },
  {
   "grupo": "D",
   "data": "2024-06-21",
   "empresa": "Anthropic",
   "modelo": "Claude 3.5 Sonnet",
   "set": {
    "data": "2024-06-20"
   },
   "de": {
    "data": "2024-06-21"
   },
   "motivo": "Regra N1: Primeira abertura da versão 3.5, disponível no Bedrock em 20/6. ECI 130,00, também recorde geral. https://aws.amazon.com/about-aws/whats-new/2024/06/anthropic-claude-3-5-sonnet-model-bedrock/"
  },
  {
   "grupo": "E",
   "data": "2024-08-20",
   "empresa": "Microsoft",
   "modelo": "Phi-3.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra L2: versão decimal 3.5, após a versão 3"
  },
  {
   "grupo": "E",
   "data": "2024-12-09",
   "empresa": "OpenAI",
   "modelo": "Sora",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra M2: Série nova sem número de versão; pela M2, secundário (a régua antiga tinha marco); acesso por assinatura Plus/Pro."
  },
  {
   "grupo": "C",
   "data": "2025-02-12",
   "empresa": "Adobe",
   "modelo": "Firefly Video Model",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra I2: ampliação de acesso do Firefly Video Model, que já estava na régua em 14/10/2024 (beta no Premiere Pro). A abertura do módulo web em 12/02/2025 é ampliação de acesso; a linha original fica com a data de 14/10/2024."
  },
  {
   "grupo": "E",
   "data": "2025-03-06",
   "empresa": "AI21",
   "modelo": "Jamba Mini 1.6",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra de granularidade: irmãos do mesmo anúncio que só diferem por tamanho contam uma vez; o Jamba Large 1.6 representa a linha, como o Jamba 1.5."
  }
 ],
 "pendentes": [
  {
   "data": "2022-12-01",
   "empresa": "Kakao Brain",
   "modelo": "Karlo 1.0 Alpha",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/kakaobrain/karlo",
   "impacto": "A Kakao Brain publicou pesos para gerar imagens por texto com uma arquitetura de difusão e um modelo de aumento de resolução.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova; pesos públicos; M2.",
   "pais": "Coreia do Sul",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2022-12-06",
   "empresa": "OpenAI",
   "modelo": "Whisper large-v2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://github.com/openai/whisper/discussions/661",
   "impacto": "A OpenAI liberou os pesos de uma revisão do maior Whisper, treinada por mais tempo e com melhorias de transcrição.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 2 da série Whisper large (large-v1 → v2 → v3), mesma leitura do large-v3; pesos publicados em 06/12. Revisão externa."
  },
  {
   "data": "2022-12-07",
   "empresa": "Perplexity",
   "modelo": "Perplexity Ask",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://stripe.com/en-br/sessions/2024/a-blueprint-for-ai-acceleration?t=%7Bseek_to_second_number%7D",
   "impacto": "O buscador passou a responder perguntas sintetizando resultados da web e indicando fontes. A primeira versão respondia a consultas avulsas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Buscador generativo com interface própria; não é o primeiro do tipo; F3."
  },
  {
   "data": "2022-12-07",
   "empresa": "Stability AI",
   "modelo": "Stable Diffusion 2.1",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stablediffusion2-1-release7-dec-2022",
   "impacto": "A atualização abriu pesos em resoluções de 512 e 768 pixels. O treinamento revisado ampliou o repertório visual do modelo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Versão decimal 2.1 da SD 2; M2."
  },
  {
   "data": "2022-12-11",
   "empresa": "Zhipu AI",
   "modelo": "CodeGeeX para JetBrains",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/zai-org/CodeGeeX/blob/main/README.md",
   "impacto": "O assistente de código ganhou uma extensão para IntelliJ IDEA, PyCharm e outros editores da JetBrains.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Extensão para IntelliJ IDEA e outros IDEs; F3."
  },
  {
   "data": "2022-12-13",
   "empresa": "Google",
   "modelo": "RT-1",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://research.google/blog/rt-1-robotics-transformer-for-real-world-control-at-scale",
   "impacto": "Modelo de 35M parâmetros que recebe imagens e instruções em linguagem e gera ações tokenizadas para um robô móvel, treinado em 130 mil episódios e 700 tarefas. O Google abriu o código, os dados e os checkpoints.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra M2: Série nova de robótica, com código, dados e checkpoints; M2."
  },
  {
   "data": "2022-12-16",
   "empresa": "EleutherAI",
   "modelo": "Pythia",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.eleuther.ai/year-two-full/",
   "impacto": "Suíte de 16 modelos de 70M a 12B parâmetros, treinada na mesma ordem de dados e com 154 checkpoints intermediários, para estudar dinâmica de treinamento. A primeira versão pública saiu em dezembro de 2022 com pesos Apache 2.0.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra L2: primeira versão da série Pythia (16 modelos e 154 checkpoints); pesos Apache 2.0",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2022-12-16",
   "empresa": "OpenAI",
   "modelo": "Point-E",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/point-e/",
   "impacto": "A OpenAI publicou modelos que geram uma nuvem de pontos 3D a partir de texto, usando uma imagem intermediária. O código de inferência foi divulgado junto com os pesos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de geração 3D a partir de texto; pesos e código públicos; M2."
  },
  {
   "data": "2022-12-19",
   "empresa": "Adobe",
   "modelo": "Enhance Speech",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://podcast.adobe.com/en/guides/what-is-enhance-speech",
   "impacto": "A ferramenta web do Adobe Podcast passou a aceitar gravações e devolver a fala com ruído e reverberação reduzidos. O uso público em 19/12 é documentado em https://news.ycombinator.com/item?id=34047976.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Ferramenta com endereço próprio (podcast.adobe.com/enhance), usada no dia; 340 pontos no HN afastam a F1. Revisão externa (Astra)."
  },
  {
   "data": "2022-12-20",
   "empresa": "Midjourney",
   "modelo": "Niji 4",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://docs.midjourney.com/hc/en-us/articles/33329788681101-Legacy-Features",
   "impacto": "Midjourney e Spellbrush lançaram o modelo especializado em estética de anime e ilustração.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Primeiro modelo da série Niji (o 4 é a geração Midjourney de origem); M2."
  },
  {
   "data": "2022-12-22",
   "empresa": "Meta",
   "modelo": "OPT-IML",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://arxiv.org/abs/2212.12017",
   "impacto": "A família OPT ganhou variantes ajustadas para instruções em cerca de 2 mil tarefas. A de 30 bilhões teve pesos públicos e a de 175 bilhões exigia solicitação.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Ajuste de instruções do OPT da própria Meta, com download público dos checkpoints de 30B. https://github.com/facebookresearch/metaseq/tree/main/projects/OPT-IML"
  },
  {
   "data": "2023-01-23",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Monolingual v1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/elevenlabs-raises-2m-pre-seed-and-announces-ai-speech-platform-promising-to-revolutionize-audio-storytelling",
   "impacto": "O modelo de síntese em inglês chegou ao público na beta da plataforma de áudio. A documentação posterior o identifica como Eleven Monolingual v1.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova; beta pública em 23/01/2023 (blog oficial); M2."
  },
  {
   "data": "2023-03-01",
   "empresa": "Casetext",
   "modelo": "CoCounsel",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.prnewswire.com/news-releases/casetext-unveils-cocounsel-the-groundbreaking-ai-legal-assistant-powered-by-openai-technology-301759255.html",
   "impacto": "A Casetext lançou um assistente comercial para pesquisa jurídica, revisão de documentos e análise de contratos, com modelos da OpenAI e fontes jurídicas próprias.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Assistente jurídico comercial com produto próprio; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-03-01",
   "empresa": "D-ID",
   "modelo": "D-ID Streaming API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.d-id.com/news/d-id-brings-ai-chatbots-to-life-enabling-real-time-conversation-with-digital-humans/",
   "impacto": "A API abriu para incorporar avatares falantes em aplicações com modelos de linguagem e transmissão de vídeo em tempo real.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: API própria para avatares em tempo real; F3.",
   "pais": "Israel",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2023-03-01",
   "empresa": "OpenAI",
   "modelo": "GPT-3.5 Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-chatgpt-and-whisper-apis/",
   "impacto": "A variante de GPT-3.5 usada no ChatGPT ganhou uma API de conversação com mensagens estruturadas e preço menor que o dos modelos GPT-3.5 anteriores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N3: (N1/N2 examinadas) Primeiro checkpoint nomeado de API da variante Turbo da versão 3.5 já aberta pelo ChatGPT, sem ECI do 0301 na tabela. https://openai.com/index/introducing-chatgpt-and-whisper-apis/"
  },
  {
   "data": "2023-03-01",
   "empresa": "OpenAI",
   "modelo": "Whisper API",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-chatgpt-and-whisper-apis/",
   "impacto": "API de transcrição e tradução com o Whisper large-v2.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra F1: Produto novo citado no título do post de 1.423 pontos (\"Introducing ChatGPT and Whisper APIs\"). Acrescentado na revisão externa."
  },
  {
   "data": "2023-03-07",
   "empresa": "D-ID",
   "modelo": "chat.D-ID",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.d-id.com/news/press-release-chat-d-id-enables-anyone-to-talk-face-to-face-with-ai/",
   "impacto": "A beta web combinou um avatar em vídeo e conversa em tempo real com respostas do ChatGPT.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo web próprio de conversa com avatar; F3.",
   "pais": "Israel",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2023-03-08",
   "empresa": "Microsoft",
   "modelo": "Visual ChatGPT",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://arxiv.org/abs/2303.04671v1",
   "impacto": "Aplicativo de pesquisa da Microsoft para conversar sobre imagens, gerá-las e editá-las. O artigo original de 08/03 declara acesso público e aponta para o repositório com código executável.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: hn). Regra F1: 698 pts no HN: 'Visual ChatGPT' (id 35090163), em 10/03, dois dias depois; repositório público executável; F1."
  },
  {
   "data": "2023-03-09",
   "empresa": "AI21",
   "modelo": "Jurassic-2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.ai21.com/blog/introducing-j2/",
   "impacto": "A nova geração abriu no playground e na API do AI21 Studio, com os níveis Grande e Jumbo e versões ajustadas para instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 2 da série Jurassic, após a Jurassic-1; playground e API do AI21 Studio"
  },
  {
   "data": "2023-03-10",
   "empresa": "ggml",
   "modelo": "llama.cpp",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://news.ycombinator.com/item?id=35100086",
   "impacto": "O projeto em C e C++ abriu execução local de modelos LLaMA em máquinas pessoais, incluindo computadores com Apple Silicon.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F1: 989 pts no HN: 'Llama.cpp: Port of Facebook's LLaMA model in C/C++, with Apple Silicon support' (id 35100086), no dia; F1.",
   "pais": "",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2023-03-14",
   "empresa": "Anthropic",
   "modelo": "Claude Instant",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/introducing-claude",
   "impacto": "A Anthropic apresentou o Claude Instant como alternativa mais rápida e barata ao Claude, com acesso no Poe.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: Nível econômico da primeira família Claude, documentado no anúncio de março. https://www.anthropic.com/news/introducing-claude"
  },
  {
   "data": "2023-03-14",
   "empresa": "Cursor",
   "modelo": "Cursor",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cursor.com/changelog/0-0-37",
   "impacto": "O editor de código assistido por modelos de linguagem teve uma versão pública documentada em março, com geração e edição por instruções em linguagem natural.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: IDE próprio; posts de lançamento abaixo de 500 pts; F3."
  },
  {
   "data": "2023-03-14",
   "empresa": "Zhipu AI",
   "modelo": "ChatGLM-6B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/zai-org/ChatGLM-6B/blob/main/README_en.md",
   "impacto": "O modelo aberto de conversa bilíngue, com 6,2 bilhões de parâmetros, tornou a família ChatGLM utilizável localmente em chinês e inglês.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Estreia pública da linha conversacional ChatGLM-6B com pesos disponíveis. https://github.com/zai-org/ChatGLM-6B/blob/main/README_en.md"
  },
  {
   "data": "2023-03-15",
   "empresa": "Midjourney",
   "modelo": "Midjourney V5",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://docs.midjourney.com/hc/en-us/articles/33329788681101-Legacy-Features",
   "impacto": "A quinta geração abriu em alfa para assinantes no Discord, com maior resolução e melhor aderência aos pedidos, incluindo resultados mais fotográficos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 5 da série Midjourney; M1."
  },
  {
   "data": "2023-03-21",
   "empresa": "Microsoft",
   "modelo": "Bing Image Creator",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blogs.microsoft.com/blog/2023/03/21/create-images-with-your-words-bing-image-creator-comes-to-the-new-bing/",
   "impacto": "A Microsoft abriu um site de geração de imagens por descrição com DALL·E, além da integração gradual ao Bing Chat e ao Edge.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Site próprio de geração de imagens; F3."
  },
  {
   "data": "2023-03-28",
   "empresa": "Cerebras",
   "modelo": "Cerebras-GPT",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.cerebras.ai/press-release/cerebras-systems-releases-seven-new-gpt-models-trained-on-cs-2-wafer-scale-systems",
   "impacto": "A Cerebras publicou sete modelos de linguagem treinados em seus sistemas CS-2, de 111 milhões a 13 bilhões de parâmetros.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira série da Cerebras (111M a 13B); ECI 50,44, sem recorde",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-03-28",
   "empresa": "Nomic",
   "modelo": "GPT4All",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://news.ycombinator.com/item?id=35349608",
   "impacto": "O projeto publicou um cliente de linha de comando para conversar localmente com um modelo quantizado, com instruções e executáveis para máquinas pessoais.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F1: 593 pts no HN: 'Gpt4all: A chatbot trained on ~800k GPT-3.5-Turbo Generations based on LLaMa' (id 35349608), no dia; cliente local executável; F1.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-04-02",
   "empresa": "Midjourney",
   "modelo": "Niji 5",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://nijijourney.com/blog/introducing-niji-5",
   "impacto": "Quinta geração do modelo de anime do Midjourney.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra M1: Versão inteira 5 da série Niji. Acrescentado na revisão externa."
  },
  {
   "data": "2023-04-03",
   "empresa": "EleutherAI",
   "modelo": "Pythia, revisão de abril",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/EleutherAI/pythia",
   "impacto": "A EleutherAI abriu uma nova execução de treinamento de toda a série Pythia para corrigir inconsistências. Os tamanhos e checkpoints ficaram disponíveis para reproduzir a pesquisa.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: re-execução de toda a série Pythia (v1) em 03/04/2023",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-04-06",
   "empresa": "Cursor",
   "modelo": "Cursor 0.2.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cursor.com/changelog/0-2-0",
   "impacto": "A versão do editor trouxe alterações nas instruções usadas para editar código e melhorias de desempenho e estabilidade.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Atualização 0.x do editor; F3."
  },
  {
   "data": "2023-04-12",
   "empresa": "Phind",
   "modelo": "Phind com GPT-4",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://news.ycombinator.com/item?id=35543668",
   "impacto": "A ferramenta de busca para desenvolvedores abriu respostas com GPT-4 combinadas a resultados da web.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F1: 1.401 pts no HN: 'Show HN: GPT-4-powered web searches for developers' (id 35543668), no dia; F1.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-04-13",
   "empresa": "Stability AI",
   "modelo": "Stable Diffusion XL Beta",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/sdxl-09-stable-diffusion",
   "impacto": "A primeira beta do SDXL chegou ao DreamStudio, com melhorias em composição e detalhes de imagens geradas a partir de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova SDXL, aberta em beta no DreamStudio; M2."
  },
  {
   "data": "2023-04-15",
   "empresa": "Significant Gravitas",
   "modelo": "Auto-GPT v0.2.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/Significant-Gravitas/AutoGPT/releases/tag/v0.2.0",
   "impacto": "A versão pública do agente em Python atualizou a execução de tarefas por objetivos e o acesso a ferramentas e memória.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Atualização 0.x do Auto-GPT; F3.",
   "pais": "Reino Unido",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2023-04-19",
   "empresa": "Reworkd",
   "modelo": "AgentGPT v0.2.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/reworkd/AgentGPT/discussions/249",
   "impacto": "A segunda beta ampliou a estabilidade do aplicativo web que configura agentes de linguagem para executar tarefas por objetivos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Atualização 0.x do AgentGPT; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-04-19",
   "empresa": "Stability AI",
   "modelo": "Stable LM Alpha",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stability-ai-launches-the-first-of-its-stablelm-suite-of-language-models",
   "impacto": "A primeira família de linguagem da Stability abriu pesos de 3 e 7 bilhões de parâmetros, com modelos base e ajustados para instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Stable LM"
  },
  {
   "data": "2023-04-24",
   "empresa": "Runway",
   "modelo": "Gen-1",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://runwayml.com/research/gen-1",
   "impacto": "O modelo que transforma um vídeo de entrada conforme uma imagem de referência ou uma descrição tornou-se acessível amplamente pelo aplicativo móvel.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova; primeira versão pública ampla no app; M2."
  },
  {
   "data": "2023-04-24",
   "empresa": "Runway",
   "modelo": "Runway para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://apps.apple.com/us/app/runway-ai-image-video/id1665024375",
   "impacto": "O primeiro aplicativo móvel da Runway abriu geração de vídeo a partir de vídeos gravados ou importados no iPhone, com o Gen-1.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Primeiro aplicativo móvel da Runway; F3."
  },
  {
   "data": "2023-04-25",
   "empresa": "Hugging Face",
   "modelo": "HuggingChat",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/spaces/huggingchat/chat-ui/discussions/1",
   "impacto": "O cliente web do Hugging Face abriu para conversar com modelos de pesos acessíveis, com interface pública e comentários de usuários na data da abertura.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente web próprio do Hugging Face; F3."
  },
  {
   "data": "2023-04-25",
   "empresa": "Suno",
   "modelo": "Bark",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/suno/bark/commits/main",
   "impacto": "O Bark disponibilizou pesos de um gerador de áudio acionado por texto, para sintetizar fala expressiva, ruídos e trechos musicais.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de áudio; pesos públicos; M2."
  },
  {
   "data": "2023-04-27",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Multilingual v1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/eleven-multilingual-v1",
   "impacto": "O sintetizador multilíngue abriu em todos os planos com sete idiomas adicionais, incluindo português, francês, hindi e espanhol.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova multilíngue; M2."
  },
  {
   "data": "2023-04-28",
   "empresa": "Stability AI",
   "modelo": "DeepFloyd IF",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/deepfloyd-if-text-to-image-model",
   "impacto": "O laboratório DeepFloyd da Stability publicou um modelo de difusão em estágios capaz de incorporar texto legível em cenas geradas. A distribuição incluiu várias capacidades de tamanho e super-resolução.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de imagem do laboratório DeepFloyd; M2."
  },
  {
   "data": "2023-05-02",
   "empresa": "Inflection",
   "modelo": "Pi",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.microsoft.com/en/customers/story/1666598146786087377-inflection-ai-partner-professional-services-azure-ai-infrastructure",
   "impacto": "O assistente pessoal da Inflection abriu em inglês para conversas de acompanhamento e aconselhamento. A estreia global em 2 de maio foi registrada em entrevista com os fundadores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Assistente próprio, aberto em inglês; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-05-02",
   "empresa": "Replit",
   "modelo": "replit-code-v1-3b",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/replit/replit-code-v1-3b/commits/main",
   "impacto": "A Replit publicou os arquivos de seu primeiro modelo de completamento de código de 3 bilhões de parâmetros, anunciado na conferência de abril.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Replit Code; pesos abertos"
  },
  {
   "data": "2023-05-02",
   "empresa": "Sourcegraph",
   "modelo": "Cody",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://sourcegraph.com/blog/cody-for-open-source",
   "impacto": "O assistente de programação abriu para qualquer conta do Sourcegraph.com, com respostas baseadas no repositório de código, cliente web e extensão para VS Code.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Assistente com cliente web e extensão para VS Code; F3."
  },
  {
   "data": "2023-05-04",
   "empresa": "Hugging Face",
   "modelo": "StarCoder",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/blog/starcoder",
   "impacto": "Modelo aberto de 15,5 bilhões de parâmetros para código, treinado em 80 linguagens de programação e 1 trilhão de tokens, com pesos e ferramentas de atribuição.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra L2: primeira versão da série StarCoder; pesos abertos"
  },
  {
   "data": "2023-05-04",
   "empresa": "Microsoft",
   "modelo": "Bing Chat",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blogs.microsoft.com/blog/2023/05/04/announcing-the-next-wave-of-ai-innovation-with-microsoft-bing-and-edge/",
   "impacto": "O assistente de busca com GPT-4 abriu sem lista de espera no Bing e no Edge, com respostas que indicavam fontes da web.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Assistente aberto sem lista de espera no Bing e no Edge; sem post de 500+; F3."
  },
  {
   "data": "2023-05-04",
   "empresa": "Midjourney",
   "modelo": "Midjourney V5.1",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://docs.midjourney.com/hc/en-us/articles/33329788681101-Legacy-Features",
   "impacto": "A versão 5.1 melhorou nitidez e coerência e passou a produzir resultados estilizados com instruções mais simples.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Versão decimal 5.1; docs oficiais dão 04/05/2023 (default desde 03/05)."
  },
  {
   "data": "2023-05-05",
   "empresa": "MosaicML",
   "modelo": "MPT-7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.databricks.com/blog/mpt-7b",
   "impacto": "O primeiro modelo MPT abriu sob licença que permite uso comercial da base, com variantes Instruct, Chat e StoryWriter.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série MPT; ECI 74,44",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-05-05",
   "empresa": "Together AI",
   "modelo": "RedPajama-INCITE",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.together.ai/blog/redpajama-models-v1",
   "impacto": "A família aberta de 3 e 7 bilhões de parâmetros trouxe modelos Base, Instruct e Chat treinados com o conjunto RedPajama.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série RedPajama-INCITE; ECI 58,95",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-05-10",
   "empresa": "Google",
   "modelo": "Bard",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/technology/ai/google-bard-updates-io-2023/",
   "impacto": "O assistente conversacional abriu sem lista de espera em mais de 180 países e territórios. A fase inicial de março havia começado com acesso antecipado nos Estados Unidos e no Reino Unido.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Assistente web próprio, aberto sem lista de espera em 180+ países; sem post de 500+; F3."
  },
  {
   "data": "2023-05-10",
   "empresa": "Google",
   "modelo": "PaLM 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://blog.google/technology/ai/google-palm-2-ai-large-language-model/",
   "impacto": "A segunda geração do PaLM melhorou o desempenho multilíngue, em código e em raciocínio. Estreou no Bard e depois abriu no Vertex AI.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Versão 2 da linha PaLM em uso público no Bard, ECI 113,99 no PaLM 2-L. https://blog.google/technology/ai/google-palm-2-ai-large-language-model/"
  },
  {
   "data": "2023-05-12",
   "empresa": "OpenAI",
   "modelo": "ChatGPT Plugins",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
   "impacto": "O ChatGPT Plus abriu a opção de instalar plugins de terceiros para usar serviços externos durante a conversa. A alfa de março havia começado com uma lista de espera.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Plugins liberados aos assinantes Plus em 12/05; a alfa de 23/03 era com lista de espera; sem post de 500+ na janela da abertura; F3."
  },
  {
   "data": "2023-05-17",
   "empresa": "Stability AI",
   "modelo": "StableStudio",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stablestudio-open-source-community-driven-future-dreamstudio-release",
   "impacto": "A Stability abriu o código de uma interface instalável derivada do DreamStudio para gerar e editar imagens, com suporte à adaptação comunitária.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Interface instalável de código aberto; F3."
  },
  {
   "data": "2023-05-18",
   "empresa": "OpenAI",
   "modelo": "ChatGPT para iOS",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-the-chatgpt-app-for-ios/",
   "impacto": "O cliente oficial para iPhone saiu nos Estados Unidos, com sincronização do histórico e entrada por voz via Whisper.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F1: 675 pts no HN: 'ChatGPT app for iOS' (id 35990552), no dia; F1."
  },
  {
   "data": "2023-05-22",
   "empresa": "Meta",
   "modelo": "Massively Multilingual Speech",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/multilingual-model-speech-recognition/",
   "impacto": "Modelos abertos de reconhecimento e síntese de fala em mais de 1.100 idiomas.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra M2: Série nova. Acrescentado na revisão externa."
  },
  {
   "data": "2023-05-23",
   "empresa": "Adobe",
   "modelo": "Adobe Firefly Image Model",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/news-details/2023/adobe-releases-new-firefly-generative-ai-models-and-web-app-integrates-firefly-into-creative-cloud-and-adobe-express",
   "impacto": "A primeira família de imagem Firefly abriu comercialmente, com geração por texto e efeitos tipográficos, após uma beta iniciada em março.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Primeiro modelo Firefly; uso público na beta web com Adobe ID e no Photoshop beta até 23/05/2023 (março tinha fila). Revisão externa (Astra)."
  },
  {
   "data": "2023-05-23",
   "empresa": "Character.AI",
   "modelo": "Character.AI para iOS e Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.character.ai/page/15/",
   "impacto": "A Character.AI abriu aplicativos móveis para conversar com personagens e criar novos personagens em iOS e Android.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Clientes móveis do Character.AI; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-05-25",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.tii.ae/news/uaes-technology-innovation-institute-launches-open-source-falcon-40b-large-language-model",
   "impacto": "O TII abriu pesos da primeira família Falcon, com destaque para o modelo de 40 bilhões de parâmetros e versões menores. O sistema havia sido apresentado em março.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série Falcon (7B a 40B); ECI 91,31 (40B)"
  },
  {
   "data": "2023-06-07",
   "empresa": "Google",
   "modelo": "Codey",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cloud.google.com/blog/products/ai-machine-learning/generative-ai-support-on-vertexai/",
   "impacto": "A prévia pública no Vertex AI reuniu geração e completamento de código com conversa sobre programação.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Família de código derivada do PaLM 2, em prévia pública no Vertex AI. https://cloud.google.com/blog/products/ai-machine-learning/generative-ai-support-on-vertexai/"
  },
  {
   "data": "2023-06-07",
   "empresa": "Google",
   "modelo": "Generative AI Studio",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cloud.google.com/blog/products/ai-machine-learning/generative-ai-support-on-vertexai/",
   "impacto": "O estúdio do Vertex AI abriu acesso para testar prompts, ajustar modelos e criar aplicações generativas na nuvem.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Estúdio do Vertex AI com acesso próprio; F3."
  },
  {
   "data": "2023-06-07",
   "empresa": "Runway",
   "modelo": "Gen-2",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://www.youtube.com/watch?v=BpoOVEEDiFA",
   "impacto": "A segunda geração da Runway abriu publicamente para criar vídeos a partir de texto e imagens, com acesso na web e no celular.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 2 da série Gen; M1."
  },
  {
   "data": "2023-06-09",
   "empresa": "Meta",
   "modelo": "MusicGen",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/facebookresearch/audiocraft/blob/main/CHANGELOG.md",
   "impacto": "A primeira versão do AudioCraft abriu o MusicGen, que gera música a partir de descrições e pode seguir uma melodia de referência.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de geração musical; M2."
  },
  {
   "data": "2023-06-13",
   "empresa": "OpenAI",
   "modelo": "Function calling na API da OpenAI",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/function-calling-and-other-api-updates/",
   "impacto": "A API passou a aceitar definições de funções e a devolver argumentos em JSON para chamadas de ferramentas no GPT-3.5 Turbo e no GPT-4. O recurso foi disponibilizado no GPT-3.5 Turbo em 13/06.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: hn). Regra F1: 604 pts no HN: 'Native JSON Output from GPT-4' (id 36330972), em 14/06, um dia depois; o anúncio é o mesmo da function calling; F1."
  },
  {
   "data": "2023-06-13",
   "empresa": "OpenAI",
   "modelo": "GPT-3.5 Turbo-0613",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/function-calling-and-other-api-updates/",
   "impacto": "O GPT-3.5 Turbo passou a chamar funções e a seguir melhor as instruções de sistema. O lançamento também trouxe uma variante com contexto de 16 mil tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot de GPT-3.5 Turbo para chamadas de função e seguimento de instruções. ECI 106,19 ante 121,63. https://openai.com/index/function-calling-and-other-api-updates/"
  },
  {
   "data": "2023-06-13",
   "empresa": "OpenAI",
   "modelo": "GPT-4-0613",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/function-calling-and-other-api-updates/",
   "impacto": "A atualização da API passou a gerar argumentos estruturados para chamar funções definidas pelo desenvolvedor.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot datado do GPT-4 com chamadas de função. ECI 119,92 ante 121,63. https://openai.com/index/function-calling-and-other-api-updates/"
  },
  {
   "data": "2023-06-15",
   "empresa": "Baichuan",
   "modelo": "Baichuan-7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/baichuan-inc/Baichuan-7B/commits/main",
   "impacto": "A Baichuan abriu seu modelo de linguagem de 7 bilhões de parâmetros para chinês e inglês.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série Baichuan; pesos abertos",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-06-22",
   "empresa": "Midjourney",
   "modelo": "Midjourney V5.2",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://docs.midjourney.com/hc/en-us/articles/33329788681101-Legacy-Features",
   "impacto": "A versão 5.2 saiu com melhorias de cor, contraste e composição e maior resposta aos ajustes de estilização.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 5.2; M2."
  },
  {
   "data": "2023-06-22",
   "empresa": "MosaicML",
   "modelo": "MPT-30B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.databricks.com/blog/mpt-30b",
   "impacto": "A MosaicML adicionou o modelo de 30 bilhões de parâmetros ao MPT, com contexto de 8 mil tokens e pesos Base, Instruct e Chat.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: novo tamanho de 30B; ECI 86,00",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-06-22",
   "empresa": "Stability AI",
   "modelo": "SDXL 0.9",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/sdxl-09-stable-diffusion",
   "impacto": "O SDXL 0.9 abriu no Clipdrop com um modelo base maior e uma segunda etapa de refinamento voltada à composição e à resolução.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão 0.9 da série SDXL; M2."
  },
  {
   "data": "2023-06-25",
   "empresa": "Zhipu AI",
   "modelo": "ChatGLM2-6B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/THUDM/ChatGLM2-6B",
   "impacto": "A segunda geração abriu os pesos com contexto maior e melhorias de desempenho, inferência e conversação bilíngue.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Nova versão ChatGLM2, aberta em pesos. ECI 74,63 para chatglm2-6b. https://github.com/THUDM/ChatGLM2-6B"
  },
  {
   "data": "2023-06-27",
   "empresa": "Baidu",
   "modelo": "ERNIE 3.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://technode.com/2023/10/18/baidu-claims-latest-version-of-ernie-ai-model-is-on-a-par-with-gpt-4/",
   "impacto": "Atualização do ERNIE Bot lançada em junho, com janela de contexto maior, funções de plug-in e ganhos em geração e raciocínio. O acesso ao chat foi aberto ao público em 31 de agosto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra L2: versão decimal 3.5, após a 3.0; API no Qianfan desde 27/06/2023 (chat aberto em 31/08)"
  },
  {
   "data": "2023-06-28",
   "empresa": "Salesforce",
   "modelo": "XGen-7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.salesforce.com/blog/xgen/",
   "impacto": "Modelo aberto de 7B da Salesforce, com contexto de 8K.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra L2: Primeira versão de série nova; ECI 71,36. Acrescentado na revisão externa.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-07-06",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM-7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/internlm/internlm-7b/commits/main",
   "impacto": "O laboratório abriu os pesos do primeiro InternLM, um modelo de 7 bilhões de parâmetros para geração bilíngue.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série InternLM; ECI 85,34"
  },
  {
   "data": "2023-07-07",
   "empresa": "Alibaba",
   "modelo": "ModelScopeGPT",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/en/press-room/alibaba-cloud-unveils-ai-image-generation-model?_p_lc=1",
   "impacto": "O framework do ModelScope combinou modelos de linguagem, visão e fala para executar tarefas compostas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Framework que orquestra modelos da plataforma; F3."
  },
  {
   "data": "2023-07-08",
   "empresa": "Ollama",
   "modelo": "Ollama",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://simonwillison.net/2023/Jul/18/ollama/",
   "impacto": "Ferramenta de código aberto para baixar e rodar modelos locais no macOS com um comando, com biblioteca própria de modelos e API local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra F3: Ferramenta local com API própria; sem post de 500+; F3."
  },
  {
   "data": "2023-07-11",
   "empresa": "Anthropic",
   "modelo": "Claude 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/claude-2",
   "impacto": "A segunda versão chegou à API e à beta pública do claude.ai nos Estados Unidos e no Reino Unido, com contexto de até 100 mil tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Versão 2 em beta pública no claude.ai e pela API, ECI 117,32. https://www.anthropic.com/news/claude-2"
  },
  {
   "data": "2023-07-11",
   "empresa": "Anthropic",
   "modelo": "Claude.ai",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/claude-2",
   "impacto": "O Claude ganhou um cliente web próprio, aberto em beta nos Estados Unidos e no Reino Unido, com o Claude 2.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente web próprio em beta pública nos EUA e no Reino Unido; F3."
  },
  {
   "data": "2023-07-11",
   "empresa": "Baichuan",
   "modelo": "Baichuan-13B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/baichuan-inc/Baichuan-13B",
   "impacto": "A família ganhou um modelo de 13 bilhões de parâmetros com pesos Base e Chat para chinês e inglês.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: novo tamanho de 13B da primeira geração",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-07-11",
   "empresa": "IBM",
   "modelo": "watsonx.ai",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://newsroom.ibm.com/IBM-watsonx-capabilities-are-now-available-to-help-meet-enterprises-AI-for-business-needs",
   "impacto": "O estúdio comercial abriu para experimentar, ajustar e implantar modelos de fundação em aplicações empresariais.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Estúdio comercial com acesso próprio; F3."
  },
  {
   "data": "2023-07-13",
   "empresa": "NVIDIA",
   "modelo": "Audio2Face 2023.1",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://forums.developer.nvidia.com/t/audio2face-2023-1-open-beta-released/259792",
   "impacto": "A primeira beta pública da geração 2023 acrescentou um modelo de animação facial e passou a transmitir movimentos para outros aplicativos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Número de versão por ano civil, não geração nova (Codestral 25.01 e o AI Assistant 2025.1 não viraram marco em 2025). Revisão externa."
  },
  {
   "data": "2023-07-13",
   "empresa": "Stability AI",
   "modelo": "Stable Doodle",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/clipdrop-launches-stable-doodle",
   "impacto": "A ferramenta do Clipdrop ganhou página própria, onde qualquer pessoa podia transformar um esboço em uma imagem a partir de uma descrição curta.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Ferramenta com página própria no Clipdrop; F3."
  },
  {
   "data": "2023-07-14",
   "empresa": "Together AI",
   "modelo": "Together API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.together.ai/blog/api-announcement",
   "impacto": "A Together abriu sua plataforma de inferência gerenciada para usar modelos de pesos abertos e construir aplicações com eles.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Plataforma de inferência com API própria; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-07-18",
   "empresa": "Meta",
   "modelo": "Llama 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://about.fb.com/news/2023/07/llama-2/",
   "impacto": "A Meta publicou versões base e de conversa com 7, 13 e 70 bilhões de parâmetros com pesos acessíveis e licença para usos comerciais elegíveis.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Primeira abertura da versão 2, com tamanhos e variantes Chat no mesmo lançamento. O 70B marcou ECI 105,95. https://about.fb.com/news/2023/07/llama-2/"
  },
  {
   "data": "2023-07-20",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot Chat",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.blog/news-insights/product-news/github-copilot-chat-beta-now-available-for-every-organization/",
   "impacto": "A beta passou a ser ativável por todas as organizações com Copilot for Business. A interface de conversa no Visual Studio e no VS Code explicava e gerava código a partir do contexto do projeto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Interface de chat instalável no VS Code e no Visual Studio; F3."
  },
  {
   "data": "2023-07-25",
   "empresa": "OpenAI",
   "modelo": "ChatGPT para Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
   "impacto": "O cliente oficial para Android abriu inicialmente no Brasil, nos Estados Unidos, na Índia e em Bangladesh.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Cliente Android aberto em quatro países; sem post de 500+; F3."
  },
  {
   "data": "2023-07-26",
   "empresa": "Stability AI",
   "modelo": "SDXL 1.0",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://stability.ai/news-updates/stable-diffusion-sdxl-1-announcement",
   "impacto": "A geração SDXL chegou à versão 1.0 com pesos públicos e API, reunindo modelo base e refinador para imagens de 1024 pixels.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Passagem de 0.x público para 1.0; versão inteira nova; M1."
  },
  {
   "data": "2023-08-02",
   "empresa": "Google",
   "modelo": "TextFX",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/en/how-its-made-textfx-is-a-suite-of-ai-tools-made-in-collaboration-with-lupe-fiasco/",
   "impacto": "O Google abriu um conjunto de dez ferramentas de escrita criativa em colaboração com Lupe Fiasco, incluindo jogos de palavras, analogias e exploração de frases.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo web próprio; F3."
  },
  {
   "data": "2023-08-02",
   "empresa": "Meta",
   "modelo": "AudioGen",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/audiocraft-musicgen-audiogen-encodec-generative-ai-audio/",
   "impacto": "A Meta disponibilizou no AudioCraft pesos de um modelo que gera efeitos sonoros e sons de ambientes a partir de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de efeitos sonoros; M2."
  },
  {
   "data": "2023-08-07",
   "empresa": "Phind",
   "modelo": "Phind V2",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://news.ycombinator.com/item?id=37034951",
   "impacto": "A segunda versão passou a combinar busca, perguntas de esclarecimento e contexto do código em um assistente para desenvolvedores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F2: Versão inteira 2 do Phind, após a V1; F2.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-08-07",
   "empresa": "Phind",
   "modelo": "Phind para VS Code",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.ycombinator.com/item?id=37034951",
   "impacto": "A extensão levou o assistente para dentro do editor e permitiu incorporar contexto do repositório local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Extensão instalável para VS Code; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-08-07",
   "empresa": "XVERSE",
   "modelo": "XVERSE-13B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/xverse-ai/XVERSE-13B/blob/main/README_EN.md",
   "impacto": "A XVERSE publicou seu modelo base de 13 bilhões de parâmetros. A variante Chat da mesma geração saiu em 22 de agosto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série XVERSE-13B; pesos abertos",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-08-08",
   "empresa": "Stability AI",
   "modelo": "Stable Code Alpha",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stablecode-llm-generative-ai-coding",
   "impacto": "A Stability publicou modelos de programação de 3 bilhões de parâmetros com variantes base, de instruções e de contexto longo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Stable Code"
  },
  {
   "data": "2023-08-09",
   "empresa": "Anthropic",
   "modelo": "Claude Instant 1.2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/releasing-claude-instant-1-2",
   "impacto": "A API recebeu uma versão do modelo de menor latência com melhorias em programação, matemática e respostas estruturadas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: Nível Instant, com numeração própria fora da linha principal. ECI 114,22 ante 117,32 do Claude 2. https://www.anthropic.com/news/releasing-claude-instant-1-2"
  },
  {
   "data": "2023-08-13",
   "empresa": "Microsoft",
   "modelo": "Azure ChatGPT",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://github.com/microsoft/azurechatgpt",
   "impacto": "Aplicativo web autohospedável para chat interno de empresas sobre Azure OpenAI Service. O repositório era público no dia do post e oferecia código e instruções de implantação. Mais tarde foi renomeado Azure Chat Solution Accelerator.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: hn). Regra F1: 891 pts no HN: 'Azure ChatGPT: Private and secure ChatGPT for internal enterprise use' (id 37112741), no dia; repositório público autohospedável; F1."
  },
  {
   "data": "2023-08-22",
   "empresa": "Alibaba",
   "modelo": "Qwen-VL",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen-VL",
   "impacto": "A Alibaba abriu pesos do modelo visual da família Qwen nas variantes base e de conversa, com respostas em texto sobre imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante de visão, com pesos base e Chat e respostas textuais. https://github.com/QwenLM/Qwen-VL"
  },
  {
   "data": "2023-08-22",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Multilingual v2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://elevenlabs.io/blog/elevenlabs-comes-out-of-beta-and-releases-eleven-multilingual-v2-a-foundational-ai-speech-model-for-nearly-30-languages",
   "impacto": "A segunda geração da série multilíngue abriu com suporte a 28 idiomas, com melhorias para narrações mais longas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 2 da série Multilingual; M1."
  },
  {
   "data": "2023-08-22",
   "empresa": "Meta",
   "modelo": "SeamlessM4T",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/seamless-m4t/",
   "impacto": "O modelo aberto reuniu reconhecimento de fala e tradução entre fala e texto, incluindo tradução de fala para fala.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de tradução de fala; M2."
  },
  {
   "data": "2023-08-24",
   "empresa": "Meta",
   "modelo": "Code Llama",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/code-llama-large-language-model-coding/",
   "impacto": "A família de código baseada no Llama 2 abriu com 7, 13 e 34 bilhões de parâmetros, incluindo as variantes Python e Instruct.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Família de código derivada do Llama 2 da própria Meta, com três tamanhos. https://ai.meta.com/blog/code-llama-large-language-model-coding/"
  },
  {
   "data": "2023-08-24",
   "empresa": "NAVER Cloud",
   "modelo": "CLOVA X",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.navercorp.com/media/pressReleasesDetail?seq=31266",
   "impacto": "A NAVER abriu a beta do assistente de conversação voltado a busca de informações, escrita, resumo e programação.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Assistente web em beta pública; F3."
  },
  {
   "data": "2023-08-24",
   "empresa": "NAVER Cloud",
   "modelo": "HyperCLOVA X",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.navercorp.com/media/pressReleasesDetail?seq=31266",
   "impacto": "O modelo em coreano e inglês ficou utilizável na beta do assistente CLOVA X e passou a integrar o ecossistema generativo da NAVER.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série HyperCLOVA X; beta do CLOVA X"
  },
  {
   "data": "2023-08-28",
   "empresa": "OpenAI",
   "modelo": "ChatGPT Enterprise",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-chatgpt-enterprise/",
   "impacto": "O produto para organizações estreou com administração centralizada, GPT-4 de maior velocidade e análise de dados.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F1: 860 pts no HN: 'ChatGPT Enterprise' (id 37297304), no dia; F1."
  },
  {
   "data": "2023-08-29",
   "empresa": "Google",
   "modelo": "Duet AI for Google Workspace",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://workspace.google.com/blog/product-announcements/duet-ai-in-workspace-now-available",
   "impacto": "A assinatura abriu para organizações e levou assistência generativa à escrita, apresentação e organização de trabalho no Google Workspace.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Assinatura de assistente própria; F3."
  },
  {
   "data": "2023-08-29",
   "empresa": "Google",
   "modelo": "PaLM 2 com contexto de 32 mil tokens",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cloud.google.com/blog/products/ai-machine-learning/vertex-ai-next-2023-announcements",
   "impacto": "A versão atualizada para texto e chat do Vertex AI passou a processar documentos de até 32 mil tokens e ampliou o suporte a idiomas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Revisão dos modelos de texto e chat do PaLM 2 no Vertex AI, com 32 mil tokens e mais idiomas. https://cloud.google.com/blog/products/ai-machine-learning/vertex-ai-next-2023-announcements"
  },
  {
   "data": "2023-08-29",
   "empresa": "Ideogram",
   "modelo": "Ideogram 0.1",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://ideogram.ai/publicly-available",
   "impacto": "A primeira versão do modelo abriu acesso gratuito a todos e gerava imagens com texto integrado à composição, inclusive peças tipográficas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova; acesso gratuito a todos; M2."
  },
  {
   "data": "2023-08-30",
   "empresa": "Inception (G42)",
   "modelo": "Jais",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mbzuai.ac.ae/ar/news-events/news/meet-jais-the-worlds-most-advanced-arabic-large-language-model-open-sourced-g42s",
   "impacto": "A Inception, a MBZUAI e a Cerebras abriram o primeiro Jais, treinado para gerar texto em árabe e inglês, com pesos de 13 bilhões de parâmetros.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Jais (13B), com MBZUAI e Cerebras; pesos abertos"
  },
  {
   "data": "2023-08-30",
   "empresa": "Open Interpreter",
   "modelo": "Open Interpreter",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.ycombinator.com/item?id=37315866",
   "impacto": "O criador publicou um agente de terminal que executa programas gerados por modelos para trabalhar com arquivos e dados locais. A distribuição 0.1.0 foi publicada no PyPI em setembro.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Agente de terminal com distribuição pública; o Show HN teve 82 pts; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-08-31",
   "empresa": "ByteDance",
   "modelo": "Doubao",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://pandaily.com/bytedance-launches-its-first-large-scale-ai-conversation-product-dou-bao",
   "impacto": "O assistente de conversa da ByteDance abriu ao público chinês depois da aprovação regulatória, com app Android, web e conversa por texto e imagem. A empresa lançou em paralelo o Cici para mercados internacionais.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra F3: App e chat web Doubao; o modelo tem a linha Doubao Pro. Revisão externa."
  },
  {
   "data": "2023-08-31",
   "empresa": "SenseTime",
   "modelo": "SenseChat",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.sensetime.com/cn/news/51167247",
   "impacto": "A SenseTime abriu o registro público no assistente web, que gera texto e conversa em linguagem natural com os modelos SenseNova.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Assistente web com registro público; F3.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-09-05",
   "empresa": "iFlytek",
   "modelo": "iFlytek Spark",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://static.cninfo.com.cn/finalpage/2024-04-23/1219744478.PDF",
   "impacto": "A iFlytek abriu o registro geral do Spark depois de testes anteriores, oferecendo geração de texto e assistência em linguagem natural.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Spark; registro público aberto em 05/09/2023"
  },
  {
   "data": "2023-09-06",
   "empresa": "Baichuan",
   "modelo": "Baichuan 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/baichuan-inc/Baichuan-7B",
   "impacto": "A segunda geração abriu pesos de 7 e 13 bilhões de parâmetros em versões Base e Chat.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 2 da série Baichuan; ECI 92,38 (Baichuan2-13B)",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-09-06",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon 180B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.tii.ae/news/technology-innovation-institute-introduces-worlds-most-powerful-open-llm-falcon-180b",
   "impacto": "O TII abriu um Falcon de 180 bilhões de parâmetros, treinado com 3,5 trilhões de tokens, com versões base e de conversa.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N7: Recorde dos abertos elegíveis na ECI: 107,25 contra 105,95 do Llama 2-70B (o Stable Beluga 2 é ajuste fino do Llama 2 e o LLaMA era restrito). Revisão externa (Neon)."
  },
  {
   "data": "2023-09-11",
   "empresa": "Microsoft",
   "modelo": "Phi-1.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/microsoft/phi-1_5/commits/main/README.md",
   "impacto": "O modelo compacto de 1,3 bilhão de parâmetros ampliou o foco do Phi de código para linguagem geral e raciocínio básico.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 1.5, após o Phi-1; ECI 69,41"
  },
  {
   "data": "2023-09-13",
   "empresa": "Stability AI",
   "modelo": "Stable Audio",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stable-audio-using-ai-to-generate-music",
   "impacto": "O primeiro modelo Stable Audio estreou em um site que gerava música e efeitos sonoros por texto, com cotas gratuitas e pagas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de áudio; M2."
  },
  {
   "data": "2023-09-20",
   "empresa": "Deepgram",
   "modelo": "Nova-2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://developers.deepgram.com/changelog/2023/9/20",
   "impacto": "A segunda geração de reconhecimento de fala passou a ser atendida pela API, com transcrição mais precisa em diferentes condições de áudio.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M1: Versão inteira 2 da série Nova; M1."
  },
  {
   "data": "2023-09-20",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM-20B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/InternLM/InternLM",
   "impacto": "O laboratório abriu o InternLM de 20 bilhões de parâmetros nas versões Base e Chat.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: novo tamanho de 20B; ECI 99,42"
  },
  {
   "data": "2023-09-25",
   "empresa": "Alibaba",
   "modelo": "Qwen-14B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen",
   "impacto": "A série Qwen aberta ganhou pesos de 14 bilhões de parâmetros, com variantes Base e Chat.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: (N1/N2 examinadas) 14B posterior da primeira geração, ECI 102,18. A tabela não dá ECI anterior à abertura de 25/9 para a comparação. https://github.com/QwenLM/Qwen"
  },
  {
   "data": "2023-09-25",
   "empresa": "Alibaba",
   "modelo": "Qwen-7B (atualização de setembro)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen",
   "impacto": "Novos pesos do Qwen-7B e do Qwen-7B-Chat, publicados junto com o Qwen-14B.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N4: Atualização de modelo já na régua. Acrescentado na revisão externa."
  },
  {
   "data": "2023-09-25",
   "empresa": "Alibaba",
   "modelo": "Qwen-VL-Chat, atualização de setembro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen-VL",
   "impacto": "O checkpoint de conversa melhorou o seguimento de instruções em chinês e a interpretação de páginas e tabelas representadas como imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Revisão do checkpoint Qwen-VL-Chat já aberto em agosto. https://github.com/QwenLM/Qwen-VL"
  },
  {
   "data": "2023-09-25",
   "empresa": "OpenAI",
   "modelo": "ChatGPT por voz e imagens",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/chatgpt-can-now-see-hear-and-speak/",
   "impacto": "A interface de voz começou a chegar ao aplicativo móvel, e a de imagens passou a permitir perguntas sobre fotos e outros arquivos no ChatGPT.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F1: 1.149 pts no HN: 'We are beginning to roll out new voice and image capabilities in ChatGPT' (id 37642335), no dia; F1."
  },
  {
   "data": "2023-09-25",
   "empresa": "OpenAI",
   "modelo": "GPT-4V(ision)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/chatgpt-can-now-see-hear-and-speak/",
   "impacto": "A variante visual do GPT-4 começou a chegar ao ChatGPT Plus e Enterprise, permitindo perguntas sobre imagens fornecidas durante a conversa.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante visual GPT-4V, aberta a partir do rollout a assinantes. https://openai.com/index/gpt-4v-system-card/"
  },
  {
   "data": "2023-09-26",
   "empresa": "Microsoft",
   "modelo": "Copilot in Windows",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://support.microsoft.com/en-gb/servicing/os/configuration-updates/2023/08/september-26-2023-windows-configuration-update",
   "impacto": "A prévia do assistente começou a chegar ao Windows 11 em mercados iniciais, com cliente acessível pela barra de tarefas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente do assistente no Windows 11; F3."
  },
  {
   "data": "2023-09-26",
   "empresa": "XVERSE",
   "modelo": "XVERSE-7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/xverse-ai/XVERSE-13B/blob/main/README_EN.md",
   "impacto": "A família recebeu versões Base e Chat de 7 bilhões de parâmetros, voltadas à execução em placas de uso pessoal.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: novo tamanho de 7B da família",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-09-27",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM-XComposer",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/InternLM/InternLM-XComposer",
   "impacto": "Os pesos de 7 bilhões de parâmetros abriram para produção de texto com composição visual e diálogo baseado em imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série XComposer"
  },
  {
   "data": "2023-09-28",
   "empresa": "Amazon",
   "modelo": "Amazon Bedrock",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/blogs/aws/amazon-bedrock-is-now-generally-available-build-and-scale-generative-ai-applications-with-foundation-models/",
   "impacto": "O serviço gerenciado de acesso a modelos generativos abriu comercialmente com console e APIs para desenvolvimento de aplicações.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Plataforma gerenciada com console e APIs próprios; F3."
  },
  {
   "data": "2023-09-28",
   "empresa": "IBM",
   "modelo": "Granite",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://newsroom.ibm.com/2023-09-28-IBM-Announces-Availability-of-watsonx-Granite-Model-Series%2C-Client-Protections-for-IBM-watsonx-Models",
   "impacto": "A IBM abriu a primeira família Granite no watsonx.ai para tarefas como resumo, resposta a perguntas e geração de conteúdo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série Granite, no watsonx.ai"
  },
  {
   "data": "2023-09-29",
   "empresa": "Cohere",
   "modelo": "Cohere Chat API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://docs.cohere.com/v2/changelog/release-notes-september-29th-2023",
   "impacto": "A beta pública com chave de conta permitiu gerar respostas em conversa com fontes de contexto, incluindo resultados de busca e documentos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: O changelog oficial é de 29/09/2023 e anuncia a beta pública do co.chat(); data corrigida; F3."
  },
  {
   "data": "2023-10-01",
   "empresa": "OpenAI",
   "modelo": "DALL·E 3",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://blogs.bing.com/search/2023/10/DALL-E-3-now-available-in-Bing-Chat-and-Bing-com-create-for-free/",
   "impacto": "A terceira geração do DALL·E ficou disponível gratuitamente no Bing Chat e no Bing Image Creator, antes da abertura no ChatGPT. Melhorou a aderência a descrições e a renderização de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 3 da série DALL·E; acesso público no Bing em 01/10/2023; M1."
  },
  {
   "data": "2023-10-02",
   "empresa": "Stability AI",
   "modelo": "Stable LM 3B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stable-lm-3b-sustainable-high-performance-language-models-smart-devices",
   "impacto": "O modelo compacto de 3 bilhões de parâmetros foi treinado em 4 trilhões de tokens e disponibilizado para uso local, inclusive em dispositivos de menor porte.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: novo tamanho de 3B da série Stable LM"
  },
  {
   "data": "2023-10-03",
   "empresa": "Google",
   "modelo": "RT-1-X",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://deepmind.google/blog/scaling-up-learning-across-many-different-robot-types/",
   "impacto": "Checkpoint aberto do RT-1 treinado com dados de vários robôs (Open X-Embodiment).",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra M2: Variante. Acrescentado na revisão externa."
  },
  {
   "data": "2023-10-05",
   "empresa": "Ollama",
   "modelo": "Ollama para Docker",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://ollama.com/blog/ollama-is-now-available-as-an-official-docker-image",
   "impacto": "A imagem oficial de contêiner passou a permitir instalação e execução de LLMs pelo Ollama em ambientes Docker.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Distribuição oficial em contêiner; F3."
  },
  {
   "data": "2023-10-10",
   "empresa": "Adobe",
   "modelo": "Adobe Firefly Design Model",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/news-details/2023/adobe-releases-next-generation-of-firefly-models",
   "impacto": "O modelo de design passou a gerar modelos visualmente editáveis para peças gráficas a partir de descrições no Adobe Express.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova (design/layout), irmã secundária do anúncio da Image 2; M2."
  },
  {
   "data": "2023-10-10",
   "empresa": "Adobe",
   "modelo": "Adobe Firefly Image 2 Model",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://news.adobe.com/news/news-details/2023/adobe-releases-next-generation-of-firefly-models",
   "impacto": "A segunda geração de imagem chegou à aplicação web com melhorias de qualidade e controle de estilo a partir de referências.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M1: Versão inteira 2 da série Firefly Image; M1."
  },
  {
   "data": "2023-10-10",
   "empresa": "Adobe",
   "modelo": "Adobe Firefly Vector Model",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/news-details/2023/adobe-releases-next-generation-of-firefly-models",
   "impacto": "O modelo estreou na beta de texto para vetores do Illustrator, gerando elementos vetoriais editáveis, ícones e padrões.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova (geração vetorial); alegação de pioneirismo sem fonte independente; M2."
  },
  {
   "data": "2023-10-10",
   "empresa": "Replit",
   "modelo": "replit-code-v1.5-3b",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://replit.com/blog/replit-code-v1_5",
   "impacto": "A Replit abriu pesos da revisão do seu modelo de código, treinado com um trilhão de tokens de código sob licenças permissivas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 1.5 da série Replit Code"
  },
  {
   "data": "2023-10-24",
   "empresa": "iFlytek",
   "modelo": "iFlytek Spark V3.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://edu.iflytek.com/about-us/news/company-news/789.html",
   "impacto": "A terceira geração ampliou as capacidades de linguagem, código e raciocínio e passou a alimentar ferramentas educacionais da iFlytek.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 3 da série Spark, após 1.0 e 2.0; API na plataforma iFlytek"
  },
  {
   "data": "2023-10-26",
   "empresa": "D-ID",
   "modelo": "Creative Reality Studio para iOS e Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.d-id.com/news/press-release-d-id-launches-mobile-app/",
   "impacto": "A versão móvel do estúdio passou a criar vídeos de apresentadores digitais partindo de uma imagem e um roteiro.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Clientes móveis do estúdio; F3.",
   "pais": "Israel",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2023-10-26",
   "empresa": "IBM",
   "modelo": "watsonx Code Assistant for Red Hat Ansible Lightspeed",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://newsroom.ibm.com/2023-10-26-IBM-Launches-watsonx-Code-Assistant%2C-Delivers-Generative-AI-powered-Code-Generation-Capabilities-Built-for-Enterprise-Application-Modernization",
   "impacto": "A ferramenta passou a gerar sugestões de automação do Ansible a partir de instruções em linguagem natural.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Produto integrado ao Ansible; F3."
  },
  {
   "data": "2023-10-26",
   "empresa": "IBM",
   "modelo": "watsonx Code Assistant for Z",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://newsroom.ibm.com/2023-10-26-IBM-Launches-watsonx-Code-Assistant%2C-Delivers-Generative-AI-powered-Code-Generation-Capabilities-Built-for-Enterprise-Application-Modernization",
   "impacto": "A edição para IBM Z abriu para modernização de aplicações, incluindo transformação assistida de COBOL em Java.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Edição própria para IBM Z; F3."
  },
  {
   "data": "2023-10-27",
   "empresa": "Zhipu AI",
   "modelo": "ChatGLM3",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/zai-org/ChatGLM3/blob/main/README_en.md",
   "impacto": "A terceira geração de pesos abertos trouxe versões Base, Chat e de contexto longo, incluindo geração de chamadas de ferramentas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Nova versão ChatGLM3 com pesos Base, Chat e contexto longo. https://github.com/zai-org/ChatGLM3/blob/main/README_en.md"
  },
  {
   "data": "2023-10-30",
   "empresa": "Skywork AI",
   "modelo": "Skywork-13B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/SkyworkAI/Skywork",
   "impacto": "O laboratório abriu os modelos Base e Math de 13 bilhões de parâmetros, com treinamento em chinês, inglês e código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Skywork; Base e Math de 13B",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-10-31",
   "empresa": "Alibaba",
   "modelo": "Tongyi Qianwen 2.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.alibabacloud.com/en/press-room/alibaba-cloud-launches-tongyi-qianwen-2?_p_lc=1",
   "impacto": "A segunda versão comercial do modelo abriu no site, nos apps e por API, com melhorias em instruções complexas, escrita e raciocínio.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Estreia pública da versão comercial Tongyi Qianwen 2.0. https://www.alibabacloud.com/en/press-room/alibaba-cloud-launches-tongyi-qianwen-2"
  },
  {
   "data": "2023-11-01",
   "empresa": "Baidu",
   "modelo": "ERNIE 4.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://ir.baidu.com/news-releases/news-release-details/baidu-announces-third-quarter-2023-results",
   "impacto": "A quarta geração ficou acessível aos assinantes do ERNIE Bot. A Baidu também a ofereceu a clientes empresariais via API de nuvem.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L1: versão inteira 4 da série ERNIE; assinatura paga a partir de 01/11/2023 e API para empresas"
  },
  {
   "data": "2023-11-01",
   "empresa": "Microsoft",
   "modelo": "Microsoft 365 Copilot",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blogs.microsoft.com/blog/2023/09/21/announcing-microsoft-copilot-your-everyday-ai-companion/",
   "impacto": "O assistente passou a ser vendido a clientes empresariais elegíveis do Microsoft 365, com geração baseada em documentos e outros dados de trabalho.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Produto corporativo vendido como assinatura; F3."
  },
  {
   "data": "2023-11-02",
   "empresa": "01.AI",
   "modelo": "Yi",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/01-ai/Yi",
   "impacto": "A 01.AI abriu modelos bilíngues de 6 e 34 bilhões de parâmetros. Em 23 de novembro publicou as variantes de conversa e suas quantizações.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Yi (6B e 34B); ECI 94,81 (Yi 6B), sem recorde",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-11-02",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek Coder",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://threadreaderapp.com/thread/1720106723518918839.html",
   "impacto": "A DeepSeek abriu sua primeira família de modelos de código, com pesos de 1,3 a 33 bilhões de parâmetros e suporte ao preenchimento de trechos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Primeira família de código do laboratório, especializada, com pesos até 33B (ECI 77,26). https://github.com/deepseek-ai/DeepSeek-Coder https://threadreaderapp.com/thread/1720106723518918839.html"
  },
  {
   "data": "2023-11-02",
   "empresa": "EleutherAI",
   "modelo": "Pythia 14M e 31M",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/EleutherAI/pythia",
   "impacto": "A família Pythia ganhou duas variantes de 14 e 31 milhões de parâmetros para experimentos em escala menor.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: novos tamanhos de 14M e 31M adicionados à série",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-11-05",
   "empresa": "01.AI",
   "modelo": "Yi-200K",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/01-ai/Yi",
   "impacto": "A versão de contexto longo abriu pesos de 6 e 34 bilhões de parâmetros com janela de 200 mil tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante de contexto de 200K da geração Yi, publicada em 05/11/2023",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-11-06",
   "empresa": "Google",
   "modelo": "Speech-to-Text Telephony",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.cloud.google.com/speech-to-text/docs/release-notes",
   "impacto": "O Google abriu variantes de reconhecimento de fala específicas para chamadas telefônicas, incluindo um modelo para clipes curtos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variantes de domínio telefônico da série de transcrição; M2."
  },
  {
   "data": "2023-11-06",
   "empresa": "OpenAI",
   "modelo": "Assistants API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/new-models-and-developer-products-announced-at-devday/",
   "impacto": "A API abriu em beta para montar assistentes com histórico persistente, execução de Python e recuperação de documentos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: O post de 1.146 pontos (\"New models and developer products\") não cita a Assistants API no título; em 2025–2026 a F1 em post conjunto exigiu o item no título. Revisão externa."
  },
  {
   "data": "2023-11-06",
   "empresa": "OpenAI",
   "modelo": "GPT-3.5 Turbo-1106",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/new-models-and-developer-products-announced-at-devday/",
   "impacto": "A nova versão adotou contexto de 16 mil tokens por padrão e passou a oferecer modo JSON e chamadas paralelas de funções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot GPT-3.5 Turbo de novembro, ECI 112,73 ante o melhor anterior de 121,63. https://openai.com/index/new-models-and-developer-products-announced-at-devday/"
  },
  {
   "data": "2023-11-06",
   "empresa": "OpenAI",
   "modelo": "GPTs",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-gpts/",
   "impacto": "Assinantes começaram a criar e compartilhar versões personalizadas do ChatGPT com instruções, arquivos e ações, usando um editor em linguagem natural.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F1: 555 pts no HN: 'GPTs: Custom versions of ChatGPT' (id 38166431), no dia; F1."
  },
  {
   "data": "2023-11-06",
   "empresa": "OpenAI",
   "modelo": "TTS-1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/new-models-and-developer-products-announced-at-devday/",
   "impacto": "A OpenAI abriu por API um gerador de voz com seis vozes. A família estreou nas variantes tts-1, para menor latência, e tts-1-hd, para maior qualidade.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de síntese de fala por API (tts-1 e tts-1-hd); M2."
  },
  {
   "data": "2023-11-06",
   "empresa": "OpenAI",
   "modelo": "Whisper large-v3",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://github.com/openai/whisper/discussions/1762",
   "impacto": "A terceira geração do Whisper large abriu os pesos e reduziu erros de transcrição em vários idiomas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 3 da série Whisper large; M1."
  },
  {
   "data": "2023-11-06",
   "empresa": "XVERSE",
   "modelo": "XVERSE-13B-2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/xverse-ai/XVERSE-13B/blob/main/README_EN.md",
   "impacto": "A segunda geração do XVERSE de 13 bilhões de parâmetros abriu pesos Base e Chat com mais dados de treinamento e geração de chamadas de funções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: Retreinamento do XVERSE-13B no mesmo repositório, não geração 2. Revisão externa (Neon).",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2023-11-08",
   "empresa": "Inception (G42)",
   "modelo": "Jais-30B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://g42.ai/resources/publications/Jais-30B",
   "impacto": "Versão de 30 bilhões de parâmetros do Jais, com pesos abertos, treinada em 126 bilhões de tokens árabes, 251 bilhões de ingleses e 50 bilhões de código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra L2: Tamanho maior da série Jais, registrada sob Inception (G42) como em 2025–2026. Revisão externa (Neon)."
  },
  {
   "data": "2023-11-08",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot in the CLI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.blog/changelog/2023-11-08-github-copilot-in-the-cli-now-in-public-beta/",
   "impacto": "A extensão entrou em beta pública e ofereceu geração de comandos e explicações pelo terminal.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Extensão do GitHub CLI em beta pública; F3."
  },
  {
   "data": "2023-11-09",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Turbo v2",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/turbo-v2-is-here",
   "impacto": "O modelo priorizou menor latência para uso conversacional e geração de voz em tempo real.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante Turbo da geração 2, sem série Turbo anterior; M2."
  },
  {
   "data": "2023-11-15",
   "empresa": "Microsoft",
   "modelo": "Azure AI Studio",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.microsoft.com/ignite-2023-book-of-news/",
   "impacto": "A prévia pública reuniu catálogo de modelos, experimentação, avaliação e implantação de aplicações generativas no Azure.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Estúdio de desenvolvimento com acesso próprio; F3."
  },
  {
   "data": "2023-11-15",
   "empresa": "Microsoft",
   "modelo": "Microsoft Copilot Studio",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.microsoft.com/en-us/copilot/blog/2023/11/15/announcing-microsoft-copilot-studio-customize-copilot-for-microsoft-365-and-build-your-own-standalone-copilots/",
   "impacto": "O estúdio de baixo código abriu para construir copilotos e personalizar o Microsoft 365 Copilot com fontes internas e ações próprias.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Ambiente web próprio de criação de copilotos; F3."
  },
  {
   "data": "2023-11-16",
   "empresa": "Amazon",
   "modelo": "PartyRock",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2023/11/partyrock-amazon-bedrock-playground/",
   "impacto": "O editor web separado do console AWS permitiu criar e compartilhar aplicações com modelos do Bedrock sem escrever código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Editor web separado do console AWS; F3."
  },
  {
   "data": "2023-11-20",
   "empresa": "Amazon",
   "modelo": "Amazon CodeWhisperer para linha de comando",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2023/11/amazon-codewhisperer-command-line-preview/",
   "impacto": "A prévia pública para macOS levou sugestões e completamento de comandos a terminais e shells compatíveis.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente de terminal em prévia pública; F3."
  },
  {
   "data": "2023-11-20",
   "empresa": "Mozilla",
   "modelo": "llamafile",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://github.com/mozilla-ai/llamafile/releases/tag/0.1",
   "impacto": "A primeira versão pública empacotou execução e pesos de um modelo em executáveis portáteis, incluindo exemplos para uso local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F1: 1.075 pts no HN: 'Llamafile lets you distribute and run LLMs with a single file' (id 38464057), em 29/11, nove dias depois; F1.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2023-11-21",
   "empresa": "Anthropic",
   "modelo": "Claude 2.1",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/claude-2-1",
   "impacto": "Disponível no claude.ai e na API, o Claude 2.1 ampliou o contexto para 200 mil tokens e reduziu erros factuais nas avaliações da Anthropic.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Versão decimal 2.1 da linha principal no chat e na API. https://www.anthropic.com/news/claude-2-1"
  },
  {
   "data": "2023-11-21",
   "empresa": "Stability AI",
   "modelo": "Stable Video Diffusion",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stable-video-diffusion-open-ai-video-model",
   "impacto": "A Stability publicou código e pesos de dois modelos que animam uma imagem de entrada em sequências de 14 ou 25 quadros.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de vídeo aberta; M2."
  },
  {
   "data": "2023-11-27",
   "empresa": "Amazon",
   "modelo": "AWS HealthScribe",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2023/11/aws-healthscribe-generally-available/",
   "impacto": "O serviço de API abriu para transcrever consultas e gerar rascunhos de notas clínicas a partir das conversas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Serviço com API própria para transcrição e notas clínicas; F3."
  },
  {
   "data": "2023-11-28",
   "empresa": "Amazon",
   "modelo": "Agents for Amazon Bedrock",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2023/11/boost-generative-ai-development-agents-bedrock/",
   "impacto": "A AWS abriu os recursos de configuração e implantação de agentes que usam APIs e consultam fontes de conhecimento para executar tarefas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Serviço de agentes com interfaces próprias de criação e execução; F3."
  },
  {
   "data": "2023-11-28",
   "empresa": "Amazon",
   "modelo": "Amazon Q",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/blogs/aws/introducing-amazon-q-a-new-generative-ai-powered-assistant-preview/",
   "impacto": "O assistente abriu em prévia pública em duas regiões da AWS, com respostas sobre documentos e dados ligados às aplicações de trabalho.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Assistente em prévia pública com acesso próprio; F3."
  },
  {
   "data": "2023-11-28",
   "empresa": "NVIDIA",
   "modelo": "Audio2Face 2023.2",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://forums.developer.nvidia.com/t/audio2face-2023-2-0-open-beta-released/274330",
   "impacto": "A nova beta aberta melhorou a geração de movimentos faciais e permitiu ajustar e exportar mais elementos da animação produzida a partir de áudio.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Versão decimal 2023.2 da geração 2023.1; F3."
  },
  {
   "data": "2023-11-28",
   "empresa": "Stability AI",
   "modelo": "SDXL Turbo",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stability-ai-sdxl-turbo",
   "impacto": "A variante abriu pesos e uma demonstração no Clipdrop para gerar imagens em tempo real com poucas etapas de difusão.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de velocidade da SDXL; M2."
  },
  {
   "data": "2023-11-29",
   "empresa": "Amazon",
   "modelo": "Amazon Titan Image Generator",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/blogs/aws/amazon-titan-image-generator-multimodal-embeddings-and-text-models-are-now-available-in-amazon-bedrock/",
   "impacto": "O modelo de imagem abriu em prévia no Bedrock para gerar e editar imagens, incluindo substituição de áreas e expansão de enquadramento.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de imagem, em prévia pública no Bedrock; M2."
  },
  {
   "data": "2023-11-29",
   "empresa": "Amazon",
   "modelo": "Amazon Titan Text",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/blogs/aws/amazon-titan-image-generator-multimodal-embeddings-and-text-models-are-now-available-in-amazon-bedrock/",
   "impacto": "As versões Express e Lite abriram para geração de texto no Bedrock. A primeira foi voltada a tarefas mais amplas e a segunda a usos de menor custo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Titan Text (Express e Lite), no Bedrock"
  },
  {
   "data": "2023-11-29",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek LLM",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/deepseek-ai/deepseek-llm-67b-base/commits/main",
   "impacto": "A família generalista bilíngue abriu pesos de 7 e 67 bilhões de parâmetros, nas variantes Base e Chat.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N1: Estreia da linha generalista, com 7B e 67B base e Chat no mesmo lançamento. https://github.com/deepseek-ai/DeepSeek-LLM https://huggingface.co/deepseek-ai/deepseek-llm-67b-base/commits/main"
  },
  {
   "data": "2023-11-30",
   "empresa": "Alibaba",
   "modelo": "Qwen-72B e Qwen-1.8B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen",
   "impacto": "A família aberta recebeu novos extremos de tamanho, com 72 e 1,8 bilhões de parâmetros, em versões Base e Chat. O Qwen-72B passou a aceitar contexto de 32 mil tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: (N1/N2 examinadas) Novos tamanhos da família aberta de 2023. O 72B não tem ECI e o 1.8B marcou 60,86 ante 102,18 do 14B. https://github.com/QwenLM/Qwen"
  },
  {
   "data": "2023-11-30",
   "empresa": "Alibaba",
   "modelo": "Qwen-Audio",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/QwenLM/Qwen-Audio",
   "impacto": "A Alibaba abriu os checkpoints das variantes Base e Chat, que recebem áudio e respondem em texto sobre fala, música e sons.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Variante da família Qwen para compreensão de áudio com saída em texto. https://github.com/QwenLM/Qwen-Audio"
  },
  {
   "data": "2023-11-30",
   "empresa": "Meta",
   "modelo": "SeamlessExpressive",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/seamless-communication/",
   "impacto": "A variante aberta de tradução de fala tenta preservar ritmo, pausas e características de expressão da voz original.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de expressão da tradução de fala; M2."
  },
  {
   "data": "2023-11-30",
   "empresa": "Meta",
   "modelo": "SeamlessM4T v2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://ai.meta.com/blog/seamless-communication/",
   "impacto": "A Meta abriu a segunda geração do modelo de tradução, com um codificador de fala atualizado que serviu de base às variantes de expressão e streaming.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M1: Versão inteira 2 da série SeamlessM4T; M1."
  },
  {
   "data": "2023-11-30",
   "empresa": "Meta",
   "modelo": "SeamlessStreaming",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/seamless-communication/",
   "impacto": "A variante aberta começou a traduzir a fala antes do fim do enunciado, com latência de cerca de dois segundos nos testes divulgados.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de tradução simultânea; M2."
  },
  {
   "data": "2023-12-01",
   "empresa": "Google",
   "modelo": "MusicLM",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/musiclm-google-ai-test-kitchen/",
   "impacto": "O modelo de texto para música passou a produzir duas faixas por pedido no AI Test Kitchen, com inscrição pública para experimentar na web ou no celular.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Em maio só por lista de espera; o Google identificava o MusicLM como o modelo aberto a qualquer usuário no Instrument Playground em 01/12/2023. Revisão externa (Astra)."
  },
  {
   "data": "2023-12-06",
   "empresa": "JetBrains",
   "modelo": "JetBrains AI Assistant",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.jetbrains.com/blog/2023/12/06/introducing-jetbrains-ai-and-the-in-ide-ai-assistant/",
   "impacto": "A extensão abriu para usuários dos IDEs JetBrains e do ReSharper com chat sobre código, explicações e ações de programação baseadas em modelos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Extensão instalável nos IDEs JetBrains; F3."
  },
  {
   "data": "2023-12-06",
   "empresa": "Meta",
   "modelo": "Emu",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://about.fb.com/news/2023/12/meta-ai-updates/",
   "impacto": "O modelo de geração de imagens por texto da Meta ficou acessível na ferramenta pública Imagine nos Estados Unidos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de imagem, pública no Imagine nos EUA; M2."
  },
  {
   "data": "2023-12-06",
   "empresa": "Meta",
   "modelo": "Imagine with Meta AI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://about.fb.com/news/2023/12/meta-ai-updates/",
   "impacto": "A geração de imagens com Emu ganhou um site próprio nos Estados Unidos, acessível sem iniciar uma conversa nos aplicativos da Meta.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Site próprio de geração de imagens nos EUA; F3."
  },
  {
   "data": "2023-12-06",
   "empresa": "Meta",
   "modelo": "Meta AI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://about.fb.com/news/2023/12/meta-ai-updates/",
   "impacto": "O assistente conversacional ficou disponível para qualquer usuário nos Estados Unidos nos aplicativos da Meta, depois da abertura gradual da beta anunciada em setembro.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Assistente próprio disponível nos aplicativos da Meta; F3."
  },
  {
   "data": "2023-12-08",
   "empresa": "Google",
   "modelo": "NotebookLM",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/notebooklm-new-features-availability/",
   "impacto": "O caderno com IA abriu para adultos nos Estados Unidos depois de uma fase de acesso antecipado. Produzia resumos e respostas fundamentadas nos documentos do usuário.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo web próprio; F3."
  },
  {
   "data": "2023-12-11",
   "empresa": "Mistral",
   "modelo": "Mistral 7B Instruct v0.2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/la-plateforme/",
   "impacto": "A Mistral publicou pesos de uma revisão do modelo de instruções de 7 bilhões de parâmetros e passou a servi-la no endpoint mistral-tiny.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 0.2 da linha de instruções do Mistral 7B"
  },
  {
   "data": "2023-12-11",
   "empresa": "Mistral",
   "modelo": "Mistral Medium",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/la-plateforme/",
   "impacto": "Modelo fechado da Mistral na API La Plateforme, acima do Mixtral.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra L2: Primeira versão da série Medium. Acrescentado na revisão externa."
  },
  {
   "data": "2023-12-13",
   "empresa": "Google",
   "modelo": "Duet AI for Developers",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cloud.google.com/blog/products/ai-machine-learning/duet-ai-for-developers-and-in-security-operations-now-ga",
   "impacto": "O assistente de programação do Google Cloud passou a oferecer chat e sugestões de código no editor para clientes em geral.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Assistente integrado ao editor; F3."
  },
  {
   "data": "2023-12-13",
   "empresa": "Google",
   "modelo": "Duet AI in Security Operations",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cloud.google.com/blog/products/ai-machine-learning/duet-ai-for-developers-and-in-security-operations-now-ga",
   "impacto": "O assistente para operações de segurança passou a apoiar consultas em linguagem natural e a resumir casos para analistas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Oferta especializada própria do Google Cloud; F3."
  },
  {
   "data": "2023-12-13",
   "empresa": "Google",
   "modelo": "Gemini Pro Vision",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/its-time-for-developers-and-enterprises-to-build-with-gemini-pro/",
   "impacto": "O endpoint visual do Gemini Pro abriu entradas combinando texto e imagens e respostas em texto para desenvolvedores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante visual 1.0 Pro com endpoint próprio e saída textual. https://developers.googleblog.com/its-time-for-developers-and-enterprises-to-build-with-gemini-pro/"
  },
  {
   "data": "2023-12-13",
   "empresa": "Google",
   "modelo": "Google AI Studio",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/google-gemini-pro-imagen-duet-ai-update/",
   "impacto": "O ambiente web sucessor do MakerSuite abriu o desenvolvimento e os testes de prompts com Gemini Pro e a geração de credenciais da Gemini API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Ambiente web próprio para a Gemini API; F3."
  },
  {
   "data": "2023-12-13",
   "empresa": "Google",
   "modelo": "MusicFX",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/technology/ai/google-labs-imagefx-textfx-generative-ai/",
   "impacto": "App do Google Labs para gerar música com o MusicLM.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra F3: Produto novo sem sinal de F1. Acrescentado na revisão externa."
  },
  {
   "data": "2023-12-13",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM-Chat, atualização de dezembro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/InternLM/InternLM",
   "impacto": "O ajuste instrucional das variantes Chat de 7 e 20 bilhões de parâmetros foi atualizado para respostas mais variadas e de maior qualidade.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: atualização de dezembro do InternLM-Chat"
  },
  {
   "data": "2023-12-14",
   "empresa": "Sourcegraph",
   "modelo": "Cody 1.0",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://sourcegraph.com/blog/cody-is-generally-available",
   "impacto": "O assistente de código da Sourcegraph chegou à versão 1.0 em disponibilidade geral, com chat contextual sobre o repositório, completions e planos gratuito e pago.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra F2: Versão 1.0 do Cody, após as 0.x públicas desde março; F2."
  },
  {
   "data": "2023-12-15",
   "empresa": "Alibaba",
   "modelo": "I2VGen-XL",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/ali-vilab/i2vgen-xl/commits/main",
   "impacto": "A Alibaba publicou os checkpoints de um sistema que gera vídeo a partir de uma imagem, com um estágio de geração e outro de refinamento.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de imagem para vídeo, com checkpoints públicos; M2."
  },
  {
   "data": "2023-12-20",
   "empresa": "Midjourney",
   "modelo": "Midjourney V6",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version",
   "impacto": "A sexta geração abriu com mais aderência a descrições longas, maior coerência visual e controles ampliados de imagem de referência e remix.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 6 da série Midjourney; M1."
  },
  {
   "data": "2023-12-27",
   "empresa": "Pika",
   "modelo": "Pika 1.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.youtube.com/watch?v=6b10jGNNbXQ",
   "impacto": "O modelo apresentado em novembro estava aberto para criar e editar vídeos com descrições, imagens e vídeos de entrada pelo fim de dezembro.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova que começa em 1; a beta pública anterior no Discord não era numerada 0.x; abertura geral em 27/12/2023."
  },
  {
   "data": "2023-12-29",
   "empresa": "Baichuan",
   "modelo": "Baichuan2-13B-Chat v2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/baichuan-inc/Baichuan2",
   "impacto": "A versão de conversa de 13 bilhões de parâmetros foi atualizada com melhorias de resposta e de seguimento de instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: atualização do Chat de 13B, permanecendo na geração 2",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-01-16",
   "empresa": "Stability AI",
   "modelo": "Stable Code 3B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stable-code-2024-llm-code-completion-release",
   "impacto": "Modelo aberto de 3B para completar código, com preenchimento de lacunas e execução em equipamentos menores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão estável da série Stable Code, após o Alpha"
  },
  {
   "data": "2024-01-17",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/InternLM/InternLM",
   "impacto": "A segunda geração aberta estreou com modelos base e de chat de 7B e 20B, com suporte a contexto longo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 2 da série InternLM, com 7B e 20B"
  },
  {
   "data": "2024-01-19",
   "empresa": "Stability AI",
   "modelo": "Stable LM 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://stability.ai/news-updates/introducing-stable-lm-2",
   "impacto": "A segunda geração do Stable LM abriu com 1,6B parâmetros em versões base e ajustada, com dados de sete idiomas europeus.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 2 da série Stable LM, aberta com 1,6B"
  },
  {
   "data": "2024-01-23",
   "empresa": "01.AI",
   "modelo": "Yi-VL",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/01-ai/Yi",
   "impacto": "Modelos visuais bilíngues de 6B e 34B com pesos abertos, para perguntas em chinês e inglês sobre imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira variante visual da série Yi, com pesos abertos",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-01-23",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM2-Math",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/InternLM/InternLM",
   "impacto": "A variante matemática ganhou pesos base e ajustados de 7B e 20B.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante matemática da versão 2"
  },
  {
   "data": "2024-01-24",
   "empresa": "Midjourney",
   "modelo": "Niji 6",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://nijijourney.com/blog/niji-updates-welcome-to-niji-v6",
   "impacto": "Sexta geração do modelo de anime do Midjourney, em alfa pública.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra M1: Versão inteira 6 da série Niji. Acrescentado na revisão externa."
  },
  {
   "data": "2024-01-25",
   "empresa": "OpenAI",
   "modelo": "gpt-4-0125-preview",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/new-embedding-models-and-api-updates/",
   "impacto": "O snapshot do GPT-4 Turbo passou a completar mais tarefas de geração de código e corrigiu um problema que afetava o texto em línguas diferentes do inglês.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N7: Recorde geral na ECI com 124,80. A entrada da Epoch rotulada Nov 2023 tem data de 25/1/2024 e é ligada ao 0125. https://epoch.ai/data-insights/gpt-4-longest-eci-lead"
  },
  {
   "data": "2024-01-26",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM-XComposer2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/InternLM/InternLM-XComposer",
   "impacto": "A segunda geração multimodal publicou pesos de 7B para diálogo e composição de respostas que incorporam material visual.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L1: versão inteira 2 da série XComposer"
  },
  {
   "data": "2024-01-28",
   "empresa": "The Browser Company",
   "modelo": "Arc Search para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.macrumors.com/2024/01/29/ARC-SEARCH-IPHONE-APP-AI/",
   "impacto": "O cliente de navegador para iPhone lançou pesquisa com páginas de síntese geradas a partir de resultados da web.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente iOS com páginas de síntese; F3."
  },
  {
   "data": "2024-01-29",
   "empresa": "Meta",
   "modelo": "Code Llama 70B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/code-llama-large-language-model-coding/",
   "impacto": "Tamanho de 70B do Code Llama, com pesos abertos.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N5: Tamanho posterior da série especializada. Acrescentado na revisão externa."
  },
  {
   "data": "2024-01-30",
   "empresa": "iFlytek",
   "modelo": "Spark V3.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://edu.iflytek.com/about-us/news/company-news/1105.html",
   "impacto": "A iFlytek ampliou a família Spark com uma revisão de texto e raciocínio, disponibilizada para a comunidade de desenvolvedores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 3.5, após a 3.0"
  },
  {
   "data": "2024-02-01",
   "empresa": "Allen AI",
   "modelo": "OLMo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.allenai.org/release_notes/olmo-release-notes",
   "impacto": "A primeira família de 1B e 7B estreou com pesos e materiais de treinamento abertos para permitir reprodução.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série OLMo; pesos e dados de treinamento abertos"
  },
  {
   "data": "2024-02-01",
   "empresa": "ByteDance",
   "modelo": "Coze (China)",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://developer.volcengine.com/articles/7330248590764703798",
   "impacto": "A versão chinesa da plataforma abriu para criar bots com modelos generativos, arquivos de referência e integrações com aplicativos de mensagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Plataforma chinesa com endereço próprio para criar bots; F3."
  },
  {
   "data": "2024-02-01",
   "empresa": "Google",
   "modelo": "ImageFX",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/products/google-labs-imagefx-textfx-generative-ai/",
   "impacto": "Aplicativo experimental de geração de imagens do Google Labs, com Imagen 2 e atalhos para variar palavras do prompt.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo experimental com endereço próprio; F3."
  },
  {
   "data": "2024-02-01",
   "empresa": "Google",
   "modelo": "Imagen 2",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/products/google-imagen-2/",
   "impacto": "Segunda geração do Imagen, aberta ao público no ImageFX e no Bard (no Vertex, em dez./2023, só para clientes aprovados).",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra M1: Versão inteira 2 da série Imagen. Acrescentado na revisão externa."
  },
  {
   "data": "2024-02-01",
   "empresa": "OpenAI",
   "modelo": "gpt-3.5-turbo-0125",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "A atualização do GPT-3.5 Turbo melhorou a adesão a formatos solicitados e corrigiu um erro de codificação em chamadas de função em outros idiomas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot 0125 do Turbo aberto em 1/2 pelo changelog, com ECI 112,97 ante 124,80. https://developers.openai.com/api/docs/changelog"
  },
  {
   "data": "2024-02-01",
   "empresa": "OpenBMB",
   "modelo": "MiniCPM",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/OpenBMB/MiniCPM",
   "impacto": "A equipe publicou a primeira geração de modelos de linguagem compactos, com pesos de cerca de 2B para uso local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série MiniCPM; pesos de ~2B",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-02-04",
   "empresa": "Alibaba",
   "modelo": "Qwen1.5",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://qwenlm.github.io/blog/qwen1.5/",
   "impacto": "A Alibaba abriu pesos base e de chat em seis tamanhos, de 0,5B a 72B no lançamento, com suporte multilíngue.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N1: Primeira abertura da versão 1.5 da série pública Qwen. https://qwenlm.github.io/blog/qwen1.5/"
  },
  {
   "data": "2024-02-06",
   "empresa": "DeepSeek",
   "modelo": "DeepSeekMath",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://uspto.report/TM/99025382/APP20250131163507/6.pdf#page=7",
   "impacto": "A DeepSeek abriu pesos de 7B em versões base, Instruct e RL para resolver problemas de matemática e gerar soluções explicadas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Modelo de matemática sobre DeepSeek-Coder do próprio laboratório. https://github.com/deepseek-ai/DeepSeek-Math"
  },
  {
   "data": "2024-02-08",
   "empresa": "Google",
   "modelo": "Gemini 1.0 Ultra",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/bard-gemini-advanced-app/",
   "impacto": "O nível mais capaz do Gemini 1.0 foi lançado na assinatura Gemini Advanced para tarefas de escrita, código e raciocínio.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N3: (N1/N2 examinadas) Ultra abriu no Gemini Advanced 64 dias depois do Pro, sem ECI na tabela. https://blog.google/products-and-platforms/products/gemini/bard-gemini-advanced-app/"
  },
  {
   "data": "2024-02-08",
   "empresa": "Google",
   "modelo": "Gemini para Android",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/bard-gemini-advanced-app/",
   "impacto": "O aplicativo dedicado levou o Gemini ao Android, com entrada por voz, texto, imagens e integração ao assistente do telefone.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F1: 668 pts no HN: 'Bard is now Gemini, and we're rolling out a mobile app and Gemini Advanced' (id 39301495), no dia; F1."
  },
  {
   "data": "2024-02-08",
   "empresa": "Ollama",
   "modelo": "Compatibilidade do Ollama com a API da OpenAI",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://ollama.com/blog/openai-compatibility",
   "impacto": "Ollama abriu suporte experimental à API de chat no formato da OpenAI, permitindo usar clientes e bibliotecas existentes para modelos locais. O recurso foi disponibilizado em versão pública para download.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: hn). Regra F1: 643 pts no HN: 'OpenAI compatibility' (id 39307330), no dia; recurso com o sinal da F1; F1."
  },
  {
   "data": "2024-02-12",
   "empresa": "Reka",
   "modelo": "Reka Edge",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://reka.ai/news/reka-flash-efficient-and-capable-multimodal-language-models",
   "impacto": "O modelo de 7B para aplicações com menos recursos abriu no Playground ao lado do Flash.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Edge, no Reka Playground"
  },
  {
   "data": "2024-02-12",
   "empresa": "Reka",
   "modelo": "Reka Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://reka.ai/news/reka-flash-efficient-and-capable-multimodal-language-models",
   "impacto": "O modelo multimodal de 21B abriu em beta no Reka Playground, com entrada de imagens e vídeo e respostas em texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Flash, em beta no Reka Playground"
  },
  {
   "data": "2024-02-12",
   "empresa": "Stability AI",
   "modelo": "Stable Cascade",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/introducing-stable-cascade",
   "impacto": "A Stability publicou pesos para um modelo de imagem em três estágios, com geração em um espaço latente comprimido.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de imagem; M2."
  },
  {
   "data": "2024-02-13",
   "empresa": "NVIDIA",
   "modelo": "Chat with RTX",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blogs.nvidia.com/blog/chat-with-rtx-available-now/?source=post_page-----136fb5d15643---------------------------------------",
   "impacto": "O aplicativo baixável realizava buscas em documentos locais e respondia em um chat executado em GPUs RTX compatíveis.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo baixável com instalador próprio; F3."
  },
  {
   "data": "2024-02-15",
   "empresa": "Ollama",
   "modelo": "Ollama para Windows",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://registry.ollama.com/blog/windows-preview",
   "impacto": "A prévia nativa levou ao Windows a execução de modelos generativos locais, com aceleração por GPU e entrada de imagens em modelos compatíveis.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente nativo para Windows; F3."
  },
  {
   "data": "2024-02-21",
   "empresa": "Google",
   "modelo": "Gemma",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-open-models/",
   "impacto": "O Google publicou pesos de modelos leves de 2B e 7B, com versões pré-treinadas e ajustadas para instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N6: Abertura da família Gemma, liderada pelo 7B (ECI 103,50), pelo mesmo critério das versões 3 e 4 dos exemplos. https://blog.google/innovation-and-ai/technology/developers-tools/gemma-open-models/"
  },
  {
   "data": "2024-02-22",
   "empresa": "ByteDance",
   "modelo": "Skylark2 Pro Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "A geração Skylark2 ganhou um nível Turbo com janela de 8 mil tokens na plataforma Volcengine.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: Turbo 8K posterior aos Skylark2 Pro de dezembro de 2023. https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh"
  },
  {
   "data": "2024-02-22",
   "empresa": "Suno",
   "modelo": "Suno v3",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://suno.com/release-notes/v3-alpha-access-for-pro-premier-members",
   "impacto": "Primeira liberação do Suno v3, em alfa disponível aos assinantes Pro e Premier. A abertura geral veio em 21 de março.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 3 da série Suno; alfa para assinantes Pro/Premier em 22/02/2024; M1."
  },
  {
   "data": "2024-02-26",
   "empresa": "Mistral",
   "modelo": "Le Chat",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/le-chat-mistral",
   "impacto": "O assistente gratuito em beta deu acesso via navegador aos modelos da Mistral, com opções de modelo para conversar.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Assistente web em beta pública; F3."
  },
  {
   "data": "2024-02-26",
   "empresa": "Mistral",
   "modelo": "Mistral Large",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/mistral-large",
   "impacto": "O primeiro Large abriu na API com contexto de 32 mil tokens e suporte a cinco idiomas e chamadas de função.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série Large; ECI 120,01, sem recorde"
  },
  {
   "data": "2024-02-26",
   "empresa": "Mistral",
   "modelo": "Mistral Small",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/mistral-large",
   "impacto": "O nível Small foi disponibilizado na API como opção de menor latência para tarefas de texto, em paralelo ao Large.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Small"
  },
  {
   "data": "2024-02-28",
   "empresa": "Hugging Face",
   "modelo": "StarCoder2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/blog/starcoder2",
   "impacto": "A colaboração BigCode de Hugging Face, ServiceNow e NVIDIA publicou modelos de código de 3B, 7B e 15B, com preenchimento de trechos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L1: versão inteira 2 da série StarCoder; ECI 96,56 (15B), sem recorde"
  },
  {
   "data": "2024-02-28",
   "empresa": "Ideogram",
   "modelo": "Ideogram 1.0",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://ideogram.ai/features/about/",
   "impacto": "Primeira versão 1.0 do gerador de imagens do Ideogram, depois da 0.1 de 2023.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra M1: Passagem de 0.x para 1.0 (como SDXL). Acrescentado na revisão externa."
  },
  {
   "data": "2024-03-01",
   "empresa": "Groq",
   "modelo": "GroqCloud",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://groq.com/newsroom/demand-for-real-time-ai-inference-from-groq-accelerates-week-over-week",
   "impacto": "A Groq abriu um serviço de inferência com API para modelos de linguagem executados em seus aceleradores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Serviço de inferência com API própria; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-03-04",
   "empresa": "Anthropic",
   "modelo": "Claude 3 Sonnet",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/claude-3-family",
   "impacto": "Nível intermediário da família Claude 3, aberto no mesmo dia do Opus no claude.ai e na API.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N3: Irmão menor do Claude 3 Opus no mesmo anúncio (como Sonnet 4 junto do Opus 4 em 2025). Acrescentado na revisão externa."
  },
  {
   "data": "2024-03-04",
   "empresa": "Stability AI",
   "modelo": "TripoSR",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/triposr-3d-generation",
   "impacto": "O modelo de Stability AI e Tripo AI reconstrói objetos em 3D a partir de uma única imagem, com código e pesos sob licença MIT.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de reconstrução 3D; M2."
  },
  {
   "data": "2024-03-06",
   "empresa": "01.AI",
   "modelo": "Yi-9B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/01-ai/Yi",
   "impacto": "Checkpoint público de 9B da família Yi, treinado a partir do Yi-6B, com foco em código e matemática.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: novo tamanho de 9B da mesma geração; ECI 102,48, sem recorde",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-03-07",
   "empresa": "Adobe",
   "modelo": "Adobe Express com Firefly para Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/news-details/2024/new-adobe-express-mobile-app-brings-firefly-generative-ai-models-directly-into-mobile-workflows",
   "impacto": "Cliente Android do Adobe Express com preenchimento generativo, geração de imagens e efeitos de texto pelo Firefly.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente Android em beta pública no Google Play; F3. A disponibilidade geral veio em abril."
  },
  {
   "data": "2024-03-11",
   "empresa": "Cohere",
   "modelo": "Command R",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/command-r",
   "impacto": "O modelo de 35B foi otimizado para geração com recuperação de documentos e uso de ferramentas, com contexto de 128 mil tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Command R, no Azure/API"
  },
  {
   "data": "2024-03-11",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-VL",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/deepseek-ai/DeepSeek-VL",
   "impacto": "Os modelos abertos de 1,3B e 7B respondiam em texto a perguntas sobre imagens, documentos e interfaces.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Variante de visão e linguagem, com saída em texto. https://github.com/deepseek-ai/DeepSeek-VL"
  },
  {
   "data": "2024-03-11",
   "empresa": "Invoke",
   "modelo": "InvokeAI 4.0",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://github.com/invoke-ai/InvokeAI/releases/tag/v4.0.0",
   "impacto": "A quarta geração redesenhou a instalação, o gerenciador de modelos e os fluxos para geração de imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F2: Versão inteira 4; a prévia pública (RC instalável) abriu em 11/03/2024, como Qwen Code 1.0 Preview em 2026. Revisão externa.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-03-12",
   "empresa": "Deepgram",
   "modelo": "Aura",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://deepgram.com/blog/aura-text-to-speech-tts-api-voice-ai-agents-launch",
   "impacto": "Modelo de síntese de fala de baixa latência, publicado por API para agentes e outros aplicativos de voz.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de síntese de fala; M2."
  },
  {
   "data": "2024-03-13",
   "empresa": "All Hands AI",
   "modelo": "OpenHands (OpenDevin)",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/All-Hands-AI/OpenHands",
   "impacto": "Agente de programação de código aberto que planeja, edita arquivos, executa comandos e navega na web, com sandbox próprio. Foi lançado como OpenDevin e renomeado OpenHands no fim de 2024.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra F3: Agente de código aberto com sandbox próprio, lançado como OpenDevin; sem post de 500+; F3."
  },
  {
   "data": "2024-03-13",
   "empresa": "Anthropic",
   "modelo": "Claude 3 Haiku",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/claude-3-haiku",
   "impacto": "Nível de menor latência e custo da série Claude 3, com visão. Ficou disponível na API e no Claude Pro.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: Nível Haiku posterior ao Opus, ECI 117,86 ante 125,60. https://www.anthropic.com/news/claude-3-haiku"
  },
  {
   "data": "2024-03-13",
   "empresa": "Recraft",
   "modelo": "Recraft V2",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://www.recraft.ai/blog-announcements",
   "impacto": "A segunda geração de imagem e design trouxe geração de imagens e elementos gráficos com melhor aderência às instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M1: Versão inteira 2 da série Recraft (V1 de 2023); M1."
  },
  {
   "data": "2024-03-14",
   "empresa": "Baidu",
   "modelo": "ERNIE Speed 128K",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.baidu.com/ai-doc/WENXINWORKSHOP/6ltgkzya5",
   "impacto": "A edição de 128 mil tokens do modelo ERNIE Speed foi publicada na API do Qianfan.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: nível de contexto de 128K da linha Speed, no Qianfan"
  },
  {
   "data": "2024-03-14",
   "empresa": "Ollama",
   "modelo": "Suporte do Ollama a GPUs AMD",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://ollama.com/blog/amd-preview",
   "impacto": "Ollama publicou versões para Linux e Windows com aceleração em GPUs AMD compatíveis. A prévia era pública, com download disponível no anúncio.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: hn). Regra F1: 633 pts no HN: 'Ollama now supports AMD graphics cards' (id 39718558), em 15/03, um dia depois; F1."
  },
  {
   "data": "2024-03-16",
   "empresa": "01.AI",
   "modelo": "Yi-9B-200K",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/01-ai/Yi",
   "impacto": "Checkpoint de contexto longo de 200 mil tokens para o Yi de 9B.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante de contexto de 200K do Yi-9B, publicada em 16/03/2024",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-03-17",
   "empresa": "xAI",
   "modelo": "Grok-1 (pesos abertos)",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://x.ai/news/grok-os",
   "impacto": "A xAI publicou os pesos base e a arquitetura do modelo MoE de 314B sob Apache 2.0. A versão do serviço Grok estreou em 2023.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N6: Abertura dos pesos base principais do Grok-1 de 314B, depois da versão fechada. https://x.ai/news/grok-os"
  },
  {
   "data": "2024-03-18",
   "empresa": "Stability AI",
   "modelo": "Stable Video 3D",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/introducing-stable-video-3d",
   "impacto": "Os pesos publicados geram novas vistas em torno de um objeto a partir de uma imagem, úteis para reconstrução 3D.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de síntese multivista 3D; M2."
  },
  {
   "data": "2024-03-22",
   "empresa": "Runway",
   "modelo": "Lip Sync",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://runway.com/changelog",
   "impacto": "O modelo de sincronização labial animou rostos em imagens ou vídeos com base em áudio ou fala gerada.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de sincronização labial; M2."
  },
  {
   "data": "2024-03-25",
   "empresa": "Stability AI",
   "modelo": "Stable Code Instruct 3B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/introducing-stable-code-instruct-3b",
   "impacto": "A variante de instruções combinou preenchimento de código e respostas a pedidos em linguagem natural.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante de instruções da Stable Code 3B"
  },
  {
   "data": "2024-03-26",
   "empresa": "Adobe",
   "modelo": "Adobe Firefly Services",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/news-details/2024/adobe-introduces-firefly-services-and-custom-models-to-accelerate-enterprise-content-creation-and-production",
   "impacto": "A Adobe ofereceu uma plataforma de APIs para automatizar geração de imagens, edição e adaptação de criativos no fluxo de trabalho empresarial.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Plataforma de APIs com acesso próprio; F3."
  },
  {
   "data": "2024-03-27",
   "empresa": "Databricks",
   "modelo": "DBRX",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.databricks.com/blog/introducing-dbrx-new-state-art-open-llm",
   "impacto": "O modelo de mistura de especialistas publicou pesos base e Instruct de 132B parâmetros totais, com 36B ativos por token.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série DBRX; pesos abertos; sem nota no ECI até 2024",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-03-28",
   "empresa": "AI21",
   "modelo": "Jamba",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.ai21.com/blog/announcing-jamba/",
   "impacto": "A AI21 abriu pesos do modelo híbrido Transformer e Mamba, com mistura de especialistas e janela longa.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série Jamba; pesos abertos"
  },
  {
   "data": "2024-03-28",
   "empresa": "Alibaba",
   "modelo": "Qwen1.5-MoE",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen-moe/",
   "impacto": "O primeiro Qwen1.5 com mistura de especialistas abriu os pesos de uma variante que ativa 2,7B parâmetros por token.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante de arquitetura MoE da versão 1.5. https://qwenlm.github.io/blog/qwen-moe/"
  },
  {
   "data": "2024-03-31",
   "empresa": "Mozilla",
   "modelo": "llamafile v0.7",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.com/mozilla-ai/llamafile/releases/tag/0.7",
   "impacto": "Versão pública do llamafile que introduziu rotinas de multiplicação de matrizes mais rápidas para inferência em CPU e suporte a BF16 e AVX-512. O post aponta para a apresentação técnica da autora da versão, com medições do llamafile v0.7.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: hn). Regra F3: Versão 0.x de produto já na régua; a F1 vale para produto, cliente, extensão ou recurso, não para versão menor. Revisão externa.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-04-02",
   "empresa": "Alibaba",
   "modelo": "Qwen1.5-32B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen1.5-32b/",
   "impacto": "Os pesos de 32B preencheram uma faixa intermediária entre os tamanhos de 14B e 72B, com variantes base e de chat.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: (N1/N2 examinadas) Novo tamanho intermediário de Qwen1.5, sem ECI para demonstrar ganho. https://qwenlm.github.io/blog/qwen1.5-32b/"
  },
  {
   "data": "2024-04-03",
   "empresa": "Stability AI",
   "modelo": "Stable Audio 2.0",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://stability.ai/news-updates/stable-audio-2-0",
   "impacto": "A segunda geração passou a criar músicas de até três minutos em estéreo e a transformar áudio fornecido como referência.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 2 da série Stable Audio; M1."
  },
  {
   "data": "2024-04-04",
   "empresa": "Cohere",
   "modelo": "Command R+",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/command-r-plus-microsoft-azure",
   "impacto": "O nível maior da família Command R reforçou uso de ferramentas e geração com citações de documentos recuperados.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: nova linha Command R+; o + não muda o número da versão"
  },
  {
   "data": "2024-04-04",
   "empresa": "JetBrains",
   "modelo": "JetBrains AI Assistant 2024.1",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.jetbrains.com/blog/2024/04/04/jetbrains-ai-assistant-2024-1-updates/",
   "impacto": "A versão trouxe melhorias na geração de testes e completude de linhas de código. O AI Assistant passou a ser distribuído como plugin separado.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Número de versão por ano civil, não geração nova (Codestral 25.01 e o AI Assistant 2025.1 não viraram marco em 2025). Revisão externa."
  },
  {
   "data": "2024-04-07",
   "empresa": "Peking University",
   "modelo": "Open-Sora Plan v1.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/PKU-YuanGroup/Open-Sora-Plan",
   "impacto": "Primeira versão utilizável do gerador aberto de vídeo por texto, com pesos para diferentes resoluções e durações.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova aberta de vídeo; M2.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-04-08",
   "empresa": "Stability AI",
   "modelo": "Stable LM 2 12B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/introducing-stable-lm-2-12b",
   "impacto": "A edição de 12B expandiu a família aberta Stable LM 2 para um tamanho intermediário multilíngue.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: novo tamanho de 12B da versão 2"
  },
  {
   "data": "2024-04-09",
   "empresa": "Google",
   "modelo": "CodeGemma",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/en/gemma-family-expands-with-models-tailored-for-developers-and-researchers/",
   "impacto": "Variante da família Gemma para completar e gerar código, publicada com pesos de 2B e 7B.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante aberta de Gemma para código, com dois tamanhos. https://developers.googleblog.com/en/gemma-family-expands-with-models-tailored-for-developers-and-researchers/"
  },
  {
   "data": "2024-04-09",
   "empresa": "Google",
   "modelo": "Gemini 1.5 Pro",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-cloud-next-2024-generative-ai-gemini/",
   "impacto": "A prévia pública no Vertex AI aceitou texto, imagens, áudio e vídeo em um contexto longo. A prévia anunciada em fevereiro era limitada.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Versão 1.5 abriu em prévia pública em 9/4. A de 15/2 era privada. ECI 125,46 para o Pro de maio. https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-cloud-next-2024-generative-ai-gemini/"
  },
  {
   "data": "2024-04-09",
   "empresa": "Google",
   "modelo": "RecurrentGemma",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/en/gemma-family-expands-with-models-tailored-for-developers-and-researchers/",
   "impacto": "Modelo aberto com arquitetura recorrente combinada a atenção local, voltado à inferência com menor consumo de memória.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante de arquitetura recorrente da família Gemma. https://developers.googleblog.com/en/gemma-family-expands-with-models-tailored-for-developers-and-researchers/"
  },
  {
   "data": "2024-04-09",
   "empresa": "OpenAI",
   "modelo": "GPT-4 Turbo com visão",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "O snapshot de abril levou a visão à versão estável do GPT-4 Turbo na API, com suporte a chamadas de função e modo JSON para solicitações com imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N7: Snapshot de abril com ECI 125,91, recorde geral acima dos 125,60 do Claude 3 Opus. https://developers.openai.com/api/docs/changelog"
  },
  {
   "data": "2024-04-09",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM-XComposer2-4KHD",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/InternLM/InternLM-XComposer",
   "impacto": "A variante de 7B aceita imagens em alta resolução, inclusive conteúdo em 4K, para diálogo em texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante de alta resolução da XComposer2"
  },
  {
   "data": "2024-04-10",
   "empresa": "H2O.ai",
   "modelo": "H2O-Danube2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://h2o.ai/company/press-media/2024/H2O-Danube2-1-8B-Achieves-Top-Ranking-for-2-Billion-Parameters-Range/",
   "impacto": "Segunda geração do Danube, de 1,8B, com pesos abertos.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra L1: Versão inteira 2 da série Danube (data até a qual o acesso público está comprovado). Acrescentado na revisão externa.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-04-10",
   "empresa": "Mistral",
   "modelo": "Mixtral 8x22B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://mistral.ai/news/mixtral-8x22b",
   "impacto": "O modelo MoE ampliou a família Mixtral com oito especialistas de 22B, contexto de 64 mil tokens e pesos Apache 2.0.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N7: Recorde dos abertos na ECI (118,79); pesos base por torrent em 10/04/2024. Revisão externa (Astra)."
  },
  {
   "data": "2024-04-10",
   "empresa": "Udio",
   "modelo": "Udio v1.0",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.prnewswire.com/news-releases/former-google-deepmind-researchers-assemble-luminaries-across-music-and-tech-to-launch-udio-a-new-ai-powered-app-that-allows-anyone-to-create-extraordinary-music-in-an-instant-302113166.html",
   "impacto": "A primeira geração musical da Udio abriu no aplicativo web para criar música com voz e instrumentação a partir de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de música; M2."
  },
  {
   "data": "2024-04-11",
   "empresa": "OpenBMB",
   "modelo": "MiniCPM (abril)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/OpenBMB/MiniCPM",
   "impacto": "O lançamento ampliou a família com uma versão de 1B e outra de 2B que aceita até 128 mil tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: atualização de abril com MiniCPM-1B e MiniCPM-2B-128K",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-04-11",
   "empresa": "OpenBMB",
   "modelo": "MiniCPM-MoE",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/OpenBMB/MiniCPM",
   "impacto": "A variante aberta de oito especialistas de 2B ofereceu outra arquitetura para a família MiniCPM.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante MoE 8x2B da família, no mesmo anúncio de 11/04/2024",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-04-15",
   "empresa": "Reka",
   "modelo": "Reka Core",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://publications.reka.ai/reka-core-press-release.pdf#page=1",
   "impacto": "O nível superior acrescentou análise de texto, imagens, vídeo e áudio a um modelo voltado a tarefas gerais e programação.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série Core; API e on-premise"
  },
  {
   "data": "2024-04-16",
   "empresa": "Alibaba",
   "modelo": "CodeQwen1.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/codeqwen1.5/",
   "impacto": "Versão de 7B com pesos base e chat para geração, preenchimento e edição de código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante de código de Qwen1.5-7B, ECI 75,91. https://qwenlm.github.io/blog/codeqwen1.5/"
  },
  {
   "data": "2024-04-17",
   "empresa": "Allen AI",
   "modelo": "OLMo 7B 1.7",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.allenai.org/release_notes/olmo-release-notes",
   "impacto": "A edição de abril dobrou a janela de contexto para 4.096 tokens e usou uma nova versão dos dados Dolma.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: atualização de abril (OLMo 7B April 2024), contexto de 4.096 tokens"
  },
  {
   "data": "2024-04-17",
   "empresa": "MiniMax",
   "modelo": "abab6.5",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.minimax.io/news/abab65-series",
   "impacto": "A nova série de texto trouxe os níveis abab6.5 e abab6.5s, com opções de contexto longo para geração e diálogo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N1: Estreia da versão principal abab6.5, representada pelo modelo 6.5 com o 6.5s no mesmo lançamento. https://www.minimax.io/news/abab65-series"
  },
  {
   "data": "2024-04-17",
   "empresa": "MiniMax",
   "modelo": "abab6.5s",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.minimax.io/news/abab65-series",
   "impacto": "Versão mais rápida do abab6.5, lançada no mesmo anúncio.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N3: Irmão menor do abab6.5. Acrescentado na revisão externa."
  },
  {
   "data": "2024-04-17",
   "empresa": "Stability AI",
   "modelo": "Stable Diffusion 3",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://stability.ai/news-updates/stable-diffusion-3-api",
   "impacto": "A API abriu a geração 3 e o nível Turbo, com arquitetura de transformador de difusão e melhor renderização de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 3 da série Stable Diffusion; API aberta em 17/04/2024; M1."
  },
  {
   "data": "2024-04-18",
   "empresa": "Adobe",
   "modelo": "Adobe Express com Firefly para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/news-details/2024/all-new-adobe-express-mobile-app-with-firefly-ai-now-available-to-millions-empowering-them-to-create-standout-content-on-the-go",
   "impacto": "Cliente iOS do Adobe Express com criação e preenchimento de imagens, efeitos de texto e geração de modelos gráficos pelo Firefly.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente iOS em disponibilidade geral; F3."
  },
  {
   "data": "2024-04-18",
   "empresa": "Hume AI",
   "modelo": "Empathic Voice Interface (EVI)",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.hume.ai/blog/introducing-hume-evi-api",
   "impacto": "Primeira versão pública do modelo conversacional de voz da Hume, com ajuste de tom, detecção de turnos e suporte a interrupções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de voz conversacional; M2."
  },
  {
   "data": "2024-04-18",
   "empresa": "Hume AI",
   "modelo": "Hume EVI API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.hume.ai/blog/introducing-hume-evi-api",
   "impacto": "O acesso geral à API permitiu integrar conversação por voz com interpretação de sinais expressivos e configurar o modelo de linguagem usado no diálogo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: API de voz com acesso próprio; F3."
  },
  {
   "data": "2024-04-18",
   "empresa": "Meta",
   "modelo": "Meta AI para web",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/?who=meta",
   "impacto": "O assistente da Meta ganhou cliente web em meta.ai, com respostas do Llama 3 e criação de imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente web em meta.ai; F3."
  },
  {
   "data": "2024-04-22",
   "empresa": "Synthesia",
   "modelo": "EXPRESS-1",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.synthesia.io/post/expressive-avatars-powered-by-synthesias-new-express1-model-are-here",
   "impacto": "O modelo passou a animar avatares com expressões, gestos e entonação condicionados ao texto da fala.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de avatares expressivos; M2.",
   "pais": "Reino Unido",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2024-04-23",
   "empresa": "Adobe",
   "modelo": "Firefly Image 3 Model",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://blog.adobe.com/en/publish/2024/04/23/adobe-advances-creative-ideation-with-new-firefly-image-3-model",
   "impacto": "A terceira geração estreou em beta no Firefly, Photoshop e InDesign, com melhorias de fotorrealismo, detalhe e composição.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 3 da série Firefly Image; M1."
  },
  {
   "data": "2024-04-24",
   "empresa": "Apple",
   "modelo": "OpenELM",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/apple/OpenELM/commit/7d53f8903df0d41c23e212e0bad341e8be6629bd",
   "impacto": "A Apple abriu os pesos de modelos compactos de 270M, 450M, 1,1B e 3B, com código de treinamento divulgado para pesquisa.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série OpenELM; pesos abertos para pesquisa"
  },
  {
   "data": "2024-04-24",
   "empresa": "Snowflake",
   "modelo": "Snowflake Arctic",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/Snowflake-Labs/snowflake-arctic",
   "impacto": "A Snowflake publicou pesos base e Instruct de seu modelo MoE para tarefas empresariais, incluindo código SQL.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Arctic; pesos abertos",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-04-25",
   "empresa": "Alibaba",
   "modelo": "Qwen1.5-110B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen1.5-110b/",
   "impacto": "Tamanho de 110B com pesos base e chat, liberado depois do 72B, com desempenho melhor em avaliações de diálogo da equipe.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: (N1/N2 examinadas) 110B saiu 81 dias depois do Qwen1.5, sem ECI para demonstrar ganho. https://qwenlm.github.io/blog/qwen1.5-110b/"
  },
  {
   "data": "2024-04-25",
   "empresa": "HPC-AI Tech",
   "modelo": "Open-Sora 1.1",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/hpcaitech/Open-Sora",
   "impacto": "A versão abriu pesos e demonstração para gerar vídeos de 2 a 15 segundos com diferentes resoluções e proporções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.1; M2.",
   "pais": "Singapura",
   "grupo": "OUTROS PAÍSES"
  },
  {
   "data": "2024-04-26",
   "empresa": "iFlytek",
   "modelo": "Spark V3.5 (abril)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://disc.static.szse.cn/disc/disk03/finalpage/2025-06-17/313526f5-932c-4069-a893-1744f90e394d.PDF#page=13",
   "impacto": "Atualização do Spark com ampliação do processamento de insumos multimodais e longos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: atualização de abril do Spark V3.5"
  },
  {
   "data": "2024-05-01",
   "empresa": "Anthropic",
   "modelo": "Claude para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/team-plan-and-ios",
   "impacto": "O primeiro cliente móvel do Claude trouxe sincronização de conversas e envio de imagens da câmera ou biblioteca.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Primeiro cliente móvel do Claude; F3."
  },
  {
   "data": "2024-05-02",
   "empresa": "AI21",
   "modelo": "Jamba-Instruct",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.ai21.com/blog/announcing-jamba-instruct/",
   "impacto": "O Jamba ajustado para instruções abriu no AI21 Studio para aplicações com contexto longo e uso comercial.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante de instruções do Jamba, aberta no AI21 Studio"
  },
  {
   "data": "2024-05-06",
   "empresa": "IBM",
   "modelo": "Granite Code",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://research.ibm.com/blog/granite-code-models-open-source",
   "impacto": "A IBM abriu modelos de código de 3B, 8B, 20B e 34B para geração, explicação e edição de código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série especializada Granite Code; pesos abertos"
  },
  {
   "data": "2024-05-07",
   "empresa": "Amazon",
   "modelo": "Amazon Bedrock Studio",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2024/05/amazon-bedrock-studio-preview/",
   "impacto": "A prévia ofereceu um ambiente web para equipes criarem e testarem aplicativos generativos sobre o Bedrock.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Ambiente web de equipes sobre o Bedrock; F3."
  },
  {
   "data": "2024-05-07",
   "empresa": "Amazon",
   "modelo": "Amazon Titan Text Premier",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2024/05/amazon-titan-text-premier-amazon-bedrock/",
   "impacto": "O nível Premier da família Titan ofereceu contexto de 32 mil tokens e integração a bases de conhecimento do Bedrock.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: nível Premier da série Titan Text, publicado em 07/05/2024"
  },
  {
   "data": "2024-05-08",
   "empresa": "Google",
   "modelo": "AlphaFold 3",
   "categoria": "outros",
   "sugestao": "marco",
   "referencia": "https://deepmind.google/science/alphafold/",
   "impacto": "A terceira geração expandiu a previsão de estruturas moleculares a mais tipos de interação. O AlphaFold Server ofereceu acesso gratuito para pesquisa não comercial.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M1: Versão inteira 3 da série AlphaFold; M1."
  },
  {
   "data": "2024-05-10",
   "empresa": "Google",
   "modelo": "Gemini 1.5 Flash",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-gemma-developer-updates-may-2024/",
   "impacto": "Modelo multimodal com contexto de um milhão de tokens, otimizado para latência e custo menores do que o 1.5 Pro.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N3: Nível menor da versão 1.5, em prévia na API em 10/5 segundo o changelog. ECI 120,69 ante 125,46. https://ai.google.dev/gemini-api/docs/changelog#05-10-24"
  },
  {
   "data": "2024-05-13",
   "empresa": "01.AI",
   "modelo": "Yi-1.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/01-ai/Yi-1.5/blob/main/README.md",
   "impacto": "A revisão abriu pesos de 6B, 9B e 34B, com melhorias em matemática, código e seguimento de instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 1.5 da série Yi (6B, 9B e 34B)",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-05-13",
   "empresa": "OpenAI",
   "modelo": "ChatGPT para macOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/hello-gpt-4o/",
   "impacto": "O cliente de Mac abriu para assinantes Plus, com acesso por atalho de teclado e envio de capturas de tela para o chat.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente macOS para assinantes Plus; F3."
  },
  {
   "data": "2024-05-13",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.tii.ae/news/falcon-2-uaes-technology-innovation-institute-releases-new-ai-model-series-outperforming-metas",
   "impacto": "A segunda geração textual Falcon abriu pesos de 11B com treinamento multilíngue.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 2 da série Falcon; ECI 99,73 (11B)"
  },
  {
   "data": "2024-05-14",
   "empresa": "Google",
   "modelo": "PaliGemma",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-gemma-developer-updates-may-2024/",
   "impacto": "Modelo de visão e linguagem com pesos disponíveis para adaptação a legendas, perguntas sobre imagens e outras tarefas visuais.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Variante visual da família Gemma que responde em texto. https://blog.google/innovation-and-ai/technology/developers-tools/gemini-gemma-developer-updates-may-2024/"
  },
  {
   "data": "2024-05-14",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon 2 VLM",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://falconllm.tii.ae/falcon.html",
   "impacto": "A variante visual de 11B combinou uma imagem de entrada com texto para produzir descrições e respostas em linguagem natural.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante visual da Falcon 2"
  },
  {
   "data": "2024-05-14",
   "empresa": "Tencent",
   "modelo": "Hunyuan-DiT",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/Tencent-Hunyuan/HunyuanDiT",
   "impacto": "Modelo de difusão com pesos publicados e compreensão de descrições em chinês e inglês para gerar imagens em várias resoluções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de imagem; M2."
  },
  {
   "data": "2024-05-15",
   "empresa": "ByteDance",
   "modelo": "Doubao Lite",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "Nível menor da família Doubao, lançado junto com o Doubao Pro na plataforma Ark.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N3: Irmão menor do Doubao Pro. Acrescentado na revisão externa."
  },
  {
   "data": "2024-05-15",
   "empresa": "ByteDance",
   "modelo": "Doubao Pro",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "Estreia da linha Doubao no serviço Ark com opções de contexto de 4 mil e 128 mil tokens e variantes de diálogo e chamadas de função.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N1: Estreia identificada pelo changelog da família de API Doubao, representada pelo Pro, com Lite no mesmo anúncio. https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh"
  },
  {
   "data": "2024-05-16",
   "empresa": "Baidu",
   "modelo": "ERNIE 3.5 128K",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.baidu.com/ai-doc/WENXINWORKSHOP/om5aq2brc",
   "impacto": "A variante de contexto longo do ERNIE 3.5 passou a aceitar até 128 mil tokens no Qianfan.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante de contexto de 128K da versão 3.5"
  },
  {
   "data": "2024-05-16",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V2-Lite",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/deepseek-ai/DeepSeek-V2",
   "impacto": "Versão menor (16B) do DeepSeek-V2, com pesos abertos.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N3: Tamanho menor da versão V2, dez dias depois. Acrescentado na revisão externa."
  },
  {
   "data": "2024-05-17",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V2-0517",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "Atualização do DeepSeek-V2 na API.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N4: Atualização de modelo já na régua. Acrescentado na revisão externa."
  },
  {
   "data": "2024-05-21",
   "empresa": "Microsoft",
   "modelo": "Phi-3 Small e Medium",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://azure.microsoft.com/en-us/blog/new-models-added-to-the-phi-3-family-available-on-microsoft-azure/",
   "impacto": "Os tamanhos de 7B e 14B ficaram disponíveis junto com opções de contexto longo, após a estreia do Phi-3-mini.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: níveis Small (7B) e Medium (14B) da versão 3; ECI 116,38 e 114,26"
  },
  {
   "data": "2024-05-21",
   "empresa": "Microsoft",
   "modelo": "Phi-3 Vision",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://azure.microsoft.com/en-us/blog/new-models-added-to-the-phi-3-family-available-on-microsoft-azure/",
   "impacto": "A versão de 4,2B parâmetros recebeu imagens e texto e gerou descrições e respostas em linguagem natural.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante multimodal da versão 3, no mesmo anúncio de 21/05/2024"
  },
  {
   "data": "2024-05-22",
   "empresa": "Baichuan",
   "modelo": "Baichuan 4",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.bsia.org.cn/site/content/26953.html",
   "impacto": "A quarta geração chegou à API para desenvolvedores e serviu de base ao assistente Baixiaoying.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L1: versão inteira 4 da série Baichuan; API para desenvolvedores e app Baixiaoying",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-05-22",
   "empresa": "Baichuan",
   "modelo": "Baixiaoying",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.bsia.org.cn/site/content/26953.html",
   "impacto": "O assistente abriu na web e nas lojas móveis para busca, resumo de documentos e geração de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Assistente com site e aplicativos próprios; F3.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-05-22",
   "empresa": "Mistral",
   "modelo": "Mistral 7B v0.3",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/mistralai/Mistral-7B-v0.3/commits/main",
   "impacto": "O novo checkpoint de 7B trouxe tokenizador atualizado, vocabulário maior e uma versão de instruções com suporte a chamadas de ferramenta.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 0.3 da série Mistral 7B, com tokenizador novo"
  },
  {
   "data": "2024-05-23",
   "empresa": "Cohere",
   "modelo": "Aya 23",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/aya23",
   "impacto": "A Cohere For AI publicou pesos de 8B e 35B com foco em geração em 23 idiomas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Aya; 23 é o número de idiomas, não a versão"
  },
  {
   "data": "2024-05-24",
   "empresa": "Suno",
   "modelo": "Suno v3.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://suno.com/release-notes",
   "impacto": "Acesso antecipado para assinantes, com músicas de até quatro minutos e estrutura musical mais consistente. Tornou-se geral em 30 de maio.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 3.5; M2."
  },
  {
   "data": "2024-05-27",
   "empresa": "Peking University",
   "modelo": "Open-Sora Plan v1.1.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/PKU-YuanGroup/Open-Sora-Plan",
   "impacto": "A versão aberta aumentou a qualidade e a duração dos vídeos produzidos pelo projeto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.1.0; M2.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-05-29",
   "empresa": "Mistral",
   "modelo": "Codestral 24.05",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/codestral",
   "impacto": "O modelo aberto de 22B estreou com geração e preenchimento de código em mais de 80 linguagens e API própria para inferência.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série Codestral; 24.05 é numeração por data"
  },
  {
   "data": "2024-05-30",
   "empresa": "Tencent",
   "modelo": "Tencent Hunyuan",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://developer.cloud.tencent.com/article/2332825",
   "impacto": "O primeiro modelo de linguagem Hunyuan passou a ser oferecido a clientes externos via Tencent Cloud, com geração em chinês e assistência a tarefas empresariais.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Estreia pública comprovada da linha Hunyuan no app Yuanbao. Em setembro, a oferta era empresarial e o assistente exigia aprovação. https://www.tencent.com/tencent-unveils-hunyuan-its-proprietary-large-foundation-model-on-tencent-cloud/ https://static.www.tencent.com/uploads/2024/08/14/027889ef78b4ed2b83337dd4a7c2ffef.pdf#page=3 https://finance.ifeng.com/c/8a0QAAObsHk"
  },
  {
   "data": "2024-05-30",
   "empresa": "Tencent",
   "modelo": "Tencent Yuanbao",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://developer.cloud.tencent.com/article/2424363?policyId=1004",
   "impacto": "O aplicativo de consumo baseado no Hunyuan chegou às lojas, com chat, busca e leitura de documentos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo próprio nas lojas; F3."
  },
  {
   "data": "2024-05-31",
   "empresa": "Cartesia",
   "modelo": "Sonic",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.cartesia.ai/blog/sonic?continueFlag=06e330586809a3d0d477c7c5ebfec46d",
   "impacto": "A Cartesia abriu um modelo de síntese de voz de baixa latência com API e ambiente de testes na web.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de síntese de voz; M2."
  },
  {
   "data": "2024-05-31",
   "empresa": "ElevenLabs",
   "modelo": "Sound Effects",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://note.com/npaka/n/n02c39c194fa6?magazine_key=m1b9a3f8a79fe",
   "impacto": "Primeiro modelo de efeitos sonoros da ElevenLabs, que gera efeitos, ambientes e pequenos trechos de áudio a partir de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de efeitos sonoros; M2."
  },
  {
   "data": "2024-06-03",
   "empresa": "Skywork AI",
   "modelo": "Skywork-MoE",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/SkyworkAI/Skywork-MoE",
   "impacto": "A equipe publicou o modelo base de mistura de especialistas Skywork-MoE, voltado a geração de texto e tarefas gerais de linguagem.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da linha Skywork-MoE",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-06-04",
   "empresa": "Sourcegraph",
   "modelo": "Cody para JetBrains",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://sourcegraph.com/blog/cody-for-jetbrains-is-generally-available",
   "impacto": "A extensão para IDEs JetBrains passou a oferecer autocompletar multilinha, edições e busca contextual em repositórios.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Extensão para os IDEs JetBrains; F3."
  },
  {
   "data": "2024-06-05",
   "empresa": "Stability AI",
   "modelo": "Stable Audio Open",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/introducing-stable-audio-open",
   "impacto": "Os primeiros pesos da série aberta geram amostras e efeitos sonoros de até 47 segundos a partir de descrições.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova aberta de áudio; M2."
  },
  {
   "data": "2024-06-05",
   "empresa": "Zhipu AI",
   "modelo": "GLM-4-9B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/zai-org/GLM-4",
   "impacto": "A Zhipu publicou pesos base e chat do GLM-4 em 9B, incluindo uma variante de contexto de um milhão de tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N6: Primeira abertura dos pesos generalistas principais da geração GLM-4, que já tinha serviço fechado. https://github.com/zai-org/GLM-4"
  },
  {
   "data": "2024-06-05",
   "empresa": "Zhipu AI",
   "modelo": "GLM-4V-9B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/zai-org/GLM-4",
   "impacto": "A variante aberta de visão usa imagens e texto para responder a perguntas sobre documentos, gráficos e fotos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante de visão e linguagem que responde em texto, com pesos próprios da geração GLM-4. https://github.com/zai-org/GLM-4"
  },
  {
   "data": "2024-06-07",
   "empresa": "Alibaba",
   "modelo": "Qwen2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://qwenlm.github.io/blog/qwen2/",
   "impacto": "A segunda geração abriu cinco opções de pesos base e Instruct, incluindo modelos densos e um MoE, com mais suporte a idiomas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Estreia aberta do Qwen2, liderada pelo 72B (ECI 122,41, também recorde aberto). https://qwenlm.github.io/blog/qwen2/"
  },
  {
   "data": "2024-06-12",
   "empresa": "Luma",
   "modelo": "Ray1",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.youtube.com/watch?v=Zb3tffmBPRE",
   "impacto": "O primeiro modelo de vídeo da Luma ficou disponível no Dream Machine para gerar clipes a partir de texto e imagem.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova; primeiro modelo no Dream Machine; M2."
  },
  {
   "data": "2024-06-12",
   "empresa": "Stability AI",
   "modelo": "Stable Diffusion 3 Medium",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stable-diffusion-3-medium",
   "impacto": "A versão Medium de 2B foi a primeira da geração 3 com pesos disponíveis para execução local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Nível Medium da versão 3, com pesos abertos; M2."
  },
  {
   "data": "2024-06-13",
   "empresa": "Baidu",
   "modelo": "ERNIE 3.5 (0613)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.baidu.com/ai-doc/WENXINWORKSHOP/om5aq2brc",
   "impacto": "O snapshot de 8 mil tokens melhorou processamento de informação, escrita de código e conversas em vários turnos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: snapshot 0613 da versão 3.5"
  },
  {
   "data": "2024-06-13",
   "empresa": "Tencent",
   "modelo": "Hunyuan-DiT v1.1",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/Tencent-Hunyuan/HunyuanDiT",
   "impacto": "A revisão publicou pesos que reduziram saturação excessiva e aparição de marcas em imagens geradas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.1; M2."
  },
  {
   "data": "2024-06-14",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-Coder-V2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "A série aberta de código ganhou variantes de 16B e 236B, contexto de 128 mil tokens e suporte a mais linguagens de programação.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Variante Coder da V2, aberta na API em 14/6, antes da publicação de pesos anunciada em 17/6. https://api-docs.deepseek.com/updates/"
  },
  {
   "data": "2024-06-15",
   "empresa": "ByteDance",
   "modelo": "Doubao Pro 32K",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "A série Pro ganhou uma opção de 32 mil tokens para geração e diálogo, incluindo uma variante com busca.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: Novo nível de contexto da família Pro, publicado com variante de busca. https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh"
  },
  {
   "data": "2024-06-18",
   "empresa": "Microsoft",
   "modelo": "Florence-2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/microsoft/Florence-2-large",
   "impacto": "Família aberta de modelos de visão e linguagem com 0,23B e 0,77B de parâmetros, treinada para legendas, detecção de objetos, segmentação e perguntas sobre imagens. Pesos e código foram liberados sob MIT.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra L1: versão inteira 2 da série Florence, após a Florence-1; pesos e código sob MIT"
  },
  {
   "data": "2024-06-25",
   "empresa": "ByteDance",
   "modelo": "Doubao Speech Synthesis",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "Modelo de síntese de voz que ajusta entonação e ritmo ao texto, disponibilizado no Volcengine.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de síntese de fala no Volcengine; M2."
  },
  {
   "data": "2024-06-25",
   "empresa": "ByteDance",
   "modelo": "Doubao Text-to-Image",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "O Volcengine adicionou um modelo de geração de imagens a partir de texto com estilos para diferentes cenários.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de texto para imagem no Volcengine; M2."
  },
  {
   "data": "2024-06-25",
   "empresa": "ByteDance",
   "modelo": "Doubao Voice Cloning",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "Modelo de personalização de voz lançado com API própria no Volcengine.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de clonagem de voz com API própria; M2."
  },
  {
   "data": "2024-06-25",
   "empresa": "ElevenLabs",
   "modelo": "ElevenReader para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/introducing-elevenlabs-reader-app",
   "impacto": "O aplicativo converte artigos, documentos e outros textos em áudio para escuta no iPhone.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo próprio para iOS; F3."
  },
  {
   "data": "2024-06-27",
   "empresa": "Google",
   "modelo": "Gemma 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://developers.googleblog.com/new-features-for-the-gemini-api-and-google-ai-studio/",
   "impacto": "A segunda geração aberta estreou com pesos de 9B e 27B, com opções pré-treinadas e ajustadas para instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N6: Abertura principal do Gemma 2, com 27B (ECI 118,73) e 9B, pelo mesmo critério dos Gemma 3 e 4. https://blog.google/innovation-and-ai/technology/developers-tools/new-gemma-2/"
  },
  {
   "data": "2024-06-27",
   "empresa": "iFlytek",
   "modelo": "Spark V4.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.iflytek.com/en/news-events/news/214.html",
   "impacto": "A quarta geração generalista do Spark foi liberada ao público após treinamento no sistema de computação FlyingStar One.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 4 da série Spark, após a 3.5"
  },
  {
   "data": "2024-06-28",
   "empresa": "Baidu",
   "modelo": "ERNIE 4.0 Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ir.baidu.com/news-releases/news-release-details/baidu-announces-second-quarter-2024-results/",
   "impacto": "O nível Turbo trouxe custo e latência menores à família ERNIE 4.0 para tarefas de linguagem na nuvem da Baidu.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: nível Turbo da versão 4.0"
  },
  {
   "data": "2024-06-28",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V2-0628",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "A DeepSeek atualizou o chat V2 com uma base treinada para código, melhorando geração de código e raciocínio.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot datado do DeepSeek-V2-Chat no changelog da API. https://api-docs.deepseek.com/updates/"
  },
  {
   "data": "2024-07-01",
   "empresa": "Baidu",
   "modelo": "ERNIE 3.5 (0701)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.baidu.com/ai-doc/WENXINWORKSHOP/om5aq2brc",
   "impacto": "O snapshot de julho atualizou o modelo de 8 mil tokens com melhorias em cálculo e raciocínio lógico.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: snapshot 0701 da versão 3.5"
  },
  {
   "data": "2024-07-01",
   "empresa": "Runway",
   "modelo": "Gen-3 Alpha",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://runway.com/changelog",
   "impacto": "A terceira geração de vídeo abriu no Runway com maior coerência temporal e melhor representação de movimento em clipes criados a partir de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 3 da série Gen; disponibilidade geral em 01/07/2024; M1."
  },
  {
   "data": "2024-07-01",
   "empresa": "Suno",
   "modelo": "Suno para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://suno.com/blog/suno-for-mobile",
   "impacto": "O primeiro aplicativo móvel da Suno abriu a geração de música no iPhone, inicialmente nos Estados Unidos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Primeiro aplicativo móvel da Suno; F3."
  },
  {
   "data": "2024-07-03",
   "empresa": "Kyutai",
   "modelo": "Moshi",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://kyutai.org/cp_moshi.pdf?trk=public_post_comment-text#page=1",
   "impacto": "O protótipo de conversação por voz ficou disponível em demonstração online, com escuta e fala simultâneas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova; demonstração pública em 03/07/2024 (pesos em 18/09); M2."
  },
  {
   "data": "2024-07-03",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM-XComposer2.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/InternLM/InternLM-XComposer",
   "impacto": "A versão de 7B abriu pesos para compreensão de imagens e interações multimodais com contexto maior.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 2.5 da série XComposer"
  },
  {
   "data": "2024-07-03",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM2.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/InternLM/InternLM",
   "impacto": "A atualização abriu pesos de 7B, incluindo uma versão de chat para contextos de até um milhão de tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: versão decimal 2.5 da série InternLM"
  },
  {
   "data": "2024-07-04",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternVL2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/OpenGVLab/InternVL",
   "impacto": "A segunda geração de visão e linguagem abriu checkpoints em diferentes tamanhos para responder sobre imagens, documentos e vídeo. A família inclui versão com base própria InternLM2.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 2 da série InternVL, com base própria InternLM2"
  },
  {
   "data": "2024-07-05",
   "empresa": "OpenBMB",
   "modelo": "MiniCPM-S",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/OpenBMB/MiniCPM",
   "impacto": "O modelo de 1B explorou esparsidade nas camadas de alimentação para reduzir o custo computacional de inferência.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante esparsa de 1B da família MiniCPM",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-07-05",
   "empresa": "Zhipu AI",
   "modelo": "CodeGeeX4-ALL-9B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/zai-org/codegeex4-all-9b/commits/main",
   "impacto": "Modelo aberto de código de 9B da linha CodeGeeX, com complementação, respostas sobre repositórios e chamadas de funções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante aberta de código sobre o GLM-4 da própria Zhipu. https://huggingface.co/zai-org/codegeex4-all-9b"
  },
  {
   "data": "2024-07-06",
   "empresa": "Kuaishou",
   "modelo": "Kolors",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/Kwai-Kolors/Kolors",
   "impacto": "O gerador de imagens bilíngue, em chinês e inglês, foi distribuído com pesos públicos pela Kuaishou.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de imagem com pesos públicos; M2."
  },
  {
   "data": "2024-07-16",
   "empresa": "Anthropic",
   "modelo": "Claude para Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://claude.com/resources/articles/android-app",
   "impacto": "O app levou ao Android o chat com Claude, a análise de imagens e a sincronização com a web.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Cliente Android do Claude; F3."
  },
  {
   "data": "2024-07-16",
   "empresa": "Hugging Face",
   "modelo": "SmolLM",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/blog/smollm",
   "impacto": "A primeira família de modelos para uso local trouxe tamanhos de 135M, 360M e 1,7B e pesos disponíveis para download.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série SmolLM"
  },
  {
   "data": "2024-07-16",
   "empresa": "Mistral",
   "modelo": "Codestral Mamba",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.mistral.ai/resources/release-notes",
   "impacto": "O modelo de código de 7B com arquitetura de espaço de estados foi publicado com pesos abertos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante de arquitetura Mamba da série Codestral"
  },
  {
   "data": "2024-07-16",
   "empresa": "Mistral",
   "modelo": "Mathstral",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.mistral.ai/resources/release-notes",
   "impacto": "O modelo aberto de 7B partiu da família Mistral para resolver problemas de matemática e raciocínio científico.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série Mathstral"
  },
  {
   "data": "2024-07-17",
   "empresa": "H2O.ai",
   "modelo": "H2O-Danube3",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://h2o.ai/company/press-media/2024/h2o-announces-the-launch-of-danube3-series/",
   "impacto": "A terceira geração aberta de modelos compactos saiu em 500M e 4B, com variantes base e de chat.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L1: versão inteira 3 da série Danube, após Danube 1.8B e Danube2; pesos Apache 2.0",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-07-17",
   "empresa": "Microsoft",
   "modelo": "Microsoft Designer para iOS e Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.microsoft.com/en-us/microsoft-365/blog/2024/07/17/new-ways-to-get-creative-with-microsoft-designer-powered-by-ai/?msockid=2865eece1c506d2633d2f86e1d886c8c",
   "impacto": "Os clientes móveis do Designer trouxeram geração e edição de imagens e modelos de design para contas pessoais.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Clientes móveis do Designer; F3."
  },
  {
   "data": "2024-07-18",
   "empresa": "Mistral",
   "modelo": "Mistral NeMo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/mistral-nemo",
   "impacto": "Mistral e NVIDIA publicaram um modelo de 12B com contexto de 128 mil tokens e o tokenizador Tekken, com pesos base e de instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série NeMo; ECI 114,01, sem recorde"
  },
  {
   "data": "2024-07-18",
   "empresa": "OpenAI",
   "modelo": "GPT-4o mini",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://help.openai.com/en/articles/9624314-model-release-notes",
   "impacto": "Modelo menor e de custo mais baixo, com contexto de 128 mil tokens e suporte inicial a texto e visão na API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N3: Nível mini de GPT-4o, ECI 123,89 ante 128,11. https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/"
  },
  {
   "data": "2024-07-19",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Turbo v2.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/introducing-turbo-v25%20",
   "impacto": "O sintetizador de baixa latência expandiu a série Turbo para 32 idiomas, com acesso no site e na API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 2.5 da Turbo; M2."
  },
  {
   "data": "2024-07-19",
   "empresa": "Meta",
   "modelo": "Chameleon",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.meta.com/blog/meta-fair-research-new-releases/",
   "impacto": "Os pesos de 7B e 34B foram liberados para pesquisa, com entrada intercalada de imagens e texto e resposta em texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Modelo de pesquisa multimodal do FAIR (como Perception LM e CWM, N5, em 2025); checkpoints públicos em julho, com geração de imagem desligada. Revisão externa."
  },
  {
   "data": "2024-07-22",
   "empresa": "ElevenLabs",
   "modelo": "ElevenReader para Android",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/the-reader-app-is-now-on-android",
   "impacto": "Cliente Android para narrar artigos, arquivos PDF e livros digitais com vozes sintéticas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente Android; F3."
  },
  {
   "data": "2024-07-22",
   "empresa": "NVIDIA",
   "modelo": "Minitron",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/nvidia/Minitron-4B-Base/commits/main",
   "impacto": "Família compacta de 4B e 8B da NVIDIA, obtida por poda e destilação a partir do próprio Nemotron-4 15B.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Minitron, podada do Nemotron-4 15B"
  },
  {
   "data": "2024-07-23",
   "empresa": "Adobe",
   "modelo": "Firefly Vector Model (julho)",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/news-details/2024/adobe-unveils-powerful-new-innovations-in-illustrator-and-photoshop-unlocking-new-design-possibilities-for-creative-pros",
   "impacto": "A beta do Illustrator ganhou novos resultados vetoriais para preenchimento de formas e geração de padrões a partir de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Atualização da série vetorial, sem número novo; M2."
  },
  {
   "data": "2024-07-23",
   "empresa": "Meta",
   "modelo": "Llama 3.1",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://ai.meta.com/blog/meta-llama-3-1/",
   "impacto": "A Meta publicou pesos de 405B, 70B e 8B, ampliou o contexto para 128 mil tokens e reforçou o suporte multilíngue.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Estreia aberta da versão 3.1, com 405B (ECI 127,92, também recorde aberto). https://ai.meta.com/blog/meta-llama-3-1/"
  },
  {
   "data": "2024-07-23",
   "empresa": "Udio",
   "modelo": "Udio v1.5",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.udio.com/blog/introducing-v1-5",
   "impacto": "A revisão melhorou a qualidade do áudio, o controle de tonalidade e o desempenho em idiomas. A plataforma também passou a exportar trilhas separadas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.5; M2."
  },
  {
   "data": "2024-07-24",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-Coder-V2-0724",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/updates/",
   "impacto": "O snapshot do modelo de programação melhorou resultados de solução de problemas de código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot datado do DeepSeek-Coder-V2, identificado no histórico oficial da V2.5. https://api-docs.deepseek.com/news/news0905/"
  },
  {
   "data": "2024-07-24",
   "empresa": "Peking University",
   "modelo": "Open-Sora Plan v1.2.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/PKU-YuanGroup/Open-Sora-Plan",
   "impacto": "A revisão publicou um modelo de difusão de vídeo com atenção 3D treinado para clipes de quatro segundos em 720p.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.2.0; M2.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-07-24",
   "empresa": "Stability AI",
   "modelo": "Stable Video 4D",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/stable-video-4d",
   "impacto": "O modelo gera várias vistas de um vídeo de entrada, com consistência espacial e ao longo do tempo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de vídeo 4D; M2."
  },
  {
   "data": "2024-07-25",
   "empresa": "Kuaishou",
   "modelo": "Kling AI 1.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://ir.kuaishou.com/news-releases/news-release-details/kuaishou-launches-full-beta-testing-kling-ai-global-users-0",
   "impacto": "A beta ampla permitiu criar vídeos a partir de texto ou imagem. A liberação inicial de junho foi seguida pelo cliente web em julho.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de vídeo; beta ampla com cadastro; M2."
  },
  {
   "data": "2024-07-29",
   "empresa": "Meta",
   "modelo": "Meta AI Studio",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://about.fb.com/news/2024/07/create-your-own-custom-ai-with-ai-studio/",
   "impacto": "Nos EUA, a plataforma permitiu criar personagens de IA e publicá-los para conversar nos serviços da Meta.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Plataforma de criação com endereço próprio; F3."
  },
  {
   "data": "2024-07-29",
   "empresa": "Runway",
   "modelo": "Gen-3 Alpha Image to Video",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://runway.com/changelog",
   "impacto": "A variante passou a usar uma imagem como ponto de partida para a geração de vídeo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante imagem para vídeo da Gen-3; M2."
  },
  {
   "data": "2024-07-30",
   "empresa": "Midjourney",
   "modelo": "Midjourney V6.1",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://updates.midjourney.com/version-6-1/",
   "impacto": "A revisão de V6 aprimorou a coerência de pessoas e objetos, texturas e qualidade de detalhes, com geração mais rápida.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 6.1; M2."
  },
  {
   "data": "2024-07-30",
   "empresa": "Shengshu",
   "modelo": "Vidu 1.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.vidu.com/feed-detail/2883773869233495",
   "impacto": "Primeiro gerador público de vídeo da Shengshu, com instruções em chinês e inglês e geração a partir de texto ou imagem.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de vídeo; M2."
  },
  {
   "data": "2024-07-31",
   "empresa": "Allen AI",
   "modelo": "OLMo (julho)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.allenai.org/release_notes/olmo-release-notes",
   "impacto": "A rodada de julho atualizou os tamanhos de 1B e 7B, incluindo pesos base e variantes de instruções no tamanho de 7B.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: atualização de julho dos tamanhos 1B e 7B"
  },
  {
   "data": "2024-07-31",
   "empresa": "Google",
   "modelo": "Gemma 2 2B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/en/smaller-safer-more-transparent-advancing-responsible-ai-with-gemma/?_bhlid=5811c5dce25719cc96adfd54bc6818d0aa07cc11",
   "impacto": "O menor modelo aberto da geração Gemma 2 ampliou a família com uma opção de 2B para execução local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N3: Tamanho menor do Gemma 2, aberto em junho pelo 27B; N6 é só para a abertura principal. Revisão externa."
  },
  {
   "data": "2024-08-01",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.1",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/announcements/24-08-01-bfl",
   "impacto": "A primeira família de imagem da Black Forest Labs chegou como Pro pela API e com pesos Dev e Schnell para execução local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova; primeira versão FLUX.1 com pesos Dev/Schnell e API Pro; M2."
  },
  {
   "data": "2024-08-01",
   "empresa": "Stability AI",
   "modelo": "Stable Fast 3D",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/introducing-stable-fast-3d",
   "impacto": "Modelo aberto para criar rapidamente uma malha 3D texturizada e com materiais a partir de uma imagem.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de geração 3D rápida; M2."
  },
  {
   "data": "2024-08-06",
   "empresa": "Amazon",
   "modelo": "Amazon Titan Image Generator v2",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2024/08/titan-image-generator-v2-amazon-bedrock/",
   "impacto": "A segunda geração trouxe condicionamento por imagem, preservação de assunto e remoção de fundo no Bedrock.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M1: Versão inteira 2 da série Titan Image; M1."
  },
  {
   "data": "2024-08-06",
   "empresa": "ByteDance",
   "modelo": "Doubao Image Stylization",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "A variante converte imagens fornecidas em estilos diferentes preservando traços do rosto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de estilização de imagem; M2."
  },
  {
   "data": "2024-08-06",
   "empresa": "OpenAI",
   "modelo": "Structured Outputs na API da OpenAI",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-structured-outputs-in-the-api/",
   "impacto": "A API pública passou a impor JSON Schema na geração. A configuração estrita foi disponibilizada nas chamadas de ferramentas dos modelos compatíveis e no formato de resposta de versões do GPT-4o.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: hn). Regra F1: 764 pts no HN: 'Structured Outputs in the API' (id 41173223), no dia; F1."
  },
  {
   "data": "2024-08-06",
   "empresa": "OpenAI",
   "modelo": "gpt-4o-2024-08-06",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-structured-outputs-in-the-api/",
   "impacto": "O snapshot do GPT-4o passou a restringir a saída para obedecer a esquemas JSON fornecidos pelo desenvolvedor.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot de GPT-4o com saída estruturada, ECI 127,18 ante 128,11. https://openai.com/index/introducing-structured-outputs-in-the-api/"
  },
  {
   "data": "2024-08-06",
   "empresa": "Zhipu AI",
   "modelo": "CogVideoX",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/THUDM/CogVideo",
   "impacto": "O primeiro checkpoint aberto, de 2B, gera vídeos a partir de texto. O tamanho de 5B chegou em agosto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de vídeo; M2."
  },
  {
   "data": "2024-08-07",
   "empresa": "LG AI Research",
   "modelo": "EXAONE 3.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/LG-AI-EXAONE/K-EXAONE",
   "impacto": "A LG publicou um modelo de instruções de 7,8B da terceira geração, com foco em coreano, inglês e programação.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 3 da série EXAONE, após a 2.0 (restrita); pesos abertos"
  },
  {
   "data": "2024-08-08",
   "empresa": "Alibaba",
   "modelo": "Qwen2-Math",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen2-math/",
   "impacto": "Série aberta especializada em matemática, com tamanhos de 1,5B, 7B e 72B e versões base e Instruct.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante matemática de Qwen2, com três tamanhos. https://qwenlm.github.io/blog/qwen2-math/"
  },
  {
   "data": "2024-08-09",
   "empresa": "Alibaba",
   "modelo": "Qwen2-Audio",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen2-audio/",
   "impacto": "O modelo aberto respondeu em texto a gravações, sons e instruções faladas, com versões base e Instruct.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Variante de compreensão de áudio de Qwen2 com resposta em texto. https://qwenlm.github.io/blog/qwen2-audio/"
  },
  {
   "data": "2024-08-12",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon Mamba 7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.tii.ae/ar/node/3168",
   "impacto": "Modelo aberto de 7B com arquitetura de espaço de estados, voltada a inferência textual com uso de memória previsível.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Falcon Mamba"
  },
  {
   "data": "2024-08-13",
   "empresa": "Peking University",
   "modelo": "Open-Sora Plan v1.2.0 I2V",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/PKU-YuanGroup/Open-Sora-Plan",
   "impacto": "A variante trouxe geração a partir de imagem e transições condicionadas pelo primeiro e último quadro.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante imagem para vídeo da versão 1.2; M2.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-08-13",
   "empresa": "Sakana AI",
   "modelo": "The AI Scientist",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://sakana.ai/ai-scientist/?via=ailibricom",
   "impacto": "A Sakana AI e seus parceiros publicaram código de um agente de pesquisa que executa experimentos computacionais e produz rascunhos de artigos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Agente de pesquisa com código aberto; a discussão teve ~203 pts; F3."
  },
  {
   "data": "2024-08-13",
   "empresa": "xAI",
   "modelo": "Grok-2 mini",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-2",
   "impacto": "Versão menor do Grok-2, aberta no mesmo dia aos assinantes do X.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N3: Irmão menor do Grok-2 no mesmo anúncio. Acrescentado na revisão externa."
  },
  {
   "data": "2024-08-14",
   "empresa": "Runway",
   "modelo": "Gen-3 Alpha Turbo",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://runway.com/changelog",
   "impacto": "O nível Turbo da terceira geração reduziu custo e tempo de inferência e abriu no aplicativo Runway.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Nível Turbo da Gen-3; M2."
  },
  {
   "data": "2024-08-15",
   "empresa": "ByteDance",
   "modelo": "Doubao Speech Recognition",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "A plataforma lançou transcrição por streaming e de arquivos gravados, com saída textual e pontuação automática.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de transcrição de fala; M2."
  },
  {
   "data": "2024-08-15",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-Prover-V1.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/deepseek-ai/DeepSeek-Prover-V1.5-RL/commits/main",
   "impacto": "A DeepSeek abriu pesos de 7B para gerar provas formais em Lean, com variantes base e de ajuste supervisionado e por reforço.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante de geração de provas formais em Lean, com pesos próprios publicados. https://huggingface.co/deepseek-ai/DeepSeek-Prover-V1.5-RL/commits/main"
  },
  {
   "data": "2024-08-19",
   "empresa": "iFlytek",
   "modelo": "Spark TrueVoice",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.iflytek.com/en/news-events/news/214.html",
   "impacto": "A atualização da fala do Spark melhorou o tempo de resposta e o tratamento de interrupções e trouxe controle de expressão vocal.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Atualização da fala da família Spark; M2."
  },
  {
   "data": "2024-08-21",
   "empresa": "Ideogram",
   "modelo": "Ideogram 2.0",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://www.futura-sciences.com/tech/breves/technologie-ia-revolutionne-arts-visuels-images-ultrarealistes-contenant-texte-creatifs-sont-impressionnes-9878/",
   "impacto": "A segunda geração melhorou texto legível nas imagens, realismo e controle de paleta e estilos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 2 da série Ideogram; M1."
  },
  {
   "data": "2024-08-21",
   "empresa": "Ideogram",
   "modelo": "Ideogram API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.futura-sciences.com/tech/breves/technologie-ia-revolutionne-arts-visuels-images-ultrarealistes-contenant-texte-creatifs-sont-impressionnes-9878/",
   "impacto": "A beta abriu acesso programático à geração de imagens do Ideogram para integração em outros produtos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: API beta própria; F3."
  },
  {
   "data": "2024-08-21",
   "empresa": "Ideogram",
   "modelo": "Ideogram para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.futura-sciences.com/tech/breves/technologie-ia-revolutionne-arts-visuels-images-ultrarealistes-contenant-texte-creatifs-sont-impressionnes-9878/",
   "impacto": "O lançamento levou o gerador de imagens do Ideogram a um aplicativo dedicado para iPhone.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente iOS; F3."
  },
  {
   "data": "2024-08-22",
   "empresa": "AI21",
   "modelo": "Jamba 1.5 Large",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.ai21.com/blog/announcing-jamba-model-family/",
   "impacto": "O nível maior da revisão Jamba 1.5 saiu com pesos, 256 mil tokens de contexto, chamadas de função e saídas estruturadas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 1.5 da série Jamba; nível Large"
  },
  {
   "data": "2024-08-22",
   "empresa": "Cursor",
   "modelo": "Cursor 0.40",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cursor.com/changelog/0-40-x",
   "impacto": "A atualização do editor abriu o Composer a assinantes, redesenhou o chat e atualizou as sugestões de código do Cursor Tab.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Versão menor 0.40; F3."
  },
  {
   "data": "2024-08-22",
   "empresa": "LM Studio",
   "modelo": "LM Studio 0.3.0",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lmstudio.ai/blog/lmstudio-v0.3.0",
   "impacto": "O cliente local ganhou uso de arquivos como contexto, histórico de conversas com ramificações e opções para executar diferentes modelos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Versão 0.x do cliente local; F3."
  },
  {
   "data": "2024-08-23",
   "empresa": "Midjourney",
   "modelo": "Midjourney para web",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://updates.midjourney.com/the-web-is-open-to-all/",
   "impacto": "A interface web abriu a criação de imagens a todos os usuários, após acesso antecipado com critérios de uso no Discord.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente web independente do Discord; F3."
  },
  {
   "data": "2024-08-26",
   "empresa": "Aleph Alpha",
   "modelo": "Pharia-1-LLM",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://aleph-alpha.com/en/blog/introducing-pharia-1-llm-transparent-and-compliant/",
   "impacto": "O primeiro Pharia abriu pesos dos modelos de 7B Control e Control-Aligned e código de treinamento, com uso para pesquisa e educação.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Pharia; pesos e código para pesquisa e educação"
  },
  {
   "data": "2024-08-26",
   "empresa": "Aleph Alpha",
   "modelo": "PhariaAI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://aleph-alpha.com/en/news/phariaai-launch/",
   "impacto": "Plataforma empresarial para integrar geração de texto, tradução e pesquisa com fontes próprias em aplicações.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Plataforma empresarial com APIs e identidade próprias; F3."
  },
  {
   "data": "2024-08-27",
   "empresa": "Cerebras",
   "modelo": "Cerebras Inference",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.cerebras.ai/press-release/cerebras-launches-the-worlds-fastest-ai-inference",
   "impacto": "A Cerebras abriu seu serviço e sua API de inferência generativa com modelos Llama, incluindo oferta para desenvolvedores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Serviço de inferência com API própria; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-08-27",
   "empresa": "Google",
   "modelo": "Gemini 1.5 Flash-8B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "A prévia pública na API ofereceu um nível compacto do Flash para processar grandes volumes de solicitações.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N3: Nível de 8B em prévia pública, menor que o Flash inicial. https://ai.google.dev/gemini-api/docs/changelog#08-27-24"
  },
  {
   "data": "2024-08-27",
   "empresa": "Zhipu AI",
   "modelo": "CogVideoX-5B",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/THUDM/CogVideo",
   "impacto": "O nível de 5B foi publicado com pesos próprios e melhorias de inferência após o 2B.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Nível de 5B da série CogVideoX; M2."
  },
  {
   "data": "2024-08-27",
   "empresa": "Zhipu AI",
   "modelo": "CogView3-Plus",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://github.com/THUDM/CogView3",
   "impacto": "Primeira liberação pública da terceira geração do gerador de imagens da Zhipu, com a variante Plus disponível por API e o código e os pesos publicados. A versão melhorou a fidelidade e o texto nas imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra M1: Primeira liberação pública da geração 3 do CogView (API BigModel); M1."
  },
  {
   "data": "2024-08-28",
   "empresa": "Cartesia",
   "modelo": "René",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.cartesia.ai/blog/on-device",
   "impacto": "Modelo de linguagem de 1,3B voltado a uso local, com arquitetura que combina espaço de estados, camadas densas e atenção de janela deslizante.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série René; pesos abertos no pacote Edge"
  },
  {
   "data": "2024-08-28",
   "empresa": "Google",
   "modelo": "Imagen 3",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/google-gemini-update-august-2024",
   "impacto": "Terceira geração do gerador de imagens do Google, com mais fotorrealismo, melhor aderência ao texto e controle de estilo. Chegou aos apps Gemini para usuários pagos e gratuitos, após uma prévia restrita em maio.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra M1: Versão inteira 3 da série Imagen; M1."
  },
  {
   "data": "2024-08-29",
   "empresa": "Alibaba",
   "modelo": "Qwen2-VL",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen2-vl/",
   "impacto": "A geração visual passou a interpretar imagens em resolução variável e vídeos. Os pesos de 2B e 7B ficaram disponíveis, e o nível de 72B chegou pela API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Variante visual de Qwen2, com pesos públicos de 2B e 7B na estreia. https://qwenlm.github.io/blog/qwen2-vl/"
  },
  {
   "data": "2024-08-30",
   "empresa": "Baidu",
   "modelo": "ERNIE Speed Pro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.baidu.com/ai-doc/WENXINWORKSHOP/om5aq2brc",
   "impacto": "Novo nível da linha Speed, com contexto de 128 mil tokens e opção de ajuste fino.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: nível Pro da linha Speed"
  },
  {
   "data": "2024-08-30",
   "empresa": "Cohere",
   "modelo": "Command R (agosto)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.cohere.com/v1/changelog/command-gets-refreshed",
   "impacto": "O snapshot de agosto melhorou geração com recuperação multilíngue, código e seleção de ferramentas, com menor latência.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: atualização do Command R em 30/08/2024; o mesmo refresh também atualizou o Command R+"
  },
  {
   "data": "2024-08-30",
   "empresa": "Cohere",
   "modelo": "Command R+ (agosto)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.cohere.com/v1/changelog/command-gets-refreshed",
   "impacto": "Atualização do Command R+ (08-2024), lançada junto com a do Command R.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra L2: Atualização de série já na régua. Acrescentado na revisão externa."
  },
  {
   "data": "2024-08-31",
   "empresa": "MiniMax",
   "modelo": "abab-music-1",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.minimax.io/news/3-billion-interactions",
   "impacto": "O modelo de geração musical ficou disponível na plataforma aberta e no Hailuo web.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de música; M2."
  },
  {
   "data": "2024-08-31",
   "empresa": "MiniMax",
   "modelo": "video-01",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.minimax.io/news/video-01",
   "impacto": "Primeiro modelo de vídeo da MiniMax, com clipes de até seis segundos em 720p e 25 quadros por segundo, acessível pelo Hailuo AI e pela API. Ficou conhecido pelo movimento realista de pessoas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra M2: Série nova de vídeo; primeiro modelo de vídeo da MiniMax; M2."
  },
  {
   "data": "2024-09-01",
   "empresa": "Kuaishou",
   "modelo": "Kolors Virtual Try-On",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/Kwai-Kolors/Kolors",
   "impacto": "A demonstração pública gera uma imagem da pessoa usando a roupa indicada como referência.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de prova virtual da série Kolors; M2."
  },
  {
   "data": "2024-09-03",
   "empresa": "Allen AI",
   "modelo": "OLMoE",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.allenai.org/release_notes/olmo-release-notes",
   "impacto": "A primeira série de mistura de especialistas da Ai2 abriu modelo base e Instruct com 7B parâmetros totais e 1B ativo por token.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série OLMoE (MoE de 7B totais e 1B ativos)"
  },
  {
   "data": "2024-09-05",
   "empresa": "01.AI",
   "modelo": "Yi-Coder",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/01-ai/Yi-Coder",
   "impacto": "Os pesos para programação de 1,5B e 9B foram publicados para geração e preenchimento de código em dezenas de linguagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Yi-Coder, especializada em código",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-09-05",
   "empresa": "Ant Group",
   "modelo": "Zhixiaobao",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://via.ritzau.dk/pressemeddelelse/14023464/ant-group-launches-ai-powered-mobile-app-zhixiaobao-at-2024-inclusionconference-on-the-bund?lang=en&publisherId=90456",
   "impacto": "Assistente para serviços cotidianos lançado como aplicativo independente na China.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo independente na China; F3.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-09-05",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V2.5",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://www.deepseek.com/en/news/deepseek-v2-5/",
   "impacto": "A versão 2.5 unificou as capacidades de conversação e programação do V2-Chat e do Coder-V2 em um modelo aberto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Nova versão principal 2.5, que reúne V2-Chat e Coder-V2. https://api-docs.deepseek.com/news/news0905/"
  },
  {
   "data": "2024-09-05",
   "empresa": "OpenBMB",
   "modelo": "MiniCPM3-4B",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/OpenBMB/MiniCPM",
   "impacto": "Terceira geração do MiniCPM, com 4B e pesos abertos.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra L1: Versão inteira 3 da série MiniCPM. Acrescentado na revisão externa.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-09-05",
   "empresa": "Replit",
   "modelo": "Replit Agent",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://gigazine.net/gsc_news/en/20240909-replit-agent",
   "impacto": "Agente autônomo para criar e implantar aplicações a partir de instruções em linguagem natural.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Agente para assinantes em acesso antecipado; sem post de 500+ na abertura; F3."
  },
  {
   "data": "2024-09-05",
   "empresa": "Tencent",
   "modelo": "Hunyuan Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cloud.tencent.com/product/events/detail/5934",
   "impacto": "O Tencent Cloud publicou o nível Turbo MoE para chat, com foco no equilíbrio entre inferência rápida e qualidade.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: (N1/N2 examinadas) Nível Turbo posterior da família Hunyuan, sem ECI para demonstrar ganho sobre o melhor anterior da Tencent. https://cloud.tencent.com/product/events/detail/5934"
  },
  {
   "data": "2024-09-09",
   "empresa": "Invoke",
   "modelo": "InvokeAI 5.0",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://github.com/invoke-ai/InvokeAI/releases/tag/v5.0.0",
   "impacto": "A quinta geração atualizou o editor visual e trouxe suporte a modelos FLUX em execução local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F2: Versão inteira 5; instaladores alfa públicos em 09/09/2024. Revisão externa.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-09-11",
   "empresa": "FutureHouse",
   "modelo": "PaperQA2",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.futurehouse.org/news/wikicrow",
   "impacto": "A segunda versão aberta do agente de literatura científica passou a buscar artigos, explorar suas citações e gerar respostas referenciadas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F2: Versão inteira 2 do PaperQA, após o PaperQA (v1); F2."
  },
  {
   "data": "2024-09-11",
   "empresa": "Hume AI",
   "modelo": "EVI 2",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://www.hume.ai/blog/introducing-evi2?trk=public_post_comment-text",
   "impacto": "A segunda geração trouxe conversação por voz mais rápida e vozes ajustáveis para entonação e estilo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 2 da série EVI; M1."
  },
  {
   "data": "2024-09-11",
   "empresa": "Upstage",
   "modelo": "Solar Pro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.upstage.ai/news/solar-pro-preview",
   "impacto": "A prévia de 22B ficou disponível por pesos e pela API, ampliando a capacidade da linha Solar para tarefas de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Solar Pro; prévia com pesos e API"
  },
  {
   "data": "2024-09-12",
   "empresa": "OpenAI",
   "modelo": "o1-mini",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/openai-o1-mini-advancing-cost-efficient-reasoning/",
   "impacto": "Versão menor e mais barata do o1, lançada junto com o o1-preview no ChatGPT e na API.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N7: Recorde geral da ECI na data: 135,27, acima dos 133,55 do o1-preview. Acrescentado na revisão externa."
  },
  {
   "data": "2024-09-13",
   "empresa": "Runway",
   "modelo": "Gen-3 Alpha Video to Video",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://runway.com/changelog",
   "impacto": "A variante de vídeo para vídeo passou a transformar clipes existentes de acordo com instruções de estilo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante vídeo para vídeo da Gen-3; M2."
  },
  {
   "data": "2024-09-17",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot Extensions",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.blog/changelog/2024-09-17-announcing-the-public-beta-of-github-copilot-extensions-%F0%9F%8E%89/",
   "impacto": "A beta pública abriu o catálogo de extensões e permitiu integrar serviços de terceiros ao Copilot Chat.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Catálogo de extensões instaláveis; F3."
  },
  {
   "data": "2024-09-17",
   "empresa": "Mistral",
   "modelo": "Mistral Small 24.09",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.mistral.ai/resources/release-notes",
   "impacto": "A atualização do Small trouxe um modelo de 22B para tarefas de classificação, tradução e geração na API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: atualização datada 24.09 da série Small (22B)"
  },
  {
   "data": "2024-09-17",
   "empresa": "Mistral",
   "modelo": "Pixtral 12B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/pixtral-12b",
   "impacto": "O primeiro Pixtral aceita imagens e texto em uma janela de 128 mil tokens e gera respostas em texto. Saiu com pesos Apache 2.0.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: primeira versão da série Pixtral, com pesos Apache 2.0"
  },
  {
   "data": "2024-09-19",
   "empresa": "Alibaba",
   "modelo": "Qwen-Coder-Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "Variante hospedada de programação com foco em geração de código e baixa latência na API da Alibaba.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Modelo hospedado de código com ID próprio no Model Studio. https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
  },
  {
   "data": "2024-09-19",
   "empresa": "Alibaba",
   "modelo": "Qwen-Math-Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Turbo de matemática levou resolução de equações e outros problemas à API do Model Studio com foco em velocidade.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Modelo hospedado de matemática com ID próprio no Model Studio. https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
  },
  {
   "data": "2024-09-19",
   "empresa": "Alibaba",
   "modelo": "Qwen2.5-Coder",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen2.5-coder/",
   "impacto": "A série aberta de programação estreou com modelos de 1,5B e 7B treinados para geração, preenchimento e reparo de código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Release público de 19/9 dos pesos de 1.5B e 7B (ECI 89,73 e 107,74). O 32B ainda estava anunciado. https://qwenlm.github.io/blog/qwen2.5-coder/"
  },
  {
   "data": "2024-09-19",
   "empresa": "Alibaba",
   "modelo": "Qwen2.5-Math",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen2.5-math/",
   "impacto": "A série de 1,5B, 7B e 72B passou a resolver problemas em inglês e chinês e a usar ferramentas para cálculos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante matemática da versão 2.5, aberta em três tamanhos. https://qwenlm.github.io/blog/qwen2.5-math/"
  },
  {
   "data": "2024-09-19",
   "empresa": "ByteDance",
   "modelo": "Doubao Lite (setembro)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh",
   "impacto": "A revisão 240828 melhorou matemática, código e raciocínio e atualizou opções de contexto de 32 mil e 128 mil tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Revisão 240828 de Doubao Lite em 32K e 128K, publicada em 19/9 no Ark. https://docs.volcengine.com/docs/ark/model-release-announcement-2024?lang=zh"
  },
  {
   "data": "2024-09-19",
   "empresa": "Kuaishou",
   "modelo": "Kling AI 1.5",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://ir.kuaishou.com/static-files/1561a9ec-6131-4d2d-81a7-b220c8520c25#page=9",
   "impacto": "A atualização trouxe vídeo em 1080p e melhorou a coerência do movimento e a aderência ao texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Versão decimal 1.5; M2."
  },
  {
   "data": "2024-09-19",
   "empresa": "Zhipu AI",
   "modelo": "CogVideoX-I2V",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/THUDM/CogVideo",
   "impacto": "A variante aberta de 5B tornou possível condicionar os vídeos a uma imagem e a uma descrição.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante imagem para vídeo; M2."
  },
  {
   "data": "2024-09-24",
   "empresa": "Google",
   "modelo": "Gemini 1.5 Flash-002",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "O snapshot estável reduziu a latência e atualizou o desempenho em tarefas multimodais e de código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot estável do Flash, ECI 127,04 ante 130,48 do Pro-002 do mesmo dia. https://ai.google.dev/gemini-api/docs/changelog#09-24-24"
  },
  {
   "data": "2024-09-24",
   "empresa": "Google",
   "modelo": "Gemini 1.5 Pro-002",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "O snapshot estável melhorou tarefas de código, matemática e visão e reduziu a latência de resposta.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: (N2/N7 examinadas) Snapshot do Gemini 1.5 Pro, já na régua; em 2025–2026 snapshots só subiram por N7. ECI 130,48, abaixo do recorde geral na data (o1-mini, 135,27, de 12/09). Revisão externa."
  },
  {
   "data": "2024-09-24",
   "empresa": "OpenAI",
   "modelo": "gpt-4o-realtime-preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-the-realtime-api/",
   "impacto": "Variante do GPT-4o para conversas em tempo real, com entrada e saída nativas de áudio e chamadas de função.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Variante de fala e texto do GPT-4o. A abertura do Advanced Voice começou em 24/9. A OpenAI identifica a mesma versão na Realtime API. https://x.com/openai/status/1838642444365369814 https://openai.com/index/introducing-the-realtime-api/"
  },
  {
   "data": "2024-09-25",
   "empresa": "Allen AI",
   "modelo": "Molmo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://allenai.org/blog/molmo",
   "impacto": "A família visual aberta permite interpretar imagens e indicar regiões relevantes. Inclui um modelo MoE com base própria OLMoE.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Molmo; um tamanho sobre base própria OLMoE"
  },
  {
   "data": "2024-09-25",
   "empresa": "Meta",
   "modelo": "Llama 3.2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/",
   "impacto": "A versão trouxe modelos de visão de 11B e 90B e modelos de texto de 1B e 3B para execução local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Estreia aberta da versão 3.2, com modelos de texto e visão. O 90B visual marcou ECI 122,95. https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/"
  },
  {
   "data": "2024-09-27",
   "empresa": "AMD",
   "modelo": "AMD-135M",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.amd.com/en/blogs/2024/amd-unveils-its-first-small-language-model-amd-135.html",
   "impacto": "A AMD abriu os pesos de um modelo de 135M treinado do zero e de uma versão ajustada para código. Ambos servem como modelos de rascunho em decodificação especulativa.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira série de modelos compactos da AMD; pesos abertos"
  },
  {
   "data": "2024-09-29",
   "empresa": "Zhipu AI",
   "modelo": "CogView3",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/THUDM/CogView3",
   "impacto": "A terceira geração do CogView passou a ter pesos públicos. A arquitetura emprega difusão em cascata para gerar imagens a partir de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Pesos abertos da geração 3, já aberta com o CogView3-Plus; atualização, M2."
  },
  {
   "data": "2024-09-30",
   "empresa": "Liquid AI",
   "modelo": "Liquid Foundation Models",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.liquid.ai/blog/liquid-foundation-models-our-first-series-of-generative-ai-models",
   "impacto": "A primeira família da Liquid AI reuniu modelos de texto de 1,3B e 3,1B e um MoE de 40,3B, com arquitetura que reduz o custo de manter estados de contexto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série LFM (1,3B, 3,1B e MoE de 40,3B)"
  },
  {
   "data": "2024-09-30",
   "empresa": "OpenAI",
   "modelo": "Whisper large-v3-turbo",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/openai/whisper/blob/main/CHANGELOG.md",
   "impacto": "Variante mais rápida do Whisper large-v3, com pesos abertos.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra M2: Variante da série. Acrescentado na revisão externa."
  },
  {
   "data": "2024-10-01",
   "empresa": "OpenAI",
   "modelo": "Realtime API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-the-realtime-api/",
   "impacto": "A API entrou em beta pública para desenvolvedores pagos, com sessões bidirecionais de fala em tempo real via WebSocket.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: API beta pública com endpoint próprio; F3."
  },
  {
   "data": "2024-10-01",
   "empresa": "Pika",
   "modelo": "Pika 1.5",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://pikalabs.org/pika-1-5/",
   "impacto": "A revisão melhorou o movimento e introduziu efeitos que modificam objetos em vídeo, como deformações e colapsos simulados.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.5; M2."
  },
  {
   "data": "2024-10-02",
   "empresa": "Black Forest Labs",
   "modelo": "BFL API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/24-10-02-flux",
   "impacto": "A Black Forest Labs abriu acesso direto aos modelos FLUX por sua própria API de geração.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: API própria de geração FLUX; F3."
  },
  {
   "data": "2024-10-02",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX1.1 [pro]",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/24-10-02-flux",
   "impacto": "A atualização aumentou a velocidade da geração e a aderência ao texto e ficou disponível na API da empresa.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.1; M2."
  },
  {
   "data": "2024-10-03",
   "empresa": "OpenAI",
   "modelo": "Canvas no ChatGPT",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-canvas/",
   "impacto": "A beta introduziu uma área de edição ao lado do chat para revisar partes de documentos e código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F1: 985 pts no HN: 'Canvas is a new way to write and code with ChatGPT' (id 41732634), no dia; F1."
  },
  {
   "data": "2024-10-03",
   "empresa": "StackBlitz",
   "modelo": "Bolt.new",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://teapawt.net/EricSimons?filter=highlights",
   "impacto": "Agente web para gerar, executar, editar e implantar aplicativos completos no navegador com WebContainers.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Agente web próprio; sem post de 500+ na janela; F3."
  },
  {
   "data": "2024-10-07",
   "empresa": "Inflection",
   "modelo": "Inflection API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://inflection.ai/blog/enterprise",
   "impacto": "A Inflection lançou uma API comercial para integrar seus modelos de conversação em aplicações de terceiros.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: API comercial própria; F3.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-10-08",
   "empresa": "Cartesia",
   "modelo": "Sonic Multilingual (outubro)",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.cartesia.ai/blog",
   "impacto": "A alfa do sintetizador Sonic passou a oferecer oito idiomas adicionais, incluindo hindi, italiano, coreano e turco.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Atualização multilíngue da série Sonic; M2."
  },
  {
   "data": "2024-10-09",
   "empresa": "Runway",
   "modelo": "Runway API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://note.com/takion0105/n/n6681b39675c9",
   "impacto": "O acesso à API de geração de vídeo abriu para todos os desenvolvedores, com Gen-3 Alpha Turbo. A etapa de setembro atendia parceiros selecionados.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: API aberta a todos os desenvolvedores; a etapa de setembro era para parceiros; F3."
  },
  {
   "data": "2024-10-14",
   "empresa": "Adobe",
   "modelo": "Firefly Image 3 Model (outubro)",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/2024/10/101424-adobe-launches-firefly-video-model?_bhlid=3b1ccbcf7309ccf23352ec6ae5ed33d0a87d9fa5",
   "impacto": "A atualização acelerou a geração de imagens no Firefly, permitindo iterar mais rapidamente em composições.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Atualização da versão 3 já lançada; M2."
  },
  {
   "data": "2024-10-14",
   "empresa": "Adobe",
   "modelo": "Firefly Video Model (Generative Extend)",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://news.adobe.com/news/2024/10/101424-adobe-revolutionizes-professional-video-editing-with-premiere-pro",
   "impacto": "A primeira beta acessível no Premiere Pro usou o modelo para gerar quadros adicionais e estender clipes. A geração direta na web começou com acesso limitado.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: O modelo já podia ser usado no Premiere Pro beta (público) em 14/10/2024; a fila era só do módulo web, aberto em 12/02/2025. Revisão externa (Astra)."
  },
  {
   "data": "2024-10-14",
   "empresa": "NVIDIA",
   "modelo": "SANA",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/Efficient-Large-Model/Sana_1600M_1024px",
   "impacto": "Família aberta de difusão eficiente para texto-imagem em alta resolução, com modelos de 0,6B e 1,6B que rodam em GPUs de consumo. Pesos e código foram publicados sob Apache 2.0.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra M2: Série nova de imagem eficiente, com pesos Apache 2.0; M2."
  },
  {
   "data": "2024-10-15",
   "empresa": "Alibaba",
   "modelo": "Qwen-Max (outubro)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "A Alibaba atualizou o modelo de nível Max na API para tarefas de texto em chinês e inglês.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Atualização do qwen-max de 15/10 no changelog oficial. https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
  },
  {
   "data": "2024-10-16",
   "empresa": "Mistral",
   "modelo": "Ministral",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/ministraux",
   "impacto": "Os níveis de 3B e 8B trouxeram contexto longo a aplicações locais e de borda, com acesso pela API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Ministral (3B e 8B), com acesso pela API"
  },
  {
   "data": "2024-10-16",
   "empresa": "Peking University",
   "modelo": "Open-Sora Plan v1.3.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/PKU-YuanGroup/Open-Sora-Plan",
   "impacto": "A revisão estreou um novo autoencoder e refinamento do texto de entrada na geração de vídeo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.3.0; M2.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-10-17",
   "empresa": "OpenAI",
   "modelo": "ChatGPT para Windows",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
   "impacto": "A prévia trouxe um cliente nativo do ChatGPT para Windows, com uma janela acionada por atalho e suporte a arquivos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente nativo para Windows em prévia; F3."
  },
  {
   "data": "2024-10-18",
   "empresa": "DeepSeek",
   "modelo": "Janus",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/deepseek-ai/Janus",
   "impacto": "O modelo aberto combinou interpretação visual e geração de imagens em uma arquitetura autorregressiva. A demonstração pública foi registrada em outubro.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Variante visual que responde em texto e gera imagem. O checkpoint já estava disponível em 18/10. https://huggingface.co/deepseek-ai/Janus-1.3B/commits/main"
  },
  {
   "data": "2024-10-21",
   "empresa": "IBM",
   "modelo": "Granite 3.0",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://newsroom.ibm.com/2024-10-21-ibm-introduces-granite-3-0-high-performing-ai-models-built-for-business?trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "A IBM abriu modelos densos de 2B e 8B e modelos MoE menores, com suporte a tarefas de linguagem e uso de ferramentas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 3 da série Granite; pesos Apache 2.0"
  },
  {
   "data": "2024-10-22",
   "empresa": "Anthropic",
   "modelo": "Claude 3.5 Sonnet (outubro)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.anthropic.com/news/3-5-models-and-computer-use",
   "impacto": "O snapshot de outubro melhorou o desempenho em programação e passou a interpretar capturas de tela para uso de computador.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N4: (N2/N7 examinadas) Atualização do Claude 3.5 Sonnet, que já estava na régua; a N2 é para modelo posterior distinto, e em 2025–2026 nenhum snapshot subiu por N2. ECI 133,28, abaixo do o1-mini (135,27). Revisão externa."
  },
  {
   "data": "2024-10-22",
   "empresa": "Anthropic",
   "modelo": "Computer use",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/3-5-models-and-computer-use",
   "impacto": "Beta público da API em que o Claude vê a tela, move o cursor, clica e digita para executar tarefas no computador. A Anthropic pediu supervisão humana por causa dos riscos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra F1: 1.454 pts no HN: 'Computer use, a new Claude 3.5 Sonnet, and Claude 3.5 Haiku' (id 41914989), no dia; recurso com o sinal da F1; F1."
  },
  {
   "data": "2024-10-22",
   "empresa": "Genmo",
   "modelo": "Mochi 1 Preview",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.genmo.ai/blog/mochi-1-a-new-sota-in-open-text-to-video",
   "impacto": "O modelo aberto de 10B para geração de vídeo a partir de texto estreou com pesos e demonstração, com foco em movimento coerente.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova; primeira liberação aberta do Mochi; M2.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-10-22",
   "empresa": "JetBrains",
   "modelo": "Mellum",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.jetbrains.com/blog/2024/10/22/introducing-mellum-jetbrains-new-llm-built-for-developers/",
   "impacto": "O modelo próprio da JetBrains foi disponibilizado no AI Assistant para completar código na nuvem, inicialmente para assinantes ou em teste.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Mellum; acesso pelo AI Assistant (assinatura)"
  },
  {
   "data": "2024-10-22",
   "empresa": "Runway",
   "modelo": "Act-One",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://runway.com/changelog",
   "impacto": "A variante anima a atuação de personagens com base em um vídeo de referência e uma imagem do personagem.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Variante de captura de atuação; lançamento em 22/10/2024."
  },
  {
   "data": "2024-10-22",
   "empresa": "Stability AI",
   "modelo": "Stable Diffusion 3.5",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/introducing-stable-diffusion-3-5",
   "impacto": "A revisão abriu pesos das opções Large e Large Turbo, com mudanças de treinamento para composição e fidelidade ao texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Versão decimal 3.5; M2."
  },
  {
   "data": "2024-10-24",
   "empresa": "Cohere",
   "modelo": "Aya Expanse",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://cohere.com/blog/aya-expanse-connecting-our-world",
   "impacto": "Os modelos de 8B e 32B atualizaram a geração multilíngue em 23 idiomas com pesos abertos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série Aya Expanse"
  },
  {
   "data": "2024-10-24",
   "empresa": "iFlytek",
   "modelo": "Spark 4.0 Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://edu.iflytek.com/about-us/news/special-column/1583.html",
   "impacto": "Variante Turbo da quarta geração do Spark.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: nível Turbo da versão 4.0"
  },
  {
   "data": "2024-10-25",
   "empresa": "Zhipu AI",
   "modelo": "GLM-4-Voice",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/zai-org/GLM-4-Voice/blob/main/README_en.md",
   "impacto": "O modelo aberto aceita entrada falada ou escrita e produz respostas em fala e texto, em mandarim e inglês.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante GLM-4 para conversa falada e textual. Pesos acompanhados da licença em 25/10. https://huggingface.co/zai-org/glm-4-voice-9b/commits/main"
  },
  {
   "data": "2024-10-29",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot para Xcode",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.blog/changelog/2024-10-29-github-copilot-code-completion-in-xcode-is-now-available-in-public-preview/",
   "impacto": "A extensão levou sugestões de código ao Xcode, com suporte a Swift, Objective-C e outras linguagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Extensão para o Xcode; F3."
  },
  {
   "data": "2024-10-29",
   "empresa": "Microsoft",
   "modelo": "GitHub Models",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.blog/changelog/2024-10-29-github-models-is-now-available-in-public-preview/",
   "impacto": "A beta pública abriu um catálogo de modelos com área de testes e acesso pela API para desenvolvedores do GitHub.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Catálogo e API próprios; F3."
  },
  {
   "data": "2024-10-29",
   "empresa": "Peking University",
   "modelo": "Pyramid Flow miniFLUX",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/jy0205/Pyramid-Flow/blob/main/README.md",
   "impacto": "A variante aberta adotou uma estrutura inspirada em FLUX e treinada do zero para gerar vídeo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de arquitetura da Pyramid Flow, treinada do zero; M2.",
   "pais": "China",
   "grupo": "ECOSSISTEMA CHINÊS"
  },
  {
   "data": "2024-10-29",
   "empresa": "Stability AI",
   "modelo": "Stable Diffusion 3.5 Medium",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://stability.ai/news-updates/introducing-stable-diffusion-3-5",
   "impacto": "O nível de 2,5B chegou uma semana depois do Large, com foco em execução em equipamentos de consumo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Nível Medium da versão 3.5; M2."
  },
  {
   "data": "2024-10-30",
   "empresa": "Cartesia",
   "modelo": "Cartesia Voice Changer",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://www.cartesia.ai/blog",
   "impacto": "A variante de voz converte gravações para outras vozes, preservando ritmo e prosódia.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de conversão de voz; M2."
  },
  {
   "data": "2024-10-30",
   "empresa": "Meta",
   "modelo": "MobileLLM",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/facebookresearch/MobileLLM",
   "impacto": "A Meta publicou uma família de modelos pequenos para geração de texto em dispositivos móveis.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Modelo de pesquisa compacto do FAIR, como Perception Language Model e CWM (N5) em 2025. Revisão externa."
  },
  {
   "data": "2024-10-30",
   "empresa": "Recraft",
   "modelo": "Recraft API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.recraft.ai/blog/recraft-introduces-a-revolutionary-ai-model-that-thinks-in-design-language",
   "impacto": "Acesso programático ao Recraft para geração e edição de imagens e vetores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: API própria de geração e edição; F3."
  },
  {
   "data": "2024-10-30",
   "empresa": "Recraft",
   "modelo": "Recraft V3",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://www.recraft.ai/blog/recraft-introduces-a-revolutionary-ai-model-that-thinks-in-design-language",
   "impacto": "A terceira geração melhorou o posicionamento de texto, o controle de estilo e a edição de imagens. Abriu para usuários gratuitos e pagos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 3 da série Recraft; M1."
  },
  {
   "data": "2024-10-31",
   "empresa": "Anthropic",
   "modelo": "Claude Desktop",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.whatplugin.ai/p/perplexity-for-elections",
   "impacto": "Aplicativo independente do Claude para macOS e Windows.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo independente para macOS e Windows; F3."
  },
  {
   "data": "2024-10-31",
   "empresa": "OpenAI",
   "modelo": "ChatGPT Search",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-chatgpt-search/",
   "impacto": "O ChatGPT passou a buscar informações atuais na web e a apresentar links para as fontes. Assinantes Plus e Team receberam o acesso no lançamento.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F1: 1.485 pts no HN: 'ChatGPT Search' (id 42008569), no dia; F1."
  },
  {
   "data": "2024-11-01",
   "empresa": "HeyGen",
   "modelo": "Avatar 3.0",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://www.heygen.com/blog/introducing-avatar-3-0-the-next-generation-of-ai-avatars",
   "impacto": "A nova geração de avatares de vídeo melhorou expressão, gestos e sincronização da fala a partir de uma representação do apresentador.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M1: Versão inteira 3 da série de avatares; M1.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-11-02",
   "empresa": "Hugging Face",
   "modelo": "SmolLM2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/blog/Kseniase/insidesmol",
   "impacto": "A segunda geração manteve os três tamanhos e revisou os dados de treinamento para melhorar código, matemática e respostas a instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L1: versão inteira 2 da série SmolLM, antes do SmolLM3 de 2025"
  },
  {
   "data": "2024-11-04",
   "empresa": "Anthropic",
   "modelo": "Claude 3.5 Haiku",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://platform.claude.com/docs/en/release-notes/overview",
   "impacto": "Nível de resposta rápida da série 3.5, liberado inicialmente como modelo de texto na API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N3: Haiku abriu na API em novembro, após o anúncio de outubro. ECI 124,79 ante 133,28 do Sonnet. https://platform.claude.com/docs/en/release-notes/overview"
  },
  {
   "data": "2024-11-04",
   "empresa": "xAI",
   "modelo": "grok-beta",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/api",
   "impacto": "A prévia na API ofereceu 128 mil tokens de contexto e chamadas de função.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Prévia textual grok-beta na beta pública documentada da API da xAI, sem numeração de nova versão. https://x.ai/news/api"
  },
  {
   "data": "2024-11-04",
   "empresa": "xAI",
   "modelo": "xAI API",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/api",
   "impacto": "A beta pública abriu acesso programático à família Grok com créditos mensais até o fim de 2024.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Beta pública com API própria; F3."
  },
  {
   "data": "2024-11-05",
   "empresa": "Tencent",
   "modelo": "Hunyuan-Large",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://github.com/Tencent-Hunyuan/Tencent-Hunyuan-Large",
   "impacto": "A Tencent publicou pesos pré-treinados e Instruct do modelo MoE de 389B totais, com 52B ativos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N6: Abertura dos pesos principais da família Hunyuan, com 389B totais em variantes base e Instruct. https://github.com/Tencent-Hunyuan/Tencent-Hunyuan-Large"
  },
  {
   "data": "2024-11-05",
   "empresa": "Tencent",
   "modelo": "Hunyuan3D 1.0",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://github.com/Tencent-Hunyuan/Hunyuan3D-1",
   "impacto": "O modelo com pesos públicos gera um ativo 3D texturizado a partir de texto ou de uma imagem.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de 3D; M2."
  },
  {
   "data": "2024-11-06",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX1.1 [pro] Ultra",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://bfl.ai/blog/24-11-06-ultra",
   "impacto": "O nível Ultra passou a gerar imagens de até quatro megapixels. A opção Raw busca uma aparência fotográfica mais natural.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Nível Ultra da versão 1.1; M2."
  },
  {
   "data": "2024-11-07",
   "empresa": "Google",
   "modelo": "Google Vids",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://workspaceupdates.googleblog.com/2024/11/google-vids-now-generally-available.html?hl=en",
   "impacto": "O aplicativo web do Workspace monta um primeiro rascunho de vídeo com roteiro, sugestões de cenas e narração a partir de uma descrição e documentos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo de vídeo do Workspace; F3."
  },
  {
   "data": "2024-11-08",
   "empresa": "Zhipu AI",
   "modelo": "CogVideoX1.5",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/THUDM/CogVideo",
   "impacto": "A revisão de 5B gerou vídeos de até dez segundos em resolução mais alta, com opções para texto e imagem.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.5; M2."
  },
  {
   "data": "2024-11-11",
   "empresa": "ByteDance",
   "modelo": "SeedEdit",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://seed.bytedance.com/en/seededit",
   "impacto": "Modelo de edição de imagens por instruções, capaz de mudar elementos mantendo a identidade e a composição original. Ficou disponível por API e foi base para versões posteriores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra M2: Variante de edição por instruções da família Seedream; M2."
  },
  {
   "data": "2024-11-11",
   "empresa": "ElevenLabs",
   "modelo": "Conversational AI",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/introducing-conversational-ai-genfm-market-expansion-and-more",
   "impacto": "O serviço abriu ferramentas para criar agentes de voz com transcrição, modelo de linguagem e fala em tempo real.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Plataforma de agentes de voz com API própria; F3."
  },
  {
   "data": "2024-11-12",
   "empresa": "Alibaba",
   "modelo": "Qwen-Coder-Plus",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
   "impacto": "O nível Plus da linha hospedada de programação foi disponibilizado na API junto da expansão dos modelos Coder abertos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Nível Plus do modelo hospedado de código, com ID próprio. https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
  },
  {
   "data": "2024-11-12",
   "empresa": "Alibaba",
   "modelo": "Qwen2.5-Coder-32B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen2.5-coder-family/",
   "impacto": "O nível de 32B chegou com a expansão da família de código, que passou a abranger seis tamanhos, de 0,5B a 32B.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N3: (N1/N2 examinadas) Tamanho posterior do Coder. O 32B marcou 118,73 no ECI ante 127,22 do Qwen2.5-72B. Pesos anunciados como disponíveis em 12/11. https://qwenlm.github.io/blog/qwen2.5-coder-family/"
  },
  {
   "data": "2024-11-13",
   "empresa": "DeepSeek",
   "modelo": "JanusFlow",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/deepseek-ai/Janus",
   "impacto": "A variante do Janus combinou compreensão de imagens em um modelo autorregressivo e geração de imagens com fluxo retificado.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante de Janus que usa fluxo retificado na geração de imagens e mantém compreensão visual com saída em texto. https://github.com/deepseek-ai/Janus https://huggingface.co/deepseek-ai/JanusFlow-1.3B/commits/main"
  },
  {
   "data": "2024-11-13",
   "empresa": "Shengshu",
   "modelo": "Vidu 1.5",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://www.prnewswire.com/news-releases/vidu-1-5-launch-marks-new-emergence-in-multimodal-ai-to-introduce-groundbreaking-consistency-controls-that-reshape-the-future-of-ai-video-production-302304364.html",
   "impacto": "A revisão gerou vídeos a partir de múltiplas referências com maior consistência de personagens e objetos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Versão decimal 1.5; M2."
  },
  {
   "data": "2024-11-13",
   "empresa": "Windsurf",
   "modelo": "Windsurf Editor",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://windsurf.com/blog/windsurf-launch",
   "impacto": "A Codeium abriu seu editor com o agente Cascade, que usa o contexto do projeto para propor e aplicar mudanças em vários arquivos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: IDE próprio com o agente Cascade; o post no HN teve 101 pts; F3."
  },
  {
   "data": "2024-11-14",
   "empresa": "Google",
   "modelo": "Gemini para iPhone",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/gemini/gemini-iphone-app/",
   "impacto": "O iPhone ganhou um app dedicado para o Gemini, com acesso a conversas por voz e geração de imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente iOS do Gemini; F3."
  },
  {
   "data": "2024-11-14",
   "empresa": "Google",
   "modelo": "gemini-exp-1114",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "O Google liberou na API um modelo experimental de Gemini para avaliação pública.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Checkpoint experimental de Gemini com ID datado, sem geração numerada identificada no anúncio. https://ai.google.dev/gemini-api/docs/changelog#11-14-24"
  },
  {
   "data": "2024-11-15",
   "empresa": "Alibaba",
   "modelo": "Qwen2.5-Turbo",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwen2.5-turbo/",
   "impacto": "O modelo Turbo passou a aceitar até um milhão de tokens na API, com foco em documentos muito longos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Revisão de 1 milhão de tokens do nível Turbo, já oferecido na família de setembro. https://qwenlm.github.io/blog/qwen2.5-llm/ https://qwenlm.github.io/blog/qwen2.5-turbo/"
  },
  {
   "data": "2024-11-15",
   "empresa": "ByteDance",
   "modelo": "PixelDance",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://seed.bytedance.com/en/pixeldance",
   "impacto": "Modelo de vídeo da ByteDance para gerar clipes a partir de texto e imagens, com controle de movimento de câmera e consistência de personagens. Ficou disponível no Jimeng e no Doubao.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra M2: Em setembro, teste fechado; aberto no Jimeng em 15/11/2024 (seletor P2.0 Pro). Revisão externa (Astra)."
  },
  {
   "data": "2024-11-15",
   "empresa": "ByteDance",
   "modelo": "Seaweed",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://finance.sina.com.cn/roll/2024-11-15/doc-incwcvcn0140115.shtml",
   "impacto": "Modelo de vídeo da ByteDance aberto no Jimeng (seletor S2.0 Pro), junto com o PixelDance.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra M2: Série nova. Acrescentado na revisão externa."
  },
  {
   "data": "2024-11-15",
   "empresa": "Kuaishou",
   "modelo": "Kling AI para celular",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://ir.kuaishou.com/static-files/1561a9ec-6131-4d2d-81a7-b220c8520c25#page=9",
   "impacto": "A Kuaishou lançou um app móvel próprio para as funções de geração visual do Kling.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo móvel próprio do Kling; F3."
  },
  {
   "data": "2024-11-18",
   "empresa": "Mistral",
   "modelo": "Mistral Large 24.11",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.mistral.ai/resources/release-notes",
   "impacto": "Snapshot dos modelos Large 2 que atualizou o desempenho em contexto longo e chamadas de função.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: snapshot 24.11 do Large 2"
  },
  {
   "data": "2024-11-18",
   "empresa": "Mistral",
   "modelo": "Pixtral Large",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://mistral.ai/news/pixtral-large",
   "impacto": "O modelo de 124B ampliou o Pixtral para documentos e conjuntos maiores de imagens, com pesos e acesso pela API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: nível Large da série Pixtral (124B)"
  },
  {
   "data": "2024-11-19",
   "empresa": "Suno",
   "modelo": "Suno v4",
   "categoria": "audio",
   "sugestao": "marco",
   "referencia": "https://suno.com/release-notes/v4-is-here",
   "impacto": "Assinantes passaram a usar a quarta geração, com voz mais nítida, estrutura de música mais coerente e opção de remasterizar faixas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 4 da série Suno; M1."
  },
  {
   "data": "2024-11-20",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-R1-Lite-Preview",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://api-docs.deepseek.com/news/news1120/",
   "impacto": "A prévia de raciocínio abriu no chat da DeepSeek, com etapas de raciocínio visíveis e foco em problemas de matemática e código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Primeira abertura da linha R1 no chat público. A versão completa de 20/1 chegou 61 dias depois. https://api-docs.deepseek.com/news/news1120/"
  },
  {
   "data": "2024-11-20",
   "empresa": "Luma",
   "modelo": "Dream Machine para iOS",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://lumalabs.ai/changelog/welcome-to-the-all-new-dream-machine",
   "impacto": "A Luma lançou um cliente iOS para a plataforma de geração de imagens e vídeos, com sincronização da conta do Dream Machine.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Cliente iOS do Dream Machine; F3."
  },
  {
   "data": "2024-11-20",
   "empresa": "OpenAI",
   "modelo": "gpt-4o-2024-11-20",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "O snapshot de novembro do GPT-4o melhorou a escrita criativa e a análise de arquivos no ChatGPT e chegou à API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot de GPT-4o com ECI 128,75, abaixo do melhor do laboratório, o1-mini com 135,27. https://developers.openai.com/api/docs/changelog"
  },
  {
   "data": "2024-11-21",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.1 Canny",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://replicate.com/blog/flux-tools/",
   "impacto": "A variante usa os contornos extraídos de uma imagem para controlar a geometria da imagem que gera.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de controle por contornos; M2."
  },
  {
   "data": "2024-11-21",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.1 Depth",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://replicate.com/blog/flux-tools/",
   "impacto": "A variante condiciona a geração a um mapa de profundidade derivado de outra imagem para conservar a composição espacial.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de controle por profundidade; M2."
  },
  {
   "data": "2024-11-21",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.1 Fill",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://replicate.com/blog/flux-tools/",
   "impacto": "A variante edita áreas marcadas em uma imagem ou amplia a composição além das bordas. As opções Dev e Pro ficaram disponíveis.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de preenchimento/expansão; M2."
  },
  {
   "data": "2024-11-21",
   "empresa": "Black Forest Labs",
   "modelo": "FLUX.1 Redux",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://replicate.com/blog/flux-tools/",
   "impacto": "A variante gera novas imagens a partir de uma imagem de referência, mantendo elementos reconhecíveis da composição ou estilo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Variante de referência visual; M2."
  },
  {
   "data": "2024-11-21",
   "empresa": "Google",
   "modelo": "LearnLM 1.5 Pro Experimental",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/products-and-platforms/products/education/learning-in-the-ai-era/",
   "impacto": "A prévia experimental disponível no AI Studio foi otimizada para apoiar tutoria e formular respostas pedagógicas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Variante experimental de Gemini 1.5 voltada à tutoria, pública no AI Studio. https://blog.google/products-and-platforms/products/education/learning-in-the-ai-era/"
  },
  {
   "data": "2024-11-21",
   "empresa": "Google",
   "modelo": "Veo",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://deepmind.google/blog/empowering-youtube-creators-with-generative-ai/",
   "impacto": "Primeira versão do Veo, usada no Dream Screen do YouTube Shorts.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra M2: Série nova (o marco é o Veo 2, em 2025). Acrescentado na revisão externa."
  },
  {
   "data": "2024-11-21",
   "empresa": "Google",
   "modelo": "gemini-exp-1121",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "A segunda prévia de novembro atualizou a capacidade do modelo Gemini experimental na API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Novo checkpoint experimental depois do 1114, sem nova versão numerada identificada. https://ai.google.dev/gemini-api/docs/changelog#11-21-24"
  },
  {
   "data": "2024-11-21",
   "empresa": "Lightricks",
   "modelo": "LTX-Video 0.9.0",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/Lightricks/LTX-Video",
   "impacto": "A Lightricks publicou o primeiro conjunto de pesos para geração aberta de vídeo, com foco em rapidez e execução local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova aberta de vídeo; M2."
  },
  {
   "data": "2024-11-21",
   "empresa": "Lovable",
   "modelo": "Lovable",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://news.ycombinator.com/item?id=42206666",
   "impacto": "Abertura do construtor web antes chamado gptengineer.app, com edição de código e integração com Supabase para aplicações completas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Construtor web próprio; post do Show HN com 32 pts; F3."
  },
  {
   "data": "2024-11-24",
   "empresa": "Cursor",
   "modelo": "Cursor 0.43",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cursor.com/changelog/0-43-x",
   "impacto": "O editor ganhou um modo agente no Composer com seleção autônoma de contexto e execução de comandos, além de geração de mensagens de commit.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Versão menor 0.43; F3."
  },
  {
   "data": "2024-11-25",
   "empresa": "Anthropic",
   "modelo": "Model Context Protocol",
   "categoria": "ferramenta",
   "sugestao": "marco",
   "referencia": "https://www.anthropic.com/news/model-context-protocol",
   "impacto": "O padrão aberto especificou como aplicativos com modelos de linguagem descobrem ferramentas e fontes de contexto em servidores.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F1: 872 pts no HN: 'Model Context Protocol' (id 42237424), no dia; protocolo aberto com especificação própria; F1."
  },
  {
   "data": "2024-11-26",
   "empresa": "Allen AI",
   "modelo": "OLMo 2",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://allenai.org/blog/olmo2",
   "impacto": "A segunda geração reuniu pesos de 7B e 13B, código, dados e checkpoints de treinamento. Incluiu modelos base e de instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L1: versão inteira 2 da série OLMo, com pesos de 7B e 13B"
  },
  {
   "data": "2024-11-26",
   "empresa": "Hugging Face",
   "modelo": "SmolVLM",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/blog/smolvlm",
   "impacto": "A família aberta de 2B combinou o modelo SmolLM2 com entrada de imagens em uma configuração para execução local.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da série visual SmolVLM"
  },
  {
   "data": "2024-11-28",
   "empresa": "Alibaba",
   "modelo": "QwQ-32B-Preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwq-32b-preview/",
   "impacto": "Prévia aberta de 32B voltada a raciocínio em matemática e programação, com contexto de 32 mil tokens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Prévia pública especializada em raciocínio da família Qwen, como o QwQ-32B dos exemplos. https://qwenlm.github.io/blog/qwq-32b-preview/"
  },
  {
   "data": "2024-11-29",
   "empresa": "Prime Intellect",
   "modelo": "INTELLECT-1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.primeintellect.ai/blog/intellect-1-release",
   "impacto": "Modelo de 10B treinado de forma descentralizada, com pesos abertos.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra L2: Primeira versão de série nova; ECI 84,1. Acrescentado na revisão externa.",
   "pais": "Estados Unidos",
   "grupo": "ECOSSISTEMA NORTE-AMERICANO"
  },
  {
   "data": "2024-12-03",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Canvas",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2024/12/amazon-nova-foundation-models-bedrock/",
   "impacto": "Modelo de geração e edição de imagens com controles de layout, cor e marca-d'água, disponível no Bedrock.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de imagem da Amazon; M2."
  },
  {
   "data": "2024-12-03",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Lite",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2024/12/amazon-nova-foundation-models-bedrock/",
   "impacto": "Modelo multimodal de menor custo que lê texto, imagens e vídeo e devolve texto pelo Bedrock.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: nível menor do anúncio Nova de 03/12/2024; o marco do anúncio é o Nova Pro, fora do lote"
  },
  {
   "data": "2024-12-03",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Micro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2024/12/amazon-nova-foundation-models-bedrock/",
   "impacto": "Modelo exclusivamente textual da geração Nova, com menor custo e latência para operações de alto volume.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: nível Micro do anúncio Nova de 03/12/2024; o marco é o Nova Pro, fora do lote"
  },
  {
   "data": "2024-12-03",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Pro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2024/12/amazon-nova-foundation-models-bedrock/",
   "impacto": "Nível mais capaz da primeira geração Nova, no Amazon Bedrock.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra L2: Primeira geração de série nova (o marco é o Nova 2, em 2025). Acrescentado na revisão externa."
  },
  {
   "data": "2024-12-03",
   "empresa": "Amazon",
   "modelo": "Amazon Nova Reel",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://aws.amazon.com/about-aws/whats-new/2024/12/amazon-nova-foundation-models-bedrock/",
   "impacto": "Modelo do Bedrock para gerar clipes a partir de texto e imagens, com controles de movimento de câmera.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de vídeo da Amazon; M2."
  },
  {
   "data": "2024-12-03",
   "empresa": "Tencent",
   "modelo": "HunyuanVideo",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/Tencent-Hunyuan/HunyuanVideo",
   "impacto": "A primeira geração do modelo de vídeo da Tencent ganhou pesos e código de inferência para criar clipes a partir de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Série nova de vídeo; M2."
  },
  {
   "data": "2024-12-04",
   "empresa": "Google",
   "modelo": "GenCast",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://deepmind.google/blog/gencast-predicts-weather-and-the-risks-of-extreme-conditions-with-sota-accuracy/",
   "impacto": "Modelo de difusão com código e pesos abertos para gerar conjuntos de previsões meteorológicas globais.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de previsão meteorológica, com pesos abertos; M2."
  },
  {
   "data": "2024-12-05",
   "empresa": "ByteDance",
   "modelo": "Seedream 2.0",
   "categoria": "imagem",
   "sugestao": "marco",
   "referencia": "https://seed.bytedance.com/blog/doubao-text-to-image-technical-report-released-full-disclosure-of-data-processing-pre-training-and-rlhf-workflow",
   "impacto": "Modelo bilíngue de texto para imagem integrado ao Doubao e ao Jimeng no início de dezembro, com forte renderização de texto em chinês e inglês. A ByteDance publicou depois o relatório técnico com o processo de dados e pós-treinamento.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: deepseek). Regra M1: Versão inteira 2 da série Seedream; M1."
  },
  {
   "data": "2024-12-05",
   "empresa": "Google",
   "modelo": "PaliGemma 2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.googleblog.com/en/introducing-paligemma-2-powerful-vision-language-models-simple-fine-tuning/?linkId=11978579&trk=article-ssr-frontend-pulse_little-text-block",
   "impacto": "A segunda geração de visão e linguagem saiu em 3B, 10B e 28B, com várias resoluções para adaptação a tarefas visuais.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Revisão numerada da especialização visual PaliGemma, com pesos de três tamanhos. https://developers.googleblog.com/en/introducing-paligemma-2-powerful-vision-language-models-simple-fine-tuning/"
  },
  {
   "data": "2024-12-05",
   "empresa": "OpenAI",
   "modelo": "o1",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://openai.com/index/introducing-chatgpt-pro/",
   "impacto": "A edição completa do o1 chegou ao ChatGPT com raciocínio sobre imagens e respostas geralmente mais rápidas que as da prévia. A API abriu em 17 de dezembro.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N7: Edição completa de o1 no ChatGPT 84 dias após a prévia. Recorde geral de 141,17 na ECI, 5,90 pontos sobre o1-mini. https://openai.com/index/introducing-chatgpt-pro/"
  },
  {
   "data": "2024-12-05",
   "empresa": "OpenAI",
   "modelo": "o1 pro mode",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-chatgpt-pro/",
   "impacto": "A assinatura Pro trouxe uma variante do o1 que emprega mais computação em problemas de matemática, ciência e programação.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Modo do o1 com mais computação, aberto na assinatura Pro, sem recorde elegível pela N7. https://openai.com/index/introducing-chatgpt-pro/"
  },
  {
   "data": "2024-12-05",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternVL2.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/OpenGVLab/InternVL",
   "impacto": "A família de 1B a 78B avançou na leitura de imagens e documentos e incluiu modelos com base própria InternLM2.5.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L2: versão decimal 2.5 da série InternVL"
  },
  {
   "data": "2024-12-06",
   "empresa": "Google",
   "modelo": "gemini-exp-1206",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "Modelo experimental do Gemini no AI Studio e na API.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N4: Prévia experimental, como gemini-exp-1114 e 1121. Acrescentado na revisão externa."
  },
  {
   "data": "2024-12-06",
   "empresa": "Meta",
   "modelo": "Llama 3.3",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct?expand%5B%5D=downloads",
   "impacto": "O modelo de instruções multilíngue de 70B levou parte do desempenho do 405B a um modelo de texto menor.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N1: Estreia da versão 3.3 com pesos do 70B Instruct (ECI 126,20). https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct"
  },
  {
   "data": "2024-12-06",
   "empresa": "Microsoft",
   "modelo": "TRELLIS",
   "categoria": "outros",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/spaces/microsoft/TRELLIS/discussions/1",
   "impacto": "O modelo gerou ativos tridimensionais texturizados a partir de uma imagem, com uma demonstração pública no Hugging Face.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de 3D, com demonstração pública; M2."
  },
  {
   "data": "2024-12-09",
   "empresa": "LG AI Research",
   "modelo": "EXAONE 3.5",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/LG-AI-EXAONE/K-EXAONE",
   "impacto": "A revisão disponibilizou pesos de 2,4B, 7,8B e 32B, com contexto longo e uso em coreano e inglês.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 3.5, após a 3.0; pesos de 2,4B, 7,8B e 32B"
  },
  {
   "data": "2024-12-09",
   "empresa": "xAI",
   "modelo": "Aurora",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-image-generation-release",
   "impacto": "O modelo autorregressivo de imagem começou a ser liberado no Grok no X para gerar imagens realistas a partir de texto.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova de imagem no Grok; M2."
  },
  {
   "data": "2024-12-10",
   "empresa": "Cognition",
   "modelo": "Devin",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cognition.ai/blog/devin-generally-available",
   "impacto": "O agente de desenvolvimento abriu por assinatura, com ambiente próprio, integração ao Slack e extensão de IDE em beta.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra F3: Agente aberto por assinatura; o anúncio de março era restrito e o post de 530 pts não é da abertura; sem F1; F3."
  },
  {
   "data": "2024-12-10",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V2.5-1210",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://api-docs.deepseek.com/news/news1210/",
   "impacto": "O snapshot final de V2.5 atualizou competências de matemática, escrita e código no chat, na API e nos pesos publicados.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Snapshot datado da versão 2.5 no chat, na API e em pesos. https://api-docs.deepseek.com/news/news1210/"
  },
  {
   "data": "2024-12-10",
   "empresa": "Google",
   "modelo": "Imagen 3 Fast",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/release-notes",
   "impacto": "Variante de baixa latência da terceira geração do Imagen liberada para todos os clientes do Vertex AI.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Nível Fast da versão 3 do Imagen; M2."
  },
  {
   "data": "2024-12-11",
   "empresa": "Apple",
   "modelo": "Image Playground",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://www.apple.com/newsroom/2024/12/apple-intelligence-now-features-image-playground-genmoji-and-more/",
   "impacto": "A Apple lançou um aplicativo dedicado para gerar ilustrações a partir de texto, conceitos ou fotos de referência.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Aplicativo próprio distribuído com a atualização do sistema; F3."
  },
  {
   "data": "2024-12-12",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternLM-XComposer2.5-OmniLive",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/InternLM/InternLM-XComposer",
   "impacto": "Foram publicados pesos de 7B para interação em texto com fluxos prolongados de áudio e vídeo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante OmniLive da XComposer2.5"
  },
  {
   "data": "2024-12-12",
   "empresa": "xAI",
   "modelo": "Grok-2 (dezembro)",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://x.ai/news/grok-1212",
   "impacto": "A atualização liberada no X reduziu a latência e melhorou respostas multilíngues e seguimento de instruções.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N4: Revisão do Grok-2 no X com ECI 129,74, sem recorde geral e sem ECI do Grok anterior para demonstrar N2. https://x.ai/news/grok-1212"
  },
  {
   "data": "2024-12-12",
   "empresa": "xAI",
   "modelo": "Grok-2 Vision",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.x.ai/docs/models",
   "impacto": "Variante de visão do Grok-2 (grok-2-vision-1212) na API pública da xAI.",
   "motivo": "Faltava na régua (revisão externa de 2022–2024). Regra N5: Variante especializada. Acrescentado na revisão externa."
  },
  {
   "data": "2024-12-13",
   "empresa": "Cohere",
   "modelo": "Command R7B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://docs.cohere.com/v2/changelog/command-r-7b",
   "impacto": "O nível de 7B foi liberado na plataforma da Cohere e como pesos, com foco em fluxo rápido de tarefas de recuperação e ferramentas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: primeira versão da linha Command R7B; 7B é tamanho, não versão"
  },
  {
   "data": "2024-12-13",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-VL2",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/deepseek-ai/DeepSeek-VL2",
   "impacto": "A variante visual da geração V2 ganhou uma arquitetura MoE e pesos nos níveis tiny, small e completo, com leitura de documentos e imagens.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Segunda geração da variante visual DeepSeek-VL, especializada em interpretação visual e saída textual. https://github.com/deepseek-ai/DeepSeek-VL2"
  },
  {
   "data": "2024-12-13",
   "empresa": "Pika",
   "modelo": "Pika 2.0",
   "categoria": "video",
   "sugestao": "marco",
   "referencia": "https://www.testingcatalog.com/pika-labs-launches-pika-2-0-featuring-image-to-video-scene-ingredients/",
   "impacto": "A segunda geração passou a combinar imagens de referência para pessoas, lugares e objetos na criação de um vídeo.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M1: Versão inteira 2 da série Pika; M1."
  },
  {
   "data": "2024-12-16",
   "empresa": "Google",
   "modelo": "Imagen 3 (dezembro)",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/video-image-generation-update-december-2024/",
   "impacto": "O modelo de dezembro melhorou composição, detalhes e fidelidade ao texto e começou a chegar ao ImageFX.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Atualização da versão 3 do Imagen; M2."
  },
  {
   "data": "2024-12-16",
   "empresa": "Google",
   "modelo": "Whisk",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://blog.google/innovation-and-ai/models-and-research/google-labs/whisk/",
   "impacto": "O experimento do Google Labs usava imagens como referência para assunto, cena e estilo, combinando Gemini e Imagen 3.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Experimento do Google Labs com endereço próprio; F3."
  },
  {
   "data": "2024-12-17",
   "empresa": "Cursor",
   "modelo": "Cursor 0.44",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://cursor.com/changelog/0-44-x",
   "impacto": "A revisão trouxe mais fontes consultáveis pelo agente, persistência de estados do Composer e atualização das sugestões do Tab.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Versão menor 0.44; F3."
  },
  {
   "data": "2024-12-17",
   "empresa": "OpenAI",
   "modelo": "GPT-4o mini Realtime Preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://developers.openai.com/api/docs/changelog",
   "impacto": "A variante em tempo real do GPT-4o mini levou conversas de voz com latência baixa a um modelo mais barato.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Primeira variante pública de GPT-4o mini para áudio em tempo real, com os dois IDs do mesmo snapshot agrupados. https://openai.com/index/o1-and-new-tools-for-developers/"
  },
  {
   "data": "2024-12-17",
   "empresa": "Technology Innovation Institute",
   "modelo": "Falcon 3",
   "categoria": "linguagem",
   "sugestao": "marco",
   "referencia": "https://huggingface.co/blog/falcon3",
   "impacto": "A terceira geração abriu modelos de 1B, 3B, 7B e 10B em versões base e de instruções, voltados a geração multilíngue e código.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra L1: versão inteira 3 da série Falcon (1B, 3B, 7B e 10B)"
  },
  {
   "data": "2024-12-18",
   "empresa": "ElevenLabs",
   "modelo": "Eleven Flash",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://elevenlabs.io/blog/meet-flash?_hsmi=341274233",
   "impacto": "A ElevenLabs abriu Flash v2 e v2.5 para síntese de fala de baixa latência. Os níveis de inglês e multilíngue usam a mesma família.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Série nova Flash (v2 e v2.5 no mesmo anúncio); M2."
  },
  {
   "data": "2024-12-18",
   "empresa": "IBM",
   "modelo": "Granite 3.1",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://www.ibm.com/new/announcements/ibm-granite-3-1-powerful-performance-long-context-and-more",
   "impacto": "A versão ampliou o contexto a 128 mil tokens e atualizou os modelos densos e MoE com pesos Apache 2.0.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: versão decimal 3.1, após a 3.0; contexto de 128K"
  },
  {
   "data": "2024-12-19",
   "empresa": "Google",
   "modelo": "Gemini 2.0 Flash Thinking Experimental",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://ai.google.dev/gemini-api/docs/changelog",
   "impacto": "A variante experimental do Flash passou a explicitar etapas de raciocínio e ficou disponível no AI Studio e na API.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra N5: Variante Thinking do Flash da versão 2.0 já aberta. https://ai.google.dev/gemini-api/docs/changelog"
  },
  {
   "data": "2024-12-19",
   "empresa": "Kuaishou",
   "modelo": "Kling AI 1.6",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://ir.kuaishou.com/static-files/1561a9ec-6131-4d2d-81a7-b220c8520c25#page=9",
   "impacto": "A revisão 1.6 do modelo de vídeo chegou à plataforma de criação Kling.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol e deepseek). Regra M2: Versão decimal 1.6; lançamento em 19/12/2024 (Kling/PiAPI), não 22/12."
  },
  {
   "data": "2024-12-19",
   "empresa": "Kuaishou",
   "modelo": "Kolors 1.5",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://ir.kuaishou.com/static-files/1561a9ec-6131-4d2d-81a7-b220c8520c25#page=9",
   "impacto": "A revisão do modelo de imagem disponível no Kling melhorou a qualidade visual e o acabamento de retratos.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Versão decimal 1.5; M2."
  },
  {
   "data": "2024-12-20",
   "empresa": "Lightricks",
   "modelo": "LTX-Video 0.9.1",
   "categoria": "video",
   "sugestao": "secundario",
   "referencia": "https://github.com/Lightricks/LTX-Video",
   "impacto": "O novo checkpoint trouxe melhorias na qualidade de imagem e no movimento em vídeos gerados.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra M2: Patch 0.9.1 da série 0.9; M2."
  },
  {
   "data": "2024-12-20",
   "empresa": "Shanghai AI Laboratory",
   "modelo": "InternVL2.5-MPO",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://github.com/OpenGVLab/InternVL",
   "impacto": "A série ajustada com otimização de preferências mistas trouxe pesos públicos para melhorar respostas que exigem raciocínio visual.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra L2: variante MPO da InternVL2.5"
  },
  {
   "data": "2024-12-24",
   "empresa": "Zhipu AI",
   "modelo": "CogAgent-9B-20241220",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://huggingface.co/zai-org/cogagent-9b-20241220/commits/main",
   "impacto": "Modelo aberto de 9B sobre GLM-4V-9B para interpretar capturas de tela e executar ações em interfaces.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Modelo de interfaces com pesos sobre GLM-4V-9B da própria Zhipu, publicado em 24/12. https://github.com/zai-org/CogAgent https://huggingface.co/zai-org/cogagent-9b-20241220/commits/main"
  },
  {
   "data": "2024-12-25",
   "empresa": "Alibaba",
   "modelo": "QVQ-72B-Preview",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qvq-72b-preview/",
   "impacto": "Prévia aberta de raciocínio visual, capaz de combinar imagens e etapas de raciocínio em problemas como matemática com diagramas.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra N5: Prévia de raciocínio visual em texto sobre Qwen2-VL. https://qwenlm.github.io/blog/qvq-72b-preview/"
  },
  {
   "data": "2024-12-30",
   "empresa": "Microsoft",
   "modelo": "GitHub Copilot Workspace",
   "categoria": "ferramenta",
   "sugestao": "secundario",
   "referencia": "https://github.blog/changelog/2024-12-30-expanding-access-to-the-github-copilot-workspace-technical-preview/",
   "impacto": "Assinantes do Copilot passaram a poder usar o ambiente web para transformar uma issue em plano, mudanças de código e pull request.",
   "motivo": "Faltava na régua (curadoria de 2022–2024: sol). Regra F3: Ambiente web separado, aberto a assinantes do Copilot; F3."
  },
  {
   "data": "2025-01-14",
   "empresa": "Meta",
   "modelo": "JASCO",
   "categoria": "audio",
   "sugestao": "secundario",
   "referencia": "https://github.com/facebookresearch/audiocraft/blob/3c38b720398bfb587e0c42e8cd91f4c05293c82a/CHANGELOG.md",
   "impacto": "O código de inferência e os checkpoints do JASCO, modelo de música controlável por texto, acordes e bateria, saíram no AudioCraft.",
   "motivo": "Regra M2: série nova de música condicionada; em 18/06/2024 era só anúncio, e a liberação pública do código e dos checkpoints veio em 14/01/2025."
  },
  {
   "data": "2025-01-17",
   "empresa": "Runway",
   "modelo": "Frames",
   "categoria": "imagem",
   "sugestao": "secundario",
   "referencia": "https://runwayml.com/research/introducing-frames",
   "impacto": "O Frames, primeiro modelo de imagem da Runway, chegou aos planos Unlimited e Enterprise; antes, o acesso era gradual para criadores.",
   "motivo": "Regra M2: série nova de imagem (primeiro modelo de imagem da Runway); o anúncio de 25/11/2024 era distribuição gradual e só abriu ao público em 17/01/2025."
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
        return i >= 0 && String(campo === 'data' ? _fmtDate(v[i]) : v[i]).trim().toLowerCase() === String(m.de[campo]).trim().toLowerCase();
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
