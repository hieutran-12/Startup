from typing import Any, ClassVar, Union, get_args, get_origin, get_type_hints
from boto3.dynamodb.types import TypeDeserializer, TypeSerializer
from datetime import UTC, date, datetime, time
from collections.abc import Mapping, Sequence
from botocore.exceptions import ClientError
from app.core.config import settings
from botocore.config import Config
from dataclasses import fields
from decimal import Decimal
from types import UnionType
from time import sleep
import base64
import boto3
import json
import uuid
import re
serializer = TypeSerializer()
deserializer = TypeDeserializer()
namePattern = re.compile(r"#(\w+)")
def UTCNow() -> datetime:
  return datetime.now(UTC)
def newID() -> str:
  return str(uuid.uuid4())
def epoch(moment: datetime) -> int:
  return int(moment.timestamp())
def userKey(userID: str) -> str:
  return f"user#{userID}"
def invitationKey(invitationID: str) -> str:
  return f"inv#{invitationID}"
def plain(value: Any) -> Any:
  if isinstance(value, Decimal):
    return int(value) if value == value.to_integral_value() else float(value)
  if isinstance(value, dict):
    return {key: plain(item) for key, item in value.items()}
  if isinstance(value, (list, set, tuple)):
    return [plain(item) for item in value]
  return value
def dump(value: Any) -> Any:
  if isinstance(value, datetime):
    return value.astimezone(UTC).isoformat()
  if isinstance(value, date):
    return value.isoformat()
  if isinstance(value, time):
    return value.strftime("%H:%M")
  return value
def encode(item: Mapping[str, Any]) -> dict[str, Any]:
  return {key: serializer.serialize(dump(value)) for key, value in item.items() if value is not None}
def decode(item: Mapping[str, Any]) -> dict[str, Any]:
  return {key: plain(deserializer.deserialize(value)) for key, value in item.items()}
def load(hint: Any, value: Any) -> Any:
  if value is None:
    return None
  kinds = [kind for kind in get_args(hint) if kind is not type(None)] if get_origin(hint) in (Union, UnionType) else [hint]
  kind = kinds[0] if kinds else hint
  if kind is datetime:
    return datetime.fromisoformat(value)
  if kind is date:
    return date.fromisoformat(value)
  if kind is time:
    return time.fromisoformat(value)
  return value
class Record:
  def dbKeys(self) -> dict[str, Any]:
    raise NotImplementedError
  def item(self) -> dict[str, Any]:
    return {**{field.name: getattr(self, field.name) for field in fields(self)}, **self.dbKeys()}
  @classmethod
  def fromItem(cls, item: Mapping[str, Any]) -> Any:
    hints = get_type_hints(cls)
    return cls(**{field.name: load(hints[field.name], item[field.name]) for field in fields(cls) if field.name in item})
goldPerV = 129
class GoldRecord(Record):
  goldFields: ClassVar[dict[str, str]] = {}
  def item(self) -> dict[str, Any]:
    return {self.goldFields.get(name, name): value for name, value in super().item().items()}
  @classmethod
  def fromItem(cls, item: Mapping[str, Any]) -> Any:
    amounts = {name: item[stored] if stored in item else item[name] * goldPerV for name, stored in cls.goldFields.items() if stored in item or name in item}
    return super().fromItem({**item, **amounts})
class BadCursor(Exception):
  pass
def writeCursor(key: Mapping[str, Any]) -> str:
  return base64.urlsafe_b64encode(json.dumps(key, separators=(",", ":")).encode()).decode().rstrip("=")
def readCursor(cursor: str, names: Sequence[str]) -> dict[str, Any]:
  try:
    key = json.loads(base64.urlsafe_b64decode(cursor + "=" * (-len(cursor) % 4)))
  except (ValueError, UnicodeDecodeError) as exc:
    raise BadCursor from exc
  if not isinstance(key, dict) or set(key) != set(names) or not all(isinstance(value, dict) and set(value) == {"S"} and isinstance(value["S"], str) for value in key.values()):
    raise BadCursor
  return key
