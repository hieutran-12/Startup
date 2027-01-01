from app.modules.music.schemas import FoundSong, MusicSource
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.error import HTTPError, URLError
from app.core.errors import badRequest
from urllib.request import urlopen
import logging
import json
import re
logger = logging.getLogger(__name__)
videoPattern = re.compile(r"[A-Za-z0-9_-]{11}")
siteHosts = frozenset({"youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"})
videoPaths = frozenset({"embed", "shorts", "live", "v"})
oEmbedURL = "https://www.youtube.com/oembed"
timeoutSeconds = 8
unnamedSong = "Bài Hát YouTube"
def videoIDOf(link: str) -> str | None:
  link = link.strip()
  if videoPattern.fullmatch(link):
    return link
  try:
    parts = urlsplit(link if "://" in link else f"https://{link}")
    host = (parts.hostname or "").lower()
  except ValueError:
    return None
  if parts.scheme not in ("http", "https"):
    return None
  path = [name for name in parts.path.split("/") if name]
  found = None
  if host in ("youtu.be", "www.youtu.be"):
    found = path[0] if path else None
  elif host in siteHosts and path == ["watch"]:
    found = parse_qs(parts.query).get("v", [None])[0]
  elif host in siteHosts and len(path) > 1 and path[0] in videoPaths:
    found = path[1]
  return found if found and videoPattern.fullmatch(found) else None
def requireVideoID(link: str) -> str:
  if videoID := videoIDOf(link):
    return videoID
  raise badRequest("invalidSongURL", "Đây Không Phải Link Một Video YouTube", details=[{"field": "URL", "code": "invalidFormat", "message": "Dán Link Một Video YouTube"}])
def fetchVideo(videoID: str) -> dict[str, object]:
  with urlopen(f"{oEmbedURL}?{urlencode({'url': f'https://www.youtube.com/watch?v={videoID}', 'format': 'json'})}", timeout=timeoutSeconds) as response:
    data = json.loads(response.read())
  if not isinstance(data, dict):
    raise ValueError("Phản Hồi YouTube Không Hợp Lệ")
  return data
def lookup(videoID: str) -> FoundSong:
  try:
    data = fetchVideo(videoID)
  except HTTPError as exc:
    if exc.code in (401, 403):
      raise badRequest("songNotEmbeddable", "Chủ Video Không Cho Phát Ở Trang Khác, Hãy Chọn Bài Khác") from exc
    if exc.code in (400, 404):
      raise badRequest("songNotFound", "Video Này Không Còn Hoặc Đang Để Riêng Tư") from exc
    logger.warning("Lỗi Gọi YouTube: %s", exc)
    data = {}
  except (URLError, OSError, ValueError) as exc:
    logger.warning("Lỗi Gọi YouTube: %s", exc)
    data = {}
  title, artist = (" ".join(str(data.get(name) or "").split())[:120].rstrip() for name in ("title", "author_name"))
  return FoundSong(source=MusicSource.youTube, sourceID=videoID, title=title or unnamedSong, artist=artist.removesuffix(" - Topic") or None)