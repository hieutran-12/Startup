from app.modules.products.registry import ProductKey, products
from app.modules.billing.models import Pack, PackKey, packs
from app.core.schemas import StrictModel
from pydantic import BaseModel, Field
from app.core.types import Choice
from app.core.errors import badRequest
from typing import Annotated, Any
from app.core.db import dynamo
pricesKey = ("config", "goldPrices")
maxCredits = 1_000_000
secondWeddingCredits = 290
Credits = Annotated[int, Field(ge=1, le=maxCredits)]
class PackPrice(StrictModel):
  credits: Credits
  amount: int = Field(ge=1000, le=100_000_000)
class PriceList(BaseModel):
  products: dict[ProductKey, int]
  secondWedding: int
  packs: dict[PackKey, PackPrice]
class PriceUpdate(StrictModel):
  products: dict[Choice(ProductKey), Credits] = Field(default_factory=dict)
  packs: dict[Choice(PackKey), PackPrice] = Field(default_factory=dict)
  secondWedding: Credits | None = None
def saved() -> dict[str, Any]:
  return dynamo.get(*pricesKey) or {}
def prices() -> PriceList:
  item = saved()
  return PriceList(
    secondWedding=item.get("secondWedding", secondWeddingCredits),
    products={key: item.get("products", {}).get(key.value, product.credits) for key, product in products.items()},
    packs={key: PackPrice(**item.get("packs", {}).get(key.value, {"credits": pack.credits, "amount": pack.amount})) for key, pack in packs.items()},
  )
def setPrices(data: PriceUpdate) -> PriceList:
  current = prices()
  if unknown := [key for key in data.packs if key not in packs]:
    raise badRequest("packChanged", f"Gói {unknown[0]} Không Còn Bán, Hãy Tải Lại Trang")
  merged = PriceList(secondWedding=data.secondWedding or current.secondWedding, products={**current.products, **data.products}, packs={**current.packs, **data.packs})
  dynamo.put({"PK": pricesKey[0], "SK": pricesKey[1], **merged.model_dump(mode="json")})
  return merged
def packOf(key: PackKey) -> Pack:
  price = prices().packs[key]
  return Pack(credits=price.credits, amount=price.amount)