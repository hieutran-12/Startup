from app.modules.billing.models import ActiveOrder, CreditEntry, CreditReason, Order, OrderStatus, Pack, PackKey, Payment, activeOrderKey, goldValue, orderKey, ordersIndex, packs, paymentKey
from app.modules.billing.schemas import CreditEntryResponse, OrderResponse, SepayWebhook
from app.core.db import ConditionFailed, dynamo, goldPerV, putOp, updateOp, userKey, UTCNow
from app.core.errors import AppError, badRequest, notFound, unauthorized
from app.modules.products.pricing import packOf
from app.modules.invitations.models import Invitation
from app.modules.auth.models import User, getUser
from app.core.stats import monthField, statsOp
from app.core.config import settings
from urllib.parse import urlencode
from datetime import timedelta
from fastapi import status
from typing import Any
import hashlib
import secrets
import hmac
import time
import re
codePrefix = "VOWS"
codeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
codePattern = re.compile(rf"{codePrefix}[{codeAlphabet}]{{8}}")
orderTTL = timedelta(hours=24)
historyLimit = 50
signatureTolerance = 300
maxAttempts = 3
def newCode() -> str:
  return codePrefix + "".join(secrets.choice(codeAlphabet) for _ in range(8))
def orderStatus(order: Order) -> str:
  if order.status != OrderStatus.pending.value:
    return order.status
  return "expired" if order.expiresAt <= UTCNow() else "pending"
def QRURL(order: Order) -> str:
  return "https://qr.sepay.vn/img?" + urlencode({"acc": settings.sepayAccountNumber, "bank": settings.sepayBank, "amount": order.amount, "des": order.code, "template": "compact"})
def toOrderResponse(order: Order) -> OrderResponse:
  return OrderResponse(ID=order.code, code=order.code, packKey=PackKey(order.packKey), credits=order.credits, amount=order.amount, status=orderStatus(order), createdAt=order.createdAt, expiresAt=order.expiresAt, paidAt=order.paidAt, bank=settings.sepayBank, accountNumber=settings.sepayAccountNumber, accountName=settings.sepayAccountName, QRURL=QRURL(order))
def goldText(amount: int) -> str:
  return f"{amount * goldValue:,}đ".replace(",", ".")
def creditOps(user: User, delta: int, reason: CreditReason, *, orderCode: str | None = None, invitationID: str | None = None, note: str | None = None, paid: int = 0, reward: int = 0, withdrawn: int = 0) -> list[dict[str, Any]]:
  balance = user.credits + delta
  spent = max(0, -delta) - withdrawn
  paidGold = min(max(0, user.paidGold - spent) + min(paid, max(0, delta)), balance)
  rewardGold = min(user.rewardGold + reward - withdrawn, balance)
  legacy = user.credits // goldPerV if user.credits % goldPerV == 0 else -1
  now = UTCNow()
  entry = CreditEntry(userID=user.ID, delta=delta, balance=balance, reason=reason.value, orderCode=orderCode, invitationID=invitationID, note=note[:200] if note else None, createdAt=now)
  return [updateOp(userKey(user.ID), "profile", "SET #gold = :balance, #paidGold = :paidGold, #rewardGold = :rewardGold, #updatedAt = :now REMOVE #credits", {":balance": balance, ":paidGold": paidGold, ":rewardGold": rewardGold, ":current": user.credits, ":legacy": legacy, ":now": now}, "#gold = :current OR (attribute_not_exists(#gold) AND #credits = :legacy)"), putOp(entry.item())]
def orderPending() -> AppError:
  return AppError(status.HTTP_409_CONFLICT, "orderPending", "Bạn Đang Có Đơn Chờ Thanh Toán. Hãy Thanh Toán Hoặc Hủy Đơn Đó Trước Khi Tạo Đơn Mới")
def exactPack(credits: int | None) -> Pack:
  if credits is None:
    raise badRequest("creditsRequired", "Cần Nhập Số Tiền Muốn Nạp")
  return Pack(credits=credits, amount=credits * goldValue)
def createOrder(user: User, packKey: PackKey, credits: int | None = None, replace: bool = False) -> Order:
  if packKey != PackKey.exact and packKey not in packs:
    raise AppError(status.HTTP_409_CONFLICT, "packChanged", "Các Gói Nạp Vừa Được Cập Nhật, Hãy Tải Lại Trang Để Chọn Gói Mới")
  pack = exactPack(credits) if packKey == PackKey.exact else packOf(packKey)
  for _ in range(5):
    lock = dynamo.get(userKey(user.ID), activeOrderKey)
    item = dynamo.get(orderKey(lock["code"]), "order") if lock else None
    current = Order.fromItem(item) if item else None
    now = UTCNow()
    replaced: list[dict[str, Any]] = []
    if current is not None and orderStatus(current) == "pending":
      if not replace:
        raise orderPending()
      if current.credits == pack.credits and current.amount == pack.amount:
        return current
      current.status = OrderStatus.cancelled.value
      current.updatedAt = now
      replaced = [putOp(current.item(), "#status = :pending", {":pending": OrderStatus.pending.value})]
    order = Order(code=newCode(), userID=user.ID, packKey=packKey.value, credits=pack.credits, amount=pack.amount, expiresAt=now + orderTTL, createdAt=now, updatedAt=now)
    guard = ActiveOrder(userID=user.ID, code=order.code, expiresAt=order.expiresAt).item()
    try:
      dynamo.transact([putOp(order.item(), "attribute_not_exists(PK)"), putOp(guard, "#code = :code", {":code": lock["code"]}) if lock else putOp(guard, "attribute_not_exists(PK)"), *replaced])
    except ConditionFailed:
      continue
    return order
  raise AppError(status.HTTP_503_SERVICE_UNAVAILABLE, "orderFailed", "Không Tạo Được Đơn Hàng, Vui Lòng Thử Lại")
