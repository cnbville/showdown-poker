# Reads the free human (MakeHuman's base mesh hm08, CC0) and its shape files. y is up, z looks forward, 1 unit is 10 cm.
import gzip, json, os, re
import numpy as np
D = os.environ.get("HUMAN", "/tmp/s2/anny/anny/data/mpfb2/"); FU = os.path.join(D, "../faceunits01/targets/faceunits/")
CACHE = os.environ.get("CACHE", "/tmp/s2/cache/")

def base():
    p = CACHE + "base.npz"
    if not os.path.exists(p):
        v, vt, f, ft, g, names, cur = [], [], [], [], [], [], -1
        for l in open(D + "3dobjs/base.obj"):
            a = l.split()
            if not a: continue
            if a[0] == "v": v.append([float(x) for x in a[1:4]])
            elif a[0] == "vt": vt.append([float(x) for x in a[1:3]])
            elif a[0] == "g":
                n = a[1]
                if n not in names: names.append(n)
                cur = names.index(n)
            elif a[0] == "f":
                q = [x.split("/") for x in a[1:]]; i = [int(x[0]) - 1 for x in q]; t = [int(x[1]) - 1 for x in q]
                if len(i) == 3: i.append(i[2]); t.append(t[2])
                f.append(i); ft.append(t); g.append(cur)
        np.savez(p, v=np.array(v), vt=np.array(vt), f=np.array(f), ft=np.array(ft), g=np.array(g), names=np.array(names))
    z = np.load(p); return {k: z[k] for k in z.files}

def target(name, n=19158):
    p = name if name.startswith("/") else D + "targets/" + name + ".target.gz"
    d = np.zeros((n, 3)); o = gzip.open(p, "rt") if p.endswith(".gz") else open(p)
    for l in o:
        a = l.split()
        if len(a) == 4 and a[0][0] != "#": d[int(a[0])] += [float(a[1]), float(a[2]), float(a[3])]
    return d
def unit(name): return target(FU + name + ".target")
UNITS = sorted(x[:-7] for x in os.listdir(FU) if x.endswith(".target"))

def groups(b):
    """vertex numbers of every named part"""
    return {str(n): np.unique(b["f"][b["g"] == i]) for i, n in enumerate(b["names"])}
def rig(kind="game_engine"):
    r = json.load(open(D + "rigs/standard/rig." + kind + ".json")); w = json.load(open(D + "rigs/standard/weights." + kind + ".json"))["weights"]; return r.get("bones", r), w
