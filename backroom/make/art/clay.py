# Quick look at a mesh: python -I clay.py in.npz out.png [size] -- npz holds v (n,3) y up in 10 cm units, f (quads), optional col (n,3), list of views
import bpy, sys, math, numpy as np
from mathutils import Vector
import os
VIEW = "/tmp/s2/cache/view-%d.png" % os.getpid()
inp, out = sys.argv[1], sys.argv[2]; size = int(sys.argv[3]) if len(sys.argv) > 3 else 520; spp = int(sys.argv[4]) if len(sys.argv) > 4 else 12
z = np.load(inp, allow_pickle=True)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
def mat(name, col, rough=.55, vc=False, sss=0):
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    t = m.node_tree; b = next(n for n in t.nodes if n.type == "BSDF_PRINCIPLED"); b.inputs["Base Color"].default_value = (*col, 1); b.inputs["Roughness"].default_value = rough
    if sss: b.inputs["Subsurface Weight"].default_value = sss; b.inputs["Subsurface Radius"].default_value = (.06, .025, .012); b.inputs["Subsurface Scale"].default_value = 1
    if vc:
        a = t.nodes.new("ShaderNodeVertexColor"); a.layer_name = "Col"; t.links.new(a.outputs[0], b.inputs["Base Color"])
    return m
parts = [k[2:] for k in z.files if k.startswith("v_")]
for p in parts:
    v, f = z["v_" + p], z["f_" + p]; me = bpy.data.meshes.new(p); me.from_pydata([(a, -c, b) for a, b, c in v.tolist()], [], [list(dict.fromkeys(q)) for q in f.tolist()])
    col = z["c_" + p] if "c_" + p in z.files else None
    if col is not None and col.ndim == 2:
        l = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT"); l.data.foreach_set("color", np.c_[col, np.ones(len(col))].astype("f").ravel()); me.materials.append(mat(p, (1, 1, 1), .5, True, .0))
    else: me.materials.append(mat(p, tuple(col) if col is not None else (.62, .45, .38), .5))
    for q in me.polygons: q.use_smooth = True
    o = bpy.data.objects.new(p, me); S.collection.objects.link(o)
def area(loc, aim, e, s, c=(1, 1, 1)):
    l = bpy.data.lights.new("a", "AREA"); l.energy = e; l.size = s; l.color = c; o = bpy.data.objects.new("a", l); o.location = loc; o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); S.collection.objects.link(o)
c = Vector(z["at"].tolist()) if "at" in z.files else Vector((0, 0, 7.3)); c = Vector((c.x, -c.z, c.y)) if "at" in z.files else c
R = float(z["r"]) if "r" in z.files else 1.7
area(c + Vector((-3 * R, -4 * R, 4 * R)), c, 260 * R * R, 3 * R, (1, .93, .85)); area(c + Vector((5 * R, -2 * R, 1 * R)), c, 90 * R * R, 3 * R, (.8, .88, 1)); area(c + Vector((2 * R, 5 * R, 3 * R)), c, 200 * R * R, 2 * R)
w = bpy.data.worlds.new("w"); S.world = w
try: w.use_nodes = True
except Exception: pass
bg = next((n for n in w.node_tree.nodes if n.type == "BACKGROUND"), None); bg.inputs[0].default_value = (.32, .34, .38, 1); bg.inputs[1].default_value = .5
S.render.engine = "CYCLES"; S.cycles.device = "CPU"; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.denoiser = "OPENIMAGEDENOISE"; S.cycles.max_bounces = 4
S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Medium High Contrast"; S.render.resolution_x = S.render.resolution_y = size
views = z["views"].tolist() if "views" in z.files else [0, 35, 90]
from PIL import Image
ims = []
for a in views:
    el = 0
    if isinstance(a, (list, tuple)): a, el = a
    cam = bpy.data.cameras.new("c"); cam.lens = 85; cam.sensor_width = 36; o = bpy.data.objects.new("c", cam); S.collection.objects.link(o); d = R * 2 * 85 / 36 * 1.02
    a = math.radians(a); e = math.radians(el); o.location = c + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * d; o.rotation_euler = (c - o.location).to_track_quat("-Z", "Y").to_euler(); S.camera = o; cam.clip_end = 1000
    S.render.filepath = VIEW; bpy.ops.render.render(write_still=True); ims.append(Image.open(VIEW).convert("RGB"))
W = Image.new("RGB", (size * len(ims), size))
for k, i in enumerate(ims): W.paste(i, (k * size, 0))
W.save(out)
