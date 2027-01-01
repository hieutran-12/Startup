from app.core.db import ConditionFailed, deleteOp, dynamo, invitationKey, newID, putOp, UTCNow
from app.core.errors import badRequest, errorDetails, notFound, validationError
from app.modules.events.schemas import EventFields, EventUpdate, eventFields
from app.modules.events.models import Event, EventType, HostSide, sortEvents
from app.modules.invitations import service as invitationService
from app.core.revision import checkRevision, revisionConflict
from app.modules.products.registry import Product, productOf
from app.modules.invitations.models import Invitation
from app.modules.invitations.service import Bundle
from app.modules.auth.models import User
from app.core.config import settings
from app.core.stats import localZone
from pydantic import ValidationError
from datetime import date, datetime
from enum import StrEnum
from typing import Any
def listForInvitation(owner: User, invitationID: str) -> Bundle:
  return invitationService.getOwnedBundle(owner, invitationID)
def lockedBundle(owner: User, invitationID: str, ifMatch: str) -> Bundle:
  bundle = invitationService.getOwnedBundle(owner, invitationID)
  checkRevision(ifMatch, bundle.invitation.revision)
  return bundle
def getEvent(bundle: Bundle, eventID: str) -> Event:
  for event in bundle.events:
    if event.ID == eventID:
      return event
  raise notFound("eventNotFound", "Không Tìm Thấy Sự Kiện")
def checkProductRules(product: Product, data: EventFields) -> None:
  errors = []
  if EventType(data.eventType) not in product.eventTypes:
    errors.append({"field": "eventType", "code": "invalidChoice", "message": "Loại Sự Kiện Không Dành Cho Loại Thiệp Này"})
  if product.key != "wedding" and HostSide(data.hostSide) != HostSide.both:
    errors.append({"field": "hostSide", "code": "invalidChoice", "message": "Loại Thiệp Này Không Chia Bên Tổ Chức"})
  if errors:
    raise validationError(errors)
def checkDate(value: date | None, previous: date | None) -> None:
  if value and value != previous and value < datetime.now(localZone).date():
    raise validationError([{"field": "eventDate", "code": "pastDate", "message": "Ngày Tổ Chức Không Được Ở Quá Khứ"}])
def columnValues(data: EventFields) -> dict[str, Any]:
  return {name: value.value if isinstance(value, StrEnum) else value for name, value in ((name, getattr(data, name)) for name in eventFields)}
def commitWrite(invitation: Invitation, events: list[Event], operation: dict[str, Any]) -> None:
  events = sortEvents(events)
  invitationService.checkStillPublishable(invitation, events)
  expected, expiresAt = invitation.revision, invitation.expiresAt
  invitation.eventDate = invitationService.earliestDate(events)
  invitation.revision += 1
  try:
    dynamo.transact([invitationService.saveOp(invitation, expected), operation, *invitationService.shiftExpiryOps(invitation, expiresAt)])
  except ConditionFailed as exc:
    raise revisionConflict() from exc
def create(owner: User, invitationID: str, data: EventFields, ifMatch: str) -> tuple[Invitation, Event]:
  bundle = lockedBundle(owner, invitationID, ifMatch)
  product = productOf(bundle.invitation.product)
  checkProductRules(product, data)
  checkDate(data.eventDate, None)
  limit = product.maxEvents or settings.maxEventsPerInvitation
  if len(bundle.events) >= limit:
    raise badRequest("eventLimit", f"Mỗi Thiệp Tối Đa {limit} Sự Kiện")
  event = Event(ID=newID(), invitationID=bundle.invitation.ID, position=max((item.position for item in bundle.events), default=-1) + 1, **columnValues(data))
  commitWrite(bundle.invitation, [*bundle.events, event], putOp(event.item(), "attribute_not_exists(PK)"))
  return bundle.invitation, event
def update(owner: User, invitationID: str, eventID: str, data: EventUpdate, ifMatch: str) -> tuple[Invitation, Event]:
  bundle = lockedBundle(owner, invitationID, ifMatch)
  event = getEvent(bundle, eventID)
  stored = {name: getattr(event, name) for name in eventFields}
  try:
    merged = EventFields.model_validate({**stored, **{name: getattr(data, name) for name in data.model_fields_set}})
  except ValidationError as exc:
    raise validationError(errorDetails(exc.errors())) from exc
  checkProductRules(productOf(bundle.invitation.product), merged)
  checkDate(merged.eventDate, event.eventDate)
  changes = {name: value for name, value in columnValues(merged).items() if value != stored[name]}
  if changes:
    for name, value in changes.items():
      setattr(event, name, value)
    event.updatedAt = UTCNow()
    commitWrite(bundle.invitation, bundle.events, putOp(event.item(), "attribute_exists(PK)"))
  return bundle.invitation, event
def delete(owner: User, invitationID: str, eventID: str, ifMatch: str) -> Invitation:
  bundle = lockedBundle(owner, invitationID, ifMatch)
  event = getEvent(bundle, eventID)
  commitWrite(bundle.invitation, [item for item in bundle.events if item.ID != event.ID], deleteOp(invitationKey(bundle.invitation.ID), f"event#{event.ID}"))
  return bundle.invitation