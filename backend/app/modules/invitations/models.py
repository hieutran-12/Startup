from app.core.db import Record, invitationKey, UTCNow
from dataclasses import dataclass, field
from datetime import date, datetime
from typing import Any
import calendar
retentionMonths = 6
expiryIndex = "expiry"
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
  eventDate: date | None = None
  secretQuestion: str | None = None
  secretAnswerHash: str | None = None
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
    return addMonths(self.unlockedAt, retentionMonths) if self.unlockedAt else None
  @property
  def isExpired(self) -> bool:
    return self.expiresAt is not None and self.expiresAt <= UTCNow()
def ownerIndex(ownerID: str) -> str:
  return f"owner#{ownerID}"
def expiryKey(expiresAt: datetime, invitationID: str) -> str:
  return f"{expiresAt.isoformat()}#{invitationID}"