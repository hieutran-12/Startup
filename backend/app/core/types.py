from pydantic import AfterValidator, PlainSerializer, PlainValidator, Strict, WithJsonSchema
from email_validator import EmailNotValidError, validate_email
from pydantic_core import PydanticCustomError
from datetime import date, datetime, time
from typing import Annotated, Any
from urllib.parse import urlsplit
from functools import partial
from enum import Enum
import unicodedata
import contextlib
import uuid
import re
singleLineForbidden = re.compile(r"[\x00-\x1f\x7f-\x9f\u2028\u2029]")
multiLineForbidden = re.compile(r"[\x00-\x08\x0b-\x1f\x7f-\x9f\u2028\u2029]")
spacesPattern = re.compile(r"\s+")
maxBlankLines = 2
URLForbidden = re.compile(r"[\s\x00-\x1f\x7f-\x9f]")
URLScheme = re.compile(r"https?://", re.IGNORECASE)
timePattern = re.compile(r"([01][0-9]|2[0-3]):([0-5][0-9])")
datePattern = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}")
UUIDPattern = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")
def requiredError() -> PydanticCustomError:
  return PydanticCustomError("required", "Không Được Để Trống")
def tooLongError(maxLength: int) -> PydanticCustomError:
  return PydanticCustomError(
    "string_too_long", "Tối Đa {max_length} Ký Tự", {"max_length": maxLength}
  )
def emptyOrTooLong(value: str, *, maxLength: int, required: bool) -> str | None:
  if not value:
    if required:
      raise requiredError()
    return None
  if len(value) > maxLength:
    raise tooLongError(maxLength)
  return value
def parseSingleLine(value: str | None, *, maxLength: int, required: bool) -> str | None:
  if value is None:
    return None
  value = unicodedata.normalize("NFC", value).strip()
  if singleLineForbidden.search(value):
    raise PydanticCustomError(
      "invalidCharacters", "Không Được Chứa Xuống Dòng Hoặc Ký Tự Điều Khiển"
    )
  value = spacesPattern.sub(" ", value)
  return emptyOrTooLong(value, maxLength=maxLength, required=required)
def limitBlankLines(value: str) -> str:
  kept: list[str] = []
  blankRun = 0
  for line in value.split("\n"):
    blankRun = blankRun + 1 if not line.strip() else 0
    if blankRun <= maxBlankLines:
      kept.append(line)
  return "\n".join(kept)
def parseMultiLine(value: str | None, *, maxLength: int, required: bool) -> str | None:
  if value is None:
    return None
  value = unicodedata.normalize("NFC", value).strip()
  value = value.replace("\r\n", "\n").replace("\r", "\n")
  if multiLineForbidden.search(value):
    raise PydanticCustomError("invalidCharacters", "Không Được Chứa Ký Tự Điều Khiển")
  value = limitBlankLines(value)
  return emptyOrTooLong(value, maxLength=maxLength, required=required)
def stringSchema(schema: dict[str, Any], *, nullable: bool) -> WithJsonSchema:
  schema = {"type": "string", **schema}
  return WithJsonSchema({"anyOf": [schema, {"type": "null"}]} if nullable else schema)
def SingleLine(maxLength: int) -> Any:
  validate = partial(parseSingleLine, maxLength=maxLength, required=False)
  return Annotated[
    str | None,
    AfterValidator(validate),
    stringSchema({"maxLength": maxLength}, nullable=True),
  ]
def RequiredSingleLine(maxLength: int) -> Any:
  validate = partial(parseSingleLine, maxLength=maxLength, required=True)
  return Annotated[
    str, AfterValidator(validate), stringSchema({"maxLength": maxLength}, nullable=False)
  ]
def MultiLine(maxLength: int) -> Any:
  validate = partial(parseMultiLine, maxLength=maxLength, required=False)
  return Annotated[
    str | None,
    AfterValidator(validate),
    stringSchema({"maxLength": maxLength}, nullable=True),
  ]
def RequiredMultiLine(maxLength: int) -> Any:
  validate = partial(parseMultiLine, maxLength=maxLength, required=True)
  return Annotated[
    str, AfterValidator(validate), stringSchema({"maxLength": maxLength}, nullable=False)
  ]
