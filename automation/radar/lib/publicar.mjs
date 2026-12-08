/* Saída do radar para a planilha e para o site.

   1. Linhas de Pendentes (ação `radar` do Apps Script). Nesta versão o radar
      só escreve em Pendentes: marco sugerido e destaque, com a ficha da IA, os
      motivos e os sinais na coluna `radar`. Quem publica é o curador, na PWA.
      A publicação direta como `secundario` existe (RADAR_PUBLICAR=true), mas
      fica desligada até os dois sites rotularem a origem "radar".
   2. Bloco <radar-empresas> no fim de assets/data.js: cor, logo, país e
      apelidos das empresas novas que o radar cadastrou. Sem isso, aprovar o
      lançamento de uma empresa nova exigia editar o data.js à mão. */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './util.mjs';

const NIVEL_TXT = { marco_sugerido: 'MARCO SUGERIDO', destaque: 'DESTAQUE', registro: 'registro', ignorar: 'ignorar' };
const AGREGADOR = /openrouter\.ai|artificialanalysis\.ai|news\.ycombinator\.com/;

/* Fonte da linha: a fonte oficial que a ficha achou no material; senão a
   página citada no HN; senão o Hugging Face; senão o OpenRouter. */
function referencia(c) {
  if (c.ficha?.fonte_oficial) return c.ficha.fonte_oficial;
  const direta = [c.hn?.url, ...c.urls].find(u => u && !AGREGADOR.test(u));
  return direta || c.urls[0] || '';
}

/* Tipo do lançamento (coluna `categoria`), na taxonomia dos dois sites e do
   Apps Script: linguagem, imagem, video, audio, ferramenta, outros.
   Ordem de confiança:
   1. ferramenta, se a ficha ou a triagem do HN disserem;
   2. a mídia que o modelo GERA, pela ficha da IA, pela tarefa do Hugging
      Face ou pelas modalidades de saída do OpenRouter. Texto/código junto
      com duas mídias ou mais é modelo de linguagem omni (GPT-4o), não mídia;
   3. pistas no nome (Image, Video, Voice, TTS, Music, Transcribe, Robotics,
      Cell…), que pegam o que gera texto mas é de outro domínio (Voxtral,
      CellGemma);
   4. linguagem. */
const MIDIA = { imagem: 'imagem', image: 'imagem', video: 'video', voz: 'audio', musica: 'audio', audio: 'audio', speech: 'audio',
  '3d': 'outros', acao_robotica: 'outros' };
const TAREFA_HF = [
  [/^(text|image)-to-image$|^unconditional-image-generation$/, 'imagem'],
  [/^(text|image)-to-video$/, 'video'],
  [/^text-to-(speech|audio)$|^automatic-speech-recognition$|^audio-to-audio$|^audio-classification$/, 'audio'],
  [/^(robotics|text-to-3d|image-to-3d|reinforcement-learning|time-series-forecasting)$/, 'outros'],
];
const NOME = [
  [/\b(video|veo|sora|seedance|kling|hailuo)\b/i, 'video'],
  [/\b(image|imagen|flux|diffusion|banana|seedream)\b|-image\b/i, 'imagem'],
  [/\b(voice|tts|speech|music|lyria|audio|transcribe|asr|whisper|voxtral|eleven)\b/i, 'audio'],
  [/\b(robo\w*|embodied|vla|cell\w*|bio\w*|protein|genom\w*|codon\w*|esm\d\w*|dna|rna|weather|climate|cosmos|alphafold)\b/i, 'outros'],
];
const PRIORIDADE = ['video', 'imagem', 'audio', 'outros'];

function tipoPelasMidias(lista) {
  const norm = (lista || []).map(m => String(m).toLowerCase());
  const midias = new Set(norm.map(m => MIDIA[m]).filter(Boolean));
  if (!midias.size) return '';
  const temTexto = norm.some(m => m === 'texto' || m === 'text' || m === 'codigo' || m === 'code');
  if (temTexto && midias.size >= 2) return 'linguagem';
  return PRIORIDADE.find(t => midias.has(t));
}

