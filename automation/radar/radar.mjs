#!/usr/bin/env node
/* Radar de lançamentos do Panorama.

   Uso:
     node automation/radar/radar.mjs                         # últimos 10 dias, ensaio, sem IA
     node automation/radar/radar.mjs --ia --ia-max 8         # com a etapa de IA (orçamento de 8 chamadas)
     node automation/radar/radar.mjs --ia --escrever         # escreve em Pendentes e no data.js
     node automation/radar/radar.mjs --desde 2026-06-01 --sem-estado   # ensaio histórico

   Opções:
     --desde/--ate AAAA-MM-DD  janela (padrão: 10 dias até hoje)
     --escrever                envia à planilha (ação `radar` do Apps Script) e
                               regenera o bloco de empresas no data.js. Também
                               por RADAR_ESCREVER=true. Exige APPS_SCRIPT_URL e
                               APPS_SCRIPT_TOKEN.
     --inserir-desde AAAA-MM-DD  só insere lançamentos a partir desta data (as
                               anotações em pendentes antigos valem para toda a janela)
     --varredura-desde AAAA-MM-DD  início da varredura do HN (padrão: o mais recente entre --desde e --inserir-desde)
     --sem-estado              não lê nem grava estado.json (ensaios)
     --min-sinal N             pontos mínimos no HN para a varredura (padrão 300)

   Saída em automation/radar/_saida/: candidatos.json, empresas-novas.json,
   relatorio.md, relatorio.html, envio.json e resumo.md. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { RADAR_DIR, isoDia, mapLimit, diasEntre } from './lib/util.mjs';
import { carregarConfig } from './lib/config.mjs';
import { fonteOpenRouter, fonteAA, fonteHF, fontePlanilha } from './lib/fontes.mjs';
import { agrupar, marcarNovidade, novidadeContra, avaliar, trilhas } from './lib/avaliacao.mjs';
import { repercussao, varredura } from './lib/hn.mjs';
import { cadastrarEmpresa } from './lib/cadastro.mjs';
import { triarSinais, ficha, orcamento, OrcamentoEsgotado } from './lib/ia.mjs';
import { mesmoModelo, chaveModelo, tituloCita } from './lib/nomes.mjs';
import { escreverRelatorios } from './lib/relatorio.mjs';
import { carregarEstado, salvarEstado, podar, idDoCandidato, hashLinha } from './lib/estado.mjs';
import { linhaPendente, enviarRadar, registroEmpresa, montarBloco, gravarBloco, subirVersaoDataJs, podePublicarSozinho } from './lib/publicar.mjs';

const args = process.argv.slice(2);
const arg = (n, padrao) => { const i = args.indexOf(`--${n}`); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : padrao; };
const ateArg = arg('ate', '');
const agoraMs = ateArg ? Date.parse(`${ateArg}T23:59:59Z`) : Date.now();
const agoraIso = new Date(agoraMs).toISOString();
const hoje = isoDia(agoraMs);
const desde = arg('desde', isoDia(agoraMs - 10 * 864e5));
const inserirDesde = arg('inserir-desde', desde);
const varreduraDesde = arg('varredura-desde', desde > inserirDesde ? desde : inserirDesde);
const usarIa = Boolean(arg('ia', false));
const minSinal = Number(arg('min-sinal', 300));
const escrever = Boolean(arg('escrever', false)) || process.env.RADAR_ESCREVER === 'true';
const publicarSozinho = process.env.RADAR_PUBLICAR === 'true';
const semEstado = Boolean(arg('sem-estado', false));
if (escrever && semEstado) throw new Error('--escrever exige o estado (tire --sem-estado)');
orcamento.restante = usarIa ? Number(arg('ia-max', 8)) : 0;
const SAIDA = join(RADAR_DIR, '_saida');
mkdirSync(SAIDA, { recursive: true });
const log = (...m) => console.log('[radar]', ...m);

const estado = semEstado ? carregarEstado('__inexistente__') : carregarEstado();
const cfg = carregarConfig({ empresasRadar: estado.empresas });
const estadoNovo = !estado.iniciado_em;
log(`janela ${desde} .. ${hoje} | IA: ${usarIa ? `até ${orcamento.restante} chamadas` : 'não'} | ${escrever ? 'ESCREVE' : 'ensaio'}${semEstado ? ' | sem estado' : estadoNovo ? ' | estado novo' : ''}`);

// 1. Fontes. A planilha falha fechada (lança erro): sem ela o radar não sabe o que já existe.
const [planilha, or, aa] = await Promise.all([fontePlanilha(cfg), fonteOpenRouter(cfg), fonteAA(cfg)]);
const hf = await fonteHF(cfg, { desde: isoDia(Date.parse(desde) - 30 * 864e5), extrasIds: or.observacoes.filter(o => o.data >= desde && o.extras.hf_id).map(o => ({ id: o.extras.hf_id, empresa: o.empresa })) });
const avisos = [or.aviso, aa.aviso].filter(Boolean);
log(`planilha ${planilha.lancamentos.length}+${planilha.pendentes.length} | OpenRouter ${or.observacoes.length} | AA ${aa.observacoes.length} | HF ${hf.observacoes.length} famílias`);

// 2. Candidatos e novidade (contra todo o histórico)
const todos = agrupar([...planilha.lancamentos, ...planilha.pendentes, ...or.observacoes, ...aa.observacoes, ...hf.observacoes], cfg);
marcarNovidade(todos);

/* Janela: a data do lançamento cai nela, ou o radar viu o lançamento agora
   pela primeira vez (o OpenRouter às vezes lista com data antiga) e ele é
   dos últimos 45 dias. No primeiro uso do estado, tudo dos últimos 120 dias
   é registrado como visto, sem entrar na janela. */
