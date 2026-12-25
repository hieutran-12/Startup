"""Đồ dùng chung của bộ hình Valentine; dựng trên bộ công cụ của thiệp Tết (scripts/tetArt)."""

import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tetArt"))

import bpy  # noqa: E402
from mathutils import Euler, Vector  # noqa: E402

from props import rounded, shift, slab  # noqa: E402
from studio import area, ball, fuse, grid, group, link, material, mesh, modifier, render, reset, show, smooth, srgb, to_mesh, tree, tube  # noqa: E402,F401

ROSE, BURGUNDY, PINK, BLUSH, CREAM, CHAMPAGNE = "#c4224f", "#762b43", "#f27aa0", "#f8c3d2", "#fff1e6", "#f0d39a"


def rosy(width, height, samples, scale, target=(0, 0, 0), camera=(0, -8, 0), power=1.0, ambient=0.9):
    """Phòng chụp hồng: trần trắng, sàn hồng, một dải tối mảnh để đồ bóng có viền sắc."""
    scene = reset(width, height, samples, scale, target, camera)
    world = scene.world.node_tree
    nodes, links = world.nodes, world.links
    coord, ramp, split, wave = nodes.new("ShaderNodeTexCoord"), nodes.new("ShaderNodeValToRGB"), nodes.new("ShaderNodeSeparateXYZ"), nodes.new("ShaderNodeMath")
    wave.operation = "MULTIPLY_ADD"
    wave.inputs[1].default_value, wave.inputs[2].default_value = 0.5, 0.5
    ramp.color_ramp.elements[0].color = (0.62, 0.22, 0.28, 1)
    ramp.color_ramp.elements[1].color = (1, 0.97, 0.95, 1)
    for at, tone in ((0.42, (0.86, 0.50, 0.54, 1)), (0.60, (1.0, 0.86, 0.85, 1)), (0.74, (0.80, 0.58, 0.60, 1))):
        ramp.color_ramp.elements.new(at).color = tone
    links.new(coord.outputs["Generated"], split.inputs[0])
    links.new(split.outputs["Z"], wave.inputs[0])
    links.new(wave.outputs[0], ramp.inputs[0])
    links.new(ramp.outputs[0], nodes["Background"].inputs[0])
    nodes["Background"].inputs[1].default_value = ambient
    size = scale / 2.4
    near = lambda x, y, z: tuple(t + p * size for t, p in zip(target, (x, y, z)))
    area(near(-2.4, -3.4, 3.2), target, 1.7 * size, 210 * power * size * size, (1, 0.98, 0.96))
    area(near(3.2, -2.8, 0.8), target, 2.4 * size, 70 * power * size * size, (1, 0.86, 0.88))
    area(near(1.6, 2.8, 3.0), target, 1.6 * size, 200 * power * size * size, (1, 0.88, 0.86))
    return scene


def gloss(color, name="gloss", rough=0.16, sss=0.12):
    return material(name, color, rough, 0.0, sss=sss, coat=1.0)


def satin(color, name="satin"):
    return material(name, color, 0.42, 0.0, sss=0.1, sheen=0.5, bump=(60, 0.08))


def golden(name="gold", rough=0.2):
    return material(name, CHAMPAGNE, rough, 1.0)


def plump(steps):
    """Đường bao tim béo tròn: vuốt mượt để mũi và khe không nhọn gắt."""
    raw = []
    for i in range(720):
        a = math.tau * i / 720
        raw.append((0.5 * math.sin(a) ** 3, (12.2 * math.cos(a) - 5 * math.cos(2 * a) - 1.8 * math.cos(3 * a) - 0.8 * math.cos(4 * a)) / 31 + 0.04))
    lengths = [0.0]
    for i in range(720):
        lengths.append(lengths[-1] + math.dist(raw[i], raw[(i + 1) % 720]))
    even, k = [], 0
    for i in range(steps * 4):
        want = lengths[-1] * i / (steps * 4)
        while lengths[k + 1] < want:
            k += 1
        t = (want - lengths[k]) / max(1e-9, lengths[k + 1] - lengths[k])
        p, q = raw[k], raw[(k + 1) % 720]
        even.append((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t))
    n, reach = len(even), int(steps * 4 * 0.022)
    weights = [math.exp(-2.2 * (d / reach) ** 2) for d in range(-reach, reach + 1)]
    out = []
    for i in range(0, n, 4):
        spots = [even[(i + d) % n] for d in range(-reach, reach + 1)]
        out.append(tuple(sum(w * p[c] for w, p in zip(weights, spots)) / sum(weights) for c in (0, 1)))
    return out


def heart(at=(0, 0, 0), size=1.0, mat=None, turn=(0, 0, 0), fat=1.0, detail=0.0):
    """Tim phồng như bong bóng, rộng chừng 1 đơn vị."""
    cols, rows = 144, 26
    line = plump(cols)
    deep, middle = 0.27 * fat, (0.0, -0.02)

    def side(way):
        def f(u, v):
            x, z = line[int(round(v * cols)) % cols]
            r = math.sin(u * math.pi / 2)
            y = deep * math.cos(u * math.pi / 2) ** 0.92
            return (middle[0] + (x - middle[0]) * r, way * y, middle[1] + (z - middle[1]) * r)
        return f

    front, back = grid("heart", rows, cols, side(-1), mat, wrap=True), grid("heart", rows, cols, side(1), mat, wrap=True)
    bpy.ops.object.select_all(action="DESELECT")
    front.select_set(True)
    back.select_set(True)
    bpy.context.view_layer.objects.active = front
    bpy.ops.object.join()
    obj = bpy.context.object
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=0.0012)
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    modifier(obj, "SMOOTH", factor=0.5, iterations=6)
    smooth(obj)
    obj.scale = (size,) * 3
    obj.location, obj.rotation_euler = at, turn
    bpy.context.view_layer.update()
    return obj


