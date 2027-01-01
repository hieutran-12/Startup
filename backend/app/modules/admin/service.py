from app.modules.admin.schemas import AdminOrderPage, AdminOrderResponse, AdminPaymentPage, AdminPaymentResponse, AdminRewardPage, AdminRewardResponse, AdminWithdrawalPage, AdminWithdrawalResponse, AdminUserDetail, AdminUserPage, AdminUserResponse, CreditAdjust, OrderFilter, OverviewResponse, PaymentCredit, PaymentDismiss, PaymentFilter, SeriesPoint, SeriesResponse
from app.modules.billing.models import CreditReason, Order, OrderStatus, Payment, goldValue, listing, orderKey, paymentKey
from app.modules.billing.service import codePattern, creditOps, goldText, listEntries, listOrders, orderStatus, orderTTL
from app.core.stats import localZone, monthField, productField, statsOp, totals, trafficByDay, trafficFields
from app.core.db import BadCursor, ConditionFailed, dynamo, putOp, userKey, UTCNow
from app.modules.referral.models import Reward, RewardKind, RewardStatus, Withdrawal, WithdrawalStatus, rewardKey
from app.modules.referral.service import settle
from app.modules.auth.models import User, getUser, userBy, usersListing
from app.core.errors import AppError, badRequest, notFound
from datetime import UTC, date, datetime, time, timedelta
from app.modules.invitations.models import ownerIndex
from app.modules.products.registry import ProductKey
from fastapi import status
from typing import Any
import uuid
pageSize = 25
maxAttempts = 3
def busy() -> AppError:
  return AppError(status.HTTP_409_CONFLICT, "adminConflict", "Dữ Liệu Vừa Thay Đổi, Vui Lòng Thử Lại")
def overview() -> OverviewResponse:
  counts = totals()
  return OverviewResponse(
    users=counts["users"],
    invitations=counts["invitations"],
    publishedInvitations=counts["published"],
    paidOrders=counts["paidOrders"],
    revenue=counts["revenue"],
    revenueThisMonth=counts[monthField(UTCNow())],
    pendingPayments=counts["pendingPayments"],
    pendingWithdrawals=counts["pendingWithdrawals"],
    publishedByProduct={key.value: counts[productField(key.value)] for key in ProductKey},
  )
def dayStart(day: date) -> datetime:
  return datetime.combine(day, time.min, localZone).astimezone(UTC)
def since(PK: str, low: datetime) -> list[dict[str, Any]]:
  items: list[dict[str, Any]] = []
  cursor: str | None = None
  while True:
    batch, cursor = dynamo.page("GSI2", PK, start=low.isoformat(), cursor=cursor, limit=500)
    items += batch
    if cursor is None:
      return items
def series(days: int) -> SeriesResponse:
  first = UTCNow().astimezone(localZone).date() - timedelta(days=days - 1)
  low = dayStart(first)
  points = {first + timedelta(days=offset): SeriesPoint(day=first + timedelta(days=offset), revenue=0, users=0, orders=0, pageViews=0, visitors=0, cardViews=0) for offset in range(days)}
  def bucket(item: dict[str, Any]) -> SeriesPoint | None:
    return points.get(datetime.fromisoformat(item["GSI2SK"]).astimezone(localZone).date())
  for item in since(usersListing, low):
    if point := bucket(item):
      point.users += 1
  for state in ("pending", "credited"):
    for item in since(listing("payments", state), low):
      if point := bucket(item):
        point.revenue += int(item["amount"])
  for item in since(listing("orders", OrderStatus.paid.value), low):
    if point := bucket(item):
      point.orders += 1
  traffic = trafficByDay(list(points))
  for point in points.values():
    for name in trafficFields:
      setattr(point, name, int(traffic.get(point.day.isoformat(), {}).get(name, 0)))
  return SeriesResponse(points=list(points.values()))
def bounds(start: date | None, end: date | None) -> tuple[datetime | None, datetime | None]:
  if start and end and start > end:
    raise badRequest("invalidRange", "Ngày Bắt Đầu Phải Trước Ngày Kết Thúc")
  return (dayStart(start) if start else None), (dayStart(end + timedelta(days=1)) - timedelta(microseconds=1) if end else None)
def paged(index: str, PK: str, cursor: str | None, low: datetime | None = None, high: datetime | None = None, prefix: str | None = None) -> tuple[list[dict[str, Any]], str | None]:
  if low and high and low > high:
    return [], None
  try:
    return dynamo.page(index, PK, start=low.isoformat() if low else None, end=high.isoformat() if high else None, prefix=prefix, cursor=cursor, limit=pageSize)
  except BadCursor as exc:
    raise badRequest("invalidCursor", "Trang Không Hợp Lệ, Vui Lòng Tải Lại") from exc
