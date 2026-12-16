from app.core.db import dynamo, updateOp
from collections import Counter
from datetime import datetime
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