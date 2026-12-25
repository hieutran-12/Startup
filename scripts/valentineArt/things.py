"""Đạo cụ Valentine: python things.py <thư mục ra> <số mẫu> <tỉ lệ> <tên...>"""

from love import *

EW, EH = 1.52, 1.06


def paper(color=CREAM, name="paper"):
    return material(name, color, 0.62, sss=0.05, coat=0.04, bump=(190, 0.10))


def ledge(points, thick, mat, y, bevel=0.007):
    return slab(points, thick, mat, y, bevel)


def soften(points, r=0.05, steps=6):
    """Bo tròn từng góc của một đa giác lồi."""
    out = []
    n = len(points)
    for i in range(n):
        p, a, b = Vector(points[i]), Vector(points[i - 1]), Vector(points[(i + 1) % n])
        va, vb = (a - p), (b - p)
        ra, rb = min(r, va.length / 2.2), min(r, vb.length / 2.2)
        s, e = p + va.normalized() * ra, p + vb.normalized() * rb
        for k in range(steps + 1):
            t = k / steps
            q = s.lerp(p, t).lerp(p.lerp(e, t), t)
            out.append((q.x, q.y))
    return out


def heart_print(mat, y, w, h, step=0.15, size=0.05, inside=lambda x, z: True):
    parts = []
    rows, cols = int(h / step / 0.86) + 1, int(w / step + 0.01) + 1
    for r in range(rows):
        for c in range(cols):
            x, z = -w / 2 + step * c + (step / 2 if r % 2 else 0), h / 2 - step * r * 0.86
            if x < w / 2 + 0.001 and inside(x, z):
                parts.append(slab([(x + px, z + pz) for px, pz in heart_line(size, 28)], 0.004, mat, y, 0.0012))
    return parts


def envelope_back():
    lining = material("lining", "#a32650", 0.55, sss=0.05)
    pale = material("print", "#f3a9bd", 0.55)
    items = [slab(rounded(EW, EH, 0.05), 0.02, paper("#f2b3c3"), 0.02, 0.008), slab(rounded(EW - 0.05, EH - 0.05, 0.04), 0.008, lining, 0.010, 0.003)]
    return items + heart_print(pale, 0.006, EW - 0.16, EH - 0.12)


def envelope_front():
    w, h = EW / 2, EH / 2
    base = paper("#f7b9c9")
    side = paper("#f4b2c3", "side")
    low = paper("#f9bfce", "low")
    items = []
    for s in (-1, 1):
        items.append(ledge(soften([(s * w, h), (s * 0.03, -0.02), (s * w, -h)][:: s], 0.045), 0.014, side, 0.0))
    items.append(ledge(soften([(-w, -h), (w, -h), (0.0, 0.10)], 0.07), 0.016, low, -0.012))
    line = golden("trim", 0.22)
    items.append(tube([(-w + 0.07, -0.034, -h + 0.045), (0, -0.034, 0.055), (w - 0.07, -0.034, -h + 0.045)], 0.0042, line, 6, kind="POLY"))
    items.append(slab(rounded(EW, 0.02, 0.009, 0, -h + 0.01), 0.02, base, -0.004, 0.004))
    return items


def flap_shape(grow=0.0):
    w, h = EW / 2 + grow, EH / 2 + grow
    return soften([(-w, h), (0, -0.13 - grow), (w, h)], 0.075, 8)


