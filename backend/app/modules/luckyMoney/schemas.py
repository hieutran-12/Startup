from app.modules.luckyMoney.engine import denominations, maxBudget, maxEnvelopes, maxGuests
from pydantic import AfterValidator, BaseModel, Field
from app.core.types import RequiredSingleLine
from pydantic_core import PydanticCustomError
from app.core.schemas import StrictModel
from datetime import datetime
from typing import Annotated
def parseDenomination(value: int) -> int:
  if value not in denominations:
    raise PydanticCustomError("invalidChoice", "Mệnh Giá Này Không Có Trong Danh Sách")
  return value
class PrizeUpdate(StrictModel):
  value: Annotated[int, AfterValidator(parseDenomination)]
  count: int = Field(ge=0, le=maxEnvelopes)
class GuestUpdate(StrictModel):
  code: RequiredSingleLine(12) | None = None
  name: RequiredSingleLine(60)
class LuckyMoneyUpdate(StrictModel):
  budget: int = Field(ge=0, le=maxBudget)
  prizes: list[PrizeUpdate] = Field(max_length=len(denominations))
  guests: list[GuestUpdate] = Field(max_length=maxGuests)
class GuestCode(StrictModel):
  code: RequiredSingleLine(12)
class PrizeResponse(BaseModel):
  value: int
  count: int
  left: int
class GuestResponse(BaseModel):
  code: str
  name: str
  amount: int | None
  drawnAt: datetime | None
class LuckyMoneyResponse(BaseModel):
  version: int
  budget: int
  prizes: list[PrizeResponse]
  guests: list[GuestResponse]
class LuckyStateResponse(BaseModel):
  name: str
  amount: int | None
  soldOut: bool