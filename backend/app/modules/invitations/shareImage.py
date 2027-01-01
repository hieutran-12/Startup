from app.modules.invitations.schemas import InvitationContent, RecipientSide
from app.modules.events.models import Event, EventType
from app.modules.products.registry import ProductKey
from PIL import Image, ImageDraw, ImageFont, ImageOps
from collections.abc import Sequence
from functools import lru_cache
from dataclasses import dataclass
from pathlib import Path
import unicodedata
import io
width, height = 1200, 630
photoWidth = 560
assets = Path(__file__).resolve().parents[2] / "assets"
weekdays = ("Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật")
@dataclass(frozen=True)
class Look:
  background: str
  paper: str
  ink: str
  muted: str
  accent: str
  occasion: str
looks = {
  ProductKey.wedding: Look("shareWedding.jpg", "#fbf1f1", "#3a1220", "#7a4555", "#9c3459", "Đến Dự Lễ Cưới Của"),
  ProductKey.birthday: Look("shareBirthday.jpg", "#fffaf0", "#3a1220", "#7a4555", "#9c3459", "Đến Dự Tiệc Sinh Nhật Của"),
}
@dataclass(frozen=True)
class Line:
  parts: tuple[tuple[str, str, str], ...]
  size: int
  gap: int
@lru_cache(maxsize=128)
def fontOf(name: str, size: int) -> ImageFont.FreeTypeFont:
  return ImageFont.truetype(str(assets / f"{name}.ttf"), size, layout_engine=ImageFont.Layout.BASIC)
def printable(value: str | None) -> str:
  text = "".join(ch for ch in unicodedata.normalize("NFC", value or "") if ord(ch) < 0x2100 and unicodedata.category(ch)[0] != "C")
  return " ".join(text.split())
def lineWidth(parts: Sequence[tuple[str, str, str]], size: int) -> float:
  return sum(fontOf(font, size).getlength(text) for text, font, _ in parts)
def fitSize(parts: Sequence[tuple[str, str, str]], size: int, smallest: int, limit: int) -> int:
  while size > smallest and lineWidth(parts, size) > limit:
    size -= 2
  return size
def shorten(text: str, font: str, size: int, limit: int) -> str:
  if fontOf(font, size).getlength(text) <= limit:
    return text
  while text and fontOf(font, size).getlength(f"{text}…") > limit:
    text = text[:-1].rstrip()
  return f"{text}…"
def wrapName(text: str, font: str, size: int, smallest: int, limit: int) -> tuple[list[str], int]:
  fitted = fitSize([(text, font, "")], size, smallest, limit)
  words = text.split(" ")
  if fontOf(font, fitted).getlength(text) <= limit or len(words) < 2:
    return [shorten(text, font, fitted, limit)], fitted
  halves = min(((" ".join(words[:i]), " ".join(words[i:])) for i in range(1, len(words))), key=lambda pair: max(fontOf(font, fitted).getlength(half) for half in pair))
  return [shorten(half, font, fitted, limit) for half in halves], fitted
def nameLines(names: Sequence[str], look: Look, limit: int, size: int) -> list[Line]:
  if len(names) == 2:
    first, second = names
    joined = ((f"{first} ", "displayRegular", look.ink), ("&", "displayItalic", look.accent), (f" {second}", "displayRegular", look.ink))
    if lineWidth(joined, 64) <= limit:
      return [Line(joined, fitSize(joined, size, 64, limit), 0)]
    top = (shorten(first, "displayRegular", 34, limit - 60) + " ", "displayRegular", look.ink)
    bottom = (shorten(second, "displayRegular", 34, limit), "displayRegular", look.ink)
    fitted = min(fitSize([top, ("&", "displayItalic", look.accent)], size, 34, limit), fitSize([bottom], size, 34, limit))
    return [Line((top, ("&", "displayItalic", look.accent)), fitted, 0), Line((bottom,), fitted, 0)]
  texts, fitted = wrapName(names[0], "displayRegular", size, 50, limit)
  return [Line(((text, "displayRegular", look.ink),), fitted, 0) for text in texts]
