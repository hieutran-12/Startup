from app.modules.events.schemas import EventFields, EventResponse, EventUpdate
from fastapi import APIRouter, Response, status
from app.core.revision import IfMatch, ETag
from app.modules.events import service
from app.core.deps import CurrentUser
import uuid
router = APIRouter(prefix="/invitations/{invitationID}/events", tags=["events"])
@router.get("", response_model=list[EventResponse])
def listEvents(invitationID: uuid.UUID, user: CurrentUser, response: Response) -> list[EventResponse]:
  bundle = service.listForInvitation(user, str(invitationID))
  response.headers["ETag"] = ETag(bundle.invitation.revision)
  return [EventResponse.model_validate(event, from_attributes=True) for event in bundle.events]
@router.post("", response_model=EventResponse, status_code=status.HTTP_201_CREATED)
def createEvent(invitationID: uuid.UUID, data: EventFields, user: CurrentUser, ifMatch: IfMatch, response: Response) -> EventResponse:
  invitation, event = service.create(user, str(invitationID), data, ifMatch)
  response.headers["ETag"] = ETag(invitation.revision)
  return EventResponse.model_validate(event, from_attributes=True)
@router.patch("/{eventID}", response_model=EventResponse)
def updateEvent(invitationID: uuid.UUID, eventID: uuid.UUID, data: EventUpdate, user: CurrentUser, ifMatch: IfMatch, response: Response) -> EventResponse:
  invitation, event = service.update(user, str(invitationID), str(eventID), data, ifMatch)
  response.headers["ETag"] = ETag(invitation.revision)
  return EventResponse.model_validate(event, from_attributes=True)
@router.delete("/{eventID}", status_code=status.HTTP_204_NO_CONTENT)
def deleteEvent(invitationID: uuid.UUID, eventID: uuid.UUID, user: CurrentUser, ifMatch: IfMatch, response: Response) -> None:
  invitation = service.delete(user, str(invitationID), str(eventID), ifMatch)
  response.headers["ETag"] = ETag(invitation.revision)