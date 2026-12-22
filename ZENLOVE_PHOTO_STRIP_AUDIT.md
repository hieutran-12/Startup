# ZenLove Photo-strip — audit 5 mẫu

Ngày: 2026-12-22 · Chỉ đọc dữ liệu đã thu thập trong `D:\vows-recovery\`. **Không tải lại, không sửa code, không thêm asset vào repo.**

## Kết luận

- **5/5 mẫu đủ dữ liệu** để dựng: DOM màn đóng, CSS, JS, video, khung tranh, ảnh, nhạc.
- Hiệu ứng làm bằng CSS thuần, dễ tái tạo hơn Split-envelope (không phải tính đường cong SVG).
- **Cũng vướng font SFU Edwardian Script**, nên dựng xong vẫn là BLOCKED FOR PRODUCTION.
- Đề xuất pilot: **SageGarden** và **ThanhLichLaOlive**.

## Danh sách

| Mẫu | Khung | Nền | Chữ | Tên mặc định | Ảnh đã thu thập | Ảnh đã có trong repo | Nhạc gốc (tên file) |
|---|---|---|---|---|---:|---:|---|
| SageGarden | vàng đồng | #455b43 | #f3e7c9 | Việt Kiên & Bảo Hân | 3/3 | 0/3 | heartbeats (.mp3, lặp) |
| PhucHy | bạc | #7d1f2a | #ffffff | Việt Kiên & Bảo Hân | 3/3 | 2/3 | canon-in-d (.mp3, lặp) |
| ThanhLichLaOlive | gỗ | #e9e2d6 | #3a3129 | Mạnh Đức & Ngọc Anh | 3/3 | 3/3 | ta-la-cua-nhau (.mp3, lặp) |
| XanhReuThanhLich | vàng đồng | #1f3a2e | #f3e7c9 | Gia An & Thuỳ Hương | 3/3 | 0/3 | ta-van-nam-tay-nhau (.m4a) |
| MocUyen | vàng đồng | #1f3a2e | #f3e7c9 | Quang Anh & Minh Châu | 3/3 | 2/3 | ta-van-nam-tay-nhau (.m4a) |

"Đã có trong repo" là trùng từng byte với một file trong `public/templates/`. Cả 5 mẫu đã có trong KetDuyen, mới chỉ có hiệu ứng cuộn (`reveal: 'fx'`).

Chữ chung: "OUR WEDDING DAY", "Save the date", nút "MỞ THIỆP".

![Màn đóng của 5 mẫu gốc](zenlove-photo-strip-report/man-mo-5-mau.png)

## Hiệu ứng gốc

Nguồn: chunk `53082` (component), module `30739` trong chunk `28338` (khung và cấu hình), CSS `dbbdad19cfbd35c1.css`.

**Tự chạy khi vào trang**

| Phần | Chuyển động | Thời lượng | Trễ | Easing |
|---|---|---:|---:|---|
| Tiêu đề và tên | mờ vào, trượt xuống 12px | 700 ms | 150 ms | ease |
| Chớp sáng | loé rồi tắt | 500 ms | 450 ms | ease-out |
| Dải ảnh | trượt từ khe xuống (`translateY(-108%)` → 0) | 3200 ms | 600 ms | cubic-bezier(.22,.75,.28,1) |
| Dải ảnh | rung nhẹ khi in xong | 450 ms | 3800 ms | ease-out |
| Nút MỞ THIỆP | mờ vào, trượt lên 10px | 700 ms | 2800 ms | ease |
| Nút MỞ THIỆP | nhấp nháy, lặp | 1600 ms | 3500 ms | ease-in-out |

**Khi chạm** nút hoặc khung tranh: cả màn mờ đi và thu còn 98% trong 700 ms (ease), rồi bị gỡ (dự phòng 1100 ms). Đo ở SageGarden: nhạc phát ở 738 ms, gỡ ở 800 ms. Trước khi chạm không phát nhạc.

**Giảm chuyển động:** tắt mọi hoạt ảnh; chạm là gỡ ngay.

**Bố cục:** khung cao `min(64cqh, 86cqw / tỉ lệ)`; khe in ảnh theo phần trăm riêng của từng khung:

| Khung | Tỉ lệ | Khe: trên / cao / rộng |
|---|---|---|
| Bạc | 734/1100 | 23% / 58% / 29% |
| Vàng đồng | 794/1100 | 22% / 62% / 34% |
| Gỗ | 797/1076 | 16% / 68% / 36% |

Có khối CSS dự phòng cho trình duyệt không hỗ trợ đơn vị `cqw`. Tên dài được thu nhỏ chữ, tối thiểu 50%.

Video gốc SageGarden (2 khung/giây, từ giây thứ 3):

![Video gốc SageGarden](zenlove-photo-strip-report/video-goc-sage-garden.png)

## Tình trạng dữ liệu gốc

| Dữ liệu | Có | Ghi chú |
|---|---|---|
| DOM màn đóng, màn đã mở | 5/5 | |
| Video 390×844 | 5/5 | |
| Cấu hình (`opening-config.json`) | 5/5 | |
| Component, CSS | đủ | dùng chung |
| Khung tranh | 3/3 | 376 KB, chưa có trong repo |
| Ảnh dải | 15/15 | đúng URL; 7 ảnh đã có trong repo |
| Nhạc | 5/5 | không file nào trong repo |
| Font | 2/2 | đã có trong repo |
| Đo hoạt ảnh lúc chạy | **1/5** | chỉ SageGarden |
| Desktop, 430px | **không** | bố cục thuần CSS nên dựng lại bản gốc để so được |

## Vấn đề cần lưu ý

1. **Font.** Tên đôi và "Save the date" dùng SFU Edwardian Script, chưa xác minh giấy phép.
2. **Nhạc.** Không chép vào repo. Canon in D thuộc phạm vi công cộng, nhưng giấy phép của bản thu này chưa rõ.
3. **Ảnh người thật.** Ảnh dải là ảnh cưới mẫu lấy từ zenlove, tên file gốc có chữ "watermarked". Chưa xác minh được quyền dùng; áp dụng cả cho 7 ảnh đã nằm trong repo. Khung tranh cũng là asset của zenlove, chưa xác minh.
4. **Ảnh trên thiệp thật.** Bản gốc cho chọn riêng 3 ảnh cho dải; KetDuyen không có trường đó. Đề xuất: bản demo dùng 3 ảnh gốc, thiệp thật dùng 3 ảnh đầu của cô dâu chú rể (thiếu thì dùng ảnh bìa).

## Đề xuất pilot

| Mẫu | Lý do |
|---|---|
| SageGarden | mẫu duy nhất có số đo lúc chạy; khung vàng đồng (3/5 mẫu dùng) |
| ThanhLichLaOlive | khung gỗ, nền sáng; không phải thêm ảnh mới |

Khung bạc (PhucHy) để đợt mở rộng.

**Phạm vi nếu được duyệt**

- Thêm `kit/PhotoStripIntro.tsx`.
- Sửa nhỏ `kit/Motion.tsx` (thêm `photoStrip`), mỗi mẫu 1 dòng.
- Thêm 2 khung tranh và 3 ảnh của SageGarden vào `public/templates/assets/opening/photo-strip/`.
- Không sửa `DoorIntro.tsx`, `SplitEnvelopeIntro.tsx`.
- Vì `Motion.tsx` dùng chung: chạy lại Door 14, Split-envelope 7, ChungDoi 103.
