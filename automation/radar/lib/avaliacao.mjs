/* Junta as observações das fontes em candidatos e avalia cada um.

   Níveis (proposta v0, para calibrar contra os marcos já curados):
     marco_sugerido — só vira marco com o "sim" do curador;
     destaque       — publicado sozinho, aparece ao ligar a camada;
     registro       — lançamento confirmado, sem sinal forte;
     ignorar        — não entra.
   Todo nível vem com os motivos, em texto, para a ficha e para a PWA. */
import { chaveModelo, mesmoModelo, novidade, estrutura } from './nomes.mjs';
import { trimestre } from './util.mjs';

export const LIMIARES = {
  hnMarco: 1000, hnDestaque: 300, hnVersao: 100, hnRegistro: 50,
  relMarco: 0.97, relDestaque: 0.85, relVersao: 0.7, relRegistro: 0.5,
  curtidasDestaque: 1000, curtidasRegistro: 200, curtidasHfSo: 100,
  diasMaturacao: 3,
};

const PRIORIDADE_NOME = { planilha: 0, aa: 1, openrouter: 2, hf: 3 };

export function agrupar(observacoes, cfg) {
  const aliases = cfg.site.MODEL_ALIASES || {};
  const porEmpresa = new Map();
  const ordenadas = [...observacoes].sort((a, b) => a.data.localeCompare(b.data) || PRIORIDADE_NOME[a.fonte] - PRIORIDADE_NOME[b.fonte]);
  for (const o of ordenadas) {
    const ch = chaveModelo(o.nome, o.empresa, aliases);
    if (!ch.chave) continue;
    const lista = porEmpresa.get(o.empresa) || [];
    /* Nome idêntico casa sempre (a AA pode datar meses depois). Nome só
       parecido ("V4.1 Flash" e "V4.1-Flash-1017", "Ergo" e "ergo-1.0") casa
       só se as datas estiverem a até 14 dias: senão é outro lançamento. */
    const perto = x => x.obs.some(p => Math.abs(Date.parse(o.data) - Date.parse(p.data)) <= 14 * 864e5);
    let c = lista.find(x => x.chaves.some(k => mesmoModelo(k, ch) === 'exato'))
      || lista.find(x => x.chaves.some(k => mesmoModelo(k, ch) === 'parecido') && perto(x));
    if (!c) { c = { empresa: o.empresa, chaves: [], obs: [] }; lista.push(c); porEmpresa.set(o.empresa, lista); }
    if (!c.chaves.some(k => k.chave === ch.chave)) c.chaves.push(ch);
    c.obs.push(o);
  }
  const candidatos = [];
  for (const lista of porEmpresa.values()) for (const c of lista) candidatos.push(resumir(c));
  return candidatos;
}

const nomeExibicao = o => o.fonte === 'openrouter' && o.nome.includes(':') ? o.nome.split(':').slice(1).join(':').trim() : o.nome;

