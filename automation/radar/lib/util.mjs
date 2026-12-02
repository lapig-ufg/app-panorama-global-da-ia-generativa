/* Utilidades do radar: busca com cache em disco, limite de concorrência,
   datas e tokens. Sem dependências (Node 22+). */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RADAR_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
export const ROOT = join(RADAR_DIR, '..', '..');
const CACHE_DIR = process.env.RADAR_CACHE_DIR || join(RADAR_DIR, '_cache');

const UA = 'panorama-radar/0.1 (+https://lapig-ufg.github.io/app-panorama-global-da-ia-generativa/)';

/* Busca com cache em disco. `ttlH` em horas; 0 desliga o cache. Um erro de rede
   não derruba o radar: quem chama decide o que fazer com `null`. */
export async function buscar(url, { ttlH = 6, tipo = 'json', headers = {}, tentativas = 3 } = {}) {
  const chave = createHash('sha1').update(url).digest('hex');
  const arquivo = join(CACHE_DIR, `${chave}.${tipo === 'json' ? 'json' : 'txt'}`);
  if (ttlH > 0 && existsSync(arquivo) && (Date.now() - statSync(arquivo).mtimeMs) < ttlH * 3600e3) {
    const txt = readFileSync(arquivo, 'utf8');
    try { return tipo === 'json' ? JSON.parse(txt) : txt; } catch { /* cache corrompido: busca de novo */ }
  }
  let ultimoErro;
  for (let i = 0; i < tentativas; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA, ...headers }, signal: AbortSignal.timeout(30_000), redirect: 'follow' });
      if (res.status === 404) return null;
      if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      if (!res.ok) return null;
      const txt = await res.text();
      const valor = tipo === 'json' ? JSON.parse(txt) : txt; // JSON inválido não entra no cache
      if (ttlH > 0) { mkdirSync(CACHE_DIR, { recursive: true }); writeFileSync(arquivo, txt); }
      return valor;
    } catch (e) {
      ultimoErro = e;
      await new Promise(r => setTimeout(r, 800 * (i + 1)));
    }
  }
  console.warn(`[radar] falhou ${url}: ${ultimoErro?.message}`);
  return null;
}

/* map com no máximo `n` tarefas simultâneas, preservando a ordem. */
export async function mapLimit(lista, n, fn) {
  const out = new Array(lista.length);
  let i = 0;
  const trabalhador = async () => { while (i < lista.length) { const k = i++; out[k] = await fn(lista[k], k); } };
  await Promise.all(Array.from({ length: Math.min(n, lista.length) }, trabalhador));
  return out;
}

export const isoDia = d => new Date(d).toISOString().slice(0, 10);
export const msDia = iso => Date.parse(`${iso}T00:00:00Z`);
export const diasEntre = (a, b) => Math.round((msDia(b) - msDia(a)) / 86_400_000);
export const trimestre = iso => `${iso.slice(0, 4)}T${Math.floor((+iso.slice(5, 7) - 1) / 3) + 1}`;

/* Tokens comparáveis: minúsculas, sem acento, `+` vira palavra, letras e
   números separados ("Qwen4" → qwen, 4). */
export function tokens(s) {
  return String(s ?? '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/\+/g, ' plus ').match(/[a-z]+|\d+/g) || [];
}

export function textoDeHtml(html, max = 6000) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"').replace(/\s+/g, ' ').trim().slice(0, max);
}
