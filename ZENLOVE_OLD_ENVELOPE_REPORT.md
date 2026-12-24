# Old envelope (phong bì kiểu cũ) — 6/6 PASS

Nhóm này là 6 trang họ `page-root-container` mà báo cáo trước ghi "cấu hình trống, chưa rõ". DOM gốc đều có `animated-envelope-component`, mã nằm trong chunk `6796-037b71aeda102454.js`, video gốc xác nhận cả 6.

## Hiệu ứng gốc

| Mẫu | Kiểu | Thiếu trong bản chuyển đổi |
|---|---|---|
| Template06, ThiepCuoi20Pre, ThiepCuoi01 | Phong bì nằm trong trang, chạm để mở/đóng | Trạng thái đóng và thao tác chạm (bản chuyển đổi hiện sẵn đã mở) |
| ThiepCuoi4, ThiepCuoi2, ThiepCuoi012025 | Lớp phủ mờ toàn màn hình + chữ "Chạm vào để mở" | Toàn bộ lớp phủ |

Chạm: nắp mở (1,2 s), lá thư trượt lên (1 s, trễ 0,5 s), tim bay. Khoá chạm 1,6 s. Lớp phủ mờ dần sau 3 s rồi gỡ sau 0,5 s.

## So với bản gốc

Bản gốc được chạy lại **offline, có JavaScript**, từ dữ liệu đã thu thập (`manifest.json`); request ngoài kho bị chặn, không tải gì từ zenlove.me.

- 390 / 430 / 1280px, 18/18 PASS: hộp phong bì lệch ≤ 1px; điểm ảnh khác biệt trong vùng phong bì 0–0,05% (390, 430) và 0,66–1,76% (1280, do lệch kích thước 1px).
- Màu phong bì, nắp, túi, chữ gợi ý (phông, vị trí), độ trượt lá thư, số tim: trùng.
- Ở 1280px bản gốc xếp trang lệch trái (khung xem trước), nên 3 mẫu "trong trang" chỉ so kích thước, không so toạ độ ngang.
- Đã xem tận mắt ảnh lúc đang mở của cả 6 mẫu.

## Bài kiểm đã chạy

- `tools/oev-test.cjs`: 24/24 PASS (6 mẫu × 3 cỡ + 6 thiệp khách, mock API).
- `tools/oev-edit.cjs`: 6/6 trang sửa không có lớp phủ, không đóng phong bì, không khoá cuộn.
- `tsc --noEmit`, `npm run build`: đạt.

## File

Mới:
- `frontend/app/templates/kit/OldEnvelopeIntro.tsx`
- `frontend/public/templates/photos/aa1a72f8…fbd.webp`, `f29d9be8…d422.webp` (ảnh lá thư mẫu)

Sửa:
- `frontend/app/templates/kit/Motion.tsx` (thêm khoá `oldEnvelope`)
- 6 file `designs/`: `Template06`, `ThiepCuoi4`, `ThiepCuoi20Pre`, `ThiepCuoi2`, `ThiepCuoi01`, `ThiepCuoi012025` (mỗi file 1 dòng `motion`)

## Khác bản gốc (cố ý)

- Lớp phủ khoá cuộn và `inert` phần phía sau như các nhóm đã làm; bản gốc không khoá.
- Bật "giảm chuyển động": bỏ hiệu ứng.
- Bản gốc tự cuộn trang sau khi mở (`autoScroll`, 4 mẫu). Đây không phải hiệu ứng mở, chưa làm.

## Giấy phép tài nguyên

- Phông `Chillatos`, `Clodia`: đã có sẵn trong repo (mẫu khác đang dùng), **chưa xác minh giấy phép**.
- Ảnh con dấu `wax-seal` (đã có sẵn) và 2 ảnh lá thư mới: lấy từ ZenLove, **quyền sử dụng chưa xác minh**; ảnh cưới là ảnh mẫu, khi có dữ liệu khách thì thay bằng ảnh bìa của khách.

## Chưa kiểm

Safari, Firefox, máy thật, backend thật.
