from app.core.db import Record, newID, userKey, UTCNow
from app.modules.billing.models import listing
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from enum import StrEnum
from typing import Any
import re
discountPercent = 10
holdTime = timedelta(days=7)
codeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
codePattern = re.compile(rf"[{codeAlphabet}]{{6}}")
class RewardKind(StrEnum):
  first = "first"
  second = "second"
rewardPercents = {RewardKind.first: 15, RewardKind.second: 10}
class RewardStatus(StrEnum):
  pending = "pending"
  approved = "approved"
  cancelled = "cancelled"
@dataclass
class Friend(Record):
  inviterID: str
  friendID: str
  createdAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": userKey(self.inviterID), "SK": f"friend#{self.friendID}"}
@dataclass
class Reward(Record):
  inviterID: str
  friendID: str
  kind: str
  invitationID: str
  paid: int
  gold: int
  status: str = RewardStatus.pending.value
  note: str | None = None
  resolvedBy: str | None = None
  resolvedAt: datetime | None = None
  createdAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": userKey(self.inviterID), "SK": rewardKey(self.friendID, self.kind), "GSI2PK": listing("rewards", self.status), "GSI2SK": self.createdAt.isoformat()}
  @property
  def releaseAt(self) -> datetime:
    return self.createdAt + holdTime
def rewardKey(friendID: str, kind: str) -> str:
  return f"reward#{friendID}#{kind}"
minWithdrawal = 500
activeWithdrawalKey = "activeWithdrawal"
class WithdrawalStatus(StrEnum):
  pending = "pending"
  paid = "paid"
  rejected = "rejected"
@dataclass
class Withdrawal(Record):
  userID: str
  gold: int
  amount: int
  bank: str
  accountNumber: str
  accountName: str
  ID: str = field(default_factory=newID)
  status: str = WithdrawalStatus.pending.value
  note: str | None = None
  resolvedBy: str | None = None
  resolvedAt: datetime | None = None
  createdAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": userKey(self.userID), "SK": withdrawalKey(self.ID), "GSI2PK": listing("withdrawals", self.status), "GSI2SK": self.createdAt.isoformat()}
def withdrawalKey(withdrawalID: str) -> str:
  return f"withdrawal#{withdrawalID}"