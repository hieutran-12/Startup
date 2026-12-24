from app.modules.luckyMoney.schemas import GuestCode, LuckyMoneyResponse, LuckyMoneyUpdate, LuckyStateResponse
from fastapi import APIRouter, Depends, Path, Request, Response
from app.core.revision import ETag, IfMatch
from app.modules.luckyMoney import service
from app.core.rateLimit import limitLucky
from app.core.deps import CurrentUser
from typing import Annotated
import uuid
router = APIRouter(prefix="/invitations/{invitationID}/luckyMoney", tags=["luckyMoney"])
Slug = Annotated[str, Path(max_length=60)]
def guard(slug: Slug, request: Request, response: Response) -> None:
  limitLucky(request, slug)
  response.headers["Cache-Control"] = "no-store"
publicRouter = APIRouter(prefix="/public/invitations/{slug}/lucky", tags=["public"], dependencies=[Depends(guard)])
def respond(response: Response, pool: LuckyMoneyResponse) -> LuckyMoneyResponse:
  response.headers["ETag"] = ETag(pool.version)
  response.headers["Cache-Control"] = "no-store"
  return pool
@router.get("", response_model=LuckyMoneyResponse)
def getLuckyMoney(invitationID: uuid.UUID, user: CurrentUser, response: Response) -> LuckyMoneyResponse:
  return respond(response, service.getForOwner(user, str(invitationID)))
@router.put("", response_model=LuckyMoneyResponse)
def setLuckyMoney(invitationID: uuid.UUID, data: LuckyMoneyUpdate, user: CurrentUser, ifMatch: IfMatch, response: Response) -> LuckyMoneyResponse:
  return respond(response, service.setForOwner(user, str(invitationID), data, ifMatch))
@publicRouter.post("", response_model=LuckyStateResponse)
def enterLucky(slug: Slug, data: GuestCode) -> LuckyStateResponse:
  return service.enter(slug, data.code)
@publicRouter.post("/draw", response_model=LuckyStateResponse)
def drawLucky(slug: Slug, data: GuestCode) -> LuckyStateResponse:
  return service.draw(slug, data.code)