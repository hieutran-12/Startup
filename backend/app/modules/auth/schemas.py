from pydantic import AfterValidator, BaseModel, ConfigDict, Field, WithJsonSchema
from app.core.types import Email, Password, requiredError, tooLongError
from pydantic_core import PydanticCustomError
from app.core.schemas import StrictModel
from datetime import datetime
from typing import Annotated
import unicodedata
import uuid
import re
usernamePattern = re.compile(r"[a-z0-9][a-z0-9._]{1,28}[a-z0-9]")
codePattern = re.compile(r"[0-9]{6}")
def parseUsername(value: str) -> str:
  value = unicodedata.normalize("NFC", value).strip().lower()
  if not value:
    raise requiredError()
  if not usernamePattern.fullmatch(value):
    raise PydanticCustomError("invalidFormat", "Tên Đăng Nhập Gồm 3–30 Chữ Không Dấu, Số, Dấu Chấm Hoặc Gạch Dưới, Không Bắt Đầu Hay Kết Thúc Bằng Dấu")
  return value
def parseCode(value: str) -> str:
  value = value.strip()
  if not codePattern.fullmatch(value):
    raise PydanticCustomError("invalidFormat", "Mã Xác Nhận Gồm 6 Chữ Số")
  return value
def parseAccount(value: str) -> str:
  value = unicodedata.normalize("NFC", value).strip().lower()
  if not value:
    raise requiredError()
  if len(value) > 320:
    raise tooLongError(320)
  return value
Username = Annotated[str, AfterValidator(parseUsername), WithJsonSchema({"type": "string", "minLength": 3, "maxLength": 30})]
Code = Annotated[str, AfterValidator(parseCode), WithJsonSchema({"type": "string", "pattern": "^[0-9]{6}$"})]
Account = Annotated[str, AfterValidator(parseAccount), WithJsonSchema({"type": "string", "maxLength": 320})]
def parseNewPassword(value: str) -> str:
  if not re.search(r"[A-Z]", value) or not re.search(r"[a-z]", value):
    raise PydanticCustomError("invalidFormat", "Mật Khẩu Cần Ít Nhất 1 Chữ Cái Viết Hoa & 1 Chữ Cái Thường")
  return value
NewPassword = Annotated[Password(8, 128), AfterValidator(parseNewPassword)]
class EmailCodeRequest(StrictModel):
  email: Email
class RegisterRequest(StrictModel):
  username: Username
  email: Email
  password: NewPassword
  code: Code
  referralCode: str | None = Field(default=None, max_length=20)
class LoginRequest(StrictModel):
  account: Account
  password: Password(1, 128)
class PasswordResetRequest(StrictModel):
  email: Email
  code: Code
  password: NewPassword
class UsernameUpdate(StrictModel):
  username: Username
class PasswordChange(StrictModel):
  currentPassword: Password(1, 128) | None = None
  newPassword: NewPassword
class UserResponse(BaseModel):
  model_config = ConfigDict(from_attributes=True)
  ID: uuid.UUID
  email: str
  username: str
  hasPassword: bool
  isAdmin: bool
  credits: int
  createdAt: datetime
class TokenResponse(BaseModel):
  accessToken: str
  expiresIn: int
  user: UserResponse