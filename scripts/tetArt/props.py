"""Đạo cụ của thiệp Lắc Lộc: python props.py <thư mục ra> <samples> <tên...>"""

import json
import math
import random
import sys
from pathlib import Path

import bpy
from mathutils import Vector

from studio import area, ball, fuse, gold, grid, group, link, material, mesh, modifier, render, reset, show, smooth, srgb, tree, tube

FONT = "C:/Windows/Fonts/timesbd.ttf"
RED, DEEP = "#9e0711", "#5c040a"


def studio(width, height, samples, scale, target=(0, 0, 0), camera=(0, -8, 0), power=0.7):
    reset(width, height, samples, scale, target, camera)
    world = bpy.context.scene.world.node_tree
    nodes, links = world.nodes, world.links
    coord, ramp, split = nodes.new("ShaderNodeTexCoord"), nodes.new("ShaderNodeValToRGB"), nodes.new("ShaderNodeSeparateXYZ")
    wave = nodes.new("ShaderNodeMath")
    wave.operation = "MULTIPLY_ADD"
    wave.inputs[1].default_value, wave.inputs[2].default_value = 0.5, 0.5
    ramp.color_ramp.elements[0].color = (0.16, 0.05, 0.03, 1)
    ramp.color_ramp.elements[1].color = (1, 0.95, 0.85, 1)
    for at, tone in ((0.40, (0.42, 0.20, 0.10, 1)), (0.56, (0.95, 0.82, 0.62, 1)), (0.72, (0.62, 0.42, 0.26, 1))):
        ramp.color_ramp.elements.new(at).color = tone
    links.new(coord.outputs["Generated"], split.inputs[0])
    links.new(split.outputs["Z"], wave.inputs[0])
    links.new(wave.outputs[0], ramp.inputs[0])
    links.new(ramp.outputs[0], nodes["Background"].inputs[0])
    area((-2.6, -3.6, 3.4), target, 1.6, 240 * power, (1, 0.96, 0.9))
    area((3.4, -3.0, 0.6), target, 2.6, 80 * power, (1, 0.86, 0.72))
    area((0.5, -1.2, 4.6), target, 2.4, 160 * power, (1, 0.93, 0.8))


def shift(objects, at=(0, 0, 0), turn=(0, 0, 0), size=1.0):
    root = group("part", objects)
    root.location, root.rotation_euler = at, turn
    root.scale = size if isinstance(size, tuple) else (size,) * 3
    bpy.context.view_layer.update()
    return root


def lettering(text, size, depth, mat, at, bevel=0.006):
    data = bpy.data.curves.new("text", "FONT")
    data.body, data.size, data.extrude, data.bevel_depth, data.bevel_resolution = text, size, depth, bevel, 4
    data.align_x = data.align_y = "CENTER"
    data.font = bpy.data.fonts.load(FONT, check_existing=True)
    obj = link(bpy.data.objects.new("text", data))
    obj.location, obj.rotation_euler = at, (math.pi / 2, 0, 0)
    data.materials.append(mat)
    return obj


