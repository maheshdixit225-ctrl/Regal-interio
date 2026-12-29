# Draws the wardrobe, foyer, pooja and children's room pictures on the site as 3D design views. Not part of the website build.
# Usage: blender -b -P scripts/render-rooms.py -- ASSETS OUT SCENE [SAMPLES] [PERCENT]
# ASSETS holds Poly Haven (CC0) materials and models: ASSETS/<name>/Diffuse.jpg, Rough.jpg, nor_gl.jpg or m.gltf
import math
import os
import random
import sys

import bpy
from mathutils import Matrix, Vector

args = sys.argv[sys.argv.index("--") + 1:]
ASSETS, OUT, SCENE = args[:3]
SAMPLES = int(args[3]) if len(args) > 3 else 64
PERCENT = int(args[4]) if len(args) > 4 else 40
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
root = scene.collection


# ---------- materials ----------
def linear(hexa):
    c = [int(hexa[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)


def plain(name, colour, rough=0.45, metal=0.0, coat=0.0, bump=0.0, sheen=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = linear(colour)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Sheen Weight"].default_value = sheen
    if bump:
        n, t = m.node_tree.nodes, m.node_tree.links
        noise, bn = n.new("ShaderNodeTexNoise"), n.new("ShaderNodeBump")
        noise.inputs["Scale"].default_value = 260
        bn.inputs["Strength"].default_value = bump
        bn.inputs["Distance"].default_value = 0.002
        t.new(noise.outputs["Fac"], bn.inputs["Height"])
        t.new(bn.outputs["Normal"], b.inputs["Normal"])
    return m


def textured(asset, size=1.0, turn=0.0, gain=1.0, sat=1.0, rough=None, normal=0.6, shuffle=True, tint=None):
    m = bpy.data.materials.new(asset)
    m.use_nodes = True
    n, t = m.node_tree.nodes, m.node_tree.links
    b = n["Principled BSDF"]
    co, mp = n.new("ShaderNodeTexCoord"), n.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1 / size,) * 3
    mp.inputs["Rotation"].default_value = (0, turn, 0) if shuffle else (0, 0, turn)
    t.new(co.outputs["Object"], mp.inputs["Vector"])
    if shuffle:  # each board takes its own piece of veneer
        info, mul = n.new("ShaderNodeObjectInfo"), n.new("ShaderNodeVectorMath")
        mul.operation = "SCALE"
        mul.inputs[0].default_value = (7.3, 3.1, 11.7)
        t.new(info.outputs["Random"], mul.inputs["Scale"])
        t.new(mul.outputs["Vector"], mp.inputs["Location"])

    def image(kind, data=True):
        path = f"{ASSETS}/{asset}/{kind}.jpg"
        if not os.path.exists(path):
            return None
        i = n.new("ShaderNodeTexImage")
        i.image = bpy.data.images.load(path, check_existing=True)
        i.projection = "BOX"
        i.projection_blend = 0.05
        if data:
            i.image.colorspace_settings.name = "Non-Color"
        t.new(mp.outputs["Vector"], i.inputs["Vector"])
        return i

    colour, hsv = image("Diffuse", False), n.new("ShaderNodeHueSaturation")
    hsv.inputs["Value"].default_value = gain
    hsv.inputs["Saturation"].default_value = sat
    t.new(colour.outputs["Color"], hsv.inputs["Color"])
    last = hsv.outputs["Color"]
    if tint:
        mix = n.new("ShaderNodeMix")
        mix.data_type, mix.blend_type = "RGBA", "MULTIPLY"
        mix.inputs["Factor"].default_value = 1
        mix.inputs[7].default_value = linear(tint)
        t.new(last, mix.inputs[6])
        last = mix.outputs[2]
    t.new(last, b.inputs["Base Color"])
    if rough is None and (r := image("Rough")):
        t.new(r.outputs["Color"], b.inputs["Roughness"])
    else:
        b.inputs["Roughness"].default_value = rough or 0.5
    if normal and (g := image("nor_gl")):
        nm = n.new("ShaderNodeNormalMap")
        nm.inputs["Strength"].default_value = normal
        t.new(g.outputs["Color"], nm.inputs["Color"])
        t.new(nm.outputs["Normal"], b.inputs["Normal"])
    return m


def glow(colour, power):
    m = bpy.data.materials.new("glow")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Emission Color"].default_value = linear(colour)
    b.inputs["Emission Strength"].default_value = power
    return m


def glass(tint="#ffffff", rough=0.0):
    # Lets light straight through for shadows, so a lit cabinet stays clean
    m = bpy.data.materials.new("glass")
    m.use_nodes = True
    n, t = m.node_tree.nodes, m.node_tree.links
    out = n["Material Output"]
    g, tr, mix, lp = n.new("ShaderNodeBsdfGlass"), n.new("ShaderNodeBsdfTransparent"), n.new("ShaderNodeMixShader"), n.new("ShaderNodeLightPath")
    g.inputs["Color"].default_value = linear(tint)
    g.inputs["Roughness"].default_value = rough
    tr.inputs["Color"].default_value = linear(tint)
    t.new(lp.outputs["Is Shadow Ray"], mix.inputs["Fac"])
    t.new(g.outputs[0], mix.inputs[1])
    t.new(tr.outputs[0], mix.inputs[2])
    t.new(mix.outputs[0], out.inputs["Surface"])
    return m


# ---------- shapes, in metres. x to the right, y away from the camera, z up ----------
def mesh(name, verts, faces, mat, smooth=False):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.materials.append(mat)
    if smooth:
        me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    o = bpy.data.objects.new(name, me)
    root.objects.link(o)
    return o


def box(x, y, z, mat, bevel=0.0015, name="board"):
    (a, b), (c, d), (e, f) = x, y, z
    m = Vector(((a + b) / 2, (c + d) / 2, (e + f) / 2))
    v = [Vector((i, j, k)) - m for i in (a, b) for j in (c, d) for k in (e, f)]
    o = mesh(name, v, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], mat)
    o.location = m
    if bevel:
        w = o.modifiers.new("b", "BEVEL")
        w.width, w.segments = bevel, 2
    return o


def tube(a, b, r, mat, sides=20):
    a, b = Vector(a), Vector(b)
    d = b - a
    q = d.to_track_quat("Z", "Y")
    v = [a + q @ Vector((r * math.cos(t), r * math.sin(t), h)) for h in (0, d.length) for t in [2 * math.pi * i / sides for i in range(sides)]]
    f = [(i, (i + 1) % sides, sides + (i + 1) % sides, sides + i) for i in range(sides)] + [tuple(range(sides))[::-1], tuple(range(sides, 2 * sides))]
    o = mesh("tube", v, f, mat, True)
    for p in o.data.polygons[-2:]:  # flat ends
        p.use_smooth = False
    o.data.set_sharp_from_angle(angle=math.radians(50))
    return o


def garment(x, y, top, length, mat, sleeve=0.56, width=0.44):
    # Hung side-on, so its sleeve and folds face the room
    rows, cols, ph = 26, 22, random.uniform(0, 6)
    thick = random.uniform(0.022, 0.034)
    v, f = [], []
    for side in (-1, 1):
        for r in range(rows):
            for c in range(cols):
                s, q = c / (cols - 1) * 2 - 1, r / (rows - 1)
                drop = 0.13 * abs(s) ** 1.6 * (1 - q)
                fold = 0.013 * q ** 0.7 * math.sin(s * 9 + ph + q) + 0.006 * math.sin(s * 21 + ph * 2)
                edge = (1 - abs(s) ** 6) ** 0.5
                v.append((x + side * thick * edge * (0.6 + 0.5 * q) + fold, y + s * width / 2 * (0.93 + 0.1 * q), top - drop - q * length))
    for k in range(2):
        for r in range(rows - 1):
            for c in range(cols - 1):
                i = k * rows * cols + r * cols + c
                f.append((i, i + 1, i + cols + 1, i + cols))
    o = mesh("garment", v, f, mat, True)
    if sleeve:
        ring, n = 14, 18
        v, f = [], []
        for r in range(n):
            q = r / (n - 1)
            for c in range(ring):
                t = 2 * math.pi * c / ring
                wob = 0.004 * math.sin(q * 17 + t * 2 + ph)
                v.append((x + (0.03 - 0.006 * q + wob) * math.cos(t) + 0.006 * math.sin(q * 5 + ph), y - width / 2 + 0.01 + 0.02 * q + (0.055 - 0.018 * q) * math.sin(t), top - 0.10 - q * sleeve))
        for r in range(n - 1):
            for c in range(ring):
                f.append((r * ring + c, r * ring + (c + 1) % ring, (r + 1) * ring + (c + 1) % ring, (r + 1) * ring + c))
        f.append(tuple(range(ring)))
        s = mesh("sleeve", v, f, mat, True)
        s.modifiers.new("s", "SUBSURF").render_levels = 1
    o.modifiers.new("s", "SUBSURF").render_levels = 1
    tube((x, y, top - 0.01), (x, y, top + 0.05), 0.0018, BRASS)
    return o


def rail(x0, x1, y, z, clothes, length=(0.72, 0.95), gap=0.062, fill=1.0, sleeve=0.56):
    tube((x0, y, z), (x1, y, z), 0.011, BRASS)
    x = x0 + 0.06
    while x < x0 + (x1 - x0) * fill - 0.04:
        garment(x, y, z - 0.05, random.uniform(*length), random.choice(clothes), sleeve)
        x += gap * random.uniform(0.9, 1.35)


def folded(x, y, z, w, n, mats, d=0.34):
    for _ in range(n):
        h, ww = random.uniform(0.028, 0.042), w * random.uniform(0.93, 1)
        o = box((x - ww / 2, x + ww / 2), (y, y + d), (z, z + h), random.choice(mats), h * 0.46, "fold")
        o.modifiers["b"].segments = 5
        for p in o.data.polygons:
            p.use_smooth = True
        z += h * 0.97


def bag(x, y, z, w, h, mat, d=0.13):
    v = [(sx * w / 2 * k, sy * d / 2 * k2, zz) for zz, k, k2 in ((0, 1, 1), (h * 0.75, 0.94, 0.85), (h, 0.86, 0.45)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    f = [(3, 2, 1, 0), (8, 9, 10, 11)] + [(r * 4 + i, r * 4 + (i + 1) % 4, r * 4 + 4 + (i + 1) % 4, r * 4 + 4 + i) for r in range(2) for i in range(4)]
    o = mesh("bag", v, f, mat)
    o.location = (x, y, z)
    b = o.modifiers.new("b", "BEVEL")
    b.width, b.segments = 0.012, 4
    pts = [(x + w * 0.27 * math.cos(t), y - 0.02, z + h * 0.93 + h * 0.42 * math.sin(t)) for t in [math.pi * i / 14 for i in range(15)]]
    for a, c in zip(pts, pts[1:]):
        tube(a, c, 0.006, mat, 10)
    box((x - 0.022, x + 0.022), (y - d / 2 - 0.004, y - d / 2 + 0.01), (z + h * 0.62, z + h * 0.68), BRASS, 0.003)


def shoe(x, y, z, mat, heel=0.0):
    # A plain closed shoe, toe towards the room
    n, ring = 16, 14
    v, f = [], []
    for i in range(n):
        q = i / (n - 1)  # toe to heel
        w = 0.041 * (math.sin(math.pi * min(1, 0.16 + q * 0.95)) ** 0.45) * (1 - 0.24 * math.exp(-((q - 0.62) / 0.18) ** 2))
        h = 0.034 + 0.052 * max(0, q - 0.35) ** 0.8
        base = heel * max(0, (q - 0.35) / 0.65) ** 1.4
        for c in range(ring):
            t = 2 * math.pi * c / ring
            v.append((x + w * math.cos(t), y + q * 0.255, z + base + max(0.0, h / 2 + h / 2 * math.sin(t) * (0.55 if q < 0.08 else 1))))
    for i in range(n - 1):
        for c in range(ring):
            f.append((i * ring + c, i * ring + (c + 1) % ring, (i + 1) * ring + (c + 1) % ring, (i + 1) * ring + c))
    f += [tuple(range(ring)), tuple(range((n - 1) * ring, n * ring))[::-1]]
    o = mesh("shoe", v, f, mat, True)
    o.modifiers.new("s", "SUBSURF").render_levels = 2
    if heel:
        tube((x, y + 0.235, z), (x, y + 0.228, z + heel + 0.01), 0.007, mat, 12)


def pair(x, y, z, mat, heel=0.0):
    shoe(x - 0.05, y, z, mat, heel)
    shoe(x + 0.05, y, z, mat, heel)


def prop(name, at, size=None, turn=0.0):
    # `size` is the height wanted, in metres
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=f"{ASSETS}/{name}/m.gltf")
    new = [o for o in bpy.data.objects if o not in before]
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ Vector(c) for o in new if o.type == "MESH" for c in o.bound_box]
    lo = Vector([min(p[i] for p in pts) for i in range(3)])
    hi = Vector([max(p[i] for p in pts) for i in range(3)])
    e = bpy.data.objects.new(name, None)
    root.objects.link(e)
    s = size / (hi.z - lo.z) if size else 1
    for o in new:
        if o.parent is None:
            o.parent = e
            o.matrix_parent_inverse = Matrix.Translation((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z))
    e.scale = (s,) * 3
    e.rotation_euler.z = turn
    e.location = at


def pouf(x, y, r=0.3, h=0.4):
    o = tube((x, y, 0.03), (x, y, h), r, plain("pouf", "#e9dcc6", 0.95, bump=1.0, sheen=0.5), 64)
    b = o.modifiers.new("b", "BEVEL")
    b.width, b.segments = 0.05, 6
    tube((x, y, 0.0), (x, y, 0.04), r * 0.93, BRASS, 64)


def area(at, look, size, power, colour="#fff4e4", size_y=None):
    d = bpy.data.lights.new("area", "AREA")
    d.energy, d.color = power, linear(colour)[:3]
    d.shape, d.size, d.size_y = "RECTANGLE", size, size_y or size
    o = bpy.data.objects.new("area", d)
    root.objects.link(o)
    o.location = at
    o.rotation_euler = (Vector(look) - Vector(at)).to_track_quat("-Z", "Y").to_euler()
    o.visible_camera = o.visible_glossy = False
    return o


def camera(at, look_x, lens, w, h, shift=0.0):
    # Kept level, so upright lines stay upright; `shift` raises or lowers the view
    c = bpy.data.cameras.new("c")
    c.lens, c.shift_y = lens, shift
    c.clip_start = 0.05
    o = bpy.data.objects.new("c", c)
    root.objects.link(o)
    o.location = at
    d = Vector((look_x[0] - at[0], look_x[1] - at[1], 0))
    o.rotation_euler = (math.pi / 2, 0, math.atan2(-d.x, d.y))
    scene.camera = o
    scene.render.resolution_x, scene.render.resolution_y = w, h


BRASS = plain("brass", "#b8894a", 0.28, 1.0)
BLACK = plain("black", "#1c1917", 0.4, 0.8)
LED = glow("#ffdfb0", 11)
CREAM = plain("cream", "#efe6d6", 0.4, bump=0.02)
WALL = plain("wall", "#e9dfcf", 0.85, bump=0.12)
CEIL = plain("ceiling", "#f6f1e8", 0.9)
FABRICS = [plain(f"f{i}", c, 0.9, bump=0.35, sheen=0.3) for i, c in enumerate(["#f2ece1", "#e2d5c0", "#c9b394", "#8f6f55", "#3d4a57", "#7d8b83", "#6d1a1a", "#b98b3f", "#d8c3b8", "#33291f"])]
LIGHT, WARM = FABRICS[:3] + [FABRICS[8]], [FABRICS[i] for i in (0, 1, 2, 3, 6, 7, 8)]
LEATHERS = [plain(f"l{i}", c, 0.38, coat=0.15) for i, c in enumerate(["#7a4a2b", "#e4d6c2", "#4d0f0e", "#241c18", "#b98d58"])]


def shell(x0, x1, front, back, height, floor, wall=WALL, side_left=True, side_right=True, rug=None):
    box((x0 - 3, x1 + 3), (front, back + 0.2), (-0.1, 0), floor, 0, "floor")
    box((x0 - 3, x1 + 3), (back, back + 0.1), (0, height), wall, 0)
    box((x0 - 3, x1 + 3), (front, back + 0.2), (height, height + 0.1), CEIL, 0)
    for x in (-1.5, -0.5, 0.5, 1.5):
        tube((x, back - 1.35, height - 0.004), (x, back - 1.35, height - 0.001), 0.04, glow("#fff0d8", 14), 32)
    if side_left:
        box((x0 - 0.1, x0), (front, back), (0, height), wall, 0)
    if side_right:
        box((x1, x1 + 0.1), (front, back), (0, height), wall, 0)
    if rug:
        (a, b), (c, d), m = rug
        box((a, b), (c, d), (0, 0.016), m, 0.007, "rug")


def carcass(x0, x1, y0, y1, z0, z1, mat, t=0.02, back=True):
    box((x0, x0 + t), (y0, y1), (z0, z1), mat)
    box((x1 - t, x1), (y0, y1), (z0, z1), mat)
    box((x0, x1), (y0, y1), (z1 - t, z1), mat)
    box((x0, x1), (y0, y1), (z0, z0 + t), mat)
    if back:
        box((x0, x1), (y1 - 0.01, y1), (z0, z1), mat, 0)


def shelf(x0, x1, y0, y1, z, mat, light=True):
    box((x0, x1), (y0, y1), (z - 0.022, z), mat)
    if light:
        box((x0 + 0.01, x1 - 0.01), (y0 + 0.018, y0 + 0.028), (z - 0.0265, z - 0.0225), LED, 0, "led")


def drawers(x0, x1, y0, z0, z1, n, mat, y1=None, handle=True):
    h = (z1 - z0) / n
    for i in range(n):
        box((x0 + 0.002, x1 - 0.002), (y0, y0 + 0.02), (z0 + i * h + 0.0025, z0 + (i + 1) * h - 0.0025), mat, 0.002)
        if handle:
            m, zz = (x0 + x1) / 2, z0 + (i + 1) * h - 0.035
            box((m - 0.07, m + 0.07), (y0 - 0.022, y0 - 0.014), (zz - 0.005, zz + 0.005), BRASS, 0.002)
            for s in (-0.055, 0.055):
                box((m + s - 0.004, m + s + 0.004), (y0 - 0.016, y0), (zz - 0.004, zz + 0.004), BRASS, 0)


def pull(x, y, z0, z1, mat=None):
    box((x - 0.007, x + 0.007), (y - 0.034, y - 0.022), (z0, z1), mat or BRASS, 0.003)
    for z in (z0 + 0.05, z1 - 0.05):
        box((x - 0.005, x + 0.005), (y - 0.024, y), (z - 0.006, z + 0.006), mat or BRASS, 0)


def shaker(x0, x1, y, z0, z1, mat, r=0.075, cross=()):
    g = 0.0018
    x0, x1, z0, z1 = x0 + g, x1 - g, z0 + g, z1 - g
    box((x0, x1), (y + 0.010, y + 0.020), (z0, z1), mat, 0)
    box((x0, x0 + r), (y, y + 0.02), (z0, z1), mat, 0.0025)
    box((x1 - r, x1), (y, y + 0.02), (z0, z1), mat, 0.0025)
    for z in (z0, z1 - r, *cross):
        box((x0 + r, x1 - r), (y, y + 0.02), (z, z + r), mat, 0.0025)


# ---------- the pictures ----------
def sliding():
    walnut = textured("walnut_veneer", 1.3, math.pi / 2, 0.8, 0.95, 0.42)
    upright = textured("walnut_veneer", 1.3, 0, 0.72, 0.95, 0.45)
    floor = textured("herringbone_parquet", 1.7, 0, 1.0, 0.8, None, 0.5, False)
    rug = plain("rug", "#e6dccb", 0.95, bump=0.9, sheen=0.4)
    bronze = plain("bronze", "#b59a78", 0.05, 1.0)
    H = 2.6
    shell(-2.0, 2.0, -5, 0.66, 2.75, floor, rug=((-1.35, 1.35), (-1.9, -0.55), rug))
    carcass(-1.6, 1.6, 0, 0.64, 0.06, H, upright)
    box((-1.6, 1.6), (0.05, 0.6), (0, 0.06), BLACK, 0)
    box((-2.0, 2.0), (0.02, 0.6), (H, 2.75), WALL, 0)
    for x in (-2.0, 1.6):
        box((x, x + 0.4), (0.02, 0.6), (0, H), WALL, 0)
    # The open part, on the right: lit shelves, hanging, drawers
    a, b = 0.62, 1.58
    box((a - 0.02, a), (0.1, 0.63), (0.08, H - 0.02), upright)
    shelf(a, b, 0.12, 0.62, 2.2, upright)
    shelf(a, b, 0.12, 0.62, 0.92, upright)
    shelf(a, b, 0.12, 0.62, 0.66, upright)
    drawers(a, b, 0.13, 0.09, 0.62, 2, walnut)
    rail(a, b, 0.38, 2.06, WARM, (0.74, 0.92), fill=0.97)
    folded(a + 0.24, 0.17, 0.66, 0.34, 4, LIGHT)
    folded(a + 0.68, 0.17, 0.66, 0.34, 3, WARM)
    folded(a + 0.25, 0.17, 2.2, 0.36, 4, LIGHT)
    prop("wicker_basket_01", (a + 0.7, 0.36, 2.2), 0.17)
    # Two sliding doors of horizontal slats, with a band of bronze mirror
    for x0, x1, y in ((-1.58, -0.46, 0.035), (-0.52, 0.62, 0.0)):
        box((x0, x1), (y + 0.012, y + 0.03), (0.08, H - 0.02), walnut, 0)
        for x in (x0, x1 - 0.025):
            box((x, x + 0.025), (y - 0.008, y + 0.03), (0.08, H - 0.02), BRASS, 0.002)
        z = 0.085
        while z < H - 0.05:
            if not 1.02 < z + 0.02 < 1.5:
                box((x0 + 0.025, x1 - 0.025), (y - 0.004, y + 0.013), (z, z + 0.031), walnut, 0.004)
            z += 0.038
        box((x0 + 0.025, x1 - 0.025), (y + 0.002, y + 0.012), (1.02, 1.5), bronze, 0)
        for z in (1.012, 1.5):
            box((x0 + 0.025, x1 - 0.025), (y - 0.006, y + 0.012), (z, z + 0.01), BRASS, 0)
    prop("potted_plant_01", (-1.78, -0.45, 0), 0.95)
    pouf(0.55, -1.15)
    area((-2.6, -3.2, 2.0), (0.2, 0, 1.2), 2.2, 120, "#fffaf2")
    area((1.5, -3.0, 2.6), (0, 0, 1.0), 2.5, 55)
    camera((0.1, -4.35, 1.3), (0.0, 0), 45, 1800, 1800, -0.045)


def hinged():
    green = plain("green", "#4d6f63", 0.42, coat=0.08, bump=0.03)
    oak = textured("oak_veneer_01", 1.2, 0, 1.0, 1.0, 0.5)
    floor = textured("herringbone_parquet", 1.7, 0, 1.05, 0.75, None, 0.5, False)
    rug = plain("rug", "#e6dccb", 0.95, bump=0.9, sheen=0.4)
    H = 2.7
    shell(-2.2, 2.2, -5, 0.62, 2.8, floor, rug=((-1.7, 0.9), (-2.0, -0.7), rug))
    box((-2.2, 2.2), (0.0, 0.6), (H, 2.8), green, 0.002)
    box((-1.75, 1.75), (0.04, 0.6), (0, 0.09), green, 0)
    for x in (-2.2, 1.75):
        box((x, x + 0.45), (0.05, 0.6), (0, H), WALL, 0)
    w = 0.52
    for i in range(5):
        x0 = -1.75 + i * w
        shaker(x0, x0 + w, 0, 0.09, 1.98, green, 0.07, (0.75,))
        shaker(x0, x0 + w, 0, 2.28, H, green, 0.07)
        pull(x0 + (w - 0.035 if i % 2 == 0 and i < 4 else 0.035), 0, 1.0, 1.28)
    # A lit ledge between the doors and the loft
    box((-1.75, 0.85), (0.02, 0.6), (1.98, 2.0), oak)
    box((-1.75, 0.85), (0.02, 0.6), (2.26, 2.28), oak)
    box((-1.75, 0.85), (0.56, 0.6), (2.0, 2.26), oak, 0)
    box((-1.74, 0.84), (0.05, 0.06), (2.253, 2.259), LED, 0)
    for x in (-0.89, 0.0):
        box((x - 0.01, x + 0.01), (0.02, 0.6), (2.0, 2.26), oak)
    prop("book_encyclopedia_set_01", (-1.4, 0.2, 2.0), 0.19)
    prop("ceramic_vase_01", (-1.05, 0.2, 2.0), 0.18)
    prop("wicker_basket_02", (-0.45, 0.22, 2.0), 0.17)
    prop("brass_vase_01", (0.2, 0.2, 2.0), 0.19)
    prop("ceramic_vase_03", (0.55, 0.2, 2.0), 0.2)
    # The open tower for shoes and bags
    a, b = 0.87, 1.73
    carcass(0.85, 1.75, 0.0, 0.6, 0.09, H, oak)
    drawers(a, b, 0.01, 0.11, 0.55, 2, green)
    levels = [0.57, 0.86, 1.15, 1.44, 1.78, 2.2]
    for i, z in enumerate(levels):
        shelf(a, b, 0.03, 0.58, z, oak, i > 0)
    box((a + 0.01, b - 0.01), (0.048, 0.058), (H - 0.026, H - 0.0215), LED, 0)
    for r, z in enumerate(levels[:3]):
        for k in range(3):
            pair(a + 0.15 + k * 0.28, 0.12, z, LEATHERS[(r * 2 + k) % 5], 0.0 if (r + k) % 2 else 0.05)
    bag(a + 0.22, 0.25, 1.44, 0.25, 0.19, LEATHERS[0])
    bag(a + 0.62, 0.25, 1.44, 0.22, 0.17, LEATHERS[2])
    folded(a + 0.22, 0.12, 1.78, 0.32, 6, LIGHT)
    folded(a + 0.62, 0.12, 1.78, 0.32, 5, WARM)
    prop("vintage_suitcase", (a + 0.42, 0.3, 2.2), 0.3)
    prop("modern_arm_chair_01", (-1.15, -1.25, 0.016), 0.8, -0.5)
    area((-2.8, -3.4, 2.1), (0, 0, 1.2), 2.4, 135, "#fffaf2")
    area((1.8, -3.0, 2.5), (0, 0, 1.0), 2.5, 60)
    camera((0.0, -4.5, 1.3), (0.0, 0), 45, 1800, 1800, -0.045)


def glazed():
    # Fluted cream shutters beside brass-framed glass doors, lit from inside
    walnut = textured("smoked_walnut_veneer", 1.3, 0, 1.0, 1.0, 0.5)
    floor = textured("marble_01", 2.2, 0, 1.15, 0.7, 0.16, 0.1, False)
    clear = glass("#fbf6ee")
    H = 2.66
    shell(-2.2, 2.2, -5, 0.62, 2.78, floor)
    box((-2.2, 2.2), (0.0, 0.6), (H, 2.78), CREAM, 0.002)
    box((-1.8, 1.8), (0.04, 0.6), (0, 0.08), CREAM, 0)
    for x in (-2.2, 1.8):
        box((x, x + 0.4), (0.05, 0.6), (0, H), WALL, 0)
    for x0 in (-1.8, 1.2):  # fluted shutters at each end
        for k in range(1 if x0 > 0 else 1):
            box((x0 + 0.002, x0 + 0.598), (0.012, 0.03), (0.08, H), CREAM, 0)
            n = 20
            for i in range(n):
                cx = x0 + 0.6 * (i + 0.5) / n
                tube((cx, 0.012, 0.082), (cx, 0.012, H - 0.002), 0.6 / n / 2 * 0.98, CREAM, 18)
        pull(x0 + (0.57 if x0 < 0 else 0.03), -0.004, 0.95, 1.55)
    carcass(-1.2, 1.2, 0.02, 0.6, 0.08, H, walnut)
    box((-0.01, 0.01), (0.05, 0.6), (0.1, H - 0.02), walnut)
    for a, b, long in ((-1.18, -0.01, True), (0.01, 1.18, False)):
        shelf(a, b, 0.06, 0.58, 2.24, walnut)
        box((a + 0.01, b - 0.01), (0.07, 0.08), (H - 0.026, H - 0.0215), LED, 0)
        for x in (a + 0.008, b - 0.012):
            box((x, x + 0.004), (0.075, 0.083), (0.12, 2.2), LED, 0)
        if long:
            shelf(a, b, 0.06, 0.58, 0.6, walnut)
            drawers(a, b, 0.07, 0.1, 0.57, 2, walnut)
            rail(a, b, 0.34, 2.1, WARM + [FABRICS[6]], (1.15, 1.32), 0.066)
        else:
            for z in (0.6, 1.3):
                shelf(a, b, 0.06, 0.58, z, walnut)
            drawers(a, b, 0.07, 0.1, 0.57, 2, walnut)
            rail(a, b, 0.34, 2.1, LIGHT + [FABRICS[7]], (0.6, 0.68), 0.064, sleeve=0.48)
            bag(a + 0.25, 0.26, 1.3 - 0.7 + 0.0, 0.3, 0.23, LEATHERS[0])
            bag(a + 0.62, 0.26, 0.6, 0.26, 0.2, LEATHERS[1])
            folded(a + 0.95, 0.14, 0.6, 0.3, 7, LIGHT)
    folded(-0.9, 0.14, 2.24, 0.34, 5, LIGHT)
    prop("wicker_basket_01", (-0.35, 0.32, 2.24), 0.15)
    bag(0.35, 0.26, 2.24, 0.28, 0.2, LEATHERS[2])
    folded(0.85, 0.14, 2.24, 0.34, 4, WARM)
    for i in range(4):  # glass doors in slim brass frames
        a, b = -1.2 + i * 0.6, -1.2 + (i + 1) * 0.6
        for x in (a + 0.002, b - 0.02):
            box((x, x + 0.018), (-0.004, 0.016), (0.085, H - 0.004), BRASS, 0.002)
        for z in (0.085, H - 0.022):
            box((a + 0.02, b - 0.02), (-0.004, 0.016), (z, z + 0.018), BRASS, 0.002)
        box((a + 0.02, b - 0.02), (0.004, 0.009), (0.1, H - 0.02), clear, 0)
        pull(b - 0.045 if i % 2 == 0 else a + 0.045, 0, 1.1, 1.4)
    prop("potted_plant_04", (-1.98, -0.35, 0), 0.5)
    pouf(0.0, -1.3)
    area((-2.8, -3.4, 2.1), (0, 0, 1.2), 2.4, 85, "#fffaf2")
    area((1.8, -3.0, 2.5), (0, 0, 1.0), 2.5, 40)
    camera((0.0, -4.5, 1.3), (0.0, 0), 45, 1800, 1800, -0.045)


def walkin(wide=False):
    walnut = textured("walnut_veneer", 1.3, 0, 0.75, 0.95, 0.45)
    floor = textured("herringbone_parquet", 1.7, 0, 1.05, 0.8, None, 0.5, False)
    rug = plain("rug", "#e6dccb", 0.95, bump=0.9, sheen=0.4)
    stone = textured("marble_01", 1.6, 0, 1.2, 0.6, 0.14, 0.05)
    X, H = 2.25, 2.6
    shell(-X - 0.6, X + 0.6, -5.5, 0.62, 2.8, floor, rug=((-1.5, 1.5), (-2.75, -0.45), rug))
    # A lit recess round the ceiling
    for a, b, c, d in ((-X, X, -0.03, -0.02), (-X, -X + 0.01, -5, 0), (X - 0.01, X, -5, 0)):
        box((a, b), (c, d), (H + 0.03, H + 0.05), glow("#ffdcae", 9), 0)
    box((-X - 0.6, X + 0.6), (0, 0.6), (H, 2.63), walnut)
    # Back wall: five bays
    w = 2 * X / 5
    for i in range(5):
        a, b = -X + i * w + 0.01, -X + (i + 1) * w - 0.01
        carcass(a - 0.01, b + 0.01, 0, 0.6, 0.06, H, walnut)
        box((a, b), (0.05, 0.5), (0, 0.06), BLACK, 0)
        shelf(a, b, 0.02, 0.58, 2.2, walnut)
        box((a + 0.02, b - 0.02), (0.04, 0.05), (H - 0.026, H - 0.0215), LED, 0)
        if i in (0, 4):
            drawers(a, b, 0.012, 0.08, 0.7, 3, walnut)
            shelf(a, b, 0.02, 0.58, 0.72, walnut, False)
            rail(a, b, 0.32, 2.06, LIGHT if i else WARM, (0.76, 0.96))
        elif i in (1, 3):
            shelf(a, b, 0.02, 0.58, 1.18, walnut)
            rail(a, b, 0.32, 2.06, WARM if i == 1 else LIGHT + [FABRICS[4], FABRICS[7]], (0.64, 0.76), sleeve=0.5)
            rail(a, b, 0.32, 1.04, [FABRICS[j] for j in (1, 2, 3, 4, 9)], (0.66, 0.78), sleeve=0)
        else:
            for k, z in enumerate((0.5, 0.92, 1.34, 1.77)):
                shelf(a, b, 0.02, 0.58, z, walnut)
            for k in range(3):
                pair(a + 0.16 + k * 0.27, 0.12, 0.08, LEATHERS[k], 0.04 * (k % 2))
                pair(a + 0.16 + k * 0.27, 0.12, 0.5, LEATHERS[(k + 3) % 5], 0.06 * ((k + 1) % 2))
            bag(a + 0.24, 0.26, 0.92, 0.3, 0.22, LEATHERS[0])
            bag(a + 0.65, 0.26, 0.92, 0.25, 0.2, LEATHERS[2])
            prop("book_encyclopedia_set_01", (a + 0.25, 0.25, 1.34), 0.2)
            prop("brass_vase_01", (a + 0.65, 0.25, 1.34), 0.28)
            folded(a + 0.24, 0.12, 1.77, 0.34, 6, LIGHT)
            folded(a + 0.66, 0.12, 1.77, 0.34, 5, WARM)
        if i % 2:
            prop("wicker_basket_01", (a + 0.22, 0.32, 2.2), 0.15)
            prop("wicker_basket_01", (a + 0.62, 0.32, 2.2), 0.15)
        else:
            folded(a + 0.24, 0.12, 2.2, 0.36, 5, LIGHT)
            folded(a + 0.66, 0.12, 2.2, 0.34, 4, WARM)
    # Side walls: tall cream shutters on the left, open shelves on the right
    for k in range(6):
        y1 = -0.02 - k * 0.55
        box((-X - 0.02, -X), (y1 - 0.547, y1), (0.06, H), CREAM, 0.003)
        box((-X, -X + 0.012), (y1 - (0.52 if k % 2 else 0.045), y1 - (0.505 if k % 2 else 0.03)), (0.9, 1.6), BRASS, 0.002)
    box((-X - 0.6, -X - 0.02), (-3.4, 0), (0, H), CREAM, 0)
    for k in range(4):
        y1, y0 = -k * 0.85, -(k + 1) * 0.85
        box((X, X + 0.5), (y0, y0 + 0.02), (0.06, H), walnut)
        box((X + 0.49, X + 0.5), (y0, y1), (0, H), walnut, 0)
        for j, z in enumerate((0.08, 0.5, 0.92, 1.34, 1.77, 2.2)):
            box((X, X + 0.49), (y0, y1), (z - 0.022, z), walnut)
            box((X + 0.02, X + 0.03), (y0 + 0.03, y1 - 0.01), (z - 0.0265, z - 0.0225), LED, 0)
            if k < 3:
                if j in (1, 2):
                    bag(X + 0.2, (y0 + y1) / 2 + 0.18, z, 0.24, 0.2, LEATHERS[(k + j) % 5])
                    bag(X + 0.2, (y0 + y1) / 2 - 0.2, z, 0.24, 0.2, LEATHERS[(k + j + 2) % 5])
                elif j in (3, 4):
                    for s in (-0.2, 0.2):
                        folded(X + 0.21, (y0 + y1) / 2 + s - 0.15, z, 0.34, random.randint(3, 6), LIGHT if (k + j) % 2 else WARM, 0.3)
        box((X - 0.0, X + 0.5), (y0, y1), (H - 0.02, H), walnut)
    # The island, with a stone top
    box((-0.75, 0.75), (-2.05, -1.25), (0.08, 0.86), walnut)
    box((-0.7, 0.7), (-2.0, -1.3), (0, 0.08), BLACK, 0)
    box((-0.79, 0.79), (-2.09, -1.21), (0.86, 0.89), stone, 0.003)
    for x0 in (-0.75, 0.0):
        drawers(x0, x0 + 0.75, -2.07, 0.09, 0.855, 3, walnut)
    prop("ceramic_vase_02", (-0.45, -1.6, 0.89), 0.26)
    prop("wooden_bowl_01", (0.42, -1.65, 0.89), 0.09)
    prop("book_encyclopedia_set_01", (0.02, -1.62, 0.89), 0.17, 0.2)
    area((0, -2.4, 2.72), (0, -1.6, 0), 2.6, 95, "#ffeacb", 1.4)
    area((-1.0, -5.0, 2.2), (0, 0, 1.1), 2.6, 90, "#fffaf2")
    if wide:
        camera((0.0, -5.0, 1.35), (0.0, 0), 27, 2400, 1350, 0.0)
    else:
        camera((0.0, -5.2, 1.35), (0.0, 0), 38, 1800, 1800, -0.045)


def slab():
    # Handleless walnut and cream doors with one lit niche: calm fronts for a bedroom
    walnut = textured("teak_veneer", 1.4, math.pi / 2, 0.95, 0.95, 0.45)
    floor = textured("herringbone_parquet", 1.7, 0, 1.05, 0.7, None, 0.5, False)
    rug = plain("rug", "#e6dccb", 0.95, bump=0.9, sheen=0.4)
    H = 2.66
    shell(-2.3, 2.3, -5, 0.62, 2.78, floor, rug=((-1.2, 2.0), (-2.2, -0.75), rug))
    box((-2.3, 2.3), (0.0, 0.6), (H, 2.78), CREAM, 0.002)
    box((-2.3, 2.3), (0.06, 0.6), (0, 0.08), BLACK, 0)
    xs = [-2.3 + 0.575 * i for i in range(9)]
    for i in range(8):
        a, b = xs[i], xs[i + 1]
        if i in (3, 4):
            continue
        m = walnut if i in (0, 1, 5) else CREAM
        box((a + 0.002, b - 0.002), (0, 0.022), (0.08, H - 0.003), m, 0.0015)
        x = b - 0.012 if i in (0, 2, 6) else a + 0.002
        box((x, x + 0.01), (-0.012, 0.004), (0.08, H - 0.003), BRASS, 0.001)
    a, b = xs[3], xs[5]
    carcass(a, b, 0.0, 0.6, 0.08, H, walnut)
    drawers(a + 0.02, b - 0.02, 0.0, 0.1, 0.72, 2, CREAM)
    box((a + 0.02, b - 0.02), (-0.0, 0.58), (0.72, 0.75), textured("marble_01", 1.6, 0, 1.2, 0.6, 0.14, 0.05), 0.002)
    for z in (1.78, 2.2):
        shelf(a + 0.02, b - 0.02, 0.05, 0.58, z, walnut)
    box((a + 0.03, b - 0.03), (0.07, 0.08), (H - 0.026, H - 0.0215), LED, 0)
    # A round mirror, lit from behind, makes the niche a dresser
    m = (a + b) / 2
    tube((m, 0.585, 1.27), (m, 0.56, 1.27), 0.37, LED, 64)
    tube((m, 0.56, 1.27), (m, 0.545, 1.27), 0.38, BRASS, 64)
    tube((m, 0.546, 1.27), (m, 0.542, 1.27), 0.37, plain("mirror", "#f4f1ec", 0.02, 1.0), 64)
    prop("ceramic_vase_04", (a + 0.2, 0.3, 0.75), 0.3)
    prop("brass_vase_02", (b - 0.2, 0.3, 0.75), 0.2)
    prop("book_encyclopedia_set_01", (a + 0.3, 0.3, 1.78), 0.2)
    folded(b - 0.3, 0.12, 1.78, 0.34, 4, LIGHT)
    prop("wicker_basket_01", (a + 0.3, 0.32, 2.2), 0.15)
    prop("wicker_basket_02", (b - 0.32, 0.32, 2.2), 0.2)
    pouf(0.0, -0.75)
    prop("potted_plant_02", (-1.95, -0.5, 0), 0.6)
    area((-2.8, -3.4, 2.1), (0, 0, 1.2), 2.4, 130, "#fffaf2")
    area((1.8, -3.0, 2.5), (0, 0, 1.0), 2.5, 55)
    camera((0.0, -4.6, 1.3), (0.0, 0), 45, 1800, 1800, -0.045)


def samai(x, y, z, k=1.0):
    # A standing brass oil lamp, turned like a lathe piece, with five wicks
    profile = [(0.075, 0), (0.078, 0.012), (0.05, 0.03), (0.018, 0.05), (0.014, 0.12), (0.026, 0.14), (0.014, 0.16), (0.012, 0.24), (0.022, 0.255), (0.03, 0.27), (0.07, 0.29), (0.078, 0.305), (0.066, 0.303), (0.014, 0.296), (0.012, 0.36), (0.02, 0.375), (0.006, 0.40), (0.001, 0.43)]
    n = 40
    v = [(x + k * r * math.cos(2 * math.pi * i / n), y + k * r * math.sin(2 * math.pi * i / n), z + k * h) for r, h in profile for i in range(n)]
    f = [(a * n + i, a * n + (i + 1) % n, (a + 1) * n + (i + 1) % n, (a + 1) * n + i) for a in range(len(profile) - 1) for i in range(n)]
    mesh("samai", v, f, BRASS, True)
    for i in range(5):
        a = 2 * math.pi * i / 5 - math.pi / 2
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.007 * k, location=(x + k * 0.07 * math.cos(a), y + k * 0.07 * math.sin(a), z + k * 0.322))
        bpy.context.object.scale.z = 2.2
        bpy.context.object.data.materials.append(glow("#ffb347", 30))


