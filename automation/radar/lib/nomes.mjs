/* Identidade de modelos e empresas vindos de fontes diferentes.

   Cada fonte grafa do seu jeito: OpenRouter diz "Z.ai: GLM 5.4" e
   `amazon/ergo-1.0`, a AA diz "Amazon Ergo", o Hugging Face diz
   `Amazon-FMR/Ergo`, a planilha diz "GLM-5.4". Aqui fica a regra única que
   decide se dois nomes são o mesmo lançamento e se um lançamento é família
   nova, geração nova, versão ou variante. */
import { tokens } from './util.mjs';

/* Palavras que mudam a configuração, não o modelo (ver policy.md: variante de
   esforço não é modelo novo). "max", "mini", "pro", "flash" NÃO entram: são
   modelos distintos. */
const RUIDO = new Set(['preview', 'latest', 'thinking', 'instruct', 'chat', 'reasoning', 'nonreasoning',
  'exp', 'experimental', 'beta', 'free', 'it', 'hf', 'gguf', 'fp', 'bf', 'awq', 'gptq', 'mlx', 'base', 'release']);

/* Sufixos de empresa que não identificam nada ("Thinking Machines Lab" e
   "Thinking Machines" são a mesma empresa). */
const SUFIXO_EMPRESA = new Set(['ai', 'lab', 'labs', 'inc', 'ltd', 'technologies', 'technology', 'research', 'co', 'corp', 'org', 'group', 'seed', 'fmr']);

export function chaveEmpresa(nome) {
  const t = tokens(nome);
  while (t.length > 1 && SUFIXO_EMPRESA.has(t[t.length - 1])) t.pop();
  return t.join(' ');
}

/* Tira o que não é nome: parênteses ("(max)", "(Preview)"), prefixo
   "Empresa: " do OpenRouter, tamanhos (32B, A3B, 8x7B) e a própria empresa no
   começo ("Amazon Ergo" → "Ergo"). */
export function limparNome(nome, empresa = '', { tamanhos = true } = {}) {
  let s = String(nome ?? '');
  s = s.replace(/\([^)]*\)/g, ' ');
  /* Só o prefixo "Empresa: " (com espaço) do OpenRouter; "Mi:dm" é nome. */
  s = s.replace(/^[^:]{1,40}:\s+/, '');
  s = s.replace(/\b(bf|fp|int|nvfp|mxfp|w\d*a)\d+\b/gi, ' ');
  if (tamanhos) s = s.replace(/\b\d+(\.\d+)?x\d+(\.\d+)?[bmt]\b/gi, ' ').replace(/\b[ae]?\d+(\.\d+)?[bmkt]\b/gi, ' ');
  let t = tokens(s);
  const emp = tokens(chaveEmpresa(empresa));
  if (emp.length && t.length > emp.length && emp.every((x, i) => t[i] === x)) t = t.slice(emp.length);
  return t.filter(x => !RUIDO.has(x) && x !== 'v');
}

/* Duas chaves por nome:
   - `chave`: o nome inteiro, com tamanho ("Gemma 4 12B" ≠ "Gemma 4");
   - `base`: sem tamanho nem instantâneo datado ("-0731", "2605"), para
     casar grafias da mesma estreia ("Qwen3.8-Flash-Next-80B-A3B-Instruct" no
     HF e "Qwen3.8 Flash Next" no OpenRouter). Casar só pela base exige datas
     próximas (ver avaliacao.mjs). */
export function chaveModelo(nome, empresa = '', aliases = {}) {
  const k = limparNome(nome, empresa, { tamanhos: false }).join('');
  const base = limparNome(nome, empresa).filter(x => !/^\d{4}$/.test(x)).join('');
  return { chave: aliases[k] || k, base: aliases[base] || base };
}

/* 'exato' (mesmo nome), 'parecido' (mesma base, ou só "1.0"/"v1" a mais:
   "ergo-1.0" = "Ergo") ou false. */
const resto = (a, b) => a.startsWith(b) ? a.slice(b.length) : null;
export function mesmoModelo(a, b) {
  if (!a.chave || !b.chave) return false;
  if (a.chave === b.chave) return 'exato';
  if (a.base && a.base === b.base) return 'parecido';
  for (const [x, y] of [[a.base, b.base], [b.base, a.base]]) {
    const r = resto(x, y);
    if (r !== null && y.length >= 3 && /^(10|1|1point0)$/.test(r)) return 'parecido';
  }
  return false;
}

/* Estrutura para decidir o tipo de novidade: base (letras antes do primeiro
   número), versão (números) e sufixo (o resto: Flash, Mini, Astra...). */
export function estrutura(nome, empresa = '') {
  const t = limparNome(nome, empresa).filter(x => !/^\d{4}$/.test(x));
  const base = [], versao = [], sufixo = [];
  let fase = 0;
  for (const x of t) {
    const num = /^\d+$/.test(x);
    if (fase === 0 && !num) base.push(x);
    else if (fase <= 1 && num) { fase = 1; versao.push(+x); }
    else { fase = 2; sufixo.push(x); }
  }
  if (!base.length && sufixo.length) base.push(sufixo.shift());
  return { base: base.join(' '), versao, sufixo: sufixo.join(' ') };
}

const cmpVersao = (a, b) => {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] ?? 0) - (b[i] ?? 0);
    if (d) return d;
  }
  return 0;
};

/* Compara um lançamento com o histórico da empresa (itens anteriores).
   Devolve 'familia_nova' | 'geracao_nova' | 'versao' | 'variante' | 'repeticao'. */
export function novidade(item, historico) {
  const e = estrutura(item.nome, item.empresa);
  const mesmaBase = historico.map(h => estrutura(h.nome, h.empresa)).filter(h => h.base === e.base);
  if (!mesmaBase.length) return 'familia_nova';
  const maior = mesmaBase.reduce((m, h) => cmpVersao(h.versao, m.versao) > 0 ? h : m, mesmaBase[0]);
  const major = v => v.length ? v[0] : 1;
  if (major(e.versao) > major(maior.versao)) return 'geracao_nova';
  if (cmpVersao(e.versao, maior.versao) > 0) return 'versao';
  if (mesmaBase.some(h => cmpVersao(h.versao, e.versao) === 0 && h.sufixo === e.sufixo)) return 'repeticao';
  return 'variante';
}

/* O título de uma postagem fala deste modelo? Todos os tokens do nome
   (sem a empresa) precisam aparecer, em qualquer ordem: "GPT‑6.2 Astra and
   Sol" fala do "GPT-6.2 Sol". */
export function tituloCita(titulo, nome, empresa = '') {
  const alvo = limparNome(nome, empresa);
  if (!alvo.length) return false;
  const t = new Set(tokens(titulo));
  if (!alvo.every(x => t.has(x))) return false;
  /* Nome sem palavra distintiva ("Particle-1" → "1", "Apodex 1.1" → "1 1"):
     o título precisa citar também a empresa. Sem isso, "Anthropic S-1" e
     "1.1.1.1" davam pontos a quem não tinha nada a ver. */
  const distintivo = alvo.some(x => /^[a-z]{3,}$/.test(x));
  return distintivo || tokens(chaveEmpresa(empresa)).every(x => t.has(x));
}
