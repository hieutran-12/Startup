from app.modules.guestbook.schemas import GuestbookResponse, HostWishResponse, ReplyResponse, ReplyUpdate, WishCreate, WishResponse, WishesResponse
from app.modules.invitations.service import findPublished, getOwned, invitationNotFound
from app.modules.guestbook.models import Reply, Wish, bookKey, wishIndex
from app.core.db import ConditionFailed, UTCNow, dynamo, invitationKey, putOp
from app.modules.invitations.schemas import InvitationContent
from app.modules.invitations.models import Invitation
from app.core.errors import badRequest, notFound
from app.modules.guestbook import store
from app.modules.invitations import guests
from app.modules.events.models import Event
from app.modules.auth.models import User
from app.core.stats import localZone
from datetime import datetime
maxReplies = 1000
maxWishes = 1000
firstWishes = 30
maxNames = 300
maxAttempts = 3
def openCard(slug: str, *switches: str) -> Invitation:
  invitation = findPublished(slug)
  if invitation is None:
    raise invitationNotFound()
  content = InvitationContent.model_validate(invitation.content)
  isOn = {"showWishes": bool(content.showWishes), "showReplies": content.showReplies is not False and invitation.product == "wedding", "showComing": content.showReplies is True}
  if not any(isOn[switch] for switch in switches):
    raise badRequest("guestbookClosed", "Hai Bạn Đã Tắt Mục Này Trên Thiệp")
  return invitation
def checkNotOver(invitation: Invitation) -> None:
  days = [event.eventDate for event in (Event.fromItem(item) for item in dynamo.query(invitationKey(invitation.ID), "event#")) if event.eventDate]
  if days and max(days) < datetime.now(localZone).date():
    raise badRequest("repliesClosed", "Đám Cưới Đã Diễn Ra Nên Không Nhận Thêm Câu Trả Lời")
def replyID(invitationID: str, ownID: str, guestCode: str | None) -> str:
  return f"guest{guestCode}" if guestCode and guestCode in guests.load(invitationID).guests else ownID
def saveReply(slug: str, ownID: str, data: ReplyUpdate, guestCode: str | None) -> ReplyResponse:
  invitation = openCard(slug, "showReplies")
  checkNotOver(invitation)
  ID = replyID(invitation.ID, ownID, guestCode)
  people = max(1, data.people) if data.coming else 0
  for _ in range(maxAttempts):
    item = dynamo.get(bookKey(invitation.ID), f"reply#{ID}")
    if item is None:
      reply = Reply(ID=ID, invitationID=invitation.ID, name=data.name, coming=data.coming, people=people, isPublic=data.isPublic)
      if store.insert(invitation.ID, reply, "replies", maxReplies, "Thiệp Đã Nhận Tối Đa Số Câu Trả Lời"):
        return ReplyResponse.model_validate(reply, from_attributes=True)
      continue
    reply = Reply.fromItem(item)
    changed = (reply.name, reply.coming, reply.people) != (data.name, data.coming, people)
    reply.name, reply.coming, reply.people, reply.isPublic, reply.updatedAt = data.name, data.coming, people, data.isPublic, UTCNow()
    try:
      dynamo.transact([putOp(reply.item(), "attribute_exists(PK)"), *([store.newsOp(invitation.ID, f"reply#{ID}")] if changed else [])])
    except ConditionFailed:
      continue
    return ReplyResponse.model_validate(reply, from_attributes=True)
  raise badRequest("guestbookBusy", "Chưa Gửi Được, Vui Lòng Thử Lại")
def addWish(slug: str, ID: str, data: WishCreate) -> WishResponse:
  invitation = openCard(slug, "showWishes")
  wish = Wish(ID=ID, invitationID=invitation.ID, name=data.name, text=data.text or "")
  if not store.insert(invitation.ID, wish, "wishes", maxWishes, "Sổ Lưu Bút Đã Đầy"):
    wish = findWish(invitation.ID, ID)
  return WishResponse.model_validate(wish, from_attributes=True)
def comingNames(invitationID: str) -> list[str]:
  replies = (Reply.fromItem(item) for item in dynamo.query(bookKey(invitationID), "reply#"))
  shown = sorted((reply for reply in replies if reply.isPublic and reply.coming), key=lambda reply: reply.updatedAt, reverse=True)
  return [reply.name for reply in shown[:maxNames]]
def listWishes(slug: str, all: bool) -> WishesResponse:
  invitation = openCard(slug, "showWishes", "showComing")
  content = InvitationContent.model_validate(invitation.content)
  limit = maxWishes if all else firstWishes
  items = dynamo.query(wishIndex(invitation.ID), index="GSI1", newestFirst=True, limit=limit + 1) if content.showWishes else []
  return WishesResponse(wishes=[WishResponse.model_validate(Wish.fromItem(item), from_attributes=True) for item in items[:limit]], hasMore=len(items) > limit, coming=comingNames(invitation.ID) if content.showReplies is True else [])
def getForOwner(owner: User, invitationID: str) -> GuestbookResponse:
  getOwned(owner, invitationID)
  items = dynamo.query(bookKey(invitationID))
  replies = sorted((Reply.fromItem(item) for item in items if item["SK"].startswith("reply#")), key=lambda reply: reply.updatedAt, reverse=True)
  wishes = sorted((Wish.fromItem(item) for item in items if item["SK"].startswith("wish#")), key=lambda wish: wish.createdAt, reverse=True)
  return GuestbookResponse(replies=[ReplyResponse.model_validate(reply, from_attributes=True) for reply in replies], wishes=[HostWishResponse.model_validate(wish, from_attributes=True) for wish in wishes])
def removeReply(owner: User, invitationID: str, ID: str) -> None:
  getOwned(owner, invitationID)
  if not store.remove(invitationID, f"reply#{ID}", "replies"):
    raise notFound("replyNotFound", "Không Tìm Thấy Câu Trả Lời Này")
def findWish(invitationID: str, ID: str) -> Wish:
  item = dynamo.get(bookKey(invitationID), f"wish#{ID}")
  if item is None:
    raise notFound("wishNotFound", "Không Tìm Thấy Lời Chúc Này")
  return Wish.fromItem(item)
def setHidden(owner: User, invitationID: str, ID: str, hidden: bool) -> HostWishResponse:
  getOwned(owner, invitationID)
  wish = findWish(invitationID, ID)
  wish.hidden = hidden
  try:
    dynamo.put(wish.item(), "attribute_exists(PK)")
  except ConditionFailed as exc:
    raise notFound("wishNotFound", "Không Tìm Thấy Lời Chúc Này") from exc
  return HostWishResponse.model_validate(wish, from_attributes=True)