def envelope_flap(inside=False):
    if inside:
        lining = material("lining", "#a32650", 0.55, sss=0.05)
        pale = material("print", "#f3a9bd", 0.55)
        edge = lambda x, z: z > -0.02 + abs(x) * (EH / 2 + 0.13) / (EW / 2) + 0.03 and z < EH / 2 - 0.03
        return [slab(flap_shape(), 0.014, paper("#f4b2c3"), 0, 0.006), slab(flap_shape(-0.03), 0.006, lining, -0.006, 0.002)] + heart_print(pale, -0.010, EW - 0.16, EH - 0.12, inside=edge)
    line = golden("trim", 0.22)
    w, h = EW / 2, EH / 2
    items = [slab(flap_shape(), 0.020, paper("#fac3d1"), 0, 0.008)]
    items.append(tube([(-w + 0.11, -0.004, h - 0.045), (0, -0.004, -0.075), (w - 0.11, -0.004, h - 0.045)], 0.0042, line, 6, kind="POLY"))
    wax = gloss("#b4183f", "wax", 0.24, 0.25)

    def blob(u, v):
        a = math.tau * v
        edge = 0.168 + 0.007 * math.sin(3 * a + 1) + 0.006 * math.sin(7 * a) + 0.004 * math.sin(11 * a + 2)
        if u < 0.5:
            r, y = u / 0.5 * 0.80, -0.022
        else:
            t = (u - 0.5) / 0.5
            r, y = 0.80 + 0.20 * math.sin(t * math.pi / 2), -0.022 - 0.020 * math.sin(t * math.pi) + 0.022 * t * t
        return (r * edge * math.cos(a), y - 0.004, r * edge * math.sin(a) - 0.03)

    items.append(grid("wax", 50, 110, blob, wax, wrap=True))
    items.append(heart((0, -0.030, -0.030), 0.165, wax, (0, 0, 0), 0.5, 0.03))
    return items


def pen():
    body, gold = gloss("#8c1c3e", "body", 0.12), golden("pen", 0.16)
    items = [tube([(0, 0, z) for z in (-0.30, -0.1, 0.15, 0.42, 0.72, 0.98)], [0.062, 0.078, 0.084, 0.086, 0.080, 0.056], body, 20)]
    items += [tube([(0, 0, z), (0, 0, z + 0.035)], 0.092, gold, 16, kind="POLY") for z in (0.33, 0.40)]
    items.append(ball((0, 0, 1.0), (0.052, 0.052, 0.045), mat=gold))
    items.append(tube([(0, 0, -0.33), (0, 0, -0.29)], 0.064, gold, 16, kind="POLY"))
    items.append(tube([(0, 0, -0.33), (0, 0, -0.46)], [0.056, 0.040], material("grip", "#3a0c1c", 0.25, coat=0.6), 16, kind="POLY"))

    def nib(u, v):
        w = 0.056 * math.sin(math.pi * (0.32 + 0.68 * (1 - u)) * 0.62) * (1 - u ** 2.4) + 0.0015
        s = v * 2 - 1
        return (w * s, -0.036 * (1 - s * s) * (1 - u) + 0.005, -0.44 - 0.235 * u)

    items.append(grid("nib", 24, 15, nib, gold))
    items.append(tube([(0, -0.028, -0.50), (0, -0.006, -0.665)], 0.0028, material("slit", "#3a0c1c", 0.4), 4))
    items.append(tube([(0.0, -0.088, 0.92), (0.0, -0.112, 0.80), (0.0, -0.104, 0.50)], [0.018, 0.020, 0.013], gold, 8))
    items.append(heart((0, -0.112, 0.50), 0.075, gold, detail=0.03))
    return shift(items, (0, 0, -0.17), (0, math.radians(38), 0))


def stamp():
    wood, gold = gloss("#a3224a", "knob", 0.14), golden("ring", 0.18)
    items = [tube([(0, 0, z) for z in (0.02, 0.12, 0.26, 0.40, 0.56, 0.70)], [0.20, 0.13, 0.095, 0.115, 0.17, 0.10], wood, 24)]
    items.append(ball((0, 0, 0.62), (0.185, 0.185, 0.17), mat=wood))
    items.append(tube([(0, 0, -0.03), (0, 0, 0.05)], 0.225, gold, 24, kind="POLY"))
    base = slab(heart_line(0.86), 0.17, wood, 0, 0.03)
    base.rotation_euler = (math.radians(-90), 0, 0)
    base.location = (0, 0.04, -0.02)
    rubber = slab(heart_line(0.80), 0.05, material("rubber", "#e8b6a6", 0.6), 0, 0.01)
    rubber.rotation_euler = (math.radians(-90), 0, 0)
    rubber.location = (0, 0.04, -0.18)
    return shift(items + [base, rubber], (0, 0, -0.26))