def heart_line(size=1.0, steps=72):
    """Đường bao trái tim phẳng (x, z), rộng chừng 1 đơn vị."""
    out = []
    for i in range(steps):
        a = math.tau * i / steps
        out.append((size * 0.5 * math.sin(a) ** 3 * 1.0, size * (13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)) / 33 + size * 0.05))
    return out


def rose(at=(0, 0, 0), size=0.3, color=None, turn=(0, 0, 0), stem=None, seed=1, petals=17):
    """Hoa hồng mở về phía -Y: cánh xếp theo góc vàng, càng ra ngoài càng ngả và cuộn mép."""
    rng = random.Random(seed)
    red = color or material("rose", "#c8204c", 0.5, sss=0.25, sheen=0.35)
    parts = []
    for i in range(petals):
        t = (i + 0.4) / petals
        spin = i * 2.39996 + rng.uniform(-0.12, 0.12)
        span = 2.5 - 0.95 * t
        reach, tall = 0.10 + 0.92 * t ** 0.9, 0.92 - 0.42 * t ** 1.5

        def leaf(u, v, spin=spin, span=span, reach=reach, tall=tall, t=t):
            s = v * 2 - 1
            a = spin + s * span / 2 * (0.42 + 0.58 * math.sin(min(1, u * 1.25) * math.pi / 2))
            belly = math.sin(u * math.pi * 0.62) ** 0.9
            curl = 0.26 * t * max(0, u - 0.72) / 0.28
            r = reach * (belly + curl) + 0.03
            z = tall * (u ** 0.85) * (1 - 0.18 * s * s) - 0.22 * t * max(0, u - 0.78) / 0.22 - 0.2 * t
            r *= 1 + 0.025 * math.sin(5 * a + i)
            return (r * math.cos(a) * size, -z * size, r * math.sin(a) * size)

        petal = grid("petal", 14, 15, leaf, red)
        modifier(petal, "SOLIDIFY", thickness=0.018 * size, offset=0)
        modifier(petal, "SUBSURF", levels=0, render_levels=1)
        parts.append(petal)
    green = material("leaf", "#4f7a4a", 0.5, sss=0.1, coat=0.15)
    for i in range(5):
        a = math.tau * i / 5

        def sepal(u, v, a=a):
            w = 0.2 * math.sin(math.pi * u ** 0.6) * (v * 2 - 1)
            r = 0.15 + 0.85 * u
            return ((r * math.cos(a) - w * math.sin(a)) * size, (0.26 + 0.1 * math.sin(u * 3)) * size, (r * math.sin(a) + w * math.cos(a)) * size)

        parts.append(grid("sepal", 10, 7, sepal, green))
    if stem:
        parts.append(tube(stem, 0.05 * size * 1.4, green, 8))
    return shift(parts, at, turn)


def leaf(at, long, wide, turn, color="#55804e"):
    green = material("leaf", color, 0.45, sss=0.1, coat=0.2)

    def f(u, v):
        s = v * 2 - 1
        w = wide * math.sin(math.pi * u ** 0.75) ** 0.8
        return (s * w, -0.12 * long * math.sin(u * 2.6) + 0.35 * abs(s) * w * -0.6, u * long)

    obj = grid("leaf", 16, 9, f, green)
    modifier(obj, "SOLIDIFY", thickness=0.012 * long, offset=0)
    modifier(obj, "SUBSURF", levels=0, render_levels=1)
    return shift([obj], at, turn)


def bow(at, size, mat, charm=None, turn=(0, 0, 0)):
    parts = []
    for s in (-1, 1):
        def loop(u, v, s=s):
            a = math.tau * v
            open_ = math.sin(math.pi * min(1, u * 0.95 + 0.03) ** 1.25) ** 0.62
            x = 0.05 + 0.60 * u * (1 - 0.06 * abs(math.sin(a)))
            return (s * x, 0.13 * open_ * math.cos(a) - 0.05 * math.sin(u * 3), (0.44 * open_ * (0.30 + 0.70 * u)) * math.sin(a) + 0.02 * math.sin(5 * a + 8 * u) * open_)

        wing = grid("loop", 26, 40, loop, mat, wrap=True)
        modifier(wing, "SUBSURF", levels=0, render_levels=1)
        parts.append(wing)

        def tail(u, v, s=s):
            w = (v - 0.5) * (0.16 + 0.10 * u)
            notch = -0.10 * (1 - abs(v * 2 - 1)) * u ** 6
            return (s * (0.04 + 0.30 * u) + w * 0.9, -0.05 - 0.06 * math.sin(u * 5), -0.06 - 0.56 * u - notch + w * s * 0.35)

        strip = grid("tail", 20, 11, tail, mat)
        modifier(strip, "SOLIDIFY", thickness=0.02, offset=0)
        parts.append(strip)
    parts.append(ball((0, -0.08, 0), (0.115, 0.11, 0.125), mat=mat))
    if charm:
        parts.append(heart((0, -0.20, 0), 0.17, charm, detail=0.03))
    return shift(parts, at, turn, size)