def slab(points, thick, mat, y=0.0, bevel=0.012):
    """Tấm phẳng quay mặt về ống kính, viền bo nhẹ; points là (x, z)."""
    n = len(points)
    verts = [(x, y, z) for x, z in points] + [(x, y + thick, z) for x, z in points]
    faces = [tuple(range(n)), tuple(reversed(range(n, 2 * n)))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
    obj = mesh("slab", verts, faces, mat)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    modifier(obj, "BEVEL", width=bevel, segments=4, limit_method="ANGLE", angle_limit=math.radians(40))
    modifier(obj, "WEIGHTED_NORMAL")
    return obj


def rounded(w, h, r, cx=0, cz=0, steps=10):
    out = []
    for sx, sz, start in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        for i in range(steps + 1):
            a = math.radians(start + 90 * i / steps)
            out.append((cx + sx * (w / 2 - r) + r * math.cos(a), cz + sz * (h / 2 - r) + r * math.sin(a)))
    return out


def flower(at, radius, petal, heart, tilt=(0, 0, 0), open_=1.0, seed=0):
    """Hoa năm cánh quay mặt về phía -Y."""
    rng = random.Random(seed)
    parts = []
    for i in range(5):
        a = math.tau * i / 5 + rng.uniform(-0.06, 0.06)
        long, wide = radius * rng.uniform(0.94, 1.06), radius * 0.46

        def leaf(u, v, a=a, long=long, wide=wide):
            side = (v - 0.5) * 2
            width = wide * (math.sin(math.pi * min(1, u * 0.93 + 0.05)) ** 0.62) * (1.0 - 0.1 * (u > 0.95))
            notch = 0.10 * long * math.exp(-(side / 0.28) ** 2) * u ** 6
            r = long * u - notch
            lift = -radius * (0.16 * math.sin(u * 2.4) + 0.42 * (1 - open_) * u) - radius * 0.16 * side * side * u
            x, z = side * width, r
            return (x * math.cos(a) - z * math.sin(a), lift + 0.004 * math.sin(9 * v + i), x * math.sin(a) + z * math.cos(a))

        parts.append(grid("petal", 14, 11, leaf, petal))
    for i in range(16):
        a, r = math.tau * i / 16 + rng.uniform(-0.1, 0.1), radius * rng.uniform(0.24, 0.42)
        tip = (r * math.cos(a), -radius * rng.uniform(0.30, 0.44), r * math.sin(a))
        parts.append(tube([(0, 0, 0), (tip[0] * 0.4, tip[1] * 0.7, tip[2] * 0.4), tip], radius * 0.012, heart[0], 3))
        parts.append(ball(tip, radius * 0.036, mat=heart[1], segments=10))
    parts.append(ball((0, -radius * 0.04, 0), (radius * 0.12, radius * 0.08, radius * 0.12), mat=heart[2], segments=16))
    return shift(parts, at, tilt)


def petals(kind):
    base, inner = ("#ff86ab", "#ffd6e2") if kind == "peach" else ("#ffc41f", "#ffe27a")
    mat = material(kind, base, 0.55, sss=0.55, sheen=0.3)
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    noise, mix = nodes.new("ShaderNodeTexNoise"), nodes.new("ShaderNodeMix")
    noise.inputs["Scale"].default_value = 3.0
    mix.data_type = "RGBA"
    mix.inputs[6].default_value, mix.inputs[7].default_value = srgb(base), srgb(inner)
    links.new(noise.outputs["Fac"], mix.inputs[0])
    links.new(mix.outputs[2], nodes["Principled BSDF"].inputs["Base Color"])
    heart = (material("stem", "#ffe0c4" if kind == "peach" else "#ffb300", 0.5), material("pollen", "#f7b52c" if kind == "peach" else "#d9660a", 0.5), material("core", "#d8405c" if kind == "peach" else "#c98a12", 0.6))
    return mat, heart


def branch(kind, seed):
    rng = random.Random(seed)
    petal, heart = petals(kind)
    bark = material("bark", "#5b3a2a", 0.85, bump=(26, 0.9))
    sepal = material("sepal", "#9c2f3a" if kind == "peach" else "#7fa03a", 0.6)
    leaf = material("leaf", "#8fbf4d", 0.45, sss=0.2, coat=0.2)
    items = []

    def stick(points, start, end):
        n = len(points)
        items.append(tube(points, [start + (end - start) * i / (n - 1) for i in range(n)], bark, 8))

    main = [(-1.55, 0, 0.62), (-1.05, 0.05, 0.50), (-0.55, 0, 0.18), (-0.05, -0.05, 0.10), (0.45, 0, -0.16), (0.95, 0.02, -0.22), (1.42, 0, -0.52)]
    stick(main, 0.062, 0.014)
    twigs = [
        [(-1.0, 0.03, 0.47), (-0.72, 0, 0.72), (-0.34, -0.03, 0.80), (0.0, 0, 0.98)],
        [(-0.45, 0, 0.15), (-0.30, 0, -0.16), (-0.02, 0, -0.42), (0.10, 0, -0.74)],
        [(0.05, -0.04, 0.07), (0.34, 0, 0.32), (0.72, 0, 0.38), (1.02, 0, 0.56)],
        [(0.62, 0, -0.18), (0.78, 0, -0.46), (0.74, 0, -0.80)],
    ]
    for twig in twigs:
        stick(twig, 0.028, 0.008)
    lines = [main[1:]] + twigs
    spots = []
    for line in lines:
        for a, b in zip(line, line[1:]):
            for t in (0.25, 0.75):
                spots.append(Vector(a).lerp(Vector(b), t))
    rng.shuffle(spots)
    placed = []
    for i, spot in enumerate(spots):
        at = spot + Vector((rng.uniform(-0.10, 0.10), -0.10 - rng.random() * 0.10, rng.uniform(-0.09, 0.09)))
        if all((at - other).length > 0.17 for other in placed) and len(placed) < 21:
            placed.append(at)
            items.append(flower(at, rng.uniform(0.155, 0.225), petal, heart, (rng.uniform(-0.55, 0.35), rng.random() * 6, rng.uniform(-0.6, 0.6)), rng.uniform(0.72, 1.0), i))
        else:
            bud = spot + Vector((rng.uniform(-0.08, 0.08), -0.06, rng.uniform(-0.08, 0.08)))
            items.append(ball(bud, (0.046, 0.046, 0.058), (rng.uniform(-0.6, 0.6), rng.uniform(-0.6, 0.6), 0), petal, 20))
            items.append(ball(bud + Vector((0, 0.012, -0.03)), (0.032, 0.032, 0.026), mat=sepal, segments=14))
    for i in range(9 if kind == "apricot" else 6):
        line = lines[i % len(lines)]
        root = Vector(line[-1]) if i < len(lines) else Vector(rng.choice(line))
        a, long = rng.uniform(-1.2, 1.2), rng.uniform(0.14, 0.22)

        def blade(u, v, a=a, long=long):
            side, along = (v - 0.5) * 0.36 * long * math.sin(math.pi * u ** 0.8), u * long
            return (side * math.cos(a) + along * math.sin(a), -0.03 - 0.05 * math.sin(u * 2) + 0.5 * abs(v - 0.5) * 0.05, -side * math.sin(a) + along * math.cos(a))

        items.append(shift([grid("leaf", 12, 7, blade, leaf)], root))
    return items


def coin_parts(radius=0.5, label="LỘC"):
    shine = gold("coin", 0.2)
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=radius, depth=radius * 0.16, rotation=(math.pi / 2, 0, 0))
    disc = bpy.context.object
    modifier(disc, "BEVEL", width=radius * 0.03, segments=3, limit_method="ANGLE")
    smooth(disc).data.materials.append(shine)
    items = [disc]
    for side in (-1, 1):
        y = side * radius * 0.085
        items.append(tube([(radius * 0.88 * math.cos(math.tau * i / 48), y, radius * 0.88 * math.sin(math.tau * i / 48)) for i in range(48)], radius * 0.055, shine, 8, cyclic=True))
        items += [ball((radius * 0.72 * math.cos(math.tau * i / 28), y, radius * 0.72 * math.sin(math.tau * i / 28)), radius * 0.026, mat=shine, segments=10) for i in range(28)]
        word = lettering(label, radius * 0.60, radius * 0.03, shine, (0, y, 0), radius * 0.014)
        if side > 0:
            word.rotation_euler = (math.pi / 2, 0, math.pi)
        items.append(word)
    return items


