# Segunda rodada de revisão externa (GPT-6.2 Astra high e Gemini 4 Neon medium, 04/12/2026).
# 1) Corrige decisões do 2026-12-04-regras-decisoes.tsv e acrescenta as linhas que faltavam (lote R2).
# 2) Gera a revisão 2026-12-04-regras-2.json comparando TODAS as decisões (níveis dos 12 laboratórios
#    e regras I/F/M/L) com a planilha atual, sem depender de revisões anteriores.
# Uso: python revisao2.py <raiz do repositório> <dump gviz atual>
import csv, json, re, sys, collections
REG, DUMP = sys.argv[1], sys.argv[2]
RV = f'{REG}/automation/revisao'
HN = lambda p, i, t: f"{p} pts no Hacker News ('{t}', id {i})"

# ── Correções de decisão: chave -> (decisao, regra, tipo, nota) ──
MOD = {
 # resíduos da antiga exigência de "trilha"
 '2026-06-08|Apple|ADM 3 Cloud': ('publicado', 'M1', 'versao', 'Terceira geração do ADM pelo nome oficial; o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua; M1.'),
 '2026-02-17|Recraft|Recraft V4': ('publicado', 'M1', 'versao', 'Versão inteira 4 da série Recraft pelo nome oficial (V3 é de 2024); M1.'),
 '2026-04-15|Baidu|ERNIE-Image': ('secundario', 'M2', 'serie-secundaria', 'Primeiro modelo da série ERNIE-Image, sem número de versão; série nova é M2.'),
 '2025-07-08|Moonvalley|Marey': ('secundario', 'M2', 'serie-secundaria', 'Primeiro modelo da série Marey, sem número de versão; série nova é M2.'),
 '2025-07-21|Motif Technologies|Motif Vision 6B Preview': ('secundario', 'M2', 'serie-secundaria', 'Primeiro modelo de imagem da Motif, sem número de versão; série nova é M2.'),
 '2026-09-23|Recraft|Recraft V4.1 Flash': ('secundario', 'M2', 'versao-menor', 'Versão decimal 4.1, em nível Flash; M2.'),
 # versão 1.0 e sinal do Hacker News (F1 vale para produto, cliente e recurso)
 '2026-04-29|Zed|Zed 1.0': ('publicado', 'F2', 'versao', 'Versão 1.0 do Zed, que teve versões 0.x públicas desde 2023 (fora da régua); 0.x → 1.0 é versão inteira nova; ' + HN(2153, 47949027, 'Zed 1.0') + '; F2.'),
 '2025-05-07|Zed|Zed Agent': ('publicado', 'F1', 'novo', HN(747, 43912844, 'Zed: High-performance AI Code Editor') + ', sobre o lançamento do agente; F1.'),
 '2025-10-20|Anthropic|Claude Code on the web': ('publicado', 'F1', 'cliente', HN(578, 45647166, 'Claude Code on the web') + '; F1 vale também para cliente novo.'),
 '2026-02-02|OpenAI|Codex app': ('publicado', 'F1', 'cliente', HN(805, 46859054, 'The Codex App') + '; F1 vale também para cliente novo.'),
 '2026-01-12|Anthropic|Claude Cowork': ('publicado', 'F1', 'novo', HN(1298, 46593022, 'Cowork: Claude Code for the rest of your work') + '; F1.'),
 '2025-10-16|Anthropic|Agent Skills': ('publicado', 'F1', 'recurso', HN(816, 45607117, 'Claude Skills') + '; recurso com o sinal da F1 entra como marco.'),
 '2025-07-29|OpenAI|Study mode no ChatGPT': ('publicado', 'F1', 'recurso', HN(1130, 44725764, 'Study mode') + '; recurso com o sinal da F1 entra como marco.'),
 '2025-07-17|Mistral|Le Chat – Deep Research': ('publicado', 'F1', 'recurso', HN(664, 44594156, 'Mistral Releases Deep Research, Voice, Projects in Le Chat') + '; recurso com o sinal da F1 entra como marco.'),
 '2025-07-30|Ollama|Ollama app': ('publicado', 'F1', 'novo', HN(560, 44739632, "Ollama's new app") + '; F1.'),
 # x.y que não abre o inteiro: a x.0 (ou outra x.z) saiu antes
 '2025-09-08|Tencent|HunyuanImage 2.1': ('secundario', 'M2', 'versao-menor', 'O HunyuanImage 2.0 saiu em 16/05/2025 (linha acrescentada nesta revisão); 2.1 é decimal; M2.'),
 '2026-11-27|Tencent|Hy3D 3.6': ('secundario', 'M2', 'versao-menor', 'O Hunyuan3D 3.0 saiu em 16/09/2025 (linha acrescentada nesta revisão); 3.6 é decimal; M2.'),
 '2026-04-29|IBM|Granite Speech 4.1': ('secundario', 'M2', 'versao-menor', 'O Granite 4.0 1B Speech saiu em 06/03/2026 (linha acrescentada nesta revisão); 4.1 é decimal; M2.'),
 '2026-10-01|Microsoft|MAI Transcribe 2 Streaming': ('secundario', 'M2', 'variante', 'O MAI-Transcribe-2 saiu em 03/09/2026 (linha acrescentada nesta revisão); a versão em streaming é variante; M2.'),
 # número ≥ 2 sem antecessora na régua é versão inteira nova
 '2025-04-02|MiniMax|Speech-02': ('publicado', 'M1', 'versao', 'Versão 02 da série Speech da MiniMax; o número ≥ 2 mostra que houve versão anterior, mesmo fora da régua (como o Hailuo 02); M1.'),
 '2025-12-16|Microsoft|TRELLIS.2': ('publicado', 'M1', 'versao', 'Versão 2 da série TRELLIS (a 1 é de 2024, fora da régua); M1.'),
 '2025-03-06|Google|Chirp 3: HD voices': ('publicado', 'M1', 'versao', 'Primeira liberação da geração Chirp 3 (o Chirp 2 é de 2024); M1.'),
 # nome novo sem número e nome técnico oficial
 '2026-07-28|OpenAI|GPT-Transcribe': ('secundario', 'M2', 'serie-secundaria', 'Nome novo, sem número de versão; ser sucessora de outro modelo não está na regra; série nova é M2.'),
 '2026-02-26|Google|Nano Banana 2': ('secundario', 'M2', 'versao-menor', 'O nome técnico oficial é Gemini 3.1 Flash Image; a geração 3 de imagem abriu com o Gemini 3 Pro Image (Nano Banana Pro, 20/11/2025); decimal; M2.'),
 '2026-12-03|Google|MedGemma 2': ('secundario', 'N5', 'especializada', 'Modelo de linguagem do Google (12 laboratórios), variante médica do Gemma; N5.'),
 # primeira liberação da versão é o marco (a cláusula dos 30 dias saiu de M1 e L1)
 '2025-11-25|Black Forest Labs|FLUX.2 [pro]': ('publicado', 'M1', 'versao', 'Primeira liberação da versão 2 (com [dev] e [flex] no mesmo dia; [pro] é o nível de cima do dia); M1.'),
 '2025-12-16|Black Forest Labs|FLUX.2 [max]': ('secundario', 'M2', 'nivel', 'Nível [max] da versão 2, que abriu com o [pro] em 25/11/2025; M2.'),
 '2025-09-10|InclusionAI|Ling-mini-2.0': ('publicado', 'L1', 'versao', 'Primeira liberação da versão Ling 2.0 (o Flash veio 8 dias depois); L1.'),
 '2025-09-18|InclusionAI|Ling-flash-2.0': ('secundario', 'L2', 'nivel', 'Nível Flash da versão Ling 2.0, que abriu com o mini em 10/09/2025; L2.'),
 '2025-03-13|Allen AI|Olmo 2 32B': ('secundario', 'L2', 'nivel', 'O Olmo 2 abriu em 26/11/2024 com 7B e 13B; o 32B é nível posterior da mesma versão; L2.'),
 # derivados declarados de modelo de outra empresa (I2)
 '2025-09-09|MBZUAI|K2 Think': ('descartado', 'I2', 'derivado', 'Construído sobre o Qwen2.5-32B da Alibaba (artigo e ficha do modelo); derivado de modelo de outra empresa.'),
 '2025-07-26|Shanghai AI Laboratory|Intern-S1': ('descartado', 'I2', 'derivado', 'Construído sobre o Qwen3-235B da Alibaba, com pré-treino continuado (ficha do modelo); derivado de modelo de outra empresa.'),
 '2025-11-18|Allen AI|DR Tulu-8B': ('descartado', 'I2', 'derivado', 'Treinado sobre o Qwen3-8B da Alibaba; derivado de modelo de outra empresa.'),
 '2026-12-01|Allen AI|DR Tulu 2': ('descartado', 'I2', 'derivado', 'Treinado sobre o Qwen3.5-4B da Alibaba; derivado de modelo de outra empresa.'),
 '2026-03-24|Allen AI|MolmoWeb': ('descartado', 'I2', 'derivado', 'Construído sobre o Molmo 2 de 8B, cuja base de linguagem é o Qwen3-8B (ficha do modelo); derivado de modelo de outra empresa.'),
 '2026-09-10|Cognition|SWE-2': ('descartado', 'I2', 'derivado', 'Pós-treinado a partir do Kimi K3 da Moonshot AI, como o SWE-2.1; derivado de modelo de outra empresa.'),
 '2026-05-18|Cursor|Composer 2.5': ('descartado', 'I2', 'derivado', 'Construído sobre o Kimi K2.5 da Moonshot AI, como o Composer 2 (Cursor); derivado de modelo de outra empresa.'),
 # "primeiro no mercado" com predecessor ou sem fonte que compare
 '2025-04-14|Microsoft|BitNet b1.58 2B4T': ('secundario', 'L2', 'especializada', 'N8 negada: o TriLM de 2,4B (Spectra, 2024) já era LLM aberto treinado com pesos ternários; variante de arquitetura; L2.'),
 '2025-11-19|Xiaomi|MiMo-Embodied': ('secundario', 'L2', 'especializada', 'N8 negada: o pioneirismo só vale num recorte que soma qualificadores (aberto + direção + IA incorporada); variante especializada; L2.'),
 '2025-12-01|Kuaishou|Kling O1': ('secundario', 'M2', 'serie-secundaria', 'M3 negada: o Wan2.1-VACE (maio de 2025) já unia geração e edição de vídeo com texto, imagem e vídeo; série nova é M2.'),
 '2025-04-22|IBM|TerraMind': ('secundario', 'M2', 'serie-secundaria', 'M3 negada: a fonte é o artigo dos próprios autores e o recorte é de domínio (observação da Terra); série nova é M2.'),
 '2025-11-12|World Labs|Marble': ('secundario', 'M2', 'serie-secundaria', 'M3 negada: o HunyuanWorld 1.0 (26/07/2025, na régua) já gerava mundos 3D exploráveis com pesos abertos; série nova é M2.'),
 '2026-07-06|Kyutai|MIRA': ('secundario', 'M2', 'serie-secundaria', 'M3 negada: o pioneirismo só vale num recorte que soma qualificadores (multijogador + jogável + aberto); série nova é M2.'),
 # inclusão
 '2026-05-03|Technology Innovation Institute|Falcon Perception': ('descartado', 'I2', 'nao-generativo', 'Modelo de segmentação e percepção densa de imagens, como o WildDet3D; não generativo.'),
 '2026-08-11|Luma|Luma Scenes': ('descartado', 'I2', 'recurso', 'Editor dentro do app do Luma, sem endereço, app ou API próprios e sem post de 500+ no HN; recurso.'),
}

