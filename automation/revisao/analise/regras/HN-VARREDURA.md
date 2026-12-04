# Varredura do Hacker News (segunda revisão externa, 04/12/2026)

A primeira busca (`hn.py`) exigia o nome da linha da régua no título do post. Com isso, recursos
cadastrados com nome em português ("Study mode no ChatGPT") ou com outra ordem de palavras ("Claude
Cowork" × "Cowork: Claude Code for...") não tinham como cumprir a F1. As revisões do GPT-6.2 Astra e
do Gemini 4 Neon apontaram o problema.

A busca nova não depende da grafia:
1. `hn500_baixar.py` baixa **todos** os posts com 500 pontos ou mais de 20/12/2024 a 18/12/2026
   (API da Algolia, janelas de 10 dias): 3.964 posts em `hn500.json`.
2. `hn500-ia.txt` filtra os títulos com nomes de produtos e empresas de IA (502 posts).
3. Cada post com cara de lançamento foi lido e classificado à mão, nos dois anos igual: ligado a uma
   linha da régua (F1), linha nova (empresa que já está na régua) ou fora (motivo abaixo).

## Ligados a linhas que já estavam na régua (viraram marco pela F1)
Zed Agent (747), Agent Skills (816), Study mode no ChatGPT (1.130), Le Chat – Deep Research (664),
Ollama app (560), Claude Code on the web (578), Claude Cowork (1.298), Codex app (805), Zed 1.0 (2.153;
marco pela F2).

## Linhas novas (lançamento de empresa que já está na régua)
2025: Pesquisa na web no Claude (1.233), Integrations no Claude (734), Edit Prediction (Zeta) no Zed
(516), Le Chat Enterprise (508), Criação de arquivos no Claude (659), Developer Mode no ChatGPT (517),
Memória no Claude (559).
2026: Remote Control no Claude Code (544), Importação de memória no Claude (592), Mistral Forge (733),
Ollama com MLX no Apple Silicon (648), Routines no Claude Code (720), Codex for (almost) everything
(1.001), Claude for Small Business (541).

## Fora, com o motivo
- Só linha de changelog, sem página de anúncio: Claude Code com LSP (511, 2025); Claude Code lê
  AGENTS.md (741, 2026).
- Não é lançamento de IA: Zed no Windows (548, 2025), "You can now disable all AI features in Zed"
  (577, 2025), Cursor Origin, hospedagem de código (597, 2026).
- Acesso restrito (lista de espera ou beta fechada): Claude Duet (568, 2026), Zed Delta/DeltaDB (529,
  2026). Entram como `restrito` se alguém os cadastrar; não contam.
- Sem produto que se possa usar: AlphaEvolve (1.036, 2025), Midjourney Medical (1.377, 2026: scanner
  previsto para 2027).
- Parceria ou ampliação: Mistral × Mozilla no Firefox (591, 2026), pesos do Mistral Large 4 (1.732,
  2026), Grok Build aberto (590, 2026).
- Não generativo: Gemini Decisions API (571, 2026; decisões de escolha fechada), DeepSeek OCR e
  Mistral OCR.
- Modelos de linguagem e mídia: a F1 não vale para modelos (eles seguem N, L e M).
- Projeto de pessoa ou de empresa sem linha na régua (lacuna de cobertura, igual nos dois anos, não
  acrescentada): 2025 Void (948), NanoChat (1.523), Claudia (501), Llama.vim (530); 2026 Agent
  Safehouse (823), qm (682), Ollaya (618), DeepInfer (2.355).

## Limite
A janela da F1 vai até 14 dias depois do lançamento. Em 04/12/2026, as linhas de 20/11 a 04/12/2026
ainda não completaram a janela; em 2025 a mesma faixa já estava completa. Refazer a varredura depois
de 18/12/2026.