def listOrders(user: User) -> list[OrderResponse]:
  return [toOrderResponse(Order.fromItem(item)) for item in dynamo.query(ordersIndex(user.ID), index="GSI1", newestFirst=True, limit=historyLimit)]
def getOrder(user: User, code: str) -> Order:
  item = dynamo.get(orderKey(code), "order") if codePattern.fullmatch(code) else None
  order = Order.fromItem(item) if item else None
  if order is None or order.userID != user.ID:
    raise notFound("orderNotFound", "Không Tìm Thấy Đơn Hàng")
  return order
def cancelOrder(user: User, code: str) -> Order:
  order = getOrder(user, code)
  if orderStatus(order) != "pending":
    raise AppError(status.HTTP_409_CONFLICT, "orderClosed", "Đơn Này Không Còn Chờ Thanh Toán")
  order.status = OrderStatus.cancelled.value
  order.updatedAt = UTCNow()
  try:
    dynamo.put(order.item(), "#status = :pending", {":pending": OrderStatus.pending.value})
  except ConditionFailed as exc:
    raise AppError(status.HTTP_409_CONFLICT, "orderClosed", "Đơn Này Không Còn Chờ Thanh Toán") from exc
  return order
def listEntries(user: User) -> list[CreditEntryResponse]:
  return [CreditEntryResponse.model_validate(CreditEntry.fromItem(item), from_attributes=True) for item in dynamo.query(userKey(user.ID), "credit#", newestFirst=True, limit=historyLimit)]
def unlockOps(user: User | None, invitation: Invitation, cost: int, expectedCost: int | None = None) -> list[dict[str, Any]]:
  credits = user.credits if user else 0
  if expectedCost is not None and expectedCost != cost:
    raise AppError(status.HTTP_409_CONFLICT, "priceChanged", f"Giá Đăng Thiệp Vừa Đổi Thành {goldText(cost)}, Hãy Xem Lại Trước Khi Đăng")
  if user is None or credits < cost:
    raise AppError(status.HTTP_402_PAYMENT_REQUIRED, "insufficientCredits", f"Cần {goldText(cost)} Để Đăng Thiệp, Bạn Đang Có {goldText(credits)}")
  return creditOps(user, -cost, CreditReason.publish, invitationID=invitation.ID, note=invitation.title)
def checkWebhookSignature(signature: str | None, timestamp: str | None, body: bytes) -> None:
  secret = settings.sepayWebhookSecret
  if not signature or not timestamp or not timestamp.isdigit():
    raise unauthorized("invalidSignature", "Chữ Ký Webhook Không Hợp Lệ")
  if abs(time.time() - int(timestamp)) > signatureTolerance:
    raise unauthorized("signatureExpired", "Webhook Đã Hết Hạn")
  expected = "sha256=" + hmac.new(secret.encode(), timestamp.encode() + b"." + body, hashlib.sha256).hexdigest()
  if not hmac.compare_digest(signature.strip().lower().encode(), expected.encode()):
    raise unauthorized("invalidSignature", "Chữ Ký Webhook Không Hợp Lệ")
def findCode(data: SepayWebhook) -> str | None:
  for text in (data.code, data.content, data.description):
    if text and (match := codePattern.search(re.sub(r"[^A-Z0-9]", "", text.upper()))):
      return match.group(0)
  return None
def handleSepay(data: SepayWebhook) -> None:
  if data.transferType != "in" or data.transferAmount <= 0:
    return
  code = findCode(data)
  for _ in range(maxAttempts):
    if dynamo.get(paymentKey(data.ID), "payment") is not None:
      return
    orderItem = dynamo.get(orderKey(code), "order") if code else None
    order = Order.fromItem(orderItem) if orderItem else None
    payment = Payment(sepayID=data.ID, amount=data.transferAmount, content=(data.content or data.description or "")[:500], orderCode=order.code if order else None, gateway=(data.gateway or "")[:100] or None, referenceCode=(data.referenceCode or "")[:100] or None, transactionDate=(data.transactionDate or "")[:32] or None)
    user = getUser(order.userID) if order else None
    operations: list[dict[str, Any]] = []
    if order is not None and user is not None and order.status != OrderStatus.paid.value and data.transferAmount >= order.amount:
      payment.applied = True
      order.status = OrderStatus.paid.value
      order.paidAt = order.updatedAt = UTCNow()
      operations = [putOp(order.item(), "#status <> :paid", {":paid": OrderStatus.paid.value}), *creditOps(user, order.credits, CreditReason.purchase, orderCode=order.code, paid=order.amount // goldValue, note=f"Gói {goldText(order.credits)} · {order.code}")]
    operations += statsOp({"revenue": payment.amount, monthField(payment.createdAt): payment.amount, "paidOrders": int(payment.applied), "pendingPayments": int(not payment.applied)})
    try:
      dynamo.transact([putOp(payment.item(), "attribute_not_exists(PK)"), *operations])
    except ConditionFailed as exc:
      if exc.failedAt(0):
        return
      continue
    return
  raise AppError(status.HTTP_503_SERVICE_UNAVAILABLE, "webhookBusy", "Đang Xử Lý Giao Dịch Khác, Vui Lòng Gửi Lại")