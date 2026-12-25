# KetDuyen · Sinh Nhật · Kế hoạch tích hợp (đề xuất, chưa làm)

**24.12.2026:** hướng thiết kế và việc mở Thiệp Chúc Sinh Nhật đã được duyệt. RSVP, micro trên production, commit và deploy chưa được duyệt.

Chưa có thay đổi nào vào backend, database, API, đăng nhập, lưu hay xuất bản. Không tệp có sẵn nào bị sửa.

## 1. Các quyết định cần bạn duyệt

| # | Câu hỏi | Vì sao phải hỏi | Đề xuất của tôi |
|---|---|---|---|
| 1 | Có mở sản phẩm **Thiệp Chúc Sinh Nhật** không? | Hiện chỉ có thiệp mời. Cần khóa sản phẩm mới, giá, catalog | Có, khóa `birthdayWish`, dựng bằng `card()` như Noel, Valentine |
| 2 | Giá thiệp chúc | Các thiệp một người nhận hiện 6 credit; bản này nhiều tương tác hơn | Bắt đầu 6 credit cho đồng bộ |
| 3 | Có làm **RSVP** không? | Chưa sản phẩm nào có; cần API, bảng dữ liệu, chống spam | Để đợt sau. Bỏ vé xé khỏi đợt một hoặc ghi rõ là trang trí |
| 4 | Cho thổi nến bằng **micro** không? | `next.config.ts` đặt `Permissions-Policy: microphone=()` nên production đang chặn | Giữ cách "giữ để thổi" và "vuốt"; chỉ mở micro nếu bạn chấp nhận nới chính sách |
| 5 | Mẫu mới hay nâng cấp mẫu cũ? | Bạn yêu cầu không thay mẫu có sẵn | Thêm 7 mẫu mới với khóa mới; 50 mẫu cũ giữ nguyên, chỉ thêm lớp cách mở |
| 6 | Sửa 3 mẫu đang đè chữ? | Đụng tới mẫu hiện tại | Nên sửa, làm thành thay đổi riêng và nhỏ |
| 7 | Gom các cặp gần trùng thành biến thể màu? | Đổi cách hiển thị thư viện | Có thể để sau |

## 2. Chỗ nối vào mã hiện có

| Việc | Tệp liên quan | Ghi chú |
|---|---|---|
| Khóa sản phẩm mới | `backend/app/modules/products/registry.py` (`ProductKey`, `products`), `frontend/app/products.ts` | Dựng bằng `card()` |
| Mẫu mới | `frontend/app/templates/catalog.json`, `templates/cards/designs/` | Thêm khóa mới, không sửa khóa cũ |
| Lưu lựa chọn hiệu ứng | Trường dữ liệu thiệp | Cần thêm trường (ví dụ `experience: { opening, steps, config }`) và kiểm tra ở backend |
| Album nhiều ảnh | Album sẵn có (tối đa 30 ảnh) | Polaroid và dây đèn dùng lại album, không cần khe ảnh mới |
| Trang người nhận | Trang xuất bản hiện có | Hiệu ứng chạy như một lớp phủ, giống lớp mở thiệp cưới (`templates/opening`) |
| Trình sửa | `frontend/app/myInvitations/[ID]/page.tsx` | Giữ "Chạm Để Sửa", "Còn Thiếu N Mục", lưu theo mục; chỉ thêm mục "Cách Mở" và "Hiệu Ứng" |

### Tệp phải sửa để mở Thiệp Chúc Sinh Nhật

Đợt này gồm ba mẫu (Hộp Quà Lụa, Điều Ước Năm Nến, Vòng Quay Đòi Quà) và sáu hiệu ứng (hộp quà, thổi nến, thư tay, cào, vòng quay, pháo hoa). Không cần chuyển đổi database: nội dung thiệp đã lưu dạng từ điển.

**Tệp có sẵn sẽ bị sửa**

