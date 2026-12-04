# Revisão de decisões com as regras I e F novas

Você é um curador rigoroso. Nesta pasta:
- **REGRAS.md**: as regras que valem (as seções I e F mudaram; leia com atenção).
- **LOTE.md**: as linhas (CHAVE), com histórico por empresa, trilha e candidatos do Hacker News.
- **decisoes-v1.tsv** e **DUVIDAS-v1.md**: decisões e ambiguidades da rodada anterior, feitas com as regras antigas.

O que mudou:
1. **I2**: recurso ou modo dentro de um produto existente (acessado no mesmo app, site ou programa) é descartado, **salvo** se tiver post de 500+ pontos no HN sobre ele: aí entra como marco (F1). Vale igual para Deep research da OpenAI, Research do Claude, Deep Research do Le Chat, ChatGPT agent, ChatGPT Pulse etc. Saída de beta e ampliação de acesso continuam descartadas.
2. **F2**: versão inteira nova (0.x → 1.0, 1 → 2, 2 → 3) de produto de empresa **com trilha de ferramentas** (3+ linhas). Não depende mais de a versão anterior ser marco.
3. **F4**: só "primeiro de um tipo no mercado", com fonte independente. A antiga F4(b) ("primeira ferramenta de empresa com trilha") **não existe mais**: essas linhas voltam a F1 (se tiverem o sinal do HN) ou F3.
4. O exemplo "OpenCode 2.0 é secundário" do CRITERIO.md está superado pelas regras novas: valem as REGRAS.md.

Tarefa: partindo de decisoes-v1.tsv, reaplique as regras a **todas** as 245 linhas e grave **decisoes.tsv** (mesmo formato, TAB, uma linha por chave, na ordem). Confira de novo os posts do HN que decidem (o post é sobre este lançamento?). Depois grave **DUVIDAS.md** só com as ambiguidades que ainda restam e uma lista "Mudanças da v1" (chave: antes → depois).
Não use outras IAs. Não altere REGRAS.md, LOTE.md nem os arquivos -v1.