const idSe = c => c.chaves.map(ch => estado.ids[`${c.empresa}|${ch.chave}`]).find(Boolean);
const limiteVisto = isoDia(agoraMs - 45 * 864e5);
const naJanela = todos.filter(c => {
  if (c.data >= desde && c.data <= hoje) return true;
  /* Descoberta tardia: entra na janela e pode ir para a fila mesmo com data antiga. */
  /* Continua tardio nas rodadas seguintes enquanto foi visto há até 45 dias e
     bem depois da própria data: se o envio falhar, a próxima rodada tenta de
     novo (o `enviados` impede duplicar). */
  if (semEstado || estadoNovo || c.data > hoje) return false;
  const pv = estado.vistos[idSe(c)];
  /* Nunca visto: vale a data do lançamento (até 45 dias). Já visto: o prazo
     de retomada conta da primeira vista, não da data. */
  if (!pv) return c.data >= limiteVisto ? (c.tardio = true) : false;
  if (pv.slice(0, 10) >= limiteVisto && diasEntre(c.data, pv.slice(0, 10)) > 7 && c.data >= isoDia(agoraMs - 120 * 864e5)) return (c.tardio = true);
  return false;
});
if (!semEstado && estadoNovo) {
  const limiteSemente = isoDia(agoraMs - 120 * 864e5);
  for (const c of todos) if (c.data >= limiteSemente && c.data <= hoje) {
    const id = idDoCandidato(estado, c.empresa, c.chaves);
    estado.vistos[id] ||= `${c.data}T00:00:00.000Z`;
  }
  estado.iniciado_em = agoraIso;
}
for (const c of naJanela) {
  c.id = idDoCandidato(estado, c.empresa, c.chaves);
  estado.vistos[c.id] ||= agoraIso;
  c.primeira_vista = estado.vistos[c.id];
  if (estado.fichas[c.id]) c.ficha = estado.fichas[c.id];
}
log(`${todos.length} candidatos no histórico, ${naJanela.length} na janela`);

// 3. Repercussão no HN
await mapLimit(naJanela, 4, async c => { c.hn = await repercussao({ nome: c.nome, empresa: c.empresa, data: c.data, urls: c.urls }); });

// 4. Avaliação
for (const c of naJanela) Object.assign(c, avaliar(c, cfg, agoraMs));

// 5. Sinais do HN que não casaram com nada (ferramentas, empresas fora dos catálogos)
const sinaisBrutos = await varredura({ desde: varreduraDesde, ate: hoje, minPontos: minSinal });
const idsUsados = new Set(naJanela.map(c => c.hn?.id).filter(Boolean));
const sinais = sinaisBrutos.filter(s => !idsUsados.has(s.id) && !naJanela.some(c => c.nivel !== 'ignorar' && tituloCita(s.titulo, c.nome, c.empresa)));
/* Postagem já triada numa rodada anterior: reaproveita o resultado (com os
   pontos de agora). Só as novas vão à IA. */
