"""Chú dê Đinh Mùi: dựng bằng mã, có lông thật, tách lớp để hoạt họa trong thiệp.

    python goat.py <thư mục ra> [greet|cheer|give] [cỡ] [số mẫu]
"""

import sys

from studio import *

FUR = "#fff8ec"


def fur_material():
    """Lông trắng thật cho nhiều ánh sáng xuyên qua; trộn tán xạ, thấu quang và một chút tự sáng để khỏi xám."""
    mat = bpy.data.materials.new("fur")
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    nodes.clear()
    tint = nodes.new("ShaderNodeVertexColor")
    tint.layer_name = "paint"
    out = nodes.new("ShaderNodeOutputMaterial")
    diffuse, through, glow = nodes.new("ShaderNodeBsdfDiffuse"), nodes.new("ShaderNodeBsdfTranslucent"), nodes.new("ShaderNodeEmission")
    both, total = nodes.new("ShaderNodeMixShader"), nodes.new("ShaderNodeAddShader")
    both.inputs[0].default_value = 0.36
    glow.inputs["Strength"].default_value = 0.12
    for node in (diffuse, through, glow):
        links.new(tint.outputs["Color"], node.inputs["Color"])
    links.new(diffuse.outputs[0], both.inputs[1])
    links.new(through.outputs[0], both.inputs[2])
    links.new(both.outputs[0], total.inputs[0])
    links.new(glow.outputs[0], total.inputs[1])
    links.new(total.outputs[0], out.inputs[0])
    return mat


def paint(obj, rule):
    # Lông chỉ đọc được màu theo góc mặt, không đọc màu theo đỉnh
    layer = obj.data.color_attributes.new("paint", "BYTE_COLOR", "CORNER")
    tones = [rule(obj.matrix_world @ vert.co) for vert in obj.data.vertices]
    for i, loop in enumerate(obj.data.loops):
        layer.data[i].color = (*tones[loop.vertex_index], 1)
    obj.data.color_attributes.active_color = layer


def mix(a, b, t):
    t = max(0, min(1, t))
    return tuple(x + (y - x) * t for x, y in zip(a[:3], b[:3]))


def furry(obj, mat, length=0.045, count=9000, children=14, clump=0.25, curl=0.012, seed=1, mask=None, thick=1.0, gravity=0.0):
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    if mask:
        weights = obj.vertex_groups.new(name="fur")
        for vert in obj.data.vertices:
            weights.add([vert.index], mask(obj.matrix_world @ vert.co), "REPLACE")
    system = obj.modifiers.new("fur", "PARTICLE_SYSTEM").particle_system
    if mask:
        system.vertex_group_density = "fur"
        system.vertex_group_length = "fur"
    system.seed = seed
    cfg = system.settings
    cfg.type = "HAIR"
    cfg.count = count
    cfg.hair_length = length
    cfg.hair_step = 4
    cfg.render_step = 4
    cfg.effector_weights.gravity = gravity
    cfg.child_type = "INTERPOLATED"
    cfg.rendered_child_count = children
    cfg.child_length = 1.0
    cfg.clump_factor = clump
    cfg.roughness_2 = curl
    cfg.roughness_2_size = 0.5
    cfg.roughness_endpoint = 0.01
    cfg.brownian_factor = 0.004
    cfg.normal_factor = 0.022
    cfg.tangent_factor = 0.0
    cfg.object_align_factor = (0, -0.004, -0.02)
    cfg.root_radius = 0.42 * thick
    cfg.tip_radius = 0.08
    cfg.radius_scale = 0.01
    cfg.material = 1
    return system


def horn(side, mat):
    points, radii = [], []
    steps = 90
    for i in range(steps):
        t = i / (steps - 1)
        angle = math.radians(176 - 262 * t)
        reach = 0.225 * (1 - 0.34 * t)
        x = 0.395 + reach * math.cos(angle) + 0.03 * t
        points.append((side * x, 0.05 + 0.10 * math.sin(t * math.pi) - 0.10 * t, 1.965 + reach * 1.12 * math.sin(angle)))
        ridge = 1 + 0.075 * math.sin(t * math.pi * 2 * 12)
        radii.append(0.094 * (1 - t) ** 0.62 * ridge + 0.012)
    return tube(points, radii, mat, 14, kind="POLY")


