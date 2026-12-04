/**
 * Codigo.gs — Apps Script vinculado à planilha do "Panorama Global da IA Generativa".
 *
 * Faz três coisas:
 *  1) doPost(e) ingestão: recebe os candidatos do GitHub Actions (publish.mjs), grava na
 *     aba "Pendentes" como rascunho (status = "pendente") e envia um e-mail-resumo.
 *  2) doPost(e) admin: ações { action:'aprovar'|'rejeitar', token, data, empresa, modelo,
 *     nivel? } vindas da PWA de curadoria — aprovar promove p/ "Lancamentos" e remove de
 *     "Pendentes"; rejeitar remove de "Pendentes".
 *     nivel:'secundario' publica com status "secundario" em vez de "publicado": a linha
 *     entra em Lancamentos mas o site só a desenha no modo "régua ampliada". Serve para o
 *     lançamento real que não é marco (point-release, variante, ferramenta menor).
 *  3) onEdit(e): marcar "Aprovar?" numa linha de "Pendentes" também promove p/ "Lancamentos".
 *  4) doPost(e) action:'radar' (automation/radar, a cada 3 h): insere, atualiza e anota
 *     linhas de "Pendentes" com id próprio (radar_id) e devolve um recibo por linha.
 *  5) doPost(e) action:'migrar_base': ajustes únicos e fixos da base (dez/2026), com backup.
 *
 * Toda escrita passa pela mesma trava (LockService): PWA, radar, onEdit e ingestão não
 * se atropelam (a remoção por posição de linha exige isso).
 *
 * SETUP (uma vez, nesta ordem):
 *  - Project Settings → Script Properties → adicionar a propriedade "SECRET" com um token
 *    aleatório. Esse MESMO valor é o secret APPS_SCRIPT_TOKEN no GitHub E o token que a PWA
 *    de curadoria guarda no localStorage. (O segredo NÃO fica no código-fonte.)
 *  - Rodar a função setup() uma vez (autorizar): cria a aba "Pendentes" e o gatilho onEdit.
 *  - Implantar → App da Web (acesso já vem do appsscript.json). Copiar a URL /exec.
 */

var EMAIL = 'victor.amaral@ufg.br';
var TAB_LANC = 'Lancamentos';
var TAB_PEND = 'Pendentes';
var COL_APROVAR = 'Aprovar?';

// ── cache de leitura para listar (CacheService) ──
// A leitura executa em ~0,5-2s (lendo a aba inteira); o cache corta esse trecho nas
// chamadas repetidas (PWA recarrega, reconciliação pós-POST, gviz-concorrente).
// TTL curto DE PROPÓSITO: qualquer edição manual na planilha só aparece no
// `listar` no máximo em LISTAR_TTL_S_S. TODA escrita por script invalida na hora.
var CACHE_LISTAR = 'panorama-llms-listar-v2'; // v2: listar traz origem/radar/radar_id
var LISTAR_TTL_S = 300;

function _invalidarListar_() {
  try { CacheService.getScriptCache().remove(CACHE_LISTAR); } catch (e) { /* cache é melhor-esforço */ }
}

function getSecret_() {
  var s = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!s) throw new Error('Script Property "SECRET" não definida (Project Settings → Script Properties).');
  return s;
}

// ─────────────────────────── setup (rodar 1x) ───────────────────────────────
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var lanc = ss.getSheetByName(TAB_LANC);
  if (!lanc) throw new Error('Aba "' + TAB_LANC + '" não encontrada — abra a planilha certa.');

  // 1) Cria/garante a aba Pendentes com o mesmo cabeçalho + coluna Aprovar?
  var pend = ss.getSheetByName(TAB_PEND);
  if (!pend) pend = ss.insertSheet(TAB_PEND);
  var lancHeaders = _headers(lanc);
  if (lancHeaders.indexOf(COL_APROVAR) === -1) lancHeaders = lancHeaders.concat([COL_APROVAR]);
  pend.getRange(1, 1, 1, lancHeaders.length).setValues([lancHeaders]).setFontWeight('bold');
  pend.setFrozenRows(1);

  // checkbox na coluna Aprovar? (linhas 2..1000)
  var aprovarCol = lancHeaders.indexOf(COL_APROVAR) + 1;
  pend.getRange(2, aprovarCol, 1000, 1)
      .setDataValidation(SpreadsheetApp.newDataValidation().requireCheckbox().build());

  // 1b) Garante as colunas grupo/pais nas duas abas
  _ensureExtraCols_(ss);

  // 2) Gatilho instalável onEdit. Remove TODOS os gatilhos antigos primeiro
  //    (tentativas anteriores podem ter deixado gatilhos por tempo que agora falhariam).
  var removidos = 0;
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); removidos++; });
  ScriptApp.newTrigger('onEdit').forSpreadsheet(ss).onEdit().create();
  _instalarRelogio_();

  return 'setup ok: aba "' + TAB_PEND + '" pronta + gatilhos onEdit e relógio do radar instalados (gatilhos antigos removidos: ' + removidos + ').';
}

// ──────────────── relógio do radar (gatilho de tempo do Apps Script) ────────────────
// O cron do GitHub Actions neste repositório atrasa de 6 a 12 horas e, num
// intervalo de 3 h, simplesmente não disparava. O relógio do Apps Script é
// pontual: a cada 3 h ele dispara o radar.yml no main com `relogio=true`, e o
// workflow decide escrever ou não pela variável RADAR_ESCREVER (a mesma chave
// de antes). Usa o GH_TOKEN das Script Properties (Actions: write no repo).
var RADAR_RELOGIO_FN = 'radarRelogio';

function radarRelogio() {
  // Revisão da régua pendente (Revisao.gs): aplica uma única vez, sem abrir o editor.
  // Falha aqui não impede o disparo do radar.
  if (typeof revisaoNoRelogio_ === 'function') {
    try { revisaoNoRelogio_(); } catch (err) { console.log('[revisao] erro: ' + err); }
  }
  var ghToken = PropertiesService.getScriptProperties().getProperty('GH_TOKEN');
  if (!ghToken) { console.log('[relogio] sem GH_TOKEN'); return; }
  var url = 'https://api.github.com/repos/lapig-ufg/app-panorama-global-da-ia-generativa/actions/workflows/radar.yml/dispatches';
  try {
    var resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/vnd.github+json',
      headers: { Authorization: 'Bearer ' + ghToken, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      payload: JSON.stringify({ ref: 'main', inputs: { relogio: 'true' } }),
      muteHttpExceptions: true
    });
    var code = resp.getResponseCode();
    PropertiesService.getScriptProperties().setProperty('RADAR_RELOGIO_ULTIMO', new Date().toISOString() + ' http ' + code);
    console.log('[relogio] github_http=' + code + (code === 204 ? '' : ' ' + resp.getContentText().slice(0, 300)));
  } catch (err) {
    console.log('[relogio] erro: ' + err);
  }
}

function _relogios_() {
  return ScriptApp.getProjectTriggers().filter(function (t) { return t.getHandlerFunction() === RADAR_RELOGIO_FN; });
}

// Idempotente: deixa exatamente um gatilho do relógio.
function _instalarRelogio_() {
  _relogios_().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger(RADAR_RELOGIO_FN).timeBased().everyHours(3).create();
}

