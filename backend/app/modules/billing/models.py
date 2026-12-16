from app.core.db import Record, epoch, newID, userKey, UTCNow
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from enum import StrEnum
from typing import Any
unpaidOrderRetention = timedelta(days=30)
@dataclass(frozen=True)
class Pack:
  credits: int
  amount: int
class PackKey(StrEnum):
  pack6 = "pack6"
  pack10 = "pack10"
  pack20 = "pack20"
  pack50 = "pack50"
packs = {PackKey.pack6: Pack(credits=6, amount=29000), PackKey.pack10: Pack(credits=10, amount=49000), PackKey.pack20: Pack(credits=20, amount=89000), PackKey.pack50: Pack(credits=50, amount=199000)}
class OrderStatus(StrEnum):
  pending = "pending"
  paid = "paid"
  cancelled = "cancelled"
class CreditReason(StrEnum):
  purchase = "purchase"
  publish = "publish"
  adjustment = "adjustment"
@dataclass
class Order(Record):
  code: str
  userID: str
  packKey: str
  credits: int
  amount: int
  expiresAt: datetime
  status: str = OrderStatus.pending.value
  paidAt: datetime | None = None
  createdAt: datetime = field(default_factory=UTCNow)
  updatedAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    keys: dict[str, Any] = {"PK": orderKey(self.code), "SK": "order", "GSI1PK": ordersIndex(self.userID), "GSI1SK": self.createdAt.isoformat(), "GSI2PK": listing("orders", self.status), "GSI2SK": self.createdAt.isoformat()}
    if self.status != OrderStatus.paid.value:
      keys["TTL"] = epoch(self.expiresAt + unpaidOrderRetention)
    return keys
@dataclass
class Payment(Record):
  sepayID: int
  amount: int
  content: str
  orderCode: str | None = None
  gateway: str | None = None
  referenceCode: str | None = None
  transactionDate: str | None = None
  applied: bool = False
  dismissed: bool = False
  note: str | None = None
  resolvedBy: str | None = None
  resolvedAt: datetime | None = None
  createdAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": paymentKey(self.sepayID), "SK": "payment", "GSI2PK": listing("payments", self.status), "GSI2SK": self.createdAt.isoformat()}
  @property
  def status(self) -> str:
    return "credited" if self.applied else "dismissed" if self.dismissed else "pending"
@dataclass
class CreditEntry(Record):
  userID: str
  delta: int
  balance: int
  reason: str
  ID: str = field(default_factory=newID)
  orderCode: str | None = None
  invitationID: str | None = None
  note: str | None = None
  createdAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": userKey(self.userID), "SK": f"credit#{self.createdAt.isoformat()}#{self.ID}"}
def orderKey(code: str) -> str:
  return f"order#{code}"
def ordersIndex(userID: str) -> str:
  return f"orders#{userID}"
@dataclass
class ActiveOrder(Record):
  userID: str
  code: str
  expiresAt: datetime
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": userKey(self.userID), "SK": activeOrderKey, "TTL": epoch(self.expiresAt + timedelta(days=1))}
activeOrderKey = "activeOrder"
def paymentKey(sepayID: int) -> str:
  return f"payment#{sepayID}"
def listing(kind: str, status: str) -> str:
  return f"{kind}#{status}"