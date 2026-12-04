# Aplica a regra "versão inteira nova pelo nome" ao lote B1 a partir de decisoes-v2.tsv (DeepSeek, rodada 2).
import csv, collections
I = 'versão inteira nova pelo nome oficial ({}); o número ≥ 2 mostra que houve versão anterior; M1.'
M1 = {'Firefly Image Model 4 Ultra': 'Firefly Image Model 4, aberto no nível Ultra', 'Qwen-Image-2.0-Pro': 'Qwen-Image 2.0, aberto no nível Pro', 'Wan2.1': 'Wan 2, primeira liberação pública: 2.1', 'FLUX.2 [max]': 'FLUX.2; o [max], nível de cima, chegou 21 dias depois do [pro]',
 'Nano Banana Pro (Gemini 3 Pro Image)': 'Gemini 3 Pro Image: geração 3 da linha de imagem do Gemini, depois do Gemini 2.5 Flash Image', 'Kling AI 2.0 Master Edition': 'Kling 2.0', 'Vidu Q4 Preview': 'Vidu Q4; prévia pública abre a versão',
 'Veo 2': 'Veo 2', 'Krea 2': 'Krea 2; o Krea 1 é o FLUX.1 Krea [dev]', 'LTX-2': 'LTX-2, depois do LTX-Video 0.9', 'Ray2': 'Ray2', 'Midjourney V7': 'Midjourney V7',
 'Vidu 2.0': 'Vidu 2.0', 'Seedream 3.0': 'Seedream 3.0', 'Gen-4': 'Gen-4', 'HunyuanImage 2.1': 'HunyuanImage 2, primeira liberação: 2.1', 'Step Image Edit 2': 'Step Image Edit 2, depois do Step1X-Edit', 'Act-Two': 'Act-Two, depois do Act-One',
 'Vidu S2': 'Vidu S2', 'MiniMax H3': 'H3, depois do Hailuo 2.3', 
 'Firefly Image Model 5': 'Firefly Image Model 5', 'Qwen-Image-3.0': 'Qwen-Image 3.0', 'FLUX 3': 'FLUX 3', 'Seedream 4.0': 'Seedream 4.0', 'Seedance 2.0': 'Seedance 2.0', 'Imagen 4': 'Imagen 4', 'Veo 3': 'Veo 3', 'Ideogram 3.0': 'Ideogram 3.0', 'Ideogram 4.0': 'Ideogram 4.0',
 'Krea 3': 'Krea 3', 'Kolors 2.0': 'Kolors 2.0', 'Kling Image 4.0': 'Kling Image 4.0', 'Kling Video 3.0': 'Kling 3.0', 'Kling 4.0': 'Kling 4.0', 'Ray3': 'Ray3', 'MAI-Image-2': 'MAI-Image-2', 'Midjourney V8': 'Midjourney V8', 'MiniMax Hailuo 02': 'Hailuo 02',
 'GPT Image 2.0': 'GPT Image 2.0', 'Sora 2': 'Sora 2', 'Aleph 2.0': 'Aleph 2.0', 'Vidu Q2': 'Vidu Q2', 'Vidu Q3': 'Vidu Q3', 'HunyuanImage 3.0': 'HunyuanImage 3.0', 'HunyuanVideo 2.0': 'HunyuanVideo 2.0', 'CogView-4': 'CogView-4', 'CogVideoX-3': 'CogVideoX-3', 'SCAIL-2': 'SCAIL-2', 'Wan3.0': 'Wan 3.0', 'Nano Banana 2': 'Nano Banana 2, depois do Gemini 2.5 Flash Image'}
