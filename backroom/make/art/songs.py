# Trap soul for the room. An open music model plays it: ACE-Step 1.5 XL turbo (MIT licence, trained on licensed, free and synthetic music). It reads the descriptions below and nothing else.
#   python -I songs.py <folder of the model> <folder for the result> <which songs, a regular expression> <seeds, 1,2,3> [seconds]
# Every song is made with several seeds. listen.py then says which of them came out best, finish.py makes them equally loud and turns them into files for the page.
import json, os, re, sys, time
SONGS = [
 dict(id="lowlight", name="Low light", bpm=65, key="F minor", text="A slow, moody trap soul instrumental. Warm Rhodes electric piano plays lush minor ninth chords soaked in reverb, over a deep, long, gliding 808 sub bass. Sparse half-time trap drums with a crisp clap, soft kick and delicate rolling hi-hats with triplet rolls. Faint pitched-down wordless R&B vocal chops drift in the background. Late night, intimate, dark and smooth, polished modern R&B production with a warm low end."),
 dict(id="passenger", name="Passenger side", bpm=68, key="D major", text="Alternative R&B, trap soul. A slow, intimate instrumental. Mellow electric guitar with chorus, smooth electric piano chords and layered falsetto background harmonies without words float over a deep 808 bass, soft trap hi-hats, a dry snare and rimshot. Smoky, romantic, raw late-night R&B."),
 dict(id="rust", name="Rust", bpm=140, key="E minor", text="Melodic trap, alternative hip hop, emo rap beat. A grungy, chorus-drenched electric guitar riff and washed-out distorted guitars over hard-hitting distorted 808 bass, punchy trap drums, a sharp snare and rapid hi-hat rolls. Southern rap instrumental, melancholic, hazy and heavy."),
 dict(id="afterimage", name="Afterimage", bpm=130, key="C# minor", text="Trap soul, dark R&B, cloud rap. An ethereal instrumental with a pitched, chopped R&B vocal sample loop, warm electric piano chords, reversed pads and a heavy gliding 808 sub bass. Half-time trap drums, wide clap, skittering hi-hat rolls. Spacious reverb, nocturnal, hypnotic, smooth, clean modern mix."),
 dict(id="rainglass", name="Rain on glass", bpm=136, key="B minor", text="Guitar trap soul beat, R&B trap. A sad fingerpicked guitar loop with soft reverb over deep 808 bass, sparse kick, crisp snap and clap, trap hi-hats with triplet rolls, faint female vocal chops. Emotional, tender, slow late-night R&B instrumental."),
 dict(id="bluehour", name="Blue hour", bpm=66, key="F minor", text="Trap soul, contemporary R&B. A dark, moody instrumental with slow half-time trap drums: booming 808 sub bass with slides, crisp hi-hats with fast rolls and triplets, a snappy clap and a sparse kick. A reverb-soaked clean electric guitar loop, soft pads and pitched-down R&B vocal chops. Late night, melancholic, polished modern production."),
 dict(id="leather", name="Leather seats", bpm=64, key="Eb minor", text="Contemporary R&B, trap soul. A smooth, confident slow instrumental. Velvet Rhodes chords and a muted electric guitar lick with wah, gliding 808 bass, relaxed trap drums with layered claps and snaps, airy hi-hats with soft rolls, lush wordless background vocals. Silky, romantic, late-night R&B."),
 dict(id="overpass", name="Overpass", bpm=144, key="A minor", text="Melodic trap, alternative hip hop, southern rap beat. A hazy, detuned electric guitar loop with washed-out shoegaze guitars far in the background, over a booming, distorted 808 bass, hard punchy trap drums, a cracking snare, a wide clap and fast hi-hat rolls with open hats. Heavy, dreamy, restless trap instrumental, night drive."),
 dict(id="voicemail", name="Voicemail", bpm=124, key="G minor", text="Slow jam, trap soul, dark R&B. An intimate instrumental built on a chopped, pitched-down soul vocal sample and a lonely electric piano. Deep sustained 808 sub bass with slow slides, finger snaps, sparse kick, soft triplet hi-hats. Empty, smoky, late night, lots of reverb, modern R&B production."),
]
def main():
    os.environ["HF_HUB_OFFLINE"] = "1"; import torch, numpy as np; from diffusers import AceStepPipeline
    model, out, only, seeds = sys.argv[1:5]; sec = float(sys.argv[5]) if len(sys.argv) > 5 else 132.0; os.makedirs(out, exist_ok=True); torch.set_grad_enabled(False); t = time.time()
    pipe = AceStepPipeline.from_pretrained(model, torch_dtype=torch.bfloat16); pipe.set_progress_bar_config(disable=True); print("model ready", round(time.time() - t), "s", flush=True)
    for s in SONGS:
        if not re.search(only, s["id"]): continue
        for seed in map(int, seeds.split(",")):
            f = f"{out}/{s['id']}-{seed}.npy"
            if os.path.exists(f): continue
            t = time.time(); x = pipe(prompt=s["text"], lyrics="[Instrumental]", audio_duration=sec, bpm=s["bpm"], keyscale=s["key"], timesignature="4", num_inference_steps=8, generator=torch.Generator("cpu").manual_seed(seed), output_type="latent").audios
            np.save(f, x[0].float().numpy()); print(s["id"], seed, tuple(x.shape), round(time.time() - t), "s", flush=True)
if __name__ == "__main__": main()
