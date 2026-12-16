from pydantic import AfterValidator, WithJsonSchema
from pydantic_core import PydanticCustomError
from app.core.schemas import StrictModel
from pydantic import BaseModel, Field
from app.core.db import dynamo
from typing import Annotated
from pathlib import Path
import json
templateProducts = {key: product for product, keys in json.loads(Path(__file__).with_name("catalog.json").read_text(encoding="utf-8")).items() for key in keys}
def parseTemplateKey(value: str) -> str:
  if value not in templateProducts:
    raise PydanticCustomError("invalidChoice", "Mẫu Thiệp Không Tồn Tại")
  return value
def templateFits(templateKey: str, product: str) -> bool:
  return templateProducts.get(templateKey) == product
TemplateKey = Annotated[str, AfterValidator(parseTemplateKey), WithJsonSchema({"type": "string", "pattern": "^[A-Z][A-Za-z0-9]*$", "examples": ["QasrGold"]})]
maxFeatured = 120
featuredKey = ("config", "featuredTemplates")
class FeaturedTemplates(BaseModel):
  keys: list[str]
class FeaturedUpdate(StrictModel):
  keys: Annotated[list[TemplateKey], Field(max_length=maxFeatured)]
def featured() -> FeaturedTemplates:
  item = dynamo.get(*featuredKey)
  return FeaturedTemplates(keys=[key for key in (item or {}).get("keys", []) if key in templateProducts])
def setFeatured(data: FeaturedUpdate) -> FeaturedTemplates:
  keys = list(dict.fromkeys(data.keys))
  dynamo.put({"PK": featuredKey[0], "SK": featuredKey[1], "keys": keys})
  return FeaturedTemplates(keys=keys)