CUT = Path(sys.argv[1]) / "papercut.json"


def relief(name, mat, size, at, depth=0.006, bevel=0.0022):
    """Đúc nổi một lớp hoa văn cắt giấy từ đường bao trong papercut.json."""
    data = bpy.data.curves.new(name, "CURVE")
    data.dimensions, data.fill_mode = "2D", "BOTH"
    data.extrude, data.bevel_depth, data.bevel_resolution = depth / size, bevel / size, 3
    for line in json.loads(CUT.read_text())[name]:
        spline = data.splines.new("POLY")
        spline.points.add(len(line) - 1)
        for point, (x, z) in zip(spline.points, line):
            point.co = (x, z, 0, 1)
        spline.use_cyclic_u = True
    data.materials.append(mat)
    obj = link(bpy.data.objects.new(name, data))
    obj.location, obj.rotation_euler, obj.scale = at, (math.pi / 2, 0, 0), (size,) * 3
    return obj


W, H = 1.0, 1.42


def paper():
    return material("paper", RED, 0.58, coat=0.06, bump=(160, 0.14))


def envelope_front():
    shine = gold("trim", 0.22)
    items = [slab(rounded(W, H, 0.055), 0.035, paper(), 0, 0.012)]
    items.append(tube([(x, -0.004, z) for x, z in rounded(W - 0.10, H - 0.10, 0.04)], 0.0055, shine, 6, cyclic=True))
    items.append(tube([(x, -0.004, z) for x, z in rounded(W - 0.135, H - 0.135, 0.03)], 0.0025, shine, 6, cyclic=True))
    # Huy hiệu tròn khoét sâu: nền đỏ sẫm, cành mai lớp giữa, dê và vòng hồi văn nổi trên cùng
    disc = [(0.352 * math.cos(math.tau * i / 96), -0.045 + 0.352 * math.sin(math.tau * i / 96)) for i in range(96)]
    items.append(slab(disc, 0.01, material("well", DEEP, 0.7, bump=(160, 0.12)), -0.004, 0.003))
    pale = material("leafgold", "#e2a94c", 0.38, 1.0, emit=0.05, bump=(14, 0.10))
    items.append(relief("scenery", pale, 0.72, (0, -0.012, -0.045), 0.003, 0.0014))
    items.append(relief("goat", material("goatgold", "#ffd98c", 0.36, 1.0, emit=0.16, bump=(14, 0.10)), 0.60, (0.004, -0.030, -0.032), 0.0055, 0.0028))
    items.append(relief("ring", shine, 0.745, (0, -0.016, -0.045), 0.008, 0.0022))
    items.append(lettering("VẠN SỰ NHƯ Ý", 0.078, 0.004, shine, (0, -0.006, -0.492), 0.0022))
    items.append(lettering("ĐINH MÙI 2027", 0.044, 0.003, shine, (0, -0.006, -0.578), 0.0014))
    # Hoa dập chìm cùng màu giấy
    blind = paper()
    for row in range(9):
        for col in range(5):
            x, z = -0.36 + 0.18 * col + (0.09 if row % 2 else 0), 0.58 - 0.155 * row
            if abs(x) > 0.37 or math.hypot(x, z + 0.045) < 0.425 or (abs(x) < 0.42 and z < -0.36):
                continue
            items += [ball((x + 0.020 * math.cos(math.tau * i / 5 + math.pi / 2), -0.001, z + 0.020 * math.sin(math.tau * i / 5 + math.pi / 2)), (0.0155, 0.006, 0.0155), mat=blind, segments=16) for i in range(5)]
            items.append(ball((x, -0.004, z), (0.007, 0.006, 0.007), mat=blind, segments=12))
    petal = gold("flower", 0.26)
    for x in (-0.38, 0.38):
        items.append(flower((x, -0.008, -0.60), 0.042, petal, (shine, shine, shine), (0, 0.2, 0), 1.0, 3))
    return items


