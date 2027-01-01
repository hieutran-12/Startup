from app.modules.invitations.schemas import CostResponse, InvitationContent, InvitationCreate, InvitationResponse, InvitationUpdate, PublicInvitationResponse, PublicMediaResponse, RecipientSide, SecretUpdate, ViewsResponse, GuestCreate, GuestListCreate, GuestResponse
from app.core.db import ConditionFailed, claimOp, deleteOp, dynamo, epoch, invitationKey, newID, putOp, releaseOp, UTCNow
from app.core.errors import AppError, ErrorDetail, badRequest, conflict, errorDetails, notFound, validationError
from app.modules.invitations.models import Invitation, expiryIndex, expiryKey, mediaColumns, ownerIndex
from app.core.stats import countTraffic, publishedDeltas, statsOp, templateUseOp
from app.modules.templates.service import isHidden, lockTemplates, templateFits
from app.modules.guestbook.store import trashOp, tryPurge
from app.modules.luckyMoney.store import deletePoolOp, isReady as luckyReady
from app.modules.products.registry import Path, Product, ProductKey, productOf, products
from app.modules.media.models import Media, MediaKind, MediaStatus
from app.modules.events.models import Event, HostSide, sortEvents
from app.core.revision import checkRevision, revisionConflict
from app.core.security import hashPassword, verifyPassword
from app.modules.events.schemas import PublicEventResponse
from app.modules.invitations import guests, shareImage
from app.modules.invitations.slugs import newSlug
from app.modules.billing.service import unlockOps
from app.modules.products.pricing import prices
from app.modules.music import service as music
from app.modules.referral.service import discounted, hasDiscount, rewardOps
from app.modules.referral.models import RewardKind
from collections.abc import Mapping, Sequence
from app.core.mergePatch import mergePatch
from app.modules.auth.models import User, getUser
from dataclasses import dataclass, field
from app.core.storage import Storage
from pydantic import ValidationError
from datetime import date, datetime, timedelta
from fastapi import status
from typing import Any
import unicodedata
import hashlib
mediaColumnKinds = {"coverMediaID": MediaKind.image, "groomPhotoMediaID": MediaKind.image, "bridePhotoMediaID": MediaKind.image, "musicMediaID": MediaKind.audio}
requiredEventFields = {"eventDate": "Cần Nhập Ngày Tổ Chức", "startTime": "Cần Nhập Giờ Bắt Đầu", "address": "Cần Nhập Địa Chỉ"}
maxAttempts = 3
maxDrafts = 3
viewsKey = "views"
secondKind = "secondWedding"
@dataclass
class Bundle:
  invitation: Invitation
  events: list[Event] = field(default_factory=list)
  media: list[Media] = field(default_factory=list)
  guests: dict[str, dict[str, Any]] = field(default_factory=dict)
  def guestName(self, code: str | None) -> str | None:
    guest = self.guests.get(code) if code else None
    return guest["name"] if guest else None
def loadBundle(invitationID: str) -> Bundle | None:
  invitation: Invitation | None = None
  events: list[Event] = []
  media: list[Media] = []
  guestList: dict[str, dict[str, Any]] = {}
  for item in dynamo.query(invitationKey(invitationID)):
    if item["SK"] == "meta":
      invitation = Invitation.fromItem(item)
    elif item["SK"].startswith("event#"):
      events.append(Event.fromItem(item))
    elif item["SK"].startswith("media#"):
      media.append(Media.fromItem(item))
    elif item["SK"] == guests.guestsKey:
      guestList = item["guests"]
  return Bundle(invitation, sortEvents(events), sorted(media, key=lambda m: (m.position, m.createdAt)), guestList) if invitation else None
def invitationNotFound() -> AppError:
  return notFound("invitationNotFound", "Không Tìm Thấy Thiệp")
def getOwnedBundle(owner: User, invitationID: str) -> Bundle:
  bundle = loadBundle(invitationID)
  if bundle is None or bundle.invitation.ownerID != owner.ID:
    raise invitationNotFound()
  return bundle
def getOwned(owner: User, invitationID: str) -> Invitation:
  item = dynamo.get(invitationKey(invitationID), "meta")
  invitation = Invitation.fromItem(item) if item else None
  if invitation is None or invitation.ownerID != owner.ID:
    raise invitationNotFound()
  return invitation
