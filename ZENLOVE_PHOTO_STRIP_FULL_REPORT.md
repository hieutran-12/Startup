# ZenLove Photo-strip — báo cáo đủ 5 mẫu (gồm pilot)

Ngày: 2026-12-22 · Nhánh `pilot/chungdoi-opening` · **Chưa commit, push, merge, deploy.**

## Kết luận

**5/5 mẫu đạt** ở 390, 430 và 1280px; hồi quy đạt. Về production: **chưa xác minh giấy phép** font SFU Edwardian Script, ảnh mẫu và khung tranh.

## Cấu hình

| Mẫu | Khung | Nền | Chữ | Tên mặc định |
|---|---|---|---|---|
| SageGarden (pilot) | vàng đồng | #455b43 | #f3e7c9 | Việt Kiên & Bảo Hân |
| ThanhLichLaOlive (pilot) | gỗ | #e9e2d6 | #3a3129 | Mạnh Đức & Ngọc Anh |
| PhucHy | bạc | #7d1f2a | #ffffff | Việt Kiên & Bảo Hân |
| XanhReuThanhLich | vàng đồng | #1f3a2e | #f3e7c9 | Gia An & Thuỳ Hương |
| MocUyen | vàng đồng | #1f3a2e | #f3e7c9 | Quang Anh & Minh Châu |

- Component mới `kit/PhotoStripIntro.tsx`; CSS chép nguyên văn từ bản gốc, thêm vài dòng reset.
- `Motion.tsx` thêm `photoStrip`; mỗi mẫu đổi 1 dòng. Không sửa `DoorIntro.tsx`, `SplitEnvelopeIntro.tsx`.
- Asset trong `public/templates/assets/opening/photo-strip/`: 3 khung tranh, 12 ảnh. ThanhLichLaOlive dùng 3 ảnh đã có sẵn trong repo.
- **Ảnh trên thiệp khách:** 3 ảnh đầu của cô dâu chú rể, thiếu thì dùng ảnh bìa, không có ảnh nào thì hiện ô "Ảnh 1–3". Đã thử bằng API giả.

## Kết quả từng mẫu

| Mẫu | Lệch so bản gốc dựng lại | Lệch so video (390px) | Gỡ sau khi chạm (ms) | Nhạc (ms) | Kết quả |
|---|---:|---:|---:|---:|---|
| SageGarden | 0% | 0,96–3,41% | 727–745 | 34–45 | Đạt |
| ThanhLichLaOlive | ≤0,67% | 0,07–2,30% | 712–739 | 47–49 | Đạt |
| PhucHy | 0% | 2,09–4,03% | 702–737 | 27–44 | Đạt |
| XanhReuThanhLich | 0% | 4,32–7,71% (xem ghi chú) | 724–737 | 28–32 | Đạt |
| MocUyen | 0% | 3,36–7,11% (xem ghi chú) | 708–738 | 30–44 | Đạt |

- So khung: 13 thời điểm (gồm 3 thời điểm lúc mờ đi) × 3 cỡ màn. Vị trí, cỡ chữ, thời lượng, trễ, easing trùng bản gốc.
- ThanhLichLaOlive lệch nhẹ vì dùng file ảnh độ phân giải đầy đủ đã có trong repo, bản gốc dùng bản 480px.
- XanhReu, MocUyen ở 700 ms lệch 26–31% so video: khung video đó chưa hiện tiêu đề và tên. Tôi suy ra do trang gốc đang tải font lúc quay.
- Chữ trong video trông đậm hơn vì quay ở mật độ điểm ảnh 1×; dựng bản gốc ở 1× cũng đậm như vậy.
- Đã kiểm: khoá cuộn, nhạc không phát trước khi chạm, chạm nút hoặc khung tranh, phím Enter/Space, giảm chuyển động, trang sửa và xem trước không có hiệu ứng, không lỗi asset.

**Giảm chuyển động:** giống bản gốc, màn vẫn hiện nhưng đứng yên, chạm là gỡ ngay. Door và Split-envelope thì bỏ hẳn màn mở.

## Ảnh so sánh

Mỗi hàng một mẫu; mỗi cặp là gốc rồi KetDuyen, ở 700, 1800, 3200, 5000 ms và lúc đang mờ.

![390px](zenlove-photo-strip-report/full/khung-390.jpg)

![430px](zenlove-photo-strip-report/full/khung-430.jpg)

![1280px](zenlove-photo-strip-report/full/khung-1280.jpg)

## Hồi quy

| Kiểm tra | Kết quả |
|---|---|
| Door 14 mẫu | 14/14 (2 mẫu báo thiếu hoạt ảnh một lần khi máy tải nặng, chạy lại đạt) |
| Split-envelope 7 mẫu | 7/7 |
| ChungDoi 103 mẫu, production | 103/103 |
| Trang sửa: ChungDoi + các mẫu đã có màn mở | 115/115 |
| 146 mẫu ZenLove chưa có màn mở | không mẫu nào hiện màn mở |
| Photo-strip trên production, 5 mẫu × 3 cỡ | 15/15 |
| `next build` | đạt |

## Nhạc

Không đưa bản thu gốc vào repo; mẫu phát nhạc của thiệp, ngay khi chạm (bản gốc phát sau khi mờ xong, khoảng 730 ms).

## Chưa kiểm

Safari, Firefox, điện thoại thật; backend thật; tên rất dài; desktop của bản gốc (so bằng bản dựng lại); bấm sửa rồi lưu.

## Trước khi phát hành thương mại

1. Giấy phép font SFU Edwardian Script.
2. Quyền dùng ảnh cưới mẫu (tên file gốc có "watermarked") và khung tranh lấy từ zenlove.