def flap_shape(inset=0.0):
    w, top, side, mid, foot = W / 2 - inset, H / 2 - inset, H / 2 - 0.13 + 0.58 * inset, H / 2 - 0.36 + inset, 0.10 - 0.3 * inset
    return [(-w, top), (-w, side), (-foot, mid), (foot, mid), (w, side), (w, top)]


def envelope_flap(inside=False):
    shine = gold("trim", 0.22)
    if inside:
        return [slab(flap_shape(), 0.02, material("lining", "#e9bd62", 0.4, 0.55, bump=(60, 0.25)), 0, 0.008)]
    items = [slab(flap_shape(), 0.026, paper(), 0, 0.010)]
    items.append(tube([(x, -0.004, z) for x, z in flap_shape(0.035)][1:5], 0.0055, shine, 6, kind="POLY"))
    items.append(ball((0, -0.012, H / 2 - 0.285), (0.062, 0.022, 0.062), mat=shine))
    items.append(flower((0, -0.032, H / 2 - 0.285), 0.040, gold("f", 0.3), (shine, shine, shine), (0, 0, 0), 1.0, 4))
    return items


def envelope_back():
    lining = material("lining", "#e0ae4e", 0.42, 0.5, bump=(60, 0.25))
    return [slab(rounded(W, H, 0.055), 0.02, material("deep", DEEP, 0.6), 0.02, 0.008), slab(rounded(W - 0.05, H - 0.05, 0.045), 0.01, lining, 0.004, 0.004)]


