"""Hoa văn dê cắt giấy tự vẽ, xuất thành đường bao để đúc khối vàng: python papercut.py <thư mục ra>

Mỗi lớp là một ảnh đen trắng vẽ ở cỡ lớn, sau đó dò lại đường bao thành đa giác có lỗ.
"""

import json
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

K = 3  # vẽ to gấp ba rồi làm mượt
SIZE = 1000


class Sheet:
    def __init__(self):
        self.image = Image.new("L", (SIZE * K, SIZE * K), 0)
        self.pen = ImageDraw.Draw(self.image)

    def poly(self, points, ink=255):
        self.pen.polygon([(x * K, y * K) for x, y in points], fill=ink)

    def dot(self, x, y, r, ink=255):
        self.pen.ellipse(((x - r) * K, (y - r) * K, (x + r) * K, (y + r) * K), fill=ink)

    def stroke(self, points, radii, ink=255, steps=26):
        line = spline(points, steps)
        n = len(line)
        for i, (x, y) in enumerate(line):
            t = i / (n - 1) * (len(radii) - 1)
            a = min(int(t), len(radii) - 2)
            self.dot(x, y, radii[a] + (radii[a + 1] - radii[a]) * (t - a), ink)


def spline(points, steps=18, closed=False):
    p = [np.array(q, float) for q in points]
    n, out = len(p), []
    for i in range(n if closed else n - 1):
        a, b, c, d = (p[(i - 1) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]) if closed else (p[max(0, i - 1)], p[i], p[i + 1], p[min(n - 1, i + 2)])
        for s in range(steps):
            t = s / steps
            out.append(tuple(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t**3)))
    return out if closed else [*out, tuple(p[-1])]


def petal(sheet, x, y, angle, inner, outer, width, ink):
    side = lambda r, w: (x + r * math.cos(angle) - w * math.sin(angle), y + r * math.sin(angle) + w * math.cos(angle))
    mid = inner + (outer - inner) * 0.62
    sheet.poly(spline([side(inner, 0), side(mid, width), side(outer, width * 0.45), side(outer - (outer - inner) * 0.08, 0), side(outer, -width * 0.45), side(mid, -width)], 12, True), ink)


def bloom(sheet, x, y, r, ink, turn=0.0, count=5, layers=1):
    for i in range(count):
        a = turn + math.tau * i / count
        petal(sheet, x, y, a, r * 0.24, r, r * 0.44 * 5 / count, ink)
        if layers > 1:
            petal(sheet, x, y, a, r * 0.44, r * 0.80, r * 0.13, 255 - ink)
    sheet.dot(x, y, r * 0.12, ink)


def curl(sheet, x, y, r, turn, way, ink, thick):
    points = [(x + r * (1 - 0.82 * t) * math.cos(turn + way * t * 7.2), y + r * (1 - 0.82 * t) * math.sin(turn + way * t * 7.2)) for t in [i / 14 for i in range(15)]]
    sheet.stroke(points, [thick * 0.35, thick, thick, thick * 0.8], ink, 10)


