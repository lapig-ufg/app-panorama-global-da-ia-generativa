import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chaveModelo, mesmoModelo, estrutura, novidade, tituloCita, chaveEmpresa } from './lib/nomes.mjs';

const igual = (a, ea, b, eb) => mesmoModelo(chaveModelo(a, ea), chaveModelo(b, eb));
test('mesmo modelo em fontes diferentes', () => {
  assert.ok(igual('Amazon Ergo', 'Amazon', 'ergo-1.0', 'Amazon'));
  assert.ok(igual('Z.ai: GLM 5.4', 'Zhipu AI', 'GLM-5.4', 'Zhipu AI'));
  assert.ok(igual('Gemini 3.1 Pro (Preview)', 'Google', 'Gemini 3.1 Pro', 'Google'));
  assert.ok(igual('DeepSeek-V4-Flash-0731', 'DeepSeek', 'DeepSeek V4 Flash', 'DeepSeek'));
  assert.ok(igual('Qwen3.8-Flash-Next-80B-A3B-Instruct', 'Alibaba', 'Qwen3.8 Flash Next', 'Alibaba'));
});
test('modelos diferentes não se confundem', () => {
  assert.ok(!igual('GLM 5.4', 'Zhipu AI', 'GLM 5.3', 'Zhipu AI'));
  assert.ok(!igual('Inkling 2 Mini', 'Thinking Machines', 'Inkling 2 Small', 'Thinking Machines'));
  assert.ok(!igual('Command-R+', 'Cohere', 'Command-R', 'Cohere'));
  assert.ok(!igual('Qwen4 Max', 'Alibaba', 'Qwen4', 'Alibaba'));
});
test('estrutura e novidade', () => {
  assert.deepEqual(estrutura('MiMo-V2.6-Flash', 'Xiaomi'), { base: 'mimo', versao: [2, 6], sufixo: 'flash' });
  const h = n => ({ nome: n, empresa: 'X' });
  assert.equal(novidade(h('Ergo'), []), 'familia_nova');
  assert.equal(novidade(h('Inkling 2 Mini'), [h('Inkling'), h('Inkling Small')]), 'geracao_nova');
  assert.equal(novidade(h('GLM 5.4'), [h('GLM 5.3'), h('GLM 5')]), 'versao');
  assert.equal(novidade(h('GLM 5.4 Flash'), [h('GLM 5.4')]), 'variante');
});
test('título cita o modelo', () => {
  assert.ok(tituloCita('GPT‑6.2 Astra and Sol', 'GPT-6.2 Sol', 'OpenAI'));
  assert.ok(tituloCita('Amazon Ergo: A fast, cost-effective open-weights model', 'Amazon Ergo', 'Amazon'));
  assert.ok(!tituloCita('GPT-6.1 is out', 'GPT-6.2 Sol', 'OpenAI'));
});
test('empresa', () => assert.equal(chaveEmpresa('Thinking Machines Lab'), chaveEmpresa('Thinking Machines')));
test('quantização e prefixo', () => {
  assert.ok(igual('Ergo-bf16', 'Amazon', 'Amazon Ergo', 'Amazon'));
  assert.ok(igual('KT: Mi:dm K 3.0 Pro', 'Korea Telecom', 'Mi:dm K 3.0 Pro', 'Korea Telecom'));
});
test('tamanho distingue modelos (Gemma 4 12B não é Gemma 4)', () => {
  assert.equal(igual('Gemma 4 12B', 'Google', 'Gemma 4', 'Google'), 'parecido');
  assert.equal(igual('Gemma 4', 'Google', 'Gemma 4', 'Google'), 'exato');
});
test('título sem palavra distintiva exige a empresa', () => {
  assert.ok(!tituloCita('Anthropic S-1', 'Particle-1', 'Particle'));
  assert.ok(!tituloCita('1.1.1.1 turns eight', 'Apodex 1.1', 'Apodex'));
  assert.ok(tituloCita('Apodex 1.1: a new open model', 'Apodex 1.1', 'Apodex'));
});