S = lambda t, x: (t, x + '; M2.')
dec = lambda n: S('versao-menor', f'versão decimal ({n})')
nova = lambda x='': S('novo', 'série nova' + x)
M2 = {'Wan2.2': dec('2.2'), 'H3-Image': S('serie-secundaria', 'o número do nome é o da família (H3, em vídeo), lançada antes em outro tipo; nesta mídia é série nova'), 'FLUX 3 Video': S('serie-secundaria', 'o número do nome é o da família (FLUX 3, em imagem), lançada antes em outro tipo; nesta mídia é série nova'), 'Vidu Q2 Image': S('serie-secundaria', 'o número do nome é o da família (Vidu Q2, em vídeo), lançada antes em outro tipo; nesta mídia é série nova'), 'Kling Image 3.0': S('serie-secundaria', 'o número do nome é o da família (Kling 3.0, em vídeo), lançada antes em outro tipo; nesta mídia é série nova'), 'Wan2.7-Image': S('variante', 'irmão de imagem da linha Wan 2.7, versão decimal'), 'Wan2.5 Preview': dec('2.5'), 'Wan2.7': dec('2.7'), 'Seedance 1.5 pro': dec('1.5'), 'Gemini Omni 1.1 Flash': dec('1.1'), 'Kling AI 2.5 Turbo': dec('2.5'), 'GPT Image 2.6 Sunburst': dec('2.6'),
 'Firefly Video Model': nova(' (vídeo da Adobe)'), 'Qwen-Image': nova(), 'HappyHorse 1.0': nova(), 'FLUX.1 Kontext [max]': nova(' (Kontext)'), 'Seedance 1.0': nova(), 'Gemini 2.0 Flash Experimental Image Generation': nova(' (imagem no Gemini)'),
 'Gemini 2.5 Flash Image (Nano Banana)': S('versao-menor', 'versão decimal (2.5) da linha de imagem do Gemini, depois do 2.0 Flash'), 'Gemini Omni Flash': nova(' (Gemini Omni)'), 'AURA': nova(), 'Uni-1': nova(), 'LongCat-Image': nova(), 'LongCat-Video': nova(), 'Muse Image': nova(), 'MAI-Image-1': nova(),
 'V1 Video Model': nova(), 'Image-01': nova(), 'Nemotron-Labs-Image-30B-A3B': nova(), '4o Image Generation': nova(' (geração de imagens do GPT-4o)'), 'Aleph': nova(), 'Vidu Image': nova(), 'Stable Virtual Camera': nova(), 'Step1X-Edit': nova(), 'Step-Video': nova(), 'GLM-Image': nova(), 'SCAIL-Preview': nova(),
 'Vidu Q1': nova(' (série Q, número 1)'), 'FLUX.1 Krea [dev]': nova(' (Krea 1)'), 'Qwen-Image-2.1': dec('2.1'), 'HappyHorse 1.1': dec('1.1'), 'Amazon Nova Reel 1.1': dec('1.1'), 'FLUX 3.1 Image': dec('3.1'), 'Seedream 4.5': dec('4.5'), 'Seedream 5.5': dec('5.5'), 'Seedance 2.5': dec('2.5'),
 'Nano Banana 2.1': dec('2.1'), 'Gemini Omni 1.2 Flash': dec('1.2'), 'Veo 3.1': dec('3.1'), 'Ideogram 4.6': dec('4.6'), 'Kling 2.1': dec('2.1'), 'Kling Video 2.6': dec('2.6'), 'LTX-2.3': dec('2.3'), 'LTX-2.5': dec('2.5'), 'Ray3.14': dec('3.14'), 'Ray3.2': dec('3.2'), 'MAI Image 2.7': dec('2.7'), 'MAI-Image-2.5': dec('2.5'),
 'Midjourney V8.1': dec('8.1'), 'Midjourney V8.2': dec('8.2'), 'MiniMax Hailuo 2.3': dec('2.3'), 'SANA-1.5': dec('1.5'), 'GPT Image 1.5': dec('1.5'), 'ChatGPT Images 2.5': dec('2.5'), 'Pika 2.1': dec('2.1'), 'Pika 2.2': dec('2.2'), 'Pika 2.5': dec('2.5'), 'Gen-4.5': dec('4.5'), 'Step1X-Edit v1.2': dec('1.2'), 'HunyuanVideo 1.5': dec('1.5'), 'HY-World 1.5 (WorldPlay)': dec('1.5')}
P = 'lote-B1-video-imagem/'
R = list(csv.DictReader(open(P + 'decisoes-v2.tsv', encoding='utf-8'), delimiter='\t')); F = list(R[0].keys()); vistos = set()
for r in R:
    m = r['chave'].split('|', 2)[2]
    if m in M1: r['decisao'], r['regra'], r['tipo'], r['nota'] = 'publicado', 'M1', 'versao', I.format(M1[m]); vistos.add(m)
    elif m in M2: r['decisao'], r['regra'], r['tipo'], r['nota'] = 'secundario', 'M2', M2[m][0], M2[m][1]; vistos.add(m)
print('não achei:', (set(M1) | set(M2)) - vistos)
pub_sobra = [r['chave'] for r in R if r['decisao'] == 'publicado' and r['chave'].split('|', 2)[2] not in M1 and r['regra'] != 'M3']
print('marcos da v2 fora das listas:', pub_sobra)
w = csv.DictWriter(open(P + 'decisoes.tsv', 'w', encoding='utf-8', newline=''), fieldnames=F, delimiter='\t', lineterminator='\n'); w.writeheader(); w.writerows(R)
print(sorted(collections.Counter((r['chave'][:4], r['decisao']) for r in R).items()))
D = {r['chave']: r for r in csv.DictReader(open(P + 'decisoes-r3-deepseek.tsv', encoding='utf-8'), delimiter='\t')}
for r in R:
    o = D[r['chave']]
    if o['decisao'] != r['decisao']: print('DIF', r['chave'][:4], r['chave'].split('|', 1)[1][:40], 'eu:', r['decisao'], '| deepseek r3:', o['decisao'], o['regra'], o['nota'][:80])
