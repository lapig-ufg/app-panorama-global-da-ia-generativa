/* Revisão da régua (2026-12-05-anos-2022-2024-b). GERADO por automation/revisao/gerar.mjs a partir de
   automation/revisao/2026-12-05-anos-2022-2024-b.json: edite o JSON e gere de novo, não este arquivo.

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
 "id": "2026-12-05-anos-2022-2024-b",
 "direto": true,
 "mudancas": [
  {
   "grupo": "E",
   "data": "2023-07-11",
   "empresa": "Anthropic",
   "modelo": "Claude.ai",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra do app de estreia (CRITERIO.md, regras implícitas): o app que estreia com o modelo no mesmo dia não vira linha própria; o modelo é a linha e o impacto já cita o app. Achado da revisão do GPT-6.2 Astra de 05/12/2026. O Claude 2 cita a beta pública do claude.ai."
  },
  {
   "grupo": "E",
   "data": "2023-08-24",
   "empresa": "NAVER Cloud",
   "modelo": "CLOVA X",
   "set": {
    "status": "rejeitado"
   },
   "de": {
    "status": "secundario"
   },
   "motivo": "Regra do app de estreia (CRITERIO.md, regras implícitas): o app que estreia com o modelo no mesmo dia não vira linha própria; o modelo é a linha e o impacto já cita o app. Achado da revisão do GPT-6.2 Astra de 05/12/2026. O HyperCLOVA X cita a beta do CLOVA X."
  }
 ],
 "pendentes": []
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
        return i >= 0 && String(campo === 'data' ? _fmtDate(v[i]) : v[i]).trim().toLowerCase() === String(m.de[campo]).trim().toLowerCase();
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
