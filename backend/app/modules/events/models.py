from app.core.db import Record, invitationKey, UTCNow
from datetime import date, datetime, time
from dataclasses import dataclass, field
from collections.abc import Iterable
from enum import StrEnum
from typing import Any
class EventType(StrEnum):
  engagement = "engagement"
  familyCeremony = "familyCeremony"
  religiousCeremony = "religiousCeremony"
  reception = "reception"
  party = "party"
  meetup = "meetup"
  other = "other"
class HostSide(StrEnum):
  groom = "groom"
  bride = "bride"
  both = "both"
@dataclass
class Event(Record):
  ID: str
  invitationID: str
  eventType: str
  hostSide: str
  eventName: str | None = None
  eventDate: date | None = None
  startTime: time | None = None
  venueName: str | None = None
  address: str | None = None
  mapsURL: str | None = None
  position: int = 0
  createdAt: datetime = field(default_factory=UTCNow)
  updatedAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": invitationKey(self.invitationID), "SK": f"event#{self.ID}"}
defaultNames: dict[tuple[EventType, HostSide], str] = {
  (EventType.engagement, HostSide.groom): "Lễ Ăn Hỏi",
  (EventType.engagement, HostSide.bride): "Lễ Ăn Hỏi",
  (EventType.engagement, HostSide.both): "Lễ Ăn Hỏi",
  (EventType.familyCeremony, HostSide.groom): "Lễ Thành Hôn",
  (EventType.familyCeremony, HostSide.bride): "Lễ Vu Quy",
  (EventType.religiousCeremony, HostSide.groom): "Lễ Cưới",
  (EventType.religiousCeremony, HostSide.bride): "Lễ Cưới",
  (EventType.religiousCeremony, HostSide.both): "Lễ Cưới",
  (EventType.reception, HostSide.groom): "Tiệc Cưới Nhà Trai",
  (EventType.reception, HostSide.bride): "Tiệc Cưới Nhà Gái",
  (EventType.reception, HostSide.both): "Tiệc Cưới",
  (EventType.party, HostSide.both): "Tiệc Sinh Nhật",
  (EventType.meetup, HostSide.both): "Lời Hẹn",
}
def sortEvents(events: Iterable[Event]) -> list[Event]:
  return sorted(events, key=lambda event: (event.eventDate is None, event.eventDate or date.min, event.startTime is None, event.startTime or time.min, event.position, event.createdAt, event.ID))