class ConditionFailed(Exception):
  def __init__(self, reasons: Sequence[str] = ()) -> None:
    self.reasons = list(reasons)
    super().__init__(",".join(self.reasons))
  def failedAt(self, index: int) -> bool:
    return index < len(self.reasons) and self.reasons[index] == "ConditionalCheckFailed"
def expressionNames(*expressions: str | None) -> dict[str, str]:
  return {f"#{name}": name for expression in expressions if expression for name in namePattern.findall(expression)}
def withExpression(params: dict[str, Any], condition: str | None, values: Mapping[str, Any] | None, update: str | None = None) -> dict[str, Any]:
  if update:
    params["UpdateExpression"] = update
  if condition:
    params["ConditionExpression"] = condition
  if names := expressionNames(update, condition):
    params["ExpressionAttributeNames"] = names
  if values:
    params["ExpressionAttributeValues"] = encode(values)
  return params
def keyOf(PK: str, SK: str) -> dict[str, Any]:
  return {"PK": {"S": PK}, "SK": {"S": SK}}
def putOp(item: Mapping[str, Any], condition: str | None = None, values: Mapping[str, Any] | None = None) -> dict[str, Any]:
  return {"Put": withExpression({"TableName": settings.dynamoTable, "Item": encode(item)}, condition, values)}
def updateOp(PK: str, SK: str, update: str, values: Mapping[str, Any], condition: str | None = None) -> dict[str, Any]:
  return {"Update": withExpression({"TableName": settings.dynamoTable, "Key": keyOf(PK, SK)}, condition, values, update)}
def deleteOp(PK: str, SK: str, condition: str | None = None, values: Mapping[str, Any] | None = None) -> dict[str, Any]:
  return {"Delete": withExpression({"TableName": settings.dynamoTable, "Key": keyOf(PK, SK)}, condition, values)}
def claimOp(kind: str, value: str, targetID: str) -> dict[str, Any]:
  return putOp({"PK": f"{kind}#{value}", "SK": "unique", "targetID": targetID}, "attribute_not_exists(PK)")
def releaseOp(kind: str, value: str, targetID: str) -> dict[str, Any]:
  return deleteOp(f"{kind}#{value}", "unique", "#targetID = :targetID", {":targetID": targetID})
