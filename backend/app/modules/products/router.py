from app.modules.products.pricing import PriceList, prices
from fastapi import APIRouter, Response
router = APIRouter(prefix="/prices", tags=["prices"])
@router.get("", response_model=PriceList)
def priceList(response: Response) -> PriceList:
  response.headers["Cache-Control"] = "public, max-age=60"
  return prices()