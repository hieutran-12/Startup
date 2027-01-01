from app.modules.music.schemas import PublicSong, Song, SongCreate, SongOrder, SongUpdate
from fastapi import APIRouter, Depends, Query, Response, status
from app.modules.music import service
from app.core.deps import getAdminUser
from typing import Annotated
import uuid
router = APIRouter(prefix="/music", tags=["music"])
adminRouter = APIRouter(prefix="/admin/music", tags=["admin"], dependencies=[Depends(getAdminUser)])
@router.get("", response_model=list[PublicSong])
def listSongs(response: Response, include: Annotated[uuid.UUID | None, Query()] = None) -> list[PublicSong]:
  response.headers["Cache-Control"] = "no-cache"
  return service.available(str(include) if include else None)
@adminRouter.get("", response_model=list[Song])
def library(response: Response) -> list[Song]:
  response.headers["Cache-Control"] = "no-store"
  return service.songs()
@adminRouter.post("", response_model=list[Song], status_code=status.HTTP_201_CREATED)
def addSong(data: SongCreate) -> list[Song]:
  return service.add(data)
@adminRouter.put("/order", response_model=list[Song])
def reorderSongs(data: SongOrder) -> list[Song]:
  return service.reorder(data)
@adminRouter.patch("/{songID}", response_model=list[Song])
def updateSong(songID: uuid.UUID, data: SongUpdate) -> list[Song]:
  return service.update(str(songID), data)
@adminRouter.delete("/{songID}", response_model=list[Song])
def removeSong(songID: uuid.UUID) -> list[Song]:
  return service.remove(str(songID))