from app.core.db import ConditionFailed, dynamo, invitationKey, UTCNow
from app.modules.invitations import service as invitationService
from app.modules.guestbook.store import emptyTrash
from app.modules.media.models import Media, pendingMediaIndex
from app.modules.invitations.models import Invitation, expiryIndex
from app.core.storage import getStorage, uploadPrefix
from app.core.config import settings
from app.modules.billing.reconcile import reconcile
from app.modules.referral.service import releaseDue
from app.modules.guestbook.news import sendNews
from app.core.mail import alertAdmin, noticeMail, sendMail
from app.modules.auth.models import getUser
from collections.abc import Callable
from app.core.stats import localZone
from app.core.errors import AppError
from datetime import timedelta
import logging
logger = logging.getLogger(__name__)
reminderDays = (7, 30)
maxRemindersPerRun = 25
maxMailFailures = 3
def removeExpired() -> int:
  storage = getStorage()
  removed = 0
  for item in dynamo.query(expiryIndex, before=UTCNow().isoformat()):
    bundle = invitationService.loadBundle(item["invitationID"])
    try:
      if bundle and not bundle.invitation.isExpired:
        invitationService.moveExpiry(bundle.invitation, item["SK"])
        continue
      if bundle:
        invitationService.removeBundle(bundle, storage)
      else:
        dynamo.delete(expiryIndex, item["SK"])
    except ConditionFailed:
      continue
    removed += 1
  return removed
def remindExpiring() -> int:
  now = UTCNow()
  horizon = now + timedelta(days=max(reminderDays))
  sent = failures = 0
  for item in dynamo.query(expiryIndex, before=horizon.isoformat()):
    if sent >= maxRemindersPerRun:
      break
    found = dynamo.get(invitationKey(item["invitationID"]), "meta")
    invitation = Invitation.fromItem(found) if found else None
    if invitation is None or invitation.isExpired:
      continue
    expiresAt = invitation.expiresAt
    if expiresAt is None or expiresAt > horizon:
      invitationService.moveExpiry(invitation, item["SK"])
      continue
    days = next(days for days in reminderDays if expiresAt <= now + timedelta(days=days))
    if item.get("reminded", days + 1) <= days:
      continue
    owner = getUser(invitation.ownerID)
    if owner is None:
      continue
    day = expiresAt.astimezone(localZone).strftime("%d.%m.%Y")
    lines = [f"Thiệp “{invitation.title}” Của Bạn Có Hiệu Lực Đến Ngày {day}.", "Sau Ngày Đó, Thiệp Cùng Toàn Bộ Ảnh & Nhạc Sẽ Tự Động Bị Xóa & Không Khôi Phục Được.", "Nếu Muốn Giữ Thiệp Vĩnh Viễn, Hãy Liên Hệ Chúng Tôi Trước Ngày Này."]
    try:
      sendMail(owner.email, *noticeMail(f"Thiệp Của Bạn Sẽ Hết Hạn Ngày {day}", lines, "Liên Hệ Giữ Thiệp", "/contact"))
    except AppError:
      failures += 1
      if failures >= maxMailFailures:
        break
      continue
    try:
      dynamo.update(expiryIndex, item["SK"], "SET #reminded = :days", {":days": days}, "attribute_exists(PK)")
    except ConditionFailed:
      pass
    sent += 1
  return sent
def removeStaleFiles() -> str:
  storage = getStorage()
  cutoff = UTCNow() - timedelta(hours=settings.cleanupRetentionHours)
  pending: list[Media] = []
  for item in dynamo.query(pendingMediaIndex, index="GSI1"):
    media = Media.fromItem(item)
    if item["GSI1SK"] >= cutoff.isoformat():
      continue
    try:
      dynamo.delete(invitationKey(media.invitationID), f"media#{media.ID}", "#status = :pending", {":pending": "pending"})
    except ConditionFailed:
      continue
    pending.append(media)
  storage.delete([media.storageKey for media in pending])
  byInvitation: dict[str, list[str]] = {}
  for stored in storage.listObjects(f"{uploadPrefix}/"):
    parts = stored.key.split("/")
    if stored.lastModified < cutoff and len(parts) == 3:
      byInvitation.setdefault(parts[1], []).append(stored.key)
  orphans: list[str] = []
  for invitationID, keys in byInvitation.items():
    known = {item["SK"] for item in dynamo.query(invitationKey(invitationID), "media#")}
    orphans += [key for key in keys if f"media#{key.rsplit('/', 1)[1].split('.', 1)[0]}" not in known]
  storage.delete(orphans)
  return f"{len(pending)} Tải Dở, {len(orphans)} Mồ Côi"
def run() -> str:
  jobs: tuple[tuple[str, Callable[[], int | str]], ...] = (("Đối Soát Tiền", reconcile), ("Cộng Thưởng", releaseDue), ("Báo Khách Mới", sendNews), ("Xóa Thiệp Hết Hạn", removeExpired), ("Dọn Sổ Khách", emptyTrash), ("Dọn File", removeStaleFiles), ("Nhắc Thiệp Sắp Hết Hạn", remindExpiring))
  results: list[str] = []
  failed: list[str] = []
  for name, job in jobs:
    try:
      results.append(f"{name}: {job()}")
    except Exception as exc:
      logger.exception("Việc Hằng Đêm Bị Lỗi: %s", name)
      failed.append(f"{name}: {type(exc).__name__}")
  if failed:
    alertAdmin("Việc Hằng Đêm Bị Lỗi", ["Các Việc Sau Chưa Chạy Xong Đêm Nay, Hệ Thống Sẽ Thử Lại Vào Đêm Mai:", *failed])
  return " · ".join([*results, *(f"Lỗi {item}" for item in failed)])