// action `relogio` (com o token da curadoria): ligar | desligar | status.
function _acaoRelogio_(body) {
  if (!body || body.token !== getSecret_()) return _json({ ok: false, error: 'token invalido' });
  var op = String(body.op || 'status');
  if (op === 'ligar') _instalarRelogio_();
  else if (op === 'desligar') _relogios_().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  else if (op === 'disparar') radarRelogio();
  else if (op !== 'status') return _json({ ok: false, error: 'op desconhecida' });
  return _json({ ok: true, op: op, gatilhos: _relogios_().length,
    ultimo: PropertiesService.getScriptProperties().getProperty('RADAR_RELOGIO_ULTIMO') || '' });
}

// ───────────────────────────── doPost (roteador) ─────────────────────────────
function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    if (!body || typeof body !== 'object') return _json({ ok: false, error: 'corpo invalido' });
    var a = body.action;
    if (a === 'aprovar' || a === 'rejeitar') return _comTrava_(function () { return _handleAdmin_(body, a); });
    if (a === 'rodar') return _rodarWorkflow_(body);
    if (a === 'relogio') return _comTrava_(function () { return _acaoRelogio_(body); });
    if (a === 'radar') return _comTrava_(function () { return _handleRadar_(body); });
    if (a === 'editar') return _comTrava_(function () { return _editarLancamento_(body); });
    if (a === 'migrar_base') return _comTrava_(function () { return _migrarBase_(body); });
    // Sem action: ingestão legada (automation/publish.mjs do agente manual).
    if (a === undefined || a === null || a === '') return _comTrava_(function () { return _handleIngestao_(body); });
    return _json({ ok: false, error: 'acao desconhecida: ' + String(a).slice(0, 40) });
  } catch (err) {
    return _json({ ok: false, error: String(err) });
  }
}

// ── trava única de escrita ──
// Duas escritas ao mesmo tempo (PWA aprovando enquanto o radar insere) podiam apagar a
// linha errada: _handleAdmin_ acha a linha e depois apaga pela POSIÇÃO.
function _comTrava_(fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return _json({ ok: false, error: 'planilha ocupada; tente de novo em instantes' });
  try { return fn(); } finally { lock.releaseLock(); }
}

// Texto que começa com = + - @ vira fórmula no Sheets. Tudo o que vem de fora entra literal.
function _lit_(v) {
  var s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// ── limpeza (rodar 1x, opcional): remove as linhas-fantasma de "Pendentes" ──
// O setup() aplicou validação de checkbox em 1.000 linhas (2..1001); essas linhas
// ficam só com Aprovar?=FALSE e sem nenhum dado, mas contam no getLastRow() —
// o que faz listar/_existingKeys/_handleAdmin_ lerem ~1.000 linhas vazias por
// chamada. Esta função apaga as linhas em que TODOS os campos (menos Aprovar?)
// estão vazios, de baixo para cima. Segura: conserva qualquer linha com dados.
function limparLinhasFantasmas() {
  var t0 = Date.now();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pend = ss.getSheetByName(TAB_PEND);
  if (!pend) throw new Error('aba "' + TAB_PEND + '" nao existe');
  var last = pend.getLastRow();
  if (last < 2) return 'nada a limpar';
  var headers = _headers(pend);
  var colAprovar = headers.indexOf(COL_APROVAR); // 0-based; -1 se nao existir
  var all = pend.getRange(2, 1, last - 1, pend.getLastColumn()).getValues();
  var removidas = 0;
  for (var r = all.length - 1; r >= 0; r--) {
    var temDado = false;
    for (var c = 0; c < all[r].length; c++) {
      if (c === colAprovar) continue; // Aprovar?=FALSE sozinho não conta como dado
      var v = all[r][c];
      if (v !== '' && v !== null) { temDado = true; break; }
    }
    if (!temDado) { pend.deleteRow(r + 2); removidas++; }
  }
  console.log('[limpeza] removidas=' + removidas + ' antes=' + last + ' exec=' + (Date.now() - t0) + 'ms');
  return 'limpeza ok: ' + removidas + ' linha(s) fantasma(s) removida(s) (antes: ' + last + ' linhas).';
}

// ───────────────────────────── doGet (leitura) ──────────────────────────────
// Leituras públicas (não exigem token — os Pendentes já são legíveis via gviz hoje,
// então listar não vaza nada novo). Devolve JSON puro, lido pela PWA via fetch CORS
// (o web app responde com Access-Control-Allow-Origin: * — inclusive no 302 que
// redireciona p/ script.googleusercontent.com — então o fetch lê o JSON direto,
// sem o problema do JSONP-via-<script>, que falha nesse redirect).
//   ?action=listar → {candidatos:[{data,empresa,modelo,impacto,referencia}]}
//   ?action=ping   → {ok,serverTime,pendentesRows,execMs,ghToken}  (teste de latência)
function doGet(e) {
  var p = (e && e.parameter) ? e.parameter : {};
  if (p.action === 'listar') return _json(_listarData_());
  if (p.action === 'ping')   return _json(_pingData_());
  return _json({ ok: false, error: 'acao desconhecida (use ?action=listar ou ping)' });
}

function _listarData_() {
  var t0 = Date.now();
  var cache = CacheService.getScriptCache();
  if (cache) {
    var cached;
    try { cached = cache.get(CACHE_LISTAR); } catch (e) { cached = null; }
    if (cached) {
      try {
        var obj = JSON.parse(cached);
        console.log('[listar] cache hit linhas=' + obj.candidatos.length + ' exec=' + (Date.now() - t0) + 'ms');
        return obj;
      } catch (e) { /* payload corrompido: recalcula abaixo */ }
    }
  }
  var payload = _listarCompute_();
  if (cache) {
    try { cache.put(CACHE_LISTAR, JSON.stringify(payload), LISTAR_TTL_S); } catch (e) { /* melhor-esforço */ }
  }
  console.log('[listar] linhas=' + payload.candidatos.length + ' exec=' + (Date.now() - t0) + 'ms');
  return payload;
}

function _listarCompute_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pend = ss.getSheetByName(TAB_PEND);
  if (!pend) return { candidatos: [] };
  var h = _headers(pend);
  var iD = _col(h, 'data'), iE = _col(h, 'empresa'), iM = _col(h, 'modelo'),
      iImp = _col(h, 'impacto'), iRef = _col(h, 'referencia'), iSt = _col(h, 'status'),
      iOri = _col(h, 'origem'), iRad = _col(h, 'radar'), iRid = _col(h, 'radar_id'), iCat = _col(h, 'categoria');
  if (iD < 0 || iE < 0 || iM < 0) return { candidatos: [] };
  var last = pend.getLastRow(), out = [];
  if (last >= 2) {
    var rows = pend.getRange(2, 1, last - 1, pend.getLastColumn()).getValues();
    for (var r = 0; r < rows.length; r++) {
      var v = rows[r];
      var st = iSt >= 0 ? String(v[iSt]).trim().toLowerCase() : 'pendente';
      if (st && st !== 'pendente') continue; // só pendentes (igual à PWA)
      var dataV = _fmtDate(v[iD]);
      var empV = String(v[iE] || '').trim();
      var modV = String(v[iM] || '').trim();
      if (!dataV || !empV || !modV) continue; // pula linhas vazias (ex.: checkboxes sem dados)
      out.push({
        data: dataV, empresa: empV, modelo: modV,
        impacto: iImp >= 0 ? String(v[iImp] || '') : '',
        referencia: iRef >= 0 ? String(v[iRef] || '') : '',
        categoria: iCat >= 0 ? String(v[iCat] || '') : '',
        origem: iOri >= 0 ? String(v[iOri] || '') : '',
        radar: iRad >= 0 ? String(v[iRad] || '') : '',
        radar_id: iRid >= 0 ? String(v[iRid] || '') : ''
      });
    }
  }
  return { candidatos: out };
}

