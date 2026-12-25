"""Vẽ toàn bộ hình gốc cho bảy mẫu thiệp sinh nhật dựng theo video tham khảo.

    python scripts/birthdayArt/make_art.py

Kết quả nằm trong frontend/public/templates/party/. Mọi thứ được tính bằng mã (hạt giống cố định),
hoa trên nền thiệp xanh và ảnh hoa hồng in chấm lấy từ tranh Redouté (công cộng) đã có trong dự án.
"""

import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2] / "frontend" / "public" / "templates"
OUT = ROOT / "party"


def save(image, name, quality=84):
    image.save(OUT / name, "WEBP", quality=quality, method=6)
    print(name, image.size, (OUT / name).stat().st_size // 1024, "KB")


def rgba(array):
    return Image.fromarray(np.clip(array, 0, 255).astype(np.uint8), "RGBA")


def disc_grid(size):
    axis = (np.arange(size) + 0.5) / size * 2 - 1
    return np.meshgrid(axis, axis)


def mirrorball(size=640, seed=7):
    """Cầu gương: chia mặt cầu thành ô theo vĩ độ/kinh độ, mỗi ô một độ sáng."""
    rng = np.random.default_rng(seed)
    x, y = disc_grid(size)
    r = np.hypot(x, y) / 0.965
    inside = r < 1
    nx, ny = x / 0.965, y / 0.965
    nz = np.sqrt(np.clip(1 - r * r, 0, 1))
    tilt = 0.32
    ty = ny * math.cos(tilt) + nz * math.sin(tilt)
    tz = -ny * math.sin(tilt) + nz * math.cos(tilt)
    lat = np.arcsin(np.clip(ty, -1, 1))
    lon = np.arctan2(nx, tz)
    rows, cols = 26, 52
    fi = (lat / math.pi + 0.5) * rows
    band = np.clip(fi.astype(int), 0, rows - 1)
    fj = (lon / (2 * math.pi) + 0.5) * cols
    cell = np.clip(fj.astype(int), 0, cols - 1)
    tone = rng.random((rows, cols))
    tone = 0.18 + 0.82 * tone**1.35
    light = np.clip(nx * -0.45 + ny * -0.55 + nz * 0.7, 0, 1)
    value = tone[band, cell] * (0.55 + 0.75 * light) * 232
    sparkle = rng.random((rows, cols)) > 0.93
    value = np.where(sparkle[band, cell], value * 1.75 + 40, value)
    gap = (np.minimum(fi % 1, 1 - fi % 1) < 0.07) | (np.minimum(fj % 1, 1 - fj % 1) < 0.07)
    value = np.where(gap, value * 0.35, value)
    value += 110 * np.exp(-(((nx + 0.42) ** 2 + (ny + 0.46) ** 2) / 0.02))
    value *= 0.35 + 0.65 * np.clip(nz * 2.2, 0, 1)
    alpha = np.clip((1 - r) * size / 2.2, 0, 1) * 255 * inside
    return rgba(np.dstack([value * 0.98, value * 0.99, value * 1.02, alpha]))


def star_glint(image, spots):
    draw = ImageDraw.Draw(image)
    for x, y, long in spots:
        for dx, dy in ((long, 0), (0, long)):
            draw.line([(x - dx, y - dy), (x + dx, y + dy)], fill=(255, 255, 255, 220), width=2)
        draw.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(255, 255, 255, 255))
    return image


def heart_field(x, y):
    """Trường ngầm của trái tim: âm ở trong, dương ở ngoài."""
    y = -y * 1.16 + 0.12
    x = x * 1.18
    return (x * x + y * y - 1) ** 3 - x * x * y * y * y


