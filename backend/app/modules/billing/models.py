from app.core.db import GoldRecord, Record, epoch, newID, userKey, UTCNow
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from enum import StrEnum
from typing import Any, ClassVar
goldValue = 100
minExact = 100
maxExact = 100_000
unpaidOrderRetention = timedelta(days=30)
@dataclass(frozen=True)
class Pack:
  credits: int
  amount: int
class PackKey(StrEnum):
  gold290 = "gold290"
  gold490 = "gold490"
  gold1290 = "gold1290"
  gold2190 = "gold2190"
  gold5240 = "gold5240"
  exact = "exact"
  pack6 = "pack6"
  pack10 = "pack10"
  pack20 = "pack20"
  pack50 = "pack50"
packs = {PackKey.gold290: Pack(credits=290, amount=29000), PackKey.gold490: Pack(credits=490, amount=49000), PackKey.gold1290: Pack(credits=1290, amount=129000), PackKey.gold2190: Pack(credits=2190, amount=209000), PackKey.gold5240: Pack(credits=5240, amount=499000)}
class OrderStatus(StrEnum):
  pending = "pending"
  paid = "paid"
  cancelled = "cancelled"
class CreditReason(StrEnum):
  purchase = "purchase"
  publish = "publish"
  adjustment = "adjustment"
  reward = "reward"
  withdrawal = "withdrawal"
@dataclass
class Order(GoldRecord):
  goldFields: ClassVar[dict[str, str]] = {"credits": "gold"}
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
class CreditEntry(GoldRecord):
  goldFields: ClassVar[dict[str, str]] = {"delta": "goldDelta", "balance": "goldBalance"}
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