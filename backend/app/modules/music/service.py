from app.modules.music.schemas import Genre, PublicSong, Song, SongCreate, SongOrder, SongUpdate, maxSongs
from app.core.db import ConditionFailed, dynamo, newID, putOp, UTCNow
from app.core.errors import AppError, badRequest, conflict, notFound
from app.modules.music import youTube
from collections.abc import Callable
from typing import Any
libraryKey = ("config", "music")
maxAttempts = 4
def songNotFound() -> AppError:
  return notFound("songNotFound", "Không Tìm Thấy Bài Nhạc")
def load() -> tuple[list[Song], int]:
  item = dynamo.get(*libraryKey) or {}
  return [Song.model_validate(song) for song in item.get("songs", [])], item.get("revision", 0)
def songs() -> list[Song]:
  return load()[0]
def available(include: str | None = None) -> list[PublicSong]:
  return [PublicSong(**song.model_dump(include=set(PublicSong.model_fields))) for song in songs() if song.isEnabled or str(song.ID) == include]
def find(songID: str | None) -> Song | None:
  return next((song for song in songs() if str(song.ID) == songID), None) if songID else None
def publicSong(songID: str | None) -> PublicSong | None:
  song = find(songID)
  return PublicSong(**song.model_dump(include=set(PublicSong.model_fields))) if song else None
def change(edit: Callable[[list[Song]], list[Song]]) -> list[Song]:
  for _ in range(maxAttempts):
    current, revision = load()
    changed = edit(current)
    item: dict[str, Any] = {"PK": libraryKey[0], "SK": libraryKey[1], "songs": [song.model_dump(mode="json") for song in changed], "revision": revision + 1}
    try:
      dynamo.transact([putOp(item, "#revision = :revision", {":revision": revision}) if revision else putOp(item, "attribute_not_exists(PK)")])
    except ConditionFailed:
      continue
    return changed
  raise conflict("libraryBusy", "Thư Viện Vừa Được Sửa Ở Nơi Khác, Hãy Thử Lại")
def add(data: SongCreate) -> list[Song]:
  videoID = youTube.requireVideoID(data.URL)
  def checkRoom(current: list[Song]) -> None:
    if any(item.sourceID == videoID for item in current):
      raise badRequest("songExists", "Bài Này Đã Có Trong Danh Sách")
    if len(current) >= maxSongs:
      raise badRequest("libraryFull", f"Danh Sách Tối Đa {maxSongs} Bài")
  checkRoom(songs())
  song = Song(**youTube.lookup(videoID).model_dump(), ID=newID(), genre=Genre.other, isEnabled=True, createdAt=UTCNow())
  def edit(current: list[Song]) -> list[Song]:
    checkRoom(current)
    return [song, *current]
  return change(edit)
def update(songID: str, data: SongUpdate) -> list[Song]:
  changes = data.model_dump(exclude_unset=True)
  def edit(current: list[Song]) -> list[Song]:
    if not any(str(song.ID) == songID for song in current):
      raise songNotFound()
    return [song.model_copy(update=changes) if str(song.ID) == songID else song for song in current]
  return change(edit)
def reorder(data: SongOrder) -> list[Song]:
  wanted = [str(songID) for songID in data.songIDs]
  def edit(current: list[Song]) -> list[Song]:
    byID = {str(song.ID): song for song in current}
    if len(wanted) != len(byID) or set(wanted) != set(byID):
      raise badRequest("libraryChanged", "Thư Viện Vừa Thay Đổi, Hãy Tải Lại Trang")
    return [byID[songID] for songID in wanted]
  return change(edit)
def remove(songID: str) -> list[Song]:
  def edit(current: list[Song]) -> list[Song]:
    kept = [song for song in current if str(song.ID) != songID]
    if len(kept) == len(current):
      raise songNotFound()
    return kept
  return change(edit)