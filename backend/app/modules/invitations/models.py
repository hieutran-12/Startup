from app.core.db import Record, invitationKey, UTCNow
from app.modules.products.registry import productOf
from app.core.stats import localZone
from dataclasses import dataclass, field
from datetime import UTC, date, datetime, time
from typing import Any
import calendar
expiryIndex = "expiry"
maxEventDelayMonths = 24
def addMonths(moment: datetime, months: int) -> datetime:
  index = moment.month - 1 + months
  year, month = moment.year + index // 12, index % 12 + 1
  return moment.replace(year=year, month=month, day=min(moment.day, calendar.monthrange(year, month)[1]))
mediaColumns = ("coverMediaID", "groomPhotoMediaID", "bridePhotoMediaID", "musicMediaID")
@dataclass
class Invitation(Record):
  ID: str
  ownerID: str
  product: str
  templateKey: str
  slug: str
  title: str
  content: dict[str, Any]
  revision: int = 1
  publishedAt: datetime | None = None
  unlockedAt: datetime | None = None
  coverMediaID: str | None = None
  groomPhotoMediaID: str | None = None
  bridePhotoMediaID: str | None = None
  musicMediaID: str | None = None
  musicSongID: str | None = None
  eventDate: date | None = None
  secretQuestion: str | None = None
  secretAnswerHash: str | None = None
  isPermanent: bool = False
  createdAt: datetime = field(default_factory=UTCNow)
  updatedAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": invitationKey(self.ID), "SK": "meta", "GSI1PK": ownerIndex(self.ownerID), "GSI1SK": self.createdAt.isoformat()}
  @property
  def isPublished(self) -> bool:
    return self.publishedAt is not None
  @property
  def isUnlocked(self) -> bool:
    return self.unlockedAt is not None
  @property
  def expiresAt(self) -> datetime | None:
    if self.unlockedAt is None or self.isPermanent:
      return None
    product = productOf(self.product)
    start = self.unlockedAt
    if product.retentionFromEvent and self.eventDate:
      start = max(start, min(datetime.combine(self.eventDate, time(), localZone), addMonths(start, maxEventDelayMonths)))
    return addMonths(start, product.retentionMonths).astimezone(UTC)
  @property
  def isExpired(self) -> bool:
    return self.expiresAt is not None and self.expiresAt <= UTCNow()
def ownerIndex(ownerID: str) -> str:
  return f"owner#{ownerID}"
def expiryKey(expiresAt: datetime, invitationID: str) -> str:
  return f"{expiresAt.isoformat()}#{invitationID}"