# ── Linhas que faltavam ──
# (data, empresa, modelo, categoria, decisao, regra, tipo, referencia, impacto, motivo)
NOVOS = [
 ('2025-03-20', 'Anthropic', 'Pesquisa na web no Claude', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://www.anthropic.com/news/web-search',
  'O Claude passou a buscar na web e a citar as fontes nas respostas, primeiro em prévia para assinantes pagos nos Estados Unidos.', HN(1233, 43425655, 'Claude can now search the web')),
 ('2025-05-01', 'Anthropic', 'Integrations no Claude', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://www.anthropic.com/news/integrations',
  'O Claude passou a se conectar a servidores MCP remotos de outros serviços (Jira, Asana, Zapier e outros) e ampliou a pesquisa avançada.', HN(734, 43859536, 'Claude Integrations')),
 ('2025-09-09', 'Anthropic', 'Criação de arquivos no Claude', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://www.anthropic.com/news/create-files',
  'O Claude passou a criar e editar planilhas, documentos, apresentações e PDFs num ambiente de execução próprio.', HN(659, 45182381, 'Claude now has access to a server-side container environment')),
 ('2025-09-10', 'OpenAI', 'Developer Mode no ChatGPT', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://platform.openai.com/docs/guides/developer-mode',
  'Modo beta do ChatGPT que dá acesso completo a ferramentas MCP, inclusive de escrita, para usuários avançados.', HN(517, 45199713, 'ChatGPT Developer Mode: Full MCP client access')),
 ('2025-10-23', 'Anthropic', 'Memória no Claude', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://www.anthropic.com/news/memory',
  'A memória entre conversas, antes restrita aos planos Team e Enterprise, chegou aos assinantes Pro e Max.', HN(559, 45684134, 'Claude Memory')),
 ('2025-02-14', 'Zed', 'Edit Prediction (Zeta) no Zed', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://zed.dev/blog/edit-prediction',
  'O editor Zed passou a prever a próxima edição do código com o Zeta, um modelo aberto próprio.', HN(516, 43045606, 'Zed now predicts your next edit with Zeta, our new open model')),
 ('2025-05-07', 'Mistral', 'Le Chat Enterprise', 'ferramenta', 'publicado', 'F1', 'novo', 'https://mistral.ai/news/le-chat-enterprise',
  'Versão corporativa do assistente da Mistral, com busca em dados da empresa, agentes e instalação na infraestrutura do cliente.', HN(508, 43916098, 'Mistral ships Le Chat – enterprise AI assistant that can run on prem')),
 ('2025-05-16', 'Tencent', 'HunyuanImage 2.0', 'imagem', 'publicado', 'M1', 'versao', 'https://www.eyeshenzhen.com/content/2025-05/20/content_31573157.htm',
  'Modelo de imagem que gera em tempo real enquanto o usuário digita ou fala, com quadro de desenho que colore o esboço na hora.', 'Versão inteira 2 da série HunyuanImage; faltava na régua (achada na conferência do HunyuanImage 2.1).'),
 ('2025-09-16', 'Tencent', 'Hunyuan3D 3.0', 'outros', 'publicado', 'M1', 'versao', 'https://pandaily.com/tencent-unveils-hunyuan-3d-3-0-ai-model-tripling-modeling-accuracy-with-free-access',
  'Nova geração do modelo de 3D da Tencent, com modelagem mais precisa, no motor Hunyuan 3D e na API da Tencent Cloud.', 'Versão inteira 3 da série Hunyuan3D, após a 2.1; faltava na régua (achada na conferência do Hy3D 3.6).'),
 ('2026-02-13', 'ByteDance', 'Seedream 5.0 Lite', 'imagem', 'publicado', 'M1', 'versao', 'https://seed.bytedance.com/en/blog/deeper-thinking-more-accurate-generation-introducing-seedream-5-0-lite',
  'Primeira liberação do Seedream 5.0, em nível Lite, com raciocínio antes de gerar a imagem.', 'Versão inteira 5 da série Seedream, aberta pela Lite; faltava na régua (apontada pela revisão do Astra).'),
 ('2026-03-05', 'Lightricks', 'LTX Desktop', 'ferramenta', 'secundario', 'F3', 'novo', 'https://github.com/Lightricks/LTX-Desktop',
  'Aplicativo de desktop aberto para gerar e editar vídeo com os modelos LTX no próprio computador, lançado junto com o LTX-2.3.', 'Produto novo sem post de 500+ no HN; faltava na régua (apontado pela revisão do Astra).'),
 ('2026-05-07', 'Anthropic', 'Claude for Outlook', 'ferramenta', 'secundario', 'F3', 'cliente', 'https://claude.com/blog/collaborate-with-claude-across-excel-powerpoint-word-and-outlook',
  'Extensão do Claude para o Outlook, em beta aberta a todos os planos pagos, anunciada junto com a disponibilidade geral para Excel, PowerPoint e Word.', 'Extensão nova sem post de 500+ no HN; faltava na régua (apontada pela revisão do Astra).'),
 ('2026-02-15', 'InclusionAI', 'Ring-2.5-1T', 'linguagem', 'publicado', 'L1', 'versao', 'https://www.businesswire.com/news/home/20260215551663/en/Ant-Group-Releases-Ling-2.5-1T-and-Ring-2.5-1T-Evolving-Its-Open-Source-AI-Model-Family',
  'Modelo de raciocínio aberto de 1 trilhão de parâmetros com arquitetura híbrida de atenção linear, sob licença MIT.', 'Primeira liberação do inteiro 2 da série Ring, após o Ring-1T; faltava na régua (achado na conferência do Ring-2.6).'),
 ('2026-03-06', 'IBM', 'Granite 4.0 1B Speech', 'audio', 'publicado', 'M1', 'versao', 'https://huggingface.co/blog/ibm-granite/granite-4-speech',
  'Modelo aberto de reconhecimento e tradução de fala com metade do tamanho do anterior, para uso em dispositivos.', 'Versão inteira 4 da série Granite Speech, após a 3.3; faltava na régua (achado na conferência do Granite Speech 4.1).'),
 ('2026-03-27', 'IBM', 'Granite 4.0 3B Vision', 'linguagem', 'publicado', 'L1', 'versao', 'https://huggingface.co/ibm-granite/granite-4.0-3b-vision',
  'Modelo aberto de visão e linguagem para extrair dados de documentos, gráficos e tabelas.', 'Versão inteira 4 da série Granite Vision, após a 3.2; faltava na régua (achado na conferência do Granite Vision 4.1).'),
 ('2026-09-03', 'Microsoft', 'MAI-Transcribe-2', 'audio', 'publicado', 'M1', 'versao', 'https://microsoft.ai/news/mai-transcribe-2',
  'Modelo de transcrição da Microsoft AI para 60 idiomas, com separação de falantes, em prévia pública no Foundry.', 'Versão inteira 2 da série MAI-Transcribe, após a 1; faltava na régua (achado na conferência do MAI Transcribe 2 Streaming).'),
 ('2026-02-25', 'Anthropic', 'Remote Control no Claude Code', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://code.claude.com/docs/en/remote-control',
  'Permite continuar pelo celular ou pelo navegador uma sessão do Claude Code que roda no computador.', HN(544, 47148454, 'Claude Code Remote Control')),
 ('2026-03-01', 'Anthropic', 'Importação de memória no Claude', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://claude.com/import-memory',
  'Permite trazer para o Claude a memória e o histórico guardados no ChatGPT, no Gemini e no Copilot.', HN(592, 47204571, 'Switch to Claude without starting over')),
 ('2026-03-17', 'Mistral', 'Mistral Forge', 'ferramenta', 'publicado', 'F1', 'novo', 'https://mistral.ai/news/forge',
  'Plataforma para empresas treinarem modelos próprios sobre os modelos abertos da Mistral, do pré-treino ao reforço.', HN(733, 47418295, 'Mistral AI Releases Forge')),
 ('2026-03-31', 'Ollama', 'Ollama com MLX no Apple Silicon', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://ollama.com/blog/mlx',
  'Prévia do Ollama rodando modelos sobre o MLX nos Macs com Apple Silicon.', HN(648, 47582482, 'Ollama is now powered by MLX on Apple Silicon in preview')),
 ('2026-04-14', 'Anthropic', 'Routines no Claude Code', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://code.claude.com/docs/en/routines',
  'Tarefas recorrentes e agendadas do Claude Code, que rodam sozinhas a partir de gatilhos.', HN(720, 47768133, 'Claude Code Routines')),
 ('2026-04-16', 'OpenAI', 'Codex for (almost) everything', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://openai.com/index/codex-for-almost-everything/',
  'O app do Codex passou a usar outros aplicativos do computador, ganhou automações, navegador próprio, mais de 90 plugins e prévia de memória.', HN(1001, 47796469, 'Codex for almost everything')),
 ('2026-05-13', 'Anthropic', 'Claude for Small Business', 'ferramenta', 'publicado', 'F1', 'recurso', 'https://www.anthropic.com/news/claude-for-small-business',
  'Pacote de conectores e fluxos prontos no Claude Cowork para pequenas empresas, ligado a QuickBooks, PayPal, HubSpot e outros.', HN(541, 48130950, 'Claude for Small Business')),
]