def paymentResponse(payment: Payment) -> AdminPaymentResponse:
  return AdminPaymentResponse.model_validate({name: getattr(payment, name) for name in AdminPaymentResponse.model_fields})
def listPayments(show: PaymentFilter, start: date | None, end: date | None, cursor: str | None) -> AdminPaymentPage:
  items, nextCursor = paged("GSI2", listing("payments", show), cursor, *bounds(start, end))
  return AdminPaymentPage(items=[paymentResponse(Payment.fromItem(item)) for item in items], nextCursor=nextCursor)
def getPayment(sepayID: int) -> Payment:
  item = dynamo.get(paymentKey(sepayID), "payment")
  if item is None:
    raise notFound("paymentNotFound", "Không Tìm Thấy Giao Dịch")
  payment = Payment.fromItem(item)
  if payment.status != "pending":
    raise AppError(status.HTTP_409_CONFLICT, "paymentResolved", "Giao Dịch Này Đã Được Xử Lý")
  return payment
def resolveOp(payment: Payment) -> dict[str, Any]:
  return putOp(payment.item(), "#applied = :false AND #dismissed = :false", {":false": False})
def creditPayment(admin: User, sepayID: int, data: PaymentCredit) -> AdminPaymentResponse:
  for _ in range(maxAttempts):
    payment = getPayment(sepayID)
    user = userBy("email" if "@" in data.account else "username", data.account)
    if user is None:
      raise notFound("userNotFound", "Không Tìm Thấy Tài Khoản")
    orderItem = dynamo.get(orderKey(payment.orderCode), "order") if payment.orderCode else None
    order = Order.fromItem(orderItem) if orderItem else None
    if order is not None and order.userID != user.ID:
      order = None
    payment.applied = True
    payment.note = data.note
    payment.resolvedBy = admin.username
    payment.resolvedAt = UTCNow()
    operations = [resolveOp(payment)]
    paid = order is not None and order.status != OrderStatus.paid.value
    if order is not None and paid:
      order.status = OrderStatus.paid.value
      order.paidAt = order.updatedAt = UTCNow()
      operations.append(putOp(order.item(), "#status <> :paid", {":paid": OrderStatus.paid.value}))
    operations += creditOps(user, data.credits, CreditReason.purchase if order else CreditReason.adjustment, orderCode=order.code if order else None, note=data.note, paid=payment.amount // goldValue)
    operations += statsOp({"pendingPayments": -1, "paidOrders": int(paid)})
    try:
      dynamo.transact(operations)
    except ConditionFailed:
      continue
    return paymentResponse(payment)
  raise busy()
def dismissPayment(admin: User, sepayID: int, data: PaymentDismiss) -> AdminPaymentResponse:
  for _ in range(maxAttempts):
    payment = getPayment(sepayID)
    payment.dismissed = True
    payment.note = data.note
    payment.resolvedBy = admin.username
    payment.resolvedAt = UTCNow()
    try:
      dynamo.transact([resolveOp(payment), *statsOp({"pendingPayments": -1, "revenue": -payment.amount, monthField(payment.createdAt): -payment.amount})])
    except ConditionFailed:
      continue
    return paymentResponse(payment)
  raise busy()
def userResponse(user: User) -> AdminUserResponse:
  return AdminUserResponse(ID=user.ID, email=user.email, username=user.username, credits=user.credits, hasPassword=user.hasPassword, googleLinked=user.googleSub is not None, createdAt=user.createdAt)
def exactUser(query: str) -> User | None:
  try:
    return getUser(str(uuid.UUID(query)))
  except ValueError:
    return userBy("email" if "@" in query else "username", query)
def listUsers(query: str, start: date | None, end: date | None, cursor: str | None) -> AdminUserPage:
  needle = query.strip().lower()
  if not needle:
    items, nextCursor = paged("GSI2", usersListing, cursor, *bounds(start, end))
    return AdminUserPage(items=[userResponse(User.fromItem(item)) for item in items], nextCursor=nextCursor)
  items, nextCursor = paged("GSI3", usersListing, cursor, prefix=needle)
  users = [User.fromItem(item) for item in items]
  exact = exactUser(needle) if cursor is None else None
  if exact is not None:
    users = [exact, *(user for user in users if user.ID != exact.ID)]
  return AdminUserPage(items=[userResponse(user) for user in users], nextCursor=nextCursor)
def requireUser(userID: str) -> User:
  user = getUser(userID)
  if user is None:
    raise notFound("userNotFound", "Không Tìm Thấy Tài Khoản")
  return user
def userDetail(userID: str) -> AdminUserDetail:
  user = requireUser(userID)
  invitations = len(dynamo.query(ownerIndex(user.ID), index="GSI1"))
  return AdminUserDetail(**userResponse(user).model_dump(), invitations=invitations, entries=listEntries(user), orders=listOrders(user))
def adjustCredits(admin: User, userID: str, data: CreditAdjust) -> AdminUserDetail:
  if data.delta == 0:
    raise badRequest("invalidDelta", "Số Tiền Phải Khác 0")
  for _ in range(maxAttempts):
    user = requireUser(userID)
    if user.credits + data.delta < 0:
      raise badRequest("insufficientCredits", f"Tài Khoản Chỉ Có {goldText(user.credits)}")
    try:
      dynamo.transact(creditOps(user, data.delta, CreditReason.adjustment, note=f"{data.note} · {admin.username}"))
    except ConditionFailed:
      continue
    return userDetail(userID)
  raise busy()
def listRewards(show: RewardStatus, cursor: str | None) -> AdminRewardPage:
  items, nextCursor = paged("GSI2", listing("rewards", show.value), cursor)
  rewards = [Reward.fromItem(item) for item in items]
  names = {item["ID"]: item["username"] for item in dynamo.getMany([(userKey(ID), "profile") for ID in dict.fromkeys(ID for reward in rewards for ID in (reward.inviterID, reward.friendID))])}
  return AdminRewardPage(items=[AdminRewardResponse(inviterID=reward.inviterID, friendID=reward.friendID, inviter=names.get(reward.inviterID), friend=names.get(reward.friendID), kind=reward.kind, paid=reward.paid, gold=reward.gold, status=reward.status, note=reward.note, resolvedBy=reward.resolvedBy, createdAt=reward.createdAt, releaseAt=reward.releaseAt) for reward in rewards], nextCursor=nextCursor)
def listWithdrawals(show: WithdrawalStatus, cursor: str | None) -> AdminWithdrawalPage:
  items, nextCursor = paged("GSI2", listing("withdrawals", show.value), cursor)
  withdrawals = [Withdrawal.fromItem(item) for item in items]
  names = {item["ID"]: item["username"] for item in dynamo.getMany([(userKey(withdrawal.userID), "profile") for withdrawal in withdrawals])}
  return AdminWithdrawalPage(items=[AdminWithdrawalResponse(username=names.get(withdrawal.userID), **{name: getattr(withdrawal, name) for name in AdminWithdrawalResponse.model_fields if name != "username"}) for withdrawal in withdrawals], nextCursor=nextCursor)
def cancelReward(admin: User, inviterID: str, friendID: str, kind: RewardKind, note: str) -> None:
  item = dynamo.get(userKey(inviterID), rewardKey(friendID, kind.value))
  if item is None:
    raise notFound("rewardNotFound", "Không Tìm Thấy Khoản Thưởng")
  try:
    settle(Reward.fromItem(item), RewardStatus.cancelled, [], note, admin.username)
  except ConditionFailed as exc:
    raise AppError(status.HTTP_409_CONFLICT, "rewardClosed", "Khoản Thưởng Này Đã Được Xử Lý") from exc
def orderRows(orders: list[Order]) -> list[AdminOrderResponse]:
  names = {item["ID"]: item["username"] for item in dynamo.getMany([(userKey(order.userID), "profile") for order in orders])}
  return [AdminOrderResponse(code=order.code, username=names.get(order.userID), packKey=order.packKey, credits=order.credits, amount=order.amount, status=orderStatus(order), createdAt=order.createdAt, paidAt=order.paidAt) for order in orders]
def listAllOrders(show: OrderFilter, code: str, start: date | None, end: date | None, cursor: str | None) -> AdminOrderPage:
  code = code.strip().upper()
  if code:
    item = dynamo.get(orderKey(code), "order") if codePattern.fullmatch(code) else None
    return AdminOrderPage(items=orderRows([Order.fromItem(item)] if item else []), nextCursor=None)
  low, high = bounds(start, end)
  cutoff = UTCNow() - orderTTL
  if show == "pending":
    low = max(low, cutoff) if low else cutoff
  if show == "expired":
    high = min(high, cutoff) if high else cutoff
  items, nextCursor = paged("GSI2", listing("orders", OrderStatus.pending.value if show in ("pending", "expired") else show), cursor, low, high)
  return AdminOrderPage(items=orderRows([Order.fromItem(item) for item in items]), nextCursor=nextCursor)