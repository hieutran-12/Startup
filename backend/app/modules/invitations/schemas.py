from app.core.types import Choice, ISODate, MultiLine, RequiredMultiLine, RequiredSingleLine, SingleLine, UUID
from pydantic import AfterValidator, BaseModel, Field, WithJsonSchema
from app.modules.events.schemas import PublicEventResponse
from app.modules.templates.service import TemplateKey
from app.modules.products.registry import ProductKey
from app.modules.music.schemas import PublicSong
from pydantic_core import PydanticCustomError
from app.core.schemas import StrictModel
from datetime import date, datetime
from typing import Annotated, Any
from enum import StrEnum
import uuid
import re
class BirthOrder(StrEnum):
  eldest = "eldest"
  middle = "middle"
  youngest = "youngest"
class RecipientSide(StrEnum):
  groom = "groom"
  bride = "bride"
class Parent(StrictModel):
  fullName: SingleLine(100) = None
  isDeceased: bool = False
class Person(StrictModel):
  fullName: SingleLine(100) = None
  displayName: SingleLine(40) = None
  birthOrder: Choice(BirthOrder) | None = None
  father: Parent = Field(default_factory=Parent)
  mother: Parent = Field(default_factory=Parent)
  familyAddress: SingleLine(300) = None
class Couple(StrictModel):
  groom: Person = Field(default_factory=Person)
  bride: Person = Field(default_factory=Person)
class Celebrant(StrictModel):
  fullName: SingleLine(100) = None
  displayName: SingleLine(40) = None
  age: int | None = Field(default=None, ge=1, le=150)
  hostName: SingleLine(200) = None
class Card(StrictModel):
  sender: SingleLine(100) = None
  recipient: SingleLine(100) = None
  message: MultiLine(3000) = None
  togetherSince: ISODate | None = None
class Style(StrictModel):
  hue: int | None = Field(default=None, ge=0, le=359)
def patternType(pattern: str, message: str) -> Any:
  compiled = re.compile(pattern)
  def parse(value: str) -> str:
    if not compiled.fullmatch(value):
      raise PydanticCustomError("invalidFormat", message)
    return value
  return Annotated[str, AfterValidator(parse), WithJsonSchema({"type": "string", "pattern": f"^({pattern})$"})]
HourMinute = patternType(r"([01][0-9]|2[0-3]):[0-5][0-9]", "Giờ Phải Có Dạng HH:MM, Ví Dụ 18:30")
HexColor = patternType(r"#[0-9A-F]{6}", "Màu Phải Có Dạng #RRGGBB Chữ Hoa, Ví Dụ #B08D57")
TextKey = patternType(r"T[1-9][0-9]{0,2}|Greeting|DressNote", "Key Lời Trên Thiệp Không Hợp Lệ")
BankBIN = patternType(r"[0-9]{6}", "Hãy Chọn Ngân Hàng Trong Danh Sách")
AccountNumber = patternType(r"[A-Za-z0-9]{4,19}", "Số Tài Khoản Chỉ Gồm 4 Đến 19 Chữ & Số, Không Có Khoảng Trắng")
AccountHolder = patternType(r"[A-Z0-9][A-Z0-9 ]{0,58}[A-Z0-9]", "Tên Chủ Tài Khoản Viết Hoa, Không Dấu, Tối Đa 60 Ký Tự")
class GiftAccount(StrictModel):
  BIN: BankBIN
  number: AccountNumber
  holder: AccountHolder
class Gifts(StrictModel):
  groom: GiftAccount | None = None
  bride: GiftAccount | None = None
class CardModule(StrEnum):
  loveTest = "loveTest"
  vending = "vending"
  catchHeart = "catchHeart"
class ScheduleItem(StrictModel):
  time: HourMinute
  title: RequiredSingleLine(100)
class InvitationContent(StrictModel):
  couple: Couple = Field(default_factory=Couple)
  celebrant: Celebrant = Field(default_factory=Celebrant)
  card: Card = Field(default_factory=Card)
  style: Style = Field(default_factory=Style)
  schedule: list[ScheduleItem] = Field(default_factory=list, max_length=12)
  dressColors: list[HexColor] = Field(default_factory=list, max_length=5)
  texts: dict[TextKey, RequiredMultiLine(1000)] = Field(default_factory=dict, max_length=120)
  showCountdown: bool = True
  photoCaptions: dict[UUID, RequiredSingleLine(120)] = Field(default_factory=dict, max_length=60)
  showReplies: bool | None = None
  showWishes: bool = False
  giftAmount: bool = False
  gifts: Gifts = Field(default_factory=Gifts)
  modules: list[Choice(CardModule)] | None = Field(default=None, max_length=len(CardModule))
class InvitationCreate(StrictModel):
  product: Choice(ProductKey)
  templateKey: TemplateKey
  title: SingleLine(120) = None
  content: dict[str, Any] | None = None
class InvitationUpdate(StrictModel):
  title: RequiredSingleLine(120) = None
  templateKey: TemplateKey = None
  content: dict[str, Any] = None
  coverMediaID: UUID | None = None
  groomPhotoMediaID: UUID | None = None
  bridePhotoMediaID: UUID | None = None
  musicMediaID: UUID | None = None
  musicSongID: UUID | None = None
class SecretUpdate(StrictModel):
  question: RequiredSingleLine(200)
  answer: RequiredSingleLine(100)
class SecretAnswer(StrictModel):
  answer: RequiredSingleLine(100)
class CostResponse(BaseModel):
  cost: int
  fullCost: int
  isSecond: bool
  secondOffer: int | None
  isReferral: bool
class InvitationResponse(BaseModel):
  ID: uuid.UUID
  product: ProductKey
  slug: str
  title: str
  templateKey: str
  revision: int
  content: InvitationContent
  coverMediaID: uuid.UUID | None
  groomPhotoMediaID: uuid.UUID | None
  bridePhotoMediaID: uuid.UUID | None
  musicMediaID: uuid.UUID | None
  musicSongID: uuid.UUID | None
  eventDate: date | None
  secretQuestion: str | None
  publishedAt: datetime | None
  unlockedAt: datetime | None
  expiresAt: datetime | None
  isPermanent: bool
  createdAt: datetime
  updatedAt: datetime
class ViewsResponse(BaseModel):
  openCount: int
  firstOpenedAt: datetime | None
  lastOpenedAt: datetime | None
class PublicMediaResponse(BaseModel):
  kind: str
  URL: str
class PublicInvitationResponse(BaseModel):
  product: ProductKey
  slug: str
  templateKey: str
  side: RecipientSide | None
  content: InvitationContent
  coverMediaID: uuid.UUID | None
  groomPhotoMediaID: uuid.UUID | None
  bridePhotoMediaID: uuid.UUID | None
  musicMediaID: uuid.UUID | None
  song: PublicSong | None = None
  events: list[PublicEventResponse]
  gallery: list[uuid.UUID]
  mediaByID: dict[uuid.UUID, PublicMediaResponse]
  publishedAt: datetime | None
  watermark: bool
  secretQuestion: str | None = None
  isLocked: bool = False
  guestName: str | None = None
class GuestCreate(StrictModel):
  name: RequiredSingleLine(60)
  side: Choice(RecipientSide) | None = None
class GuestListCreate(StrictModel):
  names: list[RequiredSingleLine(60)] = Field(min_length=1, max_length=500)
  side: Choice(RecipientSide) | None = None
class GuestResponse(BaseModel):
  code: str
  name: str
  side: RecipientSide | None