def toResponse(invitation: Invitation) -> InvitationResponse:
  return InvitationResponse.model_validate({**{name: getattr(invitation, name) for name in InvitationResponse.model_fields if name != "content"}, "content": InvitationContent.model_validate(invitation.content)})
def listForOwner(owner: User) -> list[InvitationResponse]:
  return [toResponse(Invitation.fromItem(item)) for item in dynamo.query(ownerIndex(owner.ID), index="GSI1", newestFirst=True)]
def personName(content: InvitationContent, side: str) -> str | None:
  person = getattr(content.couple, side)
  return person.displayName or person.fullName
def celebrantName(content: InvitationContent) -> str | None:
  return content.celebrant.displayName or content.celebrant.fullName
def defaultTitle(product: Product, content: InvitationContent) -> str:
  if product.key == "birthday":
    name = celebrantName(content)
    return f"Sinh Nhật {name}"[:120].rstrip() if name else "Thiệp Sinh Nhật Của Tôi"
  if product.isSingle:
    return f"{product.name} Gửi {content.card.recipient}"[:120].rstrip() if content.card.recipient else f"{product.name} Của Tôi"
  groom, bride = personName(content, "groom"), personName(content, "bride")
  return f"{groom} & {bride}"[:120].rstrip() if groom and bride else "Thiệp Cưới Của Tôi"
def parseContent(product: Product, data: Mapping[str, Any]) -> tuple[InvitationContent | None, list[ErrorDetail]]:
  for name in ("texts", "photoCaptions"):
    if isinstance(entries := data.get(name), dict):
      data = {**data, name: {k: v for k, v in entries.items() if v is not None}}
  try:
    content = InvitationContent.model_validate(data)
  except ValidationError as exc:
    return None, errorDetails([{**error, "loc": ("content", *error["loc"])} for error in exc.errors()])
  return InvitationContent.model_validate(storedContent(product, content)), []
def storedContent(product: Product, content: InvitationContent) -> dict[str, Any]:
  return content.model_dump(mode="json", include=set(product.fields))
def valueAt(content: InvitationContent, path: Path) -> Any:
  value: Any = content
  for name in path:
    value = getattr(value, name)
  return value
def templateError(product: Product, templateKey: str) -> list[ErrorDetail]:
  if not templateFits(templateKey, product.key):
    return [{"field": "templateKey", "code": "invalidChoice", "message": "Mẫu Này Không Dành Cho Loại Thiệp Này"}]
  return [{"field": "templateKey", "code": "invalidChoice", "message": "Mẫu Này Đang Tạm Ẩn, Hãy Chọn Mẫu Khác"}] if isHidden(templateKey) else []
def mediaReferenceErrors(media: Sequence[Media], references: Sequence[tuple[str, str]]) -> list[ErrorDetail]:
  found = {item.ID: item for item in media}
  errors: list[ErrorDetail] = []
  for column, mediaID in references:
    item = found.get(mediaID)
    kind = mediaColumnKinds[column]
    if item is None:
      message = "Không Có File Này Trong Thiệp"
    elif item.kind != kind:
      message = "Cần Một File Ảnh" if kind == MediaKind.image else "Cần Một File Âm Thanh"
    elif item.status != MediaStatus.ready:
      message = "File Chưa Tải Lên Xong"
    else:
      continue
    errors.append({"field": column, "code": "invalidReference", "message": message})
  return errors
def slotErrors(product: Product, columns: Sequence[str]) -> list[ErrorDetail]:
  return [{"field": column, "code": "invalidReference", "message": "Loại Thiệp Này Không Dùng Ảnh Này"} for column in columns if column != "musicMediaID" and column not in product.photoSlots]
def songErrors(invitation: Invitation, songID: str | None) -> list[ErrorDetail]:
  if songID is None or songID == invitation.musicSongID:
    return []
  song = music.find(songID)
  return [] if song and song.isEnabled else [{"field": "musicSongID", "code": "invalidReference", "message": "Bài Này Vừa Được Gỡ Khỏi Thư Viện, Hãy Chọn Bài Khác"}]
def lockedNameErrors(product: Product, saved: InvitationContent, parsed: InvitationContent) -> list[ErrorDetail]:
  return [{"field": "content." + ".".join(path), "code": "locked", "message": "Không Thể Đổi Sau Khi Thiệp Đã Đăng"} for path in product.locked if valueAt(parsed, path) != valueAt(saved, path)]