class Dynamo:
  def __init__(self) -> None:
    self.client: Any = boto3.client("dynamodb", region_name=settings.AWSRegion, config=Config(retries={"mode": "standard", "max_attempts": 4}, connect_timeout=3, read_timeout=5))
  def call(self, method: str, **params: Any) -> dict[str, Any]:
    try:
      return getattr(self.client, method)(**params)
    except ClientError as exc:
      code = exc.response.get("Error", {}).get("Code")
      if code == "ConditionalCheckFailedException":
        raise ConditionFailed(["ConditionalCheckFailed"]) from exc
      if code == "TransactionCanceledException":
        reasons = [reason.get("Code", "None") for reason in exc.response.get("CancellationReasons", [])]
        if any(reason in ("ConditionalCheckFailed", "TransactionConflict") for reason in reasons):
          raise ConditionFailed(reasons) from exc
      raise
  def get(self, PK: str, SK: str) -> dict[str, Any] | None:
    item = self.call("get_item", TableName=settings.dynamoTable, Key=keyOf(PK, SK), ConsistentRead=True).get("Item")
    return decode(item) if item else None
  def query(self, PK: str, prefix: str = "", *, before: str | None = None, index: str | None = None, newestFirst: bool = False, limit: int | None = None) -> list[dict[str, Any]]:
    keyName, sortName = ("GSI1PK", "GSI1SK") if index else ("PK", "SK")
    expression = "#key = :key" + (" AND begins_with(#sort, :prefix)" if prefix else " AND #sort < :before" if before else "")
    params: dict[str, Any] = {"TableName": settings.dynamoTable, "KeyConditionExpression": expression, "ExpressionAttributeNames": {"#key": keyName, **({"#sort": sortName} if prefix or before else {})}, "ExpressionAttributeValues": encode({":key": PK, ":prefix": prefix or None, ":before": before}), "ScanIndexForward": not newestFirst}
    if index:
      params["IndexName"] = index
    else:
      params["ConsistentRead"] = True
    items: list[dict[str, Any]] = []
    while True:
      if limit:
        params["Limit"] = limit - len(items)
      page = self.call("query", **params)
      items += [decode(item) for item in page.get("Items", [])]
      if "LastEvaluatedKey" not in page or (limit and len(items) >= limit):
        return items
      params["ExclusiveStartKey"] = page["LastEvaluatedKey"]
  def page(self, index: str, PK: str, *, start: str | None = None, end: str | None = None, prefix: str | None = None, cursor: str | None = None, limit: int = 25) -> tuple[list[dict[str, Any]], str | None]:
    keyName, sortName = f"{index}PK", f"{index}SK"
    condition = " AND begins_with(#sort, :prefix)" if prefix else " AND #sort BETWEEN :start AND :end" if start and end else " AND #sort >= :start" if start else " AND #sort <= :end" if end else ""
    params: dict[str, Any] = {"TableName": settings.dynamoTable, "IndexName": index, "KeyConditionExpression": "#key = :key" + condition, "ExpressionAttributeNames": {"#key": keyName, **({"#sort": sortName} if condition else {})}, "ExpressionAttributeValues": encode({":key": PK, ":prefix": prefix or None, ":start": start if not prefix else None, ":end": end if not prefix else None}), "ScanIndexForward": bool(prefix)}
    if cursor:
      params["ExclusiveStartKey"] = readCursor(cursor, ("PK", "SK", keyName, sortName))
    items: list[dict[str, Any]] = []
    while len(items) <= limit:
      params["Limit"] = limit + 1 - len(items)
      try:
        result = self.call("query", **params)
      except ClientError as exc:
        if cursor and exc.response.get("Error", {}).get("Code") == "ValidationException":
          raise BadCursor from exc
        raise
      items += [decode(item) for item in result.get("Items", [])]
      if "LastEvaluatedKey" not in result:
        break
      params["ExclusiveStartKey"] = result["LastEvaluatedKey"]
    if len(items) <= limit:
      return items, None
    last = items[limit - 1]
    return items[:limit], writeCursor(encode({name: last[name] for name in ("PK", "SK", keyName, sortName)}))
  def getMany(self, keys: Sequence[tuple[str, str]]) -> list[dict[str, Any]]:
    unique = [keyOf(PK, SK) for PK, SK in dict.fromkeys(keys)]
    items: list[dict[str, Any]] = []
    for start in range(0, len(unique), 100):
      pending = unique[start:start + 100]
      for attempt in range(8):
        if attempt:
          sleep(0.05 * 2 ** attempt)
        result = self.call("batch_get_item", RequestItems={settings.dynamoTable: {"Keys": pending, "ConsistentRead": True}})
        items += [decode(item) for item in result.get("Responses", {}).get(settings.dynamoTable, [])]
        pending = result.get("UnprocessedKeys", {}).get(settings.dynamoTable, {}).get("Keys", [])
        if not pending:
          break
      if pending:
        raise RuntimeError("batchGetIncomplete")
    return items
  def put(self, item: Mapping[str, Any], condition: str | None = None, values: Mapping[str, Any] | None = None) -> None:
    self.call("put_item", **putOp(item, condition, values)["Put"])
  def update(self, PK: str, SK: str, update: str, values: Mapping[str, Any], condition: str | None = None) -> None:
    self.call("update_item", **updateOp(PK, SK, update, values, condition)["Update"])
  def delete(self, PK: str, SK: str, condition: str | None = None, values: Mapping[str, Any] | None = None) -> None:
    self.call("delete_item", **deleteOp(PK, SK, condition, values)["Delete"])
  def transact(self, operations: Sequence[dict[str, Any]]) -> None:
    if operations:
      self.call("transact_write_items", TransactItems=list(operations))
  def claimedBy(self, kind: str, value: str) -> str | None:
    item = self.get(f"{kind}#{value}", "unique")
    return item["targetID"] if item else None
dynamo = Dynamo()