GRUPO = {'Anthropic': ('ECOSSISTEMA NORTE-AMERICANO', 'Estados Unidos'), 'OpenAI': ('ECOSSISTEMA NORTE-AMERICANO', 'Estados Unidos'),
         'Tencent': ('ECOSSISTEMA CHINÊS', 'China'), 'ByteDance': ('ECOSSISTEMA CHINÊS', 'China'), 'InclusionAI': ('ECOSSISTEMA CHINÊS', 'China'),
         'Mistral': ('OUTROS PAÍSES', 'França')}

# ── 1) decisões ──
F = ['chave', 'decisao', 'regra', 'tipo', 'nota', 'lote']
arq = f'{RV}/2026-12-04-regras-decisoes.tsv'
linhas = list(csv.DictReader(open(arq, encoding='utf-8'), delimiter='\t'))
por = {r['chave']: r for r in linhas}
faltam = [k for k in MOD if k not in por]
assert not faltam, faltam
for k, (d, rg, t, n) in MOD.items():
    por[k].update(decisao=d, regra=rg, tipo=t, nota=n + ' [revisão externa 2]')
for (d, e, m, cat, dec, rg, t, ref, imp, mot) in NOVOS:
    k = f'{d}|{e}|{m}'
    if k not in por:
        r = dict(chave=k, decisao=dec, regra=rg, tipo=t, nota=mot + ' [revisão externa 2]', lote='R2-revisao-externa'); linhas.append(r); por[k] = r
