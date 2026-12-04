/* Revisão da régua (2026-12-04-niveis-2). GERADO por automation/revisao/gerar.mjs a partir de
   automation/revisao/2026-12-04-niveis-2.json: edite o JSON e gere de novo, não este arquivo.

   Uso, no editor do Apps Script:
   1) revisaoReguaEnsaio(): não muda nada; escreve na aba "Revisao" o que seria feito.
   2) revisaoReguaAplicar(): aplica as mudanças em Lancamentos e insere os novos
      (direto em Lancamentos se "direto", senão em Pendentes para a PWA).
   O relógio do radar chama revisaoNoRelogio_(), que aplica cada revisão uma única
   vez (marca REVISAO_APLICADA nas Script Properties) sem ninguém abrir o editor.
   Cada mudança só vale se a linha (data|empresa|modelo) existir uma única vez e o valor
   de partida ("de") ainda for o esperado; senão é pulada e registrada. Pendente cuja
   chave já existe em Lancamentos ou Pendentes também é pulado. Rodar duas vezes é seguro. */

var REVISAO_REGUA = {
 "id": "2026-12-04-niveis-2",
 "direto": true,
 "mudancas": [
  {
   "grupo": "D",
   "data": "2026-06-01",
   "empresa": "Alibaba",
   "modelo": "Qwen3.7-Plus",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 3.7, chegou depois."
  },
  {
   "grupo": "D",
   "data": "2026-06-30",
   "empresa": "Anthropic",
   "modelo": "Claude Sonnet 5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 5."
  },
  {
   "grupo": "D",
   "data": "2026-07-31",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V4-Flash-0731",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N4, atualização, snapshot ou prévia: atualização datada."
  },
  {
   "grupo": "D",
   "data": "2025-04-16",
   "empresa": "OpenAI",
   "modelo": "o4-mini",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N1, primeira liberação de uma versão nova da linha principal: versão o4, que só saiu como mini; é versão diferente do o3, lançado no mesmo dia (N1 vale por versão, não por anúncio)."
  },
  {
   "grupo": "D",
   "data": "2026-02-17",
   "empresa": "Anthropic",
   "modelo": "Claude Sonnet 4.6",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 4.6."
  },
  {
   "grupo": "D",
   "data": "2026-08-10",
   "empresa": "Meta",
   "modelo": "Muse Glimmer",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N6, liberação aberta (a principal de cada versão é marco): modelo aberto menor da família Muse (30B); o principal aberto é o Muse Spark Open."
  },
  {
   "grupo": "D",
   "data": "2026-08-14",
   "empresa": "Alibaba",
   "modelo": "Qwen3.8-27B",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N6, liberação aberta (a principal de cada versão é marco): tamanho menor da mesma geração aberta 3.8."
  },
  {
   "grupo": "D",
   "data": "2026-08-13",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V4-Pro-0813",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N4, atualização, snapshot ou prévia: atualização datada."
  },
  {
   "grupo": "D",
   "data": "2026-08-26",
   "empresa": "Alibaba",
   "modelo": "Qwen3.8-Flash-Next",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 3.8."
  },
  {
   "grupo": "D",
   "data": "2026-08-26",
   "empresa": "Zhipu AI",
   "modelo": "GLM-5.3-Flash",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 5.3."
  },
  {
   "grupo": "D",
   "data": "2026-09-22",
   "empresa": "OpenAI",
   "modelo": "GPT-6 Sol",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 6 (163,5 contra 168,9 do Astra)."
  },
  {
   "grupo": "D",
   "data": "2026-09-28",
   "empresa": "Anthropic",
   "modelo": "Claude Sonnet 5.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 5.5."
  },
  {
   "grupo": "D",
   "data": "2026-10-12",
   "empresa": "Meta",
   "modelo": "Muse Wonder Full",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5, variante especializada ou modo de mais computação: variante de maior esforço do mesmo anúncio, só para assinantes do Muse Code; sem medição própria."
  },
  {
   "grupo": "D",
   "data": "2026-10-12",
   "empresa": "Meta",
   "modelo": "Muse Wonder",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N2, modelo posterior da mesma versão que superou o melhor do próprio laboratório na ECI por 1 ponto ou mais: nível acima do Spark, acesso por API; superou o melhor da Meta por 3,6 pontos (161,7 contra 158,1)."
  },
  {
   "grupo": "D",
   "data": "2026-10-07",
   "empresa": "Anthropic",
   "modelo": "Claude Haiku 5.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 5.5."
  },
  {
   "grupo": "D",
   "data": "2026-11-09",
   "empresa": "Meta",
   "modelo": "Muse Ember",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: sem ganho sobre o melhor da Meta (158,1 contra 161,7)."
  },
  {
   "grupo": "D",
   "data": "2026-11-12",
   "empresa": "Google",
   "modelo": "Gemini 4 Hydrogen",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível rápido da versão 4, sem ganho sobre o melhor do Google (166,3 contra 168,9)."
  },
  {
   "grupo": "D",
   "data": "2026-11-11",
   "empresa": "Alibaba",
   "modelo": "Qwen4-Max (Preview)",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N4, atualização, snapshot ou prévia: prévia do Qwen4-Max, que abriu 5 dias depois."
  },
  {
   "grupo": "D",
   "data": "2026-09-30",
   "empresa": "Google",
   "modelo": "Gemini 4 Argon",
   "set": {
    "status": "secundario",
    "data": "2026-10-13"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Data da abertura ao público (API paga, app Gemini para AI Pro e Ultra); de 30/09 a 13/10 só o programa Fairwind tinha acesso. Regra N3, nível menor ou irmão menor da mesma versão: (N1 examinada) a versão 4 abriu ao público com o Argon (13/10); o Carbon, acima dele, abriu 28 dias depois: o marco da versão é o Carbon."
  },
  {
   "grupo": "A",
   "data": "2026-10-28",
   "empresa": "Google",
   "modelo": "Gemini 4 Carbon",
   "set": {
    "data": "2026-11-10"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Data da abertura ao público (API paga, AI Studio, app Gemini); em 28/10 só defensores de cibersegurança e parceiros tinham acesso."
  },
  {
   "grupo": "D",
   "data": "2026-10-26",
   "empresa": "OpenAI",
   "modelo": "GPT-6.1 Terra",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível da versão 6.1 sem ganho sobre o 6.1 Sol (167,1 contra 168,3)."
  },
  {
   "grupo": "D",
   "data": "2026-07-06",
   "empresa": "Tencent",
   "modelo": "Hunyuan Hy3",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N1, primeira liberação de uma versão nova da linha principal: versão Hy3."
  },
  {
   "grupo": "D",
   "data": "2025-12-17",
   "empresa": "Google",
   "modelo": "Gemini 3 Flash",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 3 (152,3 contra 153,0 do 3 Pro)."
  },
  {
   "grupo": "D",
   "data": "2025-05-28",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-R1-0528",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N7, recorde da ECI (geral ou dos abertos): recorde dos modelos abertos na ECI: 140,7 contra 138,6 do DeepSeek-R1."
  },
  {
   "grupo": "D",
   "data": "2025-07-21",
   "empresa": "Alibaba",
   "modelo": "Qwen3-2507",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N7, recorde da ECI (geral ou dos abertos): o Qwen3-235B-A22B-Thinking-2507 (25/7) bateu o recorde dos abertos na ECI: 143,3 contra 141,2 do Kimi K2."
  },
  {
   "grupo": "D",
   "data": "2025-08-20",
   "empresa": "ByteDance",
   "modelo": "Seed-OSS-36B",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N6, liberação aberta (a principal de cada versão é marco): primeiro modelo de linguagem aberto da ByteDance Seed."
  },
  {
   "grupo": "D",
   "data": "2025-09-15",
   "empresa": "OpenAI",
   "modelo": "GPT-5-Codex",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5, variante especializada ou modo de mais computação: variante de código."
  },
  {
   "grupo": "D",
   "data": "2025-09-24",
   "empresa": "Alibaba",
   "modelo": "Qwen3-Max",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: (N1/N2 examinadas) nível superior que chegou depois, mas não superou o melhor da Alibaba no ECI (142,5 contra 143,3 do Qwen3-235B-Thinking-2507)."
  },
  {
   "grupo": "D",
   "data": "2025-09-29",
   "empresa": "DeepSeek",
   "modelo": "DeepSeek-V3.2-Exp",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N1, primeira liberação de uma versão nova da linha principal: primeira liberação pública da versão 3.2 (chat, API e pesos); também recorde dos abertos na ECI (144,4 contra 143,3)."
  },
  {
   "grupo": "D",
   "data": "2025-10-15",
   "empresa": "Anthropic",
   "modelo": "Claude Haiku 4.5",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N3, nível menor ou irmão menor da mesma versão: nível menor da versão 4.5."
  },
  {
   "grupo": "D",
   "data": "2025-11-13",
   "empresa": "OpenAI",
   "modelo": "GPT-5.1-Codex",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5, variante especializada ou modo de mais computação: variante de código."
  },
  {
   "grupo": "D",
   "data": "2025-11-19",
   "empresa": "OpenAI",
   "modelo": "GPT-5.1-Codex-Max",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5, variante especializada ou modo de mais computação: variante de código."
  },
  {
   "grupo": "D",
   "data": "2025-12-18",
   "empresa": "OpenAI",
   "modelo": "GPT-5.2-Codex",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5, variante especializada ou modo de mais computação: variante de código."
  },
  {
   "grupo": "D",
   "data": "2026-04-17",
   "empresa": "Alibaba",
   "modelo": "Qwen3.6",
   "set": {
    "status": "publicado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra N6, liberação aberta (a principal de cada versão é marco): primeira liberação aberta da versão 3.6 (o Plus e o Max são fechados)."
  },
  {
   "grupo": "D",
   "data": "2025-12-11",
   "empresa": "OpenAI",
   "modelo": "GPT-5.2 Pro",
   "set": {
    "status": "secundario"
   },
   "de": {
    "status": "publicado"
   },
   "motivo": "Regra N5, modo de mais computação do GPT-5.2. Sem exceções nominais (decisão do Victor, 04/12/2026); a exceção anterior deixa de valer."
  }
 ],
 "pendentes": [
  {
   "data": "2025-03-06",
   "empresa": "Alibaba",
   "modelo": "QwQ-32B",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://qwenlm.github.io/blog/qwq-32b/",
   "impacto": "Modelo de raciocínio de 32 bilhões de parâmetros com pesos abertos (Apache 2.0), da família Qwen2.5; a Alibaba o comparou ao DeepSeek-R1 com uma fração do tamanho.",
   "motivo": "Faltava na régua; achado na conferência com a ECI. Regra N5: modelo de raciocínio da família Qwen2.5, sem recorde dos abertos (136,5 contra 138,6 do DeepSeek-R1)."
  },
  {
   "data": "2025-08-07",
   "empresa": "OpenAI",
   "modelo": "GPT-5 Pro",
   "categoria": "linguagem",
   "sugestao": "secundario",
   "referencia": "https://openai.com/index/introducing-gpt-5/",
   "impacto": "Versão do GPT-5 com raciocínio estendido, lançada junto com o GPT-5 para assinantes do ChatGPT Pro e liberada na API em outubro de 2025.",
   "motivo": "Faltava na régua; achado na conferência com a ECI. Regra N5: modo de mais computação do GPT-5."
  }
 ]
};

function revisaoReguaEnsaio() { return _revisaoRegua_(true); }
function revisaoReguaAplicar() {
  var r = _revisaoRegua_(false);
  PropertiesService.getScriptProperties().setProperty('REVISAO_APLICADA', REVISAO_REGUA.id);
  return r;
}

function revisaoNoRelogio_() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('REVISAO_APLICADA') === REVISAO_REGUA.id) return;
  var r = _revisaoRegua_(false);
  props.setProperty('REVISAO_APLICADA', REVISAO_REGUA.id);
  console.log('[revisao] relogio: ' + r);
}

function _revisaoRegua_(ensaio) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) throw new Error('planilha ocupada; tente de novo em instantes');
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var lanc = ss.getSheetByName(TAB_LANC), pend = ss.getSheetByName(TAB_PEND);
    if (!lanc || !pend) throw new Error('abas Lancamentos/Pendentes nao encontradas');
    var destino = REVISAO_REGUA.direto ? lanc : pend;
    if (!ensaio) { _ensureExtraCols_(ss); _ensureCols_(destino, RADAR_COLS); }
    var agora = new Date(), rel = [];
    var R = REVISAO_REGUA;

    // ── mudanças em Lancamentos ──
    var h = _headers(lanc);
    var iD = _col(h, 'data'), iE = _col(h, 'empresa'), iM = _col(h, 'modelo'), iAt = _col(h, 'data_atualizacao');
    var last = lanc.getLastRow();
    var vals = last >= 2 ? lanc.getRange(2, 1, last - 1, lanc.getLastColumn()).getValues() : [];
    var porChave = {};
    vals.forEach(function (v, r) {
      var c = _chave_(v[iD], v[iE], v[iM]);
      (porChave[c] = porChave[c] || []).push(r);
    });
    R.mudancas.forEach(function (m) {
      var chave = _chave_(m.data, m.empresa, m.modelo);
      var achadas = porChave[chave] || [];
      if (achadas.length !== 1) { rel.push([R.id, m.grupo, chave, '', '', '', achadas.length ? 'pulada: chave repetida' : 'pulada: linha nao encontrada', m.motivo]); return; }
      var r = achadas[0], linha = r + 2, v = vals[r];
      var conferiu = Object.keys(m.de || {}).every(function (campo) {
        var i = _col(h, campo);
        return i >= 0 && String(v[i]).trim().toLowerCase() === String(m.de[campo]).trim().toLowerCase();
      });
      if (!conferiu) { rel.push([R.id, m.grupo, chave, '', JSON.stringify(m.de), '', 'pulada: valor atual mudou', m.motivo]); return; }
      Object.keys(m.set).forEach(function (campo) {
        var i = _col(h, campo);
        if (i < 0) { rel.push([R.id, m.grupo, chave, campo, '', m.set[campo], 'pulada: coluna ausente', m.motivo]); return; }
        var antes = campo === 'data' ? _fmtDate(v[i]) : String(v[i]);
        var novo = campo === 'data' ? _dataRevisao_(m.set[campo]) : _lit_(m.set[campo]);
        if (!ensaio) lanc.getRange(linha, i + 1).setValue(novo);
        rel.push([R.id, m.grupo, chave, campo, antes, m.set[campo], ensaio ? 'ensaio' : 'aplicada', m.motivo]);
      });
      if (!ensaio && iAt >= 0) lanc.getRange(linha, iAt + 1).setValue(agora);
    });

    // ── novos pendentes ──
    var existentes = _existingKeys(ss);
    var hp = _headers(destino);
    var novas = []; // gravadas de uma vez no fim: linha a linha, centenas de linhas estouram o tempo do Apps Script
    R.pendentes.forEach(function (p) {
      var chave = _chave_(p.data, p.empresa, p.modelo);
      if (existentes[chave]) { rel.push([R.id, 'pendente', chave, '', '', '', 'pulado: ja existe', p.motivo]); return; }
      var nivel = R.direto ? (p.sugestao === 'marco' ? 'publicado' : 'secundario')
                           : (p.sugestao === 'marco' ? 'MARCO SUGERIDO' : 'SECUNDÁRIO SUGERIDO');
      var obj = {
        data: REVISAO_REGUA.direto ? _dataRevisao_(p.data) : p.data, empresa: _lit_(p.empresa), modelo: _lit_(p.modelo), impacto: _lit_(p.impacto),
        referencia: _lit_(p.referencia), categoria: CATEGORIAS.indexOf(p.categoria) >= 0 ? p.categoria : 'linguagem',
        status: R.direto ? nivel : 'pendente', dias: '', origem: 'revisao', data_criacao: agora, data_atualizacao: agora,
        grupo: p.grupo || '', pais: p.pais ? _lit_(p.pais) : '',
        radar_id: R.id + ':' + _norm(p.empresa + '-' + p.modelo),
        radar: _lit_((R.direto ? 'NÍVEL ' + nivel.toUpperCase() : nivel) + ' · revisão da régua de ' + R.id + ' · ' + p.motivo + '\nCritério: automation/radar/CRITERIO.md')
      };
      if (!ensaio) novas.push(_rowFromObj(hp, obj));
      existentes[chave] = true;
      rel.push([R.id, 'pendente', chave, 'novo', '', nivel.toLowerCase(), ensaio ? 'ensaio' : 'inserido', p.motivo]);
    });

    if (!ensaio && novas.length) destino.getRange(destino.getLastRow() + 1, 1, novas.length, novas[0].length).setValues(novas);
    if (!ensaio) { SpreadsheetApp.flush(); _invalidarListar_(); }
    _relatorioRevisao_(ss, rel, ensaio);
    var resumo = (ensaio ? 'ENSAIO' : 'APLICADO') + ': ' + rel.length + ' itens. Detalhes na aba Revisao.';
    console.log(resumo);
    return resumo;
  } finally {
    lock.releaseLock();
  }
}

function _dataRevisao_(iso) {
  var p = String(iso).split('-');
  return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
}

function _relatorioRevisao_(ss, rel, ensaio) {
  var aba = ss.getSheetByName('Revisao') || ss.insertSheet('Revisao');
  if (aba.getLastRow() === 0) aba.appendRow(['revisao', 'grupo', 'chave', 'campo', 'antes', 'depois', 'resultado', 'motivo', 'quando']);
  var quando = new Date();
  var linhas = rel.map(function (l) { return l.concat([quando]); });
  if (linhas.length) aba.getRange(aba.getLastRow() + 1, 1, linhas.length, linhas[0].length).setValues(linhas);
}
