from app.modules.guestbook.schemas import GuestbookResponse, HostWishResponse, ReplyResponse, ReplyUpdate, WishCreate, WishResponse, WishUpdate, WishesResponse
from fastapi import APIRouter, Depends, Path, Query, Request, Response, status
from app.core.rateLimit import limitGuestbook
from app.modules.guestbook import service
from app.core.deps import CurrentUser
from typing import Annotated
import uuid
Slug = Annotated[str, Path(max_length=60)]
GuestCode = Annotated[str | None, Query(alias="to", max_length=20)]
def noStore(response: Response) -> None:
  response.headers["Cache-Control"] = "no-store"
def limitSending(slug: Slug, request: Request) -> None:
  limitGuestbook(request, slug)
router = APIRouter(prefix="/invitations/{invitationID}/guestbook", tags=["guestbook"], dependencies=[Depends(noStore)])
publicRouter = APIRouter(prefix="/public/invitations/{slug}", tags=["public"], dependencies=[Depends(noStore)])
@router.get("", response_model=GuestbookResponse)
def getGuestbook(invitationID: uuid.UUID, user: CurrentUser) -> GuestbookResponse:
  return service.getForOwner(user, str(invitationID))
@router.delete("/replies/{replyID}", status_code=status.HTTP_204_NO_CONTENT)
def removeReply(invitationID: uuid.UUID, replyID: Annotated[str, Path(max_length=40)], user: CurrentUser) -> None:
  service.removeReply(user, str(invitationID), replyID)
@router.patch("/wishes/{wishID}", response_model=HostWishResponse)
def updateWish(invitationID: uuid.UUID, wishID: uuid.UUID, data: WishUpdate, user: CurrentUser) -> HostWishResponse:
  return service.setHidden(user, str(invitationID), str(wishID), data.hidden)
@publicRouter.put("/replies/{replyID}", response_model=ReplyResponse, dependencies=[Depends(limitSending)])
def sendReply(slug: Slug, replyID: uuid.UUID, data: ReplyUpdate, guest: GuestCode = None) -> ReplyResponse:
  return service.saveReply(slug, str(replyID), data, guest)
@publicRouter.put("/wishes/{wishID}", response_model=WishResponse, dependencies=[Depends(limitSending)])
def sendWish(slug: Slug, wishID: uuid.UUID, data: WishCreate) -> WishResponse:
  return service.addWish(slug, str(wishID), data)
@publicRouter.get("/wishes", response_model=WishesResponse)
def listWishes(slug: Slug, all: bool = False) -> WishesResponse:
  return service.listWishes(slug, all)