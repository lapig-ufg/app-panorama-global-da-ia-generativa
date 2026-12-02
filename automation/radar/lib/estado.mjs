/* Memória do radar entre rodadas (automation/radar/estado.json, versionado).

   - ids:        chave de modelo ("Empresa|chave") → id estável do lançamento.
                 Um lançamento muda de grafia quando chega uma fonte nova
                 ("Ergo 1.0" no OpenRouter, "Amazon Ergo" na AA); o id fica.
   - vistos:     id → primeira vez que o radar viu o lançamento (ISO). A
                 maturação de 72 h conta daqui.
   - enviados:   id → { em, nivel, hash, destino }. Nunca reenvia; só atualiza
                 a linha em Pendentes se o conteúdo mudou (ficha nova, nível
                 maior). Linha rejeitada na PWA não volta.
   - fichas:     id → ficha da IA. Não paga duas vezes pela mesma leitura.
   - hn_triados: id da postagem → { em, resultado }. Triagem que falhou NÃO
                 entra: a postagem é triada de novo na rodada seguinte.
   - empresas:   empresas cadastradas pelo radar (cor, logo, país), que geram
                 o bloco <radar-empresas> do data.js. */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { RADAR_DIR } from './util.mjs';

export const ARQUIVO_ESTADO = process.env.RADAR_ESTADO || join(RADAR_DIR, 'estado.json');

export function carregarEstado(arquivo = ARQUIVO_ESTADO) {
  const vazio = { versao: 1, iniciado_em: '', ids: {}, vistos: {}, enviados: {}, fichas: {}, hn_triados: {}, empresas: {} };
  if (!existsSync(arquivo)) return vazio;
  /* Estado ilegível derruba a rodada (falha fechada): rodar sem memória
     reenviaria tudo para a planilha. */
  const e = JSON.parse(readFileSync(arquivo, 'utf8'));
  if (e.versao !== 1) throw new Error(`estado.json com versão ${e.versao}, esperada 1`);
  return { ...vazio, ...e };
}

export function salvarEstado(estado, arquivo = ARQUIVO_ESTADO) {
  /* Chaves ordenadas: o diff do commit do workflow fica pequeno e legível. */
  const ordenar = o => Object.fromEntries(Object.keys(o).sort().map(k => [k, o[k]]));
  const saida = { ...estado };
  for (const k of ['ids', 'vistos', 'enviados', 'fichas', 'hn_triados', 'empresas']) saida[k] = ordenar(estado[k] || {});
  writeFileSync(arquivo, JSON.stringify(saida, null, 1) + '\n');
}

/* Esquece o que ficou velho, para o arquivo não crescer sem fim. Ids e
   vistos ficam 400 dias (o catálogo da AA pode datar um modelo meses
   depois); triagens do HN, 60. Enviados e empresas nunca saem. */
export function podar(estado, agoraMs) {
  const antes = dias => new Date(agoraMs - dias * 864e5).toISOString();
  for (const [id, quando] of Object.entries(estado.vistos)) if (quando < antes(400)) { delete estado.vistos[id]; delete estado.fichas[id]; }
  const vivos = new Set(Object.keys(estado.vistos).concat(Object.keys(estado.enviados)));
  for (const [k, id] of Object.entries(estado.ids)) if (!vivos.has(id)) delete estado.ids[k];
  for (const [id, t] of Object.entries(estado.hn_triados)) if (t.em < antes(60)) delete estado.hn_triados[id];
}

/* Id do lançamento: reaproveita o de qualquer grafia já vista; senão cria
   um a partir da primeira. Grava todas as grafias apontando para ele. */
export function idDoCandidato(estado, empresa, chaves) {
  const ks = chaves.map(ch => `${empresa}|${ch.chave}`);
  let id = ks.map(k => estado.ids[k]).find(Boolean);
  if (!id) id = 'rd-' + createHash('sha1').update(ks[0]).digest('hex').slice(0, 10);
  for (const k of ks) estado.ids[k] = id;
  return id;
}

export const hashLinha = linha => createHash('sha1').update(JSON.stringify(linha)).digest('hex').slice(0, 12);
