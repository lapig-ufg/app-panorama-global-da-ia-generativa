/* ═══════════════════════════════════════════════════════════════
   Panorama Global da IA Generativa — Aplicação principal
   Carregamento de dados, tooltip, drag-to-pan, exportação PNG
   ═══════════════════════════════════════════════════════════════ */

// gvizFetch mora em data.js: o guia também carrega a planilha, para saber
// quais modelos existem na régua e poder linkar para a pílula certa.

// ─── CACHE LOCAL (sessionStorage) ───
function readCache() {
  try {
    const raw = sessionStorage.getItem(CONFIG.CACHE_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    if (!obj || !obj.ts || !obj.rows) return null;
    if (Date.now() - obj.ts > CONFIG.CACHE_TTL_MS) return null;
    return obj;
  } catch (e) {
    return null;
  }
}

function writeCache(rows) {
  try {
    sessionStorage.setItem(CONFIG.CACHE_KEY, JSON.stringify({ ts: Date.now(), rows }));
  } catch (e) {
    // sessionStorage indisponível ou cheio — ignora
  }
}

// ─── PARSE DE DATAS DA PLANILHA ───
function parseSheetDate(val) {
  if (!val) return '';
  if (typeof val === 'string' && val.startsWith('Date(')) {
    const parts = val.match(/Date\((\d+),\s*(\d+),\s*(\d+)/);
    if (parts) {
      const y = parts[1];
      const m = String(parseInt(parts[2]) + 1).padStart(2, '0');
      const d = String(parts[3]).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
  }
  const d = new Date(val);
  if (!isNaN(d.getTime())) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  return String(val);
}

function parseSheetTimestamp(val) {
  if (!val) return 0;
  if (typeof val === 'string' && val.startsWith('Date(')) {
    const parts = val.match(/Date\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+))?(?:,\s*(\d+))?(?:,\s*(\d+))?/);
    if (parts) {
      return new Date(+parts[1], +parts[2], +parts[3], +(parts[4] || 0), +(parts[5] || 0), +(parts[6] || 0)).getTime();
    }
  }
  const t = new Date(val).getTime();
  return isNaN(t) ? 0 : t;
}

/* ─── ESTADO DE ZOOM ───
   A escala PADRÃO é a automática: a régua inteira cabendo na largura da
   janela. Abrir em 1,5 px/dia ancorado à esquerda mostrava 2022–2024, que é a
   parte mais vazia do acervo — faixas inteiras (IBM, MiniMax, Sakana AI)
   apareciam em branco com um contador ao lado, o que se lê como defeito, e
   metade do desenho ficava fora da tela. Encaixado, a aceleração de 2023 para
   2026 aparece sozinha, sem precisar de texto explicando.

   zoomIsAuto guarda se a escala atual ainda é a calculada ou se o usuário
   assumiu o controle. Enquanto for automática, ela se recalcula quando os
   dados crescem ou a janela muda de tamanho — e NÃO é gravada na sessão, para
   que a próxima visita refaça a conta com a largura daquela tela. Qualquer
   ação de zoom do usuário desliga o automático e passa a ser gravada. */
const ZOOM_CACHE_KEY = 'panorama-llms-zoom-v1';
let currentPxPerDay = CONFIG.PX_PER_DAY;
let zoomIsAuto = true;

function loadZoom() {
  try {
    const raw = sessionStorage.getItem(ZOOM_CACHE_KEY);
    if (raw) {
      const v = parseFloat(raw);
      if (!isNaN(v)) {
        currentPxPerDay = clampZoom(v);
        zoomIsAuto = false;
      }
    }
  } catch (e) { /* sessionStorage indisponível */ }
}

function saveZoom() {
  try {
    if (zoomIsAuto) sessionStorage.removeItem(ZOOM_CACHE_KEY);
    else sessionStorage.setItem(ZOOM_CACHE_KEY, String(currentPxPerDay));
  } catch (e) { /* ignora */ }
}

function clampZoom(v) {
  return Math.min(CONFIG.MAX_PX_PER_DAY, Math.max(CONFIG.MIN_PX_PER_DAY, Math.round(v * 100) / 100));
}

function getZoomLabel() {
  return `${currentPxPerDay.toFixed(1)} ${PANORAMA_EN ? 'px/day' : 'px/dia'}`;
}

/* ─── AS DUAS FONTES DA RÉGUA ───
   SHEET_ROWS  planilha: nível 1 (status `publicado`) e nível 2 (`secundario`)
   CATALOGO_ROWS  assets/catalogo.json: nível 3 (censo da Artificial Analysis),
                  já sem o que a planilha cobre (ver deduplicarCatalogo)
   RAW continua sendo "o que está desenhado agora" — o resto do código (tooltip,
   novidades, exportações) não precisa saber que existem duas fontes. */
let SHEET_ROWS = [];
let CATALOGO_ROWS = [];
let catalogoEstado = 'ausente';   // 'ausente' | 'carregando' | 'ok' | 'erro'

// Linhas visíveis no modo atual. A régua padrão mostra os marcos de todos os
// tipos, inclusive as ferramentas que são marco (desde 04/12/2026 as
// ferramentas secundárias ficam só na ampliada); a ampliada mostra tudo.
// Ligar o modo ampliado nunca "some" com nada. O filtro de tipos vale
// nos dois modos.
const tipoDe = r => r.tipo || 'linguagem';   // cache antigo não tem `tipo`

/* ─── CAMADAS (dez/2026) ───
   A régua abre com a camada principal: marcos de modelos de linguagem dos 9
   laboratórios de fronteira (FRONTIER_LABS, em data.js). O leitor liga o resto
   na fileira "Mostrar": quem (fronteira ou todas as empresas), tipos e nível
   de detalhe (1 marcos; 2 + secundários; 3 + catálogo da AA). O modo
   ampliado antigo é o nível 2 ou 3. Tudo fica na sessão: quem volta outro dia
   encontra a régua no padrão. */
const CAMADAS_KEY = 'panorama-llms-camadas-v1';
const CAMADAS_PADRAO = { escopo: 'fronteira', detalhe: 1 };
let CAMADAS = { ...CAMADAS_PADRAO };
try {
  const salvo = JSON.parse(sessionStorage.getItem(CAMADAS_KEY) || 'null');
  if (salvo && typeof salvo === 'object') {
    CAMADAS = {
      escopo: salvo.escopo === 'todas' ? 'todas' : 'fronteira',
      detalhe: [1, 2, 3].includes(salvo.detalhe) ? salvo.detalhe : 1
    };
  }
} catch (e) { /* sessionStorage indisponível */ }

function salvarCamadas() {
  try {
    sessionStorage.setItem(CAMADAS_KEY, JSON.stringify(CAMADAS));
    sessionStorage.setItem(TIPOS_KEY, JSON.stringify([...TIPOS_OCULTOS]));
  } catch (e) { /* ignora */ }
}

// Linhas das camadas atuais; `ignorar` tira um critério para as contagens
// ("quantos entrariam se eu ligasse isto").
function rowsDasCamadas(ignorar) {
  let base = SHEET_ROWS.filter(r => (r.nivel || 1) <= CAMADAS.detalhe);
  if (CAMADAS.detalhe === 3) base = base.concat(CATALOGO_ROWS);
  if (ignorar !== 'tipos' && TIPOS_OCULTOS.size) base = base.filter(r => !TIPOS_OCULTOS.has(tipoDe(r)));
  if (ignorar !== 'escopo' && CAMADAS.escopo === 'fronteira') base = base.filter(ehFronteira);
  return base;
}

function rowsDoModo() {
  MODO = CAMADAS.detalhe >= 2 ? 'ampliada' : 'padrao';
  ESCONDER_TRILHAS_VAZIAS = CAMADAS.escopo === 'fronteira';
  return rowsDasCamadas();
}

function vistaPadrao() {
  return CAMADAS.escopo === CAMADAS_PADRAO.escopo && CAMADAS.detalhe === CAMADAS_PADRAO.detalhe &&
    TIPOS_OCULTOS.size === TIPOS.length - 1 && !TIPOS_OCULTOS.has('linguagem');
}

/* ─── FILTRO DE TIPOS ───
   Guarda os tipos DESLIGADOS (não os ligados): um tipo novo que apareça na
   planilha entra ligado. Fica na sessão, como o modo: quem volta outro dia
   encontra a régua no padrão. */
const TIPOS_KEY = 'panorama-llms-tipos-v2';   // v2: a régua abre só com linguagem
const tiposPadrao = () => new Set(TIPOS.map(t => t.id).filter(id => id !== 'linguagem'));
let TIPOS_OCULTOS = tiposPadrao();
try {
  const salvo = JSON.parse(sessionStorage.getItem(TIPOS_KEY) || 'null');
  if (Array.isArray(salvo)) TIPOS_OCULTOS = new Set(salvo.filter(id => TIPOS.some(t => t.id === id)));
} catch (e) { /* sessionStorage indisponível */ }

function setTipoVisivel(id, visivel) {
  if (visivel) TIPOS_OCULTOS.delete(id); else TIPOS_OCULTOS.add(id);
  try { sessionStorage.setItem(TIPOS_KEY, JSON.stringify([...TIPOS_OCULTOS])); } catch (e) { /* ignora */ }
  processRows(rowsDoModo());
  preencherTiposPopover();
  atualizarBotaoTipos();
  if (window.gtag) gtag('event', 'filtro_tipos', { ocultos: [...TIPOS_OCULTOS].join(',') || 'nenhum' });
}

function mostrarTodosTipos() {
  TIPOS_OCULTOS.clear();
  try { sessionStorage.removeItem(TIPOS_KEY); } catch (e) { /* ignora */ }
  processRows(rowsDoModo());
  preencherTiposPopover();
  atualizarBotaoTipos();
}

function atualizarBotaoTipos() {
  const btn = document.getElementById('tipos-btn');
  if (!btn) return;
  const filtrando = TIPOS_OCULTOS.size > 0;
  btn.classList.toggle('is-filtering', filtrando);
  const cont = document.getElementById('tipos-count');
  if (cont) {
    cont.textContent = filtrando ? `${TIPOS.length - TIPOS_OCULTOS.size}/${TIPOS.length}` : '';
    cont.hidden = !filtrando;
  }
}

// Cada caixa mostra quantos lançamentos daquele tipo existem NO MODO ATUAL,
// antes do filtro — para o leitor saber o que vai aparecer ao ligar.
function preencherTiposPopover() {
  const lista = document.getElementById('tipos-list');
  if (!lista) return;
  const base = MODO === 'ampliada'
    ? SHEET_ROWS.concat(CATALOGO_ROWS)
    : SHEET_ROWS.filter(r => r.nivel === 1);
  const conta = {};
  base.forEach(r => { const t = tipoDe(r); conta[t] = (conta[t] || 0) + 1; });
  lista.innerHTML = '';
  TIPOS.forEach(t => {
    const li = document.createElement('li');
    const label = document.createElement('label');
    label.className = 'tipo-item';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !TIPOS_OCULTOS.has(t.id);
    cb.addEventListener('change', () => setTipoVisivel(t.id, cb.checked));
    const nome = document.createElement('span');
    nome.className = 'tipo-nome';
    nome.textContent = PANORAMA_EN ? t.en : t.pt;
    const n = document.createElement('span');
    n.className = 'tipo-n';
    n.textContent = String(conta[t.id] || 0);
    label.append(cb, nome, n);
    li.appendChild(label);
    lista.appendChild(li);
  });
  const todos = document.getElementById('tipos-todos');
  if (todos) todos.disabled = TIPOS_OCULTOS.size === 0;
}

function initTiposMenu() {
  const btn = document.getElementById('tipos-btn');
  const popover = document.getElementById('tipos-popover');
  const close = document.getElementById('tipos-close');
  const todos = document.getElementById('tipos-todos');
  if (!btn || !popover) return;

  function toggle(show) {
    popover.hidden = !show;
    btn.setAttribute('aria-expanded', String(show));
    if (show) {
      // Abre embaixo do próprio botão (no celular o CSS vira folha inferior
      // e ignora esta variável).
      const r = btn.getBoundingClientRect();
      popover.style.setProperty('--tipos-left', Math.max(8, Math.min(r.left, window.innerWidth - 296)) + 'px');
      preencherTiposPopover();
    }
  }

  btn.addEventListener('click', e => {
    e.stopPropagation();
    toggle(popover.hidden);
  });
  if (close) close.addEventListener('click', () => { toggle(false); btn.focus(); });
  if (todos) todos.addEventListener('click', mostrarTodosTipos);

  document.addEventListener('click', e => {
    if (!popover.hidden && !popover.contains(e.target) && !btn.contains(e.target)) toggle(false);
  });
  document.addEventListener('keydown', e => {
    if (!popover.hidden && e.key === 'Escape') { toggle(false); btn.focus(); }
  });

  atualizarBotaoTipos();
}

// ─── PIPELINE DE PROCESSAMENTO DAS LINHAS ───
function processRows(allRows) {
  // Dedup por data|empresa|modelo
  const seen = new Set();
  RAW = allRows.filter(r => {
    const key = `${r.date}|${r.emp}|${r.mod}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // As trilhas do modo ampliado dependem das linhas (empresa com >= 3 modelos
  // ganha faixa própria), então são remontadas a cada carga.
  ACTIVE_GROUPS = MODO === 'ampliada' ? buildExpandedGroups(RAW) : LAYOUT_GROUPS;
  marcarEscondidas();

  RAW.forEach(r => {
    const parts = r.date.split('-');
    const eventUTC = Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    r.dias = Math.round((eventUTC - CONFIG.MARCO.getTime()) / 86400000);
  });

  if (RAW.length) {
    GLOBAL_MAX_DIAS = Math.max(...RAW.map(r => r.dias)) + 60;

    // Atualiza data da última atualização
    const maxUpdateMs = Math.max(...RAW.map(r => r.updatedAt || 0));
    let finalUpdateDate = new Date();
    if (maxUpdateMs > 0 && maxUpdateMs > 946684800000) {
      finalUpdateDate = new Date(maxUpdateMs);
    }
    const dateEl = document.getElementById('last-update-date');
    if (dateEl) {
      // A data vem de um Date local, então o ISO é montado com os getters
      // locais antes de passar pelo formatador único (fmtDataBR, em data.js).
      const iso = `${finalUpdateDate.getFullYear()}-` +
        `${String(finalUpdateDate.getMonth() + 1).padStart(2, '0')}-` +
        `${String(finalUpdateDate.getDate()).padStart(2, '0')}`;
      dateEl.innerText = fmtDataBR(iso);
    }
  }

  // Popula as tracks com os eventos filtrados
  ACTIVE_GROUPS.forEach(g => {
    g.tracks.forEach(t => {
      t.events = RAW.filter(t.filter).sort((a, b) => a.dias - b.dias);
    });
  });

  updateNovidades();

  /* Só agora GLOBAL_MAX_DIAS existe, então é aqui que a escala automática é
     resolvida — antes do desenho, para não redesenhar duas vezes. Se o usuário
     já mexeu no zoom, zoomIsAuto é falso e nada disto acontece. */
  const encaixe = zoomIsAuto ? escalaDeEncaixe() : null;
  if (encaixe !== null) currentPxPerDay = encaixe;

  rebuildV2(undefined, currentPxPerDay);
  updateZoomUI();
  atualizarBotaoModo();

  if (encaixe !== null) {
    const area = document.getElementById('timeline-area');
    if (area) area.scrollLeft = 0;
  }
  refreshScrollAffordance();

  // A régua já está no DOM: se viemos do guia, salta para a empresa pedida.
  setTimeout(focusCompanyFromHash, 120);
}

// ─── DEEP-LINK VINDO DO GUIA ───
// O guia linka "index.html#emp=OpenAI&mod=GPT-5.6 Sol" quando o modelo existe
// na régua, ou só "#emp=OpenAI" quando não existe (aí abre o lançamento mais
// recente da empresa). Reusa o focusPill das Novidades, que rola a régua até a
// pílula e abre o tooltip. O nome da empresa já chega canônico via data.js.
let hashTratado = null;
function focusCompanyFromHash() {
  const hash = location.hash || '';
  // Um link é atendido uma vez: ligar uma camada depois não volta a saltar.
  if (hashTratado === hash) return;
  const readParam = re => {
    const m = hash.match(re);
    if (!m) return '';
    try { return decodeURIComponent(m[1]).trim(); } catch (e) { return ''; }
  };
  const emp = readParam(/[#&]emp=([^&]+)/);
  const mod = readParam(/[#&]mod=([^&]+)/);
  if (!emp && !mod) return;
  hashTratado = hash;

  // Procura em TODAS as camadas: o link do guia pode apontar para uma empresa
  // fora dos laboratórios de fronteira ou para um secundário.
  let hits = SHEET_ROWS.concat(CATALOGO_ROWS);
  if (emp) hits = hits.filter(r => canonicalCompany(r.emp).toUpperCase() === canonicalCompany(emp).toUpperCase());
  // Com modelo: exige nome idêntico (normalizado). Nunca aproxima — mandar para
  // o modelo errado é pior do que só posicionar na empresa.
  if (mod) {
    const exact = hits.filter(r => normModel(r.mod) === normModel(mod));
    if (exact.length) hits = exact;
  }
  if (!hits.length) return;
  // Prefere o que já está na régua; entre iguais, o mais recente e o mais curado.
  const naRegua = hits.filter(h => RAW.some(r => r.date === h.date && r.emp === h.emp && r.mod === h.mod));
  const pool = naRegua.length ? naRegua : hits;
  const latest = pool.reduce((a, b) => (b.date > a.date || (b.date === a.date && (b.nivel || 1) < (a.nivel || 1)) ? b : a));
  if (naRegua.length) focusPill(latest); else revelar(latest);
}

// ─── NOVIDADES (últimos modelos adicionados à régua) ───
const NOVIDADES_MAX = 3;
const NOVIDADES_DOT_DAYS = 14; // idade máxima (dias) p/ marcar "novo" na pílula e no botão
let NOVIDADES = [];

function updateNovidades() {
  // "Adicionado" = data de atualização da planilha (quando aprovação/automação tocou na linha)
  NOVIDADES = RAW.filter(r => r.updatedAt > 0)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, NOVIDADES_MAX);
  const cutoff = Date.now() - NOVIDADES_DOT_DAYS * 86400000;
  RAW.forEach(r => { r.isNew = false; });
  NOVIDADES.forEach(r => { r.isNew = r.updatedAt >= cutoff; });
  renderNovidades();
}

function renderNovidades() {
  const btn = document.getElementById('novidades-btn');
  const list = document.getElementById('novidades-list');
  if (!btn || !list) return;
  if (!NOVIDADES.length) { btn.hidden = true; return; }
  btn.hidden = false;

  const dot = btn.querySelector('.novidades-dot');
  if (dot) dot.hidden = !NOVIDADES.some(r => r.isNew);

  list.innerHTML = NOVIDADES.map((r, i) => {
    const color = COMPANY_COLORS[r.emp] || '#999';
    const fonte = r.ref && /^https?:\/\//.test(r.ref)
      ? `<a class="nv-fonte" href="${escapeXml(r.ref)}" target="_blank" rel="noopener">fonte ↗</a>`
      : '';
    return `<li>
      <button type="button" class="nv-item" data-nv="${i}" title="Localizar na régua">
        <span class="nv-swatch" style="background:${color}" aria-hidden="true"></span>
        <span class="nv-body">
          <span class="nv-model">${escapeXml(r.mod)}</span>
          <span class="nv-meta">${escapeXml(r.emp)} · ${fmtFull(r.date)}</span>
          ${r.impact ? `<span class="nv-impact">${escapeXml(r.impact)}</span>` : ''}
        </span>
      </button>
      ${fonte}
    </li>`;
  }).join('');

  list.querySelectorAll('.nv-item').forEach(b => {
    b.addEventListener('click', () => focusPill(NOVIDADES[+b.dataset.nv]));
  });
}

// Rola a timeline até a pílula do evento, dá um flash nela e abre o tooltip
function focusPill(ev) {
  toggleNovidades(false);
  const slider = document.getElementById('timeline-area');
  if (!slider) return;

  let pillId = null;
  for (const id in window.tooltipData) {
    const d = window.tooltipData[id];
    if (d.date === ev.date && d.emp === ev.emp && d.mod === ev.mod) { pillId = id; break; }
  }
  if (!pillId) return;
  const el = document.querySelector(`[data-pill-id="${pillId}"]`);
  if (!el) return;

  const x = CONFIG.PAD_L + Math.round(ev.dias * currentPxPerDay);
  slider.scrollTo({ left: Math.max(0, x - slider.clientWidth / 2), behavior: 'smooth' });

  setTimeout(() => {
    // Ajusta o scroll vertical se a pílula estiver fora da janela visível
    const areaRect = slider.getBoundingClientRect();
    let rect = el.getBoundingClientRect();
    if (rect.top < areaRect.top + 8 || rect.bottom > areaRect.bottom - 8) {
      slider.scrollTop += rect.top - areaRect.top - slider.clientHeight / 2 + rect.height / 2;
      rect = el.getBoundingClientRect();
    }
    showTip({ clientX: rect.left + rect.width / 2, clientY: rect.top }, pillId);
    el.classList.add('pill-flash');
    setTimeout(() => el.classList.remove('pill-flash'), 1800);
  }, 450);
}

function toggleNovidades(show) {
  const btn = document.getElementById('novidades-btn');
  const popover = document.getElementById('novidades-popover');
  if (!popover) return;
  popover.hidden = !show;
  if (btn) btn.setAttribute('aria-expanded', String(show));
}

function initNovidadesPopover() {
  const btn = document.getElementById('novidades-btn');
  const popover = document.getElementById('novidades-popover');
  const close = document.getElementById('novidades-close');
  if (!btn || !popover) return;

  btn.addEventListener('click', e => {
    e.stopPropagation();
    toggleNovidades(popover.hidden);
  });
  if (close) close.addEventListener('click', () => toggleNovidades(false));

  document.addEventListener('click', e => {
    if (!popover.hidden && !popover.contains(e.target) && !btn.contains(e.target)) {
      toggleNovidades(false);
    }
  });
  document.addEventListener('keydown', e => {
    if (!popover.hidden && e.key === 'Escape') toggleNovidades(false);
  });
}

/* ═══════════════════════════════════════════════════════════════
   TROCA DE MODO (régua padrão ↔ régua ampliada)
   ═══════════════════════════════════════════════════════════════ */

function modoSalvo() {
  try {
    if (/[#&]modo=ampliada/.test(location.hash || '')) return 'ampliada';
    return sessionStorage.getItem(CONFIG.MODO_KEY) === 'ampliada' ? 'ampliada' : 'padrao';
  } catch (e) {
    return 'padrao';
  }
}

function salvarModo(modo) {
  try { sessionStorage.setItem(CONFIG.MODO_KEY, modo); } catch (e) { /* ignora */ }
}

// Compatibilidade: o antigo "Régua ampliada" é o nível 3 com todas as empresas e tipos.
async function setModo(modo) {
  if (modo === 'ampliada') {
    CAMADAS.escopo = 'todas';
    TIPOS_OCULTOS = new Set();
    return setDetalhe(3);
  }
  return setDetalhe(1);
}

async function setDetalhe(detalhe) {
  const modo = detalhe >= 2 ? 'ampliada' : 'padrao';
  CAMADAS.detalhe = detalhe;
  salvarCamadas();
  const btn = document.getElementById('modo-btn');

  if (detalhe === 3 && catalogoEstado !== 'ok') {
    if (btn) { btn.classList.add('is-loading'); btn.disabled = true; }
    showLoading();
    const ok = await carregarCatalogo();
    if (btn) { btn.classList.remove('is-loading'); btn.disabled = false; }
    hideLoading();
    if (!ok) {
      // Sem catálogo, a ampliada ainda tem o nível 2 (planilha) para mostrar —
      // mas o usuário precisa saber que o censo automático não entrou.
      mostrarAvisoModo(PANORAMA_EN
        ? 'The Artificial Analysis catalog could not be loaded. The expanded timeline is showing curated releases only.'
        : 'Não foi possível carregar o catálogo da Artificial Analysis. A régua ampliada está mostrando só os lançamentos curados.');
    }
  }

  MODO = modo;
  atualizarBotaoModo();
  processRows(rowsDoModo());
  renderCamadas();

  // Voltar para a padrão com a régua rolada lá embaixo deixaria o usuário
  // olhando para o vazio: a ampliada é muito mais alta.
  const area = document.getElementById('timeline-area');
  if (area && modo === 'padrao') area.scrollTop = 0;

  if (window.gtag) gtag('event', 'troca_modo_regua', { modo: 'detalhe-' + detalhe });
}

function atualizarBotaoModo() {
  const btn = document.getElementById('modo-btn');
  if (!btn) return;
  const on = MODO === 'ampliada';
  btn.classList.toggle('is-on', on);
  btn.setAttribute('aria-pressed', String(on));
  const cont = document.getElementById('modo-count');
  if (cont) {
    cont.textContent = on ? String(RAW.length) : '';
    cont.hidden = !on;
  }
}

function mostrarAvisoModo(msg) {
  const el = document.getElementById('modo-aviso');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  setTimeout(() => { el.hidden = true; }, 8000);
}

function toggleModoPopover(show) {
  const pop = document.getElementById('modo-popover');
  const btn = document.getElementById('modo-info');
  if (!pop) return;
  pop.hidden = !show;
  if (btn) btn.setAttribute('aria-expanded', String(show));
  if (show) preencherModoPopover();
}

// A explicação cita números reais (quantos modelos, de quando é o catálogo) em
// vez de só prometer "mais modelos" — é o que deixa o leitor calibrar confiança.
function preencherModoPopover() {
  const el = document.getElementById('modo-fonte');
  if (!el) return;
  if (catalogoEstado === 'ok') {
    const data = CATALOGO_META.fetched_at ? fmtFull(CATALOGO_META.fetched_at.slice(0, 10)) : '—';
    el.textContent = PANORAMA_EN
      ? `Catalog loaded: ${CATALOGO_META.total} models, collected on ${data}.`
      : `Catálogo carregado: ${CATALOGO_META.total} modelos, coletados em ${data}.`;
  } else {
    el.textContent = PANORAMA_EN
      ? 'The catalog is downloaded when you enable this mode for the first time.'
      : 'O catálogo é baixado quando você liga o modo pela primeira vez.';
  }
}

function initModoControls() {
  const btn = document.getElementById('modo-btn');
  const info = document.getElementById('modo-info');
  const close = document.getElementById('modo-close');
  const pop = document.getElementById('modo-popover');

  if (btn) {
    btn.addEventListener('click', () => {
      const indo = MODO === 'padrao' ? 'ampliada' : 'padrao';
      setModo(indo);
      // Primeira vez que liga: abre a explicação sozinha. Um botão que muda a
      // régua inteira sem dizer o que mudou é uma armadilha.
      if (indo === 'ampliada') {
        try {
          if (!localStorage.getItem('panorama-llms-modo-explicado')) {
            localStorage.setItem('panorama-llms-modo-explicado', '1');
            toggleModoPopover(true);
          }
        } catch (e) { /* localStorage indisponível */ }
      }
    });
  }

  if (info) {
    info.addEventListener('click', e => {
      e.stopPropagation();
      toggleModoPopover(pop && pop.hidden);
    });
  }
  if (close) close.addEventListener('click', () => toggleModoPopover(false));

  document.addEventListener('click', e => {
    if (pop && !pop.hidden && !pop.contains(e.target) && e.target !== info) toggleModoPopover(false);
  });
  document.addEventListener('keydown', e => {
    if (pop && !pop.hidden && e.key === 'Escape') toggleModoPopover(false);
  });

  atualizarBotaoModo();
}

// ─── ESTADOS DE ERRO E LOADING ───
function showError(message) {
  hideLoading();
  const wrap = document.getElementById('svg-wrap');
  wrap.innerHTML = `
    <div class="error-state">
      <h2>Não foi possível carregar os dados</h2>
      <p>${escapeXml(message)}</p>
      <button onclick="loadSheetData()">Tentar novamente</button>
    </div>
  `;
}

function showLoading() {
  const loader = document.getElementById('timeline-loading');
  if (loader) loader.classList.add('visible');
}

function hideLoading() {
  const loader = document.getElementById('timeline-loading');
  if (loader) loader.classList.remove('visible');
}

// ─── CARREGAMENTO PRINCIPAL ───
async function loadSheetData() {
  showLoading();

  // Tenta usar cache primeiro (instantâneo)
  const cached = readCache();
  if (cached) {
    SHEET_ROWS = cached.rows;
    processRows(rowsDoModo());
    hideLoading();
    // Mas continua atualizando em background
    fetchFresh(true).catch(() => { /* silencioso, já temos cache */ });
    return;
  }

  try {
    await fetchFresh(false);
    hideLoading();
  } catch (e) {
    console.error('Falha ao carregar planilha:', e);
    hideLoading();
    showError((PANORAMA_EN
      ? 'Check your connection and whether the spreadsheet is public. Error: '
      : 'Verifique sua conexão e se a planilha está pública. Erro: ') + (e.message || (PANORAMA_EN ? 'unknown' : 'desconhecido')));
  }
}

// Normaliza nome de cabeçalho ("data_atualizacao" → "dataatualizacao")
function normHeader(s) {
  return String(s == null ? '' : s).trim().toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

async function fetchFresh(silent) {
  const allRows = [];
  for (const tab of CONFIG.SHEET_TABS) {
    const data = await gvizFetch(tab);
    if (!data || !data.table || !data.table.rows) continue;

    // Localiza colunas por nome, com fallback nas posições históricas. O gviz
    // às vezes põe o cabeçalho nos rótulos (`cols`) e às vezes devolve como 1ª
    // linha de dados; lê os dois.
    const headerCells = (data.table.rows[0] && data.table.rows[0].c) || [];
    const colIdx = {};
    (data.table.cols || []).forEach((col, i) => {
      const n = normHeader(col && col.label);
      if (n && colIdx[n] === undefined) colIdx[n] = i;
    });
    headerCells.forEach((cell, i) => {
      const n = normHeader(cell && cell.v);
      if (n && colIdx[n] === undefined) colIdx[n] = i;
    });
    const iGrupo = colIdx.grupo !== undefined ? colIdx.grupo : -1;
    const iTimestamp = colIdx.timestamp !== undefined ? colIdx.timestamp : 9;
    const iUpdated = colIdx.dataatualizacao !== undefined ? colIdx.dataatualizacao : 10;
    const iCategoria = colIdx.categoria !== undefined ? colIdx.categoria : -1;

    const rows = data.table.rows.slice(1); // pula header

    for (const row of rows) {
      const c = row.c;
      if (!c || !c[0] || !c[1] || !c[2]) continue;

      const emp = c[1] ? String(c[1].v || '') : '';
      const mod = c[2] ? String(c[2].v || '') : '';
      const impact = c[3] ? String(c[3].v || '') : '';
      const ref = c[4] ? String(c[4].v || '') : '';
      const status = c[5] ? String(c[5].v || '').toLowerCase() : '';

      /* Dois status entram na régua, com pesos diferentes:
           publicado  → nível 1, marco, aparece nos dois modos
           secundario → nível 2, curado mas não é marco, só na régua ampliada
         Qualquer outro (pendente, rejeitado, vazio) continua fora. O gate
         humano não muda: `secundario` também só existe depois de alguém
         aprovar na PWA. */
      const nivel = status === 'publicado' ? 1 : status === 'secundario' ? 2 : 0;
      if (!nivel) continue;
      if (!emp || !mod) continue;

      const date = parseSheetDate(c[0].v);
      if (!date) continue;

      const grupo = iGrupo >= 0 && c[iGrupo] ? String(c[iGrupo].v || '') : '';
      const addedAt = c[iTimestamp] && c[iTimestamp].v ? parseSheetTimestamp(c[iTimestamp].v) : 0;
      const updatedAt = c[iUpdated] && c[iUpdated].v ? parseSheetTimestamp(c[iUpdated].v) : 0;

      const tipo = tipoDaCategoria(iCategoria >= 0 && c[iCategoria] ? c[iCategoria].v : '');

      allRows.push({ date, emp, mod, impact, ref, grupo, addedAt, updatedAt, nivel, tipo });
    }
  }

  if (PANORAMA_EN) await aplicarTraducoes(allRows);

  writeCache(allRows);
  SHEET_ROWS = allRows;
  // O catálogo já em memória foi deduplicado contra a planilha ANTERIOR; com
  // linhas novas, um modelo pode ter passado a existir dos dois lados.
  if (catalogoEstado === 'ok') CATALOGO_ROWS = deduplicarCatalogo(CATALOGO_BRUTO);
  processRows(rowsDoModo());
}

/* ═══════════════════════════════════════════════════════════════
   TRADUÇÃO DOS LANÇAMENTOS (só a régua inglesa)
   ═══════════════════════════════════════════════════════════════

   A régua inglesa desenha exatamente os mesmos lançamentos da portuguesa: a
   aba `Lancamentos` é a fonte única de QUAIS lançamentos existem, nos dois
   idiomas. A aba `Lancamentos_EN` não é uma segunda lista — é uma camada de
   tradução, casada linha a linha por empresa+modelo, e o único campo que ela
   precisa trazer é `impacto` (data, empresa, modelo e grupo não se traduzem).

   A consequência é a que interessa: um lançamento novo aparece em inglês no
   MESMO dia em que entra na planilha. Se a tradução ainda não existir, ele
   aparece com a frase de impacto em português e marcado como não traduzido,
   em vez de simplesmente não existir na régua inglesa. A aba pode estar vazia,
   incompleta ou fora do ar — nenhum desses casos esconde um lançamento. */
function chaveLancamento(emp, mod) {
  return `${canonicalCompany(emp).toUpperCase()}|${chaveModelo(mod)}`;
}

function lerTraducoes(data) {
  const mapa = new Map();
  const linhas = (data && data.table && data.table.rows) || [];
  if (!linhas.length) return mapa;

  // Mesma convenção da aba portuguesa: a 1ª linha vem como dado e é o cabeçalho.
  // Aceita os nomes nos dois idiomas para não obrigar quem edita a aba inglesa
  // a escrever cabeçalho em português.
  const colIdx = {};
  ((linhas[0] && linhas[0].c) || []).forEach((cell, i) => {
    const n = normHeader(cell && cell.v);
    if (n && colIdx[n] === undefined) colIdx[n] = i;
  });
  const acha = (...nomes) => {
    for (const n of nomes) if (colIdx[n] !== undefined) return colIdx[n];
    return -1;
  };
  const iEmp = acha('empresa', 'company');
  const iMod = acha('modelo', 'model');
  const iImpact = acha('impacto', 'impact');
  if (iEmp < 0 || iMod < 0 || iImpact < 0) {
    console.warn('Lancamentos_EN: expected columns company/model/impact were not found.');
    return mapa;
  }

  for (const row of linhas.slice(1)) {
    const c = row.c;
    if (!c) continue;
    const emp = c[iEmp] ? String(c[iEmp].v || '').trim() : '';
    const mod = c[iMod] ? String(c[iMod].v || '').trim() : '';
    const impact = c[iImpact] ? String(c[iImpact].v || '').trim() : '';
    if (!emp || !mod || !impact) continue;
    mapa.set(chaveLancamento(emp, mod), impact);
  }
  return mapa;
}

async function aplicarTraducoes(rows) {
  let data = null;
  try {
    data = await gvizFetch(CONFIG.SHEET_TAB_EN);
  } catch (e) {
    // Aba ausente, vazia ou fora do ar: a régua inglesa segue com o texto
    // português marcado. Nunca é motivo para falhar o carregamento.
    console.warn('Lancamentos_EN unavailable; falling back to the Portuguese text.', e);
  }
  const traducoes = data ? lerTraducoes(data) : new Map();
  for (const r of rows) {
    const traduzido = traducoes.get(chaveLancamento(r.emp, r.mod));
    if (traduzido) r.impact = traduzido;
    else r.untranslated = true;
  }
}

/* ═══════════════════════════════════════════════════════════════
   NÍVEL 3 — o catálogo da Artificial Analysis
   ═══════════════════════════════════════════════════════════════ */

let CATALOGO_BRUTO = [];   // como veio do arquivo, antes do dedup

/* Um mesmo modelo pode ter nome diferente na planilha e na AA — MODEL_ALIASES
   (aplicado dentro de normModel) resolve os casos conhecidos.

   Esta função cuida do resto: nome de linha que cita mais de um modelo. A
   convenção da planilha é UMA linha por modelo, mas nada impede alguém de
   escrever "X / Y" de novo, e aí a pílula compacta do catálogo apareceria ao
   lado do marco que já representa o mesmo lançamento. Quebrar por "/", "+" e
   parênteses é a rede de segurança para isso. */
/* normModel() apaga toda pontuação, e para o resto do sistema isso é o certo
   ("GPT-4" e "GPT 4" são o mesmo modelo). Aqui não: "Command-R+" e "Command-R"
   são modelos DIFERENTES da Cohere, e achatar os dois na mesma chave faria um
   sumir do censo sem deixar rastro — exatamente o erro que a régua ampliada
   existe para não cometer. Por isso o "+" vira palavra antes de normalizar.
   Nenhuma chave de MODEL_ALIASES tem "+", então os apelidos continuam valendo. */
function chaveModelo(nome) {
  return normModel(String(nome == null ? '' : nome).replace(/\+/g, ' plus '));
}

function partesDoNome(mod) {
  const bruto = String(mod == null ? '' : mod).trim();
  if (!bruto) return [];
  const candidatos = new Set([bruto]);
  const semParenteses = bruto.replace(/\([^)]*\)/g, ' ').trim();
  if (semParenteses) candidatos.add(semParenteses);
  (bruto.match(/\(([^)]*)\)/g) || []).forEach(p => candidatos.add(p.slice(1, -1)));

  const partes = new Set();
  candidatos.forEach(c => {
    partes.add(c.trim());
    // "+" só separa quando está cercado de espaço ("Large 3 + Ministral 3");
    // colado, faz parte do nome ("Command-R+") e não pode ser ponto de corte.
    c.split(/\s*\/\s*|\s+\+\s+/).forEach(x => {
      const t = x.trim();
      if (t) partes.add(t);
    });
  });

  return [...partes].filter(Boolean);
}

// Chaves "EMPRESA|modelo" de tudo que a curadoria já cobre (níveis 1 e 2).
function chavesCuradas(rows) {
  const set = new Set();
  rows.forEach(r => {
    const emp = canonicalCompany(r.emp).toUpperCase();
    partesDoNome(r.mod).forEach(p => set.add(`${emp}|${chaveModelo(p)}`));
  });
  return set;
}

function deduplicarCatalogo(modelos) {
  const curadas = chavesCuradas(SHEET_ROWS);
  const marcoMs = CONFIG.MARCO.getTime();
  const vistos = new Set();

  return modelos.filter(m => {
    const emp = canonicalCompany(m.emp).toUpperCase();
    const chave = `${emp}|${chaveModelo(m.mod)}`;
    if (curadas.has(chave) || vistos.has(chave)) return false;
    vistos.add(chave);
    // Nada antes do marco zero: a régua começa em 30/nov/2022 e uma pílula com
    // "dias" negativo seria desenhada por cima da calha de rótulos.
    return new Date(m.date + 'T00:00:00').getTime() >= marcoMs;
  });
}

// Baixa o catálogo uma única vez, sob demanda. A régua padrão nunca paga por
// isto: quem não liga o modo ampliado não baixa o arquivo.
async function carregarCatalogo() {
  if (catalogoEstado === 'ok' || catalogoEstado === 'carregando') return catalogoEstado === 'ok';
  catalogoEstado = 'carregando';
  try {
    const res = await fetch(CONFIG.CATALOGO_URL, { cache: 'no-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    const lista = Array.isArray(json.modelos) ? json.modelos : [];
    if (!lista.length) throw new Error('catálogo vazio');

    CATALOGO_BRUTO = lista
      .filter(m => m && m.mod && m.emp && /^\d{4}-\d{2}-\d{2}$/.test(String(m.date || '')))
      .map(m => ({
        date: String(m.date),
        emp: canonicalCompany(m.emp),
        mod: String(m.mod),
        impact: '',
        ref: json.source_url || '',
        grupo: '',
        addedAt: 0,
        updatedAt: 0,
        nivel: 3,
        tipo: 'linguagem',
        score: typeof m.score === 'number' ? m.score : null
      }));
    CATALOGO_ROWS = deduplicarCatalogo(CATALOGO_BRUTO);
    CATALOGO_META = { fetched_at: json.fetched_at || '', total: CATALOGO_BRUTO.length };
    catalogoEstado = 'ok';
    return true;
  } catch (e) {
    console.error('Falha ao carregar o catálogo da régua ampliada:', e);
    catalogoEstado = 'erro';
    return false;
  }
}

let CATALOGO_META = { fetched_at: '', total: 0 };

// ─── TOOLTIP ───
let hideTipTimeout;
let activeTooltipId = null;

function getTooltip() {
  return document.getElementById('tooltip');
}

function showTip(e, id) {
  clearTimeout(hideTipTimeout);
  const ev = window.tooltipData[id];
  if (!ev) return;

  activeTooltipId = id;
  const tooltip = getTooltip();

  document.getElementById('tt-date').textContent = fmtFull(ev.date);
  document.getElementById('tt-day').textContent = (PANORAMA_EN ? '+ Day ' : '+ Dia ') + ev.dias;
  document.getElementById('tt-model').textContent = ev.mod;
  document.getElementById('tt-model').style.color = ev.color;
  document.getElementById('tt-company').textContent = ev.emp;
  document.getElementById('tt-impact').textContent = ev.impact || '—';

  /* Proveniência: quem lê a régua ampliada precisa saber, pílula a pílula, se
     aquilo passou por curadoria humana ou veio do censo automático. Sem isso a
     ampliada empresta a credibilidade da curadoria a dados que não a têm. */
  const fonteEl = document.getElementById('tt-fonte');
  if (fonteEl) {
    const partes = [];
    if (ev.nivel === 3) {
      const nota = ev.score != null ? ` · Intelligence Index ${ev.score}` : '';
      partes.push(PANORAMA_EN
        ? `Artificial Analysis catalog — no editorial review${nota}`
        : `Catálogo Artificial Analysis — sem curadoria editorial${nota}`);
    } else if (ev.nivel === 2) {
      partes.push(PANORAMA_EN
        ? 'Curated release, classified as secondary'
        : 'Lançamento curado, classificado como secundário');
    }
    /* Lançamento curado que ainda não passou pela aba de tradução: ele APARECE
       na régua inglesa, com a frase de impacto em português, e diz isso. O
       nível 3 fica de fora porque o catálogo não tem prosa a traduzir. */
    if (PANORAMA_EN && ev.untranslated && ev.nivel !== 3) {
      partes.push('impact summary not yet translated');
    }
    if (partes.length) {
      fonteEl.textContent = partes.join(' · ');
      fonteEl.hidden = false;
    } else {
      fonteEl.hidden = true;
    }
  }

  // Mede posição da pílula alvo para posicionar a seta
  const target = e.target && e.target.closest ? e.target.closest('.pill-group') : null;
  const targetRect = target ? target.getBoundingClientRect() : null;

  tooltip.classList.add('visible');

  requestAnimationFrame(() => {
    const rect = tooltip.getBoundingClientRect();
    const margin = 16;
    const arrow = tooltip.querySelector('.tooltip-arrow');

    let anchorX = e.clientX;
    let anchorY = targetRect ? targetRect.top : e.clientY;

    // Default: tooltip abaixo do alvo, centralizado horizontalmente
    let left = anchorX - rect.width / 2;
    let top = anchorY + (targetRect ? targetRect.height : 0) + 14;

    // Não vaza pela direita
    if (left + rect.width > window.innerWidth - margin) {
      left = window.innerWidth - rect.width - margin;
    }
    // Não vaza pela esquerda
    if (left < margin) left = margin;

    // Se não couber abaixo, coloca acima
    let placeAbove = false;
    if (top + rect.height > window.innerHeight - margin) {
      placeAbove = true;
      top = (targetRect ? targetRect.top : e.clientY) - rect.height - 14;
    }
    if (top < margin) top = margin;

    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';

    if (arrow) {
      arrow.classList.toggle('above', placeAbove);
      const arrowOffset = Math.max(10, Math.min(rect.width - 10, anchorX - left));
      arrow.style.left = arrowOffset + 'px';
    }
  });
}

function hideTip(immediate) {
  if (immediate) {
    clearTimeout(hideTipTimeout);
    getTooltip().classList.remove('visible');
    activeTooltipId = null;
    return;
  }
  hideTipTimeout = setTimeout(() => {
    getTooltip().classList.remove('visible');
    activeTooltipId = null;
  }, 300);
}

// ─── HANDLERS DAS PÍLULAS ───
function attachPillHandlers() {
  attachMoreRowHandlers();
  const pills = document.querySelectorAll('.pill-group');
  pills.forEach(pill => {
    const id = pill.getAttribute('data-pill-id');

    pill.addEventListener('mouseenter', e => {
      if (!isDragging && !justDragged) showTip(e, id);
    });
    pill.addEventListener('mouseleave', () => hideTip(false));

    pill.addEventListener('click', e => {
      if (justDragged) return; // ignora click após drag
      e.stopPropagation();
      showTip(e, id);
      // Google Analytics: registra qual modelo foi clicado
      if (window.gtag) {
        const ev = window.tooltipData && window.tooltipData[id];
        gtag('event', 'clique_modelo', {
          modelo: ev ? ev.mod : id,
          empresa: ev ? ev.emp : undefined
        });
      }
    });

    pill.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const rect = pill.getBoundingClientRect();
        showTip({ clientX: rect.left + rect.width / 2, clientY: rect.top }, id);
      } else if (e.key === 'Escape') {
        hideTip(true);
      }
    });
  });
}

// Fechar tooltip clicando fora
document.addEventListener('click', e => {
  if (!activeTooltipId) return;
  const tooltip = getTooltip();
  if (tooltip.contains(e.target)) return;
  if (e.target.closest('.pill-group')) return;
  hideTip(true);
});

// ESC fecha tooltip
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && activeTooltipId) {
    hideTip(true);
  }
});

// Botão X do tooltip (mobile)
document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = document.getElementById('tt-close');
  if (closeBtn) closeBtn.addEventListener('click', () => hideTip(true));
  initHelpPopover();
  initNovidadesPopover();
  initExportMenu();
});

/* Menu de exportação. Mesma mecânica dos outros painéis: clique fora e Esc
   fecham. O menu NÃO fecha ao escolher um formato — o próprio botão vira
   "Gerando HD…" enquanto o PNG é rasterizado, e sumir com ele levaria junto o
   único sinal de que alguma coisa está acontecendo. */
function initExportMenu() {
  const btn = document.getElementById('export-btn');
  const popover = document.getElementById('export-popover');
  const close = document.getElementById('export-close');
  if (!btn || !popover) return;

  function toggle(show) {
    popover.hidden = !show;
    btn.setAttribute('aria-expanded', String(show));
  }

  btn.addEventListener('click', e => {
    e.stopPropagation();
    toggle(popover.hidden);
  });

  if (close) close.addEventListener('click', () => {
    toggle(false);
    btn.focus();
  });

  document.addEventListener('click', e => {
    if (!popover.hidden && !popover.contains(e.target) && !btn.contains(e.target)) {
      toggle(false);
    }
  });

  document.addEventListener('keydown', e => {
    if (!popover.hidden && e.key === 'Escape') {
      toggle(false);
      btn.focus();
    }
  });
}

// ─── DRAG-TO-PAN (com threshold para não atrapalhar clicks) ───
let isDragging = false;
let justDragged = false;
let dragStartX = 0;
let dragStartY = 0;
let dragStartScroll = 0;
const DRAG_THRESHOLD = 5;

function initDragPan() {
  const slider = document.getElementById('timeline-area');
  if (!slider) return;

  slider.addEventListener('mousedown', e => {
    // Não inicia drag se foi clique numa pílula, link ou controle de zoom
    if (e.target.closest('.pill-group') || e.target.closest('a') || e.target.closest('.zoom-control')) return;
    isDragging = false;
    justDragged = false;
    dragStartX = e.pageX;
    dragStartY = e.pageY;
    dragStartScroll = slider.scrollLeft;
    slider._mouseDown = true;
  });

  slider.addEventListener('mousemove', e => {
    if (!slider._mouseDown) return;
    const dx = e.pageX - dragStartX;
    const dy = e.pageY - dragStartY;
    if (!isDragging && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
      isDragging = true;
      slider.classList.add('is-dragging');
    }
    if (isDragging) {
      e.preventDefault();
      slider.scrollLeft = dragStartScroll - dx;
    }
  });

  function endDrag() {
    if (slider._mouseDown && isDragging) {
      justDragged = true;
      setTimeout(() => { justDragged = false; }, 50);
    }
    slider._mouseDown = false;
    isDragging = false;
    slider.classList.remove('is-dragging');
  }

  slider.addEventListener('mouseup', endDrag);
  slider.addEventListener('mouseleave', endDrag);
}

// ─── ZOOM E AJUSTE À TELA ───
function updateZoomUI() {
  const label = document.getElementById('zoom-label');
  const slider = document.getElementById('zoom-slider');
  const fit = document.getElementById('zoom-fit');
  if (label) label.textContent = getZoomLabel();
  if (slider) slider.value = currentPxPerDay;
  // "Tela" é estado, não só ação: marcado enquanto a escala for a automática.
  if (fit) {
    fit.classList.toggle('is-on', zoomIsAuto);
    fit.setAttribute('aria-pressed', String(zoomIsAuto));
  }
}

function setZoom(v, opts = {}) {
  const next = clampZoom(v);
  const mesmaEscala = next === currentPxPerDay;

  zoomIsAuto = !!opts.auto;
  currentPxPerDay = next;
  saveZoom();
  updateZoomUI();
  if (mesmaEscala) return;

  // Memoriza a posição proporcional do scroll para tentar manter o ponto de vista
  const slider = document.getElementById('timeline-area');
  let relativeScroll = 0;
  if (slider && slider.scrollWidth > slider.clientWidth) {
    relativeScroll = slider.scrollLeft / (slider.scrollWidth - slider.clientWidth);
  }

  rebuildV2(undefined, currentPxPerDay);

  // Restaura a posição proporcional após o novo SVG ser renderizado
  if (slider && !opts.skipScroll) {
    requestAnimationFrame(() => {
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      if (maxScroll > 0) {
        slider.scrollLeft = relativeScroll * maxScroll;
      }
      refreshScrollAffordance();
    });
  }
}

function zoomIn() {
  setZoom(currentPxPerDay + CONFIG.ZOOM_STEP);
}

function zoomOut() {
  setZoom(currentPxPerDay - CONFIG.ZOOM_STEP);
}

/* Escala em que a régua inteira cabe na largura visível. Devolve só o número:
   quem chama decide se redesenha agora (fitToScreen) ou se aproveita o
   redesenho que já vai acontecer de qualquer jeito (processRows). */
function escalaDeEncaixe() {
  const slider = document.getElementById('timeline-area');
  if (!slider || !GLOBAL_MAX_DIAS) return null;
  const padding = CONFIG.PAD_L + CONFIG.PAD_R + 40;
  /* O piso de 240px (era 400) só importa em tela estreita: ali a conta dá uma
     escala menor que MIN_PX_PER_DAY e o clamp assume. Sem isso, o cálculo
     fingia ter 400px de espaço que não existiam e a régua saía mais larga do
     que o necessário justamente onde cada pixel conta. */
  const available = Math.max(240, slider.clientWidth - padding);
  return clampZoom(available / GLOBAL_MAX_DIAS);
}

function fitToScreen() {
  const slider = document.getElementById('timeline-area');
  const alvo = escalaDeEncaixe();
  if (!slider || alvo === null) return;
  setZoom(alvo, { skipScroll: true, auto: true });
  requestAnimationFrame(() => {
    slider.scrollLeft = 0;
    refreshScrollAffordance();
  });
}

function initZoomControls() {
  const btnIn = document.getElementById('zoom-in');
  const btnOut = document.getElementById('zoom-out');
  const btnFit = document.getElementById('zoom-fit');
  const slider = document.getElementById('zoom-slider');

  if (btnIn) btnIn.addEventListener('click', zoomIn);
  if (btnOut) btnOut.addEventListener('click', zoomOut);
  if (btnFit) btnFit.addEventListener('click', fitToScreen);
  if (slider) {
    slider.min = CONFIG.MIN_PX_PER_DAY;
    slider.max = CONFIG.MAX_PX_PER_DAY;
    slider.step = CONFIG.ZOOM_STEP;
    slider.value = currentPxPerDay;
    let debounce;
    slider.addEventListener('input', e => {
      clearTimeout(debounce);
      debounce = setTimeout(() => setZoom(parseFloat(e.target.value)), 40);
    });
  }

  // Ctrl/Cmd + scroll para zoom (desktop)
  window.addEventListener('wheel', e => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? -CONFIG.ZOOM_STEP : CONFIG.ZOOM_STEP;
    setZoom(currentPxPerDay + delta);
  }, { passive: false });

  // Atalhos de teclado: +/- e 0
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      zoomIn();
    } else if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      zoomOut();
    } else if (e.key === '0') {
      e.preventDefault();
      fitToScreen();
    }
  });
}

/* ═══════════════════════════════════════════════════════════════
   AFFORDANCE DE ROLAGEM
   ═══════════════════════════════════════════════════════════════
   O painel de ajuda ensinava "arraste horizontalmente ou use a barra de
   rolagem". Affordance que precisa de manual não é affordance. Aqui ela passa
   a ser visível: a borda esfumaça onde há conteúdo cortado, aparecem setas
   clicáveis (e focalizáveis pelo teclado) e uma etiqueta diz QUAL trecho de
   tempo está na tela — numa linha do tempo, "onde estou" é uma data, não uma
   porcentagem de barra de rolagem.
   ═══════════════════════════════════════════════════════════════ */

// Data correspondente a uma coordenada x do SVG (inverso de xOf, em render.js)
function dataNoX(x) {
  const dias = (x - CONFIG.PAD_L) / currentPxPerDay;
  const ms = CONFIG.MARCO.getTime() + dias * 86400000;
  return new Date(ms);
}

function rotuloMesAno(d) {
  return `${MESES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

let affordanceRaf = 0;

function refreshScrollAffordance() {
  const shell = document.getElementById('timeline-shell');
  const area = document.getElementById('timeline-area');
  if (!shell || !area) return;

  const maxX = area.scrollWidth - area.clientWidth;
  const x = area.scrollLeft;
  const temEsquerda = x > 4;
  const temDireita = x < maxX - 4;

  shell.classList.toggle('can-left', temEsquerda);
  shell.classList.toggle('can-right', temDireita);

  const pos = document.getElementById('tl-pos');
  if (pos) {
    if (maxX > 4 && GLOBAL_MAX_DIAS) {
      const fim = CONFIG.MARCO.getTime() + GLOBAL_MAX_DIAS * 86400000;
      const de = new Date(Math.max(CONFIG.MARCO.getTime(), dataNoX(x).getTime()));
      const ate = new Date(Math.min(fim, dataNoX(x + area.clientWidth).getTime()));
      pos.textContent = `${rotuloMesAno(de)} — ${rotuloMesAno(ate)}`;
    } else {
      pos.textContent = '';
    }
  }

  // Sombra na régua fixa só depois que ela realmente descola do topo
  const ruler = document.getElementById('tl-ruler');
  if (ruler) ruler.classList.toggle('is-stuck', area.scrollTop > 2);
}
window.refreshScrollAffordance = refreshScrollAffordance;

function agendarAffordance() {
  if (affordanceRaf) return;
  affordanceRaf = requestAnimationFrame(() => {
    affordanceRaf = 0;
    refreshScrollAffordance();
  });
}

function initScrollAffordance() {
  const shell = document.getElementById('timeline-shell');
  const area = document.getElementById('timeline-area');
  if (!shell || !area) return;

  area.addEventListener('scroll', agendarAffordance, { passive: true });

  shell.querySelectorAll('.tl-arrow').forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.dir === 'left' ? -1 : 1;
      area.scrollBy({ left: dir * Math.round(area.clientWidth * 0.82), behavior: 'smooth' });
    });
  });

  // Setas do teclado: navegação sem mouse e sem barra de rolagem.
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.matches && e.target.matches('input, textarea, select')) return;
    const passo = Math.round(area.clientWidth * 0.82);
    if (e.key === 'ArrowRight') {
      area.scrollBy({ left: passo, behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft') {
      area.scrollBy({ left: -passo, behavior: 'smooth' });
    } else if (e.key === 'Home') {
      area.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (e.key === 'End') {
      area.scrollTo({ left: area.scrollWidth, behavior: 'smooth' });
    } else {
      return;
    }
    e.preventDefault();
  });

  refreshScrollAffordance();
}

/* Altura real do cromo (cabeçalho, que já contém as abas, + controles). Os
   painéis flutuantes usavam um chute fixo de 160px e, no mobile, onde o cromo
   passa de 300px, abriam por cima da navegação que deveriam respeitar. */
function syncChromeHeight() {
  let h = 0;
  ['.app-header', '.controls', '.layers-bar'].forEach(sel => {
    const el = document.querySelector(sel);
    if (el) h += el.getBoundingClientRect().height;
  });
  if (h > 0) document.documentElement.style.setProperty('--chrome-h', Math.round(h) + 'px');
}

function initLayoutSync() {
  syncChromeHeight();

  let t;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      syncChromeHeight();
      // Enquanto a escala for a automática, ela acompanha a largura da janela.
      if (zoomIsAuto) fitToScreen();
      else refreshScrollAffordance();
    }, 180);
  });

  // A barra de controles muda de altura quando os clusters embrulham; o
  // observer pega isso sem depender de um evento de resize da janela.
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => syncChromeHeight());
    ['.app-header', '.controls', '.layers-bar'].forEach(sel => {
      const el = document.querySelector(sel);
      if (el) ro.observe(el);
    });
  }
}