const sinaisTriados = [];
const novosSinais = sinais.filter(s => !estado.hn_triados[s.id]);
for (const s of sinais) for (const t of estado.hn_triados[s.id]?.resultado || []) sinaisTriados.push({ ...t, id: s.id });
let triagemPendente = 0;
if (usarIa && novosSinais.length) {
  log(`triando ${novosSinais.length} postagens do HN com a IA`);
  const conhecidas = Object.keys(cfg.site.COMPANY_COLORS);
  for (let i = 0; i < novosSinais.length; i += 60) {
    const lote = novosSinais.slice(i, i + 60);
    try {
      const r = await triarSinais(lote, conhecidas);
      sinaisTriados.push(...r);
      /* Só marca como triada a postagem de um lote que deu certo. */
      for (const s of lote) estado.hn_triados[s.id] = { em: agoraIso, resultado: r.filter(t => String(t.id) === s.id).map(t => ({ tipo: t.tipo, empresa: t.empresa, nome: t.nome })) };
    } catch (e) {
      triagemPendente += lote.length;
      avisos.push(e instanceof OrcamentoEsgotado ? `triagem adiada (${lote.length} postagens): ${e.message}` : `triagem falhou (${lote.length} postagens, tenta de novo na próxima rodada): ${e.message}`);
    }
  }
} else triagemPendente = novosSinais.length;

const resultadosTriagem = [];
const aliases = cfg.site.MODEL_ALIASES;
for (const t of sinaisTriados) {
  const s = sinais.find(x => x.id === String(t.id));
  if (!s) continue;
  const empresa = cfg.empresa(t.empresa);
  const ch = chaveModelo(t.nome, empresa, aliases);
  if (!ch.chave) continue;
  /* Casa com algo já visto: mesmo modelo; ou, até 45 dias antes/depois, a
     família citada pela postagem ("GPT-6" → "GPT-6 Sol"). O prefixo só vale
     para nome com número: "Muse" sozinho não pode casar com "Muse Spark 2". */
  const perto = c => Math.abs(Date.parse(c.data) - Date.parse(s.data)) <= 45 * 864e5;
  const existente = todos.find(c => c.empresa === empresa && mesmoModelo(chaveModelo(c.nome, empresa, aliases), ch))
    || (/\d/.test(ch.chave) && todos.find(c => c.empresa === empresa && perto(c) && ch.chave.length >= 3 && chaveModelo(c.nome, empresa, aliases).chave.startsWith(ch.chave)))
    || resultadosTriagem.find(c => c.empresa === empresa && mesmoModelo(chaveModelo(c.nome, empresa, aliases), ch));
  t.sinal = s;
  if (existente) { t.casou_com = `${existente.empresa} · ${existente.nome} (${existente.situacao})`; continue; }
  const c = {
    empresa, nome: t.nome, data: s.data, datas: { hn: s.data }, fontes: ['hn'], situacao: 'novo', autores: [], or_id: '', hf_ids: [],
    curtidas: 0, nota: null, nota_relativa: null, saida: [], entrada: [], descricao: '', preco: null, urls: [s.url].filter(Boolean),
    hn: { pontos: s.pontos, titulo: s.titulo, url: s.url, hn: s.hn, id: s.id }, tipo_sinal: t.tipo, pendentes: [],
    chaves: [ch],
  };
  c.novidade = novidadeContra(c, todos);
  c.id = idDoCandidato(estado, c.empresa, c.chaves);
  estado.vistos[c.id] ||= agoraIso;
  c.primeira_vista = estado.vistos[c.id];
  if (estado.fichas[c.id]) c.ficha = estado.fichas[c.id];
  Object.assign(c, avaliar(c, cfg, agoraMs));
  naJanela.push(c);
  resultadosTriagem.push(c);
}

// 6. Trilhas: planilha publicada + novos com nível >= registro (só relatório nesta versão)
const itensTrilha = [
  ...planilha.lancamentos.map(o => ({ empresa: o.empresa, nome: o.nome, data: o.data, marco: o.extras.status === 'publicado' })),
  ...naJanela.filter(c => c.situacao === 'novo' && c.nivel !== 'ignorar').map(c => ({ empresa: c.empresa, nome: c.nome, data: c.data, marco: false })),
];
const tabelaTrilhas = trilhas(itensTrilha, hoje).map(t => ({ ...t, tem_identidade: cfg.temIdentidade(t.empresa) }));

