from app.modules.templates.service import FeaturedTemplates, featured
from fastapi import APIRouter, Response
router = APIRouter(prefix="/templates", tags=["templates"])
@router.get("/featured", response_model=FeaturedTemplates)
def featuredTemplates(response: Response) -> FeaturedTemplates:
  response.headers["Cache-Control"] = "public, max-age=60"
  return featured()