def ear(side, fur, pink):
    root, tip = Vector((side * 0.40, 0.02, 1.70)), Vector((side * 0.86, -0.06, 1.50))
    along = tip - root
    across = Vector((side * 0.16, -0.10, 0.98)).cross(along).cross(along).normalized() * -1
    front = along.cross(across).normalized()
    if front.y > 0:
        front = -front

    def at(scale, push):
        def f(u, v):
            width = 0.155 * scale * math.sin(math.pi * u ** 0.62) ** 0.85 if 0 < u < 1 else 0.0
            s = v * 2 - 1
            cup = 0.055 * (s * s)
            droop = Vector((0, 0, -0.10 * u * u))
            return root + along * (u * (0.94 if push else 1)) + along * (0.03 if push else 0) + across * (s * width) + front * (cup + push) + droop
        return f

    shell = grid("ear", 26, 15, at(1, 0))
    modifier(shell, "SOLIDIFY", thickness=0.034, offset=0)
    modifier(shell, "SUBSURF", levels=1, render_levels=1)
    shell = smooth(to_mesh(shell))
    paint(shell, lambda p: srgb(FUR)[:3])

    def outer(p):
        rel = p - root
        u = max(0, min(1, rel.dot(along) / along.length_squared))
        s = abs((rel - along * u).dot(across)) / (0.155 * max(0.05, math.sin(math.pi * max(0.02, u) ** 0.62)))
        return 1.0 if s > 0.74 or u < 0.08 or u > 0.93 or (rel - along * u).dot(front) < 0.0 else 0.0

    furry(shell, fur, 0.026, 2200, 12, seed=5 + side, mask=lambda p: outer(p))
    inner = grid("inner", 26, 15, at(0.66, 0.026), pink)
    modifier(inner, "SOLIDIFY", thickness=0.008, offset=0)
    return [shell, inner]


def eye(side, parts):
    center = Vector((side * 0.205, -0.375, 1.60))
    look = Vector((side * 0.17, -1, 0.03)).normalized()
    turn = look.to_track_quat("-Y", "Z").to_euler()
    lift = lambda depth, x=0.0, z=0.0: center + look * depth + Euler(turn).to_matrix() @ Vector((x, 0, z))
    items = [ball(center, (0.112, 0.062, 0.136), turn, parts["white"])]
    items.append(ball(lift(0.018, -side * 0.006, 0), (0.099, 0.056, 0.121), turn, parts["iris"]))
    items.append(ball(lift(0.034, -side * 0.006, 0.006), (0.066, 0.046, 0.086), turn, parts["pupil"]))
    items.append(ball(lift(0.082, -0.034, 0.048), (0.028, 0.012, 0.034), turn, parts["spark"], 24))
    items.append(ball(lift(0.080, 0.030, -0.046), (0.014, 0.008, 0.016), turn, parts["spark"], 24))
    items.append(ball(lift(0.02, 0, 0), (0.118, 0.066, 0.142), turn, parts["cornea"]))
    lash = []
    for i in range(9):
        a = math.radians(158 - 136 * i / 8)
        lash.append(tuple(lift(0.052, 0.116 * math.cos(a), 0.140 * math.sin(a))))
    items.append(tube(lash, [0.004] + [0.014] * 7 + [0.004], parts["dark"], 6))
    corner = lash[0] if side < 0 else lash[-1]
    items.append(tube([corner, tuple(Vector(corner) + Vector((side * 0.045, 0.0, 0.022)))], [0.011, 0.002], parts["dark"], 6))
    closed = []
    for i in range(11):
        t = i / 10
        closed.append(tuple(lift(0.060, 0.112 * (2 * t - 1), -0.055 + 0.075 * (1 - (2 * t - 1) ** 2))))
    lid = [tube(closed, [0.004] + [0.0155] * 9 + [0.004], parts["dark"], 6)]
    lid.append(ball(center, (0.121, 0.070, 0.146), turn, parts["lid"]))
    brow = [tuple(center + Vector((side * (0.045 - 0.12 * t) * -1, -0.035 - 0.02 * math.sin(t * math.pi), 0.205 + 0.03 * math.sin(t * math.pi)))) for t in (0, 0.33, 0.66, 1)]
    items.append(tube(brow, [0.004, 0.014, 0.014, 0.004], parts["brow"], 6))
    return items, lid


