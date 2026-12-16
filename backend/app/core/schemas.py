from pydantic_core import InitErrorDetails, PydanticCustomError
from pydantic import BaseModel, ConfigDict
class StrictModel(BaseModel):
  model_config = ConfigDict(strict=True, extra="forbid")
def fieldError(loc: tuple[str | int, ...], code: str, message: str, value: object) -> InitErrorDetails:
  return InitErrorDetails(type=PydanticCustomError(code, message), loc=loc, input=value)