from app.modules.referral.models import Friend, Reward, RewardKind, RewardStatus, codeAlphabet, codePattern, discountPercent, holdTime, rewardKey, rewardPercents, Withdrawal, WithdrawalStatus, activeWithdrawalKey, minWithdrawal, withdrawalKey
from app.core.db import ConditionFailed, claimOp, deleteOp, dynamo, putOp, updateOp, userKey, UTCNow
from app.modules.referral.schemas import ReferralResponse, RewardResponse, WithdrawalCreate, WithdrawalResponse
from app.core.stats import statsOp
from app.core.mail import alertAdmin
from app.modules.billing.models import CreditReason, goldValue, listing
from app.modules.billing.service import creditOps, goldText
from app.modules.auth.models import User, getUser
from app.core.errors import AppError, badRequest, notFound
from fastapi import status
from typing import Any
import logging
import secrets
logger = logging.getLogger(__name__)
useKind = "referralUse"
maxAttempts = 5
def ensureCode(user: User) -> str:
  for _ in range(maxAttempts):
    current = getUser(user.ID)
    if current and current.referralCode:
      return current.referralCode
    code = "".join(secrets.choice(codeAlphabet) for _ in range(6))
    try:
      dynamo.transact([claimOp("referral", code, user.ID), updateOp(userKey(user.ID), "profile", "SET #referralCode = :code", {":code": code}, "attribute_exists(PK) AND attribute_not_exists(#referralCode)")])
    except ConditionFailed:
      continue
    return code
  raise AppError(status.HTTP_503_SERVICE_UNAVAILABLE, "referralBusy", "Chưa Tạo Được Mã Giới Thiệu, Vui Lòng Thử Lại")
def inviterOf(code: str | None) -> str | None:
  code = (code or "").strip().upper()
  return dynamo.claimedBy("referral", code) if codePattern.fullmatch(code) else None
def friendOps(user: User) -> list[dict[str, Any]]:
  return [putOp(Friend(inviterID=user.referredBy, friendID=user.ID).item())] if user.referredBy else []
def hasDiscount(user: User) -> bool:
  return user.referredBy is not None and dynamo.claimedBy(useKind, user.ID) is None
def discounted(cost: int) -> int:
  return cost - cost * discountPercent // 100
def rewardOps(user: User, kind: RewardKind, invitationID: str, cost: int) -> list[dict[str, Any]]:
  if user.referredBy is None:
    return []
  operations = [claimOp(useKind, user.ID, invitationID)] if kind == RewardKind.first else []
  paid = min(user.paidGold, cost)
  gold = paid * rewardPercents[kind] // 100
  if gold and dynamo.get(userKey(user.referredBy), rewardKey(user.ID, kind.value)) is None:
    reward = Reward(inviterID=user.referredBy, friendID=user.ID, kind=kind.value, invitationID=invitationID, paid=paid, gold=gold)
    operations.append(putOp(reward.item(), "attribute_not_exists(PK)"))
  return operations
def hiddenName(name: str) -> str:
  return f"{name[:2]}***"
def withdrawable(user: User) -> int:
  return min(user.rewardGold, user.credits)
def withdrawalResponse(withdrawal: Withdrawal) -> WithdrawalResponse:
  return WithdrawalResponse(ID=withdrawal.ID, gold=withdrawal.gold, amount=withdrawal.amount, bank=withdrawal.bank, accountEnd=withdrawal.accountNumber[-4:], status=withdrawal.status, note=withdrawal.note if withdrawal.status == WithdrawalStatus.rejected.value else None, createdAt=withdrawal.createdAt, resolvedAt=withdrawal.resolvedAt)
def requestWithdrawal(owner: User, data: WithdrawalCreate) -> WithdrawalResponse:
  for _ in range(maxAttempts):
    user = getUser(owner.ID)
    if user is None:
      raise notFound("userNotFound", "Không Tìm Thấy Tài Khoản")
    if dynamo.get(userKey(user.ID), activeWithdrawalKey):
      raise AppError(status.HTTP_409_CONFLICT, "withdrawalPending", "Bạn Đang Có Một Yêu Cầu Rút Chờ Chuyển Khoản")
    if data.gold > withdrawable(user):
      raise badRequest("insufficientReward", f"Bạn Chỉ Rút Được Tối Đa {goldText(withdrawable(user))} Tiền Thưởng")
    withdrawal = Withdrawal(userID=user.ID, gold=data.gold, amount=data.gold * goldValue, bank=data.bank, accountNumber=data.accountNumber, accountName=data.accountName.upper())
    try:
      dynamo.transact([putOp(withdrawal.item(), "attribute_not_exists(PK)"), putOp({"PK": userKey(user.ID), "SK": activeWithdrawalKey, "withdrawalID": withdrawal.ID}, "attribute_not_exists(PK)"), *creditOps(user, -data.gold, CreditReason.withdrawal, withdrawn=data.gold, note=f"{data.bank} · ***{data.accountNumber[-4:]}"), *statsOp({"pendingWithdrawals": 1})])
    except ConditionFailed:
      continue
    alertAdmin("Có Yêu Cầu Rút Tiền Mới", [f"Tài Khoản {user.username or user.email} Yêu Cầu Rút {goldText(data.gold)}", "Vào Mục Rút Tiền Để Chuyển Khoản Hoặc Từ Chối"])
    return withdrawalResponse(withdrawal)
  raise AppError(status.HTTP_409_CONFLICT, "withdrawalBusy", "Ví Vừa Thay Đổi, Vui Lòng Thử Lại")