function initHelpPopover() {
  const btn = document.getElementById('help-btn');
  const popover = document.getElementById('help-popover');
  const close = document.getElementById('help-close');
  if (!btn || !popover) return;

  function toggle(show) {
    popover.hidden = !show;
    btn.setAttribute('aria-expanded', String(show));
  }

  btn.addEventListener('click', e => {
    e.stopPropagation();
    toggle(popover.hidden);
  });

  if (close) close.addEventListener('click', () => toggle(false));

  document.addEventListener('click', e => {
    if (!popover.hidden && !popover.contains(e.target) && e.target !== btn) {
      toggle(false);
    }
  });

  document.addEventListener('keydown', e => {
    if (!popover.hidden && e.key === 'Escape') toggle(false);
  });
}

// ─── EXPORTAÇÃO PNG (nativo, sem dependência do html2canvas) ───
async function downloadPNG() {
  const svg = document.getElementById('global-svg');
  if (!svg) return;

  const btn = document.getElementById('btnExport');
  const oldHTML = btn.innerHTML;
  btn.innerHTML = 'Gerando HD…';
  btn.disabled = true;

  // Aguarda 50ms para que o botão atualize visualmente na UI
  await new Promise(resolve => setTimeout(resolve, 50));

  try {
    let w = 0;
    let h = 0;

    // Tenta obter as dimensões nativas do viewBox (coordenadas reais de design da timeline)
    if (svg.viewBox && svg.viewBox.baseVal) {
      w = svg.viewBox.baseVal.width;
      h = svg.viewBox.baseVal.height;
    }

    // Se falhar ou não estiver definido, tenta ler os atributos de largura/altura
    if (!w || isNaN(w)) {
      w = parseInt(svg.getAttribute('width'), 10);
    }
    if (!h || isNaN(h)) {
      h = parseInt(svg.getAttribute('height'), 10);
    }

    // Fallbacks finais se tudo falhar
    w = w || 1200;
    h = h || 800;

    // ─── ESCALA ADAPTATIVA COM LIMITE DE CANVAS ───
    const MAX_CANVAS_PIXELS = 100000000; // ~100 megapixels
    const MAX_CANVAS_DIM = 16384;
    const desiredScale = 3;
    let scale = desiredScale;
    const pixelCount = w * h * desiredScale * desiredScale;
    const maxDim = Math.max(w, h) * desiredScale;

    if (pixelCount > MAX_CANVAS_PIXELS || maxDim > MAX_CANVAS_DIM) {
      scale = Math.min(
        Math.floor(Math.sqrt(MAX_CANVAS_PIXELS / (w * h))),
        Math.floor(MAX_CANVAS_DIM / Math.max(w, h))
      );
      scale = Math.max(1, scale);
      console.log(`[PNG Export] Escala adaptada de ${desiredScale} para ${scale} para respeitar limites do browser.`);
    }

    // ─── CLONA E CONFIGURA O SVG ───
    const cloned = svg.cloneNode(true);
    cloned.querySelectorAll('.more-row').forEach(n => n.remove());   // controle, não dado
    
    // Configura as dimensões físicas e o viewBox da cópia para o tamanho ampliado.
    // Isso garante que o canvas final tenha a resolução desejada.
    cloned.setAttribute('width', w * scale);
    cloned.setAttribute('height', h * scale);
    cloned.setAttribute('viewBox', `0 0 ${w * scale} ${h * scale}`);

    // Cria um grupo wrapper com transform="scale(scale)" para aplicar a escala vetorial
    // diretamente em todos os elementos gráficos. Isso força o motor de renderização do
    // navegador a rasterizar as fontes, caminhos e formas na resolução nativa ampliada (HD/UHD),
    // eliminando qualquer serrilhado ou perda de nitidez.
    const wrapper = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    wrapper.setAttribute('transform', `scale(${scale})`);

    // Move os filhos visuais para dentro do wrapper (preservando title, defs, style e o rect de fundo no topo)
    const children = Array.from(cloned.childNodes);
    children.forEach(child => {
      const tag = child.tagName ? child.tagName.toLowerCase() : '';
      if (tag === 'title' || tag === 'defs' || tag === 'style') {
        return;
      }
      if (tag === 'rect' && child.getAttribute('width') === '100%') {
        return; // Mantém o fundo branco de 100% no nível raiz do SVG
      }
      wrapper.appendChild(child);
    });
    cloned.appendChild(wrapper);

    // Define explicitamente o namespace xmlns caso falte
    if (!cloned.getAttribute('xmlns')) {
      cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    }

    // Injeta os estilos de fonte originais conforme solicitado
    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    style.textContent = `
      text { font-family: Inter, -apple-system, system-ui, sans-serif; }
      text[font-family*="Mono"], text[font-family*="mono"] { font-family: 'DM Mono', 'Courier New', monospace; }
    `;
    cloned.insertBefore(style, cloned.firstChild);

    // Serializa o SVG
    const serializer = new XMLSerializer();
    let xml = serializer.serializeToString(cloned);
    
    // Adiciona declaração XML se não estiver presente
    if (!xml.startsWith('<?xml')) {
      xml = '<?xml version="1.0" encoding="UTF-8"?>\n' + xml;
    }

    // ─── DATA URI EM VEZ DE BLOB URL OU BASE64 ───
    // encodeURIComponent funciona perfeitamente com caracteres especiais (como acentos em PT-BR)
    // e é muito mais confiável em vários navegadores que o Blob URL para SVG→Img→Canvas.
    const svgDataUri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);

    // ─── CARREGAMENTO DA IMAGEM E img.decode() ───
    const loadImage = (src) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = async () => {
          try {
            if (typeof img.decode === 'function') {
              await img.decode(); // Garante decodificação completa antes de desenhar
            }
            resolve(img);
          } catch (err) {
            console.warn('[PNG Export] img.decode() falhou, tentando desenhar diretamente:', err);
            resolve(img); // Resolve mesmo assim se a decodificação falhar, como fallback
          }
        };
        img.onerror = (err) => {
          reject(new Error('Erro ao carregar os elementos gráficos do SVG.'));
        };
        img.src = src;
      });
    };

    const img = await loadImage(svgDataUri);

    // ─── DESENHA NO CANVAS ───
    const canvas = document.createElement('canvas');
    canvas.width = w * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Navegador não suporta o contexto 2D do Canvas.');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Desenhamos a imagem de alta resolução na proporção 1:1 direta no canvas.
    // Não usamos mais ctx.scale(scale, scale), pois a imagem 'img' já está renderizada
    // nativamente no tamanho correto e nítido.
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // ─── CONVERTE PARA BLOB PNG E DIRECIONA DOWNLOAD ───
    const canvasToBlob = (cv) => {
      return new Promise((resolve) => {
        cv.toBlob(resolve, 'image/png');
      });
    };

    const pngBlob = await canvasToBlob(canvas);
    if (!pngBlob) {
      throw new Error('Não foi possível gerar a imagem final.');
    }

    const pngUrl = URL.createObjectURL(pngBlob);
    const a = document.createElement('a');
    a.download = `panorama-llms-${new Date().toISOString().slice(0, 10)}.png`;
    a.href = pngUrl;
    a.click();
    
    // Revoga a URL do Blob após um pequeno intervalo
    setTimeout(() => URL.revokeObjectURL(pngUrl), 2000);

  } catch (e) {
    console.error('Erro na exportação PNG:', e);
    alert('Erro ao gerar PNG: ' + e.message + '\nComo alternativa, utilize a exportação em SVG.');
  } finally {
    btn.innerHTML = oldHTML;
    btn.disabled = false;
  }
}

