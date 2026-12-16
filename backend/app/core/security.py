from datetime import UTC, datetime, timedelta
from app.core.config import settings
from pwdlib import PasswordHash
import hashlib
import secrets
import uuid
import jwt
passwordHash = PasswordHash.recommended()
dummyHash = passwordHash.hash("vows")
def hashPassword(password: str) -> str:
  return passwordHash.hash(password)
def verifyPassword(password: str, hashed: str | None) -> bool:
  if hashed is None:
    passwordHash.verify(password, dummyHash)
    return False
  return passwordHash.verify(password, hashed)
def createAccessToken(userID: str) -> tuple[str, int]:
  TTL = timedelta(minutes=settings.accessTokenTTLMinutes)
  now = datetime.now(UTC)
  token = jwt.encode({"sub": str(userID), "type": "access", "iat": now, "exp": now + TTL}, settings.JWTSecret, algorithm=settings.JWTAlgorithm)
  return token, int(TTL.total_seconds())
def decodeAccessToken(token: str) -> str | None:
  try:
    payload = jwt.decode(token, settings.JWTSecret, algorithms=[settings.JWTAlgorithm], options={"require": ["sub", "exp", "type"]})
  except jwt.PyJWTError:
    return None
  if payload.get("type") != "access":
    return None
  try:
    return str(uuid.UUID(payload["sub"]))
  except (ValueError, TypeError):
    return None
def generateRefreshToken(userID: str) -> str:
  return f"{userID}.{secrets.token_urlsafe(48)}"
def refreshTokenUser(token: str) -> str | None:
  userID, _, secret = token.partition(".")
  try:
    return str(uuid.UUID(userID)) if secret else None
  except ValueError:
    return None
def hashToken(token: str) -> str:
  return hashlib.sha256(token.encode()).hexdigest()