w = csv.DictWriter(open(arq, 'w', encoding='utf-8', newline=''), fieldnames=F, delimiter='\t', lineterminator='\n'); w.writeheader(); w.writerows(linhas)

# ── 2) revisão contra a planilha atual ──
b = open(DUMP, encoding='utf-8').read(); j = json.loads(b[b.index('(') + 1:b.rindex(')')])
cols = [c['label'] for c in j['table']['cols']]; atual = {}; por_nome = collections.defaultdict(list)
for r in j['table']['rows']:
    x = {c: (r['c'][k] or {}).get('v') if r['c'][k] else None for k, c in enumerate(cols)}
    m = re.match(r'Date\((\d+),(\d+),(\d+)', str(x['data']))
    if not m: continue
    d = f"{m[1]}-{int(m[2])+1:02d}-{int(m[3]):02d}"; k = f"{d}|{x['empresa']}|{x['modelo']}"
    atual[k] = x['status']; por_nome[(x['empresa'], x['modelo'])].append(k)
NOME = {'I2': 'I2, não é lançamento pela regra de inclusão', 'F1': 'F1, produto, cliente ou recurso com 500+ pontos no Hacker News', 'F2': 'F2, versão inteira nova', 'F3': 'F3, ferramenta sem sinal de marco',
        'F4': 'F4, primeiro de um tipo no mercado', 'M1': 'M1, versão inteira nova', 'M2': 'M2, mídia sem sinal de marco', 'M3': 'M3, primeiro de um tipo no mercado',
        'L1': 'L1, versão inteira nova', 'L2': 'L2, modelo de linguagem sem sinal de marco', 'N5': 'N5, variante especializada', 'N7': 'N7, recorde da ECI', 'N8': 'N8, primeiro de um tipo no mercado'}