// 7. Empresas novas: sem cor no site e com lançamento forte. As já cadastradas pelo radar vêm do estado.
const forte = c => ['marco_sugerido', 'destaque'].includes(c.nivel);
const fortes = new Set(naJanela.filter(forte).map(c => c.empresa));
const semIdentidade = e => e && !cfg.site.COMPANY_COLORS[e] && !cfg.site.BENCH_ONLY_COLORS[e];
const paraCadastrar = [...fortes].filter(e => semIdentidade(e) && !estado.empresas[e]);
// Cores já em uso no site e no estado: empresa nova nunca repete a de outra.
const coresUsadas = new Set([...Object.values(cfg.site.COMPANY_COLORS), ...Object.values(cfg.site.BENCH_ONLY_COLORS),
  ...Object.values(estado.empresas).map(e => e.cor)].filter(Boolean).map(c => String(c).toLowerCase()));
let empresasNovas = await mapLimit(paraCadastrar, 3, async nome => {
  const reg = cfg.registro.empresas[nome] || {};
  const autores = [...new Set([...(reg.openrouter || []), ...naJanela.filter(c => c.empresa === nome).flatMap(c => c.autores)])];
  const orgsHf = [...new Set([...(reg.hf || []), ...naJanela.filter(c => c.empresa === nome).flatMap(c => c.hf_ids.map(id => id.split('/')[0]))])];
  const urls = [...new Set(naJanela.filter(c => c.empresa === nome).flatMap(c => [...c.urls, c.hn?.url].filter(Boolean)))];
  const f = await cadastrarEmpresa(cfg, { nome, autores, orgsHf, urls, usadas: coresUsadas });
  return { ...f, motivo: 'lançamento forte', trilha: tabelaTrilhas.find(x => x.empresa === nome) || null };
});
const empresasConhecidasRadar = Object.values(estado.empresas).filter(e => fortes.has(e.nome));
log(`${empresasNovas.length} empresas novas cadastradas agora (${empresasConhecidasRadar.length} já no estado)`);

// 8. Fichas pela IA: marcos primeiro; depois o lançamento mais forte de cada empresa nova sem país; depois o resto.
const ordemNivel = { marco_sugerido: 0, destaque: 1, registro: 2, ignorar: 3 };
const semPais = new Set(empresasNovas.filter(e => !e.pais).map(e => e.nome));
const peso = c => ordemNivel[c.nivel] * 2 - (semPais.has(c.empresa) ? 1 : 0);
const precisaFicha = c => !c.ficha || (c.ficha.erro && (c.ficha.tentativas || 1) < 2);
const elegiveis = naJanela.filter(c => forte(c) && c.situacao !== 'na planilha' && (c.data >= inserirDesde || c.tardio) && precisaFicha(c))
  .sort((a, b) => peso(a) - peso(b) || (b.hn?.pontos || 0) - (a.hn?.pontos || 0));
let fichasAdiadas = 0;
for (const c of elegiveis) {
  if (!usarIa) { fichasAdiadas++; continue; }
  const site = empresasNovas.find(e => e.nome === c.empresa)?.site || '';
  try {
    const anterior = c.ficha;
    c.ficha = await ficha(c, { paginas: [site].filter(Boolean) });
    if (c.ficha.erro) c.ficha.tentativas = (anterior?.tentativas || 0) + 1;
    if (!/sem material/.test(c.ficha.erro || '')) estado.fichas[c.id] = c.ficha;
  } catch (e) {
    if (!(e instanceof OrcamentoEsgotado)) throw e;
    fichasAdiadas++;
  }
}
if (fichasAdiadas) avisos.push(`${fichasAdiadas} ficha(s) adiada(s) para a próxima rodada (IA: orçamento esgotado ou serviço indisponível)`);
/* A ficha diz que não é lançamento público: se só o HN viu, sai; se uma
   fonte estruturada viu, fica, marcado para o curador conferir. */
for (const c of naJanela) {
  if (c.ficha?.eh_lancamento_publico !== false) continue;
  if (c.fontes.every(f => f === 'hn')) { c.nivel = 'ignorar'; c.motivos.push('a IA não achou lançamento público no material'); }
  else c.motivos.push('conferir: a IA não achou confirmação de lançamento público no material');
}

/* Empresa cujo único lançamento forte a ficha derrubou não é cadastrada. */
empresasNovas = empresasNovas.filter(e => naJanela.some(c => c.empresa === e.nome && forte(c)));

/* País que nem o site nem o Wikidata souberam: vale o que a IA leu no
   material, marcado como tal para o curador conferir. */