def resolveWithdrawal(admin: User, userID: str, withdrawalID: str, state: WithdrawalStatus, note: str | None) -> None:
  for _ in range(maxAttempts):
    item = dynamo.get(userKey(userID), withdrawalKey(withdrawalID))
    user = getUser(userID)
    if item is None or user is None:
      raise notFound("withdrawalNotFound", "Không Tìm Thấy Yêu Cầu Rút")
    withdrawal = Withdrawal.fromItem(item)
    if withdrawal.status != WithdrawalStatus.pending.value:
      raise AppError(status.HTTP_409_CONFLICT, "withdrawalClosed", "Yêu Cầu Này Đã Được Xử Lý")
    withdrawal.status = state.value
    withdrawal.note = note
    withdrawal.resolvedBy = admin.username
    withdrawal.resolvedAt = UTCNow()
    refund = creditOps(user, withdrawal.gold, CreditReason.withdrawal, reward=withdrawal.gold, note="Hoàn Lại Yêu Cầu Rút") if state == WithdrawalStatus.rejected else []
    try:
      dynamo.transact([putOp(withdrawal.item(), "#status = :pending", {":pending": WithdrawalStatus.pending.value}), deleteOp(userKey(userID), activeWithdrawalKey, "#withdrawalID = :ID", {":ID": withdrawal.ID}), *refund, *statsOp({"pendingWithdrawals": -1})])
    except ConditionFailed:
      continue
    return
  raise AppError(status.HTTP_409_CONFLICT, "withdrawalBusy", "Dữ Liệu Vừa Thay Đổi, Vui Lòng Thử Lại")
def summary(user: User) -> ReferralResponse:
  code = ensureCode(user)
  withdrawals = sorted((Withdrawal.fromItem(item) for item in dynamo.query(userKey(user.ID), "withdrawal#")), key=lambda withdrawal: withdrawal.createdAt, reverse=True)
  rewards = sorted((Reward.fromItem(item) for item in dynamo.query(userKey(user.ID), "reward#")), key=lambda reward: reward.createdAt, reverse=True)
  shown = rewards[:50]
  names = {item["ID"]: item["username"] for item in dynamo.getMany([(userKey(friendID), "profile") for friendID in dict.fromkeys(reward.friendID for reward in shown)])}
  total = lambda state: sum(reward.gold for reward in rewards if reward.status == state.value)
  return ReferralResponse(
    code=code,
    friends=len(dynamo.query(userKey(user.ID), "friend#")),
    pendingGold=total(RewardStatus.pending),
    approvedGold=total(RewardStatus.approved),
    rewards=[RewardResponse(friend=hiddenName(names.get(reward.friendID, "")), kind=reward.kind, gold=reward.gold, status=reward.status, createdAt=reward.createdAt, releaseAt=reward.releaseAt) for reward in shown],
    withdrawable=withdrawable(user),
    minWithdrawal=minWithdrawal,
    withdrawals=[withdrawalResponse(withdrawal) for withdrawal in withdrawals[:50]],
  )
def settle(reward: Reward, state: RewardStatus, operations: list[dict[str, Any]], note: str | None = None, resolvedBy: str | None = None) -> None:
  reward.status = state.value
  reward.note = note
  reward.resolvedBy = resolvedBy
  reward.resolvedAt = UTCNow()
  dynamo.transact([putOp(reward.item(), "#status = :pending", {":pending": RewardStatus.pending.value}), *operations])
def release(inviterID: str, friendID: str, kind: str) -> bool:
  for _ in range(maxAttempts):
    item = dynamo.get(userKey(inviterID), rewardKey(friendID, kind))
    reward = Reward.fromItem(item) if item else None
    user = getUser(inviterID)
    if reward is None or user is None or reward.status != RewardStatus.pending.value or reward.releaseAt > UTCNow():
      return False
    label = "Bạn Bè Đăng Thiệp Cưới" + (" Thứ Hai" if kind == RewardKind.second.value else "")
    try:
      settle(reward, RewardStatus.approved, creditOps(user, reward.gold, CreditReason.reward, reward=reward.gold, note=label))
    except ConditionFailed:
      continue
    return True
  return False
def dueRewards() -> list[dict[str, Any]]:
  items: list[dict[str, Any]] = []
  cursor: str | None = None
  while True:
    batch, cursor = dynamo.page("GSI2", listing("rewards", RewardStatus.pending.value), end=(UTCNow() - holdTime).isoformat(), cursor=cursor, limit=500)
    items += batch
    if cursor is None:
      return items
def releaseDue() -> int:
  released = 0
  for item in dueRewards():
    try:
      released += release(item["inviterID"], item["friendID"], item["kind"])
    except Exception:
      logger.exception("Không Cộng Được Tiền Thưởng %s", item["SK"])
  return released