def pooja():
    # A lit jaali behind a stone platform, with drawers below and folding doors standing open
    oak = textured("teak_veneer", 1.4, math.pi / 2, 0.9, 0.95, 0.45)
    stone = textured("marble_01", 1.8, 0, 1.25, 0.5, 0.14, 0.05)
    floor = textured("marble_01", 2.2, 0, 1.15, 0.7, 0.16, 0.1, False)
    white = plain("white", "#f6f0e4", 0.45)
    H = 2.5
    shell(-1.9, 1.9, -5, 0.62, 2.75, floor)
    for x in (-1.9, 0.9):
        box((x, x + 1.0), (0.05, 0.6), (0, 2.75), WALL, 0)
    box((-0.9, 0.9), (0.05, 0.6), (H, 2.75), WALL, 0)
    carcass(-0.9, 0.9, 0.0, 0.6, 0.08, H, oak)
    box((-0.9, 0.9), (0.05, 0.5), (0, 0.08), BLACK, 0)
    drawers(-0.88, 0.0, -0.0, 0.1, 0.66, 2, oak)
    drawers(0.0, 0.88, -0.0, 0.1, 0.66, 2, oak)
    box((-0.88, 0.88), (-0.02, 0.59), (0.66, 0.7), stone, 0.003)
    for w, d, z in ((1.3, 0.34, 0.84), (0.8, 0.22, 0.98)):
        box((-w / 2, w / 2), (0.57 - d, 0.57), (z - 0.14, z), stone, 0.004)
    box((-0.87, 0.87), (0.582, 0.588), (0.72, H - 0.03), glow("#ffcf87", 1.15), 0)
    s = 0.145  # the jaali: rings and a square grid
    for i in range(13):
        x = -0.87 + i * s
        if x < 0.88:
            box((x - 0.006, x + 0.006), (0.555, 0.57), (0.7, H - 0.02), white, 0)
    for j in range(13):
        z = 0.7 + j * s
        if z < H:
            box((-0.88, 0.88), (0.555, 0.57), (z - 0.006, z + 0.006), white, 0)
    for i in range(12):
        for j in range(12):
            bpy.ops.mesh.primitive_torus_add(major_radius=s / 2, minor_radius=0.009, major_segments=28, minor_segments=8, location=(-0.87 + (i + 0.5) * s, 0.562, 0.7 + (j + 0.5) * s), rotation=(math.pi / 2, 0, 0))
            bpy.context.object.data.materials.append(white)
    box((-0.87, 0.87), (0.05, 0.06), (H - 0.027, H - 0.021), LED, 0)
    for x in (-0.55, 0.55):  # bells on chains
        tube((x, 0.25, 2.05), (x, 0.25, H - 0.02), 0.003, BRASS)
        bpy.ops.mesh.primitive_cone_add(vertices=40, radius1=0.055, radius2=0.022, depth=0.09, location=(x, 0.25, 2.01))
        bpy.context.object.data.materials.append(BRASS)
        b = bpy.context.object.modifiers.new("b", "BEVEL")
        b.width, b.segments = 0.012, 4
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.013, location=(x, 0.25, 1.96))
        bpy.context.object.data.materials.append(BRASS)
    for x, z, k in ((0.0, 0.98, 1.0), (-0.28, 0.84, 0.62), (0.28, 0.84, 0.62)):
        samai(x, 0.45 if k == 1 else 0.3, z, k)
    prop("brass_pot_01", (-0.5, 0.4, 0.84), 0.17)
    prop("brass_pot_01", (0.5, 0.4, 0.84), 0.17)
    prop("brass_vase_01", (-0.72, 0.2, 0.7), 0.26)
    prop("brass_vase_01", (0.72, 0.2, 0.7), 0.26)
    marigold = [plain("m1", "#e8901c", 0.8), plain("m2", "#f2b52b", 0.8)]
    for sx in (-1, 1):  # marigold garlands
        for k in range(26):
            q = k / 25
            bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.024, location=(sx * (0.86 - 0.86 * q), 0.03, H - 0.06 - 0.30 * math.sin(math.pi * q) ** 0.8 - 0.02))
            bpy.context.object.data.materials.append(marigold[k % 2])
    for sx in (-1, 1):  # doors folded back against the wall
        a, b = sorted((sx * 0.92, sx * 1.36))
        shaker(a, b, 0.0, 0.7, H, oak, 0.05, (1.55,))
        pull(sx * 1.32, 0, 1.2, 1.45)
    prop("potted_plant_04", (1.55, -0.3, 0), 0.6)
    area((-2.6, -3.4, 2.1), (0, 0, 1.2), 2.4, 75, "#fffaf2")
    area((1.8, -3.0, 2.5), (0, 0, 1.0), 2.5, 35)
    camera((0.0, -4.6, 1.3), (0.0, 0), 47, 1800, 1800, -0.03)


