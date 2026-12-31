# Listens to the takes: which of 497 styles does a beat belong to, and how good does it sound? Three open models by LAION answer that (CLAP 2 medium with two small heads, CC BY 4.0). They only judge, nothing of them is in the page.
#   python -I listen.py <folder with clap2m, sub and aes> file.wav ...
import json, sys, warnings; warnings.filterwarnings("ignore")
import numpy as np, soundfile as sf, torch, torch.nn as nn
from scipy.signal import resample_poly
D = sys.argv[1]; torch.set_grad_enabled(False)
import open_clip
M, prep = open_clip.create_model_from_pretrained("local-dir:" + D + "/clap2m"); prep = prep(); A = M.audio.float().eval(); del M
def head(sizes): l = [nn.LayerNorm(sizes[0])]; [l.extend([nn.Linear(a, b), nn.GELU(), nn.Dropout(0)]) for a, b in zip(sizes, sizes[1:])]; return nn.Sequential(*l[:-2]).eval()
def load(h, p): c = torch.load(p, map_location="cpu", weights_only=True); s = c.get("mlp_state") or c.get("state_dict") or c.get("model_state") or c; h.load_state_dict({k.replace("net.", ""): v.float() for k, v in s.items() if torch.is_tensor(v) and k.startswith("net.")}); return h, c
sub, _ = load(head([640, 1024, 512, 497]), D + "/sub/clap2m_subgenre497_cce_frozen_mlp.pt"); names = json.load(open(D + "/sub/label_map_497.json"))["slugs"]
aes, meta = load(head([640, 512, 128, 4]), D + "/aes/clap2m_audiobox_joint4_22k_bf16.pt"); K = {k: v for k, v in meta.items() if k not in ("mlp_state", "state_dict")}
if "-v" in sys.argv: print({k: (v if not torch.is_tensor(v) else v.tolist()) for k, v in K.items()}); sys.argv.remove("-v")
def z(k, d): v = K.get(k); v = v if v is not None else (K.get("meta") or {}).get(k); return torch.tensor(d if v is None else v).float()
WISH = ["trap_soul", "alternative_r_and_b", "contemporary_r_and_b", "r_and_b", "dark_trap", "trap", "cloud_rap", "melodic_rap", "emo_rap", "southern_hip_hop", "southern_rap", "trap_rap", "alternative_hip_hop", "smooth_r_and_b", "quiet_storm", "neo_soul", "shoegaze", "alte"]; w = [names.index(n) for n in WISH if n in names]; soul = [names.index(n) for n in ("trap_soul", "alternative_r_and_b", "contemporary_r_and_b", "r_and_b", "smooth_r_and_b")]
for p in sys.argv[2:]:
    x, sr = sf.read(p); x = x.mean(1) if x.ndim > 1 else x; g = np.gcd(sr, 32000); x = resample_poly(x, 32000 // g, sr // g).astype(np.float32); n = 20 * 32000; st = np.linspace(0, max(0, len(x) - n), min(6, max(1, round(len(x) / n)))).astype(int); f = [prep((torch.from_numpy(x[s:s + n]), 32000)) for s in st]
    b = {k: (torch.stack([q[k] for q in f]) if torch.is_tensor(f[0][k]) else [q[k] for q in f]) for k in f[0]} if isinstance(f[0], dict) else torch.stack(f); E = A(b).float(); P = torch.softmax(sub(E), -1).mean(0).numpy(); o = np.argsort(P)[::-1][:6]; q = aes(E).mean(0) * z("y_std", [1.] * 4) + z("y_mean", [0.] * 4)
    print(p.split("/")[-1].ljust(20), f"wished styles {P[w].sum():.2f}  trap soul and R&B {P[soul].sum():.2f} | sound {q[0]:.2f} pleasant {q[1]:.2f} useful {q[2]:.2f} rich {q[3]:.2f} |", ", ".join(f"{names[i]} {P[i]:.2f}" for i in o), flush=True)
