from app.modules.referral.schemas import ReferralResponse, WithdrawalCreate, WithdrawalResponse
from app.core.rateLimit import limitOrderUser
from app.modules.referral import service
from fastapi import APIRouter, Depends, Response, status
from app.core.deps import CurrentUser
router = APIRouter(tags=["referral"])
@router.get("/me/referral", response_model=ReferralResponse)
def myReferral(user: CurrentUser, response: Response) -> ReferralResponse:
  response.headers["Cache-Control"] = "no-store"
  return service.summary(user)
@router.post("/me/withdrawals", response_model=WithdrawalResponse, status_code=status.HTTP_201_CREATED, dependencies=[Depends(limitOrderUser)])
def requestWithdrawal(data: WithdrawalCreate, user: CurrentUser) -> WithdrawalResponse:
  return service.requestWithdrawal(user, data)