def publishErrors(product: Product, content: InvitationContent, events: Sequence[Event]) -> list[ErrorDetail]:
  errors = [{"field": "content." + ".".join(path), "code": "required", "message": message} for path, message in product.required if not valueAt(content, path)]
  if product.needsEvent and not events:
    errors.append({"field": "events", "code": "required", "message": "Cần Có Ít Nhất Một Sự Kiện"})
  errors += [{"field": f"events[{index}].{name}", "code": "required", "message": message} for index, event in enumerate(events) for name, message in requiredEventFields.items() if getattr(event, name) is None]
  return errors
def sideEvents(events: Sequence[Event], side: RecipientSide | None) -> list[Event]:
  return [event for event in events if side is None or event.hostSide in (side.value, HostSide.both.value)]
def earliestDate(events: Sequence[Event]) -> date | None:
  return min((event.eventDate for event in events if event.eventDate), default=None)
def checkStillPublishable(invitation: Invitation, events: Sequence[Event], content: InvitationContent | None = None) -> None:
  if invitation.isPublished and (errors := publishErrors(productOf(invitation.product), content or InvitationContent.model_validate(invitation.content), events)):
    raise badRequest("breaksPublishedInvitation", "Thiệp Đang Đăng Phải Giữ Đủ Thông Tin Bắt Buộc", details=errors)
def saveOp(invitation: Invitation, expectedRevision: int) -> dict[str, Any]:
  invitation.updatedAt = UTCNow()
  return putOp(invitation.item(), "#revision = :revision", {":revision": expectedRevision})
def create(owner: User, data: InvitationCreate) -> Invitation:
  product = products[data.product]
  content, errors = parseContent(product, mergePatch(InvitationContent().model_dump(mode="json"), data.content or {}))
  errors = templateError(product, data.templateKey) + errors
  if content is None or errors:
    raise validationError(errors)
  if sum(1 for item in dynamo.query(ownerIndex(owner.ID), index="GSI1") if item.get("SK") == "meta" and not item.get("unlockedAt")) >= maxDrafts:
    raise conflict("tooManyDrafts", f"Bạn Đang Có {maxDrafts} Thiệp Chưa Đăng, Hãy Đăng Hoặc Xóa Bớt Trước Khi Tạo Thiệp Mới")
  for _ in range(maxAttempts):
    invitation = Invitation(ID=newID(), ownerID=owner.ID, product=product.key.value, templateKey=data.templateKey, slug=newSlug(), title=data.title or defaultTitle(product, content), content=storedContent(product, content))
    try:
      dynamo.transact([putOp(invitation.item(), "attribute_not_exists(PK)"), claimOp("slug", invitation.slug, invitation.ID), *statsOp({"invitations": 1})])
    except ConditionFailed:
      continue
    return invitation
  raise conflict("slugTaken", "Không Tạo Được Đường Dẫn Thiệp, Vui Lòng Thử Lại")
def update(owner: User, invitationID: str, data: InvitationUpdate, ifMatch: str) -> Invitation:
  bundle = getOwnedBundle(owner, invitationID)
  invitation = bundle.invitation
  product = productOf(invitation.product)
  checkRevision(ifMatch, invitation.revision)
  fields = data.model_fields_set
  templateChanged = "templateKey" in fields and data.templateKey != invitation.templateKey
  parsed: InvitationContent | None = None
  errors: list[ErrorDetail] = templateError(product, data.templateKey) if templateChanged else []
  if templateChanged or "content" in fields:
    contentData = dict(invitation.content)
    if templateChanged:
      contentData["texts"] = {k: v for k, v in contentData.get("texts", {}).items() if not k.startswith("T")}
    if "content" in fields:
      contentData = mergePatch(contentData, data.content)
    parsed, contentErrors = parseContent(product, contentData)
    errors += contentErrors
  references = [(column, str(mediaID)) for column in mediaColumns if column in fields and (mediaID := getattr(data, column)) is not None]
  errors += slotErrors(product, [column for column, _ in references]) or mediaReferenceErrors(bundle.media, references)
  songID = str(data.musicSongID) if data.musicSongID else None
  if "musicSongID" in fields:
    errors += songErrors(invitation, songID)
  if errors:
    raise validationError(errors)
  if parsed is not None and invitation.isUnlocked and (locked := lockedNameErrors(product, InvitationContent.model_validate(invitation.content), parsed)):
    raise badRequest("namesLocked", product.lockedMessage, details=locked)
  changes: dict[str, Any] = {name: getattr(data, name) for name in ("title", "templateKey") if name in fields}
  changes |= {column: str(value) if (value := getattr(data, column)) is not None else None for column in mediaColumns if column in fields}
  if "musicSongID" in fields:
    changes["musicSongID"] = songID
  if parsed is not None:
    changes["content"] = storedContent(product, parsed)
  changes = {name: value for name, value in changes.items() if value != getattr(invitation, name)}
  if not changes:
    return invitation
  expected = invitation.revision
  for name, value in changes.items():
    setattr(invitation, name, value)
  checkStillPublishable(invitation, bundle.events, parsed)
  invitation.revision += 1
  try:
    dynamo.transact([saveOp(invitation, expected)])
  except ConditionFailed as exc:
    raise revisionConflict() from exc
  return invitation