function _pingData_() {
  var t0 = Date.now();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pend = ss.getSheetByName(TAB_PEND);
  var n = pend ? pend.getLastRow() : -1;
  var ghToken = !!PropertiesService.getScriptProperties().getProperty('GH_TOKEN');
  var execMs = Date.now() - t0;
  console.log('[ping] exec=' + execMs + 'ms pendentesLastRow=' + n + ' ghToken=' + ghToken);
  return { ok: true, serverTime: new Date().getTime(), pendentesRows: n, execMs: execMs, ghToken: ghToken };
}

// ── ingestão: recebe candidatos do GitHub Actions ──
function _handleIngestao_(body) {
  var t0 = Date.now();
  if (!body || body.token !== getSecret_()) return _json({ ok: false, error: 'token invalido' });

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pend = ss.getSheetByName(TAB_PEND);
  if (!pend) return _json({ ok: false, error: 'aba "' + TAB_PEND + '" nao existe' });

  _ensureExtraCols_(ss); // colunas grupo/pais: cria na 1ª ingestão que precisar delas

  var headers = _headers(pend);
  var existing = _existingKeys(ss);
  var added = [], skipped = 0;

  (body.rows || []).forEach(function (r) {
    var key = [r.data, String(r.empresa).trim().toUpperCase(), String(r.modelo).trim().toUpperCase()].join('|');
    if (existing[key]) { skipped++; return; }
    existing[key] = true;
    var obj = {
      data: r.data, empresa: _lit_(r.empresa), modelo: _lit_(r.modelo), impacto: _lit_(r.impacto),
      referencia: r.referencia, status: 'pendente', categoria: r.categoria || r.tipo || 'modelo',
      dias: '', origem: r.origem || 'auto',
      data_criacao: new Date(), data_atualizacao: new Date(),
      grupo: r.grupo || '', pais: r.pais || ''
    };
    pend.appendRow(_rowFromObj(headers, obj));
    added.push(r);
  });

  _sendEmail(body, added, skipped);
  SpreadsheetApp.flush();
  _invalidarListar_(); // pendentes novos: a PWA precisa vê-los na próxima listagem
  console.log('[ingestao] added=' + added.length + ' skipped=' + skipped + ' exec=' + (Date.now() - t0) + 'ms');
  return _json({ ok: true, added: added.length, skipped: skipped });
}

// ── admin: aprovar/rejeitar uma linha pendente (vindo da PWA de curadoria) ──
function _handleAdmin_(body, action) {
  var t0 = Date.now();
  if (!body || body.token !== getSecret_()) return _json({ ok: false, error: 'token invalido' });

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pend = ss.getSheetByName(TAB_PEND);
  if (!pend) return _json({ ok: false, error: 'aba "' + TAB_PEND + '" nao existe' });

  var headers = _headers(pend);
  var iData = _col(headers, 'data'), iEmp = _col(headers, 'empresa'),
      iMod = _col(headers, 'modelo'), iStatus = _col(headers, 'status');
  if (iData < 0 || iEmp < 0 || iMod < 0) return _json({ ok: false, error: 'cabecalho invalido' });

  var alvo = [String(body.data).trim(),
              String(body.empresa).trim().toUpperCase(),
              String(body.modelo).trim().toUpperCase()].join('|');

  // idempotência: se um commit anterior já publicou a linha (meio-fez: no Lancamentos
  // mas ainda na fila), só remove de Pendentes — não duplica em Lancamentos.
  // Só Lancamentos aqui: a linha sendo aprovada está em Pendentes por definição,
  // então incluir Pendentes faria jaNoLanc ser sempre true (linha sumia sem publicar).
  // campos: correções feitas na hora de aprovar (nome, empresa, categoria, impacto...).
  var campos = _camposPermitidos_(body.campos, false);
  if (campos.erro) return _json({ ok: false, error: campos.erro });
  var noLanc = _existingKeys(ss, [TAB_LANC]);
  var jaNoLanc = !!noLanc[alvo];

  var last = pend.getLastRow();
  if (last >= 2) {
    var all = pend.getRange(2, 1, last - 1, pend.getLastColumn()).getValues(); // lê tudo de uma vez (não linha a linha)
    for (var r = 0; r < all.length; r++) {
      var vals = all[r];
      var st = iStatus >= 0 ? String(vals[iStatus]).trim().toLowerCase() : 'pendente';
      if (st && st !== 'pendente') continue; // só age sobre pendentes
      var dataV = _fmtDate(vals[iData]);
      var empV = String(vals[iEmp] || '').trim();
      var modV = String(vals[iMod] || '').trim();
      if (!dataV || !empV || !modV) continue; // pula linhas vazias (checkboxes sem dados)
      var key = [dataV, empV.toUpperCase(), modV.toUpperCase()].join('|');
      if (key !== alvo) continue;

      var sheetRow = r + 2;
      // nivel=2 (body.nivel === 'secundario') publica com status "secundario":
      // a linha vai para Lancamentos como qualquer outra, mas o site só a desenha
      // no modo "regua ampliada". Sem nivel, continua sendo aprovacao normal.
      var statusAlvo = (body.nivel === 'secundario' || body.nivel === 2) ? 'secundario' : 'publicado';
      var chaveNova = _chave_(campos.v.data || dataV, campos.v.empresa || empV, campos.v.modelo || modV);
      if (noLanc[chaveNova]) jaNoLanc = true;
      if (action === 'aprovar' && !jaNoLanc) _promoverLinha_(ss, pend, headers, sheetRow, statusAlvo, campos.v);
      // manter: a linha fica na fila (um anúncio com dois modelos vira duas aprovações).
      if (!(action === 'aprovar' && body.manter === true)) _apagarLinha_(pend, sheetRow);
      SpreadsheetApp.flush(); // propaga imediatamente p/ abas abertas e PWA
      _invalidarListar_(); // a PWA reconcilia re-ler listar — tem que vir sem a linha removida
      console.log('[admin] ' + action + ' ' + alvo + (action === 'aprovar' ? ' status=' + statusAlvo : '') +
                  (jaNoLanc ? ' (ja publicado, so removeu)' : '') +
                  ' commit=' + (Date.now() - t0) + 'ms');
      return _json({ ok: true, action: action, status: statusAlvo, empresa: empV, modelo: modV, jaNoLanc: jaNoLanc });
    }
  }
  return _json({ ok: false, error: 'linha pendente nao encontrada (ja processada?)' });
}

