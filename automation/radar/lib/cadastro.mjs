/* Cadastro automático de empresa nova: logo, cor, país, grupo e site, cada
   dado com a fonte de onde veio. Substitui o "snippet para colar em
   data.js" do publish.mjs: nada aqui exige abrir o repositório.

   Logo, em ordem:
     1. Lobe Icons (MIT): ícones de empresas de IA no formato da régua
        (uma cor, 24×24). É de onde vieram vários logos atuais.
     2. Simple Icons (CC0): marcas em geral, mesmo formato.
     3. Avatar da organização no Hugging Face (imagem, não vetor).
     4. Nada: a régua já desenha a inicial.
   País e site: Wikidata (propriedades P17 e P856), aceitando só entidades
   descritas como empresa/laboratório. */
import { buscar, tokens } from './util.mjs';
import { chaveEmpresa } from './nomes.mjs';

const LOBE = 'https://unpkg.com/@lobehub/icons-static-svg@1.107.0/icons';
const SIMPLE = 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons';

/* Candidatos a nome do ícone. A primeira palavra sozinha só vale para nome
   de uma palavra: "Black Forest Labs" pegava o ícone "black". As iniciais
   cobrem siglas ("bfl"). */
const slugs = (nome, autores = []) => {
  const k = tokens(chaveEmpresa(nome));
  const todos = tokens(nome);
  return [...new Set([
    ...autores.map(a => a.toLowerCase().replace(/[^a-z0-9]/g, '')),
    k.join(''), k.join('-'),
    todos.length >= 3 ? todos.map(t => t[0]).join('') : '',
  ].filter(s => s && s.length >= 3))];
};

/* Conteúdo interno do SVG (paths), no formato de LOGO_PATHS. */
function miolo(svg) {
  if (!svg || !/viewBox="0 0 24 24"/.test(svg)) return '';
  return svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>[\s\S]*?<\/title>/, '').trim();
}