def lock_heart():
    """Trái tim chần bông nhung đỏ, viền vàng, có khoen để móc khóa."""
    big = heart((0, 0.10, 0), 1.62, gloss("#c4184a", "velvet", 0.13, 0.2), fat=0.72, detail=0.014)
    gold = golden("rim", 0.17)
    outline = heart_line(1.0, 90)
    items = [big]
    chain = []
    for s in (-1, 1):
        for i in range(8):
            t = i / 7
            chain.append((s, i, (s * (0.80 - 0.62 * t), -0.16 - 0.24 * math.sin(math.pi * (0.10 + 0.40 * t)), 0.44 - 0.27 * t)))
    for s, i, at in chain:
        bpy.ops.mesh.primitive_torus_add(major_radius=0.052, minor_radius=0.017, location=at)
        ring = smooth(bpy.context.object)
        ring.scale.x = 1.45
        ring.rotation_euler = (math.radians(90 if i % 2 else 18), s * math.radians(23), 0)
        ring.data.materials.append(gold)
        items.append(ring)
    return items


def lock_body():
    gold, deep = golden("lock", 0.2), material("hole", "#4a0f22", 0.4)
    items = [slab(rounded(0.62, 0.52, 0.12), 0.20, gold, -0.10, 0.045)]
    items.append(tube([(x, -0.104, z) for x, z in rounded(0.50, 0.40, 0.08)], 0.008, golden("line", 0.3), 6, cyclic=True))
    items.append(heart((0, -0.115, 0.0), 0.27, gloss("#b4183f", "gem", 0.1), fat=0.55, detail=0.024))
    items.append(ball((0, -0.182, 0.025), (0.026, 0.012, 0.026), mat=deep, segments=24))
    items.append(slab([(-0.011, 0.02), (0.011, 0.02), (0.019, -0.058), (-0.019, -0.058)], 0.012, deep, -0.193, 0.002))
    return items


def shackle():
    gold = golden("shackle", 0.15)
    arc = [(-0.19, 0, -0.18), (-0.19, 0, 0.06)] + [(0.19 * math.cos(math.radians(a)), 0, 0.10 + 0.20 * math.sin(math.radians(a))) for a in range(170, 0, -20)] + [(0.19, 0, 0.06), (0.19, 0, -0.18)]
    return [tube(arc, 0.046, gold, 16)]


def key():
    gold = golden("key", 0.16)
    items = [tube([(0, 0, -0.62), (0, 0, 0.16)], 0.042, gold, 14, kind="POLY")]
    items.append(tube([(x * 0.52, 0, z * 0.52 + 0.40) for x, z in heart_line(1.0, 40)], 0.044, gold, 12, cyclic=True))
    items += [slab(rounded(0.17, 0.075, 0.015, 0.10, z), 0.05, gold, -0.025, 0.008) for z in (-0.56, -0.42)]
    items.append(tube([(0, 0, 0.10), (0, 0, 0.15)], 0.07, gold, 14, kind="POLY"))
    items.append(tube([(0, 0, -0.30), (0, 0, -0.27)], 0.056, gold, 14, kind="POLY"))
    return shift(items, (0, 0, 0), (0, math.radians(-28), 0))


def gift():
    box, lid, tie = gloss("#f58fae", "box", 0.32, 0.15), gloss("#fbb6c9", "lid", 0.3, 0.15), satin("#a81d45")
    items = []
    for w, h, z, mat in ((0.90, 0.62, -0.18, box), (0.99, 0.20, 0.22, lid)):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, z))
        cube = bpy.context.object
        cube.scale = (w, w, h)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        modifier(cube, "BEVEL", width=0.045, segments=5)
        cube.data.materials.append(mat)
        items.append(smooth(cube))
        for turn in (0, math.pi / 2):
            bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, z), rotation=(0, 0, turn))
            band = bpy.context.object
            band.scale = (0.17, w + 0.016, h + 0.016)
            bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
            modifier(band, "BEVEL", width=0.02, segments=3)
            band.data.materials.append(tie)
            items.append(smooth(band))
    items.append(bow((0, -0.05, 0.45), 0.62, tie, golden()))
    return shift(items, (0, 0, -0.10), (math.radians(16), 0, math.radians(28)))


