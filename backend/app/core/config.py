from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field, field_validator, model_validator
from dotenv import dotenv_values
from functools import lru_cache
from typing import Literal
import base64
import io
import os
class Settings(BaseSettings):
  model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")
  appName: str
  appEnv: Literal["local", "production"]
  frontendPublicURL: str
  JWTSecret: str = Field(min_length=32)
  JWTAlgorithm: Literal["HS256", "HS384", "HS512"]
  accessTokenTTLMinutes: int = Field(gt=0)
  refreshTokenTTLDays: int = Field(gt=0)
  cookieSecure: bool
  cookieSamesite: Literal["lax", "strict", "none"]
  cookieDomain: str | None
  googleClientID: str
  googleClientSecret: str
  SMTPHost: str
  SMTPPort: int = Field(gt=0)
  SMTPUsername: str
  SMTPPassword: str
  mailFromName: str
  sepayWebhookSecret: str
  sepayBank: str
  sepayAccountNumber: str
  sepayAccountName: str
  sepayAPIToken: str = ""
  AWSRegion: str
  dynamoTable: str
  s3Bucket: str
  originSecret: str = Field(min_length=32)
  adminEmail: str
  adminPassword: str = Field(min_length=12, max_length=128)
  presignedURLTTLSeconds: int = Field(gt=0)
  maxImageBytes: int = Field(gt=0)
  maxAudioBytes: int = Field(gt=0)
  maxEventsPerInvitation: int = Field(gt=0)
  rateLimitRegisterPerHour: int = Field(gt=0)
  rateLimitLoginPerMinute: int = Field(gt=0)
  rateLimitLoginAccountPer15Minutes: int = Field(gt=0)
  rateLimitRefreshPerMinute: int = Field(gt=0)
  rateLimitOAuthPerMinute: int = Field(gt=0)
  rateLimitUploadPerMinute: int = Field(gt=0)
  rateLimitUploadPerHour: int = Field(gt=0)
  cleanupRetentionHours: int = Field(gt=0)
  @field_validator("*", mode="before")
  @classmethod
  def stripText(cls, value: object) -> object:
    return value.strip() if isinstance(value, str) else value
  @field_validator("cookieDomain", mode="before")
  @classmethod
  def emptyToNone(cls, value: object) -> object:
    return None if value == "" else value
  @field_validator("appName", "frontendPublicURL", "googleClientID", "googleClientSecret", "SMTPHost", "SMTPUsername", "SMTPPassword", "mailFromName", "sepayWebhookSecret", "sepayBank", "sepayAccountNumber", "sepayAccountName", "AWSRegion", "dynamoTable", "s3Bucket", "adminEmail")
  @classmethod
  def requireText(cls, value: str) -> str:
    if not value:
      raise ValueError("Không Được Để Trống")
    return value
  @field_validator("frontendPublicURL")
  @classmethod
  def stripTrailingSlash(cls, value: str) -> str:
    return value.rstrip("/")
  @model_validator(mode="after")
  def checkProduction(self) -> "Settings":
    if self.appEnv == "production" and not self.cookieSecure:
      raise ValueError("cookieSecure Phải Là true Khi Chạy Production")
    return self
  @property
  def adminAddress(self) -> str:
    return self.adminEmail.strip().lower()
  @property
  def isProduction(self) -> bool:
    return self.appEnv == "production"
def loadBundle() -> None:
  bundle = os.environ.get("backendBundle")
  if not bundle:
    return
  text = base64.b64decode(bundle).decode("utf-8")
  for key, value in dotenv_values(stream=io.StringIO(text)).items():
    if value is not None:
      os.environ.setdefault(key, value)
@lru_cache
def getSettings() -> Settings:
  loadBundle()
  return Settings()
settings = getSettings()