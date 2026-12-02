/* Etapa de IA, chamada só quando há algo novo e relevante.

   A IA não pesquisa na web: o código baixa os textos (descrição do
   OpenRouter, ficha do Hugging Face, página citada no Hacker News, site da
   empresa) e a IA só lê, classifica e escreve. A fonte oficial que ela
   indicar precisa ser uma das URLs fornecidas — senão a resposta é recusada.
   Assim um modelo pequeno dá conta, e a alucinação de fonte fica impossível.

   Backends (RADAR_IA):
     claude  — `claude -p` local, sem ferramentas (uso manual no PC);
     openai  — qualquer API compatível (GitHub Models, OpenRouter, Ollama
               Cloud): RADAR_IA_URL, RADAR_IA_CHAVE, RADAR_IA_MODELO.
               É o que o workflow usa: GitHub Models com o GITHUB_TOKEN,
               sem custo e sem gastar a assinatura Claude. */
import { spawnSync } from 'node:child_process';
import { buscar, textoDeHtml } from './util.mjs';

const BACKEND = process.env.RADAR_IA || 'claude';

/* Orçamento de chamadas por rodada (triagem + fichas). Esgotado, a chamada
   falha e o item espera a próxima rodada: nada é marcado como feito. */
export const orcamento = { restante: Infinity, usadas: 0 };
export class OrcamentoEsgotado extends Error {}

async function perguntar(prompt) {
  if (orcamento.restante <= 0) throw new OrcamentoEsgotado('orçamento de IA da rodada esgotado');
  orcamento.restante--; orcamento.usadas++;
  if (BACKEND === 'openai') {
    const res = await fetch(`${process.env.RADAR_IA_URL.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.RADAR_IA_CHAVE}` },
      body: JSON.stringify({ model: process.env.RADAR_IA_MODELO, messages: [{ role: 'user', content: prompt }], temperature: 0 }),
      signal: AbortSignal.timeout(300_000),
    });
    if (!res.ok) {
      const corpo = (await res.text().catch(() => '')).replace(/\s+/g, ' ').slice(0, 200);
      /* Limite de taxa (429), credencial sem permissão (401/403) ou serviço
         fora (5xx) não são culpa do item: a rodada para de chamar a IA e o
         item espera a próxima, sem gastar uma das duas tentativas da ficha. */
      if (res.status === 429 || res.status === 401 || res.status === 403 || res.status >= 500) {
        orcamento.restante = 0;
        throw new OrcamentoEsgotado(`backend de IA indisponível (HTTP ${res.status}) ${corpo}`.trim());
      }
      throw new Error(`backend de IA: HTTP ${res.status} ${corpo}`.trim());
    }
    const j = await res.json();
    return j.choices?.[0]?.message?.content || '';
  }
  const r = spawnSync('claude', ['-p', '--model', process.env.RADAR_IA_MODELO || 'haiku', '--tools', '', '--safe-mode',
    '--no-session-persistence', '--output-format', 'json'], { input: prompt, encoding: 'utf8', timeout: 300_000, maxBuffer: 20e6 });
  if (r.status !== 0) throw new Error(`claude saiu com ${r.status}: ${(r.stderr || '').slice(0, 300)}`);
  const j = JSON.parse(r.stdout);
  if (j.is_error) throw new Error(`claude: ${j.result}`);
  return j.result || '';
}

