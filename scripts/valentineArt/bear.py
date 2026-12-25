"""Gấu bông Valentine: python bear.py <thư mục ra> <dáng> <cỡ> <số mẫu> [lớp...]

Dáng: rose (cầm hoa), plead (chắp tay năn nỉ), cheer (nhảy cẫng), shrug (bó tay), hug (ôm tim).
"""

from love import *
from goat import fur_material, furry, mix, paint

FUR, PALE, CHEEK = "#fbc0cf", "#fff6f1", "#f2628c"
fur_tone, pale, cheek = srgb(FUR)[:3], srgb(PALE)[:3], srgb(CHEEK)[:3]


def limb(points, radii, fur, seed, end, pad=None):
    arm = fuse([tube(points, radii), ball(points[-1], end)], 0.014, 5)
    paint(arm, lambda p: fur_tone)
    furry(arm, fur, 0.022, 2600, 12, seed=seed)
    return [arm]


def eye(side, dark, spark, size=1.0, closed=False, lift=0.0):
    center = Vector((side * 0.208, -0.415, 1.585 + lift))
    look = Vector((side * 0.26, -1, 0.02)).normalized()
    turn = look.to_track_quat("-Y", "Z").to_euler()
    basis = Euler(turn).to_matrix()
    at = lambda x, z, depth: center + basis @ Vector((x, 0, z)) + look * depth
    if closed:
        arc = [tuple(at(0.078 * (2 * t - 1), 0.052 * (1 - (2 * t - 1) ** 2) - 0.02, 0.022 - 0.012 * abs(2 * t - 1))) for t in [i / 10 for i in range(11)]]
        return [tube(arc, [0.006] + [0.0155] * 9 + [0.006], dark, 8)]
    return [
        ball(center, (0.066 * size, 0.046, 0.076 * size), turn, dark),
        ball(at(-0.020 * size, 0.028 * size, 0.040), (0.021 * size, 0.010, 0.024 * size), turn, spark, 24),
        ball(at(0.022 * size, -0.026 * size, 0.040), (0.011 * size, 0.007, 0.012 * size), turn, spark, 24),
    ]


def brow(side, dark, inner, outer):
    a, b = Vector((side * 0.125, -0.482, inner)), Vector((side * 0.265, -0.442, outer))
    return tube([tuple(a), tuple((a + b) / 2 + Vector((0, -0.012, 0.016))), tuple(b)], [0.008, 0.013, 0.006], dark, 6)


def mouth(kind, dark, red, tongue):
    """Miệng bám theo mặt trước của mõm."""
    front = lambda x, z: -0.512 + 1.25 * x * x + 1.1 * (z - 1.42) ** 2 - 0.028
    line = lambda pts, r=0.0085: tube([(x, front(x, z), z) for x, z in pts], [r * 0.5] + [r] * (len(pts) - 2) + [r * 0.5], dark, 6)
    parts = [line([(0, 1.435), (0, 1.415), (0, 1.395)])] if kind in ("smile", "laugh") else []
    if kind == "smile":
        for s in (-1, 1):
            parts.append(line([(s * 0.115 * t, 1.395 - 0.036 * math.sin(t * math.pi * 0.72) + 0.012 * t) for t in (0, 0.25, 0.5, 0.75, 1)]))
    elif kind == "laugh":
        def lips(u, v):
            a = math.pi * v
            x, z = 0.098 * u * math.cos(a), 1.392 - 0.105 * u * math.sin(a)
            return (x, front(x, z) - 0.004 - 0.012 * (1 - u), z)

        parts.append(grid("lips", 10, 28, lips, red))
        parts.append(ball((0, front(0, 1.32) - 0.010, 1.318), (0.052, 0.014, 0.027), mat=tongue))
        rim = [(0.098 * math.cos(math.pi * i / 14), 1.392 - 0.105 * math.sin(math.pi * i / 14)) for i in range(15)]
        parts.append(line(rim))
        parts.append(line([(0.098 * (2 * i / 6 - 1), 1.392) for i in range(7)]))
    elif kind == "pout":
        parts.append(line([(0.052 * (2 * i / 8 - 1), 1.352 + 0.034 * math.sin(math.pi * i / 8)) for i in range(9)], 0.0095))
    else:
        parts.append(line([(0.095 * (2 * i / 12 - 1), 1.365 + 0.014 * math.sin(math.tau * 1.5 * i / 12)) for i in range(13)], 0.009))
    return parts