// ── rodar: dispara a workflow do GitHub Actions (pesquisa MANUAL de lançamentos) ──
// Requer Script Property GH_TOKEN (fine-grained PAT com permissão "Actions: write"
// no repo lapig-ufg/app-panorama-global-da-ia-generativa). dry_run=false → grava em
// Pendentes (você curadoria depois); dry_run=true → só mostra no log do Actions.
// O PAT fica no servidor (Script Properties), nunca na PWA.
function _rodarWorkflow_(body) {
  var t0 = Date.now();
  if (!body || body.token !== getSecret_()) return _json({ ok: false, error: 'token invalido' });
  var ghToken = PropertiesService.getScriptProperties().getProperty('GH_TOKEN');
  if (!ghToken) return _json({ ok: false, error: 'GH_TOKEN nao configurado em Script Properties' });
  var repo = 'lapig-ufg/app-panorama-global-da-ia-generativa';
  var dry = (body.dry_run === true || String(body.dry_run).toLowerCase() === 'true') ? 'true' : 'false';
  var url = 'https://api.github.com/repos/' + repo + '/actions/workflows/auto-update.yml/dispatches';
  try {
    var resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/vnd.github+json',
      headers: { Authorization: 'Bearer ' + ghToken, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      payload: JSON.stringify({ ref: 'main', inputs: { dry_run: dry } }),
      muteHttpExceptions: true
    });
    var code = resp.getResponseCode();
    console.log('[rodar] dry_run=' + dry + ' github_http=' + code + ' exec=' + (Date.now() - t0) + 'ms');
    if (code === 204) return _json({ ok: true, dispatched: true, dry_run: dry });
    return _json({ ok: false, error: 'github http ' + code + ': ' + resp.getContentText().slice(0, 300) });
  } catch (err) {
    console.log('[rodar] erro: ' + err + ' exec=' + (Date.now() - t0) + 'ms');
    return _json({ ok: false, error: 'falha UrlFetch: ' + String(err) });
  }
}

// ──────────────────── onEdit: aprovar promove p/ Lancamentos ─────────────────
function onEdit(e) {
  var sh = e.range.getSheet();
  if (sh.getName() !== TAB_PEND) return;

  var headers = _headers(sh);
  var aprovarCol = headers.indexOf(COL_APROVAR) + 1; // 1-based
  if (aprovarCol === 0 || e.range.getColumn() !== aprovarCol) return;

  var checked = e.range.getValue() === true || String(e.value).toUpperCase() === 'TRUE';
  if (!checked) return;
  if (e.range.getRow() === 1) return;
  var iD = _col(headers, 'data'), iE = _col(headers, 'empresa'), iM = _col(headers, 'modelo'), iStatus = _col(headers, 'status');

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) {
    // Não mexe em nada pela posição (a fila pode ter mudado): a marcação fica, e a próxima
    // edição sob a trava promove toda linha marcada.
    console.log('[onEdit] trava ocupada; a linha marcada sera promovida na proxima edicao');
    return;
  }
  try {
    // A posição da linha não é confiável (a PWA pode ter apagado uma linha acima antes ou
    // durante a espera da trava). A identidade é o próprio checkbox: sob a trava, promove
    // toda linha pendente que esteja MARCADA agora. Nenhuma linha desmarcada é tocada.
    var vals = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), sh.getLastColumn()).getValues();
    var noLanc = _existingKeys(e.source, [TAB_LANC]);
    for (var r = 0; r < vals.length; r++) {
      if (vals[r][aprovarCol - 1] !== true) continue;
      var st = iStatus >= 0 ? String(vals[r][iStatus]).trim().toLowerCase() : 'pendente';
      if (st && st !== 'pendente') continue;
      var row = r + 2;
      var chave = _chave_(vals[r][iD], vals[r][iE], vals[r][iM]);
      // Idempotência: se a linha já está em Lancamentos (tentativa anterior), só marca.
      if (!noLanc[chave]) { _promoverLinha_(e.source, sh, headers, row); noLanc[chave] = true; }
      // Marca a linha como publicada p/ sair da fila da PWA (sem apagar, deixa rastro na planilha).
      if (iStatus >= 0) sh.getRange(row, iStatus + 1).setValue('publicado');
      sh.getRange(row, aprovarCol).setNote('Aprovado e publicado em ' + new Date());
    }
    _invalidarListar_(); // a linha mudou de status: não pode aparecer como pendente no cache
  } finally {
    lock.releaseLock();
  }
}

// ── helper compartilhado: copia a linha de Pendentes p/ Lancamentos ──
// status: 'publicado' (marco, aparece sempre) | 'secundario' (nivel 2, so na
// regua ampliada). O gate humano vale igual para os dois: nada chega em
// Lancamentos sem alguem aprovar.
function _promoverLinha_(ss, pend, pendHeaders, rowIndex, status, campos) {
  var lanc = ss.getSheetByName(TAB_LANC);
  if (!lanc) throw new Error('aba "' + TAB_LANC + '" nao existe');
  var lancHeaders = _headers(lanc);
  var vals = pend.getRange(rowIndex, 1, 1, pend.getLastColumn()).getValues()[0];
  var obj = {};
  pendHeaders.forEach(function (h, i) { obj[h] = vals[i]; });
  obj.status = (status === 'secundario') ? 'secundario' : 'publicado';
  // Linhas gravadas antes da correção da ingestão traziam tipo/timestamp: vira categoria/data_criacao.
  if (!obj.categoria) obj.categoria = obj.tipo || 'modelo';
  if (!obj.data_criacao) obj.data_criacao = obj.timestamp || new Date();
  for (var k in (campos || {})) obj[k] = campos[k];
  obj.data_atualizacao = new Date();
  lanc.appendRow(_rowFromObj(lancHeaders, obj));
}

// ───────────────────── radar (automation/radar, a cada 3 h) ─────────────────────
// Corpo: { action:'radar', versao:1, token, dry_run?, linhas:[{ op, radar_id, data, empresa,
// modelo, impacto?, referencia?, categoria?, origem?, grupo?, pais?, radar }] }
//   op 'inserir'   → nova linha em Pendentes (status pendente). Recusa chave já existente.
//   op 'atualizar' → linha do radar ainda pendente (por radar_id): troca a coluna radar e só
//                    preenche impacto/referencia se estiverem vazios (não pisa na edição do curador).
//   op 'anotar'    → pendente de outra origem (por data|empresa|modelo): grava só a coluna radar.
//   op 'publicar'  → secundario direto em Lancamentos. DESLIGADO: só vale com a Script
//                    Property RADAR_PUBLICAR = "true".
// Devolve um recibo por linha: inserido | atualizado | anotado | publicado | duplicado |
// ausente | recusado (com motivo). O radar só marca como feito o que tem recibo.
var RADAR_COLS = ['radar_id', 'radar'];
var RADAR_MAX_LINHAS = 200;

