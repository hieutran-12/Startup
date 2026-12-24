from app.modules.products.registry import ProductKey, productOf, products
from app.modules.billing.models import Pack, PackKey, packs
from app.core.schemas import StrictModel
from app.core.types import Choice
from pydantic import BaseModel, Field
from app.core.db import dynamo
from typing import Annotated, Any
pricesKey = ("config", "prices")
Credits = Annotated[int, Field(ge=1, le=10000)]
class PackPrice(StrictModel):
  credits: Credits
  amount: int = Field(ge=1000, le=100_000_000)
class PriceList(BaseModel):
  products: dict[ProductKey, int]
  packs: dict[PackKey, PackPrice]
class PriceUpdate(StrictModel):
  products: dict[Choice(ProductKey), Credits] = Field(default_factory=dict)
  packs: dict[Choice(PackKey), PackPrice] = Field(default_factory=dict)
def saved() -> dict[str, Any]:
  return dynamo.get(*pricesKey) or {}
# Giá trong mã là giá gốc; giá admin đặt được lưu đè lên từng mục
def prices() -> PriceList:
  item = saved()
  return PriceList(
    products={key: item.get("products", {}).get(key.value, product.credits) for key, product in products.items()},
    packs={key: PackPrice(**item.get("packs", {}).get(key.value, {"credits": pack.credits, "amount": pack.amount})) for key, pack in packs.items()},
  )
def setPrices(data: PriceUpdate) -> PriceList:
  current = prices()
  merged = PriceList(products={**current.products, **data.products}, packs={**current.packs, **data.packs})
  dynamo.put({"PK": pricesKey[0], "SK": pricesKey[1], **merged.model_dump(mode="json")})
  return merged
def costOf(product: str) -> int:
  return prices().products[productOf(product).key]
def packOf(key: PackKey) -> Pack:
  price = prices().packs[key]
  return Pack(credits=price.credits, amount=price.amount)