def limb(points, radii, fur, hoof, seed, toe):
    leg = fuse([tube(points, radii)], 0.014, 4)
    paint(leg, lambda p: srgb(FUR)[:3])
    end, before = Vector(points[-1]), Vector(points[-2])
    way = (end - before).normalized()
    # Lông dừng trước móng để không đâm xuyên qua móng
    furry(leg, fur, 0.026, 2400, 12, seed=seed, mask=lambda p: max(0, min(1, (-(p - end).dot(way) + 0.01) / 0.05)))
    turn = way.to_track_quat("Z", "Y").to_euler()
    pieces = []
    matrix = Euler(turn).to_matrix()
    side = matrix @ Vector((1, 0, 0))
    if toe:
        side = Vector((1, 0, 0))
    for s in (-1, 1):
        pieces.append(ball(end + way * (0.075 if toe else 0.045) + side * (s * (0.058 if toe else 0.05)), (0.078, 0.125, 0.082) if toe else (0.058, 0.072, 0.084), (0, 0, 0) if toe else turn, hoof))
    return [leg, *pieces]


def build(pose):
    fur = fur_material()
    m = {
        "white": material("white", "#fffaf2", 0.25),
        "iris": material("iris", "#5a2a14", 0.35),
        "pupil": material("pupil", "#120805", 0.25),
        "spark": material("spark", "#ffffff", 0.3, emit=2.2),
        "dark": material("dark", "#2a1410", 0.45),
        "brow": material("brow", "#c89a6a", 0.8),
        "lid": material("lid", "#ffeeda", 0.8, sss=0.3),
        "cornea": bpy.data.materials.new("cornea"),
    }
    m["cornea"].use_nodes = True
    nodes, links = m["cornea"].node_tree.nodes, m["cornea"].node_tree.links
    nodes.clear()
    out, blend = nodes.new("ShaderNodeOutputMaterial"), nodes.new("ShaderNodeMixShader")
    clear, gloss, fres = nodes.new("ShaderNodeBsdfTransparent"), nodes.new("ShaderNodeBsdfGlossy"), nodes.new("ShaderNodeFresnel")
    gloss.inputs["Roughness"].default_value = 0.03
    fres.inputs["IOR"].default_value = 1.35
    links.new(fres.outputs[0], blend.inputs[0])
    links.new(clear.outputs[0], blend.inputs[1])
    links.new(gloss.outputs[0], blend.inputs[2])
    links.new(blend.outputs[0], out.inputs[0])
    pink = material("pink", "#f6a99b", 0.7, sss=0.3)
    nose = material("nose", "#ea8078", 0.32, sss=0.3, coat=0.5)
    hoof = material("hoof", "#5b3524", 0.42, coat=0.3)
    ivory = material("horn", "#dcab62", 0.27, 0.85, coat=0.3, bump=(14, 0.10))
    red = material("scarf", "#b50d16", 0.7, sheen=0.25, bump=(70, 0.5))
    shine = gold("shine", 0.2)
    dark = m["dark"]

    # Đầu
    head = fuse([
        ball((0, 0.02, 1.62), (0.485, 0.43, 0.455)),
        ball((0, -0.06, 1.47), (0.445, 0.38, 0.30)),
        ball((0, -0.33, 1.385), (0.215, 0.185, 0.155)),
        ball((0, -0.24, 1.33), (0.20, 0.20, 0.13)),
    ], 0.016, 16)
    cream, blush, muzzle = srgb(FUR), srgb("#ffb4a4"), srgb("#fff0dc")

    def face(p):
        tone = cream[:3]
        for s in (-1, 1):
            d = math.dist((p.x, p.z), (s * 0.335, 1.435))
            if p.y < -0.05:
                tone = mix(tone, blush, 0.75 * math.exp(-(d / 0.085) ** 2))
        return tone

    paint(head, face)

    def bald(p):
        value = 1.0
        for s in (-1, 1):
            if p.y < -0.2:
                d = math.hypot((p.x - s * 0.205) / 0.125, (p.z - 1.60) / 0.15)
                value = min(value, max(0, min(1, (d - 0.98) * 4)))
        if p.y < -0.36:
            d = math.hypot(p.x / 0.17, (p.z - 1.375) / 0.12)
            value = min(value, max(0.16, min(1, (d - 0.75) * 1.6)))
        return value

    furry(head, fur, 0.030, 17000, 12, mask=bald)
    tuft = ball((0, -0.13, 2.01), (0.12, 0.13, 0.06))
    paint(tuft, lambda p: srgb("#fffaf0")[:3])
    crest = furry(tuft, fur, 0.12, 800, 26, clump=0.55, curl=0.03, seed=8, gravity=0.0)
    crest.settings.normal_factor = 0.03
    crest.settings.object_align_factor = (0.012, -0.05, 0.012)
    beard = ball((0, -0.31, 1.235), (0.046, 0.042, 0.034))
    paint(beard, lambda p: srgb("#fffaf0")[:3])
    system = furry(beard, fur, 0.062, 420, 24, clump=0.75, curl=0.018, seed=9)
    system.settings.object_align_factor = (0, -0.012, -0.09)
    snout = [ball((s * 0.034, -0.512, 1.455), (0.052, 0.034, 0.036), (0, s * 0.35, 0), nose) for s in (-1, 1)] + [ball((0, -0.515, 1.432), (0.036, 0.028, 0.034), mat=nose)]
    nose_mesh = fuse(snout, 0.008, 6)
    nose_mesh.data.materials.clear()
    nose_mesh.data.materials.append(nose)
    surface = lambda x, z: -0.522 + 0.9 * x * x + 2.2 * max(0, 1.385 - z) ** 2
    smile = [(0, -0.532, 1.405), (0, -0.531, 1.378)]
    mouth = [tube(smile, 0.007, dark, 6)]
    for s in (-1, 1):
        curve = [(s * 0.135 * t, surface(s * 0.135 * t, 1.36) - 0.004, 1.378 - 0.040 * math.sin(t * math.pi * 0.72) + 0.018 * t) for t in (0, 0.25, 0.5, 0.75, 1)]
        mouth.append(tube(curve, [0.007, 0.0085, 0.0085, 0.008, 0.004], dark, 6))
    throat = material("throat", "#8a1f24", 0.6)
    tongue = material("tongue", "#f0807c", 0.45, sss=0.3)
    mouth.append(ball((0, -0.492, 1.332), (0.056, 0.030, 0.043), (0.25, 0, 0), throat))
    mouth.append(ball((0, -0.508, 1.312), (0.034, 0.020, 0.020), (0.25, 0, 0), tongue))

    eyes, lids = [], []
    for s in (-1, 1):
        opened, closed = eye(s, m)
        eyes += opened
        lids += closed
    horns = [horn(s, ivory) for s in (-1, 1)]
    ears = {s: group(f"ear{s}", ear(s, fur, pink), (s * 0.40, 0.02, 1.70)) for s in (-1, 1)}

    # Thân
    trunk = fuse([
        ball((0, 0.03, 0.76), (0.295, 0.27, 0.34)),
        ball((0, 0.0, 0.60), (0.325, 0.30, 0.27)),
        ball((0, 0.02, 1.05), (0.23, 0.21, 0.20)),
        ball((0, 0.36, 0.62), (0.10, 0.12, 0.10)),
    ], 0.018, 14)
    paint(trunk, lambda p: mix(cream, muzzle, 0.8 * math.exp(-((p.x / 0.2) ** 2 + ((p.z - 0.62) / 0.2) ** 2)) if p.y < 0 else 0))
    furry(trunk, fur, 0.036, 11000, 13, seed=2)
    legs = []
    for s in (-1, 1):
        if pose == "cheer":
            # Đang bật nhảy: hai chân choãi ra, gót co lên
            legs += limb([(s * 0.16, 0.02, 0.50), (s * 0.27, -0.06, 0.34), (s * 0.34, -0.02, 0.19)], [0.125, 0.104, 0.084], fur, hoof, 20 + s, True)
        else:
            legs += limb([(s * 0.165, 0.02, 0.50), (s * 0.175, 0.0, 0.30), (s * 0.18, -0.02, 0.13)], [0.125, 0.104, 0.086], fur, hoof, 20 + s, True)
    props, arms = [], []
    if pose == "greet":
        arms += limb([(0.27, -0.02, 0.92), (0.44, -0.10, 0.90), (0.565, -0.16, 1.10)], [0.105, 0.092, 0.076], fur, hoof, 31, False)
        arms += limb([(-0.27, -0.02, 0.90), (-0.37, -0.20, 0.74), (-0.21, -0.37, 0.72)], [0.105, 0.092, 0.078], fur, hoof, 32, False)
        props += packet(red, shine)
    elif pose == "cheer":
        for s in (-1, 1):
            arms += limb([(s * 0.25, -0.02, 0.94), (s * 0.45, -0.10, 0.98), (s * 0.60, -0.15, 1.20)], [0.102, 0.090, 0.074], fur, hoof, 33 + s, False)
    else:
        for s in (-1, 1):
            arms += limb([(s * 0.26, -0.02, 0.90), (s * 0.38, -0.22, 0.66), (s * 0.225, -0.47, 0.58)], [0.102, 0.088, 0.074], fur, hoof, 33 + s, False)
        props += packet(red, shine, Vector((0, -0.55, 0.60)), Euler((math.radians(-10), 0, 0)), 1.35)

    # Khăn đỏ và chuông vàng
    wrap = []
    for k, (z, r, thick) in enumerate(((1.165, 0.292, 0.088), (1.105, 0.312, 0.078))):
        ring = []
        for i in range(28):
            a = math.tau * i / 28
            ring.append((r * math.cos(a), 0.0 + r * 0.92 * math.sin(a), z + 0.012 * math.sin(3 * a + k) - 0.03 * (math.sin(a) < 0) * abs(math.sin(a))))
        wrap.append(tube(ring, [thick * (1 + 0.07 * math.sin(5 * i + k)) for i in range(28)], red, 10, cyclic=True))
    def tail(u, v):
        x = 0.21 + 0.10 * u + (v - 0.5) * (0.15 + 0.05 * u)
        return Vector((x, -0.315 - 0.075 * math.sin(u * math.pi * 0.8) + 0.014 * math.sin(v * 13 + u * 3), 1.10 - 0.40 * u - 0.02 * v))
    strip = grid("tail", 22, 14, tail, red)
    modifier(strip, "SOLIDIFY", thickness=0.024, offset=0)
    modifier(strip, "SUBSURF", levels=1, render_levels=2)
    trim = [grid("trim", 4, 14, lambda u, v, b=b: tail(b + u * 0.035, v) + Vector((0, -0.017, 0)), shine) for b in (0.80, 0.88)]
    fringe = [tube([tuple(tail(0.99, i / 13)), tuple(tail(1.0, i / 13) + Vector((0, -0.004, -0.055)))], [0.008, 0.005], shine, 4) for i in range(14)]
    knot = ball((0.17, -0.315, 1.105), (0.085, 0.062, 0.078), (0, 0.3, 0), red)
    bell_parts = [ball((0, -0.385, 0.985), (0.092, 0.088, 0.088), mat=shine)]
    slit = [(0.055 * t, -0.385 - 0.088 * math.sqrt(max(0, 1 - (0.6 * t) ** 2 - 0.12)) - 0.002, 0.952) for t in (-1, -0.5, 0, 0.5, 1)]
    bell_parts.append(tube(slit, 0.0085, dark, 6))
    bell_parts.append(ball((0, -0.466, 0.948), 0.0165, mat=dark, segments=24))
    bpy.ops.mesh.primitive_torus_add(major_radius=0.0885, minor_radius=0.009, location=(0, -0.385, 0.992))
    band = smooth(bpy.context.object)
    band.data.materials.append(shine)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.024, minor_radius=0.009, location=(0, -0.385, 1.082), rotation=(0, math.pi / 2, 0))
    loop = smooth(bpy.context.object)
    loop.data.materials.append(shine)
    bell_parts += [band, loop]

    parts = {
        "body": group("body", [trunk, *legs, *wrap, strip, *trim, *fringe, knot]),
        "arms": group("arms", arms + props),
        "bell": group("bell", bell_parts, (0, -0.385, 1.09)),
        "head": group("head", [head, tuft, beard, nose_mesh, *mouth, *horns], (0, 0, 1.2)),
        "eyes": group("eyes", eyes),
        "lids": group("lids", lids),
        "earL": ears[-1],
        "earR": ears[1],
    }
    return parts