def coupleKey(invitation: Invitation) -> str | None:
  if invitation.product != ProductKey.wedding.value:
    return None
  couple = invitation.content.get("couple") or {}
  names = [" ".join(unicodedata.normalize("NFC", (couple.get(side) or {}).get("fullName") or "").casefold().split()) for side in ("groom", "bride")]
  return hashlib.sha256("\n".join([invitation.ownerID, *names]).encode()).hexdigest() if all(names) else None
def isSecondOpen(invitation: Invitation, couple: str) -> bool:
  cards = [Invitation.fromItem(item) for item in dynamo.query(ownerIndex(invitation.ownerID), index="GSI1") if item.get("SK") == "meta" and item.get("unlockedAt")]
  return sum(1 for card in cards if not card.isExpired and coupleKey(card) == couple) == 1 and dynamo.claimedBy(secondKind, couple) is None
def getCost(owner: User, invitationID: str) -> CostResponse:
  invitation = getOwned(owner, invitationID)
  priceList = prices()
  fullCost = priceList.products[productOf(invitation.product).key]
  couple = coupleKey(invitation)
  isOpen = couple is not None and priceList.secondWedding < fullCost and isSecondOpen(invitation, couple)
  isSecond = isOpen and not invitation.isUnlocked
  isReferral = invitation.product == ProductKey.wedding.value and not isSecond and not invitation.isUnlocked and hasDiscount(owner)
  cost = priceList.secondWedding if isSecond else discounted(fullCost) if isReferral else fullCost
  return CostResponse(cost=cost, fullCost=fullCost, isSecond=isSecond, isReferral=isReferral, secondOffer=priceList.secondWedding if isOpen and invitation.isUnlocked and not invitation.isExpired else None)
def paidUnlockOps(owner: User, invitation: Invitation, expectedCost: int | None) -> list[dict[str, Any]]:
  quote = getCost(owner, invitation.ID)
  user = getUser(owner.ID)
  operations = unlockOps(user, invitation, quote.cost, expectedCost)
  couple = coupleKey(invitation)
  if quote.isSecond and couple:
    operations.append(claimOp(secondKind, couple, invitation.ID))
  if user and (quote.isSecond or quote.isReferral):
    operations += rewardOps(user, RewardKind.second if quote.isSecond else RewardKind.first, invitation.ID, quote.cost)
  return operations
def publish(owner: User, invitationID: str, expectedCost: int | None = None) -> Invitation:
  for _ in range(maxAttempts):
    bundle = getOwnedBundle(owner, invitationID)
    invitation = bundle.invitation
    product = productOf(invitation.product)
    errors = publishErrors(product, InvitationContent.model_validate(invitation.content), bundle.events)
    if product.luckyMoney and not luckyReady(invitation.ID):
      errors.append({"field": "luckyMoney", "code": "required", "message": "Cần Chuẩn Bị Phong Bao & Người Nhận Lì Xì"})
    if errors:
      raise badRequest("notReadyToPublish", "Thiệp Chưa Đủ Thông Tin Để Đăng", details=errors)
    if invitation.isPublished:
      return invitation
    expected = invitation.revision
    now = UTCNow()
    operations: list[dict[str, Any]] = []
    if not invitation.isUnlocked:
      paid = paidUnlockOps(owner, invitation, expectedCost)
      invitation.unlockedAt = now
      operations = [*paid, expiryOp(invitation), templateUseOp(invitation.templateKey)]
    invitation.publishedAt = now
    invitation.revision += 1
    try:
      dynamo.transact([saveOp(invitation, expected), *operations, *statsOp(publishedDeltas(invitation.product, 1))])
    except ConditionFailed:
      continue
    return invitation
  raise AppError(status.HTTP_409_CONFLICT, "publishConflict", "Thiệp Đang Được Cập Nhật, Vui Lòng Thử Lại")