def ingot():
    shine = gold("ingot", 0.17)

    def hull(u, v):
        a = math.tau * v
        tall = math.sin(math.pi * (u - 0.5))
        ring = math.cos(math.pi * (u - 0.5)) ** 0.55
        x, y = 0.60 * ring * math.cos(a), 0.30 * ring * math.sin(a)
        lift = 0.34 * abs(x / 0.6) ** 2.3
        flare = 1 + 0.18 * (tall + 1) / 2
        return (x * flare, y * flare, 0.17 * tall + lift)

    body = grid("hull", 40, 96, hull, shine, wrap=True)
    dome = ball((0, 0, 0.17), (0.27, 0.215, 0.20), mat=shine)
    rim = tube([(0.285 * math.cos(math.tau * i / 48), 0.228 * math.sin(math.tau * i / 48), 0.165) for i in range(48)], 0.014, shine, 8, cyclic=True)
    return [shift([body, dome, rim], (0, 0, -0.08), (0.42, 0, 0.25))]


def bag():
    silk = material("silk", RED, 0.34, sheen=0.5, coat=0.15, bump=(120, 0.15))
    shine = gold("cord", 0.22)

    def sack(u, v):
        a = math.tau * v
        z = -0.46 + 0.98 * u
        body = 0.44 * math.sin(math.pi * min(1, (u * 0.74 + 0.10))) ** 0.55 if u < 0.70 else 0.0
        neck = 0.145 + 0.22 * ((u - 0.70) / 0.30) ** 1.4 if u >= 0.70 else 0.145
        t = max(0, min(1, (u - 0.52) / 0.18))
        t = t * t * (3 - 2 * t)
        r = (body if u < 0.70 else 0.145) * (1 - t) + neck * t if u < 0.70 else neck
        r *= 1 + (0.03 + 0.10 * t) * math.sin(13 * a + 0.7) * min(1, u * 3)
        r = r if u > 0.012 else 0.001
        return (r * math.cos(a), r * 0.82 * math.sin(a), z)

    items = [modded(grid("sack", 90, 200, sack, silk, wrap=True))]
    items.append(tube([(0.172 * math.cos(math.tau * i / 40), 0.145 * math.sin(math.tau * i / 40), 0.226 + 0.006 * math.sin(i)) for i in range(40)], 0.024, shine, 8, cyclic=True))
    for s in (-1, 1):
        items.append(tube([(0, -0.16, 0.226), (s * 0.13, -0.22, 0.30), (s * 0.24, -0.20, 0.22), (s * 0.12, -0.20, 0.17), (0, -0.165, 0.222)], 0.015, shine, 8))
        items.append(tube([(0, -0.165, 0.22), (s * 0.05, -0.30, 0.10), (s * 0.10, -0.37, -0.06)], 0.013, shine, 8))
        items.append(ball((s * 0.10, -0.375, -0.08), 0.030, mat=shine, segments=20))
    items.append(shift(coin_parts(0.155, "LỘC"), (0, -0.385, -0.20), (-0.12, 0, 0)))
    return items


def modded(obj):
    modifier(obj, "SOLIDIFY", thickness=0.012)
    return obj