// ─── EXPORTAÇÃO SVG (vetorial, ideal para publicação acadêmica) ───
function downloadSVG() {
  const svg = document.getElementById('global-svg');
  if (!svg) return;

  const cloned = svg.cloneNode(true);
  cloned.querySelectorAll('.more-row').forEach(n => n.remove());   // controle, não dado
  const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Inter:wght@400;500;600;700;800&display=swap');
    text { font-family: Inter, sans-serif; }
  `;
  cloned.insertBefore(style, cloned.firstChild);

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(cloned);
  const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.download = `panorama-llms-${new Date().toISOString().slice(0, 10)}.svg`;
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ─── EXPORTAÇÃO CSV (dados tabulares dos modelos) ───
function csvEscape(value) {
  const s = String(value == null ? '' : value);
  if (/[",\n\r]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function downloadCSV() {
  if (!RAW || !RAW.length) {
    alert(PANORAMA_EN ? 'There are no loaded models to export yet.' : 'Ainda não há modelos carregados para exportar.');
    return;
  }

  const btn = document.getElementById('btnExportCSV');
  const oldHTML = btn ? btn.innerHTML : null;
  if (btn) { btn.innerHTML = PANORAMA_EN ? 'Generating…' : 'Gerando…'; btn.disabled = true; }

  try {
    // `nivel`/`fonte` viajam com o CSV: quem baixar os dados para uma análise
    // consegue separar marco curado de censo automático sem voltar ao site.
    const headers = PANORAMA_EN
      ? ['Date', 'Company', 'Model', 'Impact', 'Reference', 'Group', 'Days since starting point', 'Level', 'Source', 'Type']
      : ['Data', 'Empresa', 'Modelo', 'Impacto', 'Referência', 'Grupo', 'Dias desde o marco zero', 'Nível', 'Fonte', 'Tipo'];
    const rotuloNivel = PANORAMA_EN
      ? { 1: 'milestone', 2: 'secondary', 3: 'catalog' }
      : { 1: 'marco', 2: 'secundário', 3: 'catálogo' };
    const rotuloFonte = PANORAMA_EN
      ? { 1: 'curated', 2: 'curated', 3: 'Artificial Analysis' }
      : { 1: 'curadoria', 2: 'curadoria', 3: 'Artificial Analysis' };
    const linhas = RAW.slice().sort((a, b) => a.dias - b.dias).map(r => [
      r.date,
      r.emp,
      r.mod,
      r.impact || '',
      r.ref || '',
      r.grupo || '',
      r.dias,
      rotuloNivel[r.nivel || 1],
      rotuloFonte[r.nivel || 1],
      (t => t ? (PANORAMA_EN ? t.en : t.pt) : '')(TIPOS.find(t => t.id === tipoDe(r)))
    ].map(csvEscape).join(','));

    const csv = [headers.map(csvEscape).join(','), ...linhas].join('\r\n');
    // BOM UTF-8 para o Excel reconhecer acentos
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.download = `panorama-llms-${new Date().toISOString().slice(0, 10)}.csv`;
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (e) {
    console.error('Erro na exportação CSV:', e);
    alert('Erro ao gerar CSV: ' + e.message);
  } finally {
    if (btn) { btn.innerHTML = oldHTML; btn.disabled = false; }
  }
}

/* ═══════════════════════════════════════════════════════════════
   CAMADAS: fileira "Mostrar", fileira "+ outras empresas" e busca
   ═══════════════════════════════════════════════════════════════ */

// O que a camada de fronteira esconde em cada grupo (com tipos e detalhe valendo).
function marcarEscondidas() {
  const escondidas = CAMADAS.escopo === 'fronteira'
    ? rowsDasCamadas('escopo').filter(r => !ehFronteira(r))
    : [];
  ACTIVE_GROUPS.forEach(g => {
    const chave = g.key || g.title;
    const doGrupo = escondidas.filter(r => grupoDaLinha(r) === chave);
    if (!doGrupo.length) { g.hidden = null; return; }
    const conta = new Map();
    doGrupo.forEach(r => { const c = canonicalCompany(r.emp); conta.set(c, (conta.get(c) || 0) + 1); });
    const empresas = [...conta.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([c]) => c);
    g.hidden = { count: doGrupo.length, empresas };
  });
}

const TXT_CAMADAS = PANORAMA_EN ? {
  mostrar: 'Show', quem: 'Who', fronteira: 'Frontier labs', todas: 'All companies',
  fronteiraDica: 'The 9 labs that came within 10 points of the world\u2019s best model on the ECI index (Epoch AI) in 2025 or 2026: ' + FRONTIER_LABS.join(', ') + '.',
  todasDica: 'Every company on the timeline, in every country.',
  tipos: 'Types', todosTipos: 'All types', umTipo: 'At least one type stays on',
  detalhe: 'Level of detail',
  niveis: { 1: 'Milestones', 2: '+ Secondary', 3: '+ AA catalog' },
  niveisDica: {
    1: 'Only milestones: the releases that changed the field, curated one by one.',
    2: 'Adds curated secondary releases: smaller versions, tiers and updates.',
    3: 'Also adds the automatic Artificial Analysis catalog (text models served by API, without editorial curation).'
  },
  padrao: 'Back to the default view', layers: 'What the timeline shows',
  busca: 'Find a model or company…', buscaRotulo: 'Find a release on the timeline',
  liga: 'turns on', outras: 'other companies', nada: 'No release with this name.'
} : {
  mostrar: 'Mostrar', quem: 'Quem', fronteira: 'Laboratórios de fronteira', todas: 'Todas as empresas',
  fronteiraDica: 'Os 9 que chegaram a até 10 pontos do melhor modelo do mundo no índice ECI (Epoch AI) em 2025 ou 2026: ' + FRONTIER_LABS.join(', ') + '.',
  todasDica: 'Todas as empresas da régua, de todos os países.',
  tipos: 'Tipos', todosTipos: 'Todos os tipos', umTipo: 'Pelo menos um tipo fica ligado',
  detalhe: 'Nível de detalhe',
  niveis: { 1: 'Marcos', 2: '+ Secundários', 3: '+ Catálogo AA' },
  niveisDica: {
    1: 'Só os marcos: os lançamentos que mudaram o setor, curados um a um.',
    2: 'Acrescenta os lançamentos secundários curados: versões menores, níveis e atualizações.',
    3: 'Acrescenta também o catálogo automático da Artificial Analysis (modelos de texto servidos por API, sem curadoria editorial).'
  },
  padrao: 'Voltar ao padrão', layers: 'O que a régua mostra',
  busca: 'Buscar modelo ou empresa…', buscaRotulo: 'Buscar um lançamento na régua',
  liga: 'liga', outras: 'outras empresas', nada: 'Nenhum lançamento com esse nome.'
};

const ICONE_TIPO = {
  linguagem: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  imagem: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4z"/>',
  audio: '<path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3"/>',
  ferramenta: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
  outros: '<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20L14 9V3"/>'
};
const svgIcone = d => `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

// Redesenha a fileira "Mostrar" com as contagens do momento: ligado mostra
// quantos estão na régua; desligado, quantos entrariam ("+53").
function renderCamadas() {
  const bar = document.getElementById('layers-bar');
  if (!bar) return;
  const T = TXT_CAMADAS;
  const semEscopo = rowsDasCamadas('escopo');
  const nFront = semEscopo.filter(ehFronteira).length;
  const semTipos = rowsDasCamadas('tipos');
  const porTipo = {};
  semTipos.forEach(r => { const t = tipoDe(r); porTipo[t] = (porTipo[t] || 0) + 1; });
  const ligados = TIPOS.filter(t => !TIPOS_OCULTOS.has(t.id)).length;

  const escopoBtn = (id, nome, dica, n) => `<button type="button" role="radio" class="layer-seg${CAMADAS.escopo === id ? ' is-on' : ''}" aria-checked="${CAMADAS.escopo === id}" data-escopo="${id}" title="${escapeXml(dica)}">${nome} <small>${n}</small></button>`;
  const tipoBtn = t => {
    const on = !TIPOS_OCULTOS.has(t.id);
    const so = on && ligados === 1;
    const n = porTipo[t.id] || 0;
    return `<button type="button" class="layer-chip${on ? ' is-on' : ''}" aria-pressed="${on}" data-tipo="${t.id}"${so ? ` aria-disabled="true" title="${escapeXml(T.umTipo)}"` : ''}>${svgIcone(ICONE_TIPO[t.id] || '')}<span>${PANORAMA_EN ? t.en : t.pt}</span><small>${on ? n : '+' + n}</small></button>`;
  };
  const nivelBtn = d => `<button type="button" role="radio" class="layer-seg${CAMADAS.detalhe === d ? ' is-on' : ''}" aria-checked="${CAMADAS.detalhe === d}" data-detalhe="${d}" title="${escapeXml(T.niveisDica[d])}">${T.niveis[d]}</button>`;

  bar.innerHTML = `
    <span class="layers-title" aria-hidden="true">${T.mostrar}</span>
    <div class="layer-segs" role="radiogroup" aria-label="${T.quem}">
      ${escopoBtn('fronteira', T.fronteira, T.fronteiraDica, nFront)}
      ${escopoBtn('todas', T.todas, T.todasDica, semEscopo.length)}
    </div>
    <span class="layers-sep" aria-hidden="true"></span>
    <div class="layer-chips" role="group" aria-label="${T.tipos}">
      ${TIPOS.map(tipoBtn).join('')}
      ${TIPOS_OCULTOS.size ? `<button type="button" class="layer-all" data-todos-tipos="1">${T.todosTipos}</button>` : ''}
    </div>
    <span class="layers-sep" aria-hidden="true"></span>
    <div class="layer-segs" role="radiogroup" aria-label="${T.detalhe}">${[1, 2, 3].map(nivelBtn).join('')}</div>
    <button class="modo-info" id="modo-info" type="button" aria-label="${PANORAMA_EN ? 'About the layers' : 'Sobre as camadas'}" aria-haspopup="true" aria-expanded="false">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
    </button>
    ${vistaPadrao() ? '' : `<button type="button" class="layer-reset" data-padrao="1"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>${T.padrao}</button>`}`;
}

function aplicarCamadas(rotulo) {
  salvarCamadas();
  processRows(rowsDoModo());
  renderCamadas();
  if (rotulo && window.gtag) gtag('event', 'camadas_regua', { acao: rotulo });
}

function setEscopo(escopo) {
  CAMADAS.escopo = escopo;
  aplicarCamadas('escopo:' + escopo);
}

function voltarAoPadrao() {
  CAMADAS = { ...CAMADAS_PADRAO };
  TIPOS_OCULTOS = tiposPadrao();
  const area = document.getElementById('timeline-area');
  if (area) area.scrollTop = 0;
  aplicarCamadas('padrao');
}

function initCamadas() {
  const bar = document.getElementById('layers-bar');
  if (!bar) return;
  bar.setAttribute('aria-label', TXT_CAMADAS.layers);
  renderCamadas();
  bar.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !bar.contains(b)) return;
    if (b.id === 'modo-info') {
      e.stopPropagation();
      const pop = document.getElementById('modo-popover');
      toggleModoPopover(pop && pop.hidden);
      return;
    }
    if (b.dataset.escopo) return setEscopo(b.dataset.escopo);
    if (b.dataset.detalhe) return setDetalhe(+b.dataset.detalhe);
    if (b.dataset.todosTipos) { TIPOS_OCULTOS = new Set(); return aplicarCamadas('tipos:todos'); }
    if (b.dataset.padrao) return voltarAoPadrao();
    if (b.dataset.tipo) {
      const id = b.dataset.tipo;
      if (TIPOS_OCULTOS.has(id)) TIPOS_OCULTOS.delete(id);
      else if (TIPOS.length - TIPOS_OCULTOS.size > 1) TIPOS_OCULTOS.add(id);
      else return; // o último tipo ligado fica ligado
      aplicarCamadas('tipo:' + id);
    }
  });
}