/* Cor: a primeira cor marcante da versão colorida do Lobe Icons. */
function corDoSvg(svg) {
  const cores = (svg || '').match(/#[0-9a-fA-F]{6}\b/g) || [];
  return cores.find(c => !/^#(fff|000|ffffff|000000)$/i.test(c)) || '';
}

/* Cor derivada do nome, quando não há cor da marca. Tons médios para o branco
   do logo continuar legível. Começa na posição que o nome sorteia e pula as
   cores já usadas por outra empresa (`usadas`, em minúsculas): com 8 cores e
   sem esse cuidado, Thinking Machines saiu igual à Liquid AI. */
const PALETA = ['#2f6f9f', '#7a4fb3', '#b0523b', '#3c8a5c', '#a5762b', '#4f5fbf', '#9c3f6e', '#2c7d84',
  '#8a5a2b', '#3f6fb5', '#6b4c9a', '#a3434f', '#2e8b6f', '#7c6a1f', '#5a6f8a', '#b4572a'];
export function corDoNome(nome, usadas = new Set()) {
  let h = 0;
  for (const ch of nome) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  for (let k = 0; k < PALETA.length; k++) {
    const cor = PALETA[(h + k) % PALETA.length];
    if (!usadas.has(cor)) return cor;
  }
  return PALETA[h % PALETA.length];
}

async function logo(nome, autores, orgsHf) {
  for (const s of slugs(nome, autores)) {
    const svg = await buscar(`${LOBE}/${s}.svg`, { ttlH: 24 * 30, tipo: 'txt' });
    const m = miolo(svg);
    if (m) {
      const cor = corDoSvg(await buscar(`${LOBE}/${s}-color.svg`, { ttlH: 24 * 30, tipo: 'txt' }));
      return { path: m, fonte: `Lobe Icons (${s})`, cor, corFonte: cor ? `Lobe Icons (${s}-color)` : '' };
    }
  }
  for (const s of slugs(nome, autores)) {
    const m = miolo(await buscar(`${SIMPLE}/${s}.svg`, { ttlH: 24 * 30, tipo: 'txt' }));
    if (m) return { path: m, fonte: `Simple Icons (${s})` };
  }
  for (const org of orgsHf) {
    const o = await buscar(`https://huggingface.co/api/organizations/${org}/overview`, { ttlH: 24 * 7 });
    if (o?.avatarUrl) return { imagem: o.avatarUrl, fonte: `avatar do Hugging Face (${org})` };
  }
  return { fonte: 'nenhuma (a régua usa a inicial)' };
}

/* Entidade aceita: descrita como empresa de IA; ou empresa em geral cujo
   site oficial seja o mesmo domínio citado nas fontes do lançamento. Sem
   isso, "Celeris" casava com uma empresa de software antiga homônima. */
const DESCRICAO_IA = /artificial intelligence|\bAI\b|machine learning|deep learning|large language/i;
const DESCRICAO_EMPRESA = /technology|software|company|startup|laborator|enterprise|conglomerate|business|services/i;
const DESCRICAO_NAO = /band|album|film|song|novel|musician|village|river|species|painting|episode/i;
const dominio = u => { try { return new URL(u).hostname.replace(/^www\./, '').split('.').slice(-2).join('.'); } catch { return ''; } };

async function wikidata(nome, urls = []) {
  const ua = { headers: { 'Api-User-Agent': 'panorama-radar/0.1' } };
  const dominios = new Set(urls.map(dominio).filter(Boolean));
  for (const termo of [...new Set([nome, chaveEmpresa(nome)])]) {
    const s = await buscar(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(termo)}&language=en&type=item&limit=5&format=json`, { ttlH: 24 * 30, ...ua });
    for (const hit of s?.search || []) {
      const d = hit.description || '';
      if (DESCRICAO_NAO.test(d) || !(DESCRICAO_IA.test(d) || DESCRICAO_EMPRESA.test(d))) continue;
      const e = (await buscar(`https://www.wikidata.org/wiki/Special:EntityData/${hit.id}.json`, { ttlH: 24 * 30, ...ua }))?.entities?.[hit.id];
      const sites = (e?.claims?.P856 || []).map(c => c.mainsnak?.datavalue?.value).filter(Boolean);
      const site = sites.find(u => /\.(com|ai|io)\b/.test(u)) || sites[0] || '';
      if (!DESCRICAO_IA.test(d) && !(site && dominios.has(dominio(site)))) continue;
      return montar(hit, e, site, ua);
    }
  }
  return null;
}

async function montar(hit, e, site, ua) {
  const paisId = e?.claims?.P17?.[0]?.mainsnak?.datavalue?.value?.id || '';
  let pais = '';
  if (paisId) {
    const p = (await buscar(`https://www.wikidata.org/wiki/Special:EntityData/${paisId}.json`, { ttlH: 24 * 90, ...ua }))?.entities?.[paisId];
    pais = p?.labels?.pt?.value || p?.labels?.['pt-br']?.value || p?.labels?.en?.value || '';
  }
  return { id: hit.id, descricao: hit.description, pais, site };
}

/* Ficha de empresa nova. O país e a cor que o site já conhece
   (CREATOR_COUNTRY, BENCH_ONLY_COLORS) têm precedência. */
export async function cadastrarEmpresa(cfg, { nome, autores = [], orgsHf = [], urls = [], usadas = new Set() }) {
  const [l0, w] = await Promise.all([logo(nome, autores, orgsHf), wikidata(nome, urls)]);
  const corSite = cfg.site.BENCH_ONLY_COLORS[nome];
  const l = corSite ? { ...l0, cor: corSite, corFonte: 'data.js (BENCH_ONLY_COLORS)' } : l0;
  const paisSite = cfg.pais(nome);
  const pais = paisSite || w?.pais || '';
  /* A escolha é síncrona depois dos awaits: cadastros em paralelo não
     pegam a mesma cor. */
  const cor = l.cor || corDoNome(nome, usadas);
  usadas.add(cor.toLowerCase());
  return {
    nome,
    origem: 'auto',
    pais,
    pais_fonte: paisSite ? 'data.js (CREATOR_COUNTRY)' : w?.pais ? `Wikidata ${w.id} ("${w.descricao}")` : 'não encontrado: a IA precisa confirmar',
    grupo: pais ? cfg.grupoDoPais(pais) : '',
    site: w?.site || '',
    cor,
    cor_fonte: l.corFonte || 'gerada a partir do nome',
    logo_path: l.path || '',
    logo_imagem: l.imagem || '',
    logo_fonte: l.fonte,
    openrouter: autores,
    hf: orgsHf,
  };
}