def lantern():
    silk = material("lamp", "#a3060e", 0.55, emit=1.0, bump=(90, 0.12))
    # Sáng dần từ trong ra ở giữa thân đèn, tối ở hai đầu
    nodes, links = silk.node_tree.nodes, silk.node_tree.links
    coord, split, ramp = nodes.new("ShaderNodeTexCoord"), nodes.new("ShaderNodeSeparateXYZ"), nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color, ramp.color_ramp.elements[1].color = (0.10, 0.002, 0.003, 1), (0.07, 0.002, 0.003, 1)
    ramp.color_ramp.elements.new(0.42).color = (0.30, 0.016, 0.006, 1)
    links.new(coord.outputs["Generated"], split.inputs[0])
    links.new(split.outputs["Z"], ramp.inputs[0])
    links.new(ramp.outputs[0], nodes["Principled BSDF"].inputs["Emission Color"])
    shine = gold("cap", 0.22)
    thread = material("thread", "#b3121a", 0.55, 0.0, sheen=0.5)

    def shell(u, v):
        a, z = math.tau * v, math.pi * (0.10 + 0.80 * u)
        r = 0.52 * math.sin(z) ** 0.8 * (1 - 0.035 * abs(math.sin(8 * a)) ** 0.35)
        return (r * math.cos(a), r * math.sin(a), -0.40 * math.cos(z))

    items = [grid("shell", 40, 192, shell, silk, wrap=True)]
    for i in range(16):
        a = math.tau * (i + 0.0) / 16
        items.append(tube([(0.515 * math.sin(z) ** 0.8 * math.cos(a), 0.515 * math.sin(z) ** 0.8 * math.sin(a), -0.40 * math.cos(z)) for z in [math.pi * (0.10 + 0.80 * k / 12) for k in range(13)]], 0.006, shine, 5))
    # Bông mai thếp vàng ở mặt trước
    face = gold("face", 0.3)
    for i in range(5):
        a = math.tau * i / 5 + math.pi / 2
        for reach, wide, thick in ((0.105, 0.062, 0.006), (0.185, 0.022, 0.006)):
            x, z = reach * math.cos(a), reach * math.sin(a)
            y = -0.52 * max(0.0, 1 - (x / 0.52) ** 2 - (z / 0.43) ** 2) ** 0.5 - 0.004
            items.append(ball((x, y, z), (wide, thick, wide), (-z * 0.9, 0, x * 1.6), face, 24))
        b = a + math.pi / 5
        items.append(tube([(r * math.cos(b), -0.525 * max(0.0, 1 - (r * math.cos(b) / 0.52) ** 2 - (r * math.sin(b) / 0.43) ** 2) ** 0.5 - 0.004, r * math.sin(b)) for r in (0.08, 0.14, 0.20, 0.235)], 0.0055, face, 5))
    items.append(ball((0, -0.522, 0), (0.030, 0.012, 0.030), mat=face, segments=20))
    for s in (-1, 1):
        bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.225, depth=0.075, location=(0, 0, s * 0.405))
        cap = smooth(bpy.context.object)
        modifier(cap, "BEVEL", width=0.018, segments=3, limit_method="ANGLE")
        cap.data.materials.append(shine)
        items.append(cap)
    items.append(tube([(0, 0, 0.42), (0, 0, 1.10)], 0.012, shine, 6))
    items.append(tube([(0, 0, -0.42), (0, 0, -0.60)], 0.012, shine, 6))
    items += [ball((0, 0, -0.55), 0.052, mat=shine, segments=24), ball((0, 0, -0.63), (0.07, 0.07, 0.05), mat=shine, segments=24)]
    rng = random.Random(2)
    for i in range(110):
        a, r = rng.random() * math.tau, 0.062 * rng.random() ** 0.5
        items.append(tube([(r * math.cos(a), r * math.sin(a), -0.64), (r * 1.2 * math.cos(a), r * 1.2 * math.sin(a), -0.86), (r * 1.5 * math.cos(a), r * 1.5 * math.sin(a), -1.08 - rng.random() * 0.03)], 0.0046, thread, 2))
    return items


def seal():
    wax = material("wax", "#b3121a", 0.26, sss=0.25, coat=0.5)

    def blob(u, v):
        a = math.tau * v
        edge = 0.50 + 0.022 * math.sin(3 * a + 1) + 0.016 * math.sin(7 * a) + 0.012 * math.sin(11 * a + 2)
        if u < 0.5:
            r = u / 0.5 * 0.80
            y = -0.060
        else:
            t = (u - 0.5) / 0.5
            r = 0.80 + 0.20 * math.sin(t * math.pi / 2)
            y = -0.060 - 0.055 * math.sin(t * math.pi) + 0.060 * t * t
        return (r * edge * math.cos(a), y, r * edge * math.sin(a))

    items = [grid("wax", 60, 128, blob, wax, wrap=True)]
    items.append(tube([(0.345 * math.cos(math.tau * i / 48), -0.062, 0.345 * math.sin(math.tau * i / 48)) for i in range(48)], 0.012, wax, 8, cyclic=True))
    items.append(lettering("LỘC", 0.27, 0.014, wax, (0, -0.066, 0), 0.008))
    return items