function resumir(c) {
  const por = f => c.obs.filter(o => o.fonte === f);
  const pl = por('planilha'), aa = por('aa'), or = por('openrouter'), hf = por('hf');
  const escolhido = [...c.obs].sort((a, b) => PRIORIDADE_NOME[a.fonte] - PRIORIDADE_NOME[b.fonte])[0];
  /* Data do lançamento: a mais antiga entre planilha, OpenRouter e AA (a AA
     costuma datar depois, mas às vezes antes do OpenRouter: Gemini 4 Carbon).
     Só com o Hugging Face, a data fica marcada como aproximada: o HF data a
     CRIAÇÃO do repositório (o do Ergo foi criado privado meses antes). */
  const datasFortes = [...pl, ...or, ...aa].map(o => o.data).sort();
  const data = datasFortes[0] || hf.map(o => o.data).sort()[0];
  const dataAproximada = !datasFortes.length;
  const datas = Object.fromEntries(['planilha', 'openrouter', 'hf', 'aa'].map(f => [f, por(f).map(o => o.data).sort()[0] || null]));
  const comNota = aa.filter(o => o.extras.nota != null).sort((a, b) => b.extras.nota - a.extras.nota)[0];
  const orM = or[0]?.extras || {};
  const urls = [...new Set(c.obs.map(o => o.url).filter(u => u && !/artificialanalysis\.ai\/models$/.test(u)))];
  return {
    empresa: c.empresa,
    chaves: c.chaves,
    nome: nomeExibicao(escolhido),
    data,
    data_aproximada: dataAproximada,
    datas,
    fontes: [...new Set(c.obs.map(o => o.fonte))],
    situacao: pl.find(o => o.extras.situacao === 'publicado') ? 'na planilha' : pl.length ? 'pendente na fila' : 'novo',
    status_planilha: pl.find(o => o.extras.situacao === 'publicado')?.extras.status || '',
    autores: [...new Set([...or, ...hf].map(o => o.autor))],
    or_id: or[0]?.extras.id || '',
    hf_ids: [...new Set([...hf.flatMap(o => o.extras.repos || []), ...(orM.hf_id ? [orM.hf_id] : [])])],
    curtidas: Math.max(0, ...hf.map(o => o.extras.curtidas || 0)),
    nota: comNota?.extras.nota ?? null,
    nota_relativa: comNota?.extras.nota_relativa ?? null,
    saida: orM.saida || [],
    entrada: orM.entrada || [],
    descricao: orM.descricao || '',
    preco: orM.preco_entrada_mtok != null ? { entrada: orM.preco_entrada_mtok, saida: orM.preco_saida_mtok } : null,
    tarefa_hf: hf[0]?.extras.tarefa || '',
    urls,
    /* Linhas de Pendentes deste lançamento, como estão na planilha (a chave
       do Apps Script é data|empresa|modelo). `radar_id` vazio = linha de
       outra origem (PWA, agente antigo). */
    pendentes: pl.filter(o => o.extras.situacao === 'pendente').map(o => ({ data: o.data, empresa: o.autor, modelo: o.nome, radar_id: o.extras.radar_id || '' })),
  };
}

/* Novidade em relação a tudo que a empresa lançou ANTES (todas as fontes). */
export function marcarNovidade(candidatos) {
  const porEmpresa = new Map();
  for (const c of candidatos) { const l = porEmpresa.get(c.empresa) || []; l.push(c); porEmpresa.set(c.empresa, l); }
  for (const lista of porEmpresa.values()) {
    lista.sort((a, b) => a.data.localeCompare(b.data));
    for (const c of lista) c.novidade = novidadeContra(c, lista);
    /* Irmãos do mesmo dia com a mesma base e versão ("MiMo-V2.6-Flash" e
       "-Pro", "GPT-6.2 Astra" e "Astra Pro") são um anúncio só: o de sufixo
       mais curto leva a novidade, os outros são variantes. Assim o resultado
       não depende da ordem em que as fontes chegaram. */
    const grupos = new Map();
    for (const c of lista) {
      const e = estrutura(c.nome, c.empresa);
      const k = `${c.data}|${e.base}|${e.versao.join('.')}`;
      (grupos.get(k) || grupos.set(k, []).get(k)).push({ c, e });
    }
    for (const g of grupos.values()) {
      if (g.length < 2) continue;
      g.sort((x, y) => x.e.sufixo.length - y.e.sufixo.length || x.c.nome.localeCompare(y.c.nome));
      for (const { c } of g.slice(1)) if (c.novidade !== 'repeticao') c.novidade = 'variante';
    }
  }
}

/* Novidade contra o que a empresa lançou ANTES desta data. */
export function novidadeContra(c, historico) {
  return novidade(c, historico.filter(h => h !== c && h.empresa === c.empresa && h.data < c.data));
}

/* `agoraMs`: instante da rodada. A maturação conta 72 h desde a primeira vez
   que o radar viu o lançamento (`primeira_vista`, do estado), não desde a
   meia-noite da data. */