function extrairJson(texto) {
  const m = texto.match(/```(?:json)?\s*([\s\S]*?)```/);
  const bruto = m ? m[1] : texto.slice(texto.search(/[[{]/));
  return JSON.parse(bruto);
}

// ─── 1. Triagem de sinais do HN que não casaram com nenhum lançamento ───
export async function triarSinais(sinais, conhecidas) {
  if (!sinais.length) return [];
  const lista = sinais.map(s => `${s.id} | ${s.data} | ${s.pontos} pts | ${s.titulo} | ${s.url}`).join('\n');
  const prompt = `Você classifica postagens do Hacker News para uma linha do tempo acadêmica de lançamentos de IA generativa.
Responda SÓ com um array JSON. Um objeto por postagem que anuncia o LANÇAMENTO PÚBLICO (disponível para uso: API, aplicativo, download de pesos ou ferramenta instalável) de:
- um modelo de IA generativa (texto, código, imagem, vídeo, voz, música, multimodal), ou
- uma ferramenta/produto de IA generativa marcante (agente de programação, IDE com IA, assistente, navegador com IA).
NÃO é lançamento (não inclua): opinião, análise, notícia de negócios, processos, rumor, pesquisa sem modelo disponível, tutorial, benchmark, demonstração de terceiros, atualização menor; mudança de preço ou de limites; disponibilidade ampliada de algo já lançado antes; parceria ou integração entre empresas; API de hospedagem/inferência de terceiros; recurso novo dentro de produto existente; framework ou biblioteca de inferência.
Use como "empresa" quem DESENVOLVEU o modelo ou a ferramenta.
Se o título nomeia vários modelos, gere um objeto por modelo, com o nome exato de cada um. Se só nomeia a família ("GPT-6"), use o nome da família.
Formato: [{"id":"...","tipo":"modelo"|"ferramenta","empresa":"...","nome":"nome oficial do modelo ou produto","eh_lancamento":true}]
Empresas já conhecidas (use esta grafia quando for o caso): ${conhecidas.join(', ')}.
Se nenhuma postagem for lançamento, responda [].

Postagens (id | data | pontos | título | url):
${lista}`;
  const resp = extrairJson(await perguntar(prompt));
  const ids = new Set(sinais.map(s => s.id));
  return (Array.isArray(resp) ? resp : []).filter(r => r?.eh_lancamento && ids.has(String(r.id)));
}

// ─── 2. Ficha de um lançamento ───
async function dossie(c, extra = {}) {
  const partes = [];
  const urls = new Set();
  if (c.descricao) partes.push(`[Descrição no OpenRouter — https://openrouter.ai/${c.or_id}]\n${c.descricao}`), urls.add(`https://openrouter.ai/${c.or_id}`);
  for (const id of c.hf_ids.slice(0, 2)) {
    const readme = await buscar(`https://huggingface.co/${id}/raw/main/README.md`, { ttlH: 24, tipo: 'txt' });
    if (readme) { partes.push(`[Ficha no Hugging Face — https://huggingface.co/${id}]\n${readme.replace(/^---[\s\S]*?---/, '').slice(0, 4000)}`); urls.add(`https://huggingface.co/${id}`); }
  }
  const paginas = [c.hn?.url, ...(extra.paginas || [])].filter(u => u && !/news\.ycombinator\.com|huggingface\.co|openrouter\.ai/.test(u));
  for (const u of [...new Set(paginas)].slice(0, 2)) {
    const html = await buscar(u, { ttlH: 24, tipo: 'txt' });
    const txt = textoDeHtml(html, 5000);
    if (txt.length > 300) { partes.push(`[Página — ${u}]\n${txt}`); urls.add(u); }
  }
  if (c.nota != null) partes.push(`[Artificial Analysis] índice de inteligência ${c.nota}, ${Math.round(c.nota_relativa * 100)}% do melhor modelo dos 180 dias anteriores.`);
  /* O plano gratuito do GitHub Models aceita ~8 mil tokens de entrada por
     chamada: o material é cortado num teto em caracteres (RADAR_IA_MAX_CHARS). */
  return { texto: partes.join('\n\n').slice(0, Number(process.env.RADAR_IA_MAX_CHARS) || 60_000), urls: [...urls] };
}

export async function ficha(c, extra = {}) {
  const d = await dossie(c, extra);
  if (!d.texto) return { erro: 'sem material para ler' };
  const prompt = `Você prepara a ficha de um lançamento para uma linha do tempo acadêmica (UFG) de IA generativa.
Use SOMENTE o material abaixo. Não use conhecimento próprio sobre o modelo. Se o material não sustentar um campo, deixe vazio ou "desconhecido".
Responda SÓ com um objeto JSON:
{
 "eh_lancamento_publico": true|false,        // disponível para uso (API, app, pesos ou ferramenta), não só anúncio
 "data_lancamento": "AAAA-MM-DD" ou "",      // só se o material disser
 "tipo": "modelo"|"ferramenta",
 "modalidades_saida": ["texto"|"codigo"|"imagem"|"video"|"voz"|"musica"|"3d"|"acao_robotica"],
 "pesos_abertos": "sim"|"nao"|"desconhecido",
 "impacto": "1 a 2 frases em português do Brasil, factuais, sem adjetivos promocionais, dizendo o que o modelo é e o que traz de novo, com números só se estiverem no material",
 "fonte_oficial": "uma das URLs do material, de preferência da própria empresa",
 "empresa_pais": "país da sede da empresa, em português, só se o material disser",
 "confianca": 0.0 a 1.0
}

Lançamento: ${c.nome} (${c.empresa}), visto pela primeira vez em ${c.data}.

Material:
${d.texto}`;
  let r;
  try { r = extrairJson(await perguntar(prompt)); } catch (e) { if (e instanceof OrcamentoEsgotado) throw e; return { erro: e.message }; }
  if (r.fonte_oficial && !d.urls.includes(r.fonte_oficial)) { r.alerta = `fonte fora do material (${r.fonte_oficial}) — descartada`; r.fonte_oficial = ''; }
  return r;
}