/* Fileira "+ outras empresas" dentro do SVG: liga todas as empresas. */
function attachMoreRowHandlers() {
  document.querySelectorAll('.more-row').forEach(row => {
    row.addEventListener('click', () => { if (!justDragged) setEscopo('todas'); });
    row.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setEscopo('todas'); }
    });
  });
}

/* Mostra um lançamento: liga só o que falta (tipo, empresas, nível), redesenha
   e localiza a pílula (rola, destaca e abre o cartão). */
async function revelar(ev) {
  const tipo = tipoDe(ev);
  if (TIPOS_OCULTOS.has(tipo)) TIPOS_OCULTOS.delete(tipo);
  if (CAMADAS.escopo === 'fronteira' && !ehFronteira(ev)) CAMADAS.escopo = 'todas';
  const nivel = ev.nivel || 1;
  if (nivel > CAMADAS.detalhe) await setDetalhe(nivel);
  else aplicarCamadas('');
  setTimeout(() => focusPill(ev), 120);
}

// O que falta ligar para um resultado aparecer (vazio = já aparece).
function camadasQueFaltam(ev) {
  const faltam = [];
  const tipo = tipoDe(ev);
  if (TIPOS_OCULTOS.has(tipo)) { const t = TIPOS.find(x => x.id === tipo); faltam.push(t ? (PANORAMA_EN ? t.en : t.pt) : tipo); }
  if (CAMADAS.escopo === 'fronteira' && !ehFronteira(ev)) faltam.push(TXT_CAMADAS.outras);
  const nivel = ev.nivel || 1;
  if (nivel > CAMADAS.detalhe) faltam.push(TXT_CAMADAS.niveis[nivel].replace(/^\+\s*/, ''));
  return faltam;
}