function _handleRadar_(body) {
  var t0 = Date.now();
  if (body.token !== getSecret_()) return _json({ ok: false, error: 'token invalido' });
  if (body.versao !== 1) return _json({ ok: false, error: 'versao do radar nao suportada: ' + body.versao });
  var linhas = body.linhas;
  if (!(linhas instanceof Array) || linhas.length > RADAR_MAX_LINHAS) return _json({ ok: false, error: 'linhas invalidas (lista de ate ' + RADAR_MAX_LINHAS + ')' });
  var dry = body.dry_run === true;

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pend = ss.getSheetByName(TAB_PEND), lanc = ss.getSheetByName(TAB_LANC);
  if (!pend || !lanc) return _json({ ok: false, error: 'abas Pendentes/Lancamentos nao encontradas' });
  if (!dry) { _ensureExtraCols_(ss); _ensureCols_(pend, RADAR_COLS); }

  var h = _headers(pend);
  var iD = _col(h, 'data'), iE = _col(h, 'empresa'), iM = _col(h, 'modelo'), iSt = _col(h, 'status'),
      iImp = _col(h, 'impacto'), iRef = _col(h, 'referencia'), iRad = _col(h, 'radar'), iRid = _col(h, 'radar_id');
  var last = pend.getLastRow();
  var rows = last >= 2 ? pend.getRange(2, 1, last - 1, pend.getLastColumn()).getValues() : [];
  var porId = {}, porChave = {};
  rows.forEach(function (v, r) {
    var st = iSt >= 0 ? String(v[iSt]).trim().toLowerCase() : 'pendente';
    if (st && st !== 'pendente') return;
    var rid = iRid >= 0 ? String(v[iRid] || '') : '';
    if (rid) porId[rid] = r + 2;
    porChave[_chave_(v[iD], v[iE], v[iM])] = { linha: r + 2, rid: rid };
  });
  var existentes = _existingKeys(ss);
  var publicarLigado = PropertiesService.getScriptProperties().getProperty('RADAR_PUBLICAR') === 'true';

  var recibos = [], inseridos = [];
  linhas.forEach(function (l) {
    var rc = { radar_id: String(l && l.radar_id || ''), op: String(l && l.op || '') };
    recibos.push(rc);
    var erro = _validarLinhaRadar_(l);
    if (erro) { rc.resultado = 'recusado'; rc.motivo = erro; return; }
    var chave = _chave_(l.data, l.empresa, l.modelo);

    if (l.op === 'inserir' || l.op === 'publicar') {
      if (porId[l.radar_id] || existentes[chave]) { rc.resultado = 'duplicado'; return; }
      var obj = {
        data: l.data, empresa: _lit_(l.empresa), modelo: _lit_(l.modelo), impacto: _lit_(l.impacto || ''),
        referencia: _lit_(l.referencia || ''), categoria: CATEGORIAS.indexOf(l.categoria) >= 0 ? l.categoria : 'linguagem',
        dias: '', origem: 'radar', data_criacao: new Date(), data_atualizacao: new Date(),
        grupo: _lit_(l.grupo || ''), pais: _lit_(l.pais || ''), radar_id: l.radar_id, radar: _lit_(l.radar || '')
      };
      if (l.op === 'publicar') {
        if (!publicarLigado) { rc.resultado = 'recusado'; rc.motivo = 'publicacao direta desligada (RADAR_PUBLICAR)'; return; }
        if (!/^https:\/\//.test(l.referencia || '') || !l.impacto) { rc.resultado = 'recusado'; rc.motivo = 'publicar exige referencia https e impacto'; return; }
        obj.status = 'secundario';
        if (!dry) lanc.appendRow(_rowFromObj(_headers(lanc), obj));
        rc.resultado = 'publicado';
      } else {
        obj.status = 'pendente';
        if (!dry) pend.appendRow(_rowFromObj(_headers(pend), obj));
        rc.resultado = 'inserido';
      }
      existentes[chave] = true;
      porId[l.radar_id] = -1;
      inseridos.push(l);
      return;
    }
    if (l.op === 'atualizar') {
      var n = porId[l.radar_id];
      if (!n || n < 0) { rc.resultado = 'ausente'; return; }
      if (!dry) {
        pend.getRange(n, iRad + 1).setValue(_lit_(l.radar || ''));
        if (iImp >= 0 && l.impacto && !String(pend.getRange(n, iImp + 1).getValue()).trim()) pend.getRange(n, iImp + 1).setValue(_lit_(l.impacto));
        if (iRef >= 0 && l.referencia && !String(pend.getRange(n, iRef + 1).getValue()).trim()) pend.getRange(n, iRef + 1).setValue(_lit_(l.referencia));
      }
      rc.resultado = 'atualizado';
      return;
    }
    if (l.op === 'anotar') {
      var alvo = porChave[chave];
      if (!alvo || alvo.rid) { rc.resultado = 'ausente'; return; }
      if (!dry) pend.getRange(alvo.linha, iRad + 1).setValue(_lit_(l.radar || ''));
      rc.resultado = 'anotado';
      return;
    }
    rc.resultado = 'recusado'; rc.motivo = 'op desconhecida';
  });

  if (!dry) {
    SpreadsheetApp.flush();
    _invalidarListar_();
    // O e-mail é aviso, não parte da escrita: se falhar, o recibo volta igual.
    if (inseridos.length) { try { _emailRadar_(inseridos); } catch (err) { console.log('[radar] e-mail falhou: ' + err); } }
  }
  console.log('[radar] linhas=' + linhas.length + ' dry=' + dry + ' exec=' + (Date.now() - t0) + 'ms');
  return _json({ ok: true, dry_run: dry, recibos: recibos });
}

function _validarLinhaRadar_(l) {
  if (!l || typeof l !== 'object') return 'linha invalida';
  if (['inserir', 'atualizar', 'anotar', 'publicar'].indexOf(l.op) < 0) return 'op invalida';
  if (!/^rd-[0-9a-f]{10}$/.test(String(l.radar_id || ''))) return 'radar_id invalido';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(l.data || ''))) return 'data invalida';
  var curto = function (v, n) { return typeof v === 'string' && v.trim() && v.length <= n; };
  if (!curto(l.empresa, 80) || !curto(l.modelo, 120)) return 'empresa/modelo invalidos';
  if (l.referencia && !/^https?:\/\/[^\s]{4,500}$/.test(l.referencia)) return 'referencia invalida';
  if (String(l.impacto || '').length > 1200 || String(l.radar || '').length > 3000) return 'texto longo demais';
  return '';
}

function _chave_(data, empresa, modelo) {
  return [_fmtDate(data), String(empresa || '').trim().toUpperCase(), String(modelo || '').trim().toUpperCase()].join('|');
}

function _ensureCols_(sh, cols) {
  cols.forEach(function (c) {
    if (_col(_headers(sh), c) === -1) sh.getRange(1, sh.getLastColumn() + 1).setValue(c).setFontWeight('bold');
  });
}

function _emailRadar_(linhas) {
  var itens = linhas.map(function (l) {
    return '<li><b>' + _esc(l.empresa) + ' · ' + _esc(l.modelo) + '</b> (' + _esc(l.data) + ')<br><span style="white-space:pre-wrap;color:#444">' +
      _esc(String(l.radar || '').split('\n')[0]) + '</span></li>';
  }).join('');
  MailApp.sendEmail({
    to: EMAIL,
    subject: '[Panorama IA] radar: ' + linhas.length + ' lançamento(s) em Pendentes',
    htmlBody: '<p>O radar pôs na fila:</p><ul>' + itens + '</ul><p>Decida na PWA de curadoria (Marco, Ampliada ou Rejeitar).</p>'
  });
}

// A planilha não deixa apagar a última linha não congelada: nesse caso, limpa o conteúdo.
function _apagarLinha_(sh, linha) {
  if (sh.getMaxRows() - sh.getFrozenRows() <= 1) sh.getRange(linha, 1, 1, sh.getLastColumn()).clearContent();
  else sh.deleteRow(linha);
}