| Tệp | Sửa gì |
|---|---|
| `backend/app/modules/products/registry.py` | Thêm `birthdayWish`, 6 credit, cho phép trường `experience` |
| `backend/app/modules/invitations/schemas.py` | Thêm `experience` (danh sách bước, cấu hình, giới hạn độ dài) |
| `backend/app/modules/templates/catalog.json` | Đăng ký ba khóa mẫu mới |
| `frontend/app/products.ts` | Sản phẩm mới, đường dẫn, lời giới thiệu |
| `frontend/app/shared.tsx` | Biểu tượng cho sản phẩm mới |
| `frontend/app/templates/catalog.json`, `templates/cards/Registry.ts`, `templates/cards/copy.ts` | Ba mẫu và dữ liệu mẫu |
| `frontend/app/invitation/API.ts`, `invitation/InvitationView.tsx` | Đọc, ghi `experience`; chạy chuỗi bất ngờ khi người nhận mở |
| `frontend/app/myInvitations/[ID]/page.tsx` | Mục "Chuỗi Bất Ngờ" trong trình sửa |

**Tệp mới:** ba mẫu trong `templates/cards/designs/`, CSS và ảnh xem trước của chúng, thư mục `templates/experience/` chứa hiệu ứng đưa từ prototype sang, ảnh dùng cho hiệu ứng.

Repo không có bộ test backend, nên đợt này phải thử tay: tạo, sửa, lưu, xuất bản, mở bằng đường dẫn, và xác nhận các sản phẩm khác không đổi.

## 3. Lộ trình đề xuất

1. **Đợt 0:** sửa ba lỗi đè chữ.
2. **Đợt 1:** thêm cách mở (phong thư dấu sáp, pop-up) và pháo hoa cho thiệp mời hiện có. Cần thêm một trường lưu lựa chọn.
3. **Đợt 2:** sản phẩm thiệp chúc với 3 mẫu và các hiệu ứng không cần ảnh mới: hộp quà, thổi nến, thư tay, cào, vòng quay.
4. **Đợt 3:** hiệu ứng nhiều ảnh (polaroid, dây đèn) lấy ảnh từ album sẵn có.
5. **Đợt 4:** RSVP.

Mỗi đợt có thể bật tắt riêng và không đổi thiệp đã xuất bản.

## 4. Việc kỹ thuật phải làm khi chuyển sang thật

- Viết lại phần lưu: prototype chỉ dùng `sessionStorage` (khóa `ketduyenBirthdayLab`); nút "Lưu" là mô phỏng.
- Chỉ tải hiệu ứng được chọn; không kéo cả 14 vào trang người nhận.
- Dữ liệu cấu hình do người dùng nhập phải được kiểm tra độ dài ở backend.
- Rà bàn phím và trình đọc màn hình cho từng hiệu ứng.
- Thử trên iPhone thật (Safari), nhất là pop-up 3D, cào, giữ để thổi.

## 5. Ảnh hưởng của chính prototype lên repo

- **Thư mục `public/design-lab/`** không bị chặn bởi 404: nếu commit và deploy, ảnh vẫn tải được bằng đường dẫn trực tiếp.
- **Đếm lượt truy cập:** `app/live.ts` gửi `POST /api/public/visit` cho cả trang design-lab khi có backend chạy, làm lệch thống kê nhẹ. Trang cũng gọi `POST /api/auth/restore` như mọi trang khác.
- **Tailwind** quét toàn dự án nên có thể sinh thêm vài lớp tiện ích từ mã prototype. Loại trừ bằng `@source not` là sửa tệp dùng chung, tôi chưa làm.
- **Build:** chạy `npm run build` thành công khi đặt tạm biến `uploadOrigin` (máy này thiếu biến đó); các trang design-lab ra trạng thái 404.
- Muốn bỏ prototype: xóa `frontend/app/design-lab/`, `frontend/public/design-lab/`, `birthday-design-review/` và năm tệp `BIRTHDAY_*.md`.
- `main` tự deploy lên ketduyen.me và repo đang công khai, nên hãy quyết định có commit prototype hay không trước khi đẩy.
