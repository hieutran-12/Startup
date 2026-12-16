from app.core.db import ConditionFailed, dynamo, invitationKey, UTCNow
from app.modules.invitations import service as invitationService
from app.modules.media.models import Media, pendingMediaIndex
from app.modules.invitations.models import expiryIndex
from app.core.storage import getStorage, uploadPrefix
from app.core.config import settings
from datetime import timedelta
def removeExpired() -> int:
  storage = getStorage()
  removed = 0
  for item in dynamo.query(expiryIndex, before=UTCNow().isoformat()):
    bundle = invitationService.loadBundle(item["invitationID"])
    try:
      if bundle:
        invitationService.removeBundle(bundle, storage)
      else:
        dynamo.delete(expiryIndex, item["SK"])
    except ConditionFailed:
      continue
    removed += 1
  return removed
def run() -> str:
  expired = removeExpired()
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
  return f"Đã Dọn: {expired} Thiệp Hết Hạn, {len(pending)} File Tải Dở, {len(orphans)} File Mồ Côi"