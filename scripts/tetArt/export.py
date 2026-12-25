"""Ghép & nén ảnh đã dựng thành webp cho trang: python export.py <thư mục ảnh thô>"""

import math
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

RAW = Path(sys.argv[1])
PUBLIC = Path(__file__).resolve().parents[2] / "frontend" / "public"
OUT = PUBLIC / "templates" / "luckyGoat"
OUT.mkdir(parents=True, exist_ok=True)
raw = lambda name: Image.open(RAW / f"{name}.png").convert("RGBA")


def save(image, name, quality=86):
    image.save(OUT / f"{name}.webp", quality=quality, method=6, alpha_quality=92)


def shrink(image, width):
    return image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)


def goat(pose, head="head"):
    out = raw(f"{pose}-body")
    for layer in ("earL", "earR", head, "bell"):
        out.alpha_composite(raw(f"greet-{layer}"))
    return out


# Ba dáng thân dùng chung một đầu, hai tai và chuông nên chú dê luôn là một
for pose in ("greet", "cheer", "give"):
    save(raw(f"{pose}-body"), pose)
for source, name in (("head", "head"), ("headshut", "headShut"), ("earL", "earL"), ("earR", "earR"), ("bell", "bell")):
    save(raw(f"greet-{source}"), name)

for name in ("front", "flap", "flapInside", "back"):
    save(shrink(raw(name), 640), name, 86)
for name, width in (("ingot", 200), ("bag", 200), ("lantern", 300), ("seal", 240), ("cloud", 560), ("petalPeach", 64), ("petalApricot", 64), ("peach", 860), ("apricot", 860)):
    save(shrink(raw(name), width), name)
wave = raw("wave")
wave = wave.crop((0, wave.getbbox()[1], wave.width, wave.height))
save(shrink(wave, 1800), "wave", 82)

strip = Image.new("RGBA", (8 * 128, 128))
for i in range(8):
    strip.paste(raw(f"coin{i}").resize((128, 128), Image.LANCZOS), (i * 128, 0))
save(strip, "coin")
save(raw("coin0").resize((160, 160), Image.LANCZOS), "coin0")



def paper(size=440, scale=3):
    """Hoa văn mây lành dập nổi trên giấy kem, lặp được bốn phía"""
    side = size * scale
    line = np.zeros((side * 3, side * 3), np.uint8)
    t = np.linspace(0, 1, 90)

    def spiral(cx, cy, r, start, turns, way):
        a = start + way * t * math.tau * turns
        rr = r * (1 - 0.82 * t)
        points = np.stack([cx + rr * np.cos(a), cy + rr * np.sin(a)], 1)
        cv2.polylines(line, [np.round(points * 8).astype(np.int32)], False, 255, 3 * scale, cv2.LINE_AA, 3)

    def cloud(cx, cy, k):
        spiral(cx, cy, 34 * k, math.pi / 2, 1.6, 1)
        spiral(cx - 50 * k, cy + 12 * k, 23 * k, math.pi / 2, 1.5, 1)
        spiral(cx + 50 * k, cy + 12 * k, 23 * k, math.pi / 2, 1.5, -1)
        for dy, half in ((35, 92), (46, 62)):
            x = np.linspace(-half, half, 60)
            points = np.stack([cx + x * k, cy + (dy + 3 * np.sin(x / 26)) * k], 1)
            cv2.polylines(line, [np.round(points * 8).astype(np.int32)], False, 255, 3 * scale, cv2.LINE_AA, 3)

    for tx in range(3):
        for ty in range(3):
            cloud((tx + 0.27) * side, (ty + 0.25) * side, scale * 0.95)
            cloud((tx + 0.77) * side, (ty + 0.75) * side, scale * 0.95)
    height = cv2.GaussianBlur(line[side:side * 2, side:side * 2].astype(np.float32) / 255, (0, 0), 1.2 * scale)
    light = np.roll(height, (scale * 2, scale * 2), (0, 1)) - np.roll(height, (-scale * 2, -scale * 2), (0, 1))
    grain = np.random.default_rng(7).normal(0, 1.0, (side, side))
    base = np.array([252, 243, 224], np.float32)
    out = base + light[..., None] * np.array([11, 15, 24]) - height[..., None] * np.array([2, 5, 13]) + grain[..., None]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).resize((size, size), Image.LANCZOS)


tile = paper()
tile.save(OUT / "paper.webp", quality=82, method=6)

GOLD = "#c4923a"


def notch(at):
    a, b, c = 40 + at, 23 + at, 6 + at
    corner = f"M120 {c}H{a}V{b}H{b}V{a}H{c}V120"
    return "".join(f'<path d="{corner}" transform="{turn}"/>' for turn in ("", "matrix(-1 0 0 1 240 0)", "matrix(1 0 0 -1 0 240)", "matrix(-1 0 0 -1 240 240)"))


flower = "".join(f'<circle cx="{13 + 4.6 * math.sin(i * math.tau / 5):.2f}" cy="{13 - 4.6 * math.cos(i * math.tau / 5):.2f}" r="3"/>' for i in range(5)) + '<circle cx="13" cy="13" r="1.6" fill="#fff4d8"/>'
flowers = "".join(f'<g transform="{turn}">{flower}</g>' for turn in ("", "translate(214 0)", "translate(0 214)", "translate(214 214)"))
(OUT / "frame.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240"><g fill="none" stroke="{GOLD}" stroke-width="1.8">{notch(0)}</g><g fill="none" stroke="{GOLD}" stroke-width=".8">{notch(6)}</g><g fill="{GOLD}">{flowers}</g></svg>', encoding="utf8")

# Ảnh chia sẻ 1200x630
card = Image.new("RGBA", (1200, 630))
for x in range(0, 1200, tile.width):
    for y in range(0, 630, tile.height):
        card.paste(tile, (x, y))


def place(image, x, y):
    card.alpha_composite(image.crop((max(0, -x), max(0, -y), image.width, image.height)), (max(0, x), max(0, y)))


place(shrink(raw("peach"), 520), -90, -80)
place(shrink(raw("apricot").transpose(Image.FLIP_LEFT_RIGHT), 520), 780, -80)
place(shrink(wave, 1500), -120, 445)
envelope = raw("front")
envelope.alpha_composite(raw("flap"))
place(shrink(envelope, 330).rotate(7, Image.BICUBIC, expand=True), 790, 78)
hero = goat("greet")
place(shrink(hero.crop(hero.getbbox()), 400), 445, 130)
pen = ImageDraw.Draw(card)
font = lambda size: ImageFont.truetype("C:/Windows/Fonts/timesbd.ttf", size)
for text, size, y, color in (("ĐINH MÙI 2027", 28, 205, "#8a5a12"), ("LẮC LỘC", 76, 240, "#a50f17"), ("XUÂN", 76, 318, "#a50f17"), ("Rinh quà như ý", 30, 408, "#6b3d10")):
    pen.text((76, y), text, font=font(size), fill=color, stroke_width=2, stroke_fill="#fff6e2")
for inset, width in ((16, 3), (24, 1)):
    pen.rectangle((inset, inset, card.width - 1 - inset, card.height - 1 - inset), outline=GOLD, width=width)
card.convert("RGB").save(PUBLIC / "media" / "shareTetLucky.jpg", quality=86, optimize=True)
for old in ("basket", "body", "corner", "ribbon", "sky"):
    (OUT / f"{old}.webp").unlink(missing_ok=True)
print({p.name: p.stat().st_size // 1024 for p in sorted(OUT.iterdir())})
