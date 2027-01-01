from app.core.types import Choice, RequiredSingleLine, SingleLine, UUID
from app.core.schemas import StrictModel
from pydantic import BaseModel, Field
from datetime import datetime
from enum import StrEnum
import uuid
maxSongs = 300
class MusicSource(StrEnum):
  youTube = "youTube"
class Genre(StrEnum):
  wedding = "wedding"
  romantic = "romantic"
  cheerful = "cheerful"
  instrumental = "instrumental"
  birthday = "birthday"
  newYear = "newYear"
  christmas = "christmas"
  other = "other"
class SongCreate(StrictModel):
  URL: RequiredSingleLine(2048)
class SongUpdate(StrictModel):
  title: RequiredSingleLine(120) = None
  artist: SingleLine(120) = None
  genre: Choice(Genre) = None
  isEnabled: bool = None
class SongOrder(StrictModel):
  songIDs: list[UUID] = Field(max_length=maxSongs)
class FoundSong(BaseModel):
  source: MusicSource
  sourceID: str
  title: str
  artist: str | None
class PublicSong(FoundSong):
  ID: uuid.UUID
  genre: Genre
class Song(PublicSong):
  isEnabled: bool
  createdAt: datetime