from datetime import UTC, datetime, timedelta
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen
from app.core.config import settings
from dataclasses import dataclass
from urllib.error import URLError
import hashlib
import logging
import secrets
import base64
import json
import jwt
logger = logging.getLogger(__name__)
googleAuthorizeURL = "https://accounts.google.com/o/oauth2/v2/auth"
googleTokenURL = "https://oauth2.googleapis.com/token"
googleUserinfoURL = "https://openidconnect.googleapis.com/v1/userinfo"
OAuthCookieName = "OAuthState"
OAuthCookiePath = "/api/auth/google"
OAuthStateTTLSeconds = 600
googleTimeoutSeconds = 10
class OAuthError(Exception):
  def __init__(self, code: str) -> None:
    self.code = code
    super().__init__(code)
@dataclass(frozen=True)
class GoogleProfile:
  sub: str
  email: str
  emailVerified: bool
def googleRedirectURI() -> str:
  return f"{settings.frontendPublicURL}/api/auth/google/callback"
def callGoogle(request: Request) -> dict:
  with urlopen(request, timeout=googleTimeoutSeconds) as response:
    data = json.loads(response.read())
  if not isinstance(data, dict):
    raise ValueError("Phản Hồi Google Không Hợp Lệ")
  return data
def fetchGoogleProfile(code: str, verifier: str) -> GoogleProfile:
  try:
    tokenData = callGoogle(Request(googleTokenURL, data=urlencode({"code": code, "client_id": settings.googleClientID, "client_secret": settings.googleClientSecret, "redirect_uri": googleRedirectURI(), "grant_type": "authorization_code", "code_verifier": verifier}).encode(), method="POST"))
    accessToken = tokenData.get("access_token")
    if not isinstance(accessToken, str) or not accessToken:
      raise OAuthError("OAuthFailed")
    info = callGoogle(Request(googleUserinfoURL, headers={"Authorization": f"Bearer {accessToken}"}))
  except (URLError, OSError, ValueError) as exc:
    logger.warning("Lỗi Gọi Google OAuth: %s", exc)
    raise OAuthError("OAuthFailed") from exc
  sub = info.get("sub")
  email = info.get("email")
  if not isinstance(sub, str) or not sub or not isinstance(email, str) or not email:
    raise OAuthError("OAuthFailed")
  return GoogleProfile(sub=sub, email=email, emailVerified=info.get("email_verified") is True)
def sanitizeNextPath(nextPath: str | None) -> str:
  if not nextPath or len(nextPath) > 500 or not nextPath.startswith("/") or nextPath.startswith("//") or nextPath.startswith("/\\"):
    return "/"
  if any(ord(ch) < 0x20 or ord(ch) == 0x7F for ch in nextPath):
    return "/"
  parsed = urlsplit(nextPath)
  return "/" if parsed.scheme or parsed.netloc else nextPath
def createOAuthState(nextPath: str | None, referralCode: str | None = None) -> tuple[str, str]:
  state = secrets.token_urlsafe(24)
  verifier = secrets.token_urlsafe(48)
  now = datetime.now(UTC)
  cookie = jwt.encode({"type": "OAuthState", "state": state, "verifier": verifier, "next": sanitizeNextPath(nextPath), "ref": referralCode, "iat": now, "exp": now + timedelta(seconds=OAuthStateTTLSeconds)}, settings.JWTSecret, algorithm=settings.JWTAlgorithm)
  challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode("ascii")).digest()).rstrip(b"=").decode("ascii")
  query = urlencode({"client_id": settings.googleClientID, "redirect_uri": googleRedirectURI(), "response_type": "code", "scope": "openid email profile", "state": state, "code_challenge": challenge, "code_challenge_method": "S256", "prompt": "select_account"})
  return f"{googleAuthorizeURL}?{query}", cookie
def decodeOAuthState(cookie: str | None, returnedState: str | None) -> tuple[str, str, str | None] | None:
  if not cookie or not returnedState:
    return None
  try:
    payload = jwt.decode(cookie, settings.JWTSecret, algorithms=[settings.JWTAlgorithm], options={"require": ["type", "state", "verifier", "next", "exp"]})
  except jwt.PyJWTError:
    return None
  state, verifier, nextPath = payload.get("state"), payload.get("verifier"), payload.get("next")
  if payload.get("type") != "OAuthState" or not isinstance(state, str) or not isinstance(verifier, str) or not isinstance(nextPath, str) or not secrets.compare_digest(state, returnedState):
    return None
  referralCode = payload.get("ref")
  return verifier, sanitizeNextPath(nextPath), referralCode if isinstance(referralCode, str) else None