def foyer():
    # A floating shoe cabinet, a round mirror, a seat and slatted panelling
    walnut = textured("walnut_veneer", 1.3, 0, 0.75, 0.95, 0.45)
    across = textured("walnut_veneer", 1.3, math.pi / 2, 0.8, 0.95, 0.45)
    stone = textured("marble_01", 1.8, 0, 1.25, 0.5, 0.14, 0.05)
    floor = textured("marble_01", 2.2, 0, 1.15, 0.7, 0.16, 0.1, False)
    oxblood = plain("oxblood", "#6a1512", 0.9, bump=0.5, sheen=0.4)
    H = 2.7
    shell(-2.0, 2.0, -5, 0.4, H, floor)
    box((-2.0, -0.35), (0.37, 0.4), (0, H), walnut, 0)
    x = -1.99
    while x < -0.38:
        box((x, x + 0.026), (0.34, 0.375), (0, H), walnut, 0.003)
        x += 0.046
    box((-1.6, 1.2), (0.02, 0.39), (0.32, 0.86), walnut, 0.002)
    for i in range(4):
        a = -1.6 + i * 0.7
        box((a + 0.003, a + 0.697), (0.0, 0.02), (0.325, 0.855), across, 0.002)
        for k in range(9):  # vents for the shoes
            box((a + 0.08, a + 0.62), (-0.006, 0.002), (0.4 + k * 0.045, 0.418 + k * 0.045), across, 0.003)
    box((-1.62, 1.22), (-0.02, 0.39), (0.86, 0.885), stone, 0.003)
    box((-1.55, 1.15), (0.1, 0.12), (0.31, 0.318), LED, 0)
    tube((0.45, 0.385, 1.62), (0.45, 0.365, 1.62), 0.46, LED, 80)
    tube((0.45, 0.365, 1.62), (0.45, 0.345, 1.62), 0.475, BRASS, 80)
    tube((0.45, 0.346, 1.62), (0.45, 0.342, 1.62), 0.46, plain("mirror", "#f4f1ec", 0.02, 1.0), 80)
    for z in (1.35, 1.62, 1.89):
        for xx in (-1.45, -1.18, -0.91):
            tube((xx, 0.34, z), (xx, 0.26, z), 0.014, BRASS)
    prop("ceramic_vase_02", (-1.25, 0.18, 0.885), 0.3)
    prop("brass_vase_01", (-0.95, 0.18, 0.885), 0.24)
    prop("wooden_bowl_01", (0.35, 0.18, 0.885), 0.08)
    prop("book_encyclopedia_set_01", (0.85, 0.2, 0.885), 0.16)
    pouf(-0.75, -0.55, 0.26, 0.42)
    bag(-0.05, -0.35, 0.0, 0.3, 0.24, LEATHERS[0])
    pair(0.4, -0.45, 0.0, LEATHERS[2], 0.04)
    prop("potted_plant_01", (1.62, -0.2, 0), 0.95)
    box((-1.4, 0.9), (-1.7, -0.7), (0, 0.012), oxblood, 0.005)
    area((-2.6, -3.4, 2.1), (0, 0, 1.2), 2.4, 115, "#fffaf2")
    area((1.8, -3.0, 2.5), (0, 0, 1.0), 2.5, 55)
    camera((0.0, -4.5, 1.3), (0.0, 0), 45, 1800, 1800, -0.03)


