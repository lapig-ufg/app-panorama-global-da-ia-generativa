/* Relatórios do radar: Markdown para ler e HTML com as pílulas no visual da
   régua (logo branco sobre a cor da empresa), para julgar o cadastro
   automático de empresas a olho. */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const NOMES_NIVEL = { marco_sugerido: 'Marco sugerido', destaque: 'Destaque', registro: 'Registro', ignorar: 'Ignorado' };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

function sinais(c) {
  const p = [];
  if (c.hn?.pontos) p.push(`HN ${c.hn.pontos}`);
  if (c.nota != null) p.push(`AA ${c.nota} (${Math.round((c.nota_relativa || 0) * 100)}%)`);
  if (c.curtidas) p.push(`HF ♥${c.curtidas}`);
  return p.join(' · ') || '—';
}

export function escreverRelatorios(r, cfg, dir) {
  const novos = r.candidatos.filter(c => c.situacao === 'novo');
  const fila = r.candidatos.filter(c => c.situacao === 'pendente na fila');
  const naPlanilha = r.candidatos.filter(c => c.situacao === 'na planilha');
  const L = [];
  L.push(`# Radar de lançamentos — ${r.janela.desde} a ${r.janela.ate}`, '');
  L.push(`Gerado em ${r.gerado_em.slice(0, 16).replace('T', ' ')} UTC. Só leitura: nada foi escrito na planilha.`, '');
  L.push(`Fontes: planilha ${r.contagens.planilha} lançamentos + ${r.contagens.pendentes} pendentes · OpenRouter ${r.contagens.openrouter} modelos · AA ${r.contagens.aa} famílias · Hugging Face ${r.contagens.hf} famílias recentes · HN ${r.contagens.sinais_hn} postagens fortes de IA.`);
  if (r.avisos.length) L.push('', `Avisos: ${r.avisos.join('; ')}`);

  L.push('', '## 1. Lançamentos novos (fora da planilha e da fila)', '');
  for (const nivel of ['marco_sugerido', 'destaque', 'registro']) {
    const l = novos.filter(c => c.nivel === nivel);
    L.push(`### ${NOMES_NIVEL[nivel]} (${l.length})`, '');
    if (!l.length) { L.push('Nenhum.', ''); continue; }
    L.push('| Data | Empresa | Modelo | Fontes | Sinais | Por quê | Ficha da IA |', '|---|---|---|---|---|---|---|');
    for (const c of l) {
      const f = c.ficha;
      const fichaTxt = !f ? '' : f.erro ? `erro: ${f.erro}` : `${f.eh_lancamento_publico === false ? '**não é lançamento público** · ' : ''}${f.impacto || ''}${f.fonte_oficial ? ` ([fonte](${f.fonte_oficial}))` : ''}${f.alerta ? ` ⚠ ${f.alerta}` : ''}`;
      L.push(`| ${c.data}${c.maturando ? ' ⏳' : ''} | ${md(c.empresa)}${c.rastreada ? '' : ' 🆕'} | ${md(c.nome)} | ${c.fontes.join(', ')} | ${sinais(c)} | ${md(c.motivos.join('; '))} | ${md(fichaTxt)} |`);
    }
    L.push('');
  }
  L.push('⏳ = menos de 3 dias: a repercussão ainda está crescendo, reavaliar. 🆕 = empresa sem trilha na régua.', '');
  const ign = novos.filter(c => c.nivel === 'ignorar');
  L.push(`<details><summary>Ignorados (${ign.length})</summary>`, '', ign.map(c => `${c.data} · ${c.empresa} · ${c.nome} — ${c.fontes.join(', ')} — ${c.motivos.join('; ')}`).join('<br>\n'), '</details>', '');

  L.push('## 2. Fila de pendentes na janela: nível que o radar daria', '');
  if (!fila.length) L.push('Nenhum pendente na janela.', '');
  else {
    L.push('| Data | Empresa | Modelo | Nível | Sinais | Por quê |', '|---|---|---|---|---|---|');
    for (const c of fila) L.push(`| ${c.data} | ${md(c.empresa)} | ${md(c.nome)} | ${NOMES_NIVEL[c.nivel]} | ${sinais(c)} | ${md(c.motivos.join('; '))} |`);
    L.push('');
  }

  L.push('## 3. Conferência com a curadoria (o que já está na planilha)', '');
  const tab = {};
  for (const c of naPlanilha) { const k = c.status_planilha || '?'; tab[k] ??= { marco_sugerido: 0, destaque: 0, registro: 0, ignorar: 0 }; tab[k][c.nivel]++; }
  L.push('| Na planilha \\ Radar | Marco sugerido | Destaque | Registro | Ignorado |', '|---|---|---|---|---|');
  for (const [k, v] of Object.entries(tab)) L.push(`| ${k} | ${v.marco_sugerido} | ${v.destaque} | ${v.registro} | ${v.ignorar} |`);
  L.push('');
  const fracos = naPlanilha.filter(c => c.status_planilha === 'publicado' && ['registro', 'ignorar'].includes(c.nivel));
  if (fracos.length) {
    L.push('Marcos que o radar não destacaria (material para a revisão dos marcos):', '');
    for (const c of fracos) L.push(`- ${c.data} · ${c.empresa} · ${c.nome} — ${NOMES_NIVEL[c.nivel]}: ${c.motivos.join('; ')}`);
    L.push('');
  }
  const atrasos = naPlanilha.map(c => {
    const primeira = [c.datas.openrouter, c.datas.hf].filter(Boolean).sort()[0];
    return primeira && c.datas.planilha ? { c, primeira, dif: Math.round((Date.parse(c.datas.planilha) - Date.parse(primeira)) / 864e5) } : null;
  }).filter(x => x && Math.abs(x.dif) > 2);
  if (atrasos.length) {
    L.push('Datas da planilha diferentes do primeiro registro público (OpenRouter/Hugging Face), mais de 2 dias:', '');
    for (const { c, primeira, dif } of atrasos) L.push(`- ${c.empresa} · ${c.nome}: planilha ${c.datas.planilha}, primeira fonte ${primeira} (${dif > 0 ? '+' : ''}${dif} d)`);
    L.push('');
  }

  L.push('## 4. Empresas novas cadastradas automaticamente', '');
  if (!r.empresas_novas.length) L.push('Nenhuma.', '');
  for (const e of r.empresas_novas) {
    L.push(`- **${e.nome}** — ${e.motivo}. País: ${e.pais || '?'} (${e.pais_fonte}); grupo: ${e.grupo || '?'}; site: ${e.site || '?'}; logo: ${e.logo_fonte}; cor ${e.cor} (${e.cor_fonte})${e.trilha ? `; atividade: ${e.trilha.familias} famílias em ${e.trilha.trimestres} trimestres → ${e.trilha.trilha ? 'trilha própria' : 'fica em Outros'}` : ''}.`);
  }
  L.push('', 'Ver as pílulas em `relatorio.html`.', '');

  L.push('## 5. Trilhas pela regra de atividade (24 meses)', '');
  const ganham = r.trilhas.filter(t => t.trilha && !t.tem_identidade);
  const perdem = r.trilhas.filter(t => !t.trilha && t.tem_identidade);
  L.push(`Ganhariam trilha (hoje sem identidade): ${ganham.map(t => `${t.empresa} (${t.familias} famílias, ${t.trimestres} trim.)`).join(', ') || 'nenhuma'}.`, '');
  L.push(`Perderiam trilha (têm identidade, sem atividade): ${perdem.map(t => `${t.empresa} (${t.familias} famílias, ${t.marcos} marcos)`).join(', ') || 'nenhuma'}.`, '');

  L.push('## 6. Sinais do Hacker News sem lançamento conhecido', '');
  if (r.sinais_triados.length) {
    L.push('Triados pela IA como lançamento:', '');
    for (const t of r.sinais_triados) L.push(`- ${t.sinal?.data} · ${t.sinal?.pontos} pts · **${t.empresa} · ${t.nome}** (${t.tipo}) — ${t.casou_com ? `já conhecido: ${t.casou_com}` : 'NOVO'} — [${md(t.sinal?.titulo)}](${t.sinal?.hn})`);
  } else if (r.sinais_restantes.length) {
    L.push(`${r.sinais_restantes.length} postagens com ${'≥'}300 pontos não casaram com nenhum lançamento (rodar com --ia para triar). As 25 maiores:`, '');
    for (const s of r.sinais_restantes.slice(0, 25)) L.push(`- ${s.data} · ${s.pontos} pts · [${md(s.titulo)}](${s.hn})`);
  } else L.push('Nenhum.');
  writeFileSync(join(dir, 'relatorio.md'), L.join('\n'));

  writeFileSync(join(dir, 'relatorio.html'), html(r, cfg));
}