def packet(red, shine, center=Vector((-0.12, -0.47, 0.70)), turn=Euler((math.radians(-14), math.radians(-10), math.radians(-8))), size=1.0):
    items = []
    bpy.ops.mesh.primitive_cube_add(size=1, location=center, rotation=turn)
    card = bpy.context.object
    card.scale = (0.25 * size, 0.022, 0.36 * size)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    modifier(card, "BEVEL", width=0.012, segments=3)
    card.data.materials.append(material("card", "#c10f19", 0.42))
    items.append(card)
    basis = turn.to_matrix()
    spot = lambda x, z: center + basis @ Vector((x * size, -0.0135, z * size))
    items.append(tube([tuple(spot(0.054 * math.cos(a), 0.054 * math.sin(a) - 0.02)) for a in [math.tau * i / 24 for i in range(24)]], 0.006, shine, 6, cyclic=True))
    for i in range(5):
        a = math.tau * i / 5 + math.pi / 2
        items.append(ball(spot(0.022 * math.cos(a), 0.022 * math.sin(a) - 0.02), (0.017, 0.007, 0.017), turn, shine, 20))
    items.append(tube([tuple(spot(-0.118, 0.17)), tuple(spot(0, 0.082)), tuple(spot(0.118, 0.17))], 0.0055, shine, 6, kind="POLY"))
    return items


