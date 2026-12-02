# Graba cada oración con edge-tts. Uso: python grabar.py frases.json carpeta_destino
import asyncio, json, os, sys, edge_tts
VOZ, RATE, PITCH = 'es-PY-TaniaNeural', '-8%', '+6Hz'
frases = json.load(open(sys.argv[1], encoding='utf-8')); dest = sys.argv[2]
os.makedirs(dest, exist_ok=True)
indice = {f: i for i, f in enumerate(frases)}
json.dump(indice, open(os.path.join(dest, 'indice.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
sem = asyncio.Semaphore(6); fallas = []
async def una(i, f):
    p = os.path.join(dest, '%d.mp3' % i)
    if os.path.exists(p) and os.path.getsize(p) > 500: return
    async with sem:
        for intento in range(4):
            try:
                await edge_tts.Communicate(f, VOZ, rate=RATE, pitch=PITCH).save(p); return
            except Exception as e:
                await asyncio.sleep(2 + intento * 3)
        fallas.append(f)
async def main():
    await asyncio.gather(*[una(i, f) for i, f in enumerate(frases)])
    print('listo', len(frases), 'fallas', len(fallas), fallas[:5])
asyncio.run(main())