def bouquet():
    items = []
    tones = [material("r1", "#c4184a", 0.5, sss=0.25, sheen=0.3), material("r2", "#f07a9c", 0.5, sss=0.25, sheen=0.3), material("r3", "#ffd3dd", 0.5, sss=0.25, sheen=0.3)]
    spots = [(0, -0.30, 0.20, 0.235, 0), (-0.29, -0.20, 0.24, 0.20, 1), (0.29, -0.20, 0.25, 0.20, 2), (-0.16, -0.12, 0.49, 0.195, 2), (0.17, -0.12, 0.50, 0.195, 0), (0, -0.05, 0.68, 0.17, 1), (-0.42, -0.06, 0.46, 0.15, 0), (0.43, -0.06, 0.47, 0.15, 1)]
    for i, (x, y, z, size, tone) in enumerate(spots):
        items.append(rose((x, y, z), size, tones[tone], (math.radians(-10 - 25 * z), 0, x * 0.9), seed=i + 2))
    for i in range(9):
        a = math.radians(150 - 120 * i / 8)
        items.append(leaf((0.42 * math.cos(a), 0.05, 0.30 + 0.34 * math.sin(a)), 0.30, 0.09, (0.1, math.pi / 2 - a, 0)))
    wrap, inner = paper("#f9ccd8", "wrap"), paper("#fff1ea", "inner")

    def cone(grow, mat, ripple, off):
        def f(u, v):
            a = math.radians(-20 + 220 * v) + math.pi
            r = 0.07 + (0.50 + grow) * u ** 0.9
            return (r * math.cos(a), r * 0.62 * math.sin(a) + off, -0.78 + (0.92 + ripple * math.sin(9 * v * math.pi)) * u)
        obj = grid("wrap", 24, 60, f, mat)
        modifier(obj, "SOLIDIFY", thickness=0.01, offset=0)
        return obj

    items += [cone(0.06, inner, 0.05, 0.02), cone(0.0, wrap, 0.03, -0.03)]
    items.append(bow((0, -0.20, -0.46), 0.46, satin("#a81d45"), golden()))
    return shift(items, (0, 0, 0.02))


def letter():
    items = envelope_front() + envelope_back() + [shift(envelope_flap(), (0, -0.034, 0))]
    return shift(items, (0, 0, 0), (math.radians(-8), math.radians(-10), math.radians(-12)))


def balloon(at, size, mat, turn=0.0, string=None):
    items = [heart(at, size, mat, (math.radians(6), turn, random.uniform(-0.3, 0.3)), 0.95, 0.024)]
    foot = Vector(at) + Euler((0, turn, 0)).to_matrix() @ Vector((0, 0, -0.45 * size))
    items.append(ball(tuple(foot), (0.035 * size, 0.035 * size, 0.045 * size), mat=mat, segments=16))
    if string:
        thread = golden("thread", 0.3)
        points = [tuple(foot.lerp(Vector(string), t) + Vector((0.05 * size * math.sin(t * 9), 0.0, 0))) for t in [i / 8 for i in range(9)]]
        items.append(tube(points, 0.0055 * size + 0.002, thread, 4))
    return items


def balloon_gift():
    items = []
    for at, size, color, turn in (((0, -0.1, 0.30), 0.80, "#cc1d4c", 0), ((-0.36, 0.12, 0.10), 0.62, "#f58fae", -0.2), ((0.37, 0.10, 0.14), 0.62, "#ffc6d4", 0.2)):
        items += balloon(at, size, gloss(color), turn, (0, 0, -0.86))
    return items


