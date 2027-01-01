from email.utils import formataddr, make_msgid
from email.message import EmailMessage
from app.core.config import settings
from app.core.errors import AppError
from fastapi import status
from html import escape
import logging
import smtplib
import ssl
logger = logging.getLogger(__name__)
SMTPTimeoutSeconds = 20
def sendSync(to: str, subject: str, text: str, HTML: str) -> None:
  message = EmailMessage()
  message["From"] = formataddr((settings.mailFromName, settings.SMTPUsername))
  message["To"] = to
  message["Subject"] = subject
  message["Message-ID"] = make_msgid(domain=settings.SMTPUsername.split("@")[-1])
  message.set_content(text)
  message.add_alternative(HTML, subtype="html")
  with smtplib.SMTP(settings.SMTPHost, settings.SMTPPort, timeout=SMTPTimeoutSeconds) as connection:
    connection.starttls(context=ssl.create_default_context())
    connection.login(settings.SMTPUsername, settings.SMTPPassword)
    connection.send_message(message)
def noticeMail(subject: str, lines: list[str], label: str, path: str) -> tuple[str, str, str]:
  link = f"{settings.frontendPublicURL}{path}"
  paragraphs = "".join(f'<p style="font-size:15px;line-height:1.6">{escape(line)}</p>' for line in lines)
  HTML = f'<div style="font-family:Arial,sans-serif;color:#3a1220;max-width:480px;margin:auto;padding:24px">{paragraphs}<p style="margin:24px 0"><a href="{escape(link)}" style="background:#5b1730;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600">{escape(label)}</a></p></div>'
  return subject, "\n".join([*lines, f"{label}: {link}"]), HTML
def sendMail(to: str, subject: str, text: str, HTML: str) -> None:
  try:
    sendSync(to, subject, text, HTML)
  except (smtplib.SMTPException, OSError) as exc:
    logger.error("Không Gửi Được Thư Tới %s: %s", to, exc)
    raise AppError(status.HTTP_503_SERVICE_UNAVAILABLE, "mailFailed", "Không Gửi Được Email, Vui Lòng Thử Lại Sau") from exc
def alertAdmin(subject: str, lines: list[str], path: str = "/admin") -> None:
  try:
    sendMail(settings.adminEmail, *noticeMail(subject, lines, "Mở Trang Quản Trị", path))
  except Exception:
    logger.exception("Không Báo Được Cho Quản Trị: %s", subject)