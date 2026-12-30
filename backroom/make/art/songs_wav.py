# the second half of songs.py: from the model's numbers to sound.   python -I songs_wav.py <folder of the model> <folder>
import glob, os, sys, time
import numpy as np, torch, soundfile as sf
from diffusers import AutoencoderOobleck
torch.set_grad_enabled(False); model, out = sys.argv[1:3]; vae = AutoencoderOobleck.from_pretrained(model + "/vae", torch_dtype=torch.float32).eval(); hop = int(np.prod(vae.config.downsampling_ratios)); SR = vae.config.sampling_rate; CH, OV = 250, 24
for f in sorted(glob.glob(out + "/*.npy")):
    w = f[:-4] + ".wav"
    if os.path.exists(w): continue
    t = time.time(); z = torch.from_numpy(np.load(f)).T[None]; n = z.shape[-1]; y = np.zeros((2, n * hop), np.float32)
    # piece by piece, each with a little more on both sides, so that no seam is heard
    for a in range(0, n, CH): b = min(n, a + CH); a0, b0 = max(0, a - OV), min(n, b + OV); q = vae.decode(z[:, :, a0:b0]).sample[0].numpy(); y[:, a * hop:b * hop] = q[:, (a - a0) * hop:(b - a0) * hop]
    y *= .891 / max(np.abs(y).max(), 1e-6); sf.write(w, y.T, SR, subtype="PCM_24"); print(os.path.basename(w), round(n * hop / SR, 1), "s of music in", round(time.time() - t), "s", flush=True)
