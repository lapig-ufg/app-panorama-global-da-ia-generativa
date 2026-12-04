# Pedido: decidir inclusão e nível de cada linha do lote, aplicando regras escritas

Você é um curador rigoroso. Leia **REGRAS.md** (as regras que valem aqui) e, para o lote de
modelos de linguagem, também **CRITERIO.md** (regras N1 a N8). Depois decida **cada** linha de
**LOTE.md** (as linhas marcadas com CHAVE).

- Aplique as regras como estão escritas, igual para 2025 e 2026. Não use opinião sobre qualidade
  do produto nem conhecimento de quais produtos "fizeram sucesso": só os fatos da linha, do
  histórico do bloco, dos sinais dados e de fontes que você verificar.
- Pode usar busca na web para conferir um fato (número de versão, se é recurso ou produto, se
  um "primeiro" é verdadeiro). Cite a fonte na nota quando ela decidir.
- Quando uma regra estiver ambígua para um caso, decida pela leitura mais literal, e registre o
  caso numa seção "Ambiguidades" no arquivo DUVIDAS.md (chave, o que é ambíguo, as duas
  leituras). Isso é importante: é assim que as regras melhoram.
- Não use outras IAs. Não altere REGRAS.md, CRITERIO.md nem LOTE.md.

## Entrega
1. **decisoes.tsv**: cabeçalho `chave	decisao	regra	tipo	nota` e uma linha por CHAVE do lote,
   na ordem do lote, separada por TAB. Nenhuma chave pode faltar.
2. **DUVIDAS.md**: as ambiguidades e qualquer linha cuja categoria parece errada (ex.: uma
   ferramenta registrada como modelo).
Grave os arquivos aos poucos (a cada empresa), para não perder trabalho.
