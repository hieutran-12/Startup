from app.modules.media.schemas import MediaResponse, ReorderRequest, UploadURLRequest, UploadURLResponse
from fastapi import APIRouter, Depends, Response, status
from app.core.storage import Storage, getStorage
from app.core.rateLimit import limitUploadUser
from app.core.deps import CurrentUser
from app.modules.media import service
from app.core.revision import ETag
from typing import Annotated
import uuid
router = APIRouter(prefix="/invitations/{invitationID}/media", tags=["media"])
StorageDep = Annotated[Storage, Depends(getStorage)]
@router.post("/uploadURL", response_model=UploadURLResponse, dependencies=[Depends(limitUploadUser)])
def createUploadURL(invitationID: uuid.UUID, data: UploadURLRequest, user: CurrentUser, storage: StorageDep) -> UploadURLResponse:
  return service.createUpload(user, str(invitationID), data, storage)
@router.post("/{mediaID}/complete", response_model=MediaResponse)
def completeUpload(invitationID: uuid.UUID, mediaID: uuid.UUID, user: CurrentUser, storage: StorageDep) -> MediaResponse:
  return service.toResponse(service.completeUpload(user, str(invitationID), str(mediaID), storage), storage)
@router.get("", response_model=list[MediaResponse])
def listMedia(invitationID: uuid.UUID, user: CurrentUser, storage: StorageDep) -> list[MediaResponse]:
  return [service.toResponse(media, storage) for media in service.listMedia(user, str(invitationID))]
@router.put("/order", response_model=list[MediaResponse])
def reorderMedia(invitationID: uuid.UUID, data: ReorderRequest, user: CurrentUser, storage: StorageDep) -> list[MediaResponse]:
  return [service.toResponse(media, storage) for media in service.reorderMedia(user, str(invitationID), [str(mediaID) for mediaID in data.mediaIDs])]
@router.delete("/{mediaID}", status_code=status.HTTP_204_NO_CONTENT)
def deleteMedia(invitationID: uuid.UUID, mediaID: uuid.UUID, user: CurrentUser, storage: StorageDep, response: Response) -> None:
  invitation = service.deleteMedia(user, str(invitationID), str(mediaID), storage)
  response.headers["ETag"] = ETag(invitation.revision)