def children():
    # Bed, study table and storage along one wall, in quiet colours that last
    oak = textured("white_oak_veneer", 1.2, math.pi / 2, 1.0, 1.0, 0.5)
    floor = textured("herringbone_parquet", 1.7, 0, 1.1, 0.7, None, 0.5, False)
    blue, white, mustard = plain("blue", "#6f93a0", 0.45, coat=0.05), plain("white", "#f4eee2", 0.4), FABRICS[7]
    wall = plain("wall2", "#dfe5df", 0.85, bump=0.1)
    H = 2.7
    shell(-2.1, 2.1, -5, 0.45, H, floor, wall, rug=((-1.6, 1.3), (-2.5, -0.9), plain("rug", "#e6dccb", 0.95, bump=0.9, sheen=0.4)))
    # Tall unit on the left
    carcass(-2.1, -1.2, -0.1, 0.45, 0.06, 2.4, oak)
    shaker(-2.1, -1.65, -0.12, 0.06, 1.5, blue, 0.06)
    shaker(-1.65, -1.2, -0.12, 0.06, 1.5, blue, 0.06)
    pull(-1.69, -0.12, 0.85, 1.05)
    pull(-1.61, -0.12, 0.85, 1.05)
    shelf(-2.08, -1.22, -0.08, 0.44, 1.52, oak, False)
    shelf(-2.08, -1.22, -0.08, 0.44, 1.96, oak)
    prop("book_encyclopedia_set_01", (-1.85, 0.1, 1.52), 0.2)
    prop("wicker_basket_02", (-1.45, 0.1, 1.52), 0.22)
    prop("wicker_basket_01", (-1.65, 0.1, 1.96), 0.18)
    # Bed built between the units, with drawers below
    box((-1.2, 0.75), (-0.6, 0.44), (0.05, 0.36), oak, 0.004)
    for i in range(3):
        a = -1.2 + i * 0.65
        box((a + 0.003, a + 0.647), (-0.62, -0.6), (0.06, 0.355), white, 0.002)
        tube((a + 0.325, -0.625, 0.27), (a + 0.325, -0.605, 0.27), 0.022, BRASS)
    m = box((-1.18, 0.73), (-0.58, 0.42), (0.36, 0.56), FABRICS[0], 0.06, "mattress")
    m.modifiers["b"].segments = 6
    q = box((-0.45, 0.745), (-0.605, 0.43), (0.45, 0.6), plain("quilt", "#7d9da6", 0.95, bump=1.0, sheen=0.4), 0.05, "quilt")
    q.modifiers["b"].segments = 6
    for k in range(9):
        xx = -1.14 + k * 0.215
        c = box((xx, xx + 0.21), (0.38, 0.44), (0.66, 1.16), mustard if k % 2 else FABRICS[1], 0.028, "pad")
        c.modifiers["b"].segments = 5
    for xx, col, r in ((-0.9, FABRICS[0], 0.12), (-0.5, mustard, 0.1), (0.4, FABRICS[8], 0.1)):
        c = box((xx - r * 1.7, xx + r * 1.7), (0.16, 0.36), (0.57, 0.57 + r * 3), col, 0.085, "cushion")
        c.modifiers["b"].segments = 8
        c.rotation_euler.x = -0.25
    # House-shaped shelves above the bed
    for hx, hz in ((-0.72, 1.55), (0.2, 1.55)):
        w, h = 0.62, 0.42
        for a, b in ((hx, hx + 0.018), (hx + w - 0.018, hx + w)):
            box((a, b), (0.24, 0.44), (hz, hz + h), oak)
        box((hx, hx + w), (0.24, 0.44), (hz - 0.018, hz), oak)
        for sx in (-1, 1):
            r = box((-0.2, 0.2), (0.24, 0.44), (-0.009, 0.009), oak)
            r.location = (hx + w / 2 + sx * 0.152, 0.34, hz + h + 0.105)
            r.rotation_euler.y = sx * math.radians(36)
        for n in range(6):
            t = random.uniform(0.02, 0.035)
            box((hx + 0.06 + n * 0.042, hx + 0.06 + n * 0.042 + t), (0.28, 0.42), (hz, hz + random.uniform(0.17, 0.25)), random.choice([mustard, blue, LEATHERS[2], FABRICS[0], FABRICS[5]]), 0.002)
        prop("ceramic_vase_01", (hx + 0.45, 0.33, hz), 0.17)
    # Study table on the right
    box((0.8, 2.1), (-0.15, 0.44), (0.72, 0.75), oak, 0.003)
    box((1.66, 2.1), (-0.13, 0.44), (0.06, 0.72), oak)
    drawers(1.66, 2.1, -0.15, 0.07, 0.715, 3, blue)
    box((0.8, 0.825), (-0.15, 0.44), (0, 0.72), oak)
    box((0.9, 2.05), (0.43, 0.45), (0.95, 1.6), plain("board", "#c9a77c", 0.95, bump=0.8), 0.003)
    for xx, zz, w, h, col in ((1.0, 1.05, 0.2, 0.27, white), (1.27, 1.2, 0.17, 0.22, mustard), (1.5, 1.03, 0.22, 0.17, blue), (1.78, 1.12, 0.18, 0.26, FABRICS[8])):
        box((xx, xx + w), (0.424, 0.43), (zz, zz + h), col, 0)
    shelf(0.9, 2.05, 0.22, 0.44, 1.8, oak)
    prop("potted_plant_04", (1.1, 0.33, 1.8), 0.25)
    prop("book_encyclopedia_set_01", (1.65, 0.33, 1.8), 0.17)
    prop("ceramic_vase_03", (1.92, 0.25, 0.75), 0.18)
    pouf(1.22, -0.42, 0.2, 0.45)
    area((-2.6, -3.6, 2.2), (0, 0, 1.0), 2.6, 120, "#fffdf8")
    area((1.8, -3.0, 2.5), (0, 0, 1.0), 2.5, 60)
    camera((0.0, -4.7, 1.25), (0.0, 0), 43, 1800, 1800, -0.03)


