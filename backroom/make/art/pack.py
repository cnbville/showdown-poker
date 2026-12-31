# Packs meshes for the page: one file with numbers, one small file that says where they are. Lengths in metres.
import json, numpy as np, subdiv as D
class Pack:
    def __init__(s): s.b = bytearray(); s.parts = []; s.extra = {}
    def put(s, a):
        while len(s.b) % 4: s.b.append(0)
        o = len(s.b); s.b += a.tobytes(); return o
    def quant(s, p, bits=16):
        m = float(np.abs(p).max()) or 1.0; k = 32767 if bits == 16 else 127; return s.put(np.round(p / m * k).astype(np.int16 if bits == 16 else np.int8)), m
    def add(s, name, pos, faces, nor=None, uv=None, col=None, bones=None, weights=None, morphs=None, tri=None, extra=None, eps=2e-5):
        pos = np.asarray(pos, float); t = tri if tri is not None else D.tris(faces); nor = D.normals(pos, faces) if nor is None else nor; P = {"name": name, "n": len(pos), "m": int(len(t) * 3)}
        P["index"] = s.put(t.astype(np.uint16 if len(pos) < 65536 else np.uint32).ravel()); c = (pos.max(0) + pos.min(0)) / 2; o, m = s.quant(pos - c); P["pos"] = [o, m, *c.tolist()]
        P["nor"] = s.put(np.round(np.c_[nor, np.zeros(len(nor))] * 127).astype(np.int8))
        if uv is not None: P["uv"] = s.put(np.round(np.clip(uv, 0, 1) * 65535).astype(np.uint16))
        if col is not None: P["col"] = s.put(np.round(np.clip(np.c_[col, np.ones((len(col), 4 - col.shape[1]))], 0, 1) * 255).astype(np.uint8))
        if bones is not None:
            w = np.round(weights / weights.sum(1, keepdims=True) * 255).astype(int); w[np.arange(len(w)), w.argmax(1)] += 255 - w.sum(1); P["skin"] = s.put(bones.astype(np.uint8)); P["weight"] = s.put(w.astype(np.uint8))
        if morphs:
            P["morphs"] = []
            for n, d in morphs.items():
                dn = (D.normals(pos + d, faces) - nor) if faces is not None else np.zeros_like(d); i = np.where((np.abs(d).max(1) > eps) | (np.abs(dn).max(1) > .012))[0]
                if not len(i): P["morphs"].append([n, 0]); continue
                oi = s.put(i.astype(np.uint16)); op, m = s.quant(d[i]); on, mn = s.quant(np.c_[dn[i], np.zeros(len(i))], 8); P["morphs"].append([n, len(i), oi, op, m, on, mn])
        if extra: P.update(extra)
        s.parts.append(P)
    def save(s, path):
        open(path + ".bin", "wb").write(bytes(s.b)); json.dump({"parts": s.parts, **s.extra}, open(path + ".json", "w"), separators=(",", ":")); print("saved", path, round(len(s.b) / 1e6, 2), "MB,", [(p["name"], p["n"], p["m"] // 3) for p in s.parts])
def top4(W):
    """the four strongest bones of every vertex"""
    i = np.argsort(-W, 1)[:, :4]; return i, np.take_along_axis(W, i, 1)
