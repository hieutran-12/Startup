from starlette.exceptions import HTTPException as StarletteHTTPException
from fastapi.exceptions import RequestValidationError
from collections.abc import Mapping, Sequence
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from http import HTTPStatus
from typing import Any
import re
ErrorDetail = dict[str, str]
codeMessages = {
  "required": "Không Được Để Trống",
  "invalidFormat": "Sai Định Dạng",
  "invalidCharacters": "Chứa Ký Tự Không Hợp Lệ",
  "tooLong": "Quá Dài",
  "outOfRange": "Ngoài Khoảng Cho Phép",
  "invalidChoice": "Giá Trị Không Hợp Lệ",
  "unknownField": "Trường Không Được Hỗ Trợ",
  "invalidReference": "Tham Chiếu Không Hợp Lệ",
}
fieldErrorCodes = frozenset(codeMessages)
pydanticCodes = {
  "missing": "required",
  "extra_forbidden": "unknownField",
  "string_too_long": "tooLong",
  "too_long": "tooLong",
  "string_too_short": "outOfRange",
  "too_short": "outOfRange",
  "greater_than": "outOfRange",
  "greater_than_equal": "outOfRange",
  "less_than": "outOfRange",
  "less_than_equal": "outOfRange",
  "enum": "invalidChoice",
  "literal_error": "invalidChoice",
}
pydanticMessages = {
  "string_too_long": "Tối Đa {max_length} Ký Tự",
  "too_long": "Tối Đa {max_length} Phần Tử",
  "string_too_short": "Tối Thiểu {min_length} Ký Tự",
  "too_short": "Tối Thiểu {min_length} Phần Tử",
  "greater_than": "Phải Lớn Hơn {gt}",
  "greater_than_equal": "Phải Lớn Hơn Hoặc Bằng {ge}",
  "less_than": "Phải Nhỏ Hơn {lt}",
  "less_than_equal": "Phải Nhỏ Hơn Hoặc Bằng {le}",
  "enum": "Phải Là Một Trong: {expected}",
  "literal_error": "Phải Là Một Trong: {expected}",
  "int_type": "Phải Là Số Nguyên",
  "bool_type": "Phải Là Đúng Hoặc Sai",
  "string_type": "Phải Là Chuỗi",
  "float_type": "Phải Là Số",
  "list_type": "Phải Là Danh Sách",
  "dict_type": "Phải Là Object",
  "model_type": "Phải Là Object",
  "model_attributes_type": "Phải Là Object",
  "json_invalid": "JSON Không Hợp Lệ",
}
HTTPMessages = {status.HTTP_404_NOT_FOUND: "Không Tìm Thấy", status.HTTP_405_METHOD_NOT_ALLOWED: "Phương Thức Không Được Hỗ Trợ"}
noInput = object()
class AppError(Exception):
  def __init__(self, statusCode: int, code: str, message: str, details: Sequence[ErrorDetail] = (), headers: Mapping[str, str] | None = None) -> None:
    self.statusCode = statusCode
    self.code = code
    self.message = message
    self.details = list(details)
    self.headers = dict(headers or {})
    super().__init__(message)
def notFound(code: str, message: str) -> AppError:
  return AppError(status.HTTP_404_NOT_FOUND, code, message)
def conflict(code: str, message: str) -> AppError:
  return AppError(status.HTTP_409_CONFLICT, code, message)
def badRequest(code: str, message: str, details: Sequence[ErrorDetail] = ()) -> AppError:
  return AppError(status.HTTP_400_BAD_REQUEST, code, message, details)
def unauthorized(code: str = "unauthorized", message: str = "Chưa Đăng Nhập") -> AppError:
  return AppError(status.HTTP_401_UNAUTHORIZED, code, message)
def rateLimited(retryAfter: int) -> AppError:
  return AppError(status.HTTP_429_TOO_MANY_REQUESTS, "rateLimited", "Thao Tác Quá Nhanh, Vui Lòng Thử Lại Sau", headers={"Retry-After": str(max(1, retryAfter))})
def validationError(details: Sequence[ErrorDetail]) -> AppError:
  return AppError(status.HTTP_422_UNPROCESSABLE_CONTENT, "validationError", "Dữ Liệu Không Hợp Lệ", details)
def fieldPath(error: Mapping[str, Any]) -> str:
  if error["type"] == "json_invalid":
    return ""
  path = ""
  for part in error["loc"]:
    if isinstance(part, int):
      path += f"[{part}]"
    else:
      path = f"{path}.{part}" if path else str(part)
  return path
def errorMessage(error: Mapping[str, Any], code: str) -> str:
  errorType = error["type"]
  ctx = dict(error.get("ctx") or {})
  template = pydanticMessages.get(errorType)
  if template is None:
    if errorType in fieldErrorCodes:
      return error["msg"]
    if errorType in ("value_error", "assertion_error") and "error" in ctx:
      return str(ctx["error"])
    return codeMessages[code]
  if "expected" in ctx:
    ctx["expected"] = str(ctx["expected"]).replace(" or ", ", ")
  try:
    return template.format_map(ctx)
  except (KeyError, ValueError):
    return codeMessages[code]
def errorDetails(errors: Sequence[Mapping[str, Any]]) -> list[ErrorDetail]:
  details: list[ErrorDetail] = []
  for error in errors:
    errorType = error["type"]
    if errorType in fieldErrorCodes:
      code = errorType
    elif errorType != "extra_forbidden" and error.get("input", noInput) is None:
      code = "required"
    else:
      code = pydanticCodes.get(errorType, "invalidFormat")
    message = codeMessages["required"] if code == "required" and errorType not in fieldErrorCodes else errorMessage(error, code)
    details.append({"field": fieldPath(error), "code": code, "message": message})
  return details
def errorResponse(statusCode: int, code: str, message: str, details: Sequence[ErrorDetail] = (), headers: Mapping[str, str] | None = None) -> JSONResponse:
  return JSONResponse(status_code=statusCode, content={"error": {"code": code, "message": message, "details": list(details)}}, headers=headers)
def HTTPErrorCode(statusCode: int) -> str:
  try:
    words = re.findall(r"[a-z0-9]+", HTTPStatus(statusCode).phrase.lower())
  except ValueError:
    return "HTTPError"
  return words[0] + "".join(word.capitalize() for word in words[1:])
def registerErrorHandlers(app: FastAPI) -> None:
  @app.exception_handler(AppError)
  async def handleAppError(_: Request, exc: AppError) -> JSONResponse:
    headers = dict(exc.headers)
    if exc.statusCode == status.HTTP_401_UNAUTHORIZED:
      headers.setdefault("WWW-Authenticate", "Bearer")
    return errorResponse(exc.statusCode, exc.code, exc.message, exc.details, headers)
  @app.exception_handler(RequestValidationError)
  async def handleValidationError(_: Request, exc: RequestValidationError) -> JSONResponse:
    errors = [{**error, "loc": tuple(error["loc"])[1:]} for error in exc.errors()]
    return errorResponse(status.HTTP_422_UNPROCESSABLE_CONTENT, "validationError", "Dữ Liệu Không Hợp Lệ", errorDetails(errors))
  @app.exception_handler(StarletteHTTPException)
  async def handleHTTPError(_: Request, exc: StarletteHTTPException) -> JSONResponse:
    return errorResponse(exc.status_code, HTTPErrorCode(exc.status_code), HTTPMessages.get(exc.status_code) or str(exc.detail), headers=exc.headers)