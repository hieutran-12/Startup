from app.core.db import GoldRecord, Record, dynamo, epoch, userKey, UTCNow
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from app.core.config import settings
from enum import StrEnum
from typing import Any, ClassVar
usersListing = "users"
class CodePurpose(StrEnum):
  register = "register"
  reset = "reset"
@dataclass
class User(GoldRecord):
  goldFields: ClassVar[dict[str, str]] = {"credits": "gold"}
  ID: str
  email: str
  username: str
  passwordHash: str | None = None
  googleSub: str | None = None
  credits: int = 0
  paidGold: int = 0
  rewardGold: int = 0
  referralCode: str | None = None
  referredBy: str | None = None
  createdAt: datetime = field(default_factory=UTCNow)
  updatedAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": userKey(self.ID), "SK": "profile", "GSI2PK": usersListing, "GSI2SK": self.createdAt.isoformat(), "GSI3PK": usersListing, "GSI3SK": self.email}
  @property
  def hasPassword(self) -> bool:
    return self.passwordHash is not None
  @property
  def isAdmin(self) -> bool:
    return self.email == settings.adminAddress
@dataclass
class Session(Record):
  userID: str
  tokenHash: str
  expiresAt: datetime
  revokedAt: datetime | None = None
  createdAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": userKey(self.userID), "SK": sessionKey(self.tokenHash), "TTL": epoch(self.expiresAt + timedelta(days=1))}
@dataclass
class EmailCode(Record):
  email: str
  purpose: str
  codeHash: str
  expiresAt: datetime
  attempts: int = 0
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": codeKey(self.purpose, self.email), "SK": "code", "TTL": epoch(self.expiresAt)}
def sessionKey(tokenHash: str) -> str:
  return f"session#{tokenHash}"
def codeKey(purpose: str, email: str) -> str:
  return f"code#{purpose}#{email}"
def getUser(userID: str) -> User | None:
  item = dynamo.get(userKey(userID), "profile")
  return User.fromItem(item) if item else None
def userBy(kind: str, value: str) -> User | None:
  userID = dynamo.claimedBy(kind, value)
  return getUser(userID) if userID else None