def cloud():
    shine = gold("cloud", 0.26)
    pale = material("pale", "#f3d28c", 0.34, 0.75, bump=(20, 0.05))
    puffs = [(-0.92, -0.10, 0.24), (-0.52, 0.10, 0.36), (0.02, 0.26, 0.46), (0.55, 0.08, 0.34), (0.94, -0.10, 0.22)]
    items = []
    for k, (x, z, r) in enumerate(puffs):
        y = -0.05 * (2 - abs(k - 2))
        items.append(ball((x, y + 0.03, z), (r, 0.055, r), mat=pale))
        turn = 1 if k <= 2 else -1
        spiral = [(x + turn * (r * 0.90 - r * 0.78 * t) * math.cos(t * 10.4 + 2.6), y - 0.034 - 0.022 * t, z + (r * 0.90 - r * 0.78 * t) * math.sin(t * 10.4 + 2.6)) for t in [i / 40 for i in range(41)]]
        items.append(tube(spiral, 0.021, shine, 8))
        items.append(tube([(x + r * math.cos(math.tau * i / 48), y + 0.02, z + r * math.sin(math.tau * i / 48)) for i in range(48)], 0.021, shine, 8, cyclic=True))
    tail = [(-1.38, -0.34), (-0.9, -0.30), (-0.3, -0.38), (0.3, -0.30), (0.9, -0.36), (1.38, -0.28)]
    items.append(tube([(x, -0.06, z) for x, z in tail], [0.004, 0.03, 0.04, 0.04, 0.03, 0.004], shine, 8))
    return items


def ribbon():
    silk = material("satin", "#a80912", 0.36, coat=0.08)
    shine = gold("hem", 0.3)

    def band(u, v, push=0.0):
        x = -2.6 + 5.2 * u
        z = 0.42 * math.sin(u * 7.2 + 0.4) * (0.55 + 0.45 * u) + 0.10 * math.sin(u * 15)
        twist = 0.75 * math.sin(u * 7.2 - 0.6)
        side = (v - 0.5) * 0.52 * (0.82 + 0.18 * math.sin(u * 9))
        return (x + side * 0.32 * math.cos(u * 7.2), side * math.sin(twist) - 0.35 * math.cos(u * 7.2) - push + 0.03 * math.sin(v * 7 + u * 20), z + side * math.cos(twist))

    items = [grid("band", 320, 26, band, silk)]
    for v in (0.03, 0.97):
        items.append(tube([band(i / 160, v, 0.004) for i in range(161)], 0.010, shine, 5))
    return items


def wave():
    """Chân thiệp: lụa đỏ gợn nếp, hai dải vàng vân sóng uốn ngang."""
    brocade = gold("brocade", 0.40)
    nodes, links = brocade.node_tree.nodes, brocade.node_tree.links
    picture, bump = nodes.new("ShaderNodeTexImage"), nodes.new("ShaderNodeBump")
    picture.image = bpy.data.images.load(str(CUT.with_name("scales.png")))
    picture.image.colorspace_settings.name = "Non-Color"
    where = nodes.new("ShaderNodeUVMap")
    where.uv_map = "uv"
    links.new(where.outputs["UV"], picture.inputs["Vector"])
    bump.inputs["Strength"].default_value, bump.inputs["Distance"].default_value = 1.0, 0.03
    links.new(picture.outputs["Color"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], nodes["Principled BSDF"].inputs["Normal"])
    tint = nodes.new("ShaderNodeMix")
    tint.data_type = "RGBA"
    tint.inputs[6].default_value, tint.inputs[7].default_value = srgb("#c08a35"), srgb("#f6d48c")
    links.new(picture.outputs["Color"], tint.inputs[0])
    links.new(tint.outputs[2], nodes["Principled BSDF"].inputs["Base Color"])
    silk = material("ground", "#97070f", 0.46, bump=(200, 0.08))
    shine = gold("hem", 0.2)
    top = lambda x: 0.30 * math.sin(1.35 * x + 2.45) + 0.09 * math.sin(2.6 * x + 0.4)
    low = lambda x: top(x) - 0.42 - 0.20 * math.sin(0.95 * x + 0.9)

    def strip(edge, wide, y, twist):
        def at(u, v):
            x = -3.6 + 7.2 * u
            w = wide(x)
            lean = twist * math.sin(1.35 * x + 1.2)
            return (x, y + (v - 0.5) * w * lean - 0.16 * math.sin(v * math.pi) * w, edge(x) - v * w)

        obj = grid("strip", 260, 20, at, brocade)
        layer = obj.data.uv_layers.new(name="uv")
        for loop in obj.data.loops:
            row, col = divmod(loop.vertex_index, 20)
            x = -3.6 + 7.2 * row / 259
            layer.data[loop.index].uv = (x * 1.55, -col / 19 * wide(x) * 1.55)
        return [obj] + [tube([Vector(at(i / 200, v)) + Vector((0, -0.006, 0)) for i in range(201)], 0.011, shine, 6) for v in (0, 1)]

    def ground(u, v):
        x = -3.6 + 7.2 * u
        z = (top(x) - 0.16) * (1 - v) - 2.2 * v
        fold = 0.10 * math.sin(3.1 * x + 2.2 * v) * v + 0.06 * math.sin(6.3 * x - 3 * v + 1) * v
        return (x, 0.22 + fold, z)

    items = [grid("ground", 300, 60, ground, silk)]
    items += strip(top, lambda x: 0.36 + 0.13 * math.sin(1.1 * x + 0.5), -0.10, 0.9)
    items += strip(low, lambda x: 0.13 + 0.06 * math.sin(1.3 * x + 2.2), 0.0, -0.8)
    return items


