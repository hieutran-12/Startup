from app.core.db import ConditionFailed, dynamo, updateOp
from app.core.errors import AppError, rateLimited
from app.core.stats import countTraffic, localDay
from ipaddress import ip_address, ip_network
from app.core.deps import CurrentUser
from app.core.config import settings
from collections.abc import Sequence
from fastapi import Request
import hashlib
import hmac
import math
import json
import time
Rule = tuple[str, int, int]
def hitAll(rules: Sequence[Rule]) -> None:
  now = time.time()
  starts = [int(now // window) * window for _, _, window in rules]
  operations = [updateOp(f"rate#{key}#{window}#{start}", "rate", "ADD #hits :one SET #TTL = :TTL", {":one": 1, ":TTL": start + window + 60, ":limit": limit}, "attribute_not_exists(#hits) OR #hits < :limit") for (key, limit, window), start in zip(rules, starts, strict=True)]
  try:
    dynamo.transact(operations)
  except ConditionFailed as exc:
    retryAfter = max((math.ceil(start + window - now) for index, ((_, _, window), start) in enumerate(zip(rules, starts, strict=True)) if exc.failedAt(index)), default=1)
    raise rateLimited(retryAfter) from exc
cloudflareRanges = tuple(ip_network(block) for block in ("173.245.48.0/20", "103.21.244.0/22", "103.22.200.0/22", "103.31.4.0/22", "141.101.64.0/18", "108.162.192.0/18", "190.93.240.0/20", "188.114.96.0/20", "197.234.240.0/22", "198.41.128.0/17", "162.158.0.0/15", "104.16.0.0/13", "104.24.0.0/14", "172.64.0.0/13", "131.0.72.0/22", "2400:cb00::/32", "2606:4700::/32", "2803:f800::/32", "2405:b500::/32", "2405:8100::/32", "2a06:98c0::/29", "2c0f:f248::/32"))
def fromCloudflare(source: str) -> bool:
  try:
    address = ip_address(source)
  except ValueError:
    return False
  return any(address in block for block in cloudflareRanges)
def clientIP(request: Request) -> str:
  try:
    source = str(json.loads(request.headers.get("x-amzn-request-context", ""))["http"]["sourceIp"])
  except (ValueError, KeyError, TypeError):
    source = request.client.host if request.client else "unknown"
  visitor = request.headers.get("cf-connecting-ip", "").strip()
  return visitor if visitor and fromCloudflare(source) else source
def limitRegisterIP(request: Request) -> None:
  hitAll(((f"register:{clientIP(request)}", settings.rateLimitRegisterPerHour, 3600),))
def limitLoginIP(request: Request) -> None:
  hitAll(((f"login:{clientIP(request)}", settings.rateLimitLoginPerMinute, 60),))
def limitLoginAccount(account: str) -> None:
  hitAll(((f"loginAccount:{account}", settings.rateLimitLoginAccountPer15Minutes, 15 * 60),))
def limitMail(request: Request, email: str) -> None:
  hitAll(((f"mail1m:{email}", 1, 60), (f"mail1h:{email}", 5, 3600), (f"mailIP:{clientIP(request)}", 20, 3600)))
def limitSecretAnswer(request: Request, slug: str) -> None:
  hitAll(((f"secret:{clientIP(request)}:{slug}", 10, 15 * 60), (f"secretSlug:{slug}", 60, 3600)))
def limitLucky(request: Request, slug: str) -> None:
  hitAll(((f"lucky:{clientIP(request)}:{slug}", 150, 15 * 60),))
def limitGuestbook(request: Request, slug: str) -> None:
  hitAll(((f"book:{clientIP(request)}:{slug}", 30, 15 * 60), (f"bookSlug:{slug}", 600, 3600)))
def countView(request: Request, invitationID: str) -> bool:
  try:
    hitAll(((f"view:{clientIP(request)}:{invitationID}", 1, 30 * 60),))
  except AppError:
    return False
  return True
def newVisitor(address: str) -> bool:
  now = time.time()
  visitor = hmac.new(settings.originSecret.encode(), f"{localDay().isoformat()}|{address}".encode(), hashlib.sha256).hexdigest()
  try:
    dynamo.put({"PK": f"visitor#{visitor}", "SK": "visitor", "TTL": int(now) + 2 * 86400}, "attribute_not_exists(PK)")
  except ConditionFailed:
    return False
  return True
def countVisit(request: Request) -> None:
  address = clientIP(request)
  try:
    hitAll(((f"visit:{address}", 60, 60),))
  except AppError:
    return
  countTraffic("pageViews", *(("visitors",) if newVisitor(address) else ()))
def limitCodeCheck(request: Request) -> None:
  hitAll(((f"code:{clientIP(request)}", 30, 15 * 60),))
def limitRefreshIP(request: Request) -> None:
  hitAll(((f"refresh:{clientIP(request)}", settings.rateLimitRefreshPerMinute, 60),))
def limitOAuthIP(request: Request) -> None:
  hitAll(((f"oauth:{clientIP(request)}", settings.rateLimitOAuthPerMinute, 60),))
def limitUploadUser(user: CurrentUser) -> None:
  hitAll(((f"upload1m:{user.ID}", settings.rateLimitUploadPerMinute, 60), (f"upload1h:{user.ID}", settings.rateLimitUploadPerHour, 3600)))
def limitCreateUser(user: CurrentUser) -> None:
  hitAll(((f"create1m:{user.ID}", 10, 60), (f"create1d:{user.ID}", 50, 86400)))
def limitOrderUser(user: CurrentUser) -> None:
  hitAll(((f"order1m:{user.ID}", 10, 60), (f"order1h:{user.ID}", 30, 3600), (f"order1d:{user.ID}", 60, 86400)))