for (const e of empresasNovas) {
  if (e.pais) continue;
  const f = naJanela.find(c => c.empresa === e.nome && c.ficha?.empresa_pais && !/desconhec|unknown|não/i.test(c.ficha.empresa_pais));
  if (f) { e.pais = f.ficha.empresa_pais; e.pais_fonte = `IA, a partir de ${f.ficha.fonte_oficial || 'material do lançamento'} — conferir`; e.grupo = cfg.grupoDoPais(e.pais); }
}
const paisRadar = nome => estado.empresas[nome]?.pais || empresasNovas.find(e => e.nome === nome)?.pais || '';
const cfgPais = { ...cfg, pais: nome => cfg.pais(nome) || paisRadar(nome) };

// 9. Destino de cada candidato
/* - lançamento novo, marco sugerido ou destaque → insere em Pendentes;
   - já enviado e ainda pendente, com conteúdo mudado → atualiza a linha;
   - pendente de outra origem (PWA, agente antigo) → anota a sugestão do radar na coluna `radar`;
   - rejeitado na PWA (enviado e fora da planilha) → nada. */
const ops = [];
/* O que justifica mexer de novo numa linha já enviada: nível, impacto ou
   fonte. Os pontos do HN mudando a cada rodada não contam. */
const hashConteudo = (c, linha) => hashLinha({ n: c.nivel, i: linha.impacto, r: linha.referencia });
/* Visto só no HN: só vai para a fila com a ficha confirmando lançamento
   público (sem ficha, espera a próxima rodada). */
const confirmado = c => !c.fontes.every(f => f === 'hn') || c.ficha?.eh_lancamento_publico === true;
let aguardandoFicha = 0;
for (const c of naJanela) {
  let enviado = estado.enviados[c.id];
  if (c.situacao === 'novo' && forte(c) && !enviado && (c.data >= inserirDesde || c.tardio)) {
    if (!confirmado(c)) { aguardandoFicha++; continue; }
    const linha = linhaPendente(c, c.id, cfgPais, empresasNovas);
    const direto = publicarSozinho && podePublicarSozinho(c, cfgPais);
    ops.push({ op: direto ? 'publicar' : 'inserir', ...linha, _hash: hashConteudo(c, linha), _nivel: c.nivel });
    continue;
  }
  if (c.situacao !== 'pendente na fila') continue;
  const linha = linhaPendente(c, c.id, cfgPais, empresasNovas);
  const doRadar = c.pendentes.find(p => p.radar_id === c.id);
  /* A linha está na fila, mas o recibo se perdeu (resposta que não voltou):
     reconstrói o enviado e deixa a atualização acertar o conteúdo. */
  if (doRadar && !enviado) enviado = estado.enviados[c.id] = { em: agoraIso, nivel: c.nivel, hash: '', destino: 'reconstruido' };
  if (doRadar) {
    const h = hashConteudo(c, linha);
    if (enviado && enviado.hash !== h && (forte(c) || ordemNivel[c.nivel] < ordemNivel[enviado.nivel])) ops.push({ op: 'atualizar', ...linha, _hash: h, _nivel: c.nivel });
    continue;
  }
  /* Pendente de outra origem: só a coluna `radar`, uma vez por mudança de texto. */
  const h = hashLinha({ n: c.nivel });
  if (enviado?.hash === h) continue;
  for (const p of c.pendentes.filter(p => !p.radar_id)) ops.push({ op: 'anotar', radar_id: c.id, data: p.data, empresa: p.empresa, modelo: p.modelo, radar: linha.radar, _hash: h, _nivel: c.nivel });
}
if (aguardandoFicha) avisos.push(`${aguardandoFicha} lançamento(s) visto(s) só no HN esperando a ficha da IA para entrar na fila`);
log(`destinos: ${['inserir', 'publicar', 'atualizar', 'anotar'].map(o => `${o} ${ops.filter(x => x.op === o).length}`).join(', ')}`);

