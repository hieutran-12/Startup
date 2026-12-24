from app.modules.media.schemas import MediaResponse, UploadURLRequest, UploadURLResponse, maxSizeBytes
from app.core.db import ConditionFailed, deleteOp, dynamo, invitationKey, newID, updateOp, UTCNow
from app.modules.invitations.models import Invitation, mediaColumns
from app.modules.media.models import Media, MediaKind, MediaStatus
from app.modules.invitations import service as invitationService
from app.core.errors import AppError, badRequest, notFound
from app.modules.products.registry import productOf
from app.core.storage import Storage, uploadPrefix
from app.core.revision import revisionConflict
from app.modules.auth.models import User
from typing import Any
maxAttempts = 3
galleryPhotos = 30
audioFiles = 1
def toResponse(media: Media, storage: Storage) -> MediaResponse:
  return MediaResponse(ID=media.ID, kind=media.kind, URL=storage.publicURL(media.storageKey), position=media.position)
def mediaNotFound() -> AppError:
  return notFound("mediaNotFound", "Không Tìm Thấy File")
def getMedia(invitationID: str, mediaID: str) -> Media:
  item = dynamo.get(invitationKey(invitationID), f"media#{mediaID}")
  if item is None:
    raise mediaNotFound()
  return Media.fromItem(item)
def createUpload(owner: User, invitationID: str, data: UploadURLRequest, storage: Storage) -> UploadURLResponse:
  kind = data.contentType.kind
  bundle = invitationService.getOwnedBundle(owner, invitationID)
  sameKind = [media for media in bundle.media if media.kind == kind.value]
  limit = galleryPhotos + len(productOf(bundle.invitation.product).photoSlots) if kind == MediaKind.image else audioFiles
  replaced = str(data.replaces) if data.replaces else None
  inSlot = replaced is not None and any(getattr(bundle.invitation, column) == replaced for column in mediaColumns)
  if len([media for media in sameKind if not (inSlot and media.ID == replaced)]) >= limit:
    raise badRequest("mediaLimit", f"Album Tối Đa {galleryPhotos} Ảnh" if kind == MediaKind.image else f"Mỗi Thiệp Tối Đa {audioFiles} File Nhạc")
  mediaID = newID()
  media = Media(ID=mediaID, invitationID=bundle.invitation.ID, kind=kind.value, storageKey=f"{uploadPrefix}/{bundle.invitation.ID}/{mediaID}.{data.contentType.extension}", MIMEType=data.contentType.value, sizeBytes=data.sizeBytes, position=max((item.position for item in sameKind), default=-1) + 1)
  dynamo.put(media.item(), "attribute_not_exists(PK)")
  return UploadURLResponse(mediaID=media.ID, uploadURL=storage.presignPut(media.storageKey, media.MIMEType, media.sizeBytes), headers={"Content-Type": media.MIMEType})
def completeUpload(owner: User, invitationID: str, mediaID: str, storage: Storage) -> Media:
  invitationService.getOwned(owner, invitationID)
  media = getMedia(invitationID, mediaID)
  if media.status == MediaStatus.ready:
    return media
  info = storage.head(media.storageKey)
  if info is None:
    raise badRequest("uploadNotFound", "Chưa Thấy File Trên Máy Chủ, Hãy Tải Lên Lại")
  if info.sizeBytes > maxSizeBytes(MediaKind(media.kind)) or (info.contentType is not None and info.contentType.lower() != media.MIMEType):
    storage.delete([media.storageKey])
    dynamo.delete(invitationKey(invitationID), f"media#{media.ID}")
    raise badRequest("invalidUpload", "File Không Hợp Lệ (Sai Định Dạng Hoặc Quá Dung Lượng)")
  media.sizeBytes = info.sizeBytes
  media.status = MediaStatus.ready.value
  media.updatedAt = UTCNow()
  try:
    dynamo.put(media.item(), "attribute_exists(PK)")
  except ConditionFailed as exc:
    raise mediaNotFound() from exc
  return media
def listMedia(owner: User, invitationID: str) -> list[Media]:
  return [media for media in invitationService.getOwnedBundle(owner, invitationID).media if media.status == MediaStatus.ready]
def reorderMedia(owner: User, invitationID: str, mediaIDs: list[str]) -> list[Media]:
  if len(set(mediaIDs)) != len(mediaIDs):
    raise badRequest("duplicateMediaIDs", "Danh Sách Ảnh Bị Trùng")
  byID = {media.ID: media for media in invitationService.getOwnedBundle(owner, invitationID).media if media.kind == MediaKind.image}
  if any(mediaID not in byID for mediaID in mediaIDs):
    raise badRequest("invalidMediaIDs", "Có Ảnh Không Thuộc Thiệp Này")
  operations: list[dict[str, Any]] = []
  for position, mediaID in enumerate(mediaIDs):
    if byID[mediaID].position != position:
      byID[mediaID].position = position
      operations.append(updateOp(invitationKey(invitationID), f"media#{mediaID}", "SET #position = :position", {":position": position}, "attribute_exists(PK)"))
  try:
    dynamo.transact(operations)
  except ConditionFailed as exc:
    raise badRequest("invalidMediaIDs", "Có Ảnh Vừa Bị Xoá, Hãy Tải Lại Trang") from exc
  return [byID[mediaID] for mediaID in mediaIDs]
def deleteMedia(owner: User, invitationID: str, mediaID: str, storage: Storage) -> Invitation:
  for _ in range(maxAttempts):
    bundle = invitationService.getOwnedBundle(owner, invitationID)
    invitation = bundle.invitation
    media = next((item for item in bundle.media if item.ID == mediaID), None)
    if media is None:
      raise mediaNotFound()
    operations = [deleteOp(invitationKey(invitation.ID), f"media#{media.ID}", "attribute_exists(PK)")]
    slots = [column for column in mediaColumns if getattr(invitation, column) == media.ID]
    if slots:
      expected = invitation.revision
      for column in slots:
        setattr(invitation, column, None)
      invitation.revision += 1
      operations.insert(0, invitationService.saveOp(invitation, expected))
    try:
      dynamo.transact(operations)
    except ConditionFailed:
      continue
    storage.delete([media.storageKey])
    return invitation
  raise revisionConflict()