from app.core.types import MultiLine, RequiredSingleLine
from app.core.schemas import StrictModel
from pydantic import BaseModel, Field
from datetime import datetime
maxPeople = 20
class ReplyUpdate(StrictModel):
  name: RequiredSingleLine(100)
  coming: bool
  people: int = Field(ge=0, le=maxPeople)
  isPublic: bool = False
class WishCreate(StrictModel):
  name: RequiredSingleLine(60)
  text: MultiLine(500) = None
class WishUpdate(StrictModel):
  hidden: bool
class ReplyResponse(BaseModel):
  ID: str
  name: str
  coming: bool
  people: int
  updatedAt: datetime
class WishResponse(BaseModel):
  ID: str
  name: str
  text: str
  createdAt: datetime
class HostWishResponse(WishResponse):
  hidden: bool
class WishesResponse(BaseModel):
  wishes: list[WishResponse]
  hasMore: bool
  coming: list[str]
class GuestbookResponse(BaseModel):
  replies: list[ReplyResponse]
  wishes: list[HostWishResponse]