function pilula(nome, data, cor, path, imagem) {
  const larg = Math.max(150, 46 + nome.length * 7.4 + 18);
  const logo = path ? `<g transform="translate(8,6) scale(0.833)" fill="#fff">${path}</g>`
    : imagem ? `<clipPath id="c${esc(nome).length}${data}"><circle cx="18" cy="16" r="11"/></clipPath><image href="${esc(imagem)}" x="7" y="5" width="22" height="22" clip-path="url(#c${esc(nome).length}${data})"/>`
      : `<text x="18" y="20.5" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${esc(nome[0])}</text>`;
  return `<svg width="${larg}" height="32" viewBox="0 0 ${larg} 32" role="img" aria-label="${esc(nome)}">
  <rect x="0.5" y="0.5" width="${larg - 1}" height="31" rx="2" fill="#fff" stroke="${cor}" stroke-width="1.2"/>
  <circle cx="18" cy="16" r="11" fill="${cor}"/>${logo}
  <text x="36" y="14" font-size="11.5" font-weight="600" fill="#222">${esc(nome)}</text>
  <text x="36" y="26" font-size="9.5" fill="#777">${esc(data)}</text></svg>`;
}

function html(r, cfg) {
  const ident = empresa => {
    const nova = r.empresas_novas.find(e => e.nome === empresa);
    if (nova) return { cor: nova.cor, path: nova.logo_path, imagem: nova.logo_imagem };
    const cor = cfg.site.COMPANY_COLORS[empresa] || cfg.site.BENCH_ONLY_COLORS[empresa] || '#6b6860';
    return { cor, path: cfg.site.LOGO_PATHS[cfg.site.LOGO_MAP[empresa]] || '' };
  };
  const linha = c => { const i = ident(c.empresa); return `<tr><td>${pilula(c.nome, c.data, i.cor, i.path, i.imagem)}</td><td>${esc(c.empresa)}</td><td>${esc(NOMES_NIVEL[c.nivel])}${c.maturando ? ' ⏳' : ''}</td><td>${esc(sinais(c))}</td><td>${esc(c.motivos.join('; '))}</td><td>${esc(c.ficha?.impacto || c.ficha?.erro || '')}${c.ficha?.fonte_oficial ? ` <a href="${esc(c.ficha.fonte_oficial)}">fonte</a>` : ''}</td></tr>`; };
  const novos = r.candidatos.filter(c => c.situacao === 'novo' && c.nivel !== 'ignorar');
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Radar ${r.janela.desde} a ${r.janela.ate}</title>
<style>body{font:14px/1.45 system-ui,sans-serif;margin:24px;color:#222;max-width:1280px}td,th{border-bottom:1px solid #eee;padding:6px 8px;vertical-align:top;text-align:left}table{border-collapse:collapse;width:100%}h2{margin-top:32px}.emp{display:flex;gap:16px;align-items:center;margin:10px 0}.emp small{color:#666}</style>
<h1>Radar de lançamentos — ${r.janela.desde} a ${r.janela.ate}</h1>
<p>Protótipo, só leitura. Nada foi escrito na planilha.</p>
<h2>Empresas novas cadastradas automaticamente</h2>
${r.empresas_novas.map(e => `<div class="emp">${pilula(e.nome, e.pais || '?', e.cor, e.logo_path, e.logo_imagem)}<small>${esc(e.motivo)} · país: ${esc(e.pais_fonte)} · logo: ${esc(e.logo_fonte)} · cor: ${esc(e.cor_fonte)}</small></div>`).join('') || '<p>Nenhuma.</p>'}
<h2>Lançamentos novos (${novos.length})</h2>
<table><tr><th>Pílula</th><th>Empresa</th><th>Nível</th><th>Sinais</th><th>Por quê</th><th>Ficha da IA</th></tr>
${novos.sort((a, b) => ['marco_sugerido', 'destaque', 'registro'].indexOf(a.nivel) - ['marco_sugerido', 'destaque', 'registro'].indexOf(b.nivel) || b.data.localeCompare(a.data)).map(linha).join('\n')}</table></html>`;
}