def glossy_heart(size=512):
    x, y = disc_grid(size)
    x, y = x * 1.06, y * 1.06
    mask = (heart_field(x, y) <= 0).astype(np.float32)
    big = Image.fromarray((mask * 255).astype(np.uint8))
    # Độ phồng lấy từ mặt nạ làm mờ nhiều tầng, rồi suy pháp tuyến để đổ bóng
    height = sum(np.array(big.filter(ImageFilter.GaussianBlur(size * s)), np.float32) / 255 * w for s, w in ((0.02, 0.2), (0.055, 0.35), (0.11, 0.45)))
    height = height * mask
    gy, gx = np.gradient(height * size * 0.2)
    norm = np.sqrt(gx * gx + gy * gy + 1)
    nx, ny, nz = -gx / norm, -gy / norm, 1 / norm
    lx, ly, lz = -0.45, -0.6, 0.66
    diffuse = np.clip(nx * lx + ny * ly + nz * lz, 0, 1)
    rim = (1 - nz) ** 1.6
    hx, hy, hz = lx, ly, lz + 1
    hn = math.sqrt(hx * hx + hy * hy + hz * hz)
    spec = np.clip((nx * hx + ny * hy + nz * hz) / hn, 0, 1) ** 38
    base = np.array([238, 70, 140], np.float32)
    deep = np.array([168, 22, 92], np.float32)
    colour = deep + (base - deep) * diffuse[..., None] ** 0.8
    colour += rim[..., None] * np.array([120, 90, 120])
    colour += spec[..., None] * 255
    # Vệt phản chiếu cong ở thùy trái
    streak = np.exp(-(((x + 0.46) / 0.2) ** 2 + ((y + 0.42 + 0.5 * (x + 0.46)) / 0.075) ** 2))
    colour += streak[..., None] * np.array([230, 190, 215])
    low = np.exp(-(((x - 0.1) / 0.5) ** 2 + ((y - 0.55) / 0.2) ** 2))
    colour += low[..., None] * np.array([90, 30, 70])
    alpha = np.array(big.filter(ImageFilter.GaussianBlur(1.1)), np.float32)
    return rgba(np.dstack([colour, alpha]))


def heart_points(cx, cy, scale, count=160):
    pts = []
    for i in range(count):
        t = i / count * 2 * math.pi
        px = 16 * math.sin(t) ** 3
        py = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append((cx + px * scale, cy - py * scale))
    return pts


