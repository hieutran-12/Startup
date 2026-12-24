"""Cộng (hoặc trừ) V cho một tài khoản mà không cần thanh toán thật.

Gọi đúng API quản trị của website, nên chỉ quản trị viên dùng được và mỗi lần
cộng đều nằm trong Lịch Sử V. Mật khẩu được hỏi khi chạy, không lưu lại ở đâu.

  python scripts/addCredits.py 10                      cộng 10 V cho chính tài khoản quản trị
  python scripts/addCredits.py 50 --account tenkhach   cộng 50 V cho tài khoản khác
  python scripts/addCredits.py -5 --note "Nhập nhầm"   trừ 5 V
"""
from urllib.error import HTTPError, URLError
from http.cookiejar import CookieJar
from urllib.parse import urlencode
import urllib.request
import argparse
import getpass
import json
import sys

opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(CookieJar()))


def call(site, method, path, token=None, body=None):
  headers = {"Content-Type": "application/json", "Accept": "application/json", "User-Agent": "addCredits"}
  if token:
    headers["Authorization"] = f"Bearer {token}"
  data = None if body is None else json.dumps(body).encode()
  request = urllib.request.Request(f"{site}/api{path}", data=data, headers=headers, method=method)
  try:
    with opener.open(request, timeout=30) as response:
      text = response.read().decode()
  except HTTPError as exc:
    try:
      message = json.loads(exc.read().decode())["error"]["message"]
    except (ValueError, KeyError, TypeError):
      message = "Máy Chủ Không Trả Lời Đúng Định Dạng"
    sys.exit(f"Lỗi {exc.code}: {message}")
  except URLError as exc:
    sys.exit(f"Không kết nối được {site}: {exc.reason}")
  return json.loads(text) if text else None


def findUser(site, token, account):
  wanted = account.strip().lower()
  page = call(site, "GET", "/admin/users?" + urlencode({"query": account.strip()}), token)
  users = [user for user in page["items"] if wanted in (user["username"].lower(), user["email"].lower())]
  if len(users) != 1:
    sys.exit(f"Không tìm thấy đúng một tài khoản tên \"{account}\"")
  return users[0]


def main():
  for stream in (sys.stdout, sys.stderr):
    stream.reconfigure(encoding="utf-8")
  parser = argparse.ArgumentParser(description="Cộng hoặc trừ V, không cần thanh toán thật")
  parser.add_argument("amount", type=int, help="số V cần cộng, số âm để trừ (tối đa 10000 mỗi lần)")
  parser.add_argument("--account", help="tên đăng nhập hoặc email nhận V, mặc định là chính quản trị viên")
  parser.add_argument("--note", default="Cộng V Thử Nghiệm", help="lý do, hiện trong Lịch Sử V")
  parser.add_argument("--site", default="https://ketduyen.me", help="địa chỉ website")
  args = parser.parse_args()
  if args.amount == 0 or abs(args.amount) > 10000:
    parser.error("Số V phải khác 0 và không quá 10000 mỗi lần")
  site = args.site.rstrip("/")
  if not site.startswith(("https://", "http://localhost", "http://127.0.0.1")):
    parser.error("Website phải dùng https, trừ khi chạy trên máy")
  admin = input("Email quản trị: ").strip()
  session = call(site, "POST", "/auth/login", body={"account": admin, "password": getpass.getpass("Mật khẩu: ")})
  token = session["accessToken"]
  try:
    if not session["user"]["isAdmin"]:
      sys.exit("Tài khoản này không phải quản trị viên")
    user = findUser(site, token, args.account) if args.account else session["user"]
    print(f"{user['username']}: {user['credits']} V -> {user['credits'] + args.amount} V")
    if input("Gõ y để xác nhận: ").strip().lower() != "y":
      sys.exit("Đã hủy, chưa thay đổi gì")
    result = call(site, "POST", f"/admin/users/{user['ID']}/credits", token, {"delta": args.amount, "note": args.note})
    print(f"Xong. {user['username']} hiện có {result['credits']} V")
  finally:
    call(site, "POST", "/auth/logout", token)


if __name__ == "__main__":
  main()