export function categoria(c) {
  if (c.ficha?.tipo === 'ferramenta' || c.tipo_sinal === 'ferramenta') return 'ferramenta';
  const porFicha = tipoPelasMidias(c.ficha?.modalidades_saida);
  if (porFicha) return porFicha;
  const tarefa = TAREFA_HF.find(([re]) => re.test(c.tarefa_hf || ''));
  if (tarefa) return tarefa[1];
  const porOr = tipoPelasMidias(c.saida);
  if (porOr) return porOr;
  const nome = NOME.find(([re]) => re.test(c.nome || ''));
  return nome ? nome[1] : 'linguagem';
}

/* Texto da coluna `radar`: o que o curador precisa para decidir sem abrir
   nada. Uma linha por assunto. */
export function textoRadar(c) {
  const s = [];
  s.push(`${NIVEL_TXT[c.nivel]} · ${c.motivos.join('; ')}`);
  const sinais = [];
  if (c.hn?.pontos) sinais.push(`HN ${c.hn.pontos} pts (${c.hn.hn || c.hn.url})`);
  if (c.nota != null) sinais.push(`AA ${c.nota}`);
  if (c.curtidas) sinais.push(`HF ${c.curtidas} curtidas`);
  sinais.push(`fontes: ${c.fontes.join(', ')}`);
  const datas = Object.entries(c.datas || {}).filter(([, d]) => d).map(([f, d]) => `${f} ${d}`);
  if (datas.length) sinais.push(`datas: ${datas.join(', ')}`);
  s.push(sinais.join(' · '));
  const f = c.ficha;
  if (f && !f.erro) {
    const partes = [`lançamento público: ${f.eh_lancamento_publico === false ? 'NÃO confirmado' : 'sim'}`];
    if (f.data_lancamento) partes.push(`data no material: ${f.data_lancamento}`);
    if (f.pesos_abertos) partes.push(`pesos abertos: ${f.pesos_abertos}`);
    if (f.modalidades_saida?.length) partes.push(`saída: ${f.modalidades_saida.join(', ')}`);
    if (f.confianca != null) partes.push(`confiança ${f.confianca}`);
    if (f.alerta) partes.push(f.alerta);
    s.push(`ficha (IA): ${partes.join(' · ')}`);
  } else if (f?.erro) s.push(`ficha (IA): não saiu (${f.erro.slice(0, 120)})`);
  else s.push('ficha (IA): ainda não feita');
  return s.join('\n');
}

/* Linha de Pendentes. Sem impacto da ficha, fica vazio: o curador escreve
   (melhor que um texto inventado). */
export function linhaPendente(c, id, cfg, empresasNovas = []) {
  const nova = empresasNovas.find(e => e.nome === c.empresa);
  const pais = cfg.pais(c.empresa) || nova?.pais || '';
  return {
    radar_id: id,
    data: c.data,
    empresa: c.empresa,
    modelo: c.nome,
    impacto: c.ficha?.impacto || '',
    referencia: referencia(c),
    categoria: categoria(c),
    origem: 'radar',
    grupo: pais ? cfg.grupoDoPais(pais) : '',
    pais,
    radar: textoRadar(c),
  };
}

/* Publicação direta como `secundario` (desligada: RADAR_PUBLICAR). Todas as
   travas precisam passar; o Apps Script repete as essenciais do lado dele.
   - destaque maduro (72 h desde a primeira vez que o radar viu);
   - visto por fonte estruturada (não só HN) e com data firme (não só HF);
   - ficha da IA: lançamento público, fonte oficial que veio do material e
     não é agregador, confiança ≥ 0,7;
   - datas das fontes e da ficha a no máximo 7 dias umas das outras;
   - país da empresa conhecido. */
