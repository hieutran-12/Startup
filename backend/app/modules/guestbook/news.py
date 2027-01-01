from app.modules.guestbook.models import Reply, Wish, bookKey, newsKey
from app.modules.invitations.models import Invitation
from app.core.db import ConditionFailed, UTCNow, dynamo, invitationKey
from app.core.mail import noticeMail, sendMail
from app.modules.auth.models import getUser
from datetime import datetime, timedelta
from app.core.errors import AppError
from collections.abc import Sequence
maxMailsPerRun = 25
maxMailFailures = 3
keepTryingDays = 3
maxListed = 60
maxWishesListed = 30
Marks = dict[str, str]
def clear(marks: Marks) -> None:
  for SK, at in marks.items():
    try:
      dynamo.delete(newsKey, SK, "#at = :at", {":at": at})
    except ConditionFailed:
      continue
def listed(items: Sequence[str], limit: int, separator: str) -> str:
  rest = len(items) - limit
  return separator.join(items[:limit]) + (f" & {rest} Khách Khác" if rest > 0 else "")
def cardNews(invitation: Invitation, marks: Marks) -> tuple[list[str], set[str]]:
  items = dynamo.query(bookKey(invitation.ID))
  fresh = [item for item in items if f"{invitation.ID}/{item['SK']}" in marks]
  replies = [Reply.fromItem(item) for item in fresh if item["SK"].startswith("reply#")]
  wishes = [wish for wish in (Wish.fromItem(item) for item in fresh if item["SK"].startswith("wish#")) if not wish.hidden]
  names = {record.name.casefold() for record in (*replies, *wishes)}
  if not names:
    return [], names
  coming = [f"{reply.name} ({reply.people} Người)" for reply in replies if reply.coming]
  absent = [reply.name for reply in replies if not reply.coming]
  answered = {reply.name.casefold() for reply in replies}
  signed = [wish.name for wish in wishes if not wish.text and wish.name.casefold() not in answered]
  written = sorted((wish for wish in wishes if wish.text), key=lambda wish: wish.createdAt)
  lines = [f"Thiệp “{invitation.title}” Có Khách Mới Trả Lời."]
  if coming:
    lines.append(f"Sẽ Đến: {listed(coming, maxListed, ', ')}")
  if absent:
    lines.append(f"Không Đến: {listed(absent, maxListed, ', ')}")
  if signed:
    lines.append(f"Đã Ghi Tên Vào Sổ: {listed(signed, maxListed, ', ')}")
  lines += [f"Lời Chúc Của {wish.name}: “{' '.join(wish.text.split())}”" for wish in written[:maxWishesListed]]
  if len(written) > maxWishesListed:
    lines.append(f"Còn {len(written) - maxWishesListed} Lời Chúc Nữa Trong Trang Sửa Thiệp.")
  if replies:
    everyone = [reply for reply in (Reply.fromItem(item) for item in items if item["SK"].startswith("reply#")) if reply.coming]
    lines.append(f"Tính Đến Giờ Có {len(everyone)} Khách Báo Sẽ Đến, Tổng Cộng {sum(reply.people for reply in everyone)} Người.")
  return lines, names
def sendNews() -> int:
  now = UTCNow()
  byCard: dict[str, Marks] = {}
  for item in dynamo.query(newsKey):
    if item["at"] <= now.isoformat():
      byCard.setdefault(item["SK"].split("/", 1)[0], {})[item["SK"]] = item["at"]
  found = {item["ID"]: Invitation.fromItem(item) for item in dynamo.getMany([(invitationKey(ID), "meta") for ID in byCard])}
  byOwner: dict[str, list[Invitation]] = {}
  for ID, marks in byCard.items():
    invitation = found.get(ID)
    if invitation is None or invitation.isExpired:
      clear(marks)
    else:
      byOwner.setdefault(invitation.ownerID, []).append(invitation)
  waiting = sorted((min(min(byCard[card.ID].values()) for card in cards), ownerID) for ownerID, cards in byOwner.items())
  sent = failures = 0
  for oldest, ownerID in waiting:
    if sent >= maxMailsPerRun:
      break
    cards = byOwner[ownerID]
    marks = {SK: at for card in cards for SK, at in byCard[card.ID].items()}
    owner = getUser(ownerID)
    lines: list[str] = []
    guests = 0
    for card in cards if owner else []:
      cardLines, names = cardNews(card, byCard[card.ID])
      lines += cardLines
      guests += len(names)
    if owner is None or not lines:
      clear(marks)
      continue
    path = f"/myInvitations/{cards[0].ID}" if len(cards) == 1 else "/myInvitations"
    try:
      sendMail(owner.email, *noticeMail(f"{guests} Khách Vừa Trả Lời Thiệp Của Bạn", [*lines, "Thư Này Chỉ Gửi Khi Có Khách Mới, Mỗi Ngày Nhiều Nhất Một Lần."], "Xem Danh Sách Khách", path))
    except AppError:
      if datetime.fromisoformat(oldest) < now - timedelta(days=keepTryingDays):
        clear(marks)
      failures += 1
      if failures >= maxMailFailures:
        break
      continue
    clear(marks)
    sent += 1
  return sent