def ribbon_heart(size=384):
    """Hai tim viền lồng nhau kèm dải ruy băng, như hạt nhỏ trong quả cầu tim."""
    big = size * 3
    layer = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    main = heart_points(big * 0.45, big * 0.46, big * 0.021)
    side = heart_points(big * 0.74, big * 0.34, big * 0.0085)
    for pts, width in ((main, big // 17), (side, big // 34)):
        draw.line(pts + [pts[0]], fill=(245, 96, 160, 255), width=width, joint="curve")
        draw.line(pts + [pts[0]], fill=(255, 196, 222, 255), width=width // 4, joint="curve")
    for sign in (-1, 1):
        tail = [(big * 0.45 + sign * big * (0.02 + 0.17 * t), big * (0.76 + 0.16 * t) + math.sin(t * 7) * big * 0.025) for t in (i / 30 for i in range(31))]
        draw.line(tail, fill=(245, 96, 160, 255), width=big // 40, joint="curve")
    glow = layer.filter(ImageFilter.GaussianBlur(big // 60))
    return Image.alpha_composite(glow, layer).resize((size, size), Image.LANCZOS)


def halftone(gray, alpha, ink, cell=6, paper=None):
    """Đổi ảnh xám thành lưới chấm in."""
    scale = 3
    w, h = gray.size
    out = Image.new("L", (w * scale, h * scale), 0)
    draw = ImageDraw.Draw(out)
    data = np.array(gray, np.float32) / 255
    for row, y in enumerate(range(0, h, cell)):
        shift = cell // 2 if row % 2 else 0
        for x in range(-shift, w, cell):
            patch = data[y : y + cell, max(0, x) : x + cell]
            if not patch.size:
                continue
            radius = cell * 0.74 * math.sqrt(max(0.0, 1 - float(patch.mean()))) * scale
            if radius > 0.4:
                cx, cy = (x + cell / 2) * scale, (y + cell / 2) * scale
                draw.ellipse([cx - radius, cy - radius, cx + radius, cy + radius], fill=255)
    dots = np.array(out.resize((w, h), Image.LANCZOS), np.float32) / 255
    paper = np.array(paper or (244, 240, 236), np.float32)
    colour = paper + (np.array(ink, np.float32) - paper) * dots[..., None]
    return rgba(np.dstack([colour, np.array(alpha, np.float32)]))


def building():
    """Mặt tiền tân cổ điển in chấm đen trắng, cắt dán kiểu tạp chí."""
    w, h = 560, 620
    g = Image.new("L", (w, h), 0)
    a = Image.new("L", (w, h), 0)
    dg, da = ImageDraw.Draw(g), ImageDraw.Draw(a)

    def box(rect, tone):
        dg.rectangle(rect, fill=tone)
        da.rectangle(rect, fill=255)

    def poly(points, tone):
        dg.polygon(points, fill=tone)
        da.polygon(points, fill=255)

    box([70, 190, 490, 590], 214)
    poly([(48, 190), (280, 70), (512, 190)], 188)
    poly([(108, 174), (280, 92), (452, 174)], 226)
    dg.ellipse([252, 118, 308, 160], fill=140, outline=90, width=5)
    for y, tone in ((190, 120), (206, 236), (380, 130), (396, 232), (566, 120)):
        box([56, y, 504, y + 14], tone)
    for x in range(64, 500, 20):
        dg.rectangle([x, 222, x + 9, 230], fill=150)
    for floor in (244, 424):
        for col, x in enumerate(range(96, 448, 92)):
            if floor == 424 and col in (1, 2):
                continue
            dg.rectangle([x - 8, floor - 14, x + 68, floor - 2], fill=130)
            dg.rectangle([x, floor, x + 60, floor + 108], fill=70)
            for k in (20, 40):
                dg.line([(x + k, floor), (x + k, floor + 108)], fill=200, width=4)
            for k in (36, 72):
                dg.line([(x, floor + k), (x + 60, floor + k)], fill=200, width=4)
            dg.rectangle([x - 6, floor + 108, x + 66, floor + 120], fill=160)
    dg.pieslice([196, 398, 364, 500], 180, 360, fill=120)
    box([196, 448, 364, 566], 96)
    dg.pieslice([212, 416, 348, 486], 180, 360, fill=60)
    dg.rectangle([212, 450, 348, 566], fill=60)
    dg.line([(280, 416), (280, 566)], fill=190, width=5)
    for x in (178, 372):
        box([x, 402, x + 14, 566], 236)
    box([34, 590, 526, 606], 180)
    noise = np.random.default_rng(3).normal(0, 16, (h, w))
    g = Image.fromarray(np.clip(np.array(g) + noise, 0, 255).astype(np.uint8))
    return halftone(g, a, (20, 12, 14), cell=4, paper=(250, 247, 244))


def burst(size=640, seed=11):
    rng = random.Random(seed)
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    c = size / 2
    pts = []
    spikes = 17
    for i in range(spikes * 2):
        a = i / (spikes * 2) * 2 * math.pi
        radius = c * (rng.uniform(0.86, 0.99) if i % 2 == 0 else rng.uniform(0.5, 0.66))
        pts.append((c + radius * math.cos(a), c + radius * math.sin(a)))
    draw.polygon(pts, fill=(14, 4, 6, 255))
    return layer


def camera():
    w, h = 460, 330
    g = Image.new("L", (w, h), 0)
    a = Image.new("L", (w, h), 0)
    dg, da = ImageDraw.Draw(g), ImageDraw.Draw(a)

    def box(rect, tone, radius=14):
        dg.rounded_rectangle(rect, radius, fill=tone)
        da.rounded_rectangle(rect, radius, fill=255)

    box([150, 24, 300, 90], 160)
    box([48, 46, 110, 80], 90, 6)
    box([342, 42, 400, 80], 120, 6)
    box([20, 74, 440, 304], 112, 26)
    box([20, 74, 440, 126], 208, 20)
    box([182, 40, 268, 70], 60, 6)
    for radius, tone in ((104, 228), (88, 60), (68, 150), (52, 36), (30, 80), (14, 24)):
        dg.ellipse([230 - radius, 196 - radius, 230 + radius, 196 + radius], fill=tone)
        da.ellipse([230 - radius, 196 - radius, 230 + radius, 196 + radius], fill=255)
    dg.ellipse([196, 158, 222, 180], fill=250)
    box([360, 96, 414, 118], 40, 5)
    box([46, 96, 120, 114], 80, 4)
    noise = np.random.default_rng(5).normal(0, 22, (h, w))
    g = Image.fromarray(np.clip(np.array(g) + noise, 0, 255).astype(np.uint8))
    return halftone(g, a, (112, 8, 22), cell=5)


def rose_print():
    rose = Image.open(ROOT / "birthdayLove" / "bloom.webp").convert("RGBA").resize((450, 372), Image.LANCZOS)
    gray = rose.convert("L").point(lambda v: max(0, min(255, int((v - 150) * 2.1 + 120))))
    return halftone(gray, rose.getchannel("A"), (108, 6, 24), cell=4)


def flower_head(seed, size=300):
    """Một bông hoa nhìn thẳng kiểu màu nước: nhiều lớp cánh chồng mờ."""
    rng = random.Random(seed)
    kinds = [
        ((214, 84, 92), (248, 168, 158), 3, 9, 0.5),
        ((232, 120, 108), (252, 200, 180), 4, 11, 0.42),
        ((226, 150, 46), (252, 214, 92), 2, 18, 0.2),
        ((214, 196, 178), (255, 252, 244), 2, 16, 0.2),
        ((112, 98, 176), (178, 168, 222), 3, 8, 0.46),
        ((188, 62, 128), (236, 142, 184), 3, 12, 0.34),
        ((222, 138, 88), (248, 214, 170), 5, 9, 0.5),
        ((198, 58, 66), (236, 126, 108), 5, 7, 0.62),
    ]
    dark, light, rings, petals, fat = kinds[seed % len(kinds)]
    big = size * 2
    layer = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    c = big / 2
    for ring in range(rings):
        reach = c * 0.96 * (1 - ring / (rings + 0.8))
        offset = rng.random() * 6.3
        for p in range(petals):
            angle = offset + p / petals * 2 * math.pi + rng.uniform(-0.1, 0.1)
            length = reach * rng.uniform(0.84, 1.04)
            width = reach * fat * rng.uniform(0.8, 1.15)
            outline = []
            for i in range(25):
                t = i / 24
                side = math.sin(math.pi * min(1, t * 0.94 + 0.03)) ** 0.7 * width * (0.65 + 0.5 * t)
                outline.append((t * length, side))
            path = outline + [(u, -v) for u, v in reversed(outline)]
            ca, sa = math.cos(angle), math.sin(angle)
            points = [(c + u * ca - v * sa, c + u * sa + v * ca) for u, v in path]
            mix = min(1, ring / max(1, rings - 1) * 0.5 + rng.random() * 0.5)
            fill = tuple(int(light[k] + (dark[k] - light[k]) * mix) for k in range(3))
            petal = Image.new("RGBA", (big, big), (0, 0, 0, 0))
            draw = ImageDraw.Draw(petal)
            draw.polygon(points, fill=fill + (232,))
            draw.line(points + [points[0]], fill=tuple(int(v * 0.78) for v in fill) + (170,), width=3)
            for vein in (-0.35, 0, 0.35):
                end = (c + length * 0.72 * math.cos(angle + vein * fat * 0.7), c + length * 0.72 * math.sin(angle + vein * fat * 0.7))
                draw.line([(c, c), end], fill=tuple(int(v * 0.8) for v in fill) + (90,), width=2)
            layer = Image.alpha_composite(layer, petal.filter(ImageFilter.GaussianBlur(1.2)))
    draw = ImageDraw.Draw(layer)
    core = c * (0.17 if rings < 4 else 0.08)
    draw.ellipse([c - core, c - core, c + core, c + core], fill=(92, 58, 40, 235) if seed % len(kinds) == 2 else (222, 168, 62, 235))
    for _ in range(90):
        a, r = rng.random() * 6.3, core * math.sqrt(rng.random()) * 1.15
        x, y = c + r * math.cos(a), c + r * math.sin(a)
        draw.ellipse([x - 3, y - 3, x + 3, y + 3], fill=rng.choice([(255, 220, 110, 255), (150, 90, 30, 255), (250, 240, 190, 255)]))
    grain = np.random.default_rng(seed).normal(0, 9, (big, big, 1))
    data = np.array(layer, np.float32)
    data[..., :3] += grain
    return rgba(data).resize((size, size), Image.LANCZOS)


def fractal(size, seed, octaves=5):
    rng = np.random.default_rng(seed)
    total = np.zeros((size, size), np.float32)
    for o in range(octaves):
        n = 4 * 2**o
        tile = Image.fromarray((rng.random((n, n)) * 255).astype(np.uint8)).resize((size, size), Image.BICUBIC)
        total += np.array(tile, np.float32) / 255 * 0.5**o
    return total / total.max()


def moss():
    """Nền vải xanh rêu có bóng cành lá mờ."""
    size = 1100
    rng = np.random.default_rng(21)
    base = np.array([108, 117, 80], np.float32)
    field = base + (fractal(size, 4) - 0.55)[..., None] * 34
    weave = np.array(Image.fromarray((rng.random((size, 160)) * 255).astype(np.uint8)).resize((size, size), Image.BILINEAR), np.float32) / 255 - 0.5
    cross = np.array(Image.fromarray((rng.random((160, size)) * 255).astype(np.uint8)).resize((size, size), Image.BILINEAR), np.float32) / 255 - 0.5
    field += (weave * 16 + cross * 8)[..., None]
    image = Image.fromarray(np.clip(field, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    shade = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(shade)
    prng = random.Random(8)

    def leaf(x, y, angle, length):
        width = length * 0.24
        pts = []
        for side in (1, -1):
            seq = range(13) if side == 1 else range(12, -1, -1)
            for i in seq:
                t = i / 12
                u, v = t * length, side * math.sin(math.pi * t) * width
                pts.append((x + u * math.cos(angle) - v * math.sin(angle), y + u * math.sin(angle) + v * math.cos(angle)))
        draw.polygon(pts, fill=prng.randint(34, 70))

    for _ in range(26):
        x, y, angle = prng.uniform(-100, size), prng.uniform(-100, size), prng.uniform(0, 6.3)
        for step in range(prng.randint(7, 13)):
            angle += prng.uniform(-0.22, 0.22)
            nx, ny = x + 34 * math.cos(angle), y + 34 * math.sin(angle)
            draw.line([(x, y), (nx, ny)], fill=60, width=3)
            x, y = nx, ny
            leaf(x, y, angle + (1 if step % 2 else -1) * prng.uniform(0.6, 1.2), prng.uniform(36, 78))
    shade = shade.filter(ImageFilter.GaussianBlur(2.2))
    light = Image.new("RGBA", (size, size), (188, 196, 156, 0))
    light.putalpha(shade)
    return Image.alpha_composite(image, light).convert("RGB")


def floral_paper():
    """Giấy phong bì trắng ngà in hoa rất nhạt."""
    size = 900
    base = np.array([244, 241, 232], np.float32) + (fractal(size, 9, 6) - 0.6)[..., None] * 14
    image = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    prng = random.Random(4)
    for i in range(34):
        head = flower_head([3, 1, 6, 3][i % 4] + 8 * i, prng.randint(130, 250))
        head = head.rotate(prng.uniform(0, 360), resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
        faded = head.copy()
        faded.putalpha(head.getchannel("A").point(lambda v: v * prng.randint(30, 62) // 255))
        image.alpha_composite(faded, (prng.randint(-60, size - 120), prng.randint(-60, size - 120)))
    return image.convert("RGB")


def bokeh(size, colours, seed, count=60):
    rng = random.Random(seed)
    base = Image.new("RGB", size, colours[0])
    top = Image.new("RGB", size, colours[1])
    ramp = Image.linear_gradient("L").resize(size)
    image = Image.composite(top, base, ramp).convert("RGBA")
    for _ in range(count):
        r = rng.randint(8, 52)
        x, y = rng.randint(-20, size[0]), rng.randint(-20, size[1])
        dot = Image.new("RGBA", size, (0, 0, 0, 0))
        ImageDraw.Draw(dot).ellipse([x, y, x + r, y + r], fill=rng.choice(colours[2:]) + (rng.randint(40, 130),))
        image = Image.alpha_composite(image, dot.filter(ImageFilter.GaussianBlur(rng.randint(2, 9))))
    return image


def candle(draw, x, top, height, colour):
    draw.rounded_rectangle([x - 6, top, x + 6, top + height], 4, fill=colour)
    for k in range(3):
        draw.line([(x - 6, top + 14 + k * 20), (x + 6, top + 6 + k * 20)], fill=(255, 255, 255, 190), width=4)


def flame(image, x, y, scale=1.0):
    glow = Image.new("RGBA", image.size, (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse([x - 46 * scale, y - 46 * scale, x + 46 * scale, y + 46 * scale], fill=(255, 176, 70, 120))
    image.alpha_composite(glow.filter(ImageFilter.GaussianBlur(20 * scale)))
    fire = Image.new("RGBA", image.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(fire)
    draw.polygon([(x, y - 26 * scale), (x + 9 * scale, y - 2 * scale), (x, y + 9 * scale), (x - 9 * scale, y - 2 * scale)], fill=(255, 190, 60, 255))
    draw.ellipse([x - 4 * scale, y - 6 * scale, x + 4 * scale, y + 7 * scale], fill=(255, 246, 206, 255))
    image.alpha_composite(fire.filter(ImageFilter.GaussianBlur(1.4)))


def memory(index):
    """Ảnh tĩnh vật thay chỗ khi thiệp chưa có ảnh của người dùng."""
    size = (600, 720)
    palettes = [
        [(52, 20, 34), (148, 70, 74), (255, 196, 120), (255, 140, 150), (255, 232, 190)],
        [(34, 40, 66), (112, 100, 140), (190, 210, 255), (255, 200, 220), (255, 240, 200)],
        [(238, 214, 200), (188, 130, 122), (255, 255, 255), (255, 214, 190), (250, 180, 170)],
        [(30, 46, 40), (128, 122, 84), (230, 240, 180), (255, 214, 140), (200, 230, 210)],
    ]
    image = bokeh(size, palettes[index], 30 + index)
    draw = ImageDraw.Draw(image)
    if index == 0:
        draw.ellipse([90, 560, 510, 640], fill=(226, 208, 196))
        draw.rectangle([140, 410, 460, 592], fill=(250, 234, 226))
        draw.ellipse([140, 560, 460, 624], fill=(250, 234, 226))
        draw.ellipse([140, 378, 460, 442], fill=(255, 246, 240))
        for x in range(150, 452, 40):
            draw.pieslice([x, 392, x + 40, 470 + (x % 3) * 12], 0, 180, fill=(196, 62, 82))
        draw.rectangle([140, 410, 460, 430], fill=(196, 62, 82))
        for i, x in enumerate((210, 255, 300, 345, 390)):
            candle(draw, x, 292 + (i % 2) * 14, 108, [(255, 216, 130), (150, 190, 255)][i % 2])
            flame(image, x, 280 + (i % 2) * 14)
    elif index == 1:
        for i, (cx, cy, colour) in enumerate([(210, 250, (232, 110, 142)), (372, 214, (116, 150, 232)), (312, 330, (246, 190, 90))]):
            draw.line([(cx, cy + 90), (300, 640)], fill=(230, 230, 236), width=3)
            draw.ellipse([cx - 78, cy - 98, cx + 78, cy + 92], fill=colour)
            draw.ellipse([cx - 48, cy - 70, cx - 14, cy - 20], fill=(255, 255, 255, 120))
            draw.polygon([(cx - 12, cy + 100), (cx + 12, cy + 100), (cx, cy + 86)], fill=colour)
    elif index == 2:
        bunch = Image.open(ROOT / "birthdayMother" / "roses.webp").convert("RGBA").resize((470, 542), Image.LANCZOS)
        image.alpha_composite(bunch, (70, 90))
        draw = ImageDraw.Draw(image)
        draw.polygon([(150, 470), (470, 470), (340, 700), (282, 700)], fill=(214, 176, 140))
        draw.polygon([(150, 470), (312, 540), (312, 700), (282, 700)], fill=(232, 200, 166))
        draw.ellipse([270, 540, 356, 580], fill=(178, 40, 62))
    else:
        draw.rounded_rectangle([160, 340, 440, 610], 16, fill=(186, 62, 70))
        draw.rounded_rectangle([140, 290, 460, 366], 16, fill=(208, 80, 86))
        draw.rectangle([272, 290, 328, 610], fill=(244, 214, 150))
        for sign in (-1, 1):
            draw.ellipse([300 + sign * 4 - (100 if sign < 0 else 0), 220, 300 + sign * 4 + (100 if sign > 0 else 0), 296], outline=(244, 214, 150), width=22)
        rng = random.Random(2)
        for _ in range(70):
            x, y = rng.randint(30, 570), rng.randint(40, 660)
            draw.rectangle([x, y, x + rng.randint(5, 16), y + rng.randint(3, 7)], fill=rng.choice([(255, 220, 130), (255, 150, 160), (240, 240, 255)]))
    noise = np.random.default_rng(index).normal(0, 6, (size[1], size[0], 1))
    data = np.array(image.convert("RGB"), np.float32) + noise
    return Image.fromarray(np.clip(data, 0, 255).astype(np.uint8), "RGB")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    save(star_glint(mirrorball(), [(208, 190, 46), (420, 420, 26)]), "disco.webp")
    pair = Image.new("RGBA", (420, 420), (0, 0, 0, 0))
    stems = ImageDraw.Draw(pair)
    stems.arc([130, 40, 330, 360], 180, 268, fill=(196, 196, 204, 255), width=7)
    stems.arc([230, 40, 380, 430], 196, 262, fill=(196, 196, 204, 255), width=7)
    pair.alpha_composite(mirrorball(196, 3), (42, 186))
    pair.alpha_composite(mirrorball(172, 9), (206, 232))
    save(pair, "disco-pair.webp")
    save(glossy_heart(), "heart.webp", 90)
    save(ribbon_heart(), "heart-ring.webp", 90)
    collage = Image.new("RGBA", (640, 660), (0, 0, 0, 0))
    collage.alpha_composite(burst(), (0, 0))
    collage.alpha_composite(building(), (40, 30))
    save(collage, "building.webp")
    save(camera(), "camera.webp")
    save(rose_print(), "rose-print.webp")
    for i in range(8):
        save(flower_head(i), f"flower{i}.webp", 82)
    save(moss(), "moss.webp", 72)
    save(floral_paper(), "floral-paper.webp", 80)
    for i in range(4):
        save(memory(i), f"memory{i}.webp", 80)