def unpublish(owner: User, invitationID: str) -> Invitation:
  for _ in range(maxAttempts):
    invitation = getOwned(owner, invitationID)
    if not invitation.isPublished:
      return invitation
    expected = invitation.revision
    invitation.publishedAt = None
    invitation.revision += 1
    try:
      dynamo.transact([saveOp(invitation, expected), *statsOp(publishedDeltas(invitation.product, -1))])
    except ConditionFailed:
      continue
    return invitation
  raise AppError(status.HTTP_409_CONFLICT, "publishConflict", "Thiệp Đang Được Cập Nhật, Vui Lòng Thử Lại")
def expiryOp(invitation: Invitation) -> dict[str, Any]:
  return putOp({"PK": expiryIndex, "SK": expiryKey(invitation.expiresAt, invitation.ID), "invitationID": invitation.ID})
def moveExpiry(invitation: Invitation, oldKey: str) -> None:
  dynamo.transact([*([expiryOp(invitation)] if invitation.expiresAt else []), deleteOp(expiryIndex, oldKey)])
def shiftExpiryOps(invitation: Invitation, previous: datetime | None) -> list[dict[str, Any]]:
  if previous == invitation.expiresAt:
    return []
  return [*([deleteOp(expiryIndex, expiryKey(previous, invitation.ID))] if previous else []), *([expiryOp(invitation)] if invitation.expiresAt else [])]
def setPermanent(slug: str, isPermanent: bool) -> Invitation:
  for _ in range(maxAttempts):
    invitationID = dynamo.claimedBy("slug", slug)
    item = dynamo.get(invitationKey(invitationID), "meta") if invitationID else None
    if item is None:
      raise invitationNotFound()
    invitation = Invitation.fromItem(item)
    if not invitation.isUnlocked:
      raise badRequest("notPublishedYet", "Chỉ Giữ Vĩnh Viễn Được Thiệp Đã Đăng")
    if invitation.isPermanent == isPermanent:
      return invitation
    previous, expected = invitation.expiresAt, invitation.revision
    invitation.isPermanent = isPermanent
    if invitation.isExpired:
      raise badRequest("alreadyExpired", "Thiệp Này Đã Quá Hạn, Bỏ Vĩnh Viễn Sẽ Khiến Thiệp Bị Xóa Ngay Trong Đêm")
    invitation.revision += 1
    try:
      dynamo.transact([saveOp(invitation, expected), *shiftExpiryOps(invitation, previous)])
    except ConditionFailed:
      continue
    if isPermanent:
      try:
        dynamo.update(invitationKey(invitation.ID), viewsKey, "REMOVE #TTL", {}, "attribute_exists(#openCount)")
      except ConditionFailed:
        pass
    return invitation
  raise AppError(status.HTTP_409_CONFLICT, "publishConflict", "Thiệp Đang Được Cập Nhật, Vui Lòng Thử Lại")
def removeBundle(bundle: Bundle, storage: Storage) -> None:
  invitation = bundle.invitation
  operations = [deleteOp(invitationKey(invitation.ID), "meta", "#revision = :revision", {":revision": invitation.revision}), releaseOp("slug", invitation.slug, invitation.ID), deleteOp(invitationKey(invitation.ID), viewsKey), guests.deleteGuestsOp(invitation.ID)]
  operations += [deleteOp(invitationKey(invitation.ID), f"event#{event.ID}") for event in bundle.events]
  operations += [deleteOp(invitationKey(invitation.ID), f"media#{media.ID}") for media in bundle.media]
  if productOf(invitation.product).luckyMoney:
    operations.append(deletePoolOp(invitation.ID))
  if productOf(invitation.product).hasGuestbook:
    operations.append(trashOp(invitation.ID))
  if invitation.expiresAt:
    operations.append(deleteOp(expiryIndex, expiryKey(invitation.expiresAt, invitation.ID)))
  dynamo.transact(operations + statsOp({"invitations": -1, **(publishedDeltas(invitation.product, -1) if invitation.isPublished else {})}))
  if productOf(invitation.product).hasGuestbook:
    tryPurge(invitation.ID)
  storage.delete([media.storageKey for media in bundle.media])