export function avaliar(c, cfg, agoraMs = Date.now()) {
  const L = LIMIARES;
  const rastreada = cfg.temIdentidade(c.empresa);
  const hn = c.hn?.pontos || 0, rel = c.nota_relativa, curt = c.curtidas;
  const nova = c.novidade === 'familia_nova' || c.novidade === 'geracao_nova';
  const motivos = [];
  if (hn >= L.hnRegistro) motivos.push(`${hn} pontos no Hacker News`);
  if (rel != null) motivos.push(`nota ${c.nota} na AA (${Math.round(rel * 100)}% do melhor modelo da época)`);
  if (curt >= L.curtidasRegistro) motivos.push(`${curt} curtidas no Hugging Face`);
  motivos.push({ familia_nova: 'família nova', geracao_nova: 'geração nova', versao: 'nova versão', variante: 'variante de modelo existente', repeticao: 'repete um lançamento já visto' }[c.novidade] || c.novidade);
  motivos.push(rastreada ? 'empresa acompanhada pela régua' : 'empresa nova na régua');

  let nivel = 'ignorar';
  /* Só no Hugging Face (sem API no OpenRouter nem nota na AA): grandes
     laboratórios publicam muito repositório de pesquisa (TimesFM, CellGemma,
     robótica). Ali o sinal exigido é maior. */
  const soHf = c.fontes.every(f => f === 'hf');
  const sinalMinimo = hn >= L.hnVersao || (rel ?? 0) >= 0.6 || curt >= (soHf ? L.curtidasDestaque : 300);
  const tetoTranscricao = c.tarefa_hf === 'automatic-speech-recognition';
  if (c.novidade === 'repeticao' && c.situacao === 'novo') nivel = 'ignorar';
  else if (hn >= L.hnMarco || (rel ?? 0) >= L.relMarco || (!soHf && rastreada && nova && (hn >= L.hnDestaque || (rel ?? 0) >= L.relDestaque))) nivel = 'marco_sugerido';
  else if (hn >= L.hnDestaque || (rel ?? 0) >= L.relDestaque || curt >= L.curtidasDestaque
    || (rastreada && nova && sinalMinimo)
    || (rastreada && c.novidade === 'versao' && (hn >= L.hnVersao || (rel ?? 0) >= L.relVersao))) nivel = 'destaque';
  else if (hn >= L.hnRegistro || (rel ?? 0) >= L.relRegistro || curt >= L.curtidasRegistro
    || (rastreada && (c.fontes.includes('openrouter') || c.fontes.includes('aa') || curt >= L.curtidasHfSo))) nivel = 'registro';
  if (tetoTranscricao && nivel !== 'ignorar') { nivel = 'registro'; motivos.push('transcrição de fala: no máximo registro'); }
  /* Só o Hacker News viu (nenhum catálogo): no máximo destaque, salvo
     repercussão muito alta. A ficha da IA ainda confere se é lançamento. */
  /* A planilha não conta como catálogo aqui: um item que o próprio radar pôs
     em Pendentes não pode subir de nível por estar em Pendentes. */
  const catalogos = c.fontes.filter(f => f !== 'hn' && f !== 'planilha');
  if (!catalogos.length && nivel === 'marco_sugerido' && hn < L.hnMarco && c.situacao !== 'na planilha') { nivel = 'destaque'; motivos.push('sem catálogo (OpenRouter, AA ou HF): no máximo destaque'); }
  if (c.data_aproximada) motivos.push('data aproximada (criação do repositório no HF)');

  const desde = c.primeira_vista ? Date.parse(c.primeira_vista) : Date.parse(`${c.data}T00:00:00Z`);
  const idadeH = (agoraMs - desde) / 3600e3;
  return { nivel, motivos, rastreada, maturando: idadeH < L.diasMaturacao * 24 && nivel !== 'marco_sugerido' };
}

/* Trilha própria por atividade: 3 famílias distintas em pelo menos 2
   trimestres nos últimos 24 meses, ou 1 marco no período. */
export function trilhas(itens, hoje) {
  const limite = new Date(Date.parse(hoje) - 730 * 864e5).toISOString().slice(0, 10);
  const porEmpresa = new Map();
  for (const it of itens) {
    if (it.data < limite) continue;
    const e = porEmpresa.get(it.empresa) || { familias: new Set(), trimestres: new Set(), marcos: 0, itens: 0 };
    const s = estrutura(it.nome, it.empresa);
    e.familias.add(`${s.base} ${s.versao[0] ?? ''}`);
    e.trimestres.add(trimestre(it.data));
    if (it.marco) e.marcos++;
    e.itens++;
    porEmpresa.set(it.empresa, e);
  }
  return [...porEmpresa.entries()].map(([empresa, e]) => ({
    empresa, familias: e.familias.size, trimestres: e.trimestres.size, marcos: e.marcos, itens: e.itens,
    trilha: (e.familias.size >= 3 && e.trimestres.size >= 2) || e.marcos >= 1,
  }));
}
