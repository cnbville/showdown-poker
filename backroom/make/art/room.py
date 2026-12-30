# The back room, drawn in layers for the live game: the walls, the chairs, and what the room looks like from Vera's face and from the table.
# usage: python -I room.py back|chairs|face|table out width height samples [haze]
import bpy, math, random, sys, time
from mathutils import Vector, Matrix, Euler

MODE, OUT, W, H, SPP = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
HAZE = float(sys.argv[6]) if len(sys.argv) > 6 else 0.0
TEX = "/tmp/plan/scene/tex/"
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
C = S.collection

# ---------- materials ----------
def mat(name):
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    t = m.node_tree; b = next((n for n in t.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if b is None:
        t.nodes.clear(); b = t.nodes.new("ShaderNodeBsdfPrincipled"); o = t.nodes.new("ShaderNodeOutputMaterial"); t.links.new(b.outputs[0], o.inputs[0])
    return m, t, b
def put(b, **k):
    for n, v in k.items():
        n = n.replace("_", " ")
        s = next((i for i in b.inputs if i.name.lower() == n.lower()), None)
        if s is None: print("no input", n); continue
        s.default_value = v
def rgb(h, a=1.0):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (a,)
def plain(name, color, rough=.5, metal=0.0, coat=0.0, emit=0.0, **k):
    m, t, b = mat(name); put(b, Base_Color=rgb(color), Roughness=rough, Metallic=metal, Coat_Weight=coat, **k)
    if emit: put(b, Emission_Color=rgb(color), Emission_Strength=emit)
    return m
def ramp(t, src, stops):
    r = t.nodes.new("ShaderNodeValToRGB"); e = r.color_ramp.elements
    while len(e) > 1: e.remove(e[-1])
    e[0].position, e[0].color = stops[0][0], rgb(stops[0][1])
    for p, c in stops[1:]: x = e.new(p); x.color = rgb(c)
    t.links.new(src, r.inputs[0]); return r.outputs[0]
def noise(t, vec, scale, detail=6, rough=.6):
    n = t.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = detail; n.inputs["Roughness"].default_value = rough
    if vec: t.links.new(vec, n.inputs["Vector"])
    return n.outputs[0]
def bump(t, b, src, strength, dist=.001):
    n = t.nodes.new("ShaderNodeBump"); n.inputs["Strength"].default_value = strength; n.inputs["Distance"].default_value = dist
    t.links.new(src, n.inputs["Height"]); t.links.new(n.outputs[0], b.inputs["Normal"])
def coord(t, kind="Object", scale=(1, 1, 1), rot=(0, 0, 0)):
    c = t.nodes.new("ShaderNodeTexCoord"); m = t.nodes.new("ShaderNodeMapping"); m.inputs["Scale"].default_value = scale; m.inputs["Rotation"].default_value = rot
    t.links.new(c.outputs[kind], m.inputs["Vector"]); return m.outputs[0]

def felt_mat():
    m, t, b = mat("felt"); v = coord(t); put(b, Roughness=.96, Sheen_Weight=.35, Sheen_Roughness=.4, Specular_IOR_Level=.15)
    t.links.new(ramp(t, noise(t, v, 5, 4), [(.3, "#0d4a2c"), (.7, "#126039")]), b.inputs["Base Color"])
    bump(t, b, noise(t, v, 900, 2, .8), .35, .0006); return m
def leather_mat(name, dark, light, rough=.42):
    m, t, b = mat(name); v = coord(t); put(b, Roughness=rough, Coat_Weight=.12, Coat_Roughness=.35)
    t.links.new(ramp(t, noise(t, v, 14, 5), [(.35, dark), (.7, light)]), b.inputs["Base Color"])
    vo = t.nodes.new("ShaderNodeTexVoronoi"); vo.inputs["Scale"].default_value = 210; t.links.new(v, vo.inputs["Vector"]); bump(t, b, vo.outputs["Distance"], .3, .0012); return m
def wood_mat(name, dark, light, scale=(1, 14, 14), rough=.32, coat=.3):
    m, t, b = mat(name); v = coord(t, scale=scale); put(b, Roughness=rough, Coat_Weight=coat, Coat_Roughness=.2)
    n = noise(t, v, 3.2, 8, .62); t.links.new(ramp(t, n, [(.3, dark), (.52, light), (.72, dark)]), b.inputs["Base Color"]); bump(t, b, n, .12, .002); return m
def brick_mat():
    m, t, b = mat("brick"); v = coord(t, rot=(math.radians(90), 0, 0)); k = t.nodes.new("ShaderNodeTexBrick"); t.links.new(v, k.inputs["Vector"])
    for n, x in (("Scale", 4.6), ("Mortar Size", .022), ("Mortar Smooth", .25), ("Bias", -.1), ("Brick Width", .95), ("Row Height", .31)): k.inputs[n].default_value = x
    k.inputs["Color1"].default_value = rgb("#9a4d38"); k.inputs["Color2"].default_value = rgb("#5c2c22"); k.inputs["Mortar"].default_value = rgb("#8f8174")
    n = noise(t, v, 9, 8, .7); mx = t.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = .75
    t.links.new(k.outputs["Color"], mx.inputs[6]); t.links.new(ramp(t, n, [(.25, "#6f6a66"), (.75, "#ffffff")]), mx.inputs[7]); t.links.new(mx.outputs[2], b.inputs["Base Color"])
    put(b, Roughness=.88)
    ma = t.nodes.new("ShaderNodeMath"); ma.operation = "SUBTRACT"; mul = t.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = .35; t.links.new(n, mul.inputs[0])
    t.links.new(mul.outputs[0], ma.inputs[0]); t.links.new(k.outputs["Fac"], ma.inputs[1]); bump(t, b, ma.outputs[0], .9, .012); return m
def picture_mat(name, path, rough=.32):
    m, t, b = mat(name); i = t.nodes.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(path); i.interpolation = "Cubic"; t.links.new(i.outputs["Color"], b.inputs["Base Color"]); put(b, Roughness=rough, Coat_Weight=.15, Coat_Roughness=.25); return m

# ---------- shapes ----------
def mesh(name, verts, faces, mats, uvs=None, index=None, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces)
    for m in mats: me.materials.append(m)
    if uvs:
        l = me.uv_layers.new(name="UV")
        for p in me.polygons:
            for li in p.loop_indices: l.data[li].uv = uvs(p.index, me.vertices[me.loops[li].vertex_index].co)
    for p in me.polygons:
        p.use_smooth = smooth
        if index: p.material_index = index(p.index)
    me.validate(); me.update(); return me
def add(me, loc=(0, 0, 0), rot=(0, 0, 0), scale=1.0, name=None):
    o = bpy.data.objects.new(name or me.name, me); o.location = loc; o.rotation_euler = rot; o.scale = (scale,) * 3 if isinstance(scale, (int, float)) else scale; C.objects.link(o); return o
def soft(o, width=.004, seg=3, angle=40):
    b = o.modifiers.new("b", "BEVEL"); b.width = width; b.segments = seg; b.limit_method = "ANGLE"; b.angle_limit = math.radians(angle); return o
def box(name, size, loc, m, rot=(0, 0, 0), bevel=.004):
    x, y, z = (s / 2 for s in size); v = [(a * x, b * y, c * z) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    o = add(mesh(name, v, f, [m], smooth=False), loc, rot); return soft(o, bevel) if bevel else o
def lathe(name, prof, mats, n=48, index=None, smooth=True, caps=True):
    v, f = [], []
    for r, z in prof:
        for k in range(n): a = 2 * math.pi * k / n; v.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(len(prof) - 1):
        for k in range(n): j = (k + 1) % n; f.append((i * n + k, i * n + j, (i + 1) * n + j, (i + 1) * n + k))
    if caps: f.append(tuple(range(n))[::-1]); f.append(tuple((len(prof) - 1) * n + k for k in range(n)))
    return mesh(name, v, f, mats, index=index, smooth=smooth)
# the outline of a table with two round ends: half the straight part, radius
HALF, R = .52, .56
def oval(r, n=64):
    p = []
    for k in range(n + 1): a = -math.pi / 2 + math.pi * k / n; p.append((HALF + r * math.cos(a), r * math.sin(a)))
    for k in range(n + 1): a = math.pi / 2 + math.pi * k / n; p.append((-HALF + r * math.cos(a), r * math.sin(a)))
    return p
def sweep(name, prof, m, closed=True):
    rings = [[(x, y, z) for x, y in oval(r)] for r, z in prof]; n = len(rings[0]); v = [q for g in rings for q in g]; f = []; c = len(prof)
    for i in range(c if closed else c - 1):
        for k in range(n): j = (k + 1) % n; i2 = (i + 1) % c; f.append((i * n + k, i2 * n + k, i2 * n + j, i * n + j))
    return add(mesh(name, v, f, [m]))
def plate(name, r, z, m):
    p = oval(r); return add(mesh(name, [(x, y, z) for x, y in p], [tuple(range(len(p)))], [m], smooth=False))

FELT, RAIL, WOOD, DARKWOOD = felt_mat(), leather_mat("rail", "#2a0b0d", "#4a1216"), wood_mat("walnut", "#2a160c", "#6a3b1d"), wood_mat("dark", "#120a07", "#2c1a10", rough=.5, coat=.05)
SEAT = leather_mat("seat", "#1a0c0b", "#33130f", .5); BRASS = plain("brass", "#b08a4a", .28, 1.0); BLACK = plain("black", "#0b0b0d", .45)
Z = .76   # the height of the felt

# ---------- the table ----------
plate("felt", R - .055, Z, FELT)
line = sweep("line", [(R - .245, Z + .0006), (R - .240, Z + .0006), (R - .240, Z + .0002), (R - .245, Z + .0002)], plain("line", "#c9b06a", .8))
sweep("trim", [(R - .062, Z - .02), (R - .062, Z + .006), (R - .054, Z + .010), (R - .004, Z + .010), (R + .002, Z + .004), (R + .002, Z - .02)], WOOD)
arc = [(R + .052 + .056 * math.cos(a), Z + .012 + .036 * math.sin(a)) for a in [math.radians(x) for x in range(0, 360, 15)]]
sweep("rail", arc, RAIL)
sweep("apron", [(R + .06, Z - .02), (R + .06, Z - .13), (R + .02, Z - .14), (R + .02, Z - .02)], DARKWOOD)
add(lathe("foot", [(.34, 0), (.34, .04), (.12, .1), (.10, .55), (.22, .64)], [DARKWOOD]))
# cup holders of brass in the trim
for x, y in ((-.36, -R + .028), (.36, -R + .028), (-.36, R - .028), (.36, R - .028), (0, R - .028)):
    add(lathe("cup", [(.0205, Z + .0105), (.0245, Z + .0135), (.027, Z + .0105), (.020, Z + .010), (.019, Z - .015)], [BRASS]), (x, y, 0))

MARK_TABLE = set(bpy.data.objects)
# ---------- chairs ----------
def chair(x, y, face):
    a0 = math.radians(face); n = 26; v, f = [], []
    for k in range(n + 1):
        a = math.radians(-78 + 156 * k / n); lift = .06 * math.cos(a) ** 2
        for r_, z in ((.27, .46), (.285, .62), (.30, .86 + lift), (.315, .885 + lift), (.345, .86 + lift), (.33, .62), (.315, .46)): v.append((r_ * math.cos(a), r_ * math.sin(a), z))
    m = 7
    for k in range(n):
        for i in range(m): j = (i + 1) % m; f.append((k * m + i, (k + 1) * m + i, (k + 1) * m + j, k * m + j))
    f.append(tuple(range(m))); f.append(tuple(n * m + i for i in range(m))[::-1])
    o = add(mesh("back", v, f, [SEAT]), (x, y, 0), (0, 0, a0)); s = o.modifiers.new("s", "SUBSURF"); s.levels = s.render_levels = 2
    o = add(lathe("seat", [(.20, .42), (.27, .43), (.285, .47), (.26, .505), (.001, .515)], [SEAT]), (x, y, 0)); s = o.modifiers.new("s", "SUBSURF"); s.levels = s.render_levels = 1
    for k in range(4): a = a0 + math.pi / 4 + k * math.pi / 2; add(lathe("leg", [(.012, 0), (.018, .43)], [DARKWOOD], 16), (x + .2 * math.cos(a), y + .2 * math.sin(a), 0))
    # brass nails along the back
    for k in range(25):
        a = a0 + math.radians(-70 + 140 * k / 24); lift = .06 * math.cos(a - a0) ** 2; add(NAIL, (x + .296 * math.cos(a), y + .296 * math.sin(a), .80 + lift))
bpy.ops.mesh.primitive_uv_sphere_add(radius=.0055, segments=12, ring_count=8); s0 = bpy.context.object; NAIL = s0.data; NAIL.materials.append(BRASS); bpy.data.objects.remove(s0)
for x, y, face in ((0, 1.10, 90), (.84, .90, 62), (-.84, .90, 118), (1.42, .10, 6), (-1.42, .10, 174)): chair(x, y, face)
MARK_CHAIRS = set(bpy.data.objects) - MARK_TABLE

# ---------- the room ----------
BR = brick_mat(); YB = 2.55
box("wall", (7.4, .1, 3.1), (0, YB + .05, 1.5), BR, bevel=0)
box("side1", (.1, 6, 3.1), (-3.3, 0, 1.5), plain("paint1", "#1c2420", .85), bevel=0); box("side2", (.1, 6, 3.1), (3.3, 0, 1.5), plain("paint2", "#1c2420", .85), bevel=0)
box("ceiling", (7.4, 7, .1), (0, 0, 2.9), plain("ceil", "#141414", .9), bevel=0)
fm, t, b = mat("floor"); v = coord(t); k = t.nodes.new("ShaderNodeTexBrick"); t.links.new(v, k.inputs["Vector"])
for n_, x in (("Scale", 1.0), ("Mortar Size", .003), ("Brick Width", 1.6), ("Row Height", .14)): k.inputs[n_].default_value = x
k.inputs["Color1"].default_value = rgb("#3b2416"); k.inputs["Color2"].default_value = rgb("#24150d"); k.inputs["Mortar"].default_value = rgb("#060403"); t.links.new(k.outputs["Color"], b.inputs["Base Color"]); put(b, Roughness=.38, Coat_Weight=.15); bump(t, b, noise(t, coord(t, scale=(2, 26, 1)), 3, 6), .15, .002)
box("floor", (7.4, 7, .1), (0, 0, -.05), fm, bevel=0)
box("skirting", (7.4, .03, .16), (0, YB - .015, .08), DARKWOOD); box("panel", (7.4, .04, .92), (0, YB - .02, .46), DARKWOOD, bevel=.006); box("panelcap", (7.4, .07, .035), (0, YB - .035, .935), WOOD, bevel=.008)
# a shelf with bottles and light behind them
SX = 1.62
glow = plain("glow", "#ffab54", .5, emit=3.2)
for z in (1.34, 1.80): box("board", (1.36, .20, .032), (SX, YB - .10, z), WOOD, bevel=.005); box("strip", (1.26, .008, .012), (SX, YB - .02, z + .026), glow, bevel=0)
tints = ["#8a4a12", "#234a25", "#d9d4c2", "#5a1a10", "#1f3b57", "#a5691f", "#c9c4b0"]; G = []
for c in tints: m_, t, b = mat("bottle" + c); put(b, Base_Color=rgb(c), Roughness=.06, IOR=1.45, Transmission_Weight=1.0); G.append(m_)
LAB = [plain("label" + str(i), c, .7) for i, c in enumerate(("#e8dcc0", "#a71930", "#1b1b1e", "#c9a24b"))]
for z in (1.356, 1.816):
    x = SX - .60
    while x < SX + .60:
        w = random.uniform(.030, .043); h = random.uniform(.19, .25); nk = random.uniform(.06, .1); g = random.choice(G); y = YB - .105 + random.gauss(0, .012)
        add(lathe("bottle", [(w * .96, 0), (w, .008), (w, h), (w * .55, h + .035), (.0125, h + .055), (.0125, h + .055 + nk), (.015, h + .058 + nk), (.015, h + .072 + nk)], [g], 32), (x, y, z))
        add(lathe("label", [(w + .0006, h * .22), (w + .0006, h * .72)], [random.choice(LAB)], 32), (x, y, z)); x += w * 2 + random.uniform(.016, .034)
# the sign: tubes that glow
def sign(text, x, z, size, color, strength, font="/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf"):
    cu = bpy.data.curves.new("sign", "FONT"); cu.body = text; cu.font = bpy.data.fonts.load(font); cu.size = size; cu.align_x = "CENTER"; cu.align_y = "CENTER"; cu.space_character = 1.12; cu.fill_mode = "NONE"; cu.bevel_depth = .0062; cu.bevel_resolution = 4
    m_, t, b = mat("neon"); put(b, Base_Color=rgb(color), Emission_Color=rgb(color), Emission_Strength=strength); cu.materials.append(m_)
    o = bpy.data.objects.new("sign", cu); o.location = (x, YB - .055, z); o.rotation_euler = (math.radians(90), 0, 0); C.objects.link(o); return o
sign("SHOWDOWN", -1.50, 1.66, .29, "#ff2d3f", 14)

MARK_ROOM = set(bpy.data.objects)
# ---------- light ----------
LX, LY, LZ = 0, .10, 1.60
shade = plain("shade", "#10231a", .28, coat=.6); inner = plain("inner", "#efe6d2", .6)
prof = [(.035, .20), (.05, .19), (.075, .15), (.15, .09), (.285, .012), (.295, 0)]
o = add(lathe("shade", prof, [shade], 72), (LX, LY, LZ)); bpy.data.meshes[o.data.name]; me = o.data
o2 = add(lathe("lining", [(r_ - .004, z_ - .003) for r_, z_ in prof], [inner], 72), (LX, LY, LZ))
for q in (o, o2):   # open below and above
    import bmesh
    bm = bmesh.new(); bm.from_mesh(q.data); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[f_ for f_ in bm.faces if len(f_.verts) > 4 and f_.calc_center_median().z < .05], context="FACES_ONLY"); bm.to_mesh(q.data); bm.free()
add(lathe("rim", [(.293, -.004), (.298, -.002), (.298, .004), (.293, .004), (.293, -.004)], [BRASS], 72, caps=False), (LX, LY, LZ)); add(lathe("cord", [(.006, .19), (.006, 1.1)], [BLACK], 12), (LX, LY, LZ)); add(lathe("cap", [(.036, .19), (.036, .235), (.012, .26)], [BRASS], 32), (LX, LY, LZ))
bulb = plain("bulb", "#ffcf96", .5, emit=60); bpy.ops.mesh.primitive_uv_sphere_add(radius=.034, segments=32, ring_count=16, location=(LX, LY, LZ + .075)); bpy.context.object.data.materials.append(bulb)
def lamp(kind, loc, power, color, size=.1, aim=None, **k):
    l_ = bpy.data.lights.new(kind, kind); l_.energy = power; l_.color = rgb(color)[:3]
    if kind == "AREA": l_.size = size
    else: l_.shadow_soft_size = size
    for n_, x in k.items(): setattr(l_, n_, x)
    o_ = bpy.data.objects.new(kind, l_); o_.location = loc
    if aim: o_.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    C.objects.link(o_); return o_
bpy.context.object.visible_shadow = False
lamp("SPOT", (LX, LY, LZ + .045), 34, "#ffc98c", .05, (LX, LY, 0), spot_size=math.radians(142), spot_blend=.55)
lamp("AREA", (-3.0, .3, 2.0), 60, "#5f86c9", 1.4, (0, .6, .8))           # night through a window at the left
lamp("AREA", (.9, -1.6, 2.6), 30, "#ffb070", 1.6, (0, .4, .9))            # a little light behind you
lamp("AREA", (-1.5, YB - .7, 2.7), 9, "#ff8a5a", .5, (-1.5, YB, 1.0)); lamp("AREA", (.2, YB - .7, 2.7), 6, "#ffb27a", .5, (.2, YB, 1.0))
lamp("AREA", (SX, YB - .4, 2.45), 22, "#ffb060", .7, (SX, YB, 1.5))
wd = bpy.data.worlds.new("w"); S.world = wd
try: wd.use_nodes = True
except Exception: pass
wt = wd.node_tree; bg = next((n for n in wt.nodes if n.type == "BACKGROUND"), None) or wt.nodes.new("ShaderNodeBackground"); bg.inputs[0].default_value = rgb("#0a0d14"); bg.inputs[1].default_value = .25
if HAZE:   # smoke in the light of the lamp
    hz = bpy.data.materials.new("haze")
    try: hz.use_nodes = True
    except Exception: pass
    t = hz.node_tree; t.nodes.clear(); vs = t.nodes.new("ShaderNodeVolumePrincipled"); vs.inputs["Density"].default_value = HAZE; vs.inputs["Color"].default_value = (1, 1, 1, 1); vs.inputs["Anisotropy"].default_value = .45; ou = t.nodes.new("ShaderNodeOutputMaterial"); t.links.new(vs.outputs[0], ou.inputs["Volume"])
    box("air", (6.4, 5.6, 2.8), (0, -.3, 1.42), hz, bevel=0)

# ---------- what is seen ----------
lampset = {o for o in set(bpy.data.objects) - MARK_ROOM if o.type == "MESH" and o.name.split(".")[0] in ("shade", "lining", "rim", "cord", "cap", "Sphere")}
cam = bpy.data.cameras.new("c"); co = bpy.data.objects.new("c", cam); C.objects.link(co); S.camera = co; cam.clip_start = .02
def hide(objs):
    for o in objs: o.visible_camera = False
if MODE in ("back", "chairs"):
    co.location = (0, -1.25, 1.36); aim = Vector((0, .60, .98)); co.rotation_euler = (aim - co.location).to_track_quat("-Z", "Y").to_euler(); cam.lens = 18; cam.sensor_width = 36; cam.dof.use_dof = True; cam.dof.focus_distance = 2.05; cam.dof.aperture_fstop = 2.0
    hide(MARK_TABLE | lampset)
    if MODE == "back": hide(MARK_CHAIRS)
    else: hide(MARK_ROOM - MARK_CHAIRS - MARK_TABLE); S.render.film_transparent = True
else:   # all around
    cam.type = "PANO"
    try: cam.panorama_type = "EQUIRECTANGULAR"
    except Exception: cam.cycles.panorama_type = "EQUIRECTANGULAR"
    co.location = (0, .78, 1.25) if MODE == "face" else (0, 0, .92); co.rotation_euler = (math.radians(90), 0, 0)
    if MODE == "table": hide({o for o in MARK_TABLE if o.name.split(".")[0] in ("felt", "line")})
# ---------- draw ----------
S.render.engine = "CYCLES"; cy = S.cycles; cy.device = "CPU"; cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .02; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"
cy.max_bounces = 12; cy.transparent_max_bounces = 8; cy.transmission_bounces = 12; cy.diffuse_bounces = 4; cy.glossy_bounces = 4; cy.volume_bounces = 0; cy.sample_clamp_indirect = 4; cy.caustics_reflective = False; cy.caustics_refractive = False
S.render.resolution_x, S.render.resolution_y = W, H; S.render.threads_mode = "FIXED"; S.render.threads = int(__import__("os").environ.get("THREADS", "4"))
S.render.image_settings.file_format = "OPEN_EXR"; S.render.image_settings.color_mode = "RGBA"; S.render.image_settings.color_depth = "16"; S.render.filepath = OUT
t0 = time.time(); bpy.ops.render.render(write_still=True); print("drawn in", round(time.time() - t0), "s", MODE)
if MODE in ("back", "chairs"):
    import json; dg = bpy.context.evaluated_depsgraph_get(); m = cam_m = co.calc_matrix_camera(dg, x=W, y=H) @ co.matrix_world.inverted(); json.dump([list(r) for r in m], open(OUT + ".json", "w"))
