from app.core.db import ConditionFailed, Record, UTCNow, deleteOp, dynamo, invitationKey
from app.core.errors import AppError, badRequest, conflict, notFound
from dataclasses import dataclass, field
from collections.abc import Callable, Sequence
from datetime import datetime, timedelta
from random import uniform
from typing import Any
from time import sleep
import secrets
guestsKey = "guests"
codeAlphabet = "23456789abcdefghijkmnpqrstuvwxyz"
codeLength = 8
maxGuests = 500
maxAttempts = 8
@dataclass
class GuestList(Record):
  invitationID: str
  guests: dict[str, dict[str, Any]] = field(default_factory=dict)
  revision: int = 0
  updatedAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": invitationKey(self.invitationID), "SK": guestsKey}
def load(invitationID: str) -> GuestList:
  item = dynamo.get(invitationKey(invitationID), guestsKey)
  return GuestList.fromItem(item) if item else GuestList(invitationID)
def deleteGuestsOp(invitationID: str) -> dict[str, Any]:
  return deleteOp(invitationKey(invitationID), guestsKey)
def busy() -> AppError:
  return conflict("guestsBusy", "Danh Sách Khách Đang Được Cập Nhật, Vui Lòng Thử Lại")
def change(invitationID: str, mutate: Callable[[dict[str, dict[str, Any]]], None]) -> GuestList:
  for attempt in range(maxAttempts):
    current = load(invitationID)
    expected = current.revision
    mutate(current.guests)
    current.revision += 1
    current.updatedAt = UTCNow()
    try:
      if expected:
        dynamo.put(current.item(), "#revision = :revision", {":revision": expected})
      else:
        dynamo.put(current.item(), "attribute_not_exists(PK)")
    except ConditionFailed:
      sleep(uniform(0, 0.03 * (attempt + 1)))
      continue
    return current
  raise busy()
def nameKey(name: str, side: str | None) -> tuple[str, str | None]:
  return name.casefold(), side
def insert(guests: dict[str, dict[str, Any]], names: Sequence[str], side: str | None) -> None:
  if len(guests) + len(names) > maxGuests:
    raise badRequest("tooManyGuests", f"Mỗi Thiệp Mời Theo Tên Tối Đa {maxGuests} Khách, Hiện Đã Có {len(guests)}")
  now = UTCNow()
  for position, name in enumerate(names):
    code = "".join(secrets.choice(codeAlphabet) for _ in range(codeLength))
    guests[code] = {"name": name, "side": side, "createdAt": (now - timedelta(microseconds=position)).isoformat(timespec="microseconds")}
def add(invitationID: str, name: str, side: str | None) -> GuestList:
  return change(invitationID, lambda guests: insert(guests, [name], side))
def addMany(invitationID: str, names: Sequence[str], side: str | None) -> GuestList:
  def mutate(guests: dict[str, dict[str, Any]]) -> None:
    seen = {nameKey(guest["name"], guest.get("side")) for guest in guests.values()}
    fresh: list[str] = []
    for name in names:
      if nameKey(name, side) not in seen:
        seen.add(nameKey(name, side))
        fresh.append(name)
    insert(guests, fresh, side)
  return change(invitationID, mutate)
def remove(invitationID: str, code: str) -> GuestList:
  def mutate(guests: dict[str, dict[str, Any]]) -> None:
    if guests.pop(code, None) is None:
      raise notFound("guestNotFound", "Không Tìm Thấy Khách Này")
  return change(invitationID, mutate)