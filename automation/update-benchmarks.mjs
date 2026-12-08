/* ═══════════════════════════════════════════════════════════════
   Panorama Global da IA Generativa — Atualizador de Benchmarks
   Busca dados na API da Artificial Analysis e gera
   assets/benchmarks.json no formato consumido pelo guia
   "Qual modelo usar" (guia.html).

   Divisão de responsabilidades:
     • aqui (pipeline)  → busca, normaliza empresa, colapsa variantes de esforço
     • no navegador     → categorias e recomendações (assets/guia.js)
   Assim, mudar a política de recomendação não exige nova chamada à API.
   ═══════════════════════════════════════════════════════════════ */

import { writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import vm from 'node:vm';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

/* Contrato v2 documentado. O endpoint legado (/api/v2/data/llms/models) foi
   desligado em 4/nov/2026 — ele não tinha paginação, devolvia todos os
   benchmarks para qualquer chave e usava outros nomes de campo.

   Duas rotas, escolhidas pelo tier da chave:
     • free → só os 3 índices compostos, sem os benchmarks individuais
     • pro  → o conjunto completo
   O tier vem no corpo da resposta, então detectamos em vez de configurar. */
const API_BASE = 'https://artificialanalysis.ai/api/v2';
const ROTA_FREE = '/language/models/free';
const ROTA_PRO = '/language/models';
const MAX_PAGINAS = 20;   // trava contra loop se a paginação vier maluca
const OUT_PATH = join(ROOT, 'assets', 'benchmarks.json');
/* O arquivo inglês sai do MESMO run e dos MESMOS números: só os rótulos
   (category/description/unit) mudam, vindos do campo `en` da tabela acima.
   É isso que impede o guia inglês de envelhecer — não existe passo humano
   entre a atualização semanal e a versão em inglês. */
const OUT_EN_PATH = join(ROOT, 'assets', 'benchmarks-en.json');
const CATALOGO_PATH = join(ROOT, 'assets', 'catalogo.json');
/* Dados da nova página "Qual modelo usar": as 7 notas por variante de esforço,
   preço e tempos. Sai da MESMA resposta da API — o guia não faz chamada extra. */
const GUIA_MODELOS_PATH = join(ROOT, 'assets', 'guia-modelos.json');

// Nº de modelos DISTINTOS (famílias) guardados por benchmark. Como as variantes
// de esforço são colapsadas antes do corte, 20 famílias ≈ 40-50 linhas cruas.
const TOP_N = 20;

// ── identidade das empresas: mesma fonte da régua (assets/data.js) ──
async function loadDataJs(fields) {
  const src = await readFile(join(ROOT, 'assets', 'data.js'), 'utf8');
  const ctx = { Date, console };
  vm.createContext(ctx);
  vm.runInContext(`${src}\n;globalThis.__X = { ${fields.join(', ')} };`, ctx, { filename: 'data.js' });
  return ctx.__X;
}

/* Os sete índices da v5 — tudo que a chave free entrega. Todos em escala
   0–100. Os índices antigos de coding e agentic não existem mais na v5: vêm
   null em todos os modelos e foram substituídos por índices de domínio.
   A composição de cada índice está na metodologia da AA
   (https://artificialanalysis.ai/methodology/intelligence-benchmarking). */
const BENCHMARKS_FREE = [
  { key: 'artificial_analysis_intelligence_index', label: 'Intelligence Index', category: 'Inteligência', description: 'Índice composto da AA — média de quatro blocos de 25%: trabalho de conhecimento, código, ciência e geral (v5)', unit: 'índice (0–100)', is_fraction: false, en: { label: 'Intelligence Index', category: 'Intelligence', description: 'AA composite — average of four 25% blocks: knowledge work, coding, science and general (v5)', unit: 'index (0–100)' } },
  { key: 'artificial_analysis_finance_and_accounting_index', label: 'Finanças e contabilidade', category: 'Finanças', description: 'Índice de domínio da AA para finanças e contabilidade', unit: 'índice (0–100)', is_fraction: false, en: { label: 'Finance and accounting', category: 'Finance', description: 'AA domain index for finance and accounting', unit: 'index (0–100)' } },
  { key: 'artificial_analysis_strategy_and_ops_index', label: 'Estratégia e operações', category: 'Estratégia', description: 'Índice de domínio da AA para estratégia e operações', unit: 'índice (0–100)', is_fraction: false, en: { label: 'Strategy and operations', category: 'Strategy', description: 'AA domain index for strategy and operations', unit: 'index (0–100)' } },
  { key: 'artificial_analysis_legal_index', label: 'Direito', category: 'Direito', description: 'Índice de domínio da AA para direito', unit: 'índice (0–100)', is_fraction: false, en: { label: 'Legal', category: 'Legal', description: 'AA domain index for legal work', unit: 'index (0–100)' } },
  { key: 'artificial_analysis_healthcare_and_medical_index', label: 'Saúde e medicina', category: 'Saúde', description: 'Índice de domínio da AA para saúde e medicina; inclui o MLCR-AA, de raciocínio sobre registros médicos longos', unit: 'índice (0–100)', is_fraction: false, en: { label: 'Healthcare and medicine', category: 'Health', description: 'AA domain index for healthcare and medicine; includes MLCR-AA, long medical-record reasoning', unit: 'index (0–100)' } },
  { key: 'artificial_analysis_engineering_index', label: 'Engenharia', category: 'Engenharia', description: 'Índice de domínio da AA para engenharia', unit: 'índice (0–100)', is_fraction: false, en: { label: 'Engineering', category: 'Engineering', description: 'AA domain index for engineering', unit: 'index (0–100)' } },
  { key: 'artificial_analysis_economics_index', label: 'Economia', category: 'Economia', description: 'Índice de domínio da AA para economia', unit: 'índice (0–100)', is_fraction: false, en: { label: 'Economics', category: 'Economics', description: 'AA domain index for economics', unit: 'index (0–100)' } },
];

/* Benchmarks individuais — só com chave Pro. Mantidos aqui para que a migração
   de tier seja automática: se a assinatura mudar, a tabela volta inteira sem
   tocar no código. Os nomes seguem o contrato v2, que difere do legado:
   gpqa→gpqa_diamond, lcr→aa_lcr, tau2→tau2_telecom. E mmlu_pro, aime_25 e
   livecodebench não existem mais em nenhum tier — a AA os aposentou. */
const BENCHMARKS_PRO = [
  ...BENCHMARKS_FREE,
  { key: 'gpqa_diamond', label: 'GPQA Diamond', category: 'Inteligência', description: 'Perguntas de nível PhD — raciocínio profundo', unit: '%', is_fraction: true, en: { category: 'Intelligence', description: 'PhD-level questions — deep reasoning', unit: '%' } },
  { key: 'hle', label: "Humanity's Last Exam", category: 'Inteligência', description: 'Perguntas de especialistas — fronteira do conhecimento', unit: '%', is_fraction: true, en: { category: 'Intelligence', description: 'Expert-written questions — the frontier of knowledge', unit: '%' } },
  { key: 'scicode', label: 'SciCode', category: 'Coding', description: 'Geração de código científico', unit: '%', is_fraction: true, en: { category: 'Coding', description: 'Scientific code generation', unit: '%' } },
  { key: 'terminalbench_v2_1', label: 'Terminal-Bench v2.1', category: 'Agents', description: 'Agentes em terminal (tarefas reais)', unit: '%', is_fraction: true, en: { category: 'Agents', description: 'Terminal agents (real-world tasks)', unit: '%' } },
  { key: 'tau2_telecom', label: 'TAU-bench', category: 'Agents', description: 'Agentes com ferramentas de atendimento', unit: '%', is_fraction: true, en: { category: 'Agents', description: 'Agents using customer-support tools', unit: '%' } },
  { key: 'ifbench', label: 'IFBench', category: 'Instruções', description: 'Seguimento complexo de instruções', unit: '%', is_fraction: true, en: { category: 'Instructions', description: 'Complex instruction following', unit: '%' } },
  { key: 'aa_lcr', label: 'AA-LCR', category: 'Instruções', description: 'Leitura crítica e raciocínio longo', unit: '%', is_fraction: true, en: { category: 'Instructions', description: 'Critical reading and long-context reasoning', unit: '%' } },
  { key: 'critpt', label: 'CritPt', category: 'Inteligência', description: 'Raciocínio de física em nível de doutorado', unit: '%', is_fraction: true, en: { category: 'Intelligence', description: 'Doctorate-level physics reasoning', unit: '%' } },
];

/* Removidos de propósito:
   • artificial_analysis_math_index — top-15 byte a byte idêntico ao aime_25.
   • math_500 — saturado: teto 99,4% e spread de 1,3 ponto no top-15, com o #1
     de ago/2025. Não separa mais os modelos, então só ocupava espaço.
   • mmlu_pro, aime_25, livecodebench — aposentados pela AA no contrato v2. */

function getValue(obj, keys) {
  for (const k of keys) {
    if (obj && typeof obj === 'object' && k in obj && obj[k] != null) return obj[k];
  }
  return undefined;
}

function priceBlended(model) {
  /* O preço exibido é o "blended 3:1" — 3 tokens de entrada para cada 1 de
     saída, a proporção típica de uso real. A AA entrega esse campo pronto só
     no tier Pro, mas ele é reproduzível: blended = (3·input + 1·output) / 4.
     Conferido contra o benchmarks.json gerado pelo endpoint legado — Opus 5
     (5/25) → 10,00 e GPT-5.6 Sol (5/30) → 11,25, batendo exato.

     Ou seja: o free não degrada o preço, só exige a conta. */
  const p = (model && model.pricing && typeof model.pricing === 'object') ? model.pricing : model;
  const blended = getValue(p, ['price_1m_blended_3_to_1', 'price_1m_blended', 'price_blended_usd', 'price_usd_per_1m_tokens']);
  if (blended != null) return Number(blended);
  const inp = getValue(p, ['price_1m_input_tokens', 'price_1m_input', 'price_input_usd_per_1m_tokens', 'input_price_usd_per_1m_tokens']);
  const out = getValue(p, ['price_1m_output_tokens', 'price_1m_output', 'price_output_usd_per_1m_tokens', 'output_price_usd_per_1m_tokens']);
  if (inp != null && out != null) return (3 * Number(inp) + Number(out)) / 4;
  if (inp != null) return Number(inp);
  return null;
}

/* Performance v3 (10/dez/2026): a AA aposentou o bloco `performance`, que
   trazia medianas e tempo total de resposta. O substituto, `performance_v3`,
   publica MÉDIAS e não tem tempo total. Preferimos v3 quando ele traz alguma
   medição e só caímos no bloco antigo enquanto ele existir — assim a virada
   não zera as colunas. */
function numeroValido(v) {
  return typeof v === 'number' && Number.isFinite(v);
}

function temMedicaoV3(bloco) {
  return !!bloco && typeof bloco === 'object' &&
    ['mean_output_tokens_per_second', 'mean_time_to_first_token_seconds',
     'mean_time_to_first_answer_token_seconds'].some((k) => numeroValido(bloco[k]));
}

function performanceBlock(model) {
  const v3 = model && model.performance_v3;
  const antigo = model && model.performance;
  if (!temMedicaoV3(v3)) {
    return (antigo && typeof antigo === 'object') ? antigo : model;
  }
  /* v3 parcial: completa com o legado o que v3 não trouxer. Assim um bloco
     com só tok/s não apaga a latência antiga que ainda existe. */
  const limpo = {};
  for (const [k, v] of Object.entries(v3)) if (numeroValido(v)) limpo[k] = v;
  return { ...(antigo && typeof antigo === 'object' ? antigo : {}), ...limpo };
}

function tokenSpeed(model) {
  // Sem este aninhamento a velocidade viraria 0 em TODA linha, em silêncio —
  // por isso a guarda de velocidade lá embaixo.
  return getValue(performanceBlock(model), ['mean_output_tokens_per_second', 'median_output_tokens_per_second', 'tok_per_sec', 'tokens_per_second', 'output_tokens_per_second', 'throughput_tokens_per_second']);
}

/* Custo por tarefa do Intelligence Index, em US$. A v5 passou a publicar o
   número em model.artificial_analysis_intelligence_index_cost.cost_per_task
   (objeto com total_cost), e não mais como campo solto. Devolve null quando o
   modelo não foi avaliado no índice — nunca 0, que significaria "de graça". */
function costPerTask(model) {
  const c = model && model.artificial_analysis_intelligence_index_cost;
  if (!c || typeof c !== 'object') return null;
  const ct = c.cost_per_task;
  const v = (ct && typeof ct === 'object') ? ct.total_cost : ct;
  if (v == null) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function creatorName(model) {
  // Schema v2 da AA: o criador virou um objeto { id, name, slug }.
  const mc = model && model.model_creator;
  if (mc && typeof mc === 'object' && mc.name) return String(mc.name);
  // Fallback: schema antigo (campo string) e variações.
  return getValue(model, ['creator', 'organization', 'provider', 'developer']) || 'Desconhecido';
}

function modelName(model) {
  return getValue(model, ['name', 'model', 'model_name', 'id']) || 'Modelo';
}

// Pesos abertos: no contrato v2 é licensing.is_open_weights, e o campo inteiro
// só existe no tier Pro. No free devolve null e o guia simplesmente não mostra
// o selo "aberto" — nunca chuta. (Já era o caso com o endpoint legado, que
// também não trazia o campo: has_open_weights vinha false.)
function openWeights(model) {
  const lic = (model && model.licensing && typeof model.licensing === 'object') ? model.licensing : model;
  const v = getValue(lic, ['is_open_weights', 'open_weights', 'openWeights', 'open_source', 'is_open_source']);
  if (v == null) return null;
  if (typeof v === 'boolean') return v;
  const s = String(v).trim().toLowerCase();
  if (['true', 'yes', '1', 'open', 'open_weights'].includes(s)) return true;
  if (['false', 'no', '0', 'proprietary', 'closed'].includes(s)) return false;
  return null;
}

function releaseDate(model) {
  const d = getValue(model, ['release_date', 'releaseDate', 'released_at']);
  if (!d) return null;
  // AA envia ISO; normaliza para YYYY-MM-DD
  return String(d).slice(0, 10);
}

// Separa "GPT-5.6 Sol (max)" em família + variante de esforço.
// A API lista cada nível de esforço como um modelo próprio, o que faz um mesmo
// modelo ocupar 4-5 vagas do ranking. Guardamos a família para colapsar.
function splitVariant(name) {
  const m = String(name).match(/^(.*?)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*$/);
  if (!m) return { family: String(name).trim(), variant: null };
  return { family: m[1].trim(), variant: m[2].trim() };
}

/* Níveis de esforço conhecidos, na ordem em que a escada deve ser lida. */
const EFFORT_LEVELS = ['non-reasoning', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'];
const EFFORT_POS = new Map(EFFORT_LEVELS.map((n, i) => [n, i]));

/* Os 7 índices da v5 no vocabulário do guia novo. A ordem é a do schema
   (assets/guia-modelos.json), não a ordem de exibição da página. */
const GUIA_INDICES = [
  ['intelligence', 'artificial_analysis_intelligence_index'],
  ['finance', 'artificial_analysis_finance_and_accounting_index'],
  ['strategy', 'artificial_analysis_strategy_and_ops_index'],
  ['legal', 'artificial_analysis_legal_index'],
  ['health', 'artificial_analysis_healthcare_and_medical_index'],
  ['engineering', 'artificial_analysis_engineering_index'],
  ['economics', 'artificial_analysis_economics_index'],
];

/* Ordem da escada no guia novo. `single` é a família que a AA lista sem
   rótulo de esforço; níveis desconhecidos vão para o fim. */
const GUIA_EFFORT_ORDER = ['non-reasoning', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max', 'single'];
const GUIA_EFFORT_POS = new Map(GUIA_EFFORT_ORDER.map((n, i) => [n, i]));

/* Regra do rótulo da variante na escada: minúsculas e só o nível.
   A AA às vezes acrescenta sufixos depois de vírgula ("Max, Default Fallback",
   "High, Based on gpt-oss-120b"); nesses casos vale o primeiro termo, que é o
   nível. Rótulo sem nível conhecido ("Reasoning", "Preview", "Dec '24") fica
   como está, em minúsculas, e é ordenado no fim da escada. */
function effortLevel(variant) {
  if (variant == null) return null;
  const s = String(variant).trim().toLowerCase().replace(/\s+/g, ' ');
  const first = s.split(',')[0].trim();
  return EFFORT_POS.has(first) ? first : s;
}

function benchmarkScore(model, key) {
  // A API pode expor scores como campos diretos ou dentro de evaluations/benchmarks
  if (model[key] != null) return Number(model[key]);
  if (model.evaluations && typeof model.evaluations === 'object' && model.evaluations[key] != null) {
    return Number(model.evaluations[key]);
  }
  if (model.benchmarks && typeof model.benchmarks === 'object' && model.benchmarks[key] != null) {
    return Number(model.benchmarks[key]);
  }
  return null;
}

// Schema v2 da AA passou a devolver os benchmarks percentuais em fração (0–1),
// enquanto os índices (Intelligence/Coding) seguem em 0–100. O site espera tudo
// em 0–100 (is_fraction controla só o sufixo "%"). Então, para os percentuais,
// convertemos 0–1 → 0–100. O guard `<= 1` deixa passar dados já em 0–100 caso a
// AA volte atrás, evitando multiplicar duas vezes.
function normalizeScore(v, isFraction) {
  if (v == null || Number.isNaN(v)) return v;
  // 0–1 → 0–100, arredondando p/ 4 casas: mata o ruído de ponto flutuante
  // (0.533 * 100 = 53.300000000000004) sem perder fidelidade de ranking.
  return (isFraction && v <= 1) ? Math.round(v * 1e6) / 1e4 : v;
}

/* ═══════════════════════════════════════════════════════════════
   CATÁLOGO DA RÉGUA AMPLIADA (assets/catalogo.json)
   ═══════════════════════════════════════════════════════════════
   O guia "Qual modelo usar" só precisa dos melhores de cada índice — por isso
   benchmarks.json guarda top-20 (+ o `full` para lookup, sem data). A régua
   ampliada precisa do oposto: TODOS os modelos, cada um com a data em que
   apareceu, para virar pílula na linha do tempo.

   As duas coisas saem da MESMA resposta da API, na mesma execução do cron:
   o catálogo não custa nenhuma chamada extra — só deixa de jogar fora dados
   que já chegaram.

   Uma família = um modelo na régua. A AA lista cada nível de esforço como
   modelo próprio ("GPT-5.6 Sol (max)", "(high)"…), e três pílulas idênticas
   empilhadas no mesmo dia não informam nada. Colapsamos por família e ficamos
   com a data de ESTREIA (a mais antiga entre as variantes): é o dia em que
   aquele modelo passou a existir, que é o que uma linha do tempo mede. */
function construirCatalogo(models, canonicalCompany, marcoMs) {
  const familias = new Map();
  let semData = 0, antesDoMarco = 0;

  for (const m of models) {
    const { family } = splitVariant(modelName(m));
    const creator = canonicalCompany(creatorName(m));
    if (!family || !creator || creator === 'Desconhecido') continue;

    const d = releaseDate(m);
    const ts = d ? Date.parse(`${d}T00:00:00Z`) : NaN;
    if (Number.isNaN(ts)) { semData++; continue; }
    // A régua começa no marco zero (30/nov/2022). Modelo anterior a isso não
    // tem onde ser desenhado — cairia sobre a calha de rótulos.
    if (ts < marcoMs) { antesDoMarco++; continue; }

    const score = normalizeScore(benchmarkScore(m, 'artificial_analysis_intelligence_index'), false);
    const ow = openWeights(m);
    const id = `${creator}|${family}`;
    const prev = familias.get(id);

    if (!prev) {
      familias.set(id, {
        mod: family,
        emp: creator,
        date: d,
        score: (score != null && !Number.isNaN(score)) ? score : null,
        open_weights: ow,
      });
    } else {
      if (d < prev.date) prev.date = d;
      if (score != null && !Number.isNaN(score) && (prev.score == null || score > prev.score)) prev.score = score;
      if (prev.open_weights == null && ow != null) prev.open_weights = ow;
    }
  }

  const modelos = [...familias.values()]
    .sort((a, b) => a.date.localeCompare(b.date) || a.emp.localeCompare(b.emp) || a.mod.localeCompare(b.mod));

  return { modelos, semData, antesDoMarco };
}

/* ═══════════════════════════════════════════════════════════════
   ESCADA DE ESFORÇO (effort_ladder)
   ═══════════════════════════════════════════════════════════════
   A mesma família aparece várias vezes na AA, uma por nível de esforço. A
   escada mostra, lado a lado, o que cada nível compra em Intelligence Index,
   custo por tarefa e velocidade. Só entram famílias com pelo menos DUAS
   variantes que tenham Intelligence Index — uma "escada" de um degrau não
   informa nada e só engordaria o arquivo. Variantes repetidas do mesmo nível
   (ex.: "High" e "High, Default Fallback") são fundidas, ficando a de maior
   pontuação. */
function construirEscada(models, canonicalCompany) {
  const familias = new Map();

  for (const m of models) {
    const intelligence = benchmarkScore(m, 'artificial_analysis_intelligence_index');
    if (intelligence == null || Number.isNaN(intelligence)) continue;

    const { family, variant } = splitVariant(modelName(m));
    const nivel = effortLevel(variant);
    if (!family || !nivel) continue;

    const creator = canonicalCompany(creatorName(m));
    if (!creator || creator === 'Desconhecido') continue;

    const id = `${creator}|${family}`;
    let fam = familias.get(id);
    if (!fam) { fam = { model: family, creator, variants: new Map() }; familias.set(id, fam); }

    const atual = fam.variants.get(nivel);
    if (!atual || intelligence > atual.intelligence) {
      fam.variants.set(nivel, {
        variant: nivel,
        intelligence,
        cost_per_task: costPerTask(m),
        tok_per_sec: tokenSpeed(m) ?? null,
      });
    }
  }

  return [...familias.values()]
    .filter(f => f.variants.size >= 2)
    .map(f => ({
      model: f.model,
      creator: f.creator,
      variants: [...f.variants.values()].sort((a, b) => {
        const pa = EFFORT_POS.has(a.variant) ? EFFORT_POS.get(a.variant) : 99;
        const pb = EFFORT_POS.has(b.variant) ? EFFORT_POS.get(b.variant) : 99;
        return pa - pb || a.variant.localeCompare(b.variant);
      }),
    }))
    // Famílias com o degrau mais alto na frente; o desempate é estável para o
    // diff semanal não dançar quando duas famílias empatam.
    .sort((a, b) => {
      const ma = Math.max(...a.variants.map(v => v.intelligence));
      const mb = Math.max(...b.variants.map(v => v.intelligence));
      return mb - ma || a.creator.localeCompare(b.creator) || a.model.localeCompare(b.model);
    });
}

/* ═══════════════════════════════════════════════════════════════
   GUIA "QUAL MODELO USAR" (assets/guia-modelos.json)
   ═══════════════════════════════════════════════════════════════
   O guia novo não decide pela pessoa: guarda as variantes de esforço que têm
   nota, com os 7 índices, custo, preço e tempos, e a página escolhe como
   cruzar. Diferente da escada, entram famílias com qualquer um dos 7 índices
   (não só Intelligence) e variantes de um só degrau. O id é o slug da AA sem o
   sufixo de esforço — é ele que casa com assets/guia-fontes.json. */
function roundTo(v, digits) {
  if (v == null) return null;
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

function numberOrNull(v) {
  if (v == null) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function perfMetric(model, keys) {
  return numberOrNull(getValue(performanceBlock(model), keys));
}

/* Só o bloco legado tem tempo total de resposta; `performance_v3` o removeu.
   Isolado para deixar claro que esse número desaparece em 10/dez/2026. */
function legacyPerfMetric(model, keys) {
  const perf = (model && model.performance && typeof model.performance === 'object') ? model.performance : {};
  return numberOrNull(getValue(perf, keys));
}

/* A AA dá um slug por variante (claude-opus-5-5, -low, -medium...). O id da
   família é o slug sem o sufixo do nível de esforço; quando a variante não tem
   sufixo (o "max" costuma ser o slug base), o slug fica como está. */
function guiaSlugBase(slug, nivel) {
  let s = String(slug || '').trim();
  if (!s) return '';
  if (nivel && nivel !== 'single' && GUIA_EFFORT_POS.has(nivel)) {
    const sufixo = `-${nivel}`;
    if (s.endsWith(sufixo)) s = s.slice(0, -sufixo.length);
  }
  return s;
}

function slugDoNome(nome) {
  return String(nome).toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function compararTexto(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function construirGuiaModelos(models, canonicalCompany) {
  const grupos = new Map();

  for (const m of models) {
    const { family, variant } = splitVariant(modelName(m));
    if (!family) continue;
    const creator = canonicalCompany(creatorName(m));
    if (!creator || creator === 'Desconhecido') continue;

    const nivel = effortLevel(variant) || 'single';
    const label = variant ? variant.replace(/,\s*Default Fallback\s*$/i, '').trim() : null;
    const chaveFamilia = `${creator}|${family}`;

    let g = grupos.get(chaveFamilia);
    if (!g) {
      g = {
        familia: family,
        creator,
        slugs: [],
        variantes: new Map(),
        release: null,
        open_weights: null,
      };
      grupos.set(chaveFamilia, g);
    }

    // O slug entra mesmo quando a variante não tem nota: é ele que define o
    // id estável da família (ex.: Claude 4.5 Haiku só tem nota em "Reasoning",
    // mas o id base vem do slug de "Non-reasoning", claude-4-5-haiku).
    g.slugs.push(guiaSlugBase(m.slug, nivel) || slugDoNome(family));

    const dataLancamento = releaseDate(m);
    if (dataLancamento && (!g.release || dataLancamento < g.release)) g.release = dataLancamento;
    const ow = openWeights(m);
    if (g.open_weights == null && ow != null) g.open_weights = ow;

    const scores = {};
    let temIndice = false;
    for (const [nome, chave] of GUIA_INDICES) {
      const nota = roundTo(benchmarkScore(m, chave), 1);
      scores[nome] = nota;
      if (nota != null) temIndice = true;
    }
    // Variante sem nenhum dos 7 índices não acrescenta nada à comparação.
    if (!temIndice) continue;

    const preco = (m && m.pricing && typeof m.pricing === 'object') ? m.pricing : {};
    const variante = {
      effort: nivel,
      label,
      scores,
      cost_per_task: roundTo(costPerTask(m), 4),
      price: {
        input: roundTo(preco.price_1m_input_tokens, 4),
        output: roundTo(preco.price_1m_output_tokens, 4),
        cache_hit: roundTo(preco.price_1m_cache_hit_tokens, 4),
        blended_3_1: roundTo(priceBlended(m), 4),
      },
      tps: roundTo(tokenSpeed(m), 2),
      ttft_s: roundTo(perfMetric(m, ['mean_time_to_first_token_seconds', 'median_time_to_first_token_seconds', 'mean_time_to_first_answer_token_seconds', 'median_time_to_first_answer_token_seconds', 'ttft_seconds']), 2),
      /* `performance_v3` não publica tempo total de resposta. `first_answer_s`
         (média até o primeiro token de resposta) é o substituto disponível e
         passa a ser o tempo exibido; `e2e_s` só sobrevive enquanto o bloco
         legado existir. */
      e2e_s: roundTo(legacyPerfMetric(m, ['median_end_to_end_response_time_seconds', 'e2e_seconds']), 2),
      first_answer_s: roundTo(perfMetric(m, ['mean_time_to_first_answer_token_seconds', 'median_time_to_first_answer_token_seconds']), 2),
    };

    /* Variantes repetidas do mesmo nível (ex.: "High" e "High, Default
       Fallback") são fundidas, ficando a de maior Intelligence — a mesma
       regra da escada. */
    const atual = g.variantes.get(nivel);
    if (!atual) {
      g.variantes.set(nivel, variante);
    } else {
      const a = atual.scores.intelligence;
      const b = variante.scores.intelligence;
      if (b != null && (a == null || b > a)) g.variantes.set(nivel, variante);
    }
  }

  const posicao = v => GUIA_EFFORT_POS.has(v.effort) ? GUIA_EFFORT_POS.get(v.effort) : 99;
  const familias = [...grupos.values()]
    .filter(g => g.variantes.size > 0)
    .map(g => {
      const id = g.slugs.filter(Boolean)
        .sort((a, b) => a.length - b.length || compararTexto(a, b))[0];
      return {
        id: id || slugDoNome(g.familia),
        name: g.familia,
        creator: g.creator,
        release_date: g.release,
        open_weights: g.open_weights,
        variants: [...g.variantes.values()].sort((a, b) =>
          posicao(a) - posicao(b) || compararTexto(a.effort, b.effort) ||
          compararTexto(a.label || '', b.label || '')),
      };
    });

  const ordenarFamilias = (a, b) =>
    compararTexto(slugDoNome(a.name), slugDoNome(b.name)) ||
    compararTexto(slugDoNome(a.creator), slugDoNome(b.creator)) ||
    compararTexto(a.id, b.id);

  // Mesmo slug em duas famílias distintas não pode virar id ambíguo. A ordem
  // é fixada antes de desempatar para o sufixo não depender da ordem da API.
  familias.sort(ordenarFamilias);
  const usados = new Set();
  for (const f of familias) {
    let id = f.id, n = 1;
    while (usados.has(id)) { n++; id = `${f.id}-${n}`; }
    if (id !== f.id) {
      console.log(`::warning::Id duplicado "${f.id}" no guia-modelos — "${f.name}" (${f.creator}) virou "${id}".`);
      f.id = id;
    }
    usados.add(f.id);
  }
  familias.sort(ordenarFamilias);

  const comIntelligence = familias.filter(f => f.variants.some(v => v.scores.intelligence != null)).length;
  return { familias, comIntelligence };
}

/* Busca uma rota inteira, seguindo a paginação (page_size = 200 hoje).
   Devolve também o tier e se a paginação fechou — sem isso o pipeline
   publicaria a primeira página e jogaria o resto fora em silêncio. */
async function buscarRota(rota, apiKey) {
  const models = [];
  let pagina = 1, totalPaginas = 1, tier = null, completa = false, versao = null;

  while (pagina <= totalPaginas && pagina <= MAX_PAGINAS) {
    const url = `${API_BASE}${rota}?page=${pagina}`;
    const res = await fetch(url, { headers: { 'x-api-key': apiKey } });
    if (!res.ok) return { erro: res.status, rota, models, tier, versao };

    const payload = await res.json();
    const lote = Array.isArray(payload) ? payload : (payload.data || payload.models || []);
    models.push(...lote);

    if (pagina === 1) {
      tier = payload.tier ?? res.headers.get('x-aa-tier') ?? null;
      versao = payload.intelligence_index_version ?? null;
      totalPaginas = payload.pagination?.total_pages ?? 1;
      console.log(`  tier=${tier} · ${totalPaginas} página(s) · ${payload.pagination?.page_size ?? '?'} por página`);
    }
    completa = payload.pagination ? payload.pagination.has_more === false : true;
    pagina++;
  }
  return { models, tier, totalPaginas, completa, versao };
}

/* Modo offline: lê um export cru da AA (o mesmo formato de .local/aa-free.json)
   no lugar de chamar a API. Serve para testar sem chave e para reproduzir um
   payload passado. Tier e versão do índice vêm do próprio arquivo. */
async function carregarFixture(caminho) {
  const bruto = JSON.parse(await readFile(caminho, 'utf8'));
  const models = Array.isArray(bruto) ? bruto : (bruto.data || []);
  return {
    models,
    tier: bruto.tier ?? null,
    versao: bruto.intelligence_index_version ?? null,
    collected_at: bruto.collected_at ?? null,
    totalPaginas: 1,
    completa: true,
  };
}

async function main() {
  const apiKey = process.env.AA_API_KEY;
  const fixture = process.env.AA_FIXTURE;
  if (!apiKey && !fixture) {
    console.error('Erro: defina a variável de ambiente AA_API_KEY (ou AA_FIXTURE para o modo offline).');
    process.exit(1);
  }

  const { canonicalCompany, COMPANY_COLORS, BENCH_ONLY_COLORS, MODEL_ALIASES, CREATOR_COUNTRY, CONFIG } =
    await loadDataJs(['canonicalCompany', 'COMPANY_COLORS', 'BENCH_ONLY_COLORS', 'MODEL_ALIASES',
                      'CREATOR_COUNTRY', 'CONFIG']);

  let r;
  if (fixture) {
    console.log(`Modo offline: lendo ${fixture} (sem chamar a API).`);
    r = await carregarFixture(fixture);
  } else {
    /* Tenta o Pro primeiro: se a assinatura existir, o guia ganha os benchmarks
       individuais de volta sozinho. 403 é a resposta esperada numa chave free —
       não é erro, é a detecção funcionando. */
    console.log(`Buscando ${API_BASE}${ROTA_PRO}…`);
    r = await buscarRota(ROTA_PRO, apiKey);
    if (r.erro === 403) {
      console.log('  403 — a chave não cobre o tier Pro. Usando a rota free.');
      console.log(`Buscando ${API_BASE}${ROTA_FREE}…`);
      r = await buscarRota(ROTA_FREE, apiKey);
    }
    if (r.erro) {
      console.error(`::error::Erro na API: HTTP ${r.erro} em ${r.rota}. ` +
        'Nada foi escrito — o benchmarks.json anterior continua valendo.');
      process.exit(1);
    }
  }

  const models = r.models;
  const versaoIndice = (r.versao != null && Number.isFinite(Number(r.versao))) ? Number(r.versao) : null;
  const ehPro = r.tier === 'pro' || r.tier === 'commercial';
  const BENCHMARKS = ehPro ? BENCHMARKS_PRO : BENCHMARKS_FREE;
  console.log(`Modelos recebidos: ${models.length} · tier ${r.tier} · ${BENCHMARKS.length} benchmarks`);

  /* Guarda de PAGINAÇÃO: se a última página disse has_more=true, veio só um
     pedaço do catálogo. O ranking sairia plausível mas incompleto — o pior
     tipo de erro, porque nenhuma outra guarda pega. */
  if (!r.completa) {
    console.error(`::error::A paginação não fechou (${r.totalPaginas} páginas, has_more ainda true). ` +
      'Recebemos um catálogo parcial. Nada foi escrito — o benchmarks.json anterior continua valendo.');
    process.exit(1);
  }

  /* No modo offline, usa o instante da coleta gravado no arquivo — repetir o
     teste semanas depois não deve fingir que o payload é de hoje. Se o campo
     faltar ou for inválido, cai no relógio local. */
  const coletadoEm = r.collected_at ? new Date(r.collected_at) : null;
  const fetchedAt = (coletadoEm && !Number.isNaN(coletadoEm.getTime()))
    ? coletadoEm.toISOString()
    : new Date().toISOString();
  let openWeightsSeen = 0;

  let benchmarks = BENCHMARKS.map(b => {
    const evaluated = models
      .map(m => ({ m, score: normalizeScore(benchmarkScore(m, b.key), b.is_fraction) }))
      .filter(x => x.score != null && !Number.isNaN(x.score));

    // Colapsa variantes: mantém a melhor pontuação de cada família de modelo.
    const byFamily = new Map();
    for (const x of evaluated) {
      const { family, variant } = splitVariant(modelName(x.m));
      const creator = canonicalCompany(creatorName(x.m));
      const id = `${creator}\0${family}`;
      const prev = byFamily.get(id);
      if (!prev || x.score > prev.score) {
        byFamily.set(id, { m: x.m, score: x.score, family, variant, creator });
      }
    }

    // Ranking completo de famílias, ordenado por pontuação. O `top` alimenta o
    // ranking EXIBIDO (campos ricos: preço, velocidade, variante). O `full`
    // guarda TODAS as famílias avaliadas, em campos mínimos, só para lookup —
    // assim a comparação mostra a nota e o posto de um modelo mesmo quando ele
    // não está no top-N de uma categoria (ex.: GLM 5.1 fora dos 20 em coding).
    // Sem custo extra de API: os dados já vieram nesta mesma resposta; antes
    // eram descartados pelo slice. O posto é implícito pela posição no array.
    const ranked = [...byFamily.values()].sort((a, b) => b.score - a.score);

    const top = ranked.slice(0, TOP_N).map(x => {
        const ow = openWeights(x.m);
        if (ow != null) openWeightsSeen++;
        return {
          model: x.family,          // nome curto, sem o sufixo de esforço
          variant: x.variant,       // nível de esforço que atingiu a pontuação
          creator: x.creator,       // já canônico (mesmo nome/cor da régua)
          score: x.score,
          release_date: releaseDate(x.m),
          price_1m_blended: priceBlended(x.m),
          // Custo por tarefa da rodada do Intelligence Index (US$), não deste
          // índice de domínio — é o único custo por tarefa que a AA publica.
          cost_per_task: costPerTask(x.m),
          tok_per_sec: tokenSpeed(x.m) ?? 0,
          open_weights: ow,
        };
      });

    // Lista completa para lookup da comparação — só o essencial (sem preço/
    // velocidade/variant, que só importam no top exibido). Mantém o arquivo
    // enxuto: ~12 benchmarks × ~150-300 famílias ≈ 25-35 KB gzip a mais.
    const full = ranked.map(x => ({
      model: x.family,
      creator: x.creator,
      score: x.score,
    }));

    return {
      key: b.key,
      label: b.label,
      category: b.category,
      description: b.description,
      unit: b.unit,
      is_fraction: b.is_fraction,
      models_evaluated: evaluated.length,   // entradas cruas avaliadas pela AA
      families_evaluated: byFamily.size,    // modelos distintos após colapsar
      top,
      full,
    };
  });

  /* ─── Guardas ───
     Sem isto, uma resposta ruim da API sobrescreve em silêncio um arquivo bom,
     e o site publica uma página vazia até alguém reparar. Preferimos abortar e
     manter o benchmarks.json anterior no ar. */

  /* O Intelligence Index alimenta a aba principal e o catálogo da régua. Se ele
     vier vazio, não há publicação possível — aborta em qualquer versão. */
  const intelligence = benchmarks.find(b => b.key === 'artificial_analysis_intelligence_index');
  if (!intelligence || !intelligence.top.length) {
    console.error('::error::O Intelligence Index voltou vazio em todos os modelos. ' +
      'Nada foi escrito — o benchmarks.json anterior continua valendo. ' +
      'Confira se a AA renomeou artificial_analysis_intelligence_index.');
    process.exit(1);
  }

  /* Na v5, um índice de domínio pode vir vazio simplesmente porque a AA ainda
     não avaliou todos os modelos nele. Nesse caso ele SAI da saída com um
     notice e não conta para a guarda de vazios. Na v4 e anteriores, vazio
     continua sendo sinal de chave renomeada e cai na guarda antiga. */
  if (versaoIndice != null && versaoIndice >= 5) {
    const descartados = benchmarks.filter(b => !b.top.length);
    if (descartados.length) {
      benchmarks = benchmarks.filter(b => b.top.length);
      for (const b of descartados) {
        console.log(`::notice::Índice "${b.key}" (${b.label}) veio vazio em todos os modelos ` +
          `na versão ${versaoIndice} — saiu da saída desta rodada.`);
      }
    }
  }

  const vazios = benchmarks.filter(b => !b.top.length);

  if (models.length < 50) {
    console.error(`::error::A API devolveu só ${models.length} modelos (esperado: centenas). ` +
      'Nada foi escrito — o benchmarks.json anterior continua valendo.');
    process.exit(1);
  }
  if (vazios.length > benchmarks.length / 2) {
    console.error(`::error::${vazios.length} de ${benchmarks.length} benchmarks voltaram vazios. ` +
      'Nada foi escrito — o benchmarks.json anterior continua valendo.');
    process.exit(1);
  }

  /* Guarda de SCHEMA (jul/2026): quando a AA renomeia/reestrutura campos, os
     scores continuam vindo mas criador/preço/velocidade viram lixo — e o site
     publica "Desconhecido"/sem preço em silêncio (foi o que aconteceu quando o
     criador virou objeto e o preço foi para model.pricing). Aborta se a maioria
     das linhas vier sem criador reconhecido, ou se NENHUMA vier com preço. */
  const allTop = benchmarks.flatMap(b => b.top);
  const nTop = allTop.length;
  const semCreator = allTop.filter(m => !m.creator || m.creator === 'Desconhecido').length;
  const comPreco = allTop.filter(m => m.price_1m_blended != null).length;
  const comVeloc = allTop.filter(m => m.tok_per_sec > 0).length;
  if (nTop > 0 && semCreator > nTop * 0.5) {
    console.error(`::error::${semCreator}/${nTop} linhas sem criador reconhecido — a AA ` +
      'provavelmente mudou o schema do campo de criador. Nada foi escrito; ' +
      'confira creatorName() em automation/update-benchmarks.mjs.');
    process.exit(1);
  }
  if (nTop > 0 && comPreco === 0) {
    console.error(`::error::Nenhuma das ${nTop} linhas veio com preço — a AA provavelmente ` +
      'mudou o schema de pricing. Nada foi escrito; confira priceBlended().');
    process.exit(1);
  }
  /* Velocidade: só ~57% dos modelos têm medição, então não dá para exigir
     maioria. Mas ZERO linhas com velocidade significa que performance_v3.*
     mudou de lugar — e como o guia trata ausência como 0, o ordenador "mais
     rápido" viraria uma lista aleatória sem nenhum sinal de erro. */
  if (nTop > 0 && comVeloc === 0) {
    console.error(`::error::Nenhuma das ${nTop} linhas veio com velocidade — a AA provavelmente ` +
      'mudou o schema de performance. Nada foi escrito; confira tokenSpeed().');
    process.exit(1);
  }

  /* Um benchmark isolado vazio provavelmente é chave renomeada na AA
     (ex.: terminalbench_v2_1 -> v3). O arquivo é gravado do mesmo jeito, para
     não travar os benchmarks saudáveis, mas o aviso aparece na aba Actions —
     e o guia mostra a categoria como indisponível em vez de escondê-la. */
  for (const b of vazios) {
    console.log(`::warning::Benchmark "${b.key}" (${b.label}) voltou sem nenhum modelo. ` +
      'A AA pode ter renomeado ou aposentado a chave — confira em artificialanalysis.ai ' +
      'e atualize BENCHMARKS em automation/update-benchmarks.mjs.');
  }

  // Empresa nova sem cor/apelido em data.js aparece cinza e com o nome da AA.
  const conhecidas = new Set(
    [...Object.keys(COMPANY_COLORS), ...Object.keys(BENCH_ONLY_COLORS)].map(s => s.toUpperCase()));
  const novas = new Set();
  for (const b of benchmarks) {
    for (const m of b.top) if (!conhecidas.has(String(m.creator).toUpperCase())) novas.add(m.creator);
  }
  if (novas.size) {
    console.log(`::warning::Empresas sem entrada em data.js: ${[...novas].join(', ')}. ` +
      'Adicione em BENCH_ONLY_COLORS (e em COMPANY_ALIASES se a régua usa outro nome).');
  }

  // Modelos do top-N que a régua provavelmente já tem sob outro nome, mas que
  // não casam nem direto nem via MODEL_ALIASES. Sinal para o curador adicionar
  // um alias (ou cadastrar o modelo na régua, se for realmente novo).
  // Aviso apenas — não bloqueia a gravação do benchmarks.json.
  const aliasValues = new Set(Object.values(MODEL_ALIASES || {}));
  const semLink = new Set();
  for (const b of benchmarks) {
    for (const m of b.top) {
      const norm = String(m.model).toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '');
      if (MODEL_ALIASES && (MODEL_ALIASES[norm] || aliasValues.has(norm))) continue;
      semLink.add(`${m.creator} · ${m.model}`);
    }
  }
  if (semLink.size) {
    const lista = [...semLink].slice(0, 20).join(' | ');
    console.log(`::notice::${semLink.size} modelo(s) no top-N sem link para a régua ` +
      `(sem correspondência direta nem em MODEL_ALIASES). Se algum já está na régua ` +
      `sob outro nome, adicione o alias em assets/data.js. Primeiros: ${lista}` +
      (semLink.size > 20 ? ` … (+${semLink.size - 20})` : ''));
  }

  /* Dados da nova página "Qual modelo usar" — mesma resposta, sem chamada
     extra. Guarda própria: se vier pequeno demais, mantém o arquivo anterior. */
  const guia = construirGuiaModelos(models, canonicalCompany);
  const guiaVariantes = guia.familias.reduce((n, f) => n + f.variants.length, 0);
  const guiaComTempo = guia.familias.reduce(
    (n, f) => n + f.variants.filter((v) => v.first_answer_s != null).length, 0);
  const guiaOut = {
    schema: 1,
    source: 'Artificial Analysis Data API v2 (free)',
    source_url: 'https://artificialanalysis.ai/',
    attribution: 'Dados: Artificial Analysis — artificialanalysis.ai',
    fetched_at: fetchedAt,
    intelligence_index_version: versaoIndice,
    /* Tipo do campo `tempo` das variantes: média até o primeiro token de
       resposta. O `e2e_s` antigo continua no arquivo como fallback, mas não é
       a métrica padrão. */
    time_metric: 'time_to_first_answer_token',
    indices: GUIA_INDICES.map(([nome]) => nome),
    families: guia.familias,
  };

  const escada = construirEscada(models, canonicalCompany);

  const out = {
    source: 'Artificial Analysis Data API v2',
    source_url: 'https://artificialanalysis.ai/',
    attribution: 'Dados: Artificial Analysis — artificialanalysis.ai',
    api_tier: r.tier,          // 'free' | 'pro' — o guia usa para explicar a cobertura
    intelligence_index_version: versaoIndice,
    models_total: models.length,
    fetched_at: fetchedAt,
    has_open_weights: openWeightsSeen > 0,
    benchmarks,
    effort_ladder: escada,
  };

  const EN_BY_KEY = new Map(BENCHMARKS_PRO.map(b => [b.key, b.en]));
  const semTraducao = out.benchmarks.filter(b => !EN_BY_KEY.get(b.key)).map(b => b.key);
  if (semTraducao.length) {
    console.log(`::warning::Benchmark(s) sem tradução em BENCHMARKS_PRO (campo en): ` +
      `${semTraducao.join(', ')} — o guia inglês vai mostrar o rótulo em português. ` +
      'Acrescente o campo en na tabela para corrigir.');
  }
  const outEn = {
    ...out,
    attribution: 'Data: Artificial Analysis — artificialanalysis.ai',
    benchmarks: out.benchmarks.map(b => {
      const en = EN_BY_KEY.get(b.key);
      // O spread preserva a ORDEM das chaves do arquivo português: os dois
      // arquivos continuam comparáveis linha a linha num diff.
      return en ? { ...b, label: en.label || b.label, category: en.category, description: en.description, unit: en.unit } : b;
    }),
  };

  /* ─── Export cru para uso local ───
     AA_RAW_OUT=<caminho> grava o payload no mesmo formato de .local/aa-free.json
     (source / collected_at / tier / intelligence_index_version / data). Não é
     dado publicado: o workflow sobe como artefato de 30 dias, nunca para assets/
     nem para o git add. Grava também em DRY_RUN — é insumo de diagnóstico, não
     a publicação. */
  if (process.env.AA_RAW_OUT) {
    const rawPath = resolve(process.env.AA_RAW_OUT);
    const raw = {
      source: out.source,
      source_url: out.source_url,
      collected_at: fetchedAt,
      tier: r.tier,
      intelligence_index_version: versaoIndice,
      data: models,
    };
    await writeFile(rawPath, JSON.stringify(raw), 'utf8');
    console.log(`Salvo: ${rawPath} (export cru da AA)`);
  }

  /* ─── Catálogo da régua ampliada ─── */
  const cat = construirCatalogo(models, canonicalCompany, CONFIG.MARCO.getTime());

  /* Empresa sem país cadastrado cai em "Outros" de OUTROS PAÍSES na régua
     ampliada — visível, mas geograficamente errada. Este aviso é o gatilho
     para alguém pesquisar a sede e cadastrar em CREATOR_COUNTRY. Chutar o país
     em código seria pior: um erro de origem numa régua acadêmica passa
     despercebido justamente por parecer plausível. */
  const semPais = [...new Set(cat.modelos.map(m => m.emp))]
    .filter(e => !CREATOR_COUNTRY[e])
    .sort();
  if (semPais.length) {
    console.log(`::warning::${semPais.length} empresa(s) do catálogo sem país em CREATOR_COUNTRY ` +
      `(assets/data.js) — vão para "Outros" de OUTROS PAÍSES na régua ampliada: ${semPais.join(', ')}`);
  }

  const catalogoOut = {
    source: out.source,
    source_url: out.source_url,
    attribution: out.attribution,
    api_tier: r.tier,
    fetched_at: fetchedAt,
    familias_total: cat.modelos.length,
    descartados: { entradas_sem_data: cat.semData, anteriores_ao_marco: cat.antesDoMarco },
    modelos: cat.modelos,
  };

  // DRY_RUN=true valida e imprime o resumo SEM escrever o arquivo — usado para
  // conferir uma correção de schema antes de deixá-la publicar de verdade.
  const dry = process.env.DRY_RUN === 'true';
  if (dry) {
    console.log('\n[DRY_RUN] Validou sem escrever o arquivo.');
  } else {
    await writeFile(OUT_PATH, JSON.stringify(out, null, 2), 'utf8');
    await writeFile(OUT_EN_PATH, JSON.stringify(outEn, null, 2), 'utf8');
    console.log(`\nSalvo: ${OUT_PATH}`);
    console.log(`Salvo: ${OUT_EN_PATH}`);
  }

  /* O catálogo tem guarda própria e mais frouxa que a do benchmarks.json: se
     ele vier pequeno demais, o certo é manter o anterior e deixar o guia
     publicar normalmente — a régua ampliada continua no ar com o catálogo da
     semana passada, que é bem melhor do que ficar sem nenhum. */
  if (cat.modelos.length < 100) {
    console.log(`::warning::O catálogo saiu com só ${cat.modelos.length} famílias (esperado: centenas). ` +
      'assets/catalogo.json NÃO foi reescrito — o anterior continua valendo.');
  } else if (!dry) {
    await writeFile(CATALOGO_PATH, JSON.stringify(catalogoOut, null, 2), 'utf8');
    console.log(`Salvo: ${CATALOGO_PATH}`);
  }
  console.log(`Catálogo: ${cat.modelos.length} famílias com data · ` +
    `descartadas ${cat.semData} entradas sem data e ${cat.antesDoMarco} anteriores ao marco zero`);

  /* O guia-modelos não derruba o job: se a AA mudar de schema e sobrarem
     poucas famílias com Intelligence, o arquivo anterior continua no ar. */
  if (guia.comIntelligence < 40) {
    const rotulo = guia.comIntelligence === 1 ? 'família' : 'famílias';
    console.log(`::warning::O guia-modelos saiu com só ${guia.comIntelligence} ${rotulo} com ` +
      'Intelligence Index (esperado: 40+). assets/guia-modelos.json NÃO foi reescrito — ' +
      'o anterior continua valendo.');
  } else if (guiaComTempo === 0) {
    /* Sem NENHUMA medição de primeira resposta, o guia sairia com a coluna de
       tempo vazia em todas as linhas. É o sinal de que o schema de
       performance_v3 mudou; melhor manter o guia anterior do que publicar um
       guia sem tempo. Cobertura parcial continua passando. */
    console.log(`::warning::O guia-modelos saiu sem nenhuma medição de primeira resposta ` +
      `(0 de ${guiaVariantes} variantes). assets/guia-modelos.json NÃO foi reescrito — ` +
      'o anterior continua valendo. Confira performance_v3 em update-benchmarks.mjs.');
  } else if (!dry) {
    await writeFile(GUIA_MODELOS_PATH, JSON.stringify(guiaOut), 'utf8');
    console.log(`Salvo: ${GUIA_MODELOS_PATH}`);
  }
  console.log(`Guia de modelos: ${guia.familias.length} famílias · ` +
    `${guia.comIntelligence} com Intelligence Index · ${guiaVariantes} variantes · ` +
    `${guiaComTempo} com tempo de 1ª resposta`);
  console.log(`Modelos: ${models.length} · Benchmarks: ${benchmarks.length} · Tier: ${r.tier} · Data: ${fetchedAt.slice(0, 10)}`);
  console.log(`Intelligence Index: versão ${versaoIndice ?? '?'} · Escada de esforço: ${escada.length} famílias`);
  console.log(`Preço: ${comPreco}/${nTop} linhas · Velocidade: ${comVeloc}/${nTop} linhas`);
  console.log(`Campo open_weights: ${openWeightsSeen > 0 ? `presente (${openWeightsSeen} linhas)` : 'AUSENTE na API — selo "aberto" fica oculto'}`);
  benchmarks.forEach(b => {
    const first = b.top[0];
    const info = first
      ? `${first.model} · ${first.creator} · ${first.score}${b.is_fraction ? '%' : ''} · ` +
        `${first.price_1m_blended != null ? '$' + first.price_1m_blended : 'sem preço'} · ${first.tok_per_sec || 0} tok/s`
      : '—';
    console.log(`  ${b.label.padEnd(24)} ${String(b.families_evaluated).padStart(4)} mod  #1 ${info}`);
  });
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
