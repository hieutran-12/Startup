from botocore.exceptions import BotoCoreError, ClientError
from app.core.config import settings
from collections.abc import Sequence
from botocore.client import Config
from dataclasses import dataclass
from functools import lru_cache
from datetime import datetime
from typing import Any
import logging
import boto3
logger = logging.getLogger(__name__)
uploadPrefix = "uploads"
@dataclass
class ObjectInfo:
  sizeBytes: int
  contentType: str | None
@dataclass
class StoredObject:
  key: str
  lastModified: datetime
class Storage:
  def __init__(self) -> None:
    self.bucket = settings.s3Bucket
    self.client: Any = boto3.client("s3", region_name=settings.AWSRegion, config=Config(signature_version="s3v4", s3={"addressing_style": "virtual"}))
  def presignPut(self, key: str, contentType: str, sizeBytes: int) -> str:
    return self.client.generate_presigned_url("put_object", Params={"Bucket": self.bucket, "Key": key, "ContentType": contentType, "ContentLength": sizeBytes}, ExpiresIn=settings.presignedURLTTLSeconds, HttpMethod="PUT")
  def head(self, key: str) -> ObjectInfo | None:
    try:
      resp = self.client.head_object(Bucket=self.bucket, Key=key)
    except ClientError as exc:
      if exc.response.get("Error", {}).get("Code") in {"404", "NoSuchKey", "NotFound"}:
        return None
      raise
    return ObjectInfo(sizeBytes=resp["ContentLength"], contentType=resp.get("ContentType"))
  def read(self, key: str) -> bytes | None:
    try:
      return self.client.get_object(Bucket=self.bucket, Key=key)["Body"].read()
    except (ClientError, BotoCoreError) as exc:
      logger.warning("Không Đọc Được object %s: %s", key, exc)
      return None
  def delete(self, keys: Sequence[str]) -> None:
    for start in range(0, len(keys), 1000):
      try:
        self.client.delete_objects(Bucket=self.bucket, Delete={"Objects": [{"Key": key} for key in keys[start : start + 1000]], "Quiet": True})
      except (ClientError, BotoCoreError) as exc:
        logger.warning("Không Xoá Được %d Object: %s", len(keys[start : start + 1000]), exc)
  def listObjects(self, prefix: str) -> list[StoredObject]:
    paginator = self.client.get_paginator("list_objects_v2")
    return [StoredObject(key=obj["Key"], lastModified=obj["LastModified"]) for page in paginator.paginate(Bucket=self.bucket, Prefix=prefix) for obj in page.get("Contents", [])]
  def publicURL(self, key: str) -> str:
    return f"{settings.frontendPublicURL}/{key}"
@lru_cache
def getStorage() -> Storage:
  return Storage()