from app.core.db import Record, invitationKey, UTCNow
from dataclasses import dataclass, field
from datetime import datetime
from enum import StrEnum
from typing import Any
class MediaStatus(StrEnum):
  pending = "pending"
  ready = "ready"
class MediaKind(StrEnum):
  image = "image"
  audio = "audio"
class MediaMIMEType(StrEnum):
  jpeg = "image/jpeg"
  png = "image/png"
  webp = "image/webp"
  avif = "image/avif"
  mpeg = "audio/mpeg"
  mp3 = "audio/mp3"
  @property
  def kind(self) -> MediaKind:
    return MediaKind(self.value.split("/", 1)[0])
  @property
  def extension(self) -> str:
    return {"image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif"}.get(self.value, "mp3")
pendingMediaIndex = "pendingMedia"
@dataclass
class Media(Record):
  ID: str
  invitationID: str
  kind: str
  storageKey: str
  MIMEType: str
  sizeBytes: int
  status: str = MediaStatus.pending.value
  position: int = 0
  createdAt: datetime = field(default_factory=UTCNow)
  updatedAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    keys: dict[str, Any] = {"PK": invitationKey(self.invitationID), "SK": f"media#{self.ID}"}
    if self.status == MediaStatus.pending.value:
      keys |= {"GSI1PK": pendingMediaIndex, "GSI1SK": self.createdAt.isoformat()}
    return keys