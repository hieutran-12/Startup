from app.core.security import createAccessToken, generateRefreshToken, hashPassword, hashToken, refreshTokenUser, verifyPassword
from app.core.db import ConditionFailed, claimOp, deleteOp, dynamo, newID, putOp, releaseOp, updateOp, userKey, UTCNow
from app.modules.auth.models import CodePurpose, EmailCode, Session, User, codeKey, getUser, sessionKey, userBy
from app.modules.auth.schemas import LoginRequest, PasswordChange, PasswordResetRequest, RegisterRequest
from app.core.errors import badRequest, conflict, unauthorized
from email_validator import EmailNotValidError, validate_email
from app.modules.auth.OAuth import GoogleProfile, OAuthError
from app.core.config import settings
from app.core.stats import statsOp
from app.modules.referral.service import friendOps, inviterOf
from app.core.mail import sendMail
from dataclasses import dataclass
from datetime import timedelta
from typing import Any
import unicodedata
import hashlib
import secrets
import hmac
import re
reuseGracePeriod = timedelta(seconds=20)
codeTTL = timedelta(minutes=10)
codeMaxAttempts = 5
codeMails = {
  CodePurpose.register: ("Mã Xác Nhận Đăng Ký Vows", "Đăng Ký Tài Khoản"),
  CodePurpose.reset: ("Mã Đặt Lại Mật Khẩu Vows", "Đặt Lại Mật Khẩu"),
}
@dataclass
class AuthResult:
  user: User
  accessToken: str
  expiresIn: int
  refreshToken: str
def issueTokens(user: User) -> AuthResult:
  rawRefresh = generateRefreshToken(user.ID)
  dynamo.put(Session(userID=user.ID, tokenHash=hashToken(rawRefresh), expiresAt=UTCNow() + timedelta(days=settings.refreshTokenTTLDays)).item())
  accessToken, expiresIn = createAccessToken(user.ID)
  return AuthResult(user, accessToken, expiresIn, rawRefresh)
def hashCode(email: str, purpose: CodePurpose, code: str) -> str:
  return hmac.new(settings.JWTSecret.encode(), f"{purpose.value}:{email}:{code}".encode(), hashlib.sha256).hexdigest()
