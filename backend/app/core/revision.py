from fastapi import Depends, Header, status
from app.core.errors import AppError
from typing import Annotated
def ETag(revision: int) -> str:
  return f'"{revision}"'
def requireIfMatch(ifMatch: Annotated[str | None, Header(alias="If-Match")] = None) -> str:
  if ifMatch is None:
    raise AppError(status.HTTP_428_PRECONDITION_REQUIRED, "revisionRequired", 'Cần Gửi Header If-Match: "<revision>" Lấy Từ ETag')
  return ifMatch
IfMatch = Annotated[str, Depends(requireIfMatch)]
def checkRevision(ifMatch: str, current: int) -> None:
  if ifMatch.strip() != ETag(current):
    raise AppError(status.HTTP_409_CONFLICT, "revisionConflict", "Thiệp Vừa Được Sửa Ở Nơi Khác, Hãy Tải Lại Bản Mới Nhất", headers={"ETag": ETag(current)})
def revisionConflict() -> AppError:
  return AppError(status.HTTP_409_CONFLICT, "revisionConflict", "Thiệp Vừa Được Sửa Ở Nơi Khác, Hãy Tải Lại Bản Mới Nhất")