// ── campos que a curadoria pode corrigir (aprovar com campos, editar) ──
// Categoria = tipo do lançamento, usado no filtro da régua: linguagem, imagem, video,
// audio, ferramenta, outros (ciência, robótica...).
var CATEGORIAS = ['linguagem', 'imagem', 'video', 'audio', 'ferramenta', 'outros'];
function _camposPermitidos_(campos, comStatus) {
  var v = {};
  if (!campos) return { v: v };
  if (typeof campos !== 'object') return { erro: 'campos invalidos' };
  for (var k in campos) {
    var x = campos[k];
    if (k === 'categoria') { if (CATEGORIAS.indexOf(x) < 0) return { erro: 'categoria invalida: ' + x }; v.categoria = x; }
    else if (k === 'data_atualizacao' && comStatus) { var t = Date.parse(String(x)); if (isNaN(t)) return { erro: 'data_atualizacao invalida' }; v.data_atualizacao = new Date(t); }
    else if (k === 'status' && comStatus) { if (x !== 'publicado' && x !== 'secundario') return { erro: 'status invalido' }; v.status = x; }
    else if (k === 'data') { if (!/^\d{4}-\d{2}-\d{2}$/.test(String(x))) return { erro: 'data invalida' }; v.data = x; }
    else if (k === 'referencia') { if (!/^https?:\/\/[^\s]{4,500}$/.test(String(x))) return { erro: 'referencia invalida' }; v.referencia = x; }
    else if (k === 'empresa' || k === 'modelo') { if (typeof x !== 'string' || !x.trim() || x.length > 120) return { erro: k + ' invalido' }; v[k] = _lit_(x.trim()); }
    else if (k === 'impacto') { if (typeof x !== 'string' || x.length > 1200) return { erro: 'impacto invalido' }; v.impacto = _lit_(x); }
    else return { erro: 'campo nao permitido: ' + k };
  }
  return { v: v };
}

// ── editar: corrige uma linha de Lancamentos (categoria, status, textos) ──
// Corpo: { action:'editar', token, data, empresa, modelo, campos:{...} }. A linha é achada
// pela chave data|empresa|modelo e precisa ser única.
function _editarLancamento_(body) {
  if (body.token !== getSecret_()) return _json({ ok: false, error: 'token invalido' });
  var campos = _camposPermitidos_(body.campos, true);
  if (campos.erro) return _json({ ok: false, error: campos.erro });
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var lanc = ss.getSheetByName(TAB_LANC);
  var h = _headers(lanc);
  var iD = _col(h, 'data'), iE = _col(h, 'empresa'), iM = _col(h, 'modelo'), iAt = _col(h, 'data_atualizacao');
  var alvo = _chave_(body.data, body.empresa, body.modelo);
  var vals = lanc.getRange(2, 1, lanc.getLastRow() - 1, lanc.getLastColumn()).getValues();
  var achadas = [];
  vals.forEach(function (v, r) { if (_chave_(v[iD], v[iE], v[iM]) === alvo) achadas.push(r); });
  if (achadas.length !== 1) return _json({ ok: false, error: achadas.length + ' linha(s) com a chave ' + alvo });
  var r = achadas[0];
  for (var k in campos.v) {
    var c = _col(h, k);
    if (c < 0) return _json({ ok: false, error: 'coluna ' + k + ' nao existe' });
    var novo = campos.v[k];
    if (k === 'data' && vals[r][c] instanceof Date) { var p = novo.split('-'); novo = new Date(+p[0], +p[1] - 1, +p[2]); }
    lanc.getRange(r + 2, c + 1).setValue(novo);
  }
  // Não mexe em data_atualizacao: os sites usam essa data para as "Novidades", e corrigir
  // categoria ou link não é novidade. Quem quiser, passa data_atualizacao nos campos.
  SpreadsheetApp.flush();
  return _json({ ok: true, linha: r + 2, campos: Object.keys(campos.v) });
}

// ───────────────── migrar_base: ajustes únicos da base (dez/2026) ─────────────────
// Operações FIXAS no código (não é uma API genérica de edição). Cada uma acha a linha por
// empresa+modelo (e pelo valor antigo) e exige exatamente o número esperado de linhas;
// se alguma não bater, nada é gravado. Antes de gravar, copia Lancamentos, Pendentes e
// Lancamentos_EN para abas *_backup_20261202. Roda uma vez só (Script Property
// MIGRACAO_20261202). Corpo: { action:'migrar_base', token, dry_run }. dry_run é o padrão.
var MIGRACAO_ID = 'MIGRACAO_20261202';

function _opsMigracao_() {
  var ref = function (empresa, modelo, antigo, novo) {
    return { empresa: empresa, modelo: modelo, onde: { referencia: antigo }, mudar: { referencia: novo } };
  };
  return [
    // Duplicata exata do marco zero: fica a primeira linha.
    { empresa: 'OpenAI', modelo: 'ChatGPT (GPT-3.5)', esperadas: 2, removerExtras: true },
    // Anúncio vira lançamento: o Sora ficou disponível ao público em 09/12/2024.
    { empresa: 'OpenAI', modelo: 'Sora (Anúncio)', onde: { referencia: 'https://openai.com/index/sora/' },
      mudar: { modelo: 'Sora', data: '2024-12-09', categoria: 'modelo', referencia: 'https://openai.com/index/sora-is-here/',
               impacto: 'A OpenAI libera o Sora, seu modelo de geração de vídeo a partir de texto e imagem, para assinantes do ChatGPT Plus e Pro, em um aplicativo próprio (sora.com).' },
      en: { impacto: 'OpenAI releases Sora, its text- and image-to-video model, to ChatGPT Plus and Pro subscribers in a standalone app (sora.com).' } },
    { empresa: 'Xiaomi', modelo: 'MiMo-V2.5-Pro', onde: { status: 'Publicado' },
      mudar: { status: 'publicado', referencia: 'https://mimo.xiaomi.com/mimo-v2-5-pro' } },
    // Links quebrados (404) ou atrás de paywall, trocados por fontes conferidas (HTTP 200).
    ref('Baidu', 'ERNIE Bot', 'https://www.reuters.com/technology/chinese-search-giant-baidu-introduces-ernie-bot-2023-03-16/',
        'https://www.technologyreview.com/2023/03/16/1069919/baidu-ernie-bot-chatgpt-launch/'),
    ref('Cursor', 'Composer 2.5', 'https://cursor.com/blog/2-5', 'https://cursor.com/blog/composer-2-5'),
    ref('Google', 'Gemini 3.5 Flash', 'https://blog.google/innovation-and-ai/models-and-research/gemini-3-5-flash',
        'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/'),
    ref('MiniMax', 'MiniMax M3', 'https://minimax.io/blog/m3', 'https://minimax.io/blog/minimax-m3'),
    ref('NVIDIA', 'Nemotron 3 Ultra', 'https://nvidia.com/en-us/ai/nemotron/',
        'https://developer.nvidia.com/blog/nvidia-nemotron-3-ultra-powers-faster-more-efficient-reasoning-for-long-running-agents/'),
    ref('Anthropic', 'Claude Fable 5', 'https://www.anthropic.com/news/claude-fable-5', 'https://www.anthropic.com/claude/fable'),
    ref('Google', 'DiffusionGemma', 'https://blog.google/technology/google-deepmind/diffusiongemma/', 'https://ai.google.dev/gemma/docs/diffusiongemma'),
    // Categoria vazia: todas as 36 são modelos (conferido em 02/12/2026), MiMo-V2.5-Pro incluída.
    { categoriaVazia: 'modelo', esperadas: 36 }
  ];
}

