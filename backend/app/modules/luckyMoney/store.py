from app.core.db import ConditionFailed, Record, deleteOp, dynamo, invitationKey, UTCNow
from app.modules.luckyMoney.engine import Prize
from app.core.errors import AppError, conflict
from dataclasses import dataclass, field
from collections.abc import Callable
from datetime import datetime
from random import uniform
from typing import Any
from time import sleep
poolKey = "lucky"
maxAttempts = 24
@dataclass
class Pool(Record):
  """Cả quỹ lì xì & danh sách khách nằm trong một bản ghi, nên mỗi lần ghi có điều kiện revision là một lần trao nguyên vẹn"""
  invitationID: str
  budget: int
  prizes: list[dict[str, int]]
  guests: dict[str, dict[str, Any]]
  version: int = 1
  revision: int = 1
  createdAt: datetime = field(default_factory=UTCNow)
  def dbKeys(self) -> dict[str, Any]:
    return {"PK": invitationKey(self.invitationID), "SK": poolKey}
  def getPrizes(self) -> list[Prize]:
    return [Prize(**prize) for prize in self.prizes]
  def setPrizes(self, prizes: list[Prize]) -> None:
    self.prizes = [{"value": prize.value, "count": prize.count, "left": prize.left} for prize in prizes]
def load(invitationID: str) -> Pool | None:
  item = dynamo.get(invitationKey(invitationID), poolKey)
  return Pool.fromItem(item) if item else None
def isReady(invitationID: str) -> bool:
  pool = load(invitationID)
  return pool is not None and bool(pool.guests)
def deletePoolOp(invitationID: str) -> dict[str, Any]:
  return deleteOp(invitationKey(invitationID), poolKey)
def busy() -> AppError:
  return conflict("luckyBusy", "Đang Có Nhiều Người Cùng Rút, Vui Lòng Thử Lại")
def change[T](invitationID: str, mutate: Callable[[Pool | None], tuple[Pool | None, T]]) -> T:
  """Đọc bản mới nhất, tính lại rồi ghi; ai ghi sau thấy revision đã đổi sẽ đọc và tính lại từ đầu"""
  for attempt in range(maxAttempts):
    current = load(invitationID)
    expected = current.revision if current else None
    changed, result = mutate(current)
    if changed is None:
      return result
    try:
      if expected is None:
        dynamo.put(changed.item(), "attribute_not_exists(PK)")
      else:
        changed.revision = expected + 1
        dynamo.put(changed.item(), "#revision = :revision", {":revision": expected})
    except ConditionFailed:
      sleep(uniform(0, min(0.25, 0.02 * (attempt + 1))))
      continue
    return result
  raise busy()