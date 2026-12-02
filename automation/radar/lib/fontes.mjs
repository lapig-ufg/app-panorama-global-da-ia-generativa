/* Fontes do radar. Todas são públicas e sem custo de LLM:

   - OpenRouter: lista de modelos com a data em que cada um entrou (`created`).
     Registra o lançamento no próprio dia, inclusive de modelos fechados, mas
     só lista modelos ainda ativos (o histórico antigo some).
   - Artificial Analysis: o catálogo que o cron de benchmarks já publica
     (`assets/catalogo.json`), com a nota de inteligência. A data da AA é a de
     entrada no índice, que pode vir semanas depois do lançamento.
   - Hugging Face: repositórios novos das organizações cadastradas. Confirma
     pesos abertos e mede interesse por curtidas.
   - Planilha: o que já está em Lancamentos e Pendentes.

   Cada fonte devolve observações no mesmo formato:
   { fonte, empresa, autor, nome, data, url, extras }. */
import { buscar, isoDia, mapLimit } from './util.mjs';
import { chaveModelo } from './nomes.mjs';

const SITE = 'https://lapig-ufg.github.io/app-panorama-global-da-ia-generativa/';

// ─── OpenRouter ───
export async function fonteOpenRouter(cfg) {
  const json = await buscar('https://openrouter.ai/api/v1/models', { ttlH: 1 });
  if (!json?.data) return { observacoes: [], aviso: 'OpenRouter indisponível' };
  const observacoes = [];
  for (const m of json.data) {
    if (m.id.startsWith('~') || m.id.includes(':')) continue;      // apelidos "-latest" e variantes ":free"
    const autor = m.id.split('/')[0];
    if (cfg.ignorarAutor(autor)) continue;
    const prefixo = m.name.includes(':') ? m.name.split(':')[0].trim() : '';
    const empresa = cfg.empresa(cfg.registro.empresas && Object.entries(cfg.registro.empresas)
      .find(([, e]) => (e.openrouter || []).includes(autor))?.[0] || prefixo || autor);
    observacoes.push({
      fonte: 'openrouter',
      empresa,
      autor,
      nome: m.name,
      data: isoDia(m.created * 1000),
      url: `https://openrouter.ai/${m.id}`,
      extras: {
        id: m.id,
        hf_id: m.hugging_face_id || '',
        descricao: m.description || '',
        entrada: m.architecture?.input_modalities || [],
        saida: m.architecture?.output_modalities || [],
        contexto: m.context_length || null,
        preco_entrada_mtok: m.pricing?.prompt ? +(+m.pricing.prompt * 1e6).toFixed(3) : null,
        preco_saida_mtok: m.pricing?.completion ? +(+m.pricing.completion * 1e6).toFixed(3) : null,
      },
    });
  }
  return { observacoes };
}

// ─── Artificial Analysis (catálogo já publicado pelo cron de benchmarks) ───
export async function fonteAA(cfg) {
  const json = await buscar(`${SITE}assets/catalogo.json`, { ttlH: 3 });
  if (!json?.modelos) return { observacoes: [], aviso: 'catálogo da AA indisponível' };
  const comNota = json.modelos.filter(m => m.score != null && m.date);
  /* Nota relativa à fronteira: a melhor nota entre modelos que estrearam nos
     180 dias anteriores. "0,95" = 95% do melhor modelo da época. O plano
     gratuito da AA só traz nota de parte dos modelos (89 de 520 em dez/2026),
     e a escala do índice mudou com o tempo: sem pelo menos 8 modelos com nota
     no período, a comparação não diz nada e fica vazia. */
  const relativa = m => {
    const t = Date.parse(m.date);
    const pares = comNota.filter(o => { const to = Date.parse(o.date); return to <= t && to > t - 180 * 864e5; });
    if (pares.length < 8) return null;
    const melhor = Math.max(...pares.map(o => o.score));
    return melhor > 0 ? +(m.score / melhor).toFixed(2) : null;
  };
  const observacoes = json.modelos.filter(m => m.date).map(m => ({
    fonte: 'aa',
    empresa: cfg.empresa(m.emp),
    autor: m.emp,
    nome: m.mod,
    data: m.date,
    url: 'https://artificialanalysis.ai/models',
    extras: { nota: m.score, nota_relativa: m.score != null ? relativa(m) : null },
  }));
  return { observacoes, coletadoEm: json.fetched_at };
}

// ─── Hugging Face ───
/* Repositório que não é lançamento: quantização, adaptador, rascunho,
   embeddings, classificadores. */
const HF_RUIDO = /gguf|awq|gptq|mlx|fp8|fp4|int4|int8|nvfp4|bnb|exl2|onnx|lora|adapter|draft|eagle|mtp|speculator|reward|-rm\b|embed|rerank|tokenizer|guard|safety|classifier|retriev|colbert|dpo|sft|ckpt|checkpoint|demo|test/i;
const HF_TAREFAS_FORA = new Set(['feature-extraction', 'sentence-similarity', 'text-classification', 'token-classification',
  'zero-shot-classification', 'fill-mask', 'object-detection', 'image-classification', 'image-segmentation', 'depth-estimation',
  'time-series-forecasting', 'tabular-classification', 'tabular-regression', 'graph-ml', 'keypoint-detection', 'video-classification',
  'audio-classification', 'voice-activity-detection', 'mask-generation', 'zero-shot-image-classification', 'zero-shot-object-detection']);

