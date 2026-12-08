import { test } from 'node:test';
import assert from 'node:assert/strict';
import { svgSeguro, podePublicarSozinho, montarBloco, registroEmpresa, textoRadar, categoria, enviarRadar } from './lib/publicar.mjs';
import { avaliar } from './lib/avaliacao.mjs';

test('enviarRadar repete timeout e aceita a segunda resposta', async () => {
  const original = globalThis.fetch;
  let chamadas = 0;
  globalThis.fetch = async () => {
    chamadas++;
    if (chamadas === 1) {
      const e = new Error('The operation was aborted due to timeout');
      e.name = 'TimeoutError';
      throw e;
    }
    return new Response(JSON.stringify({ ok: true, recibos: [] }), {
      status: 200, headers: { 'content-type': 'application/json' },
    });
  };
  try {
    const r = await enviarRadar([], { url: 'https://exemplo', token: 'x', esperaMs: 0 });
    assert.equal(chamadas, 2);
    assert.equal(r.ok, true);
  } finally {
    globalThis.fetch = original;
  }
});

test('enviarRadar não repete recusa lógica do Apps Script', async () => {
  const original = globalThis.fetch;
  let chamadas = 0;
  globalThis.fetch = async () => {
    chamadas++;
    return new Response(JSON.stringify({ ok: false, error: 'sem permissão' }), {
      status: 200, headers: { 'content-type': 'application/json' },
    });
  };
  try {
    await assert.rejects(
      () => enviarRadar([], { url: 'https://exemplo', token: 'x', esperaMs: 0 }),
      /sem permissão/,
    );
    assert.equal(chamadas, 1);
  } finally {
    globalThis.fetch = original;
  }
});

test('svg: só caminhos com caracteres de desenho', () => {
  assert.equal(svgSeguro('<path d="M1 2L3 4z"></path>'), '<path d="M1 2L3 4z"/>');
  assert.equal(svgSeguro('<path fill-rule="evenodd" d="M0 0h1v1z" onload="x()"/>'), '<path fill-rule="evenodd" d="M0 0h1v1z"/>');
  assert.equal(svgSeguro('<path d="M0 0"/><script>alert(1)</script>'), '<path d="M0 0"/>');
  assert.equal(svgSeguro('<path d="javascript:alert(1)"/>'), '');
  assert.equal(svgSeguro('<image href="x.png"/>'), '');
});

const cfg = { pais: n => (n === 'Amazon' ? 'Estados Unidos' : ''), temIdentidade: () => true,
  site: { COMPANY_COLORS: { OpenAI: '#000000' }, BENCH_ONLY_COLORS: { Amazon: '#FF9900' }, LOGO_MAP: { OpenAI: 'OpenAI' }, CREATOR_COUNTRY: { OpenAI: 'Estados Unidos' }, COMPANY_ALIASES: {} } };
const base = () => ({ nivel: 'destaque', maturando: false, fontes: ['openrouter'], data_aproximada: false, empresa: 'Amazon',
  datas: { openrouter: '2026-12-01', aa: '2026-12-20' },
  ficha: { eh_lancamento_publico: true, fonte_oficial: 'https://aboutamazon.com/x', confianca: 0.8, data_lancamento: '2026-12-01' } });