def build(pose):
    fur = fur_material()
    dark, spark = gloss("#2c0d16", "dark", 0.1, 0), material("spark", "#ffffff", 0.3, emit=2.4)
    red, tongue = material("mouth", "#8c1a35", 0.5), material("tongue", "#ff8ba0", 0.4, sss=0.3)
    nose, wine, gold = gloss("#b3204a", "nose", 0.14), satin("#8e1f3f", "wine"), golden("charm", 0.18)

    head = fuse([
        ball((0, 0.02, 1.62), (0.525, 0.45, 0.445)),
        ball((0, -0.05, 1.48), (0.505, 0.40, 0.315)),
        ball((0, -0.355, 1.425), (0.205, 0.150, 0.150)),
    ], 0.016, 14)

    def face(p):
        tone = fur_tone
        if p.y < -0.2:
            d = math.hypot(p.x / 0.235, (p.z - 1.418) / 0.165)
            tone = mix(tone, pale, max(0, min(1, (1.08 - d) * 7)))
            for s in (-1, 1):
                r = math.dist((p.x, p.z), (s * 0.355, 1.43))
                tone = mix(tone, cheek, 0.62 * math.exp(-(r / 0.075) ** 2))
        return tone

    paint(head, face)

    def bald(p):
        value = 1.0
        if p.y < -0.25:
            for s in (-1, 1):
                d = math.hypot((p.x - s * 0.208) / 0.075, (p.z - 1.585) / 0.085)
                value = min(value, max(0.08, min(1, (d - 0.95) * 2.4)))
            if p.y < -0.42:
                d = math.hypot(p.x / 0.13, (p.z - 1.41) / 0.10)
                value = min(value, max(0.10, min(1, (d - 0.55) * 1.5)))
        return value

    furry(head, fur, 0.026, 17000, 12, mask=bald)
    ears = []
    for s in (-1, 1):
        shell = ball((s * 0.385, 0.05, 1.985), (0.180, 0.105, 0.180), (0, s * 0.25, 0))
        paint(shell, lambda p: fur_tone)
        furry(shell, fur, 0.024, 3200, 12, seed=5 + s)
        inner = ball((s * 0.392, -0.028, 1.985), (0.112, 0.052, 0.112), (0, s * 0.25, 0))
        paint(inner, lambda p: pale)
        furry(inner, fur, 0.016, 1400, 10, seed=15 + s)
        ears += [shell, inner]
    snout = heart((0, -0.532, 1.468), 0.135, nose, (math.radians(-8), 0, 0), 1.0, 0.03)

    happy = pose in ("cheer", "hug")
    big = 1.22 if pose == "plead" else 1.0
    eyes = [] if happy else [part for s in (-1, 1) for part in eye(s, dark, spark, big)]
    lids = [part for s in (-1, 1) for part in eye(s, dark, spark, closed=True)]
    brows = {"rose": (1.735, 1.725), "plead": (1.775, 1.712), "shrug": (1.768, 1.705), "cheer": (1.745, 1.735), "hug": (1.735, 1.72)}[pose]
    face_lines = [brow(s, dark, *brows) for s in (-1, 1)]
    face_lines += mouth({"rose": "smile", "plead": "pout", "cheer": "laugh", "shrug": "wave", "hug": "smile"}[pose], dark, red, tongue)

    trunk = fuse([
        ball((0, 0.03, 0.80), (0.335, 0.29, 0.35)),
        ball((0, 0.00, 0.62), (0.375, 0.325, 0.29)),
        ball((0, 0.36, 0.58), (0.09, 0.10, 0.09)),
    ], 0.018, 14)

    def tummy(p):
        d = math.hypot(p.x / 0.225, (p.z - 0.66) / 0.24)
        return mix(fur_tone, pale, max(0, min(1, (1.05 - d) * 6))) if p.y < 0 else fur_tone

    paint(trunk, tummy)
    furry(trunk, fur, 0.026, 11000, 12, seed=2)

    legs = []
    for s in (-1, 1):
        path = [(s * 0.19, 0.02, 0.48), (s * 0.30, -0.08, 0.32), (s * 0.40, -0.10, 0.23)] if pose == "cheer" else [(s * 0.19, 0.02, 0.48), (s * 0.205, 0.0, 0.32), (s * 0.215, -0.03, 0.17)]
        leg = fuse([tube(path, [0.16, 0.145, 0.13]), ball((path[-1][0], path[-1][1] - 0.065, path[-1][2] - 0.02), (0.145, 0.185, 0.125), (0, 0, s * 0.18))], 0.015, 5)
        paint(leg, lambda p: fur_tone)
        furry(leg, fur, 0.024, 3400, 12, seed=20 + s)
        legs.append(leg)

    hand = (0.106, 0.106, 0.112)
    arms = []
    arm = lambda s, a, b, seed: limb([(s * 0.29, -0.02, 0.93), a, b], [0.112, 0.105, 0.095], fur, seed, hand)
    if pose == "rose":
        arms += arm(1, (0.47, -0.16, 0.80), (0.60, -0.30, 0.98), 31)
        arms += arm(-1, (-0.46, -0.08, 0.76), (-0.40, -0.24, 0.60), 32)
        arms.append(rose((0.66, -0.42, 1.33), 0.155, None, (0.42, 0.10, 0), [(0, 0.03, 0), (-0.02, 0.12, -0.20), (-0.10, 0.10, -0.62)], 4))
        arms += [leaf((0.655, -0.40, 1.10), 0.20, 0.055, (0.4, 0.9, 0)), leaf((0.64, -0.40, 1.14), 0.17, 0.05, (0.4, -0.95, 0))]
    elif pose == "plead":
        for s in (-1, 1):
            arms += arm(s, (s * 0.40, -0.30, 0.86), (s * 0.095, -0.53, 1.10), 33 + s)
    elif pose == "cheer":
        for s in (-1, 1):
            arms += arm(s, (s * 0.53, -0.10, 1.08), (s * 0.72, -0.15, 1.36), 33 + s)
    elif pose == "shrug":
        for s in (-1, 1):
            arms += arm(s, (s * 0.52, -0.16, 0.76), (s * 0.70, -0.24, 0.98), 33 + s)
    else:
        for s in (-1, 1):
            arms += arm(s, (s * 0.52, -0.30, 0.84), (s * 0.33, -0.62, 0.80), 33 + s)
        arms.append(heart((0, -0.50, 0.80), 0.82, gloss("#c8174a", "big", 0.12, 0.2), (math.radians(4), 0, 0), 0.95, 0.018))

    tie = [bow((0, -0.44, 1.085), 0.52, wine, gold, (math.radians(-10), 0, 0))]
    if pose == "shrug":
        water = material("sweat", "#bfe6ff", 0.05, coat=1.0, emit=0.12)
        drop = fuse([ball((0.47, -0.36, 1.80), (0.040, 0.03, 0.045)), ball((0.462, -0.36, 1.845), (0.020, 0.018, 0.045))], 0.006, 5)
        drop.data.materials.clear()
        drop.data.materials.append(water)
        ears.append(drop)
    return {
        "body": group("body", [trunk, *legs]),
        "arms": group("arms", arms + tie),
        "head": group("head", [head, *ears, snout, *face_lines], (0, 0, 1.2)),
        "eyes": group("eyes", eyes),
        "lids": group("lids", lids),
    }