def mainEvent(product: ProductKey, events: Sequence[Event]) -> Event | None:
  if product != ProductKey.wedding:
    return next((event for event in events if event.eventDate), events[0] if events else None)
  return next((event for event in reversed(events) if event.eventType == EventType.reception), events[-1] if events else None)
def whenText(event: Event | None) -> str:
  if event is None or event.eventDate is None:
    return ""
  clock = event.startTime.strftime("%H:%M") if event.startTime else ""
  return " · ".join(part for part in (clock, weekdays[event.eventDate.weekday()], event.eventDate.strftime("%d.%m.%Y")) if part)
def namesOf(product: ProductKey, content: InvitationContent, side: RecipientSide | None) -> list[str]:
  if product == ProductKey.birthday:
    people = [content.celebrant]
  elif side == RecipientSide.bride:
    people = [content.couple.bride, content.couple.groom]
  else:
    people = [content.couple.groom, content.couple.bride]
  return [name for person in people if (name := printable(person.displayName) or printable(person.fullName))]
def openPhoto(photo: bytes | None) -> Image.Image | None:
  if not photo:
    return None
  try:
    image = Image.open(io.BytesIO(photo))
    image.draft("RGB", (photoWidth * 2, height * 2))
    return ImageOps.fit(ImageOps.exif_transpose(image).convert("RGB"), (photoWidth, height), Image.Resampling.LANCZOS, centering=(0.5, 0.3))
  except (OSError, ValueError, SyntaxError, Image.DecompressionBombError):
    return None
def drawRings(canvas: Image.Image, centerX: int, top: int, color: str) -> None:
  scale = 4
  layer = Image.new("L", (64 * scale, 40 * scale), 0)
  pen = ImageDraw.Draw(layer)
  for left in (4, 24):
    pen.ellipse([left * scale, 2 * scale, (left + 36) * scale, 38 * scale], outline=255, width=3 * scale)
  mask = layer.resize((64, 40), Image.Resampling.LANCZOS)
  canvas.paste(Image.new("RGB", mask.size, color), (centerX - 32, top), mask)
def render(product: ProductKey, content: InvitationContent, events: Sequence[Event], side: RecipientSide | None, guest: str | None, photo: bytes | None) -> bytes:
  look = looks[product]
  picture = openPhoto(photo) or Image.open(assets / look.background).convert("RGB")
  canvas = Image.new("RGB", (width, height), look.paper)
  canvas.paste(picture, (0, 0))
  centerX, limit = photoWidth + (width - photoWidth) // 2, width - photoWidth - 80
  names = namesOf(product, content, side) or ["Thiệp Mời"]
  guestName = printable(guest)
  lines = [Line((("Trân Trọng Kính Mời" if guestName else "Trân Trọng Kính Mời Bạn", "bodyRegular", look.muted),), 28, 6)]
  if guestName:
    texts, size = wrapName(guestName, "displayItalic", 60, 42, limit)
    lines += [Line(((text, "displayItalic", look.accent),), size, 8 if i == len(texts) - 1 else 0) for i, text in enumerate(texts)]
  lines.append(Line(((look.occasion, "bodyRegular", look.muted),), 26, 10))
  lines += nameLines(names, look, limit, 90)
  if when := whenText(mainEvent(product, events)):
    lines[-1] = Line(lines[-1].parts, lines[-1].size, 18)
    parts = ((when, "bodyMedium", look.ink),)
    lines.append(Line(parts, fitSize(parts, 28, 20, limit), 0))
  leading = [round(line.size * (1.3 if line.parts[0][1].startswith("body") else 1.06)) for line in lines]
  total = 40 + 20 + sum(leading) + sum(line.gap for line in lines)
  top = (height - total) // 2
  drawRings(canvas, centerX, top, look.accent)
  top += 60
  pen = ImageDraw.Draw(canvas)
  for line, step in zip(lines, leading):
    left = centerX - lineWidth(line.parts, line.size) / 2
    for text, font, color in line.parts:
      pen.text((left, top + step * 0.78), text, font=fontOf(font, line.size), fill=color, anchor="ls")
      left += fontOf(font, line.size).getlength(text)
    top += step + line.gap
  output = io.BytesIO()
  canvas.save(output, "JPEG", quality=86, optimize=True, progressive=True)
  return output.getvalue()