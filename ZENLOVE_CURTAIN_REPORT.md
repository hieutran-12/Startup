# ZenLove — Nhóm Curtain (4 mẫu)

## Kết quả: 4/4 PASS về kỹ thuật

| Mẫu | Màu rèm | Thời lượng đo (390/430/1280) | Khung đóng so video gốc |
|---|---|---|---|
| VongLapLangMan | pink | ~3,9–4,0 s | 0% |
| ThiepCuoi64Pre | red2 | ~3,9 s | 0,06% |
| ThiepCuoi65Pre | yellow | ~3,9 s | 0,71% |
| ThiepCuoi69Pre | blue | ~3,9 s | 1,34% |

## Cách làm
- `frontend/app/templates/kit/CurtainIntro.tsx`, CSS theo mã gốc: tự mở sau 300 ms, hai cánh trượt 4 s `ease-in-out`, tự gỡ, không chặn thao tác.
- `Motion.curtain`, một dòng ở mỗi mẫu. Ảnh ở `public/templates/assets/opening/curtain/`.
- Không hiện ở trang sửa, trang xem trước và khi bật giảm chuyển động.

## Hồi quy
ChungDoi 103/103; Door, Split-envelope, Photo-strip, Photo-cover đạt; trang sửa/xem trước 121 lỗi 0; mẫu khác 140 lỗi 0; build production đạt.

## Giới hạn
- Chỉ so khung đóng với video gốc; nhịp mở theo mã gốc, chưa so từng khung.
- `prefers-reduced-motion`: bỏ rèm theo cách làm chung của KetDuyen, chưa đo trên bản gốc.
- Ảnh rèm lấy từ bản gốc, **chưa xác minh được quyền dùng**.
- Không sao chép nhạc gốc.