export function podePublicarSozinho(c, cfg) {
  const f = c.ficha;
  if (c.nivel !== 'destaque' || c.maturando) return false;
  if (c.fontes.every(x => x === 'hn') || c.data_aproximada) return false;
  if (!f || f.erro || f.eh_lancamento_publico !== true || !f.fonte_oficial || AGREGADOR.test(f.fonte_oficial)) return false;
  if (!(f.confianca >= 0.7)) return false;
  /* A AA e o HF ficam de fora: datam a entrada no índice e a criação do repositório. */
  const datas = [c.datas?.planilha, c.datas?.openrouter, c.datas?.hn, f.data_lancamento].filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d || '')).sort();
  if (datas.length && (Date.parse(datas.at(-1)) - Date.parse(datas[0])) > 7 * 864e5) return false;
  if (!cfg.pais(c.empresa)) return false;
  return true;
}

// ─── Envio ao Apps Script ───
const TENTATIVAS_ENVIO = 2;
const ESPERA_ENVIO_MS = 5_000;

/* Só repete o que pode ser transitório. Uma recusa lógica do Apps Script
   (`ok: false`) não melhora numa segunda tentativa. */
function erroTransitorio(e) {
  if (!e) return false;
  if (e.name === 'TimeoutError' || e.name === 'AbortError') return true;
  const codigo = e.cause?.code || e.code;
  if (['ECONNRESET', 'ETIMEDOUT', 'EAI_AGAIN', 'ENOTFOUND', 'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_SOCKET'].includes(codigo)) return true;
  if (/fetch failed|network|socket hang up|timed? out/i.test(e.message || '')) return true;
  if (/\bHTTP 5\d\d\b/.test(e.message || '')) return true;
  return false;
}

async function enviarRadarUmaVez(linhas, { url, token, dryRun }) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'radar', versao: 1, token, dry_run: dryRun, linhas }),
    redirect: 'follow',
    signal: AbortSignal.timeout(120_000),
  });
  const txt = await res.text();
  let j;
  try { j = JSON.parse(txt); } catch { throw new Error(`Apps Script devolveu algo que não é JSON (HTTP ${res.status}): ${txt.slice(0, 200)}`); }
  if (!j.ok) throw new Error(`Apps Script recusou: ${j.error}`);
  return j; // { ok, recibos: [{ radar_id, resultado, motivo? }] }
}

/* O timeout pode significar que a planilha gravou e só a resposta se perdeu.
   Repetir é seguro porque as linhas são identificadas por `radar_id`: a
   próxima rodada reconcilia o recibo perdido e o Apps Script devolve
   `duplicado`/`atualizado` quando a linha já existe. */
export async function enviarRadar(linhas, {
  url, token, dryRun = false,
  tentativas = TENTATIVAS_ENVIO, esperaMs = ESPERA_ENVIO_MS,
} = {}) {
  if (!url || !token) throw new Error('APPS_SCRIPT_URL e APPS_SCRIPT_TOKEN são obrigatórios para escrever');
  let ultimoErro;
  for (let tentativa = 1; tentativa <= tentativas; tentativa++) {
    try {
      return await enviarRadarUmaVez(linhas, { url, token, dryRun });
    } catch (e) {
      ultimoErro = e;
      if (tentativa >= tentativas || !erroTransitorio(e)) throw e;
      if (esperaMs > 0) await new Promise((r) => setTimeout(r, esperaMs));
    }
  }
  throw ultimoErro;
}

// ─── Bloco de empresas no data.js ───
const INICIO = '// <radar-empresas> gerado por automation/radar — não editar à mão';
const FIM = '// </radar-empresas>';
const D_SEGURO = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\-\s]+$/;

/* Só caminhos vetoriais com caracteres de desenho: nada de atributo, script
   ou URL entra no SVG que a régua injeta. Devolve '' se não sobrar nada. */
export function svgSeguro(svg) {
  const paths = [...String(svg || '').matchAll(/<path\b([^>]*)>/g)].map(m => {
    const d = /\bd="([^"]*)"/.exec(m[1])?.[1] || '';
    if (!d || d.length > 20000 || !D_SEGURO.test(d)) return null;
    const regra = /\bfill-rule="evenodd"/.test(m[1]) ? ' fill-rule="evenodd"' : '';
    return `<path${regra} d="${d.trim()}"/>`;
  });
  if (!paths.length || paths.some(p => p === null)) return '';
  return paths.join('');
}

