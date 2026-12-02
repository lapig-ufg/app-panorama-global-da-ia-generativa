/* Configuração lida do próprio site (assets/data.js) mais o cadastro do
   radar (empresas.json). Mesma técnica do prepare.mjs: a configuração do site
   É a configuração do radar, sem lista duplicada. */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { ROOT, RADAR_DIR } from './util.mjs';
import { chaveEmpresa } from './nomes.mjs';

/* O bloco <radar-empresas> é tirado antes de avaliar: `cfg.site` é só o que o
   data.js define à mão. Sem isso, o radar via as próprias entradas como
   manuais, gerava um bloco vazio e apagava o cadastro na rodada seguinte. As
   empresas do radar entram pelo estado (carregarConfig({ empresasRadar })). */
export function semBlocoRadar(src) {
  return src.replace(/\/\/ <radar-empresas>[\s\S]*?\/\/ <\/radar-empresas>\n?/, '');
}

function carregarDataJs() {
  const src = semBlocoRadar(readFileSync(join(ROOT, 'assets', 'data.js'), 'utf8'));
  const ctx = { Date, console };
  vm.createContext(ctx);
  const campos = ['COMPANY_COLORS', 'BENCH_ONLY_COLORS', 'COMPANY_ALIASES', 'LOGO_MAP', 'LOGO_PATHS', 'CREATOR_COUNTRY',
    'GRUPO_DO_PAIS', 'GRUPO_PADRAO', 'MODEL_ALIASES', 'CONFIG', 'canonicalCompany'];
  vm.runInContext(`${src}\n;globalThis.__X = { ${campos.join(', ')} };`, ctx, { filename: 'data.js' });
  return ctx.__X;
}

export function carregarConfig({ empresasRadar = {} } = {}) {
  const site = carregarDataJs();
  const caminho = join(RADAR_DIR, 'empresas.json');
  const registro = existsSync(caminho) ? JSON.parse(readFileSync(caminho, 'utf8')) : { empresas: {}, ignorar_autores: [] };
  /* Empresas que o próprio radar cadastrou: país e apelidos valem como registro. */
  for (const [nome, e] of Object.entries(empresasRadar)) {
    const r = registro.empresas[nome] ||= {};
    if (!r.pais && e.pais) r.pais = e.pais;
    r.apelidos = [...new Set([...(r.apelidos || []), ...(e.apelidos || [])])];
  }

  /* Índice de apelidos: chave normalizada → nome canônico. Junta o que o site
     já sabe (COMPANY_ALIASES, cores) com os apelidos de cada fonte. */
  const indice = new Map();
  const add = (apelido, nome) => { const k = chaveEmpresa(apelido); if (k && !indice.has(k)) indice.set(k, nome); };
  for (const nome of [...Object.keys(site.COMPANY_COLORS), ...Object.keys(site.BENCH_ONLY_COLORS), ...Object.keys(site.CREATOR_COUNTRY)]) add(nome, nome);
  for (const [apelido, nome] of Object.entries(site.COMPANY_ALIASES)) add(apelido, nome);
  for (const [nome, e] of Object.entries(registro.empresas)) {
    add(nome, nome);
    for (const a of [...(e.apelidos || []), ...(e.openrouter || []), ...(e.hf || [])]) add(a, nome);
  }

  const ignorar = new Set((registro.ignorar_autores || []).map(a => a.toLowerCase()));

  return {
    site,
    registro,
    ignorarAutor: autor => ignorar.has(String(autor || '').toLowerCase()),
    /* Nome canônico da empresa a partir de qualquer grafia. Sem casamento,
       devolve o nome como veio (empresa desconhecida). */
    empresa(nome) {
      const raw = String(nome || '').trim();
      if (!raw) return '';
      return indice.get(chaveEmpresa(raw)) || site.canonicalCompany(raw);
    },
    /* Tem identidade visual (cor) no site: hoje isso dá trilha própria. */
    temIdentidade: nome => Boolean(site.COMPANY_COLORS[nome]),
    /* Acompanhada: o site ou o radar já sabe quem é (cor, país ou cadastro). */
    acompanhada: nome => Boolean(site.COMPANY_COLORS[nome] || site.BENCH_ONLY_COLORS[nome]
      || site.CREATOR_COUNTRY[nome] || registro.empresas[nome]),
    pais: nome => site.CREATOR_COUNTRY[nome] || registro.empresas[nome]?.pais || '',
    grupoDoPais: pais => site.GRUPO_DO_PAIS[pais] || site.GRUPO_PADRAO,
    orgsHf: () => Object.entries(registro.empresas).flatMap(([nome, e]) => (e.hf || []).map(org => ({ nome, org }))),
  };
}