/* `extrasIds`: [{ id, empresa }] vindos do OpenRouter. A empresa é a do
   OpenRouter, não a organização do HF ("meta-models" é a Meta). */
export async function fonteHF(cfg, { desde, extrasIds = [] }) {
  const orgs = cfg.orgsHf();
  const observacoes = [];
  const listas = await mapLimit(orgs, 4, async ({ nome, org }) => {
    const lista = await buscar(`https://huggingface.co/api/models?author=${encodeURIComponent(org)}&sort=createdAt&direction=-1&limit=100`, { ttlH: 6 });
    return { nome, org, lista: Array.isArray(lista) ? lista : [] };
  });
  /* Repositórios citados pelo OpenRouter (`hugging_face_id`), mesmo de
     organizações não cadastradas: é assim que o Ergo (Amazon-FMR) aparece. */
  const unicos = [...new Map(extrasIds.map(x => [x.id, x])).values()];
  const avulsos = await mapLimit(unicos, 4, async ({ id, empresa }) => ({ id, empresa, m: await buscar(`https://huggingface.co/api/models/${id}`, { ttlH: 6 }) }));
  const porFamilia = new Map();
  const registrar = (empresa, org, m) => {
    if (!m?.createdAt || HF_RUIDO.test(m.id) || HF_TAREFAS_FORA.has(m.pipeline_tag)) return;
    const data = m.createdAt.slice(0, 10);
    if (data < desde) return;
    const nomeRepo = m.id.split('/')[1];
    const { base } = chaveModelo(nomeRepo, empresa);
    if (!base) return;
    const k = `${empresa}|${base}`;
    const f = porFamilia.get(k) || { empresa, org, nome: nomeRepo, data, repos: [], curtidas: 0, downloads: 0, tarefa: m.pipeline_tag || '' };
    if (data < f.data) { f.data = data; f.nome = nomeRepo; }
    f.repos.push(m.id);
    f.curtidas = Math.max(f.curtidas, m.likes || 0);
    f.downloads += m.downloads || 0;
    porFamilia.set(k, f);
  };
  for (const { nome, org, lista } of listas) for (const m of lista) registrar(nome, org, m);
  for (const { id, empresa, m } of avulsos) if (m) registrar(empresa || cfg.empresa(m.author || id.split('/')[0]), id.split('/')[0], m);
  for (const f of porFamilia.values()) {
    observacoes.push({
      fonte: 'hf', empresa: f.empresa, autor: f.org, nome: f.nome, data: f.data,
      url: `https://huggingface.co/${f.repos.sort((a, b) => a.length - b.length)[0]}`,
      extras: { repos: f.repos, curtidas: f.curtidas, downloads: f.downloads, tarefa: f.tarefa },
    });
  }
  return { observacoes };
}

// ─── Planilha (Lancamentos + Pendentes) ───
function linhasGviz(texto) {
  const j = JSON.parse(texto.slice(texto.indexOf('(') + 1, texto.lastIndexOf(')')));
  let cols = j.table.cols.map(c => c.label);
  let rows = j.table.rows;
  if (!cols.some(Boolean)) { cols = rows[0].c.map(c => c?.v); rows = rows.slice(1); }
  const iso = v => { const m = /^Date\((\d+),(\d+),(\d+)/.exec(v || ''); return m ? `${m[1]}-${String(+m[2] + 1).padStart(2, '0')}-${m[3].padStart(2, '0')}` : (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v) ? v.slice(0, 10) : ''); };
  return rows.map(r => {
    const o = Object.fromEntries(cols.map((c, k) => [c, r.c?.[k]?.v ?? null]));
    o.data = iso(o.data);
    return o;
  }).filter(o => o.data && o.empresa && o.modelo);
}

export async function fontePlanilha(cfg) {
  const id = cfg.site.CONFIG.SHEET_ID;
  const ler = async aba => {
    /* Falha fechada: sem a planilha o radar não sabe o que já existe e
       reenviaria tudo. Aqui não há cache (a planilha muda a cada aprovação). */
    const txt = await buscar(`https://docs.google.com/spreadsheets/d/${id}/gviz/tq?sheet=${aba}&tqx=out:json`, { ttlH: 0, tipo: 'txt' });
    if (!txt || !txt.includes('google.visualization.Query.setResponse')) throw new Error(`não consegui ler a aba ${aba} da planilha`);
    const linhas = linhasGviz(txt);
    if (aba === 'Lancamentos' && linhas.length < 50) throw new Error(`a aba Lancamentos veio com ${linhas.length} linhas: leitura suspeita`);
    return linhas;
  };
  const [lancamentos, pendentes] = await Promise.all([ler('Lancamentos'), ler('Pendentes')]);
  const obs = (linhas, situacao) => linhas.map(l => ({
    fonte: 'planilha', empresa: cfg.empresa(l.empresa), autor: l.empresa, nome: l.modelo, data: l.data,
    url: l.referencia || '', extras: { situacao, status: String(l.status || '').toLowerCase(), categoria: l.categoria || '', radar_id: l.radar_id || '' },
  }));
  return { lancamentos: obs(lancamentos, 'publicado'), pendentes: obs(pendentes.filter(p => String(p.status || 'pendente').toLowerCase() === 'pendente'), 'pendente') };
}
