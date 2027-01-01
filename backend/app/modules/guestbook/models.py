from app.core.db import Record, UTCNow
from dataclasses import dataclass, field
from datetime import datetime
from typing import Any
trashKey = "bookTrash"
newsKey = "guestNews"
countsKey = "counts"
def bookKey(invitationID: str) -> str:
  return f"book#{invitationID}"
def wishIndex(invitationID: str) -> str:
  return f"wishes#{invitationID}"
@dataclass
class Reply(Record):
  ID: str
  invitationID: str
  name: str
  coming: bool
  people: int
  isPublic: bool = False
  createdAt: datetime = field(default_factory=UTCNow)
  updatedAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": bookKey(self.invitationID), "SK": f"reply#{self.ID}"}
@dataclass
class Wish(Record):
  ID: str
  invitationID: str
  name: str
  text: str
  hidden: bool = False
  createdAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    shown = {} if self.hidden else {"GSI1PK": wishIndex(self.invitationID), "GSI1SK": f"{self.createdAt.isoformat()}#{self.ID}"}
    return {"PK": bookKey(self.invitationID), "SK": f"wish#{self.ID}", **shown}