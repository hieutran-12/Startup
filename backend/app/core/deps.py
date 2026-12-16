from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from app.core.errors import AppError, unauthorized
from app.modules.auth.models import User, getUser
from app.core.security import decodeAccessToken
from fastapi import Depends, status
from typing import Annotated
bearerScheme = HTTPBearer(auto_error=False)
def getCurrentUser(credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearerScheme)]) -> User:
  if credentials is None:
    raise unauthorized()
  userID = decodeAccessToken(credentials.credentials)
  user = getUser(userID) if userID else None
  if user is None:
    raise unauthorized("invalidToken", "Phiên Đăng Nhập Không Hợp Lệ Hoặc Đã Hết Hạn")
  return user
CurrentUser = Annotated[User, Depends(getCurrentUser)]
def getViewerID(credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearerScheme)]) -> str | None:
  return decodeAccessToken(credentials.credentials) if credentials else None
ViewerID = Annotated[str | None, Depends(getViewerID)]
def getAdminUser(user: CurrentUser) -> User:
  if not user.isAdmin:
    raise AppError(status.HTTP_403_FORBIDDEN, "forbidden", "Không Có Quyền Truy Cập")
  return user
AdminUser = Annotated[User, Depends(getAdminUser)]