"""Đồ dùng chung khi dựng hình 3D cho thiệp Lắc Lộc (Blender 4.5, gói bpy)."""

import math
import random
from pathlib import Path

import bpy
from mathutils import Euler, Vector

ROOT = Path(__file__).resolve().parents[2] / "frontend" / "public" / "templates" / "luckyGoat"


def reset(width, height, samples=96, fov_ortho=2.6, target=(0, 0, 1.0), camera=(0, -8, 1.6), exposure=0.0):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for kind in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = kind
            prefs.get_devices()
            if any(d.type == kind for d in prefs.devices):
                for d in prefs.devices:
                    d.use = d.type == kind
                scene.cycles.device = "GPU"
                break
        except TypeError:
            continue
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.max_bounces = 6
    scene.render.film_transparent = True
    scene.render.resolution_x, scene.render.resolution_y = width, height
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.exposure = exposure
    world = bpy.data.worlds.new("w")
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (1.0, 0.93, 0.84, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.85
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = fov_ortho
    cam.location = camera
    cam.rotation_euler = (Vector(target) - Vector(camera)).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(cam)
    scene.camera = cam
    return scene


def area(location, target, size, power, color=(1, 1, 1)):
    data = bpy.data.lights.new("area", "AREA")
    data.size, data.energy, data.color = size, power, color
    light = bpy.data.objects.new("area", data)
    light.location = location
    light.rotation_euler = (Vector(target) - Vector(location)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.collection.objects.link(light)
    return light


def lights(target=(0, 0, 1), power=1.0):
    area((-3.2, -4.2, 4.4), target, 2.6, 330 * power, (1, 0.95, 0.88))
    area((3.8, -3.4, 2.2), target, 3.5, 90 * power, (1, 0.86, 0.74))
    area((2.4, 3.6, 4.2), target, 1.8, 420 * power, (1, 0.9, 0.72))
    area((-3.4, 2.6, 2.4), target, 1.8, 180 * power, (1, 0.8, 0.72))


def srgb(value):
    value = value.lstrip("#")
    channels = [int(value[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels) + (1.0,)


def material(name, color, rough=0.5, metal=0.0, sss=0.0, coat=0.0, emit=0.0, sheen=0.0, bump=None):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    shader = nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = srgb(color)
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Subsurface Weight"].default_value = sss
    shader.inputs["Subsurface Radius"].default_value = (0.1, 0.05, 0.03)
    shader.inputs["Coat Weight"].default_value = coat
    shader.inputs["Coat Roughness"].default_value = 0.08
    shader.inputs["Sheen Weight"].default_value = sheen
    if emit:
        shader.inputs["Emission Color"].default_value = srgb(color)
        shader.inputs["Emission Strength"].default_value = emit
    if bump:
        scale, strength = bump
        noise = nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = scale
        noise.inputs["Detail"].default_value = 6
        node = nodes.new("ShaderNodeBump")
        node.inputs["Strength"].default_value = strength
        node.inputs["Distance"].default_value = 0.01
        links.new(noise.outputs["Fac"], node.inputs["Height"])
        links.new(node.outputs["Normal"], shader.inputs["Normal"])
    return mat


gold = lambda name="gold", rough=0.24: material(name, "#e9b44c", rough, 1.0, bump=(9, 0.05))


def link(obj):
    bpy.context.scene.collection.objects.link(obj)
    return obj


def smooth(obj):
    obj.data.polygons.foreach_set("use_smooth", [True] * len(obj.data.polygons))
    obj.data.update()
    return obj


def ball(center, radii, rotation=(0, 0, 0), mat=None, segments=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segments, ring_count=segments // 2, location=center, rotation=rotation)
    obj = bpy.context.object
    obj.scale = radii if isinstance(radii, tuple) else (radii,) * 3
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if mat:
        obj.data.materials.append(mat)
    return smooth(obj)


def tube(points, radii, mat=None, resolution=12, cyclic=False, kind="NURBS"):
    data = bpy.data.curves.new("tube", "CURVE")
    data.dimensions = "3D"
    data.bevel_depth = 1.0
    data.bevel_resolution = resolution
    data.use_fill_caps = True
    data.resolution_u = 16
    spline = data.splines.new(kind)
    spline.points.add(len(points) - 1)
    for i, point in enumerate(points):
        spline.points[i].co = (*point, 1)
        spline.points[i].radius = radii[i] if isinstance(radii, (list, tuple)) else radii
    spline.use_cyclic_u = cyclic
    if kind == "NURBS":
        spline.order_u = min(4, len(points))
        spline.use_endpoint_u = not cyclic
    obj = link(bpy.data.objects.new("tube", data))
    if mat:
        data.materials.append(mat)
    return obj


def mesh(name, verts, faces, mat=None):
    data = bpy.data.meshes.new(name)
    data.from_pydata([tuple(v) for v in verts], [], faces)
    data.update()
    obj = link(bpy.data.objects.new(name, data))
    if mat:
        data.materials.append(mat)
    return smooth(obj)


def grid(name, rows, cols, at, mat=None, wrap=False):
    verts = [at(u / (rows - 1), v / (cols if wrap else cols - 1)) for u in range(rows) for v in range(cols)]
    faces = []
    for u in range(rows - 1):
        for v in range(cols if wrap else cols - 1):
            n = (v + 1) % cols
            faces.append((u * cols + v, u * cols + n, (u + 1) * cols + n, (u + 1) * cols + v))
    return mesh(name, verts, faces, mat)


def modifier(obj, kind, **options):
    mod = obj.modifiers.new(kind.lower(), kind)
    for key, value in options.items():
        setattr(mod, key, value)
    return mod


def to_mesh(obj):
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.convert(target="MESH")
    return bpy.context.object


def fuse(objects, voxel=0.018, rounds=12):
    """Hòa các khối thành một thân liền rồi làm mượt."""
    for obj in objects:
        if obj.type != "MESH":
            to_mesh(obj)
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.join()
    body = bpy.context.object
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    modifier(body, "REMESH", mode="VOXEL", voxel_size=voxel)
    modifier(body, "SMOOTH", factor=0.5, iterations=rounds)
    return smooth(to_mesh(body))


def group(name, objects, pivot=(0, 0, 0)):
    empty = link(bpy.data.objects.new(name, None))
    empty.location = pivot
    bpy.context.view_layer.update()
    for obj in objects:
        world = obj.matrix_world.copy()
        obj.parent = empty
        obj.matrix_parent_inverse = empty.matrix_world.inverted()
        obj.matrix_world = world
    return empty


def tree(obj):
    yield obj
    for child in obj.children:
        yield from tree(child)


def show(roots, everything):
    """Chỉ hiện các nhóm được chọn trước ống kính; phần khác vẫn đổ bóng lên chúng."""
    seen = {o for root in roots for o in tree(root)}
    for root in everything:
        for obj in tree(root):
            if obj.type != "EMPTY":
                obj.visible_camera = obj in seen


def render(path):
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    bpy.context.scene.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)