def arrow():
    gold, plume = golden("shaft", 0.18), gloss("#f7a3ba", "plume", 0.4)
    items = [tube([(-0.82, 0, 0), (0.70, 0, 0)], 0.026, gold, 12, kind="POLY")]
    tip = heart((0.80, 0, 0), 0.34, gloss("#c4184a", "tip"), (0, math.radians(-90), 0), 0.7, 0.026)
    items.append(tip)
    for s in (-1, 1):
        for k in range(3):
            x = -0.80 + 0.12 * k

            def vane(u, v, x=x, s=s):
                return (x - 0.17 * u + 0.12 * v, -0.012 * math.sin(v * math.pi), s * (0.02 + 0.21 * u))

            quill = grid("vane", 8, 8, vane, plume)
            modifier(quill, "SOLIDIFY", thickness=0.018, offset=0)
            modifier(quill, "SUBSURF", levels=1, render_levels=2)
            items.append(quill)
    items.append(heart((0.0, -0.05, 0.0), 0.62, gloss("#ee5f88", "mid"), (0, 0.12, 0), 0.9))
    return shift(items, (0, 0, 0), (0, math.radians(-28), 0))


def chocolate():
    box, gold = gloss("#a81d45", "box", 0.2), golden()
    items = [slab(heart_line(1.42), 0.16, box, 0.02, 0.03), slab(heart_line(1.24), 0.03, material("tray", "#5a1428", 0.6), 0.0, 0.006)]
    items.append(tube([(x, 0.0, z) for x, z in heart_line(1.33, 80)], 0.016, gold, 8, cyclic=True))
    tones = [gloss("#6a3322", "milk", 0.2, 0.1), gloss("#fbe3d2", "white", 0.25, 0.2), gloss("#ef7d9c", "berry", 0.22, 0.2)]
    for i, (x, z) in enumerate(((-0.33, 0.26), (0, 0.17), (0.33, 0.26), (-0.18, -0.04), (0.18, -0.04), (0, -0.28))):
        mat = tones[i % 3]
        items.append(heart((x, -0.03, z), 0.27, mat, fat=0.9, detail=0.03) if i % 2 else ball((x, -0.03, z), (0.122, 0.09, 0.122), mat=mat))
        swirl = [(x + 0.055 * (1 - k / 14) * math.cos(k * 0.9), -0.118 - 0.002 * k, z + 0.055 * (1 - k / 14) * math.sin(k * 0.9)) for k in range(13)]
        items.append(tube(swirl, 0.008, tones[(i + 1) % 3], 5))
    return shift(items, (0, 0, -0.02), (math.radians(-14), 0, math.radians(14)))


