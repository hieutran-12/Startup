from pydantic import AfterValidator, WithJsonSchema
from pydantic_core import PydanticCustomError
from app.core.stats import templateUses
from app.core.schemas import StrictModel
from pydantic import BaseModel, Field
from app.core.db import dynamo
from typing import Annotated
from pathlib import Path
import json
templateProducts = {key: product for product, keys in json.loads(Path(__file__).with_name("catalog.json").read_text(encoding="utf-8")).items() for key in keys}
# Mẫu tự đặt ổ khóa bên trong thiệp: chỉ giấu lá thư & ảnh, các màn trước vẫn mở được ngay
lockTemplates = frozenset({"ValentineCrazyLove"})
def parseTemplateKey(value: str) -> str:
  if value not in templateProducts:
    raise PydanticCustomError("invalidChoice", "Mẫu Thiệp Không Tồn Tại")
  return value
def templateFits(templateKey: str, product: str) -> bool:
  return templateProducts.get(templateKey) == product
TemplateKey = Annotated[str, AfterValidator(parseTemplateKey), WithJsonSchema({"type": "string", "pattern": "^[A-Z][A-Za-z0-9]*$", "examples": ["QasrGold"]})]
maxFeatured = 120
maxHot = 60
featuredKey = ("config", "featuredTemplates")
hiddenKey = ("config", "hiddenTemplates")
class FeaturedTemplates(BaseModel):
  keys: list[str]
  hot: list[str]
  hidden: list[str]
class TemplateStats(BaseModel):
  keys: list[str]
  hidden: list[str]
  uses: dict[str, int]
class FeaturedUpdate(StrictModel):
  keys: Annotated[list[TemplateKey], Field(max_length=maxFeatured)]
class HiddenUpdate(StrictModel):
  keys: Annotated[list[TemplateKey], Field(max_length=len(templateProducts))]
def savedKeys(where: tuple[str, str]) -> list[str]:
  return [key for key in (dynamo.get(*where) or {}).get("keys", []) if key in templateProducts]
def usedKeys() -> list[tuple[str, int]]:
  return [(key, count) for key, count in templateUses().most_common() if count > 0 and key in templateProducts]
def isHidden(templateKey: str) -> bool:
  return templateKey in savedKeys(hiddenKey)
def featured() -> FeaturedTemplates:
  hidden = savedKeys(hiddenKey)
  gone = set(hidden)
  return FeaturedTemplates(keys=[key for key in savedKeys(featuredKey) if key not in gone], hot=[key for key, _ in usedKeys() if key not in gone][:maxHot], hidden=hidden)
def templateStats() -> TemplateStats:
  return TemplateStats(keys=savedKeys(featuredKey), hidden=savedKeys(hiddenKey), uses=dict(usedKeys()))
def saveKeys(where: tuple[str, str], keys: list[str]) -> TemplateStats:
  dynamo.put({"PK": where[0], "SK": where[1], "keys": list(dict.fromkeys(keys))})
  return templateStats()
def setFeatured(data: FeaturedUpdate) -> TemplateStats:
  return saveKeys(featuredKey, data.keys)
def setHidden(data: HiddenUpdate) -> TemplateStats:
  return saveKeys(hiddenKey, data.keys)