def goat():
    s = Sheet()
    # chân xa, đuôi
    s.stroke([(372, 560), (372, 668), (338, 752), (352, 850)], [62, 34, 18, 17])
    s.stroke([(668, 540), (770, 596), (788, 672), (748, 742)], [50, 34, 18, 16])
    s.stroke([(246, 470), (204, 424), (196, 366), (160, 330)], [20, 23, 17, 2])
    # thân
    s.poly(spline([(610, 268), (584, 330), (548, 386), (486, 414), (400, 414), (312, 402), (250, 426), (212, 486), (214, 566), (262, 622), (344, 620), (440, 640), (540, 646), (636, 632), (704, 586), (736, 512), (728, 430), (704, 366), (694, 322), (660, 280)], 14, True))
    # chân gần
    s.stroke([(290, 545), (268, 660), (222, 742), (250, 850)], [80, 42, 19, 17])
    s.stroke([(652, 560), (650, 680), (640, 762), (646, 850)], [52, 29, 19, 17])
    for x, y in ((250, 852), (352, 852), (646, 852)):
        s.poly([(x - 19, y), (x + 17, y), (x + 34, y + 38), (x - 24, y + 38)])
    s.poly([(732, 730), (766, 742), (762, 786), (722, 776)])
    # đầu, râu, tai
    s.poly(spline([(606, 276), (628, 222), (678, 200), (726, 222), (768, 268), (808, 310), (814, 336), (796, 352), (762, 354), (730, 356), (696, 352), (650, 330)], 14, True))
    for k, (dx, long) in enumerate(((0, 104), (-17, 88), (15, 74))):
        s.stroke([(738 + dx, 344), (744 + dx * 1.1, 344 + long * 0.55), (730 + dx * 1.3, 344 + long)], [13, 9, 1])
    # sừng: hai lưỡi liềm uốn ngược, cách nhau một khe
    far = [(706, 212), (712, 132), (664, 62), (584, 34), (510, 58), (472, 112)]
    near = [(668, 214), (664, 146), (616, 98), (546, 92), (486, 128), (462, 192), (486, 240)]
    s.stroke(far, [19, 19, 16, 11, 2])
    s.stroke(near, [36, 33, 28, 22, 14, 8], 0)
    s.stroke(near, [27, 26, 22, 17, 10, 2])
    line = spline(near, 26)
    for i in range(20, 128, 13):
        (x, y), (u, v) = line[i], line[i + 1]
        n = math.hypot(u - x, v - y)
        nx, ny = -(v - y) / n, (u - x) / n
        s.stroke([(x + nx * 34, y + ny * 34), (x + nx * 2 + (u - x), y + ny * 2 + (v - y))], [3.6, 2.2], 0, 14)
    s.stroke([(646, 262), (590, 262), (540, 296)], [15, 34, 1], 0)
    s.stroke([(650, 258), (592, 256), (536, 292)], [6, 23, 1])
    s.stroke([(628, 261), (592, 262), (560, 278)], [2, 8, 1], 0)
    # mắt, mũi, miệng
    s.poly(spline([(682, 258), (700, 246), (726, 256), (704, 266)], 12, True), 0)
    s.dot(704, 256, 5.5)
    s.stroke([(794, 318), (784, 322)], [5, 3], 0)
    s.stroke([(806, 338), (776, 334), (754, 324)], [3, 4, 2], 0)
    # tách đùi khỏi bụng
    s.stroke([(352, 470), (384, 536), (366, 604), (330, 668)], [2, 6, 6, 2], 0)
    s.stroke([(606, 500), (596, 566), (606, 628)], [2, 6, 2], 0)
    # hoa khoét
    bloom(s, 480, 520, 88, 0, -math.pi / 2, 6, 2)
    bloom(s, 290, 512, 58, 0, 0.3, 5, 2)
    bloom(s, 664, 470, 50, 0, -0.5, 5, 2)
    bloom(s, 640, 366, 30, 0, 0.2)
    bloom(s, 270, 620, 24, 0, 0.9)
    bloom(s, 652, 588, 23, 0, 0.1)
    for x, y, r, a, w in ((392, 462, 25, 2.4, 1), (572, 446, 27, 0.4, -1), (566, 598, 22, 4.2, 1), (410, 592, 21, 1.2, -1)):
        curl(s, x, y, r, a, w, 0, 5)
    # răng cưa dọc lưng và ngực
    edge = spline([(566, 392), (490, 430), (400, 430), (314, 418), (262, 440)], 9)
    for i, (x, y) in enumerate(edge[:-1:2]):
        s.poly([(x - 5, y), (x + 5, y), (x, y + 13)], 0)
    edge = spline([(716, 420), (722, 500), (700, 566)], 9)
    for x, y in edge[::3]:
        s.poly([(x, y - 5), (x, y + 5), (x - 13, y)], 0)
    return s


def scenery(radius=440):
    """Lớp sau: cành mai và sóng nước quanh chân dê, cắt gọn trong vòng tròn."""
    s = Sheet()
    s.stroke([(70, 430), (150, 330), (180, 210), (290, 130)], [17, 13, 10, 5])
    s.stroke([(172, 260), (262, 262), (340, 214)], [9, 7, 3])
    s.stroke([(140, 344), (100, 290), (108, 220)], [8, 6, 3])
    s.stroke([(240, 158), (330, 168), (402, 136)], [7, 5, 2])
    s.stroke([(900, 620), (862, 520), (886, 420)], [12, 8, 4])
    s.stroke([(866, 540), (912, 480), (930, 420)], [6, 5, 2])
    for x, y, r, a in ((178, 208, 46, 0.2), (298, 128, 44, 1.0), (268, 262, 36, 0.6), (108, 222, 32, 0.1), (346, 208, 25, 0.4), (408, 134, 27, 0.9), (118, 352, 34, 0.5), (884, 414, 38, 0.3), (862, 528, 40, 0.8), (930, 470, 24, 0.0)):
        s.dot(x, y, r * 0.98, 0)
        for i in range(5):
            petal(s, x, y, a + math.tau * i / 5, r * 0.20, r, r * 0.50, 255)
        s.dot(x, y, r * 0.30, 0)
        s.dot(x, y, r * 0.17)
    for x, y, r in ((222, 330, 9), (382, 240, 8), (60, 300, 8), (440, 108, 9), (838, 452, 9)):
        s.dot(x, y, r)
    for row in range(3):
        for col in range(-1, 9):
            x, y = 60 + col * 124 + (62 if row % 2 else 0), 884 + row * 40
            for r, ink in ((70, 0), (66, 255), (52, 0), (44, 255), (30, 0), (22, 255)):
                s.pen.pieslice(((x - r) * K, (y - r) * K, (x + r) * K, (y + r) * K), 180, 360, fill=ink)
    keep = Image.new("L", s.image.size, 0)
    c = SIZE * K / 2
    ImageDraw.Draw(keep).ellipse((c - radius * K, c - radius * K, c + radius * K, c + radius * K), fill=255)
    s.image = Image.composite(s.image, keep, keep)
    return s


