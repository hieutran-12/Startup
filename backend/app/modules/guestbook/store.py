from app.core.db import ConditionFailed, Record, UTCNow, deleteOp, dynamo, putOp, updateOp
from app.modules.guestbook.models import bookKey, countsKey, newsKey, trashKey
from app.core.errors import badRequest, conflict
from random import uniform
from typing import Any
from time import sleep
import logging
logger = logging.getLogger(__name__)
maxAttempts = 8
batchSize = 100
def newsOp(invitationID: str, SK: str) -> dict[str, Any]:
  return putOp({"PK": newsKey, "SK": f"{invitationID}/{SK}", "at": UTCNow()})
def insert(invitationID: str, record: Record, kind: str, limit: int, fullMessage: str) -> bool:
  count = updateOp(bookKey(invitationID), countsKey, f"ADD #{kind} :one", {":one": 1, ":limit": limit}, f"attribute_not_exists(#{kind}) OR #{kind} < :limit")
  for attempt in range(maxAttempts):
    try:
      dynamo.transact([putOp(record.item(), "attribute_not_exists(PK)"), count, newsOp(invitationID, record.dbKeys()["SK"])])
    except ConditionFailed as exc:
      if exc.failedAt(0):
        return False
      if exc.failedAt(1):
        raise badRequest("guestbookFull", fullMessage) from exc
      sleep(uniform(0, 0.04 * (attempt + 1)))
      continue
    return True
  raise conflict("guestbookBusy", "Đang Có Nhiều Người Cùng Gửi, Vui Lòng Thử Lại")
def remove(invitationID: str, SK: str, kind: str) -> bool:
  for attempt in range(maxAttempts):
    try:
      dynamo.transact([deleteOp(bookKey(invitationID), SK, "attribute_exists(PK)"), updateOp(bookKey(invitationID), countsKey, f"ADD #{kind} :one", {":one": -1})])
    except ConditionFailed as exc:
      if exc.failedAt(0):
        return False
      sleep(uniform(0, 0.04 * (attempt + 1)))
      continue
    return True
  raise conflict("guestbookBusy", "Đang Có Nhiều Người Cùng Gửi, Vui Lòng Thử Lại")
def trashOp(invitationID: str) -> dict[str, Any]:
  return putOp({"PK": trashKey, "SK": invitationID})
def purge(invitationID: str) -> None:
  keys = [item["SK"] for item in dynamo.query(bookKey(invitationID))]
  for start in range(0, len(keys), batchSize):
    dynamo.transact([deleteOp(bookKey(invitationID), SK) for SK in keys[start:start + batchSize]])
  dynamo.delete(trashKey, invitationID)
def tryPurge(invitationID: str) -> None:
  try:
    purge(invitationID)
  except Exception:
    logger.exception("Chưa Xóa Hết Sổ Khách Của Thiệp Đã Xóa, Việc Hằng Đêm Sẽ Xóa Tiếp")
def emptyTrash() -> int:
  removed = dynamo.query(trashKey)
  for item in removed:
    purge(item["SK"])
  return len(removed)