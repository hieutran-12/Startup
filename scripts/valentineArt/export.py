"""Ghép & nén ảnh Valentine đã dựng thành webp cho trang: python export.py <thư mục ảnh thô>"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

RAW = Path(sys.argv[1])
PUBLIC = Path(__file__).resolve().parents[2] / "frontend" / "public"
OUT = PUBLIC / "templates" / "crazyLove"
OUT.mkdir(parents=True, exist_ok=True)
raw = lambda name: Image.open(RAW / f"{name}.png").convert("RGBA")


def save(image, name, quality=86):
    image.save(OUT / f"{name}.webp", quality=quality, method=6, alpha_quality=92)


def shrink(image, width):
    return image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)


for pose in ("rose", "plead", "shrug", "cheer", "hug"):
    happy = pose in ("cheer", "hug")
    for layer, name in (("body", "Body"), ("arms", "Arms"), ("headshut" if happy else "head", "Head"), *(() if happy else (("headshut", "Shut"),))):
        save(raw(f"{pose}-{layer}"), pose + name)

for name in ("back", "front", "flap", "flapInside"):
    save(shrink(raw(name), 800), name, 84)
WIDTHS = {
    "heartRed": 260, "heartPink": 200, "heartBlush": 200, "heartGold": 300, "petal": 64, "pen": 260, "stamp": 320, "lockHeart": 800, "lockBody": 320, "shackle": 260, "key": 220,
    "gift": 400, "bouquet": 420, "letter": 420, "balloon": 420, "arrow": 440, "chocolate": 420, "capsuleRed": 180, "capsulePink": 180, "capsuleGold": 180, "balloons": 860, "garden": 1700,
}
for name, width in WIDTHS.items():
    save(shrink(raw(name), width), name, 84)

# Tim mờ ngoài tiêu cự: làm mờ sẵn để trình duyệt khỏi tính filter lúc bay
for name in ("heartRed", "heartPink", "heartBlush"):
    small = shrink(raw(name), 120)
    board = Image.new("RGBA", (small.width + 24, small.height + 24))
    board.paste(small, (12, 12))
    blurred = board.convert("RGBa").filter(ImageFilter.GaussianBlur(4)).convert("RGBA")
    save(blurred, name + "Haze", 80)

# Máy gắp: khoét ô kính thật sạch rồi cắt cả ba lớp theo cùng một khung
shell, room = raw("machine-shell"), raw("machine-room")
pixels = np.array(shell)
column, row = pixels[:, 450, 3], pixels[500, :, 3]
top = next(y for y in range(120, 1200) if column[y] < 20)
bottom = next(y for y in range(top, 1200) if column[y] > 230 and pixels[y, 450, 0] > 60)
left = next(x for x in range(450, 0, -1) if row[x] > 230)
right = next(x for x in range(450, 900) if row[x] > 230)
pixels[top:bottom, left + 1 : right, 3] = 0
shell = Image.fromarray(pixels)
x0, y0, x1, y1 = shell.getbbox()
frame = (x0 - 4, y0 - 4, x1 + 4, y1 + 4)
print("machine", frame, "size", frame[2] - frame[0], frame[3] - frame[1], "window %", [round(100 * v, 1) for v in ((left - frame[0]) / (frame[2] - frame[0]), (top - frame[1]) / (frame[3] - frame[1]), (right - frame[0]) / (frame[2] - frame[0]), (bottom - frame[1]) / (frame[3] - frame[1]))])
inside = np.array(room)
inside[:, : left - 6, 3] = 0
inside[:, right + 6 :, 3] = 0
inside[: top - 6, :, 3] = 0
inside[bottom + 8 :, :, 3] = 0
save(shrink(shell.crop(frame), 760), "machineShell")
save(shrink(Image.fromarray(inside).crop(frame), 760), "machineRoom")
claw = raw("machine-claw")
box = claw.getbbox()
claw = claw.crop((box[0], box[3] - 235, box[2], box[3]))
save(claw, "machineClaw")
print("claw", claw.size)
total = sum(f.stat().st_size for f in OUT.glob("*.webp"))
print(len(list(OUT.glob("*.webp"))), "files", total // 1024, "KB")

# Ảnh kỷ niệm mẫu cho trang xem thử: chính gấu bông đứng trước phông trời hồng
def stack(pose):
    layers = [Image.open(OUT / f"{pose}{part}.webp").convert("RGBA") for part in ("Body", "Head", "Arms")]
    for layer in layers[1:]:
        layers[0].alpha_composite(layer)
    return layers[0]


def scene(top, bottom, *items):
    blend = np.linspace(0, 1, 420)[:, None, None]
    paper = np.array(top) * (1 - blend) + np.array(bottom) * blend
    picture = Image.fromarray(np.broadcast_to(paper, (420, 400, 3)).astype("uint8")).convert("RGBA")
    for image, width, x, y in items:
        image = shrink(image, width)
        picture.alpha_composite(image, (max(0, x), max(0, y)), (max(0, -x), max(0, -y)))
    return picture.convert("RGB")


web = lambda name: Image.open(OUT / f"{name}.webp").convert("RGBA")
SKY, DUSK, CREAM = ((255, 214, 224), (255, 240, 232)), ((120, 44, 84), (246, 150, 160)), ((255, 244, 230), (250, 200, 214))
scene(*SKY, (web("balloons"), 330, -90, -30), (web("garden"), 820, -180, 330), (stack("rose"), 330, 38, 52)).save(OUT / "photo1.webp", quality=84)
scene(*DUSK, (web("heartGold"), 70, 300, 40), (web("heartRed"), 54, 40, 70), (web("heartPink"), 40, 330, 190), (stack("cheer"), 350, 25, 30)).save(OUT / "photo2.webp", quality=84)
scene(*CREAM, (web("bouquet"), 190, 230, 210), (stack("hug"), 340, -20, 40)).save(OUT / "photo3.webp", quality=84)