def ring(inner=452, outer=500, count=26):
    """Vòng hồi văn chữ T nối tiếp."""
    s = Sheet()
    c = SIZE / 2
    at = lambda r, a: (c + r * math.cos(a), c + r * math.sin(a))
    s.dot(c, c, outer)
    s.dot(c, c, inner, 0)

    def arc(r, a, b, wide):
        s.poly([at(r - wide / 2, a + (b - a) * i / 12) for i in range(13)] + [at(r + wide / 2, b - (b - a) * i / 12) for i in range(13)], 0)

    def bar(a, r0, r1, wide):
        d = wide / 2 / ((r0 + r1) / 2)
        s.poly([at(r0, a - d), at(r1, a - d), at(r1, a + d), at(r0, a + d)], 0)

    lo, hi, w = inner + 11, outer - 11, 5
    pitch = math.tau / count
    for i in range(count):
        a = i * pitch
        arc(hi, a, a + pitch * 0.80, w)
        bar(a + pitch * 0.02, lo, hi, w)
        bar(a + pitch * 0.79, lo + 9, hi, w)
        arc(lo + 9, a + pitch * 0.24, a + pitch * 0.80, w)
        bar(a + pitch * 0.25, lo + 9, hi - 9, w)
        arc(hi - 9, a + pitch * 0.24, a + pitch * 0.56, w)
        arc(lo, a - pitch * 0.02, a + pitch * 0.04, w)
    return s


def scales(size=512):
    """Vân sóng vảy cá lặp được hai chiều, dùng làm độ nổi cho dải lụa vàng."""
    y, x = np.mgrid[0:size, 0:size].astype(float)
    r, level = size / 4, np.zeros((size, size))
    # Hàng dưới đè hàng trên như vảy cá
    for row in range(-2, 11):
        cy = row * r / 2
        for col in range(-1, 5):
            d = np.hypot(x - (col * 2 * r + (r if row % 2 else 0)), y - cy)
            level = np.where((d <= r) & (y <= cy), np.where(d > r * 0.94, 0.0, 0.5 + 0.5 * np.cos(d / r * math.tau * 3.5 + 0.6)), level)
    return Image.fromarray((level * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1.2))


def area(p):
    x, y = np.array(p).T
    return 0.5 * float(np.dot(x, np.roll(y, -1)) - np.dot(y, np.roll(x, -1)))


def outlines(sheet, tolerance=0.55):
    import cv2

    smooth = np.array(sheet.image.filter(ImageFilter.GaussianBlur(4)))
    found, _ = cv2.findContours((smooth > 127).astype("uint8"), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    out = []
    for contour in found:
        points = cv2.approxPolyDP(contour, tolerance * K * 0.6, True)[:, 0, :] / K
        if len(points) > 3 and abs(area(points)) > 14:
            out.append([[round(float(x) / SIZE - 0.5, 5), round(0.5 - float(y) / SIZE, 5)] for x, y in points])
    return out


if __name__ == "__main__":
    out = Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    sheets = {"goat": goat(), "scenery": scenery(), "ring": ring()}
    (out / "papercut.json").write_text(json.dumps({name: outlines(sheet) for name, sheet in sheets.items()}))
    scales().save(out / "scales.png")
    board = Image.new("RGB", (SIZE, SIZE), "#a10d15")
    for name, tone in (("scenery", "#d99a3a"), ("ring", "#f2cd7c"), ("goat", "#ffe2a0")):
        board.paste(tone, mask=sheets[name].image.resize((SIZE, SIZE), Image.LANCZOS) if name != "goat" else sheets[name].image.resize((820, 820), Image.LANCZOS).copy().crop((-90, -96, 910, 904)))
    board.save(out / "papercut.png")