const semAcento = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/* Busca: procura em todas as camadas, diz o que vai ligar e, ao escolher
   (clique ou Enter), liga só isso e leva até a pílula. Combobox ARIA: setas
   percorrem, Enter escolhe, Esc fecha. */
function initBusca() {
  const caixa = document.getElementById('busca-cluster');
  if (!caixa) return;
  caixa.innerHTML = `<label class="tl-search">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
      <span class="sr-only">${TXT_CAMADAS.buscaRotulo}</span>
      <input type="search" id="tl-search-input" role="combobox" aria-expanded="false" aria-controls="tl-search-list" aria-autocomplete="list" placeholder="${TXT_CAMADAS.busca}" autocomplete="off">
    </label>
    <ul class="tl-search-list" id="tl-search-list" role="listbox" hidden></ul>`;
  const input = caixa.querySelector('input');
  const lista = caixa.querySelector('ul');
  let resultados = [];
  let ativo = 0;

  function fechar() { lista.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); }
  function escolher(ev) {
    fechar();
    input.value = '';
    revelar(ev);
    if (window.gtag) gtag('event', 'busca_regua', { modelo: ev.mod, empresa: ev.emp });
  }
  function desenhar() {
    const q = semAcento(input.value.trim());
    if (q.length < 2) { fechar(); return; }
    const pontua = r => { const m = semAcento(r.mod); return m === q ? 0 : m.startsWith(q) ? 1 : m.includes(q) ? 2 : 3; };
    resultados = SHEET_ROWS.concat(CATALOGO_ROWS)
      .filter(r => semAcento(r.mod).includes(q) || semAcento(r.emp).includes(q))
      .sort((a, b) => pontua(a) - pontua(b) || (a.nivel || 1) - (b.nivel || 1) || b.date.localeCompare(a.date))
      .slice(0, 8);
    ativo = Math.min(ativo, Math.max(0, resultados.length - 1));
    lista.innerHTML = resultados.length ? resultados.map((r, i) => {
      const faltam = camadasQueFaltam(r);
      const t = TIPOS.find(x => x.id === tipoDe(r));
      const tipoTxt = t && t.id !== 'linguagem' ? ` · ${PANORAMA_EN ? t.en : t.pt}` : '';
      return `<li id="tl-search-${i}" role="option" aria-selected="${i === ativo}" class="tl-search-item${i === ativo ? ' is-active' : ''}" data-i="${i}">
        <span class="tl-search-dot" style="background:${companyColor(r.emp)}" aria-hidden="true"></span>
        <span class="tl-search-body"><strong>${escapeXml(r.mod)}</strong><span>${escapeXml(r.emp)} · ${fmtFull(r.date)}${escapeXml(tipoTxt)}</span>
        ${faltam.length ? `<em>${TXT_CAMADAS.liga}: ${escapeXml(faltam.join(' + '))}</em>` : ''}</span>
      </li>`;
    }).join('') : `<li class="tl-search-empty" role="option" aria-selected="false" aria-disabled="true">${TXT_CAMADAS.nada}</li>`;
    lista.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    if (resultados.length) input.setAttribute('aria-activedescendant', `tl-search-${ativo}`);
  }
  input.addEventListener('input', () => { ativo = 0; desenhar(); });
  input.addEventListener('focus', desenhar);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' && resultados.length) { e.preventDefault(); ativo = (ativo + 1) % resultados.length; desenhar(); }
    else if (e.key === 'ArrowUp' && resultados.length) { e.preventDefault(); ativo = (ativo - 1 + resultados.length) % resultados.length; desenhar(); }
    else if (e.key === 'Enter' && !lista.hidden && resultados[ativo]) { e.preventDefault(); escolher(resultados[ativo]); }
    else if (e.key === 'Escape') fechar();
  });
  lista.addEventListener('pointerdown', e => {
    const li = e.target.closest('[data-i]');
    if (!li) return;
    e.preventDefault();
    escolher(resultados[+li.dataset.i]);
  });
  lista.addEventListener('mousemove', e => {
    const li = e.target.closest('[data-i]');
    if (li && +li.dataset.i !== ativo) { ativo = +li.dataset.i; desenhar(); }
  });
  document.addEventListener('pointerdown', e => { if (!caixa.contains(e.target)) fechar(); });
}

// ─── INICIALIZAÇÃO ───
document.addEventListener('DOMContentLoaded', () => {
  loadZoom();
  initZoomControls();
  initDragPan();
  initScrollAffordance();
  initLayoutSync();
  initCamadas();
  initModoControls();
  initBusca();
  // Link antigo #modo=ampliada: todas as empresas, todos os tipos, nível 3.
  if (/[#&]modo=ampliada/.test(location.hash || '')) {
    CAMADAS = { escopo: 'todas', detalhe: 3 };
    TIPOS_OCULTOS = new Set();
  }
  // A camada pedida é desenhada primeiro; o catálogo (nível 3) só é baixado
  // depois, para o primeiro paint não esperar por ele.
  const detalheInicial = CAMADAS.detalhe;
  if (detalheInicial === 3 && catalogoEstado !== 'ok') CAMADAS.detalhe = 2;
  loadSheetData().then(() => {
    renderCamadas();
    if (detalheInicial === 3) setDetalhe(3);
  });
});