if __name__ == "__main__":
    out, pose, size, samples = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    layers = sys.argv[5:] or ["all"]
    reset(size, int(size * 1.16), samples, 2.42, (0, 0, 1.16), (-1.1, -8, 1.75))
    world = bpy.context.scene.world.node_tree.nodes["Background"].inputs
    world[0].default_value, world[1].default_value = (1.0, 0.96, 0.90, 1), 0.66
    lights((0, 0, 1.2), 0.46)
    parts = build(pose)
    every = list(parts.values())
    hidden = lambda names: [parts[n] for n in names]
    sets = {
        "all": ["body", "arms", "bell", "head", "eyes", "earL", "earR"],
        "blink": ["body", "arms", "bell", "head", "lids", "earL", "earR"],
        "body": ["body", "arms"],
        "bell": ["bell"],
        "head": ["head", "eyes"],
        "headshut": ["head", "lids"],
        "earL": ["earL"],
        "earR": ["earR"],
    }
    for name in layers:
        wanted = sets[name]
        shut = "lids" in wanted
        for obj in tree(parts["lids"]):
            obj.hide_render = not shut
        for obj in tree(parts["eyes"]):
            obj.hide_render = shut
        # Đầu nghiêng riêng khi hoạt họa, nên vẽ một mình để không in bóng khăn, chuông lên râu
        for part in ("body", "arms", "bell", "earL", "earR"):
            for obj in tree(parts[part]):
                obj.hide_render = name in ("head", "headshut")
        show(hidden(wanted), every)
        render(out / f"{pose}-{name}.png")
        print("rendered", pose, name, flush=True)
