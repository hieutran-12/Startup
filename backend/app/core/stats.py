from app.core.db import dynamo, epoch, updateOp, UTCNow
from collections.abc import Sequence
from collections import Counter
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo
from typing import Any
import secrets
localZone = ZoneInfo("Asia/Ho_Chi_Minh")
statsKey = "stats"
shardCount = 10
def monthField(moment: datetime) -> str:
  return "revenue" + moment.astimezone(localZone).strftime("%Y%m")
def productField(product: str) -> str:
  return "published" + product[:1].upper() + product[1:]
def publishedDeltas(product: str, delta: int) -> dict[str, int]:
  return {"published": delta, productField(product): delta}
def statsOp(deltas: dict[str, int]) -> list[dict[str, Any]]:
  changes = {name: delta for name, delta in deltas.items() if delta}
  if not changes:
    return []
  return [updateOp(statsKey, f"shard#{secrets.randbelow(shardCount)}", "ADD " + ", ".join(f"#{name} :{name}" for name in changes), {f":{name}": delta for name, delta in changes.items()})]
def totals() -> Counter[str]:
  result: Counter[str] = Counter()
  for item in dynamo.query(statsKey, "shard#"):
    result.update({name: value for name, value in item.items() if name not in ("PK", "SK")})
  return result
def templateUseOp(templateKey: str) -> dict[str, Any]:
  return updateOp(statsKey, f"templates#{secrets.randbelow(shardCount)}", f"ADD #{templateKey} :one", {":one": 1})
def templateUses() -> Counter[str]:
  result: Counter[str] = Counter()
  for item in dynamo.query(statsKey, "templates#"):
    result.update({name: value for name, value in item.items() if name not in ("PK", "SK")})
  return result
trafficKey = "traffic"
trafficFields = ("pageViews", "visitors", "cardViews")
trafficRetention = timedelta(days=400)
def localDay() -> date:
  return UTCNow().astimezone(localZone).date()
def countTraffic(*names: str) -> None:
  dynamo.update(trafficKey, localDay().isoformat(), "SET #TTL = :TTL ADD " + ", ".join(f"#{name} :one" for name in names), {":one": 1, ":TTL": epoch(UTCNow() + trafficRetention)})
def trafficByDay(days: Sequence[date]) -> dict[str, dict[str, Any]]:
  return {item["SK"]: item for item in dynamo.getMany([(trafficKey, day.isoformat()) for day in days])}