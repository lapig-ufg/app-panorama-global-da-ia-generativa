/* Manutenção: desfaz cores repetidas entre empresas cadastradas pelo radar.
   O cadastro antigo sorteava 8 cores pelo nome e repetia (Thinking Machines
   saiu igual à Liquid AI). Mantém a cor de quem vem primeiro em ordem
   alfabética, troca a das demais por uma livre e regrava o bloco do data.js.
   Uso: node automation/radar/cores-unicas.mjs [--escrever] */
import { carregarConfig } from './lib/config.mjs';
import { carregarEstado, salvarEstado } from './lib/estado.mjs';
import { corDoNome } from './lib/cadastro.mjs';
import { montarBloco, gravarBloco, subirVersaoDataJs } from './lib/publicar.mjs';

const escrever = process.argv.includes('--escrever');
const estado = carregarEstado();
const base = carregarConfig(); // sem o bloco do radar: só as cores definidas à mão
const usadas = new Set([...Object.values(base.site.COMPANY_COLORS), ...Object.values(base.site.BENCH_ONLY_COLORS)]
  .filter(Boolean).map(c => String(c).toLowerCase()));
// Só a repetida muda, e a cor nova desvia de TODAS as que já estão em uso.
const nomes = Object.keys(estado.empresas).sort((a, b) => a.localeCompare(b));
const reservadas = new Set(usadas);
for (const n of nomes) if (estado.empresas[n].cor) usadas.add(String(estado.empresas[n].cor).toLowerCase());
const trocas = [];
for (const nome of nomes) {
  const e = estado.empresas[nome];
  if (!e.cor) continue;
  const cor = String(e.cor).toLowerCase();
  if (reservadas.has(cor)) {
    const nova = corDoNome(nome, usadas);
    trocas.push(`${nome}: ${e.cor} → ${nova}`);
    e.cor = nova;
    usadas.add(nova);
  }
  reservadas.add(String(e.cor).toLowerCase());
}
console.log(trocas.length ? trocas.join('\n') : 'nenhuma cor repetida');
if (escrever && trocas.length) {
  salvarEstado(estado);
  const cfg = carregarConfig({ empresasRadar: estado.empresas });
  if (gravarBloco(montarBloco(estado.empresas, cfg))) subirVersaoDataJs();
  console.log('estado.json e data.js atualizados');
}