def delete(owner: User, invitationID: str, storage: Storage) -> None:
  try:
    removeBundle(getOwnedBundle(owner, invitationID), storage)
  except ConditionFailed as exc:
    raise revisionConflict() from exc
def normalizeAnswer(value: str) -> str:
  text = unicodedata.normalize("NFKD", value.replace("đ", "d").replace("Đ", "D")).casefold()
  return "".join(ch for ch in text if ch.isalnum() and not unicodedata.combining(ch))
def setSecret(owner: User, invitationID: str, data: SecretUpdate | None, ifMatch: str) -> Invitation:
  invitation = getOwned(owner, invitationID)
  checkRevision(ifMatch, invitation.revision)
  if not productOf(invitation.product).isSingle:
    raise badRequest("secretNotSupported", "Chỉ Thiệp Gửi Riêng 1 Người Mới Có Câu Hỏi Bí Mật")
  answer = normalizeAnswer(data.answer) if data else ""
  if data and not answer:
    raise validationError([{"field": "answer", "code": "invalidFormat", "message": "Câu Trả Lời Cần Có Chữ Hoặc Số"}])
  expected = invitation.revision
  invitation.secretQuestion = data.question if data else None
  invitation.secretAnswerHash = hashPassword(answer) if data else None
  invitation.revision += 1
  try:
    dynamo.transact([saveOp(invitation, expected)])
  except ConditionFailed as exc:
    raise revisionConflict() from exc
  return invitation
def publishedBundle(slug: str) -> Bundle:
  invitationID = dynamo.claimedBy("slug", slug)
  bundle = loadBundle(invitationID) if invitationID else None
  if bundle is None or not bundle.invitation.isPublished or not bundle.invitation.isUnlocked or bundle.invitation.isExpired:
    raise invitationNotFound()
  return bundle
def getPublic(slug: str, side: RecipientSide | None, storage: Storage, guestCode: str | None = None) -> PublicInvitationResponse:
  bundle = publishedBundle(slug)
  if bundle.invitation.secretAnswerHash:
    if bundle.invitation.templateKey in lockTemplates:
      return lockedResponse(publicResponse(bundle, side, storage))
    raise AppError(status.HTTP_403_FORBIDDEN, "secretRequired", bundle.invitation.secretQuestion or "")
  return publicResponse(bundle, side, storage).model_copy(update={"guestName": bundle.guestName(guestCode)})
def getShareImage(slug: str, side: RecipientSide | None, guestCode: str | None, storage: Storage) -> bytes:
  bundle = publishedBundle(slug)
  product = productOf(bundle.invitation.product)
  if product.isSingle:
    raise invitationNotFound()
  photo = coverPhoto(bundle)
  content = InvitationContent.model_validate(bundle.invitation.content)
  return shareImage.render(product.key, content, sideEvents(bundle.events, side), side, bundle.guestName(guestCode), storage.read(photo.storageKey) if photo else None)
def coverPhoto(bundle: Bundle) -> Media | None:
  invitation = bundle.invitation
  ready = {media.ID: media for media in bundle.media if media.status == MediaStatus.ready and media.kind == MediaKind.image}
  slots = {getattr(invitation, column) for column in mediaColumns}
  gallery = next((ID for ID in ready if ID not in slots), None)
  return next((ready[ID] for ID in (invitation.coverMediaID, gallery, invitation.groomPhotoMediaID, invitation.bridePhotoMediaID) if ID in ready), None)
def guestResponses(entries: guests.GuestList) -> list[GuestResponse]:
  return [GuestResponse(code=code, name=guest["name"], side=guest.get("side")) for code, guest in sorted(entries.guests.items(), key=lambda entry: entry[1]["createdAt"], reverse=True)]
def checkGuests(owner: User, invitationID: str) -> None:
  if productOf(getOwned(owner, invitationID).product).isSingle:
    raise badRequest("guestsNotSupported", "Thiệp Gửi Riêng 1 Người Không Cần Mời Theo Tên")
def listGuests(owner: User, invitationID: str) -> list[GuestResponse]:
  checkGuests(owner, invitationID)
  return guestResponses(guests.load(invitationID))
def addGuest(owner: User, invitationID: str, data: GuestCreate) -> list[GuestResponse]:
  checkGuests(owner, invitationID)
  return guestResponses(guests.add(invitationID, data.name, data.side))