mud, c = [], collections.Counter()
# níveis dos 12 laboratórios (chave sem data: empresa + modelo)
for r in csv.DictReader(open(f'{RV}/2026-12-04-niveis-decisoes.tsv', encoding='utf-8'), delimiter='\t'):
    ks = por_nome.get((r['empresa'], r['modelo']), [])
    ks = [k for k in ks if k[:4] in ('2024', '2025', '2026')]
    if len(ks) != 1: print('níveis: chave ausente ou repetida', r['empresa'], r['modelo'], ks); continue
    k = ks[0]; a = atual[k]
    if a != r['nivel']:
        d, e, mo = k.split('|', 2)
        mud.append(dict(grupo='D', data=d, empresa=e, modelo=mo, set={'status': r['nivel']}, de={'status': a}, motivo=f"Regra {r['regra']}: {r['nota']}."))
        c[('D', d[:4], a, r['nivel'])] += 1
pend = []
novos = {f'{d}|{e}|{m}': (d, e, m, cat, dec, rg, t, ref, imp, mot) for (d, e, m, cat, dec, rg, t, ref, imp, mot) in NOVOS}
for r in linhas:
    novo = {'descartado': 'rejeitado'}.get(r['decisao'], r['decisao']); k = r['chave']
    if k not in atual:
        if k in novos:
            d, e, m, cat, dec, rg, t, ref, imp, mot = novos[k]; g = GRUPO.get(e, ('', ''))
            pend.append(dict(data=d, empresa=e, modelo=m, categoria=cat, sugestao='marco' if dec == 'publicado' else 'secundario', referencia=ref, impacto=imp,
                             motivo=f"Faltava na régua. Regra {NOME.get(rg, rg)}: {mot}", grupo=g[0], pais=g[1]))
            c[('novo', d[:4], dec)] += 1
        else: print('decisão sem linha na planilha:', k)
        continue
    if atual[k] != novo:
        d, e, mo = k.split('|', 2)
        mud.append(dict(grupo='E', data=d, empresa=e, modelo=mo, set={'status': novo}, de={'status': atual[k]}, motivo=f"Regra {NOME.get(r['regra'], r['regra'])}: {r['nota']}"))
        c[('E', d[:4], atual[k], novo)] += 1
# os dois que vieram da conferência com a ECI (QwQ-32B e GPT-5 Pro), se ainda não entraram
for p in json.load(open(f'{RV}/2026-12-04-regras.json', encoding='utf-8'))['pendentes']:
    if f"{p['data']}|{p['empresa']}|{p['modelo']}" not in atual: pend.append(p); c[('novo-eci', p['data'][:4], p['sugestao'])] += 1
for k, v in sorted(c.items()): print(k, v)
Rv = dict(titulo='Revisão da régua de 04/12/2026 (6): regras escritas, com a segunda revisão externa',
          criterio='automation/radar/CRITERIO.md (inclusão I, ferramentas F, mídia M, linguagem L e N1 a N8); decisões linha a linha em automation/revisao/2026-12-04-regras-decisoes.tsv e 2026-12-04-niveis-decisoes.tsv, comparadas com a planilha inteira. Substitui a revisão 2026-12-04-regras e as de níveis, se ainda não aplicadas; se já aplicadas, só o que falta é mudado.',
          mudancas=mud, pendentes=pend, propostas=[], decididas=[], direto=True)
json.dump(Rv, open(f'{RV}/2026-12-04-regras-2.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('mudanças', len(mud), 'novos', len(pend))