const corSegura = c => (/^#[0-9a-fA-F]{6}$/.test(c || '') ? c : '');
const nomeSeguro = n => typeof n === 'string' && n.length <= 60 && /^[\p{L}\p{N} .&'()+\-]+$/u.test(n);

/* Ficha de empresa → registro do estado. Só o que é seguro de publicar. */
export function registroEmpresa(e) {
  if (!nomeSeguro(e.nome)) return null;
  return {
    nome: e.nome,
    cor: corSegura(e.cor),
    logo: svgSeguro(e.logo_path),
    logo_fonte: e.logo_fonte || '',
    pais: typeof e.pais === 'string' && e.pais.length <= 40 ? e.pais : '',
    pais_fonte: e.pais_fonte || '',
    apelidos: [...new Set([...(e.openrouter || []), ...(e.hf || [])])].filter(a => typeof a === 'string' && a.length <= 60),
    cadastrada_em: e.cadastrada_em || new Date().toISOString().slice(0, 10),
  };
}

export function montarBloco(empresas, cfg) {
  const lista = Object.values(empresas).filter(e => e && nomeSeguro(e.nome)).sort((a, b) => a.nome.localeCompare(b.nome));
  const cores = {}, logos = {}, mapa = {}, paises = {}, apelidos = {};
  for (const e of lista) {
    /* O que o data.js já define à mão vale mais: o bloco só completa. */
    if (e.cor && !cfg.site.COMPANY_COLORS[e.nome] && !cfg.site.BENCH_ONLY_COLORS[e.nome]) cores[e.nome] = e.cor;
    if (e.logo && !cfg.site.LOGO_MAP[e.nome]) { logos[e.nome] = e.logo; mapa[e.nome] = e.nome; }
    if (e.pais && !cfg.site.CREATOR_COUNTRY[e.nome]) paises[e.nome] = e.pais;
    for (const a of e.apelidos) {
      const k = a.toUpperCase();
      if (k !== e.nome.toUpperCase() && !cfg.site.COMPANY_ALIASES[k]) apelidos[k] = e.nome;
    }
  }
  const js = o => JSON.stringify(o, null, 1).replace(/\n\s*/g, ' ');
  const linhas = [INICIO];
  /* typeof: o bloco não quebra se alguma tabela mudar de nome no futuro. */
  const atribuir = (alvo, o) => { if (Object.keys(o).length) linhas.push(`if (typeof ${alvo} !== 'undefined') Object.assign(${alvo}, ${js(o)});`); };
  atribuir('BENCH_ONLY_COLORS', cores);
  atribuir('LOGO_PATHS', logos);
  atribuir('LOGO_MAP', mapa);
  atribuir('CREATOR_COUNTRY', paises);
  atribuir('COMPANY_ALIASES', apelidos);
  linhas.push(FIM);
  return linhas.join('\n');
}

/* Reescreve o bloco no data.js. Devolve true se o arquivo mudou. */
export function gravarBloco(bloco, arquivo = join(ROOT, 'assets', 'data.js')) {
  const atual = readFileSync(arquivo, 'utf8');
  const i = atual.indexOf(INICIO), f = atual.indexOf(FIM);
  const vazio = bloco.split('\n').length <= 2;
  let novo;
  if (i >= 0 && f > i) novo = vazio ? atual.slice(0, i).replace(/\n+$/, '\n') : atual.slice(0, i) + bloco + atual.slice(f + FIM.length);
  else novo = vazio ? atual : atual.replace(/\n*$/, '\n\n') + bloco + '\n';
  if (novo === atual) return false;
  writeFileSync(arquivo, novo);
  return true;
}

/* Sobe o ?v= do data.js nos dois HTML, para o navegador não usar o antigo. */
export function subirVersaoDataJs() {
  for (const html of ['index.html', join('en', 'index.html')]) {
    const arq = join(ROOT, html);
    const txt = readFileSync(arq, 'utf8');
    const novo = txt.replace(/(assets\/data\.js\?v=)(\d+)/, (_, p, n) => p + (+n + 1));
    if (novo !== txt) writeFileSync(arq, novo);
  }
}