if __name__ == "__main__":
    out, pose, size, samples = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    layers = sys.argv[5:] or ["all"]
    scene = reset(size, int(size * 1.16), samples, 2.56, (0, 0, 1.05), (-0.9, -8, 1.54))
    world = scene.world.node_tree.nodes["Background"].inputs
    world[0].default_value, world[1].default_value = (1.0, 0.92, 0.92, 1), 0.72
    area((-3.0, -4.4, 4.2), (0, 0, 1.2), 2.4, 175, (1, 0.97, 0.94))
    area((3.8, -3.4, 2.0), (0, 0, 1.2), 3.4, 55, (1, 0.82, 0.84))
    area((2.4, 3.6, 4.0), (0, 0, 1.2), 1.8, 210, (1, 0.86, 0.86))
    area((-3.4, 2.6, 2.4), (0, 0, 1.2), 1.8, 110, (1, 0.80, 0.84))
    parts = build(pose)
    every = list(parts.values())
    sets = {"all": ["body", "arms", "head", "eyes"], "body": ["body"], "arms": ["arms"], "head": ["head", "eyes"], "headshut": ["head", "lids"]}
    happy = pose in ("cheer", "hug")
    for name in layers:
        wanted = ["body", "arms", "head", "lids"] if name == "all" and happy else sets[name]
        shut = "lids" in wanted
        for part, hidden in (("lids", not shut), ("eyes", shut)):
            for obj in tree(parts[part]):
                obj.hide_render = hidden
        # Đầu nghiêng riêng khi hoạt họa nên vẽ một mình, không in bóng nơ và tay lên cằm
        for part in ("body", "arms"):
            for obj in tree(parts[part]):
                obj.hide_render = name.startswith("head")
        show([parts[n] for n in wanted], every)
        render(out / f"{pose}-{name}.png")
        print("rendered", pose, name, flush=True)