def rumple(o, cuts, strength, size, seed=0):
    # Soft creases for bedding
    s = o.modifiers.new("cut", "SUBSURF")
    s.subdivision_type, s.render_levels, s.levels = "SIMPLE", cuts, 1
    for k, (st, sz) in enumerate(((strength, size), (strength * 0.35, size * 0.35))):
        tx = bpy.data.textures.new(f"n{k}", "CLOUDS")
        tx.noise_scale, tx.noise_depth = sz, 1
        d = o.modifiers.new(f"d{k}", "DISPLACE")
        d.texture, d.strength, d.mid_level = tx, st, 0.5
        d.texture_coords = "GLOBAL"
    for p in o.data.polygons:
        p.use_smooth = True


def cushion(x, y, z, w, h, d, mat, lean=0.35):
    # A pillow: fat in the middle, pinched at the corners
    n, v, f = 18, [], []
    for side in (-1, 1):
        for i in range(n):
            for j in range(n):
                a, b = i / (n - 1) * 2 - 1, j / (n - 1) * 2 - 1
                puff = ((1 - a ** 4) * (1 - b ** 4)) ** 0.5
                pinch = 1 - 0.06 * (1 - abs(a)) * abs(b) ** 3 - 0.06 * (1 - abs(b)) * abs(a) ** 3
                v.append((a * w / 2 * pinch, side * d / 2 * puff, b * h / 2 * pinch + h / 2))
    for k in range(2):
        for i in range(n - 1):
            for j in range(n - 1):
                q = k * n * n + i * n + j
                f.append((q, q + 1, q + n + 1, q + n))
    o = mesh("cushion", v, f, mat, True)
    o.modifiers.new("s", "SUBSURF").render_levels = 1
    o.location, o.rotation_euler = (x, y, z), (-lean, random.uniform(-0.05, 0.05), random.uniform(-0.12, 0.12))


