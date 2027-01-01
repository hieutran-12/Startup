from app.modules.auth.schemas import EmailCodeRequest, LoginRequest, PasswordChange, PasswordResetRequest, RegisterRequest, TokenResponse, UsernameUpdate, UserResponse
from app.modules.auth.OAuth import OAuthError, createOAuthState, decodeOAuthState, fetchGoogleProfile, OAuthCookieName, OAuthCookiePath, OAuthStateTTLSeconds
from app.core.rateLimit import limitCodeCheck, limitLoginAccount, limitLoginIP, limitMail, limitOAuthIP, limitRefreshIP, limitRegisterIP
from fastapi import APIRouter, Cookie, Depends, Query, Request, Response, status
from fastapi.responses import RedirectResponse
from app.core.deps import CurrentUser
from app.core.errors import AppError
from app.core.config import settings
from app.modules.auth import service
from typing import Annotated
router = APIRouter(tags=["auth"])
refreshCookieName = "refreshToken"
refreshCookiePath = "/api/auth"
RefreshCookie = Annotated[str | None, Cookie(alias=refreshCookieName)]
OAuthCookie = Annotated[str | None, Cookie(alias=OAuthCookieName)]
def cookieOptions(path: str, samesite: str) -> dict:
  return {"path": path, "domain": settings.cookieDomain, "secure": settings.cookieSecure, "httponly": True, "samesite": samesite}
def OAuthSamesite() -> str:
  return "none" if settings.cookieSamesite == "none" else "lax"
def tokenResponse(response: Response, result: service.AuthResult) -> TokenResponse:
  response.set_cookie(refreshCookieName, result.refreshToken, max_age=settings.refreshTokenTTLDays * 86400, **cookieOptions(refreshCookiePath, settings.cookieSamesite))
  return TokenResponse(accessToken=result.accessToken, expiresIn=result.expiresIn, user=UserResponse.model_validate(result.user))
def OAuthRedirect(URL: str) -> RedirectResponse:
  response = RedirectResponse(URL, status_code=status.HTTP_302_FOUND)
  response.delete_cookie(OAuthCookieName, **cookieOptions(OAuthCookiePath, OAuthSamesite()))
  return response
@router.post("/auth/registerCode", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(limitRegisterIP)])
def registerCode(data: EmailCodeRequest, request: Request) -> None:
  limitMail(request, data.email)
  service.sendRegisterCode(data.email)
@router.post("/auth/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED, dependencies=[Depends(limitCodeCheck)])
def register(data: RegisterRequest, response: Response) -> TokenResponse:
  return tokenResponse(response, service.register(data))
@router.post("/auth/login", response_model=TokenResponse, dependencies=[Depends(limitLoginIP)])
def login(data: LoginRequest, response: Response) -> TokenResponse:
  limitLoginAccount(data.account)
  return tokenResponse(response, service.login(data))
@router.post("/auth/passwordCode", status_code=status.HTTP_204_NO_CONTENT)
def passwordCode(data: EmailCodeRequest, request: Request) -> None:
  limitMail(request, data.email)
  service.sendResetCode(data.email)
@router.post("/auth/passwordReset", response_model=TokenResponse, dependencies=[Depends(limitCodeCheck)])
def passwordReset(data: PasswordResetRequest, response: Response) -> TokenResponse:
  return tokenResponse(response, service.resetPassword(data))
@router.post("/auth/refresh", response_model=TokenResponse, dependencies=[Depends(limitRefreshIP)])
def refresh(response: Response, refreshToken: RefreshCookie = None) -> TokenResponse:
  return tokenResponse(response, service.rotateRefreshToken(refreshToken))
@router.post("/auth/restore", response_model=TokenResponse, responses={204: {"description": "No Session"}})
def restore(request: Request, response: Response, refreshToken: RefreshCookie = None) -> TokenResponse | Response:
  if not refreshToken:
    return Response(status_code=status.HTTP_204_NO_CONTENT)
  limitRefreshIP(request)
  try:
    return tokenResponse(response, service.rotateRefreshToken(refreshToken))
  except AppError as exc:
    if exc.statusCode != status.HTTP_401_UNAUTHORIZED or exc.code == "refreshTokenRotated":
      raise
    empty = Response(status_code=status.HTTP_204_NO_CONTENT)
    empty.delete_cookie(refreshCookieName, **cookieOptions(refreshCookiePath, settings.cookieSamesite))
    return empty
@router.post("/auth/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout(response: Response, refreshToken: RefreshCookie = None) -> None:
  service.logout(refreshToken)
  response.delete_cookie(refreshCookieName, **cookieOptions(refreshCookiePath, settings.cookieSamesite))
@router.get("/auth/google/authorize", dependencies=[Depends(limitOAuthIP)])
def googleAuthorize(nextPath: Annotated[str | None, Query(alias="next", max_length=500)] = None, ref: Annotated[str | None, Query(max_length=20)] = None) -> RedirectResponse:
  URL, cookie = createOAuthState(nextPath, ref)
  response = RedirectResponse(URL, status_code=status.HTTP_302_FOUND)
  response.set_cookie(OAuthCookieName, cookie, max_age=OAuthStateTTLSeconds, **cookieOptions(OAuthCookiePath, OAuthSamesite()))
  return response
@router.get("/auth/google/callback", dependencies=[Depends(limitOAuthIP)])
def googleCallback(code: Annotated[str | None, Query(max_length=2048)] = None, state: Annotated[str | None, Query(max_length=512)] = None, error: Annotated[str | None, Query(max_length=128)] = None, OAuthState: OAuthCookie = None) -> RedirectResponse:
  errorURL = f"{settings.frontendPublicURL}/login?OAuthError="
  if error:
    return OAuthRedirect(errorURL + "cancelled")
  decoded = decodeOAuthState(OAuthState, state)
  if decoded is None or not code:
    return OAuthRedirect(errorURL + "invalidState")
  verifier, nextPath, referralCode = decoded
  try:
    result = service.loginWithGoogle(fetchGoogleProfile(code, verifier), referralCode)
  except OAuthError as exc:
    return OAuthRedirect(errorURL + exc.code)
  response = OAuthRedirect(f"{settings.frontendPublicURL}{nextPath}")
  response.set_cookie(refreshCookieName, result.refreshToken, max_age=settings.refreshTokenTTLDays * 86400, **cookieOptions(refreshCookiePath, settings.cookieSamesite))
  return response
@router.get("/me", response_model=UserResponse)
def me(user: CurrentUser) -> UserResponse:
  return UserResponse.model_validate(user)
@router.patch("/me", response_model=UserResponse)
def updateMe(data: UsernameUpdate, user: CurrentUser) -> UserResponse:
  return UserResponse.model_validate(service.changeUsername(user, data.username))
@router.post("/me/password", response_model=TokenResponse, dependencies=[Depends(limitCodeCheck)])
def changePassword(data: PasswordChange, user: CurrentUser, response: Response) -> TokenResponse:
  return tokenResponse(response, service.changePassword(user, data))