def codeMail(code: str, purpose: CodePurpose) -> tuple[str, str, str]:
  subject, action = codeMails[purpose]
  minutes = int(codeTTL.total_seconds() // 60)
  note = f"Mã Có Hiệu Lực Trong {minutes} Phút. Nếu Bạn Không Yêu Cầu, Hãy Bỏ Qua Email Này"
  text = f"Mã Xác Nhận {action} Của Bạn Là: {code}\n{note}"
  HTML = f'<div style="font-family:Arial,sans-serif;color:#3a1220;max-width:480px;margin:auto;padding:24px"><p style="font-size:15px">Mã Xác Nhận {action} Của Bạn:</p><p style="font-size:32px;font-weight:700;letter-spacing:8px;color:#5b1730;margin:16px 0">{code}</p><p style="font-size:13px;color:#7a4555">{note}</p></div>'
  return subject, text, HTML
def sendCode(email: str, purpose: CodePurpose) -> None:
  code = f"{secrets.randbelow(1_000_000):06d}"
  dynamo.put(EmailCode(email=email, purpose=purpose.value, codeHash=hashCode(email, purpose, code), expiresAt=UTCNow() + codeTTL).item())
  sendMail(email, *codeMail(code, purpose))
def codeExpired() -> Exception:
  return badRequest("codeExpired", "Mã Xác Nhận Đã Hết Hạn, Vui Lòng Gửi Mã Mới")
def consumeCodeOp(email: str, purpose: CodePurpose, code: str) -> dict[str, Any]:
  item = dynamo.get(codeKey(purpose.value, email), "code")
  row = EmailCode.fromItem(item) if item else None
  if row is None or row.expiresAt <= UTCNow() or row.attempts >= codeMaxAttempts:
    raise codeExpired()
  if not hmac.compare_digest(row.codeHash, hashCode(email, purpose, code)):
    try:
      dynamo.update(codeKey(purpose.value, email), "code", "ADD #attempts :one", {":one": 1}, "attribute_exists(PK)")
    except ConditionFailed as exc:
      raise codeExpired() from exc
    raise badRequest("invalidCode", "Mã Xác Nhận Không Đúng")
  return deleteOp(codeKey(purpose.value, email), "code", "#codeHash = :codeHash AND #attempts < :maxAttempts", {":codeHash": row.codeHash, ":maxAttempts": codeMaxAttempts})
def emailTaken(email: str) -> bool:
  return dynamo.claimedBy("email", email) is not None
def usernameTaken(username: str) -> bool:
  return dynamo.claimedBy("username", username) is not None
def sendRegisterCode(email: str) -> None:
  if emailTaken(email) or isAdminEmail(email):
    raise conflict("emailTaken", "Email Này Đã Được Đăng Ký")
  sendCode(email, CodePurpose.register)
def sendResetCode(email: str) -> None:
  if emailTaken(email) and not isAdminEmail(email):
    sendCode(email, CodePurpose.reset)
def newUserOps(user: User) -> list[dict[str, Any]]:
  operations = [putOp(user.item(), "attribute_not_exists(PK)"), claimOp("email", user.email, user.ID), claimOp("username", user.username, user.ID)]
  if user.googleSub:
    operations.append(claimOp("google", user.googleSub, user.ID))
  return operations + friendOps(user) + statsOp({"users": 1})
def register(data: RegisterRequest) -> AuthResult:
  if emailTaken(data.email) or isAdminEmail(data.email):
    raise conflict("emailTaken", "Email Này Đã Được Đăng Ký")
  if usernameTaken(data.username):
    raise conflict("usernameTaken", "Tên Đăng Nhập Này Đã Có Người Dùng")
  inviterID = inviterOf(data.referralCode)
  if data.referralCode and data.referralCode.strip() and inviterID is None:
    raise badRequest("invalidReferral", "Mã Giới Thiệu Không Đúng. Hãy Kiểm Tra Lại Hoặc Để Trống")
  codeOp = consumeCodeOp(data.email, CodePurpose.register, data.code)
  user = User(ID=newID(), email=data.email, username=data.username, passwordHash=hashPassword(data.password), referredBy=inviterID)
  try:
    dynamo.transact([codeOp, *newUserOps(user)])
  except ConditionFailed as exc:
    if exc.failedAt(0):
      raise codeExpired() from exc
    raise conflict("accountTaken", "Email Hoặc Tên Đăng Nhập Vừa Được Người Khác Dùng") from exc
  return issueTokens(user)
def isAdminEmail(email: str) -> bool:
  return email.strip().lower() == settings.adminAddress
def adminUser() -> User:
  for _ in range(3):
    user = userBy("email", settings.adminAddress)
    if user is not None:
      return user
    user = User(ID=newID(), email=settings.adminAddress, username=freeUsername(settings.adminAddress))
    try:
      dynamo.transact(newUserOps(user))
    except ConditionFailed:
      continue
    return user
  raise conflict("adminBusy", "Vui Lòng Thử Lại")
def login(data: LoginRequest) -> AuthResult:
  if isAdminEmail(data.account):
    if not hmac.compare_digest(data.password.encode(), settings.adminPassword.encode()):
      raise unauthorized("invalidCredentials", "Tên Đăng Nhập Hoặc Mật Khẩu Không Đúng")
    return issueTokens(adminUser())
  user = userBy("email" if "@" in data.account else "username", data.account)
  if not verifyPassword(data.password, user.passwordHash if user else None) or user is None:
    raise unauthorized("invalidCredentials", "Tên Đăng Nhập Hoặc Mật Khẩu Không Đúng")
  return issueTokens(user)
def revokeSessions(userID: str) -> None:
  for item in dynamo.query(userKey(userID), "session#"):
    dynamo.delete(item["PK"], item["SK"])
def resetPassword(data: PasswordResetRequest) -> AuthResult:
  codeOp = consumeCodeOp(data.email, CodePurpose.reset, data.code)
  user = userBy("email", data.email)
  if user is None or user.isAdmin:
    raise codeExpired()
  user.passwordHash = hashPassword(data.password)
  user.updatedAt = UTCNow()
  try:
    dynamo.transact([codeOp, updateOp(userKey(user.ID), "profile", "SET #passwordHash = :hash, #updatedAt = :now", {":hash": user.passwordHash, ":now": user.updatedAt}, "attribute_exists(PK)")])
  except ConditionFailed as exc:
    raise codeExpired() from exc
  revokeSessions(user.ID)
  return issueTokens(user)
def changePassword(user: User, data: PasswordChange) -> AuthResult:
  if user.isAdmin:
    raise badRequest("adminPassword", "Mật Khẩu Quản Trị Được Đặt Trong Cấu Hình Máy Chủ")
  if user.passwordHash is not None and (data.currentPassword is None or not verifyPassword(data.currentPassword, user.passwordHash)):
    raise badRequest("invalidPassword", "Mật Khẩu Hiện Tại Không Đúng")
  user.passwordHash = hashPassword(data.newPassword)
  user.updatedAt = UTCNow()
  dynamo.update(userKey(user.ID), "profile", "SET #passwordHash = :hash, #updatedAt = :now", {":hash": user.passwordHash, ":now": user.updatedAt})
  revokeSessions(user.ID)
  return issueTokens(user)
def changeUsername(user: User, username: str) -> User:
  if username == user.username:
    return user
  if usernameTaken(username):
    raise conflict("usernameTaken", "Tên Đăng Nhập Này Đã Có Người Dùng")
  now = UTCNow()
  try:
    dynamo.transact([claimOp("username", username, user.ID), releaseOp("username", user.username, user.ID), updateOp(userKey(user.ID), "profile", "SET #username = :username, #updatedAt = :now", {":username": username, ":previous": user.username, ":now": now}, "#username = :previous")])
  except ConditionFailed as exc:
    raise conflict("usernameTaken", "Tên Đăng Nhập Này Đã Có Người Dùng") from exc
  user.username = username
  user.updatedAt = now
  return user
def rotateRefreshToken(rawToken: str | None) -> AuthResult:
  if not rawToken:
    raise unauthorized("missingRefreshToken", "Chưa Đăng Nhập")
  userID = refreshTokenUser(rawToken)
  item = dynamo.get(userKey(userID), sessionKey(hashToken(rawToken))) if userID else None
  if item is None or userID is None:
    raise unauthorized("invalidRefreshToken", "Phiên Đăng Nhập Không Hợp Lệ")
  token = Session.fromItem(item)
  now = UTCNow()
  if token.revokedAt is not None:
    if now - token.revokedAt > reuseGracePeriod:
      revokeSessions(userID)
      raise unauthorized("refreshTokenReused", "Phiên Đăng Nhập Đã Bị Thu Hồi")
    raise unauthorized("refreshTokenRotated", "Phiên Đăng Nhập Vừa Được Làm Mới")
  if token.expiresAt <= now:
    raise unauthorized("refreshTokenExpired", "Phiên Đăng Nhập Đã Hết Hạn")
  user = getUser(userID)
  if user is None:
    raise unauthorized("invalidRefreshToken", "Phiên Đăng Nhập Không Hợp Lệ")
  try:
    dynamo.update(userKey(userID), sessionKey(token.tokenHash), "SET #revokedAt = :now", {":now": now}, "attribute_exists(PK) AND attribute_not_exists(#revokedAt)")
  except ConditionFailed as exc:
    raise unauthorized("refreshTokenRotated", "Phiên Đăng Nhập Vừa Được Làm Mới") from exc
  return issueTokens(user)
def logout(rawToken: str | None) -> None:
  userID = refreshTokenUser(rawToken) if rawToken else None
  if rawToken and userID:
    dynamo.delete(userKey(userID), sessionKey(hashToken(rawToken)))
def freeUsername(email: str) -> str:
  base = re.sub(r"[^a-z0-9]+", "", email.split("@", 1)[0])[:24]
  base = base if len(base) >= 3 else f"{base}vows"
  candidate = base
  while usernameTaken(candidate):
    candidate = f"{base}{secrets.randbelow(10_000):04d}"
  return candidate
def verifiedEmail(profile: GoogleProfile) -> str:
  email = unicodedata.normalize("NFC", profile.email).strip().lower()
  if not profile.emailVerified or not email or len(email) > 320:
    raise OAuthError("unverifiedEmail")
  try:
    validate_email(email, check_deliverability=False)
  except EmailNotValidError as exc:
    raise OAuthError("unverifiedEmail") from exc
  return email
def loginWithGoogle(profile: GoogleProfile, referralCode: str | None = None) -> AuthResult:
  user = userBy("google", profile.sub)
  if user is not None and user.isAdmin:
    raise OAuthError("adminPasswordOnly")
  if user is not None:
    return issueTokens(user)
  email = verifiedEmail(profile)
  if isAdminEmail(email):
    raise OAuthError("adminPasswordOnly")
  user = userBy("email", email)
  if user is None:
    user = User(ID=newID(), email=email, username=freeUsername(email), googleSub=profile.sub, referredBy=inviterOf(referralCode))
    operations = newUserOps(user)
  elif user.googleSub is None:
    user.googleSub = profile.sub
    operations = [claimOp("google", profile.sub, user.ID), updateOp(userKey(user.ID), "profile", "SET #googleSub = :sub, #updatedAt = :now", {":sub": profile.sub, ":now": UTCNow()}, "attribute_not_exists(#googleSub)")]
  else:
    raise OAuthError("accountConflict")
  try:
    dynamo.transact(operations)
  except ConditionFailed as exc:
    raise OAuthError("accountConflict") from exc
  return issueTokens(user)