function _migrarBase_(body) {
  if (body.token !== getSecret_()) return _json({ ok: false, error: 'token invalido' });
  var props = PropertiesService.getScriptProperties();
  var dry = body.dry_run !== false; // padrão: ensaio
  if (props.getProperty(MIGRACAO_ID)) return _json({ ok: false, error: 'migracao ja aplicada em ' + props.getProperty(MIGRACAO_ID) });

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var lanc = ss.getSheetByName(TAB_LANC);
  var h = _headers(lanc);
  var vals = lanc.getRange(2, 1, lanc.getLastRow() - 1, lanc.getLastColumn()).getValues();
  var iE = _col(h, 'empresa'), iM = _col(h, 'modelo'), iCat = _col(h, 'categoria'), iAt = _col(h, 'data_atualizacao');
  var achar = function (empresa, modelo, onde) {
    var out = [];
    vals.forEach(function (v, r) {
      if (String(v[iE]).trim() !== empresa || String(v[iM]).trim() !== modelo) return;
      for (var k in (onde || {})) if (String(v[_col(h, k)]).trim() !== onde[k]) return;
      out.push(r);
    });
    return out;
  };

  var ops = _opsMigracao_();
  var plano = [], erros = [], remover = [], celulas = [], en = [];
  ops.forEach(function (op) {
    if (op.categoriaVazia) return;
    // A tradução é planejada e conferida à parte (aba EN), mesmo se o português já foi feito.
    if (op.en) en.push({ empresa: op.empresa, modelos: [op.modelo, op.mudar.modelo || op.modelo], impacto: op.en.impacto });
    var rs = achar(op.empresa, op.modelo, op.onde);
    var esperadas = op.esperadas || 1;
    // Retomada: se uma execução anterior parou no meio, a operação já feita é reconhecida
    // pelo estado novo (e pulada), em vez de travar as pré-condições.
    if (op.removerExtras && rs.length === 1) { plano.push(op.modelo + ': já sem duplicata'); return; }
    // "Já aplicado" só quando TODOS os campos novos conferem (data comparada como dia).
    if (!rs.length && op.mudar) {
      var novoOnde = {};
      for (var k0 in op.mudar) if (k0 !== 'data' && k0 !== 'modelo') novoOnde[k0] = op.mudar[k0];
      var feitos = achar(op.empresa, op.mudar.modelo || op.modelo, novoOnde).filter(function (r0) {
        return !op.mudar.data || _fmtDate(vals[r0][_col(h, 'data')]) === op.mudar.data;
      });
      if (feitos.length === 1) { plano.push(op.modelo + ': já aplicado'); return; }
    }
    if (rs.length !== esperadas) { erros.push(op.empresa + ' · ' + op.modelo + ': ' + rs.length + ' linha(s), esperadas ' + esperadas); return; }
    if (op.removerExtras) {
      rs.slice(1).forEach(function (r) { remover.push(r); plano.push('remover linha ' + (r + 2) + ' (' + op.modelo + ', duplicata)'); });
      return;
    }
    var r = rs[0];
    // Ordem de escrita: os campos que identificam a linha (modelo e os de `onde`) por último.
    // Se a execução parar no meio, a linha ainda é achada pelo estado antigo e tudo é refeito.
    var chaves = Object.keys(op.mudar).sort(function (a, b) {
      var ia = (a === 'modelo' || (op.onde && a in op.onde)) ? 1 : 0, ib = (b === 'modelo' || (op.onde && b in op.onde)) ? 1 : 0;
      return ia - ib;
    });
    if (iAt >= 0) celulas.push({ r: r, c: iAt, v: new Date() });
    for (var kk = 0; kk < chaves.length; kk++) {
      var k = chaves[kk];
      var c = _col(h, k);
      if (c < 0) { erros.push('coluna ' + k + ' nao existe'); continue; }
      var novo = op.mudar[k];
      if (k === 'data' && vals[r][c] instanceof Date) { var p = novo.split('-'); novo = new Date(+p[0], +p[1] - 1, +p[2]); }
      celulas.push({ r: r, c: c, v: novo });
      plano.push('linha ' + (r + 2) + ' ' + op.modelo + ': ' + k + ' "' + String(vals[r][c]).slice(0, 60) + '" → "' + String(op.mudar[k]).slice(0, 60) + '"');
    }
  });
  var opCat = ops.filter(function (o) { return o.categoriaVazia; })[0];
  var vazias = [];
  vals.forEach(function (v, r) { if (!String(v[iCat]).trim() && remover.indexOf(r) < 0) vazias.push(r); });
  // Até 36 (menos, se uma execução anterior já preencheu parte).
  if (vazias.length > opCat.esperadas) erros.push('categoria vazia: ' + vazias.length + ' linha(s), esperadas no máximo ' + opCat.esperadas);
  else vazias.forEach(function (r) { celulas.push({ r: r, c: iCat, v: opCat.categoriaVazia }); });
  plano.push('categoria vazia → "' + opCat.categoriaVazia + '" em ' + vazias.length + ' linha(s)');

  // Tradução: as linhas da aba inglesa que mudam entram no plano já no ensaio.
  var abaEn = ss.getSheetByName('Lancamentos_EN');
  var celulasEn = [];
  if (abaEn && abaEn.getLastRow() >= 2 && en.length) {
    var he = _headers(abaEn);
    var eE = _col(he, 'empresa') >= 0 ? _col(he, 'empresa') : _col(he, 'company');
    var eM = _col(he, 'modelo') >= 0 ? _col(he, 'modelo') : _col(he, 'model');
    var eI = _col(he, 'impacto') >= 0 ? _col(he, 'impacto') : _col(he, 'impact');
    if (eE >= 0 && eM >= 0 && eI >= 0) {
      var ve = abaEn.getRange(2, 1, abaEn.getLastRow() - 1, abaEn.getLastColumn()).getValues();
      en.forEach(function (t) {
        ve.forEach(function (v, r) {
          if (String(v[eE]).trim() === t.empresa && t.modelos.indexOf(String(v[eM]).trim()) >= 0 &&
              (String(v[eM]).trim() !== t.modelos[1] || String(v[eI]).trim() !== t.impacto)) {
            celulasEn.push({ r: r, c: eM, v: t.modelos[1] }, { r: r, c: eI, v: t.impacto });
            plano.push('Lancamentos_EN linha ' + (r + 2) + ': ' + t.modelos[1] + ' traduzido');
          }
        });
      });
    } else plano.push('Lancamentos_EN sem colunas empresa/modelo/impacto: nada a traduzir');
  } else plano.push('Lancamentos_EN sem linhas a mudar');

  if (erros.length) return _json({ ok: false, error: 'pre-condicoes falharam; nada foi gravado', erros: erros, plano: plano });
  if (dry) return _json({ ok: true, dry_run: true, plano: plano });

  // Backup das três abas (uma vez só, mesmo se a migração for retomada), depois grava.
  var sufixo = '_backup_20261202';
  [TAB_LANC, TAB_PEND, 'Lancamentos_EN'].forEach(function (nome) {
    var sh = ss.getSheetByName(nome);
    if (sh && !ss.getSheetByName(nome + sufixo)) sh.copyTo(ss).setName(nome + sufixo);
  });
  // Uma escrita por linha (setValues num trecho só): os campos de uma operação mudam juntos,
  // sem estado intermediário. Fórmulas do trecho (ex.: `dias`) são regravadas como fórmula.
  var porLinha = {};
  celulas.forEach(function (x) { (porLinha[x.r] = porLinha[x.r] || []).push(x); });
  Object.keys(porLinha).forEach(function (rk) {
    var xs = porLinha[rk], r = +rk;
    var c0 = Math.min.apply(null, xs.map(function (x) { return x.c; }));
    var c1 = Math.max.apply(null, xs.map(function (x) { return x.c; }));
    var rg = lanc.getRange(r + 2, c0 + 1, 1, c1 - c0 + 1);
    var linha = rg.getValues()[0], formulas = rg.getFormulas()[0];
    for (var i = 0; i < linha.length; i++) if (formulas[i]) linha[i] = formulas[i];
    xs.forEach(function (x) { linha[x.c - c0] = x.v; });
    rg.setValues([linha]);
  });
  celulasEn.forEach(function (x) { abaEn.getRange(x.r + 2, x.c + 1).setValue(x.v); });
  remover.sort(function (a, b) { return b - a; }).forEach(function (r) { lanc.deleteRow(r + 2); });
  SpreadsheetApp.flush();
  _invalidarListar_();

  // Pós-condições: um marco zero só, nenhuma categoria vazia, nenhum "(Anúncio)".
  var final = lanc.getRange(2, 1, lanc.getLastRow() - 1, lanc.getLastColumn()).getValues();
  var depois = final.filter(function (v) { return String(v[iE]).trim() === 'OpenAI' && String(v[iM]).trim() === 'ChatGPT (GPT-3.5)'; }).length;
  var catVazia = final.filter(function (v) { return !String(v[iCat]).trim(); }).length;
  var anuncio = final.filter(function (v) { return /\(An[uú]ncio\)/i.test(String(v[iM])); }).length;
  var anuncioEn = 0;
  if (abaEn && abaEn.getLastRow() >= 2 && typeof eM !== 'undefined' && eM >= 0) {
    anuncioEn = abaEn.getRange(2, eM + 1, abaEn.getLastRow() - 1, 1).getValues()
      .filter(function (v) { return /\(An[uú]ncio\)/i.test(String(v[0])); }).length;
  }
  var okFinal = depois === 1 && catVazia === 0 && anuncio === 0 && anuncioEn === 0;
  // Só marca como concluída se as pós-condições batem; senão pode ser retomada.
  if (okFinal) props.setProperty(MIGRACAO_ID, new Date().toISOString());
  plano.push('pós-condições: chatgpt=' + depois + ' categoria_vazia=' + catVazia + ' anuncio=' + anuncio + ' anuncio_en=' + anuncioEn);
  return _json({ ok: okFinal, dry_run: false, plano: plano, backup: sufixo });
}

