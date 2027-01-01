from app.modules.guestbook.router import publicRouter as publicGuestbookRouter, router as guestbookRouter
from app.modules.luckyMoney.router import publicRouter as publicLuckyRouter, router as luckyRouter
from app.modules.invitations.router import publicRouter, router as invitationsRouter
from app.core.errors import AppError, errorResponse, registerErrorHandlers
from app.modules.music.router import adminRouter as adminMusicRouter, router as musicRouter
from app.modules.templates.router import router as templatesRouter
from app.modules.products.router import router as pricesRouter
from app.modules.billing.router import router as billingRouter
from app.modules.referral.router import router as referralRouter
from app.modules.events.router import router as eventsRouter
from app.modules.admin.router import router as adminRouter
from app.modules.media.router import router as mediaRouter
from app.modules.auth.router import router as authRouter
from starlette.middleware.gzip import GZipMiddleware
from starlette.concurrency import run_in_threadpool
from fastapi import FastAPI, Request, status
from app.modules.admin import cleanup
from app.core.config import settings
from pydantic import BaseModel
from typing import Literal
import hmac
import time
responseHeaders = {"Strict-Transport-Security": "max-age=31536000; includeSubDomains", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "X-Frame-Options": "DENY"}
safeMethods = frozenset({"GET", "HEAD", "OPTIONS"})
trustedSites = frozenset({"same-origin", "none"})
app = FastAPI(title=settings.appName, docs_url=None if settings.isProduction else "/api/docs", redoc_url=None, openapi_url=None if settings.isProduction else "/api/openapi.json")
registerErrorHandlers(app)
app.add_middleware(GZipMiddleware, minimum_size=1024)
for moduleRouter in (authRouter, adminRouter, billingRouter, referralRouter, invitationsRouter, eventsRouter, mediaRouter, publicRouter, templatesRouter, musicRouter, adminMusicRouter, pricesRouter, luckyRouter, publicLuckyRouter, guestbookRouter, publicGuestbookRouter):
  app.include_router(moduleRouter, prefix="/api")
def secretMatches(value: str | None) -> bool:
  return value is not None and hmac.compare_digest(value.encode(), settings.originSecret.encode())
@app.middleware("http")
async def securityHeaders(request: Request, callNext):
  response = await callNext(request)
  response.headers.update(responseHeaders)
  return response
@app.middleware("http")
async def blockCrossSite(request: Request, callNext):
  site = request.headers.get("sec-fetch-site")
  if request.method not in safeMethods and site is not None and site not in trustedSites:
    return errorResponse(status.HTTP_403_FORBIDDEN, "crossSiteRequest", "Không Có Quyền Truy Cập")
  return await callNext(request)
class JobEvent(BaseModel):
  job: Literal["warm", "nightly"]
  secret: str | None = None
@app.get("/api/health", tags=["system"])
def health() -> dict[str, str]:
  return {"status": "ok"}
@app.post("/events", include_in_schema=False)
async def events(event: JobEvent) -> dict[str, str]:
  if not secretMatches(event.secret):
    raise AppError(status.HTTP_403_FORBIDDEN, "forbidden", "Không Có Quyền Truy Cập")
  if event.job == "warm":
    await run_in_threadpool(time.sleep, 0.3)
    return {"status": "warm"}
  return {"status": await run_in_threadpool(cleanup.run)}