emailMaxLength = 320
def parseEmail(value: str) -> str:
  value = unicodedata.normalize("NFC", value).strip().lower()
  if not value:
    raise requiredError()
  if len(value) > emailMaxLength:
    raise tooLongError(emailMaxLength)
  try:
    validate_email(value, check_deliverability=False)
  except EmailNotValidError as exc:
    raise PydanticCustomError("invalidFormat", "Email Không Hợp Lệ") from exc
  return value
Email = Annotated[
  str,
  AfterValidator(parseEmail),
  WithJsonSchema({"type": "string", "format": "email", "maxLength": emailMaxLength}),
]
def parsePassword(value: str, *, minLength: int, maxLength: int) -> str:
  value = unicodedata.normalize("NFC", value)
  if not value:
    raise requiredError()
  if len(value) < minLength:
    raise PydanticCustomError(
      "string_too_short", "Tối Thiểu {min_length} Ký Tự", {"min_length": minLength}
    )
  if len(value) > maxLength:
    raise tooLongError(maxLength)
  return value
def Password(minLength: int, maxLength: int) -> Any:
  validate = partial(parsePassword, minLength=minLength, maxLength=maxLength)
  schema = {"type": "string", "format": "password", "minLength": minLength}
  return Annotated[
    str, AfterValidator(validate), WithJsonSchema({**schema, "maxLength": maxLength})
  ]
def parseHTTPURL(value: str | None, *, maxLength: int) -> str | None:
  if value is None:
    return None
  value = unicodedata.normalize("NFC", value).strip()
  if not value:
    return None
  if URLForbidden.search(value) or not URLScheme.match(value):
    raise PydanticCustomError(
      "invalidFormat",
      "Link Phải Bắt Đầu Bằng http:// Hoặc https:// & Không Có Khoảng Trắng",
    )
  try:
    host = urlsplit(value).hostname
  except ValueError:
    host = None
  if not host:
    raise PydanticCustomError("invalidFormat", "Link Thiếu Tên Miền")
  return emptyOrTooLong(value, maxLength=maxLength, required=False)
def HTTPURL(maxLength: int) -> Any:
  validate = partial(parseHTTPURL, maxLength=maxLength)
  schema = {"format": "uri", "maxLength": maxLength, "pattern": "^[Hh][Tt][Tt][Pp][Ss]?://"}
  return Annotated[str | None, AfterValidator(validate), stringSchema(schema, nullable=True)]
def parseLocalTime(value: Any) -> time:
  if isinstance(value, time) and value.second == value.microsecond == 0 and not value.tzinfo:
    return value
  if isinstance(value, str) and (match := timePattern.fullmatch(value)):
    return time(int(match[1]), int(match[2]))
  raise PydanticCustomError("invalidFormat", "Giờ Phải Có Dạng HH:MM")
LocalTime = Annotated[
  time,
  PlainValidator(parseLocalTime),
  PlainSerializer(lambda value: value.strftime("%H:%M"), return_type=str, when_used="json"),
  WithJsonSchema(
    {"type": "string", "pattern": "^([01][0-9]|2[0-3]):[0-5][0-9]$", "examples": ["18:30"]}
  ),
]
def parseDate(value: Any) -> date:
  if isinstance(value, date) and not isinstance(value, datetime):
    return value
  if isinstance(value, str) and datePattern.fullmatch(value):
    with contextlib.suppress(ValueError):
      return date.fromisoformat(value)
  raise PydanticCustomError("invalidFormat", "Ngày Phải Có Dạng YYYY-MM-DD")
ISODate = Annotated[
  date,
  PlainValidator(parseDate),
  PlainSerializer(date.isoformat, return_type=str, when_used="json"),
  WithJsonSchema({"type": "string", "format": "date", "examples": ["2026-12-20"]}),
]
def parseUUID(value: Any) -> uuid.UUID:
  if isinstance(value, uuid.UUID):
    return value
  if isinstance(value, str) and UUIDPattern.fullmatch(value):
    return uuid.UUID(value)
  raise PydanticCustomError("invalidFormat", "ID Phải Là UUID Viết Thường")
UUID = Annotated[
  uuid.UUID,
  PlainValidator(parseUUID),
  PlainSerializer(str, return_type=str, when_used="json"),
  WithJsonSchema({"type": "string", "format": "uuid"}),
]
def Choice[E: Enum](enumCls: type[E]) -> Any:
  return Annotated[enumCls, Strict(False)]