// ───────────────────────────── helpers ──────────────────────────────────────
// Colunas extras preenchidas pela automação (roteiam empresa desconhecida no site).
// Mapeamento é sempre por NOME de cabeçalho, então a posição não importa —
// só anexa no fim da aba quando faltar.
var EXTRA_COLS = ['grupo', 'pais'];
function _ensureExtraCols_(ss) {
  [TAB_LANC, TAB_PEND].forEach(function (name) {
    var sh = ss.getSheetByName(name);
    if (!sh) return;
    EXTRA_COLS.forEach(function (col) {
      if (_col(_headers(sh), col) === -1) {
        sh.getRange(1, sh.getLastColumn() + 1).setValue(col).setFontWeight('bold');
      }
    });
  });
}

function _headers(sheet) {
  return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(function (h) {
    return String(h).trim();
  });
}

function _rowFromObj(headers, obj) {
  // Mapeia por NOME de cabeçalho (não por índice) — robusto a colunas extras/reordenadas.
  return headers.map(function (h) {
    var key = _norm(h);
    for (var k in obj) { if (_norm(k) === key) return obj[k]; }
    return '';
  });
}

function _norm(s) {
  return String(s).trim().toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function _existingKeys(ss, tabs) {
  var keys = {};
  (tabs || [TAB_LANC, TAB_PEND]).forEach(function (name) {
    var sh = ss.getSheetByName(name);
    if (!sh || sh.getLastRow() < 2) return;
    var headers = _headers(sh);
    var iData = _col(headers, 'data'), iEmp = _col(headers, 'empresa'), iMod = _col(headers, 'modelo');
    if (iData < 0 || iEmp < 0 || iMod < 0) return;
    var data = sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues();
    data.forEach(function (r) {
      var d = _fmtDate(r[iData]);
      var key = [d, String(r[iEmp]).trim().toUpperCase(), String(r[iMod]).trim().toUpperCase()].join('|');
      keys[key] = true;
    });
  });
  return keys;
}

function _col(headers, name) {
  var target = _norm(name);
  for (var i = 0; i < headers.length; i++) { if (_norm(headers[i]) === target) return i; }
  return -1;
}

function _fmtDate(v) {
  if (v instanceof Date) {
    return v.getFullYear() + '-' + _pad(v.getMonth() + 1) + '-' + _pad(v.getDate());
  }
  return String(v);
}
function _pad(n) { return (n < 10 ? '0' : '') + n; }

function _json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function _sendEmail(body, added, skipped) {
  if (!added.length && !(body.novas || []).length) return;
  var rows = added.map(function (r) {
    return '<tr>' +
      '<td>' + r.data + '</td>' +
      '<td>' + _esc(r.empresa) + (r.empresa_nova ? ' <b style="color:#b00">(EMPRESA NOVA)</b>' : '') + '</td>' +
      '<td>' + _esc(r.modelo) + '</td>' +
      '<td>' + (r.confianca != null ? r.confianca : '') + '</td>' +
      '<td><a href="' + _esc(r.referencia) + '">fonte</a></td>' +
      '</tr>';
  }).join('');

  var novasHtml = '';
  (body.novas || []).forEach(function (n) {
    novasHtml += '<h4>' + _esc(n.empresa) + '</h4><pre style="background:#f5f5f5;padding:8px;white-space:pre-wrap">' + _esc(n.snippet) + '</pre>';
  });

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var html =
    '<p>Pipeline automático encontrou <b>' + added.length + '</b> candidato(s) novo(s) ' +
    '(ignorados por já existirem: ' + skipped + ').</p>' +
    '<p>Abra a <b>PWA de curadoria</b> para aprovar/rejeitar, ou marque a coluna <b>"' +
    COL_APROVAR + '"</b> na aba <b>' + TAB_PEND + '</b>.</p>' +
    '<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse">' +
    '<tr><th>Data</th><th>Empresa</th><th>Modelo</th><th>Conf.</th><th>Fonte</th></tr>' +
    rows + '</table>' +
    (novasHtml ? '<h3>Empresas novas — aplicar no assets/data.js antes de aprovar</h3>' + novasHtml : '') +
    '<p><a href="' + ss.getUrl() + '">Abrir a planilha</a></p>';

  MailApp.sendEmail({
    to: EMAIL,
    subject: '[Panorama IA] ' + added.length + ' novo(s) lançamento(s) para aprovar',
    htmlBody: html
  });
}

function _esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
