from pydantic import BaseModel, ValidationError, computed_field, model_validator
from app.core.types import Choice, HTTPURL, ISODate, LocalTime, SingleLine
from app.modules.events.models import EventType, HostSide, defaultNames
from app.core.schemas import StrictModel, fieldError
from pydantic_core import InitErrorDetails
from datetime import date, datetime
from app.core.lunar import toLunar
from typing import Self
import uuid
class EventFields(StrictModel):
  eventType: Choice(EventType)
  hostSide: Choice(HostSide)
  eventName: SingleLine(120) = None
  eventDate: ISODate | None = None
  startTime: LocalTime | None = None
  venueName: SingleLine(200) = None
  address: SingleLine(500) = None
  mapsURL: HTTPURL(2048) = None
  @model_validator(mode="after")
  def checkRules(self) -> Self:
    errors: list[InitErrorDetails] = []
    if self.eventType == EventType.familyCeremony and self.hostSide == HostSide.both:
      errors.append(fieldError(("hostSide",), "invalidChoice", "Lễ Gia Tiên Phải Thuộc Nhà Trai Hoặc Nhà Gái", self.hostSide))
    if self.eventType == EventType.other and self.eventName is None:
      errors.append(fieldError(("eventName",), "required", "Sự Kiện Loại Khác Cần Có Tên", None))
    if errors:
      raise ValidationError.from_exception_data(type(self).__name__, errors)
    return self
eventFields = tuple(EventFields.model_fields)
class EventUpdate(StrictModel):
  eventType: Choice(EventType) = None
  hostSide: Choice(HostSide) = None
  eventName: SingleLine(120) = None
  eventDate: ISODate | None = None
  startTime: LocalTime | None = None
  venueName: SingleLine(200) = None
  address: SingleLine(500) = None
  mapsURL: HTTPURL(2048) = None
class LunarDateResponse(BaseModel):
  day: int
  month: int
  year: int
  isLeapMonth: bool
  yearName: str
class PublicEventResponse(BaseModel):
  ID: uuid.UUID
  eventType: str
  hostSide: str
  eventName: str | None
  eventDate: date | None
  startTime: LocalTime | None
  venueName: str | None
  address: str | None
  mapsURL: str | None
  @computed_field
  @property
  def displayName(self) -> str:
    return self.eventName or defaultNames[(EventType(self.eventType), HostSide(self.hostSide))]
  @computed_field
  @property
  def lunarDate(self) -> LunarDateResponse | None:
    return LunarDateResponse.model_validate(toLunar(self.eventDate), from_attributes=True) if self.eventDate else None
class EventResponse(PublicEventResponse):
  position: int
  createdAt: datetime
  updatedAt: datetime