def bedroom():
    # Fluted walnut and a padded headboard, pendant lamps, and a wardrobe down the right side
    walnut = textured("walnut_veneer", 1.3, 0, 0.72, 0.95, 0.45)
    across = textured("walnut_veneer", 1.3, math.pi / 2, 0.76, 0.95, 0.45)
    floor = textured("herringbone_parquet", 1.7, 0, 1.05, 0.8, None, 0.5, False)
    linen, pad = plain("linen", "#f4eee3", 0.95, bump=0.4, sheen=0.3), plain("pad", "#d9c7ad", 0.9, bump=0.5, sheen=0.4)
    throw, ox = plain("throw", "#b0823a", 0.95, bump=1.2, sheen=0.5), plain("ox", "#6d1a1a", 0.9, bump=0.5, sheen=0.5)
    H = 2.8
    shell(-2.9, 2.75, -6, 0.3, H, floor, rug=((-2.0, 2.0), (-2.9, -0.7), plain("rug", "#e6dccb", 0.95, bump=0.9, sheen=0.4)), side_left=False)
    # Panelled wall behind the bed
    for a, b in ((-2.9, -1.35), (1.35, 2.75)):
        box((a, b), (0.26, 0.3), (0, H), walnut, 0)
        x = a
        while x < b - 0.03:
            box((x, x + 0.03), (0.225, 0.262), (0, H), walnut, 0.003)
            x += 0.052
    box((-1.35, 1.35), (0.24, 0.3), (1.42, H), CREAM, 0)
    box((-1.35, 1.35), (0.2, 0.225), (1.4, 1.415), LED, 0)
    for k in range(9):
        a = -1.35 + k * 0.3
        c = box((a + 0.002, a + 0.298), (0.13, 0.27), (0.3, 1.4), pad, 0.04, "pad")
        c.modifiers["b"].segments = 6
    # Three framed pieces over the headboard
    for k, col in enumerate(("#6d1a1a", "#b28738", "#4d6f63")):
        x = -0.72 + k * 0.72
        box((x - 0.27, x + 0.27), (0.215, 0.24), (1.68, 2.36), BRASS, 0.002)
        box((x - 0.258, x + 0.258), (0.21, 0.217), (1.692, 2.348), plain(f"art{k}", "#f3ecdf", 0.8), 0)
        tube((x, 0.212, 2.0 + 0.06 * (k - 1)), (x, 0.206, 2.0 + 0.06 * (k - 1)), 0.13 + 0.02 * k, plain(f"disc{k}", col, 0.8), 64)
        box((x - 0.17, x + 0.17), (0.204, 0.208), (1.78, 1.86), plain(f"bar{k}", ["#d8b98a", "#6f93a0", "#d9a38f"][k], 0.8), 0)
    # Bed
    box((-1.02, 1.02), (-1.98, 0.14), (0.1, 0.34), across, 0.006)
    box((-0.9, 0.9), (-1.85, 0.1), (0, 0.1), BLACK, 0)
    m = box((-0.97, 0.97), (-1.93, 0.12), (0.32, 0.58), linen, 0.07, "mattress")
    m.modifiers["b"].segments = 6
    q = box((-1.06, 1.06), (-1.99, -0.42), (0.30, 0.66), linen, 0.09, "duvet")
    q.modifiers["b"].segments = 6
    rumple(q, 5, 0.035, 0.42)
    fold_ = box((-1.07, 1.07), (-0.62, -0.32), (0.44, 0.70), FABRICS[2], 0.07, "fold")
    fold_.modifiers["b"].segments = 6
    rumple(fold_, 5, 0.04, 0.25)
    th = box((-1.10, 1.10), (-1.72, -1.12), (0.27, 0.72), throw, 0.09, "throw")
    th.modifiers["b"].segments = 6
    rumple(th, 5, 0.04, 0.36)
    for x in (-0.5, 0.5):
        cushion(x, 0.0, 0.57, 0.72, 0.48, 0.22, linen, 0.3)
        cushion(x * 0.96, -0.14, 0.58, 0.66, 0.44, 0.2, FABRICS[1], 0.4)
    cushion(-0.36, -0.3, 0.63, 0.44, 0.42, 0.17, ox, 0.45)
    cushion(0.36, -0.3, 0.63, 0.44, 0.42, 0.17, ox, 0.45)
    cushion(0.0, -0.4, 0.66, 0.52, 0.3, 0.15, throw, 0.45)
    # Side tables that hang from the wall, with a lamp above each
    for sx in (-1, 1):
        a, b = sorted((sx * 1.18, sx * 1.72))
        box((a, b), (-0.2, 0.225), (0.36, 0.6), across, 0.003)
        box((a + 0.012, b - 0.012), (-0.212, -0.2), (0.372, 0.478), CREAM, 0.002)
        box((a + 0.012, b - 0.012), (-0.212, -0.2), (0.484, 0.588), CREAM, 0.002)
        x = sx * 1.45
        tube((x, 0.0, 1.52), (x, 0.0, H), 0.004, BLACK)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=0.115, location=(x, 0.0, 1.4))
        bpy.context.object.data.materials.append(glow("#ffe2b8", 5))
        bpy.ops.object.shade_smooth()
        tube((x, 0.0, 1.49), (x, 0.0, 1.54), 0.035, BRASS)
    prop("book_encyclopedia_set_01", (-1.5, 0.05, 0.6), 0.13)
    prop("brass_vase_01", (1.36, 0.05, 0.6), 0.22)
    prop("ceramic_vase_01", (1.58, 0.05, 0.6), 0.18)
    # Wardrobe along the right wall
    for k in range(6):
        y1 = 0.2 - k * 0.56
        box((2.15, 2.17), (y1 - 0.557, y1), (0.08, 2.68), CREAM if k % 3 else across, 0.003)
        yy = y1 - (0.515 if k % 2 else 0.045)
        box((2.122, 2.134), (yy - 0.007, yy + 0.007), (0.9, 1.55), BRASS, 0.002)
        for z in (0.95, 1.5):
            box((2.13, 2.15), (yy - 0.005, yy + 0.005), (z, z + 0.012), BRASS, 0)
    box((2.17, 2.75), (-3.2, 0.2), (0.08, 2.68), CREAM, 0)
    box((2.15, 2.75), (-3.2, 0.2), (2.68, H), CREAM, 0)
    box((2.2, 2.75), (-3.2, 0.2), (0, 0.08), BLACK, 0)
    # Window wall on the left: light curtains in folds
    v, f, n = [], [], 420
    for i in range(n):
        y = 0.2 - i / (n - 1) * 4.2
        x = -2.62 + 0.045 * math.sin(i * 0.42) + 0.012 * math.sin(i * 1.1)
        v += [(x, y, 0.01), (x, y, H)]
    f = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n - 1)]
    cur = bpy.data.materials.new("curtain")
    cur.use_nodes = True
    nn, tt = cur.node_tree.nodes, cur.node_tree.links
    tl, df, mx = nn.new("ShaderNodeBsdfTranslucent"), nn.new("ShaderNodeBsdfDiffuse"), nn.new("ShaderNodeMixShader")
    tl.inputs[0].default_value = df.inputs[0].default_value = linear("#fbf6ec")
    mx.inputs[0].default_value = 0.45
    tt.new(tl.outputs[0], mx.inputs[1])
    tt.new(df.outputs[0], mx.inputs[2])
    tt.new(mx.outputs[0], nn["Material Output"].inputs["Surface"])
    mesh("curtain", v, f, cur, True)
    area((-3.6, -1.7, 1.5), (0, -1.6, 0.9), 3.6, 190, "#fffdf6", 2.4)
    prop("modern_arm_chair_01", (-1.95, -1.5, 0.016), 0.8, 0.9)
    prop("potted_plant_01", (-2.2, -0.15, 0), 1.0)
    area((0.4, -4.6, 2.5), (0, 0, 0.8), 2.6, 60, "#fffaf2")
    camera((-0.25, -5.3, 1.32), (-0.1, 0), 29, 2400, 1350, -0.02)


{"bedroom": bedroom, "pooja": pooja, "foyer": foyer, "children": children, "sliding": sliding, "hinged": hinged, "glazed": glazed, "walkin": walkin, "walkin-wide": lambda: walkin(True), "slab": slab}[SCENE]()

world = bpy.data.worlds.new("w")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = linear("#fff8ef")
world.node_tree.nodes["Background"].inputs[1].default_value = 0.8

scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "OPTIX"
prefs.get_devices()
for d in prefs.devices:
    d.use = d.type == "OPTIX"
c = scene.cycles
c.device = "GPU"
c.samples, c.use_adaptive_sampling, c.adaptive_threshold = SAMPLES, True, 0.015
c.use_denoising, c.denoiser = True, "OPENIMAGEDENOISE"
c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.transmission_bounces = 10, 5, 4, 8
c.sample_clamp_indirect = 6
c.caustics_reflective = c.caustics_refractive = False
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = float(os.environ.get("EXPOSURE", "0.9"))
scene.render.resolution_percentage = PERCENT
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = f"{OUT}/{SCENE}.png"
bpy.ops.render.render(write_still=True)
