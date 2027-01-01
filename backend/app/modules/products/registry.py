from app.modules.events.models import EventType
from dataclasses import dataclass
from enum import StrEnum
class ProductKey(StrEnum):
  wedding = "wedding"
  birthday = "birthday"
  christmas = "christmas"
  lunarNewYear = "lunarNewYear"
  womensDay = "womensDay"
  vietnameseWomensDay = "vietnameseWomensDay"
  valentine = "valentine"
  teachersDay = "teachersDay"
  birthdayWish = "birthdayWish"
  tetLucky = "tetLucky"
class Audience(StrEnum):
  guests = "guests"
  single = "single"
Path = tuple[str, ...]
@dataclass(frozen=True)
class Product:
  key: ProductKey
  name: str
  credits: int
  audience: Audience
  fields: frozenset[str]
  required: tuple[tuple[Path, str], ...]
  locked: tuple[Path, ...]
  lockedMessage: str
  eventTypes: frozenset[EventType]
  needsEvent: bool
  maxEvents: int | None
  photoSlots: frozenset[str]
  luckyMoney: bool = False
  retentionMonths: int = 6
  retentionFromEvent: bool = False
  @property
  def hasGuestbook(self) -> bool:
    return "showReplies" in self.fields
  @property
  def isSingle(self) -> bool:
    return self.audience == Audience.single
sharedFields = frozenset({"texts", "showCountdown"})
weddingEvents = frozenset({EventType.engagement, EventType.familyCeremony, EventType.religiousCeremony, EventType.reception, EventType.other})
cardRequired: tuple[tuple[Path, str], ...] = ((("card", "sender"), "Cần Nhập Tên Người Gửi"), (("card", "recipient"), "Cần Nhập Tên Người Nhận"), (("card", "message"), "Cần Viết Lời Nhắn"))
cardLocked: tuple[Path, ...] = (("card", "sender"), ("card", "recipient"))
def card(key: ProductKey, name: str, extraFields: frozenset[str] = frozenset(), luckyMoney: bool = False) -> Product:
  return Product(key=key, name=name, credits=290, audience=Audience.single, fields=sharedFields | {"card", "style"} | extraFields, required=cardRequired, locked=cardLocked, lockedMessage="Tên Người Gửi & Người Nhận Đã Được Khóa Từ Lần Đăng Thiệp Đầu Tiên", eventTypes=frozenset({EventType.meetup}), needsEvent=False, maxEvents=1, photoSlots=frozenset({"coverMediaID"}), luckyMoney=luckyMoney)
products: dict[ProductKey, Product] = {
  ProductKey.wedding: Product(
    key=ProductKey.wedding,
    name="Thiệp Cưới",
    credits=1290,
    audience=Audience.guests,
    fields=sharedFields | {"couple", "schedule", "dressColors", "showReplies", "showWishes", "gifts", "giftAmount"},
    required=((("couple", "groom", "fullName"), "Cần Nhập Họ Tên Chú Rể"), (("couple", "bride", "fullName"), "Cần Nhập Họ Tên Cô Dâu")),
    locked=(("couple", "groom", "fullName"), ("couple", "groom", "displayName"), ("couple", "bride", "fullName"), ("couple", "bride", "displayName")),
    lockedMessage="Họ Tên Cô Dâu & Chú Rể Đã Được Khóa Từ Lần Đăng Thiệp Đầu Tiên",
    eventTypes=weddingEvents,
    needsEvent=True,
    maxEvents=None,
    photoSlots=frozenset({"coverMediaID", "groomPhotoMediaID", "bridePhotoMediaID"}),
    retentionMonths=12,
    retentionFromEvent=True,
  ),
  ProductKey.birthday: Product(
    key=ProductKey.birthday,
    name="Thiệp Sinh Nhật",
    credits=490,
    audience=Audience.guests,
    fields=sharedFields | {"celebrant", "schedule", "dressColors", "style"},
    required=((("celebrant", "fullName"), "Cần Nhập Họ Tên Người Được Mừng Sinh Nhật"),),
    locked=(("celebrant", "fullName"), ("celebrant", "displayName")),
    lockedMessage="Tên Người Được Mừng Sinh Nhật Đã Được Khóa Từ Lần Đăng Thiệp Đầu Tiên",
    eventTypes=frozenset({EventType.party, EventType.other}),
    needsEvent=True,
    maxEvents=None,
    photoSlots=frozenset({"coverMediaID"}),
  ),
  ProductKey.christmas: card(ProductKey.christmas, "Thiệp Noel"),
  ProductKey.lunarNewYear: card(ProductKey.lunarNewYear, "Thiệp Tết"),
  ProductKey.womensDay: card(ProductKey.womensDay, "Thiệp 8/3"),
  ProductKey.vietnameseWomensDay: card(ProductKey.vietnameseWomensDay, "Thiệp 20/10"),
  ProductKey.valentine: card(ProductKey.valentine, "Thiệp Valentine", frozenset({"modules"})),
  ProductKey.teachersDay: card(ProductKey.teachersDay, "Thiệp 20/11"),
  ProductKey.birthdayWish: card(ProductKey.birthdayWish, "Thiệp Chúc Sinh Nhật", frozenset({"photoCaptions"})),
  ProductKey.tetLucky: card(ProductKey.tetLucky, "Lắc Lộc – Đinh Mùi 2027", luckyMoney=True),
}
def productOf(key: str) -> Product:
  return products[ProductKey(key)]