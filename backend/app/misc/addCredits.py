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
    sys.exit(f"Không Kết Nối Được {site}: {exc.reason}")
  return json.loads(text) if text else None
def findUser(site, token, account):
  wanted = account.strip().lower()
  page = call(site, "GET", "/admin/users?" + urlencode({"query": account.strip()}), token)
  users = [user for user in page["items"] if wanted in (user["username"].lower(), user["email"].lower())]
  if len(users) != 1:
    sys.exit(f"Không Tìm Thấy Đúng Một Tài Khoản Tên \"{account}\"")
  return users[0]
def main():
  for stream in (sys.stdout, sys.stderr):
    stream.reconfigure(encoding="utf-8")
  parser = argparse.ArgumentParser(description="Cộng Hoặc Trừ Vàng, Không Cần Thanh Toán Thật")
  parser.add_argument("amount", type=int, help="Số Vàng Cần Cộng, 1 Vàng Là 100đ, Số Âm Để Trừ (Tối Đa 1000000 Mỗi Lần)")
  parser.add_argument("--account", help="Tên Đăng Nhập Hoặc Email Nhận Vàng, Mặc Định Là Chính Quản Trị Viên")
  parser.add_argument("--note", default="Cộng Số Dư Thử Nghiệm", help="Lý Do, Hiện Trong Lịch Sử Số Dư")
  parser.add_argument("--site", default="https://ketduyen.me", help="Địa Chỉ Website")
  args = parser.parse_args()
  if args.amount == 0 or abs(args.amount) > 1000000:
    parser.error("Số Vàng Phải Khác 0 Và Không Quá 1000000 Mỗi Lần")
  site = args.site.rstrip("/")
  if not site.startswith(("https://", "http://localhost", "http://127.0.0.1")):
    parser.error("Website Phải Dùng HTTPS, Trừ Khi Chạy Trên Máy")
  admin = input("Email Quản Trị: ").strip()
  session = call(site, "POST", "/auth/login", body={"account": admin, "password": getpass.getpass("Mật Khẩu: ")})
  token = session["accessToken"]
  try:
    if not session["user"]["isAdmin"]:
      sys.exit("Tài Khoản Này Không Phải Quản Trị Viên")
    user = findUser(site, token, args.account) if args.account else session["user"]
    print(f"{user['username']}: {user['credits']} Vàng -> {user['credits'] + args.amount} Vàng")
    if input("Gõ Y Để Xác Nhận: ").strip().lower() != "y":
      sys.exit("Đã Hủy, Chưa Thay Đổi Gì")
    result = call(site, "POST", f"/admin/users/{user['ID']}/credits", token, {"delta": args.amount, "note": args.note})
    print(f"Xong. {user['username']} Hiện Có {result['credits']} Vàng")
  finally:
    call(site, "POST", "/auth/logout", token)
if __name__ == "__main__":
  main()