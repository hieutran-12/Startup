from email.utils import formataddr, make_msgid
from email.message import EmailMessage
from app.core.config import settings
from app.core.errors import AppError
from fastapi import status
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
def sendMail(to: str, subject: str, text: str, HTML: str) -> None:
  try:
    sendSync(to, subject, text, HTML)
  except (smtplib.SMTPException, OSError) as exc:
    logger.error("Không Gửi Được Thư Tới %s: %s", to, exc)
    raise AppError(status.HTTP_503_SERVICE_UNAVAILABLE, "mailFailed", "Không Gửi Được Email, Vui Lòng Thử Lại Sau") from exc