def addGuests(owner: User, invitationID: str, data: GuestListCreate) -> list[GuestResponse]:
  checkGuests(owner, invitationID)
  return guestResponses(guests.addMany(invitationID, data.names, data.side))
def removeGuest(owner: User, invitationID: str, code: str) -> list[GuestResponse]:
  checkGuests(owner, invitationID)
  return guestResponses(guests.remove(invitationID, code))
def lockedResponse(full: PublicInvitationResponse) -> PublicInvitationResponse:
  content = full.content.model_copy(update={"card": full.content.card.model_copy(update={"message": None})})
  music = {ID: media for ID, media in full.mediaByID.items() if ID == full.musicMediaID}
  return full.model_copy(update={"content": content, "coverMediaID": None, "gallery": [], "mediaByID": music, "isLocked": True})
def openSecret(slug: str, answer: str, storage: Storage) -> PublicInvitationResponse:
  bundle = publishedBundle(slug)
  hashed = bundle.invitation.secretAnswerHash
  if hashed and not verifyPassword(normalizeAnswer(answer), hashed):
    raise AppError(status.HTTP_403_FORBIDDEN, "wrongAnswer", "Câu Trả Lời Chưa Đúng, Thử Lại Nhé")
  return publicResponse(bundle, None, storage)
def findPublished(slug: str) -> Invitation | None:
  invitationID = dynamo.claimedBy("slug", slug)
  item = dynamo.get(invitationKey(invitationID), "meta") if invitationID else None
  invitation = Invitation.fromItem(item) if item else None
  if invitation is None or not invitation.isPublished or not invitation.isUnlocked or invitation.isExpired:
    return None
  return invitation
def viewTarget(slug: str, viewerID: str | None) -> Invitation | None:
  invitation = findPublished(slug)
  return invitation if invitation and invitation.ownerID != viewerID else None
def recordView(invitation: Invitation) -> None:
  expiresAt = invitation.expiresAt
  keep = ", #TTL = :TTL" if expiresAt else " REMOVE #TTL"
  dynamo.update(invitationKey(invitation.ID), viewsKey, "ADD #openCount :one SET #lastOpenedAt = :now, #firstOpenedAt = if_not_exists(#firstOpenedAt, :now)" + keep, {":one": 1, ":now": UTCNow(), ":TTL": epoch(expiresAt + timedelta(days=1)) if expiresAt else None})
  countTraffic("cardViews")
def getViews(owner: User, invitationID: str) -> ViewsResponse:
  getOwned(owner, invitationID)
  item = dynamo.get(invitationKey(invitationID), viewsKey) or {}
  return ViewsResponse(openCount=item.get("openCount", 0), firstOpenedAt=item.get("firstOpenedAt"), lastOpenedAt=item.get("lastOpenedAt"))
def getPreview(owner: User, invitationID: str, side: RecipientSide | None, storage: Storage) -> PublicInvitationResponse:
  return publicResponse(getOwnedBundle(owner, invitationID), side, storage)
def publicResponse(bundle: Bundle, side: RecipientSide | None, storage: Storage) -> PublicInvitationResponse:
  invitation = bundle.invitation
  slots = {getattr(invitation, column) for column in mediaColumns}
  files = [media for media in bundle.media if media.status == MediaStatus.ready]
  return PublicInvitationResponse(
    product=invitation.product,
    slug=invitation.slug,
    templateKey=invitation.templateKey,
    side=side,
    content=InvitationContent.model_validate(invitation.content),
    coverMediaID=invitation.coverMediaID,
    groomPhotoMediaID=invitation.groomPhotoMediaID,
    bridePhotoMediaID=invitation.bridePhotoMediaID,
    musicMediaID=invitation.musicMediaID,
    song=music.publicSong(invitation.musicSongID),
    events=[PublicEventResponse.model_validate(event, from_attributes=True) for event in sideEvents(bundle.events, side)],
    gallery=[media.ID for media in files if media.kind == MediaKind.image and media.ID not in slots],
    mediaByID={media.ID: PublicMediaResponse(kind=media.kind, URL=storage.publicURL(media.storageKey)) for media in files},
    publishedAt=invitation.publishedAt,
    watermark=not invitation.isUnlocked,
    secretQuestion=invitation.secretQuestion if invitation.templateKey in lockTemplates else None,
  )