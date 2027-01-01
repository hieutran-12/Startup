from app.modules.invitations.schemas import CostResponse, InvitationCreate, InvitationResponse, InvitationUpdate, PublicInvitationResponse, RecipientSide, SecretAnswer, SecretUpdate, ViewsResponse, GuestCreate, GuestListCreate, GuestResponse
from app.core.rateLimit import countView, countVisit, limitCreateUser, limitSecretAnswer
from fastapi import APIRouter, Depends, Path, Query, Request, Response, status
from app.modules.invitations.models import Invitation
from app.core.storage import Storage, getStorage
from app.core.deps import CurrentUser, ViewerID
from app.core.revision import IfMatch, ETag
from app.modules.invitations import service
from app.core.types import Choice
from typing import Annotated
import uuid
router = APIRouter(prefix="/invitations", tags=["invitations"])
publicRouter = APIRouter(prefix="/public", tags=["public"])
StorageDep = Annotated[Storage, Depends(getStorage)]
Side = Annotated[Choice(RecipientSide) | None, Query()]
GuestCode = Annotated[str | None, Query(alias="to", max_length=20)]
def respond(response: Response, invitation: Invitation) -> InvitationResponse:
  response.headers["ETag"] = ETag(invitation.revision)
  return service.toResponse(invitation)
@router.get("", response_model=list[InvitationResponse])
def listInvitations(user: CurrentUser) -> list[InvitationResponse]:
  return service.listForOwner(user)
@router.post("", response_model=InvitationResponse, status_code=status.HTTP_201_CREATED, dependencies=[Depends(limitCreateUser)])
def createInvitation(data: InvitationCreate, user: CurrentUser, response: Response) -> InvitationResponse:
  return respond(response, service.create(user, data))
@router.get("/{invitationID}", response_model=InvitationResponse)
def getInvitation(invitationID: uuid.UUID, user: CurrentUser, response: Response) -> InvitationResponse:
  return respond(response, service.getOwned(user, str(invitationID)))
@router.patch("/{invitationID}", response_model=InvitationResponse)
def updateInvitation(invitationID: uuid.UUID, data: InvitationUpdate, user: CurrentUser, ifMatch: IfMatch, response: Response) -> InvitationResponse:
  return respond(response, service.update(user, str(invitationID), data, ifMatch))
@router.post("/{invitationID}/publish", response_model=InvitationResponse)
def publishInvitation(invitationID: uuid.UUID, user: CurrentUser, response: Response, cost: Annotated[int | None, Query(ge=1)] = None) -> InvitationResponse:
  return respond(response, service.publish(user, str(invitationID), cost))
@router.get("/{invitationID}/cost", response_model=CostResponse)
def invitationCost(invitationID: uuid.UUID, user: CurrentUser, response: Response) -> CostResponse:
  response.headers["Cache-Control"] = "no-store"
  return service.getCost(user, str(invitationID))
@router.post("/{invitationID}/unpublish", response_model=InvitationResponse)
def unpublishInvitation(invitationID: uuid.UUID, user: CurrentUser, response: Response) -> InvitationResponse:
  return respond(response, service.unpublish(user, str(invitationID)))
@router.put("/{invitationID}/secret", response_model=InvitationResponse)
def setSecret(invitationID: uuid.UUID, data: SecretUpdate, user: CurrentUser, ifMatch: IfMatch, response: Response) -> InvitationResponse:
  return respond(response, service.setSecret(user, str(invitationID), data, ifMatch))
@router.delete("/{invitationID}/secret", response_model=InvitationResponse)
def clearSecret(invitationID: uuid.UUID, user: CurrentUser, ifMatch: IfMatch, response: Response) -> InvitationResponse:
  return respond(response, service.setSecret(user, str(invitationID), None, ifMatch))
@router.delete("/{invitationID}", status_code=status.HTTP_204_NO_CONTENT)
def deleteInvitation(invitationID: uuid.UUID, user: CurrentUser, storage: StorageDep) -> None:
  service.delete(user, str(invitationID), storage)
@router.get("/{invitationID}/views", response_model=ViewsResponse)
def invitationViews(invitationID: uuid.UUID, user: CurrentUser, response: Response) -> ViewsResponse:
  response.headers["Cache-Control"] = "no-store"
  return service.getViews(user, str(invitationID))
@router.get("/{invitationID}/guests", response_model=list[GuestResponse])
def listGuests(invitationID: uuid.UUID, user: CurrentUser) -> list[GuestResponse]:
  return service.listGuests(user, str(invitationID))
@router.post("/{invitationID}/guests", response_model=list[GuestResponse], status_code=status.HTTP_201_CREATED)
def addGuest(invitationID: uuid.UUID, data: GuestCreate, user: CurrentUser) -> list[GuestResponse]:
  return service.addGuest(user, str(invitationID), data)
@router.post("/{invitationID}/guests/list", response_model=list[GuestResponse], status_code=status.HTTP_201_CREATED)
def addGuests(invitationID: uuid.UUID, data: GuestListCreate, user: CurrentUser) -> list[GuestResponse]:
  return service.addGuests(user, str(invitationID), data)
@router.delete("/{invitationID}/guests/{code}", response_model=list[GuestResponse])
def removeGuest(invitationID: uuid.UUID, code: Annotated[str, Path(max_length=20)], user: CurrentUser) -> list[GuestResponse]:
  return service.removeGuest(user, str(invitationID), code)
@router.get("/{invitationID}/preview", response_model=PublicInvitationResponse)
def previewInvitation(invitationID: uuid.UUID, user: CurrentUser, storage: StorageDep, response: Response, side: Side = None) -> PublicInvitationResponse:
  response.headers["Cache-Control"] = "no-store"
  return service.getPreview(user, str(invitationID), side, storage)
@publicRouter.get("/invitations/{slug}", response_model=PublicInvitationResponse)
def publicInvitation(slug: Annotated[str, Path(max_length=60)], response: Response, storage: StorageDep, side: Side = None, guest: GuestCode = None) -> PublicInvitationResponse:
  response.headers["Cache-Control"] = "no-store"
  return service.getPublic(slug, side, storage, guest)
@publicRouter.get("/invitations/{slug}/share.jpg", response_class=Response)
def shareImage(slug: Annotated[str, Path(max_length=60)], storage: StorageDep, side: Side = None, guest: GuestCode = None) -> Response:
  return Response(service.getShareImage(slug, side, guest, storage), media_type="image/jpeg", headers={"Cache-Control": "public, max-age=3600"})
@publicRouter.post("/invitations/{slug}/open", response_model=PublicInvitationResponse)
def openInvitation(slug: Annotated[str, Path(max_length=60)], data: SecretAnswer, request: Request, response: Response, storage: StorageDep) -> PublicInvitationResponse:
  limitSecretAnswer(request, slug)
  response.headers["Cache-Control"] = "no-store"
  return service.openSecret(slug, data.answer, storage)
@publicRouter.post("/visit", status_code=status.HTTP_204_NO_CONTENT)
def markVisit(request: Request) -> None:
  countVisit(request)
@publicRouter.post("/invitations/{slug}/seen", status_code=status.HTTP_204_NO_CONTENT)
def markSeen(slug: Annotated[str, Path(max_length=60)], request: Request, viewerID: ViewerID) -> None:
  invitation = service.viewTarget(slug, viewerID)
  if invitation and countView(request, invitation.ID):
    service.recordView(invitation)