def corner():
    """Góc khung hồi văn: hai đường gấp khúc vuông lồng nhau, một bông mai ở đỉnh."""
    shine = gold("fret", 0.22)
    line = lambda pts, r: tube([(x, 0, z) for x, z in pts], r, shine, 8, kind="POLY")
    items = [line([(1.0, 0.94), (0.06 - 1, 0.94), (0.06 - 1, -1.0)], 0.030)]
    items.append(line([(0.86, 0.72), (0.40, 0.72), (0.40, 0.36), (0.02, 0.36), (0.02, 0.56), (0.22, 0.56)], 0.022))
    items.append(line([(-0.72, -0.86), (-0.72, -0.40), (-0.36, -0.40), (-0.36, -0.02), (-0.56, -0.02), (-0.56, -0.22)], 0.022))
    items.append(line([(0.40, 0.72), (-0.72, 0.72), (-0.72, -0.40)], 0.022))
    items.append(flower((-0.42, -0.03, 0.42), 0.24, gold("bloom", 0.26), (shine, shine, shine), (0, 0.3, 0), 1.0, 6))
    items += [ball((x, -0.01, z), 0.045, mat=shine, segments=20) for x, z in ((0.86, 0.72), (-0.72, -0.86), (0.22, 0.56), (-0.56, -0.22))]
    return items


def petal_alone(kind):
    mat, _ = petals(kind)

    def leaf(u, v):
        side = (v - 0.5) * 2
        width = 0.34 * math.sin(math.pi * min(1, u * 0.93 + 0.05)) ** 0.62
        return (side * width, -0.14 * math.sin(u * 2.6) - 0.12 * side * side, -0.42 + 0.84 * u - 0.08 * math.exp(-(side / 0.28) ** 2) * u ** 6)

    return [shift([grid("petal", 24, 17, leaf, mat)], turn=(0.35, 0.5, 0.35))]


# tên: (rộng, cao, cỡ khung, dựng)
SCENES = {
    "front": (720, 1008, 1.0143 * 1.42, envelope_front),
    "flap": (720, 1008, 1.0143 * 1.42, envelope_flap),
    "flapInside": (720, 1008, 1.0143 * 1.42, lambda: envelope_flap(True)),
    "back": (720, 1008, 1.0143 * 1.42, envelope_back),
    "ingot": (320, 260, 1.62, ingot),
    "bag": (320, 340, 1.20, bag),
    "lantern": (420, 800, 2.30, lantern),
    "seal": (300, 300, 1.14, seal),
    "cloud": (720, 380, 2.80, cloud),
    "ribbon": (1400, 420, 5.0, ribbon),
    "wave": (2400, 800, 6.6, wave),
    "corner": (360, 360, 2.14, corner),
    "peach": (1000, 760, 3.30, lambda: branch("peach", 5)),
    "apricot": (1000, 760, 3.30, lambda: branch("apricot", 12)),
    "petalPeach": (96, 96, 1.05, lambda: petal_alone("peach")),
    "petalApricot": (96, 96, 1.05, lambda: petal_alone("apricot")),
}

if __name__ == "__main__":
    out, samples = Path(sys.argv[1]), int(sys.argv[2])
    share = float(sys.argv[3])
    for name in sys.argv[4:]:
        if name == "coin":
            for i in range(8):
                studio(int(200 * share), int(200 * share), samples, 1.06)
                shift(coin_parts(), turn=(0, 0, math.pi * i / 8))
                render(out / f"coin{i}.png")
        else:
            width, height, scale, build = SCENES[name]
            studio(int(width * share), int(height * share), samples, scale, power=0.7)
            build()
            render(out / f"{name}.png")
        print("rendered", name, flush=True)
