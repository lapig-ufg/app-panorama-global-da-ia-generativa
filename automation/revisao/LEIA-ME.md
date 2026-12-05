# Revisões da régua em lote

Esta pasta guarda as revisões que corrigem a aba `Lancamentos` em bloco: nomes, datas, níveis,
lançamentos que faltavam. Cada revisão é um arquivo JSON datado. O site e o Observatório não
leem esta pasta; ela existe para que toda mudança na planilha tenha motivo escrito e possa ser
refeita ou auditada.

O critério de nível usado nas revisões é o de [`../radar/CRITERIO.md`](../radar/CRITERIO.md).

## Arquivos

| Arquivo | O que é |
|---|---|
| `AAAA-MM-DD.json` | A revisão: `mudancas`, `pendentes` (lançamentos novos), `propostas` e `decididas`. É o único arquivo editado à mão. |
| `AAAA-MM-DD.md` | Lista legível, gerada a partir do JSON. É o que se lê para conferir. |
| `gerar.mjs` | Gera o `.md` e o `../apps-script/Revisao.gs` a partir do JSON. |
| `../apps-script/Revisao.gs` | Script que aplica a revisão na planilha. Gerado; não editar. |

## Formato do JSON

- **`mudancas`**: cada item acha uma linha de `Lancamentos` pela chave `data|empresa|modelo`
  (os valores de antes da mudança) e grava os campos de `set`. Se houver `de`, os valores atuais
  precisam bater com ele; senão a mudança é pulada. Campo `grupo`: `A` fatos (nome, data,
  acesso), `B` irmãos do mesmo anúncio, `C` acesso restrito, `D` decisão do curador.
- **`pendentes`**: lançamentos que faltavam na planilha. Campos `data`, `empresa`, `modelo`,
  `categoria`, `sugestao` (`marco` ou `secundario`), `referencia` (fonte primária), `impacto`,
  `motivo` e, para empresa sem país cadastrado no site, `pais` e `grupo`.
- **`direto`**: com `true`, os lançamentos novos entram direto em `Lancamentos` com o nível de
  `sugestao` (`marco` → `publicado`). Sem ele, entram em `Pendentes` para aprovação na PWA.
  Desde 04/12/2026 o Victor prefere `direto`, sem aprovação um a um.
- **`propostas`**: mudanças que dependem do curador. O script não as aplica; depois de decididas,
  viram `mudancas` ou `pendentes` e ficam registradas em `decididas`.

## Como aplicar

1. Editar o JSON e gerar: `node automation/revisao/gerar.mjs automation/revisao/AAAA-MM-DD.json`.
2. Ensaiar fora da planilha, se quiser: o script roda num `vm` do Node com os dados públicos da
   aba (gviz). A simulação de 04/12/2026 está descrita em "Histórico", abaixo.
3. Enviar ao Apps Script: `cd automation/apps-script && clasp push`. Antes, `clasp pull` numa
   pasta temporária e comparar com o `Codigo.gs` local, para não apagar mudança feita no editor.
4. **Aplicação automática:** o gatilho de tempo `radarRelogio` (a cada 3 h) chama
   `revisaoNoRelogio_()`, que aplica a revisão uma única vez e grava o id dela na Script Property
   `REVISAO_APLICADA`. Uma revisão nova (outro id) roda na volta seguinte do relógio. Erro na
   revisão vai para o log e não impede o disparo do radar.
5. **À mão, no editor do Apps Script**, se não quiser esperar: `revisaoReguaEnsaio` (só escreve
   o relatório) e `revisaoReguaAplicar`. Rodar de novo é seguro: linha já mudada é pulada e
   lançamento cuja chave já existe não é inserido outra vez.
6. Conferir a aba `Revisao` da planilha: uma linha por campo mudado ou lançamento inserido, com
   o resultado (`aplicada`, `inserido`, `pulada: …`).

O `clasp run` não funciona neste projeto: a execução remota pela API do Apps Script não está
habilitada (testado em 04/12/2026). Por isso a aplicação usa o relógio.

## Empresa nova

Empresa que não passou pela fila do radar não ganha cor nem país sozinha. Cadastrar no
`automation/radar/estado.json` (chave `empresas`) e regerar o bloco `<radar-empresas>` do
`assets/data.js` com `montarBloco`/`gravarBloco` de `lib/publicar.mjs`, como foi feito com
Cognition, Manus, Anomaly e Earendil em 04/12/2026. A coluna `grupo` da linha decide o ecossistema
enquanto o país não está cadastrado.

## Histórico

### 2026-12-04

Primeira revisão, depois da auditoria da régua feita para a Retrospectiva 2026 (revisão
independente do GPT-6.2 Astra). Decisões do Victor no mesmo dia:

- só conta lançamento com acesso público (beta aberto e assinatura paga valem; lista de espera e
  parceiros escolhidos não);
- irmãos do mesmo anúncio têm uma linha cada, mas só o mais capaz é marco;
- ferramentas secundárias ficam só na régua ampliada; agentes e harnesses (OpenCode, Pi, CLIs)
  entram na régua;
- orquestradores vendidos como modelo (Sakana Fugu) contam como ferramenta;
- GPT-5.2 Pro é marco (liderou a Epoch AI e resolveu problemas de Erdős em aberto);
  GPT-5.4 Pro e GPT-5.5 Pro são secundários. (Substituída na revisão `2026-12-04-niveis-2`: sem exceções
  nominais; o GPT-5.2 Pro segue a regra N5 e é secundário, como os outros Pro.)

Resultado: 33 mudanças e 27 lançamentos novos, aplicados direto em `Lancamentos`. Na simulação
com os dados do dia, 2026 passou de 111 marcos para 98, com 58 secundários e 5 restritos, sem
nenhuma mudança pulada. Lista completa em [`2026-12-04.md`](2026-12-04.md).

### 2026-12-04 (2 a 4)

- `2026-12-04-contagem`: curadoria simétrica de 2025 e 2026 (832 lançamentos novos), aplicada.
- `2026-12-04-niveis`: nível dos modelos de linguagem por regra (N1 a N8). Substituída antes de
  ser aplicada por `2026-12-04-niveis-2`, que incorpora as revisões do GPT-6.2 Astra e do
  Gemini 4 Neon (34 mudanças e 2 lançamentos novos).
- Método, métricas e limites da comparação 2025 × 2026: [`METODO.md`](METODO.md).

### 2026-12-04 (5 e 6)

- `2026-12-04-regras`: inclusão e nível de todas as linhas de 2025 e 2026 por regra escrita (I, F,
  M, L e N1 a N8). Substituída antes de ser aplicada por `2026-12-04-regras-2`.
- `2026-12-04-regras-2`: incorpora a segunda revisão do GPT-6.2 Astra e do Gemini 4 Neon (regras
  de versão inteira nova, derivados, F1 e "primeiro de um tipo"; busca no Hacker News refeita) e é
  gerada comparando as duas tabelas de decisões com a planilha inteira, então substitui todas as
  revisões anteriores não aplicadas: 376 mudanças e 25 lançamentos novos. Gerada por
  `analise/regras/revisao2.py`; lista em [`2026-12-04-regras-2.md`](2026-12-04-regras-2.md).
  Aplicada pelo relógio na noite de 04/12/2026: a planilha ficou com 1.124 linhas (86
  `rejeitado`), e `metricas.py` sem ensaio repete os números do ensaio e acha 0 divergências com a
  tabela de níveis ([`analise/metricas-2026-12-04.md`](analise/metricas-2026-12-04.md)).
