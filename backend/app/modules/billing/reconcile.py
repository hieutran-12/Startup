from app.modules.billing.models import Order, OrderStatus, listing, orderKey, paymentKey
from app.modules.billing.service import findCode, handleSepay
from app.modules.billing.schemas import SepayWebhook
from datetime import datetime, timedelta
from app.core.db import dynamo, UTCNow
from app.core.config import settings
from app.core.stats import localZone
from app.core.mail import alertAdmin
from urllib.parse import urlencode
from typing import Any
import urllib.request
import json
transactionsURL = "https://my.sepay.vn/userapi/transactions/list"
lookback = timedelta(days=3)
webhookGrace = timedelta(minutes=3)
timeoutSeconds = 15
paymentStatuses = ("credited", "pending", "dismissed")
recentPayments = 1000
def fetchTransactions(since: datetime) -> list[dict[str, Any]]:
  query = urlencode({"transaction_date_min": since.astimezone(localZone).strftime("%Y-%m-%d")})
  request = urllib.request.Request(f"{transactionsURL}?{query}", headers={"Authorization": f"Bearer {settings.sepayAPIToken}", "Accept": "application/json", "User-Agent": "Mozilla/5.0"})
  with urllib.request.urlopen(request, timeout=timeoutSeconds) as response:
    return json.loads(response.read())["transactions"]
def toWebhook(row: dict[str, Any]) -> SepayWebhook:
  return SepayWebhook(id=int(row["id"]), gateway=row.get("bank_brand_name"), transactionDate=row.get("transaction_date"), accountNumber=row.get("account_number"), code=row.get("code"), content=row.get("transaction_content"), transferType="in", transferAmount=int(float(row.get("amount_in") or 0)), referenceCode=row.get("reference_number"))
def isSettled(row: dict[str, Any], now: datetime) -> bool:
  happened = datetime.strptime(row["transaction_date"], "%Y-%m-%d %H:%M:%S").replace(tzinfo=localZone)
  return happened <= now - webhookGrace
def recordedReferences(since: datetime) -> set[str]:
  return {item["referenceCode"] for status in paymentStatuses for item in dynamo.page("GSI2", listing("payments", status), start=since.isoformat(), limit=recentPayments)[0] if item.get("referenceCode")}
def isMissed(data: SepayWebhook) -> bool:
  code = findCode(data)
  item = dynamo.get(orderKey(code), "order") if code and data.transferAmount > 0 else None
  if item is None or Order.fromItem(item).status == OrderStatus.paid.value:
    return False
  return dynamo.get(paymentKey(data.ID), "payment") is None
def reconcile() -> int:
  if not settings.sepayAPIToken:
    return 0
  now = UTCNow()
  missed = [data for data in (toWebhook(row) for row in fetchTransactions(now - lookback) if isSettled(row, now)) if isMissed(data)]
  if not missed:
    return 0
  known = recordedReferences(now - lookback - timedelta(days=1))
  found = [data for data in missed if data.referenceCode not in known]
  for data in found:
    handleSepay(data)
  if found:
    alertAdmin("Có Giao Dịch SePay Không Báo Về Web", ["Web Vừa Tự Đối Soát & Ghi Nhận Các Giao Dịch Sau, Hãy Kiểm Tra Webhook Trong Trang SePay:", *(f"{findCode(data)}: {data.transferAmount:,}đ".replace(",", ".") for data in found)])
  return len(found)