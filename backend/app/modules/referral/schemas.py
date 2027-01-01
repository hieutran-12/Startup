from app.modules.referral.models import RewardKind, RewardStatus, WithdrawalStatus, minWithdrawal
from app.core.types import RequiredSingleLine
from app.core.schemas import StrictModel
from pydantic import BaseModel, Field
from datetime import datetime
class RewardResponse(BaseModel):
  friend: str
  kind: RewardKind
  gold: int
  status: RewardStatus
  createdAt: datetime
  releaseAt: datetime
class WithdrawalCreate(StrictModel):
  gold: int = Field(ge=minWithdrawal, le=1_000_000)
  bank: RequiredSingleLine(60)
  accountNumber: str = Field(pattern=r"^[0-9]{6,19}$")
  accountName: RequiredSingleLine(80)
class WithdrawalResponse(BaseModel):
  ID: str
  gold: int
  amount: int
  bank: str
  accountEnd: str
  status: WithdrawalStatus
  note: str | None
  createdAt: datetime
  resolvedAt: datetime | None
class ReferralResponse(BaseModel):
  code: str
  friends: int
  pendingGold: int
  approvedGold: int
  rewards: list[RewardResponse]
  withdrawable: int
  minWithdrawal: int
  withdrawals: list[WithdrawalResponse]