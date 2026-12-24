from pydantic import BaseModel, Field, ValidationError, model_validator
from app.modules.media.models import MediaKind, MediaMIMEType
from app.core.schemas import StrictModel, fieldError
from app.core.types import Choice, UUID
from app.core.config import settings
from typing import Self
import uuid
def maxSizeBytes(kind: MediaKind) -> int:
  return settings.maxImageBytes if kind == MediaKind.image else settings.maxAudioBytes
class UploadURLRequest(StrictModel):
  contentType: Choice(MediaMIMEType)
  sizeBytes: int = Field(gt=0)
  replaces: UUID | None = None
  @model_validator(mode="after")
  def checkSize(self) -> Self:
    kind = self.contentType.kind
    if self.sizeBytes > maxSizeBytes(kind):
      label = "Ảnh" if kind == MediaKind.image else "Nhạc"
      raise ValidationError.from_exception_data(type(self).__name__, [fieldError(("sizeBytes",), "outOfRange", f"{label} Tối Đa {maxSizeBytes(kind) // 1048576} MB", self.sizeBytes)])
    return self
class UploadURLResponse(BaseModel):
  mediaID: uuid.UUID
  uploadURL: str
  headers: dict[str, str]
class MediaResponse(BaseModel):
  ID: uuid.UUID
  kind: str
  URL: str
  position: int
class ReorderRequest(StrictModel):
  mediaIDs: list[UUID] = Field(min_length=1, max_length=100)