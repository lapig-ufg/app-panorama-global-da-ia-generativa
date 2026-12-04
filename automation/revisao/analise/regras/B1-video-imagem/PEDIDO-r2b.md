# Revisão de decisões com a regra M nova

Você é um curador rigoroso. Nesta pasta:
- **REGRAS.md**: as regras que valem (leia a seção M com atenção; ela mudou).
- **LOTE.md**: as linhas (CHAVE), com histórico por empresa e, no fim, a tabela "Trilha de mídia por empresa".
- **decisoes-v1.tsv**: decisões feitas com a regra M **antiga**, e **DUVIDAS-v1.md**, as ambiguidades achadas nelas.

O que mudou na regra M:
1. Trilha de mídia soma imagem + vídeo + áudio da empresa (use a tabela do fim de LOTE.md). Ex.: a OpenAI tem 18 linhas de mídia, então o Sora 2 é de empresa com trilha.
2. Não existe mais "série principal": toda série de geração conta. Série nova (nome novo) é versão nova, inclusive o primeiro modelo da empresa num tipo (M1). Variantes (edição, avatar, lip-sync, try-on, tradução de imagem, referências) continuam M2.
3. M3 agora é só "primeiro de um tipo no mercado", com fonte independente do marketing da empresa.
4. Patch de terceira casa (0.9.5 → 0.9.6) é M2; mudança de número com uma casa decimal é versão nova (M1), mesmo que o impacto diga "atualização".

Tarefa: partindo de decisoes-v1.tsv, reaplique a regra nova a **todas** as 169 linhas e grave **decisoes.tsv** (mesmo formato: `chave	decisao	regra	tipo	nota`, TAB, uma linha por chave, na ordem). Mude só o que a regra nova manda mudar; nas linhas que mudarem, a nota diz o fato que decidiu. Depois grave **DUVIDAS.md** só com as ambiguidades que **ainda** restam com a regra nova, e uma lista curta "Mudanças da v1" (chave: antes → depois).
Não use outras IAs. Não altere REGRAS.md, LOTE.md nem os arquivos -v1.
