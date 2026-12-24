# ZenLove — Invitation-card (19 mẫu)

Cập nhật: 2026-12-23 · Nhánh `pilot/chungdoi-opening` · **Chưa commit, push, merge, deploy.**

## Kết quả
19/19 đạt kỹ thuật. **Chưa đủ điều kiện production** vì giấy phép font.

## Đã làm
- `app/templates/kit/InvitationCardIntro.tsx`: màn mở dùng markup gốc (idle → mở 500 ms → thẻ bay → gỡ ở 1300 ms, 32 hạt, hình bay, biểu tượng trôi).
- `public/templates/styles/invitation-card.css`: CSS gốc, đổi tiền tố `slr-` thành `ivc-` để không chạm `SealIntro` và `motion.css`.
- 19 mẫu: thêm `motion.card` (một dòng mỗi mẫu). `Motion.tsx`: nối component.
- Ảnh và 2 font mới ở `public/templates/assets/opening/invitation-card/` (1,2 MB).
- Sinh lại: `node D:/vows-recovery/tools/ivc-build.cjs`.

## Đã kiểm
- `next build` đạt (cần đặt biến `uploadOrigin`, yêu cầu có sẵn).
- `D:\vows-recovery\tools\ivc-test.cjs` trên `next start`: 0 lỗi, 19 mẫu × 390/430/1280.
  - Màn chờ so với bản gốc đã lưu: lệch 0% điểm ảnh, vị trí lệch 0 px (đã dừng hoạt ảnh, ẩn biểu tượng trôi).
  - Bấm mở: có hạt, gỡ hết lớp phủ, khoá cuộn và `inert`; không ảnh hỏng, không lỗi console. 404 của `/api` được bỏ qua vì bản cục bộ không proxy API.
  - Thiệp khách (API giả): tên và ngày thay đúng.

## Hành vi cần biết
- Dòng "Bạn & người thương" giữ như bản gốc vì thiệp KetDuyen chưa có tên khách.
- Máy bật giảm chuyển động: không hiện màn mở (như các nhóm khác).

## Giấy phép font
| Font | Thông tin trong file | Số mẫu | Trong repo |
|---|---|---:|---|
| Fz Qellia | © 2022 Martin Katibi, **"Personal Use Only"** | 8 | file mới |
| UNICTT | © 2008 PhungVanChien, không ghi giấy phép | 4 | file mới |
| Fz Aghita | TOKOPRESS, không ghi giấy phép | 7 | có sẵn |
| Lora | SIL OFL 1.1 | 19 | dùng được |

Ảnh trang trí lấy từ bản gốc, chưa xác minh quyền dùng.

## Chưa kiểm
Hồi quy đầy đủ các nhóm cũ, Safari/iOS, Firefox, điện thoại thật, backend thật, tên rất dài, chế độ giảm chuyển động.
