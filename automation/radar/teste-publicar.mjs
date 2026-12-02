import { test } from 'node:test';
import assert from 'node:assert/strict';
import { svgSeguro, podePublicarSozinho, montarBloco, registroEmpresa, textoRadar } from './lib/publicar.mjs';
import { avaliar } from './lib/avaliacao.mjs';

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
