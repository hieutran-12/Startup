from app.modules.referral.models import RewardKind, RewardStatus, WithdrawalStatus
from app.modules.billing.schemas import CreditEntryResponse, OrderResponse
from app.core.types import RequiredSingleLine, SingleLine
from app.modules.auth.schemas import Account
from app.core.schemas import StrictModel
from pydantic import BaseModel, Field
from datetime import date, datetime
from typing import Literal
import uuid
PaymentFilter = Literal["pending", "credited", "dismissed"]
OrderFilter = Literal["pending", "paid", "expired", "cancelled"]
class OverviewResponse(BaseModel):
  users: int
  invitations: int
  publishedInvitations: int
  paidOrders: int
  revenue: int
  revenueThisMonth: int
  pendingPayments: int
  pendingWithdrawals: int
  publishedByProduct: dict[str, int]
class SeriesPoint(BaseModel):
  day: date
  revenue: int
  users: int
  orders: int
  pageViews: int
  visitors: int
  cardViews: int
class SeriesResponse(BaseModel):
  points: list[SeriesPoint]
class AdminPaymentResponse(BaseModel):
  sepayID: int
  amount: int
  content: str
  orderCode: str | None
  gateway: str | None
  referenceCode: str | None
  transactionDate: str | None
  status: Literal["credited", "pending", "dismissed"]
  note: str | None
  resolvedBy: str | None
  resolvedAt: datetime | None
  createdAt: datetime
class AdminUserResponse(BaseModel):
  ID: uuid.UUID
  email: str
  username: str
  credits: int
  hasPassword: bool
  googleLinked: bool
  createdAt: datetime
class AdminUserDetail(AdminUserResponse):
  invitations: int
  entries: list[CreditEntryResponse]
  orders: list[OrderResponse]
class AdminOrderResponse(BaseModel):
  code: str
  username: str | None
  packKey: str
  credits: int
  amount: int
  status: Literal["pending", "paid", "expired", "cancelled"]
  createdAt: datetime
  paidAt: datetime | None
class AdminPaymentPage(BaseModel):
  items: list[AdminPaymentResponse]
  nextCursor: str | None
class AdminUserPage(BaseModel):
  items: list[AdminUserResponse]
  nextCursor: str | None
class AdminOrderPage(BaseModel):
  items: list[AdminOrderResponse]
  nextCursor: str | None
class AdminRewardResponse(BaseModel):
  inviterID: str
  friendID: str
  inviter: str | None
  friend: str | None
  kind: RewardKind
  paid: int
  gold: int
  status: RewardStatus
  note: str | None
  resolvedBy: str | None
  createdAt: datetime
  releaseAt: datetime
class AdminRewardPage(BaseModel):
  items: list[AdminRewardResponse]
  nextCursor: str | None
class AdminWithdrawalResponse(BaseModel):
  ID: str
  userID: str
  username: str | None
  gold: int
  amount: int
  bank: str
  accountNumber: str
  accountName: str
  status: WithdrawalStatus
  note: str | None
  resolvedBy: str | None
  resolvedAt: datetime | None
  createdAt: datetime
class AdminWithdrawalPage(BaseModel):
  items: list[AdminWithdrawalResponse]
  nextCursor: str | None
class WithdrawalPaid(StrictModel):
  note: SingleLine(200) = None
class WithdrawalReject(StrictModel):
  note: RequiredSingleLine(200)
class RewardCancel(StrictModel):
  note: RequiredSingleLine(200)
class CreditAdjust(StrictModel):
  delta: int = Field(ge=-1_000_000, le=1_000_000)
  note: RequiredSingleLine(200)
class PermanentUpdate(StrictModel):
  isPermanent: bool
class PermanentResponse(BaseModel):
  slug: str
  title: str
  isPermanent: bool
  expiresAt: datetime | None
class PaymentCredit(StrictModel):
  account: Account
  credits: int = Field(ge=1, le=1_000_000)
  note: RequiredSingleLine(200)
class PaymentDismiss(StrictModel):
  note: RequiredSingleLine(200)