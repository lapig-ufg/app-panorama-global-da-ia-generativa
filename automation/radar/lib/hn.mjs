/* Repercussão no Hacker News (API pública do Algolia, histórico desde 2007).

   Mede "está dando o que falar": a postagem de maior pontuação que cita o
   modelo, de 3 dias antes a 10 dias depois da data. Tem viés conhecido
   (comunidade de língua inglesa, gosta de pesos abertos e de ferramentas de
   programação; quase não fala de laboratórios chineses, de imagem ou de voz).
   Por isso é um sinal entre outros, nunca o único. */
import { buscar, msDia } from './util.mjs';
import { limparNome, tituloCita } from './nomes.mjs';

const API = 'https://hn.algolia.com/api/v1/search';

const chaveUrl = u => { try { const x = new URL(u); return (x.hostname.replace(/^www\./, '') + x.pathname.replace(/\/$/, '')).toLowerCase(); } catch { return ''; } };

async function historias(consulta, desdeS, ateS, minPontos = 0) {
  const filtros = [`created_at_i>${desdeS}`, `created_at_i<${ateS}`];
  if (minPontos) filtros.push(`points>=${minPontos}`);
  const url = `${API}?query=${encodeURIComponent(consulta)}&tags=story&numericFilters=${filtros.join(',')}&hitsPerPage=50`;
  const json = await buscar(url, { ttlH: ateS * 1000 < Date.now() - 20 * 864e5 ? 24 * 30 : 3 });
  return json?.hits || [];
}

/* Para um lançamento: { pontos, comentarios, titulo, url, hn } da maior postagem. */
export async function repercussao({ nome, empresa, data, urls = [] }) {
  const t = msDia(data) / 1000;
  const desde = t - 3 * 86400, ate = t + 10 * 86400;
  const limpo = limparNome(nome, empresa).join(' ');
  const consultas = [...new Set([limpo, `${empresa} ${limpo}`].filter(Boolean))];
  const vistos = new Map();
  for (const q of consultas) for (const h of await historias(q, desde, ate)) vistos.set(h.objectID, h);
  const alvoUrls = new Set(urls.map(chaveUrl).filter(Boolean));
  let melhor = null;
  for (const h of vistos.values()) {
    const cita = tituloCita(h.title, nome, empresa) || (h.url && alvoUrls.has(chaveUrl(h.url)));
    if (cita && (h.points || 0) > (melhor?.points || 0)) melhor = h;
  }
  if (!melhor) return { pontos: 0 };
  return {
    pontos: melhor.points || 0,
    comentarios: melhor.num_comments || 0,
    titulo: melhor.title,
    url: melhor.url || '',
    hn: `https://news.ycombinator.com/item?id=${melhor.objectID}`,
    id: melhor.objectID,
  };
}

/* Varredura: postagens fortes sobre IA no período. As que não casarem com
   nenhum lançamento conhecido viram "sinais" para a IA triar (é por aqui que
   entram ferramentas como Claude Code e Antigravity, que nenhum catálogo de
   modelos lista). */
const TERMOS = ['AI', 'LLM', 'model', 'open weights', 'agent', 'coding agent', 'GPT', 'Claude', 'Gemini', 'Qwen', 'DeepSeek', 'Llama', 'image generation', 'video generation', 'voice'];

export async function varredura({ desde, ate, minPontos = 300 }) {
  const d = msDia(desde) / 1000, a = msDia(ate) / 1000 + 86400;
  const vistos = new Map();
  /* A API devolve no máximo 50 por consulta: fatiamos por semana. */
  for (let ini = d; ini < a; ini += 7 * 86400) {
    for (const termo of TERMOS) for (const h of await historias(termo, ini, Math.min(a, ini + 7 * 86400), minPontos)) vistos.set(h.objectID, h);
  }
  return [...vistos.values()]
    .map(h => ({ id: h.objectID, titulo: h.title, url: h.url || '', pontos: h.points || 0, data: h.created_at.slice(0, 10), hn: `https://news.ycombinator.com/item?id=${h.objectID}` }))
    .sort((x, y) => y.pontos - x.pontos);
}