def balloons():
    """Chùm bong bóng tim buông từ góc trên trái."""
    random.seed(5)
    items = []
    tones = [gloss(c, f"b{i}", 0.12, 0.22) for i, c in enumerate(("#c9184b", "#ee6f92", "#fbb3c6", "#ffdbe3", "#a3143a"))]
    spots = [(-1.35, 0.95, 0.92), (-0.62, 1.10, 0.80), (0.10, 1.12, 0.70), (0.72, 1.20, 0.52), (-1.62, 0.22, 0.80), (-0.98, 0.35, 0.74), (-0.28, 0.52, 0.60), (-1.52, -0.45, 0.60), (-0.98, -0.28, 0.46), (0.36, 0.62, 0.40), (-1.75, -1.0, 0.42), (-1.30, 0.62, 0.55), (-0.2, 0.95, 0.5)]
    for i, (x, z, size) in enumerate(spots):
        y = (0.35, -0.2, 0.15, -0.35)[i % 4] - (0.2 if size < 0.6 else 0)
        items += balloon((x, y, z), size, tones[(i * 3 + i // 4) % 5], random.uniform(-0.35, 0.35), (x + random.uniform(-0.12, 0.22), y + 0.2, z - size * 0.5 - random.uniform(0.5, 1.0)))
    return items


def garden():
    """Thảm hồng và tim cho màn cuối."""
    random.seed(8)
    items = []
    tones = [material(f"g{i}", c, 0.5, sss=0.25, sheen=0.3) for i, c in enumerate(("#c4184a", "#f07a9c", "#ffd0db", "#a3143a", "#fff0ec"))]
    for row, (z, y, size, count) in enumerate(((0.05, 0.5, 0.34, 9), (-0.33, 0.1, 0.38, 8), (-0.78, -0.35, 0.42, 8))):
        for i in range(count):
            x = -2.75 + 5.5 * (i + (0.5 if row % 2 else 0.1)) / (count - 0.4) + random.uniform(-0.07, 0.07)
            rise = 0.28 * (abs(x) / 2.75) ** 2
            items.append(rose((x, y, z + rise + random.uniform(-0.05, 0.05)), size * random.uniform(0.88, 1.12), tones[(i * 2 + row * 3) % 5], (random.uniform(-0.75, -0.35), 0, random.uniform(-0.4, 0.4)), seed=row * 20 + i, petals=15))
    for i in range(26):
        x = -2.8 + 5.6 * i / 25
        rise = 0.28 * (abs(x) / 2.75) ** 2
        items.append(leaf((x, 0.55, 0.02 + rise + random.uniform(-0.1, 0.05)), random.uniform(0.34, 0.5), 0.11, (0.1, random.uniform(-0.6, 0.6), 0)))
    for x, z, size, color in ((-1.55, -0.18, 0.50, "#d21c50"), (0.62, -0.32, 0.42, "#f58fae"), (1.95, 0.08, 0.46, "#ffd3dd")):
        items.append(heart((x, -0.75, z), size, gloss(color), (0.1, random.uniform(-0.3, 0.3), 0), 0.95, 0.03))
    return items


def petal():
    red = material("petal", "#d63a63", 0.5, sss=0.3)

    def f(u, v):
        s = v * 2 - 1
        w = 0.40 * math.sin(math.pi * min(1, u * 0.9 + 0.06)) ** 0.7
        return (s * w, -0.20 * s * s - 0.10 * math.sin(u * 3), -0.42 + 0.84 * u - 0.05 * math.exp(-(s / 0.3) ** 2) * u ** 5)

    obj = grid("petal", 18, 15, f, red)
    modifier(obj, "SOLIDIFY", thickness=0.012, offset=0)
    return shift([obj], (0, 0, 0), (0.3, 0.2, 0.2))


def machine():
    """Máy gắp quà: trả về các nhóm để vẽ thành từng lớp (ruột, càng, vỏ)."""
    red, dark, chrome = gloss("#cf1c45", "shell", 0.14, 0.12), gloss("#8d1233", "trim", 0.2), material("chrome", "#ffffff", 0.2, 1.0)
    pink = material("wall", "#f6a9bb", 0.5, sss=0.1)

    def block(w, d, h, r, at, mat, segments=8):
        bpy.ops.mesh.primitive_cube_add(size=1, location=at)
        cube = bpy.context.object
        cube.scale = (w, d, h)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        modifier(cube, "BEVEL", width=r, segments=segments)
        cube.data.materials.append(mat)
        return smooth(cube)

    shell = [block(1.90, 1.25, 0.44, 0.17, (0, 0, 1.28), red), block(1.90, 1.25, 0.94, 0.17, (0, 0, -0.98), red)]
    shell += [block(0.17, 0.17, 1.80, 0.06, (s * 0.80, -0.50, 0.32), red) for s in (-1, 1)]
    shell += [tube([(x, y, z) for x, y in ((-0.93, -0.60), (0.93, -0.60))], 0.034, dark, 12, kind="POLY") for z in (1.05, -0.50)]
    # Biển hiệu, cần gạt, nút và khe nhận quà
    shell.append(heart((0, -0.62, 1.29), 0.34, gloss("#ffd6e0", "sign"), fat=0.6, detail=0.022))
    for s in (-1, 1):
        shell.append(heart((s * 0.48, -0.62, 1.28), 0.19, gloss("#f58fae", "sign2"), (0, s * 0.2, 0), 0.6, 0.026))
    shell.append(tube([(-0.52, -0.66, -0.80), (-0.52, -0.78, -0.62)], 0.030, chrome, 12, kind="POLY"))
    shell.append(ball((-0.52, -0.66, -0.82), (0.15, 0.09, 0.075), mat=dark))
    shell.append(heart((-0.52, -0.82, -0.54), 0.25, gloss("#ff7fa0", "stick"), fat=0.95, detail=0.026))
    for x, color in ((0.36, "#ffd6e0"), (0.66, "#e6c07f")):
        shell.append(ball((x, -0.64, -0.74), (0.115, 0.055, 0.115), mat=chrome))
        shell.append(ball((x, -0.69, -0.74), (0.082, 0.045, 0.082), mat=gloss(color, "button")))
    shell.append(slab(rounded(0.86, 0.34, 0.07, 0, -1.18), 0.05, dark, -0.66, 0.02))
    shell.append(slab(rounded(0.72, 0.21, 0.045, 0, -1.18), 0.03, material("void", "#2c0812", 0.8), -0.672, 0.01))

    room = [block(1.66, 0.05, 1.90, 0.02, (0, 0.55, 0.32), pink), block(1.66, 1.10, 0.10, 0.02, (0, 0, -0.52), pink)]
    room += [block(0.05, 1.10, 1.90, 0.02, (s * 0.83, 0.05, 0.32), pink) for s in (-1, 1)]
    room.append(tube([(-0.78, 0.0, 0.98), (0.78, 0.0, 0.98)], 0.032, chrome, 12, kind="POLY"))
    random.seed(4)
    tones = [gloss(c, f"c{i}", 0.13, 0.2) for i, c in enumerate(("#d21c50", "#f58fae", "#ffd0db", "#b5163f", "#e6b86a"))]
    spots = [(-0.60, -0.32, 0.34), (-0.26, -0.30, 0.42), (0.14, -0.32, 0.36), (0.52, -0.28, 0.40), (-0.46, -0.02, 0.36), (-0.08, 0.02, 0.34), (0.32, 0.02, 0.38), (0.66, 0.02, 0.30), (-0.68, 0.10, 0.26)]
    for i, (x, z, size) in enumerate(spots):
        deep = -0.30 if z < -0.2 else 0.05
        room.append(heart((x, deep, z), size, tones[i % 5], (0.1, random.uniform(-0.6, 0.6), random.uniform(-0.3, 0.3)), 0.95, 0.03))
    small = shift(envelope_front() + envelope_back() + [shift(envelope_flap(), (0, -0.034, 0))], (0.10, -0.42, -0.24), (-0.15, 0.22, 0), 0.30)
    room.append(small)

    arm = [tube([(0, -0.10, 1.70), (0, -0.10, 0.62)], 0.026, chrome, 12, kind="POLY"), tube([(0, -0.10, 0.66), (0, -0.10, 0.50)], [0.10, 0.085], dark, 16, kind="POLY"), ball((0, -0.10, 0.50), (0.105, 0.105, 0.06), mat=chrome)]
    for i in range(3):
        a = math.radians(-90 + 120 * i)
        out = lambda r, z: (r * math.cos(a), -0.10 + r * math.sin(a), z)
        arm.append(tube([out(0.05, 0.49), out(0.20, 0.44), out(0.235, 0.30), out(0.18, 0.18), out(0.075, 0.12)], [0.030, 0.030, 0.027, 0.023, 0.010], chrome, 10))
    return {"shell": group("shell", shell), "room": group("room", room), "claw": group("claw", arm)}


def capsule(color, glow):
    low, top = gloss(color, "cup", 0.12, 0.2), bpy.data.materials.new("dome")
    top.use_nodes = True
    nodes, links = top.node_tree.nodes, top.node_tree.links
    nodes.clear()
    out, blend, clear, shine, rim = (nodes.new(f"ShaderNode{k}") for k in ("OutputMaterial", "MixShader", "BsdfTransparent", "BsdfGlossy", "LayerWeight"))
    shine.inputs["Roughness"].default_value = 0.06
    clear.inputs["Color"].default_value = (1, 0.93, 0.95, 1)
    rim.inputs["Blend"].default_value = 0.32
    links.new(rim.outputs["Facing"], blend.inputs[0])
    links.new(clear.outputs[0], blend.inputs[1])
    links.new(shine.outputs[0], blend.inputs[2])
    links.new(blend.outputs[0], out.inputs[0])

    def half(s):
        def f(u, v):
            a, b = math.tau * v, math.radians(90) * u
            return (0.5 * math.cos(a) * math.cos(b), 0.5 * math.sin(a) * math.cos(b), s * 0.5 * math.sin(b))
        return f

    items = [grid("cup", 24, 60, half(-1), low, wrap=True), grid("dome", 24, 60, half(1), top, wrap=True), tube([(0.5 * math.cos(math.tau * i / 40), 0.5 * math.sin(math.tau * i / 40), 0) for i in range(40)], 0.032, golden(), 8, cyclic=True), heart((0, -0.05, 0.14), 0.42, gloss(glow, "core"), detail=0.026)]
    return shift(items, (0, 0, 0), (math.radians(14), math.radians(-16), 0))


tilted = lambda color, turn, lean=0.0: lambda: heart((0, 0, 0), 1.0, gloss(color), (math.radians(4), lean, turn), 0.95, 0.014)
SCENES = {
    "back": (1216, 848, 1.52, envelope_back),
    "front": (1216, 848, 1.52, envelope_front),
    "flap": (1216, 848, 1.52, envelope_flap),
    "flapInside": (1216, 848, 1.52, lambda: envelope_flap(True)),
    "heartRed": (320, 320, 1.16, tilted("#c9184b", 0.30)),
    "heartPink": (320, 320, 1.16, tilted("#f27a9d", -0.32, 0.12)),
    "heartBlush": (320, 320, 1.16, tilted("#ffcfdb", 0.18, -0.14)),
    "heartGold": (320, 320, 1.16, lambda: heart((0, 0, 0), 1.0, golden("g", 0.16), (0.06, 0, -0.2), 0.95, 0.014)),
    "pen": (700, 900, 1.78, pen),
    "stamp": (520, 640, 1.42, stamp),
    "lockHeart": (1000, 900, 1.82, lock_heart),
    "lockBody": (400, 340, 0.70, lock_body),
    "shackle": (400, 440, 0.70, shackle),
    "key": (400, 520, 1.56, key),
    "gift": (480, 480, 1.72, gift),
    "bouquet": (520, 640, 1.92, bouquet),
    "letter": (520, 420, 1.78, letter),
    "balloon": (560, 640, 1.92, balloon_gift),
    "arrow": (560, 440, 1.98, arrow),
    "chocolate": (520, 480, 1.66, chocolate),
    "balloons": (1200, 1100, 3.5, balloons),
    "garden": (2200, 760, 5.5, garden),
    "petal": (128, 128, 1.05, petal),
    "capsuleRed": (300, 300, 1.14, lambda: capsule("#c9184b", "#f58fae")),
    "capsulePink": (300, 300, 1.14, lambda: capsule("#f27a9d", "#c9184b")),
    "capsuleGold": (300, 300, 1.14, lambda: capsule("#e0a94f", "#c9184b")),
}

if __name__ == "__main__":
    out, samples, share = Path(sys.argv[1]), int(sys.argv[2]), float(sys.argv[3])
    for name in sys.argv[4:]:
        if name == "machine":
            rosy(int(900 * share), int(1200 * share), samples, 3.24, (0, 0, 0.02), (0, -9, 0.22), 0.75)
            area((0, -0.4, 1.0), (0, 0.2, -0.4), 0.9, 16, (1, 0.92, 0.9))
            parts = machine()
            for layer, wanted in (("room", ["room"]), ("claw", ["claw"]), ("shell", ["shell"])):
                for obj in tree(parts["claw"]):
                    obj.hide_render = layer != "claw"
                show([parts[n] for n in wanted], list(parts.values()))
                render(out / f"machine-{layer}.png")
        else:
            width, height, scale, build = SCENES[name]
            tilt = (0, -8, 0) if name in ("back", "front", "flap", "flapInside", "lockBody", "shackle", "lockHeart") else (0, -8, 0.7)
            rosy(int(width * share), int(height * share), samples, scale, camera=tilt, power=0.72 if name in ("back", "front", "flap", "flapInside", "letter") else 1.0)
            build()
            render(out / f"{name}.png")
        print("rendered", name, flush=True)
