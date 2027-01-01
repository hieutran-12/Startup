from app.modules.billing.models import CreditReason, PackKey, maxExact, minExact
from pydantic import BaseModel, ConfigDict, Field
from app.core.schemas import StrictModel
from app.core.types import Choice
from datetime import datetime
from typing import Literal
import uuid
class OrderCreate(StrictModel):
  packKey: Choice(PackKey)
  credits: int | None = Field(default=None, ge=minExact, le=maxExact)
  replace: bool = False
class OrderResponse(BaseModel):
  ID: str
  code: str
  packKey: PackKey
  credits: int
  amount: int
  status: Literal["pending", "paid", "expired", "cancelled"]
  createdAt: datetime
  expiresAt: datetime
  paidAt: datetime | None
  bank: str
  accountNumber: str
  accountName: str
  QRURL: str
class CreditEntryResponse(BaseModel):
  model_config = ConfigDict(from_attributes=True)
  ID: uuid.UUID
  delta: int
  balance: int
  reason: CreditReason
  orderCode: str | None
  invitationID: uuid.UUID | None
  note: str | None
  createdAt: datetime
class SepayWebhook(BaseModel):
  model_config = ConfigDict(extra="ignore")
  ID: int = Field(alias="id")
  gateway: str | None = None
  transactionDate: str | None = None
  accountNumber: str | None = None
  code: str | None = None
  content: str | None = None
  transferType: str
  transferAmount: int
  referenceCode: str | None = None
  description: str | None = None
class WebhookResponse(BaseModel):
  success: bool