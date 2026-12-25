from app.modules.luckyMoney.schemas import GuestResponse, GuestUpdate, LuckyMoneyResponse, LuckyMoneyUpdate, LuckyStateResponse, PrizeResponse
from app.modules.luckyMoney.engine import Prize, denominations, leftCount, maxEnvelopes, minEnvelopes, pick, take, totalValue
from app.core.errors import ErrorDetail, badRequest, notFound, validationError
from app.modules.invitations.service import getOwned, publishedBundle
from app.modules.luckyMoney.store import Pool, change, load
from app.modules.invitations.models import Invitation
from app.modules.products.registry import productOf
from app.core.revision import checkRevision
from app.modules.auth.models import User
from app.core.db import UTCNow
from random import SystemRandom
from typing import Any
import secrets
codeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
codeLength = 8
random = SystemRandom()
def newCode() -> str:
  return "".join(secrets.choice(codeAlphabet) for _ in range(codeLength))
def checkSupported(invitation: Invitation) -> None:
  if not productOf(invitation.product).luckyMoney:
    raise badRequest("luckyNotSupported", "Loại Thiệp Này Không Có Phong Bao Lì Xì")
def toResponse(pool: Pool | None) -> LuckyMoneyResponse:
  if pool is None:
    return LuckyMoneyResponse(version=0, budget=0, prizes=[], guests=[])
  guests = [GuestResponse(code=code, name=guest["name"], amount=guest.get("amount"), drawnAt=guest.get("drawnAt")) for code, guest in sorted(pool.guests.items(), key=lambda entry: entry[1]["position"])]
  return LuckyMoneyResponse(version=pool.version, budget=pool.budget, prizes=[PrizeResponse(value=prize.value, count=prize.count, left=prize.left) for prize in pool.getPrizes()], guests=guests)
def getForOwner(owner: User, invitationID: str) -> LuckyMoneyResponse:
  checkSupported(getOwned(owner, invitationID))
  return toResponse(load(invitationID))
def newPrizes(data: LuckyMoneyUpdate, current: Pool | None) -> tuple[list[Prize], list[ErrorDetail]]:
  counts = {prize.value: prize.count for prize in data.prizes}
  drawn = {prize.value: prize.drawn for prize in current.getPrizes()} if current else {}
  prizes: list[Prize] = []
  errors: list[ErrorDetail] = []
  if len(counts) != len(data.prizes):
    errors.append({"field": "prizes", "code": "invalidFormat", "message": "Mỗi Mệnh Giá Chỉ Được Khai Một Lần"})
  for value in denominations:
    count, given = counts.get(value, 0), drawn.get(value, 0)
    if count < given:
      errors.append({"field": "prizes", "code": "locked", "message": f"Đã Trao {given} Phong Bao {value:,}đ Nên Không Thể Giảm Xuống {count}".replace(",", ".")})
    prizes.append(Prize(value, count, max(0, count - given)))
  total = sum(prize.count for prize in prizes)
  if not minEnvelopes <= total <= maxEnvelopes:
    errors.append({"field": "prizes", "code": "outOfRange", "message": f"Cần Từ {minEnvelopes} Đến {maxEnvelopes} Phong Bao"})
  if totalValue(prizes) > data.budget:
    errors.append({"field": "budget", "code": "outOfRange", "message": "Tổng Tiền Trong Các Phong Bao Đang Vượt Ngân Sách"})
  return prizes, errors
def newGuests(guests: list[GuestUpdate], current: Pool | None) -> tuple[dict[str, dict[str, Any]], list[ErrorDetail]]:
  known = current.guests if current else {}
  result: dict[str, dict[str, Any]] = {}
  errors: list[ErrorDetail] = []
  for position, guest in enumerate(guests):
    if guest.code is not None and (guest.code not in known or guest.code in result):
      errors.append({"field": f"guests[{position}].code", "code": "invalidReference", "message": "Không Có Khách Này Trong Danh Sách"})
      continue
    code = guest.code or newCode()
    while guest.code is None and (code in known or code in result):
      code = newCode()
    result[code] = {**known.get(code, {}), "name": guest.name, "position": position}
  if not guests:
    errors.append({"field": "guests", "code": "required", "message": "Cần Có Ít Nhất Một Người Nhận Lì Xì"})
  if any(guest.get("amount") and code not in result for code, guest in known.items()):
    errors.append({"field": "guests", "code": "locked", "message": "Không Thể Xóa Khách Đã Rút Lì Xì"})
  return result, errors
def setForOwner(owner: User, invitationID: str, data: LuckyMoneyUpdate, ifMatch: str) -> LuckyMoneyResponse:
  checkSupported(getOwned(owner, invitationID))
  def mutate(current: Pool | None) -> tuple[Pool, LuckyMoneyResponse]:
    version = current.version if current else 0
    checkRevision(ifMatch, version)
    prizes, errors = newPrizes(data, current)
    guests, guestErrors = newGuests(data.guests, current)
    if errors + guestErrors:
      raise validationError(errors + guestErrors)
    pool = current or Pool(invitationID=invitationID, budget=0, prizes=[], guests={})
    pool.budget, pool.guests, pool.version = data.budget, guests, version + 1
    pool.setPrizes(prizes)
    return pool, toResponse(pool)
  return change(invitationID, mutate)
def stateOf(pool: Pool, guest: dict[str, Any]) -> LuckyStateResponse:
  return LuckyStateResponse(name=guest["name"], amount=guest.get("amount"), soldOut=not guest.get("amount") and leftCount(pool.getPrizes()) == 0)
def targetOf(slug: str) -> str:
  invitation = publishedBundle(slug).invitation
  checkSupported(invitation)
  return invitation.ID
def guestOf(pool: Pool | None, code: str) -> tuple[Pool, dict[str, Any]]:
  guest = pool.guests.get(code.upper()) if pool else None
  if pool is None or guest is None:
    raise notFound("luckyCodeInvalid", "Mã Lì Xì Chưa Đúng, Hãy Kiểm Tra Lại Nhé")
  return pool, guest
def enter(slug: str, code: str) -> LuckyStateResponse:
  return stateOf(*guestOf(load(targetOf(slug)), code))
def draw(slug: str, code: str) -> LuckyStateResponse:
  def mutate(current: Pool | None) -> tuple[Pool | None, LuckyStateResponse]:
    pool, guest = guestOf(current, code)
    prizes = pool.getPrizes()
    if guest.get("amount") or not leftCount(prizes):
      return None, stateOf(pool, guest)
    prize = pick(prizes, random.random)
    if prize is None:
      return None, stateOf(pool, guest)
    pool.setPrizes(take(prizes, prize.value))
    guest["amount"], guest["drawnAt"] = prize.value, UTCNow().isoformat()
    return pool, stateOf(pool, guest)
  return change(targetOf(slug), mutate)