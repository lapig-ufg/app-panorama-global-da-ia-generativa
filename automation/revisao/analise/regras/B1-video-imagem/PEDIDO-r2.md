# Segunda rodada: a regra M mudou

Obrigado pelas ambiguidades: elas mudaram a regra. Leia de novo a seção **M** de **REGRAS.md**
(e a tabela "Trilha de mídia por empresa", no fim de LOTE.md). O que mudou:

1. **Trilha de mídia** agora soma imagem + vídeo + áudio da empresa (Sora 2: a OpenAI tem 18
   linhas de mídia, então tem trilha).
2. **Não existe mais "série principal"**: toda série de geração conta. Série nova (nome novo) é
   versão nova, inclusive o primeiro modelo da empresa num tipo (M1). Variantes (edição, avatar,
   lip-sync, try-on, tradução de imagem...) continuam M2.
3. **M3** agora é só "primeiro de um tipo no mercado", com fonte que não seja só o marketing da
   própria empresa.
4. Patch de terceira casa (0.9.5 → 0.9.6) é M2; mudança de uma casa decimal é versão nova (M1),
   mesmo que o impacto chame de "atualização". Ray3.14 = versão 3.14? Use a leitura literal do
   nome e registre.

Revise **todas** as linhas de `decisoes.tsv` com a regra nova e regrave o arquivo inteiro (mesmo
formato). Em DUVIDAS.md, troque o conteúdo pelas ambiguidades que **ainda** restam com a regra
nova. Os arquivos da rodada anterior estão guardados como decisoes-v1.tsv e DUVIDAS-v1.md.