// 10. Envio
let recibos = [];
let erroEnvio = null;
if (escrever && ops.length) {
  try {
    const r = await enviarRadar(ops.map(({ _hash, _nivel, ...l }) => l), { url: process.env.APPS_SCRIPT_URL, token: process.env.APPS_SCRIPT_TOKEN });
    /* Um recibo por operação, na mesma ordem: senão nada é dado como feito
       (as linhas gravadas são reconhecidas pelo radar_id na próxima rodada). */
    const rs = r.recibos;
    if (!Array.isArray(rs) || rs.length !== ops.length || rs.some((rc, i) => rc.radar_id !== ops[i].radar_id || rc.op !== ops[i].op)) {
      throw new Error(`recibos não batem com as operações (${Array.isArray(rs) ? rs.length : 'nenhum'} para ${ops.length})`);
    }
    recibos = rs;
    for (const [i, rc] of recibos.entries()) {
      const op = ops[i];
      /* duplicado/ausente também encerram: a linha existe por outro caminho,
         ou o curador já tirou da fila. Recusado volta a tentar. */
      if (['inserido', 'publicado', 'atualizado', 'anotado', 'duplicado', 'ausente'].includes(rc.resultado)) {
        estado.enviados[rc.radar_id] = { em: agoraIso, nivel: op._nivel, hash: op._hash, destino: rc.resultado };
      }
    }
    log(`planilha: ${JSON.stringify(recibos.reduce((m, r) => ({ ...m, [r.resultado]: (m[r.resultado] || 0) + 1 }), {}))}`);
  } catch (e) { erroEnvio = e; avisos.push(`envio à planilha falhou: ${e.message}`); }
}

// 11. Empresas novas com linha escrita → estado → bloco do data.js
const comLinha = new Set([
  ...recibos.map((r, i) => ['inserido', 'publicado'].includes(r.resultado) ? ops[i].empresa : null).filter(Boolean),
  ...naJanela.filter(c => c.pendentes?.some(p => p.radar_id === c.id)).map(c => c.empresa),
]);
for (const e of empresasNovas) {
  if (!escrever || !comLinha.has(e.nome) || estado.empresas[e.nome]) continue;
  const reg = registroEmpresa({ ...e, cadastrada_em: hoje });
  if (reg) estado.empresas[e.nome] = reg;
}
const bloco = montarBloco(estado.empresas, cfg);
let dataJsMudou = false;
if (escrever) { dataJsMudou = gravarBloco(bloco); if (dataJsMudou) subirVersaoDataJs(); }

// 12. Estado e saída
if (!semEstado) { podar(estado, agoraMs); salvarEstado(estado); }
for (const c of naJanela) delete c.chaves;
const resultado = { gerado_em: agoraIso, janela: { desde, ate: hoje }, avisos, ia: { chamadas: orcamento.usadas, triagem_pendente: triagemPendente, fichas_adiadas: fichasAdiadas }, contagens: {
  planilha: planilha.lancamentos.length, pendentes: planilha.pendentes.length, openrouter: or.observacoes.length, aa: aa.observacoes.length, hf: hf.observacoes.length,
  sinais_hn: sinaisBrutos.length, sinais_sem_casamento: sinais.length,
}, candidatos: naJanela.sort((a, b) => b.data.localeCompare(a.data)), sinais_triados: sinaisTriados, sinais_restantes: sinais.filter(s => !estado.hn_triados[s.id]), trilhas: tabelaTrilhas, empresas_novas: empresasNovas };
writeFileSync(join(SAIDA, 'candidatos.json'), JSON.stringify(resultado, null, 1));
writeFileSync(join(SAIDA, 'empresas-novas.json'), JSON.stringify(empresasNovas, null, 1));
writeFileSync(join(SAIDA, 'envio.json'), JSON.stringify({ escrever, ops: ops.map(({ _hash, ...o }) => o), recibos }, null, 1));
writeFileSync(join(SAIDA, 'bloco-empresas.js'), bloco + '\n');
escreverRelatorios(resultado, cfg, SAIDA);

/* Resumo curto para o GitHub (Step Summary) e para o log. */
const linhaOp = o => `| ${o.op} | ${o.data} | ${o.empresa} | ${o.modelo} | ${(o.radar || '').split('\n')[0].slice(0, 140)} | ${recibos.find(r => r.radar_id === o.radar_id)?.resultado || (escrever ? '—' : 'ensaio')} |`;
const resumo = [
  `## Radar ${hoje} (${escrever ? 'escrita' : 'ensaio'})`,
  `Janela ${desde} a ${hoje}; ${naJanela.length} candidatos; IA: ${orcamento.usadas} chamada(s).`,
  ...avisos.map(a => `- ⚠️ ${a}`),
  '',
  ops.length ? '| ação | data | empresa | modelo | radar | resultado |\n|---|---|---|---|---|---|\n' + ops.map(linhaOp).join('\n') : 'Nada a enviar.',
  dataJsMudou ? '\nBloco de empresas do data.js atualizado.' : '',
].join('\n');
writeFileSync(join(SAIDA, 'resumo.md'), resumo + '\n');
log(`pronto: ${join(SAIDA, 'relatorio.md')}`);
if (erroEnvio) { console.error(erroEnvio); process.exit(1); }
