"""Empaqueta y desempaqueta los modelos del juego sin perder ni un bit.

  python empaquetar.py empaquetar  modelo.json [salida]      glTF de texto (búfer en base64) -> paquete EBZ1
  python empaquetar.py desempaquetar modelo.json [salida]    paquete EBZ1 -> glTF de texto de siempre
  opciones al empaquetar: --base otro.json   guarda solo lo que no esté ya en ese otro modelo empaquetado (de la misma carpeta)

El paquete: 'EBZ1' + u32 largo descomprimido + deflate( u32 largo del JSON + JSON + datos ). El JSON es el glTF con una clave más, "ebz":
  g: grupos de datos [ancho de elemento, bytes por componente, filtro, largo], en orden; base: fichero del que se toman además los datos.
Filtros (sobre enteros del ancho del componente, elemento a elemento): 0 nada, 1 planos de bytes, 2 resta + planos, 3 resta en zigzag + planos.
El juego acepta igual los glTF de texto sin empaquetar, así que un modelo nuevo se puede dejar tal cual y empaquetarlo después."""
import sys, json, base64, struct, zlib, os, hashlib
import numpy as np
ANCHO = {5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4}
NUM = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
UI = {1: np.uint8, 2: np.uint16, 4: np.uint32}

def filtra(b, s, w, c):
    if c == 0: return b
    a = np.frombuffer(b, UI[w]).reshape(-1, s // w)
    if c >= 2:
        d = a.copy(); d[1:] = a[1:] - a[:-1]
        if c == 3:
            m = np.array(w * 8 - 1, UI[w]); d = (d << np.array(1, UI[w])) ^ (np.zeros_like(d) - (d >> m))
        a = d
    return np.ascontiguousarray(a).view(np.uint8).reshape(len(a), s).T.tobytes()

def desfiltra(b, s, w, c):
    if c == 0: return b
    a = np.ascontiguousarray(np.frombuffer(b, np.uint8).reshape(s, -1).T).view(UI[w])
    if c == 3: a = (a >> np.array(1, UI[w])) ^ (np.zeros_like(a) - (a & np.array(1, UI[w])))
    if c >= 2: a = np.cumsum(a, axis=0, dtype=UI[w])
    return a.tobytes()

def lee(f):
    """devuelve (json del glTF, búfer) de un glTF de texto o de un paquete"""
    b = open(f, 'rb').read()
    if b[:4] != b'EBZ1':
        j = json.loads(b); return j, base64.b64decode(j['buffers'][0]['uri'].split(',', 1)[1])
    r = zlib.decompress(b[8:], -15); n = struct.unpack('<I', r[:4])[0]; j = json.loads(r[4:4 + n]); o = 4 + n; z = j.pop('ebz'); out = []
    if 'base' in z: out.append(lee(os.path.join(os.path.dirname(f), z['base']))[1])
    for s, w, c, l in z['g']: out.append(desfiltra(r[o:o + l], s, w, c)); o += l
    return j, b''.join(out)

def comprime(b):
    best = None
    for mem in (8, 9):
        z = zlib.compressobj(9, 8, -15, mem); x = z.compress(b) + z.flush()
        if best is None or len(x) < len(best): best = x
    return best

def empaqueta(f, sal, base=None):
    j, bin_ = lee(f); vs = j['bufferViews']; fmt = {}; uso = {}
    for m in j['meshes']:
        for p in m['primitives']:
            for k, a in p['attributes'].items(): uso[a] = k
            if 'indices' in p: uso[p['indices']] = 'I'
    for an in j.get('animations', []):
        for s in an['samplers']: uso[s['input']] = 'T'; uso[s['output']] = 'A'
    for i, a in enumerate(j['accessors']):
        w = ANCHO[a['componentType']]; s = vs[a['bufferView']].get('byteStride') or w * NUM[a['type']]
        fmt[a['bufferView']] = (uso.get(i, 'x'), s, w)
    vistos = {}; pre = 0
    if base:
        jb, bb = lee(base); pre = len(bb)
        for v in jb['bufferViews']:
            o = v.get('byteOffset', 0); vistos[hashlib.sha256(bb[o:o + v['byteLength']]).digest()] = o
    grupos = {}; nuevas = {}
    for i, v in enumerate(vs):
        o = v.get('byteOffset', 0); d = bin_[o:o + v['byteLength']]; h = hashlib.sha256(d).digest(); nuevas[i] = h
        if h in vistos: continue
        vistos[h] = None; k, s, w = fmt.get(i, ('x', 1, 1))
        if len(d) % s: d += b'\0' * (s - len(d) % s)
        grande = len(d) > 20000
        grupos.setdefault((k, s, w, i if grande else -1), []).append((h, d))
    pos = pre; g = []; datos = []
    for (k, s, w, _), l in sorted(grupos.items()):
        b = b''.join(d for _, d in l)
        if (len(b)) % 4: b += b'\0' * (s * 4 - len(b) % (s * 4))
        q = pos
        for h, d in l: vistos[h] = q; q += len(d)
        c = min(range(4) if s > 1 or w > 1 else (0,), key=lambda c: len(zlib.compress(filtra(b, s, w, c), 6)))
        g.append([s, w, c, len(b)]); datos.append(filtra(b, s, w, c)); pos += len(b)
    for i, v in enumerate(vs): v['byteOffset'] = vistos[nuevas[i]]
    j['buffers'] = [{'byteLength': pos}]; j['ebz'] = {'g': g}
    if base: j['ebz']['base'] = os.path.basename(base)
    js = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode()
    r = struct.pack('<I', len(js)) + js + b''.join(datos)
    open(sal, 'wb').write(b'EBZ1' + struct.pack('<I', len(r)) + comprime(r))

def desempaqueta(f, sal):
    j, b = lee(f); j['buffers'] = [{'byteLength': len(b), 'uri': 'data:application/octet-stream;base64,' + base64.b64encode(b).decode()}]
    open(sal, 'w', encoding='utf-8').write(json.dumps(j, separators=(',', ':'), ensure_ascii=False))

if __name__ == '__main__':
    a = sys.argv[1:]; base = None
    if '--base' in a: i = a.index('--base'); base = a[i + 1]; del a[i:i + 2]
    if len(a) < 2 or a[0] not in ('empaquetar', 'desempaquetar'): raise SystemExit(__doc__)
    sal = a[2] if len(a) > 2 else a[1]
    empaqueta(a[1], sal, base) if a[0] == 'empaquetar' else desempaqueta(a[1], sal)
    print(sal, os.path.getsize(sal))