test('publicação direta: todas as travas', () => {
  assert.ok(podePublicarSozinho(base(), cfg), 'AA datando 19 dias depois não conta como conflito');
  for (const mudar of [c => { c.maturando = true; }, c => { c.nivel = 'marco_sugerido'; }, c => { c.fontes = ['hn']; },
    c => { c.data_aproximada = true; }, c => { c.ficha.confianca = 0.5; }, c => { c.ficha.fonte_oficial = 'https://openrouter.ai/amazon/ergo'; },
    c => { c.ficha.eh_lancamento_publico = false; }, c => { c.ficha.data_lancamento = '2026-11-01'; }, c => { c.empresa = 'Sem País'; },
    c => { c.ficha = { erro: 'x' }; }]) {
    const c = base(); mudar(c);
    assert.equal(podePublicarSozinho(c, cfg), false);
  }
});
test('bloco do data.js: só completa, nunca sobrescreve', () => {
  const emp = { Inkling: registroEmpresa({ nome: 'Thinking Machines', cor: '#123456', logo_path: '<path d="M0 0h24v24z"/>', pais: 'Estados Unidos', openrouter: ['thinkingmachines'] }),
    OpenAI: registroEmpresa({ nome: 'OpenAI', cor: '#ffffff', logo_path: '<path d="M0 0z"/>', pais: 'Canadá' }),
    Ruim: registroEmpresa({ nome: '<script>', cor: 'red' }) };
  const b = montarBloco(emp, cfg);
  assert.match(b, /Thinking Machines/);
  assert.doesNotMatch(b, /Canadá|#ffffff|script/);
  const g = { BENCH_ONLY_COLORS: {}, LOGO_PATHS: {}, LOGO_MAP: {}, CREATOR_COUNTRY: {}, COMPANY_ALIASES: {} };
  new Function(...Object.keys(g), b)(...Object.values(g));
  assert.equal(g.BENCH_ONLY_COLORS['Thinking Machines'], '#123456');
  assert.equal(g.LOGO_MAP['Thinking Machines'], 'Thinking Machines');
  assert.equal(g.COMPANY_ALIASES.THINKINGMACHINES, 'Thinking Machines');
});
test('maturação conta desde a primeira vista, não da meia-noite', () => {
  const c = { empresa: 'X', nome: 'Y', fontes: ['openrouter'], novidade: 'familia_nova', curtidas: 0, nota_relativa: null, data: '2026-12-01', primeira_vista: '2026-12-03T10:00:00Z' };
  const cf = { temIdentidade: () => true };
  assert.equal(avaliar(c, cf, Date.parse('2026-12-05T09:00:00Z')).maturando, true);
  assert.equal(avaliar(c, cf, Date.parse('2026-12-06T11:00:00Z')).maturando, false);
});
test('texto do radar traz nível, motivos e ficha', () => {
  const t = textoRadar({ nivel: 'marco_sugerido', motivos: ['família nova'], fontes: ['openrouter'], datas: {}, curtidas: 0, nota: null, ficha: { eh_lancamento_publico: true, confianca: 0.9 } });
  assert.match(t, /^MARCO SUGERIDO · família nova/);
  assert.match(t, /confiança 0.9/);
});
test('bloco estável: o data.js com o bloco gera o mesmo bloco de novo', async () => {
  const { semBlocoRadar } = await import('./lib/config.mjs');
  const emp = { X: registroEmpresa({ nome: 'Empresa X', cor: '#123456', pais: 'Brasil', logo_path: '<path d="M0 0z"/>' }) };
  const b1 = montarBloco(emp, cfg);
  const dataJs = 'const BENCH_ONLY_COLORS = {};\n\n' + b1 + '\n';
  assert.equal(semBlocoRadar(dataJs).trim(), 'const BENCH_ONLY_COLORS = {};');
  assert.equal(montarBloco(emp, cfg), b1);
});

test('tipo do lançamento: ferramenta, mídia gerada, tarefa do HF, nome', () => {
  const casos = [
    [{ nome: 'Codex Desktop', tipo_sinal: 'ferramenta' }, 'ferramenta'],
    [{ nome: 'X', ficha: { tipo: 'ferramenta', modalidades_saida: ['codigo'] } }, 'ferramenta'],
    [{ nome: 'Seedance 3', ficha: { tipo: 'modelo', modalidades_saida: ['video'] } }, 'video'],
    [{ nome: 'Omni', ficha: { tipo: 'modelo', modalidades_saida: ['texto', 'imagem', 'voz'] } }, 'linguagem'],
    [{ nome: 'Nano Banana 3', saida: ['image', 'text'] }, 'imagem'],
    [{ nome: 'Gemini 3.9 Live', saida: ['text', 'audio'] }, 'audio'],
    [{ nome: 'GPT-6.2', saida: ['text'] }, 'linguagem'],
    [{ nome: 'Kolors', tarefa_hf: 'text-to-image' }, 'imagem'],
    [{ nome: 'Wan 3', tarefa_hf: 'image-to-video' }, 'video'],
    [{ nome: 'Kokoro', tarefa_hf: 'text-to-speech' }, 'audio'],
    [{ nome: 'Voxtral 4', saida: ['text'] }, 'audio'],
    [{ nome: 'MAI-Image-3' }, 'imagem'],
    [{ nome: 'CellGemma 2', tarefa_hf: 'text-generation' }, 'outros'],
    [{ nome: 'Gemini Robotics 3' }, 'outros'],
    [{ nome: 'DiffusionGemma 2' }, 'linguagem'],
    [{ nome: 'Muse Spark 1.3' }, 'linguagem'],
  ];
  for (const [c, esperado] of casos) assert.equal(categoria(c), esperado, c.nome);
});
