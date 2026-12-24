from app.modules.admin.schemas import AdminOrderPage, AdminPaymentResponse, AdminPaymentPage, AdminUserDetail, AdminUserPage, CreditAdjust, OrderFilter, OverviewResponse, PaymentCredit, PaymentDismiss, PaymentFilter, SeriesResponse
from app.modules.templates.service import FeaturedUpdate, HiddenUpdate, TemplateStats, setFeatured, setHidden, templateStats
from app.modules.products.pricing import PriceList, PriceUpdate, setPrices
from app.core.deps import AdminUser, getAdminUser
from fastapi import APIRouter, Depends, Query
from app.modules.admin import service
from typing import Annotated
from datetime import date
import uuid
router = APIRouter(prefix="/admin", tags=["admin"], dependencies=[Depends(getAdminUser)])
Cursor = Annotated[str | None, Query(max_length=1024, pattern=r"^[A-Za-z0-9_-]+$")]
Day = Annotated[date | None, Query()]
@router.get("/overview", response_model=OverviewResponse)
def overview() -> OverviewResponse:
  return service.overview()
@router.get("/templates", response_model=TemplateStats)
def templates() -> TemplateStats:
  return templateStats()
@router.put("/featuredTemplates", response_model=TemplateStats)
def featuredTemplates(data: FeaturedUpdate) -> TemplateStats:
  return setFeatured(data)
@router.put("/hiddenTemplates", response_model=TemplateStats)
def hiddenTemplates(data: HiddenUpdate) -> TemplateStats:
  return setHidden(data)
@router.put("/prices", response_model=PriceList)
def savePrices(data: PriceUpdate) -> PriceList:
  return setPrices(data)
@router.get("/series", response_model=SeriesResponse)
def series(days: Annotated[int, Query(ge=7, le=90)] = 30) -> SeriesResponse:
  return service.series(days)
@router.get("/payments", response_model=AdminPaymentPage)
def payments(start: Day = None, end: Day = None, cursor: Cursor = None, show: Annotated[PaymentFilter, Query()] = "pending") -> AdminPaymentPage:
  return service.listPayments(show, start, end, cursor)
@router.post("/payments/{sepayID}/credit", response_model=AdminPaymentResponse)
def creditPayment(sepayID: int, data: PaymentCredit, admin: AdminUser) -> AdminPaymentResponse:
  return service.creditPayment(admin, sepayID, data)
@router.post("/payments/{sepayID}/dismiss", response_model=AdminPaymentResponse)
def dismissPayment(sepayID: int, data: PaymentDismiss, admin: AdminUser) -> AdminPaymentResponse:
  return service.dismissPayment(admin, sepayID, data)
@router.get("/users", response_model=AdminUserPage)
def users(start: Day = None, end: Day = None, cursor: Cursor = None, query: Annotated[str, Query(max_length=320)] = "") -> AdminUserPage:
  return service.listUsers(query, start, end, cursor)
@router.get("/users/{userID}", response_model=AdminUserDetail)
def user(userID: uuid.UUID) -> AdminUserDetail:
  return service.userDetail(str(userID))
@router.post("/users/{userID}/credits", response_model=AdminUserDetail)
def adjustCredits(userID: uuid.UUID, data: CreditAdjust, admin: AdminUser) -> AdminUserDetail:
  return service.adjustCredits(admin, str(userID), data)
@router.get("/orders", response_model=AdminOrderPage)
def orders(start: Day = None, end: Day = None, cursor: Cursor = None, show: Annotated[OrderFilter, Query()] = "pending", code: Annotated[str, Query(max_length=16)] = "") -> AdminOrderPage:
  return service.listAllOrders(show, code, start, end, cursor)