from app.modules.billing.schemas import CreditEntryResponse, OrderCreate, OrderResponse, SepayWebhook, WebhookResponse
from fastapi import APIRouter, Depends, Header, Path, Request, Response
from app.core.errors import errorDetails, validationError
from starlette.concurrency import run_in_threadpool
from app.core.rateLimit import limitOrderUser
from app.modules.billing import service
from app.core.deps import CurrentUser
from pydantic import ValidationError
from typing import Annotated
router = APIRouter(tags=["billing"])
@router.post("/orders", response_model=OrderResponse, dependencies=[Depends(limitOrderUser)])
def createOrder(data: OrderCreate, user: CurrentUser) -> OrderResponse:
  return service.toOrderResponse(service.createOrder(user, data.packKey, data.credits, data.replace))
@router.get("/orders", response_model=list[OrderResponse])
def listOrders(user: CurrentUser) -> list[OrderResponse]:
  return service.listOrders(user)
@router.get("/orders/{orderID}", response_model=OrderResponse)
def getOrder(orderID: Annotated[str, Path(max_length=16)], user: CurrentUser, response: Response) -> OrderResponse:
  response.headers["Cache-Control"] = "no-store"
  return service.toOrderResponse(service.getOrder(user, orderID))
@router.post("/orders/{orderID}/cancel", response_model=OrderResponse, dependencies=[Depends(limitOrderUser)])
def cancelOrder(orderID: Annotated[str, Path(max_length=16)], user: CurrentUser) -> OrderResponse:
  return service.toOrderResponse(service.cancelOrder(user, orderID))
@router.get("/me/creditEntries", response_model=list[CreditEntryResponse])
def creditEntries(user: CurrentUser) -> list[CreditEntryResponse]:
  return service.listEntries(user)
@router.post("/webhooks/sepay", response_model=WebhookResponse)
async def sepayWebhook(request: Request, signature: Annotated[str | None, Header(alias="X-SePay-Signature")] = None, timestamp: Annotated[str | None, Header(alias="X-SePay-Timestamp")] = None) -> WebhookResponse:
  body = await request.body()
  service.checkWebhookSignature(signature, timestamp, body)
  try:
    data = SepayWebhook.model_validate_json(body)
  except ValidationError as exc:
    raise validationError(errorDetails(exc.errors())) from exc
  await run_in_threadpool(service.handleSepay, data)
  return WebhookResponse(success=True)