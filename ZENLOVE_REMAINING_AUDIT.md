# Audit 47 trang còn lại và 172 mẫu đã chuyển (2026-12-23)

Nguồn: `D:\vows-recovery` (DOM, ảnh, video, mã gốc). Không crawl hay tải lại.

## A. 47 trang chưa chuyển thành mẫu

Cả 47 đều có đủ DOM, ảnh chụp và video; không trang nào thiếu dữ liệu để phân loại.

### Đã có trong KetDuyen dưới dạng mẫu Vows gốc: 5 (không còn thiếu)

| Trang gốc | Mẫu KetDuyen |
|---|---|
| thiep-cuoi-35-pre | ChibiRed |
| bich-ngoc | DoubleDragonBlue |
| chu-sa | DoubleDragonRed, DoubleDragonGreen (độ tin cậy trung bình) |
| song-hy-thanh-ngoc | DoubleHappinessGreen |
| song-hy-hong-lien | DoubleHappinessRed |

### Bộ dựng "mcard", chưa có trong KetDuyen: 38

| Màn mở gốc | Số | Trang | Tái dùng được |
|---|---:|---|---|
| Ảnh toàn màn, chữ lớn, nút SKIP (`mc-opening-v2`) | 20 | dong-xanh, khoi-dau-yeu, net-hoang-hon, moc-am, sac-be-thanh-lich, hong-hanh-phuc, mong-thu, canh-dong-yeu-thuong, nang-luu-yeu, chieu-nau-dien-anh, xanh-nhu-loi-hen, nang-xanh-thuy-tinh, vom-may-hong, net-chu-tinh-nhan, khung-may-trang, la-mong-o-liu, dau-yeu-ngay-cu, hen-uoc-tan-thoi, net-duyen-thanh, mot-sac-thuong | Một component mới dùng cho cả 20 |
| Trái tim + chữ gõ dần (`mc-opening-v1`) | 6 | sac-hong, sac-yeu, net-dam-yeu-thuong, sac-xanh-diu-em, sac-dem-hen, sac-kem-mem | Một component mới |
| Thiệp "Mở thiệp" (`slr`) | 1 | song-phung-hy-thanh | Có: component SealIntro / Invitation-card |
| Popup nhắc xác nhận tham dự (không phải hiệu ứng mở) | 5 | mot-nha-01, sac-cuoi-be, loi-hen-kem, hong-yeu-thuong, loi-hen-co-dien | Không cần |
| Không thấy màn mở | 6 | nang-trang-ngoi, trang-tinh-khoi, yeu-nhu-ban-dau, net-thuong, co-dien-tinh-khoi, khung-dem-diu-em | Chỉ xem video 1 mẫu; 5 mẫu còn lại dựa vào ảnh chụp |

### Bộ dựng thường, chưa có trong KetDuyen: 4

| Trang | Thành phần bộ chuyển đổi không xử lý | Ghi chú |
|---|---|---|
| thiep-cuoi-130-pre | Thiệp cào (canvas) | Cần component mới |
| thiep-cuoi-102-premium | Video nền; rèm vàng | Rèm dùng lại được `CurtainIntro`; file video có trong kho |
| thiep-cuoi-108-basic | Video nền | File video có trong kho |
| thiep-cuoi-tram-nam-pre | iframe YouTube | Cần quyết định có nhúng YouTube không |

### Vì sao chưa làm

42 trang này không thuộc 172 mẫu. Đưa vào KetDuyen nghĩa là tạo mẫu mới (38 trang cần bộ chuyển đổi riêng cho "mcard") và thêm khoá vào `backend/app/modules/templates/catalog.json`, trong khi yêu cầu đợt này là không đổi backend. Cần người dùng quyết.

## B. 172 mẫu đã chuyển

### Hiệu ứng mở

- 57 mẫu có màn mở và đã làm: 51 (đã PASS trước, dùng lại kết quả; chỉ sửa 1 hoạt ảnh trong trang của ThiepCuoi109Pre) + 6 phong bì cũ ([báo cáo](ZENLOVE_OLD_ENVELOPE_REPORT.md)).
- 115 mẫu còn lại: DOM gốc không có lớp phủ toàn màn hình nào; không thêm hiệu ứng.
- Photo-cover (2/2) và Curtain (4/4) nằm trong 51 mẫu trên, đã xong từ đợt trước.

### Hoạt ảnh bị mất khi chuyển đổi

Quét mọi tên hoạt ảnh được gọi mà không có `@keyframes`. Bộ chuyển đổi thiếu một phần bảng ánh xạ của bản gốc (`slide-left`→`slideInRight`, `slide-right`→`slideInLeft`, `zoom-in`→`zoomIn`).

| Mẫu | Tình trạng |
|---|---|
| ThiepCuoi40Pre, ThiepCuoi55Pre, ThiepCuoi71Pre | **Đã sửa** (1 dòng mỗi mẫu), xác nhận trên trang gốc và trên KetDuyen |
| ThiepCuoi109Pre | **Đã sửa** (người dùng cho phép dù thuộc 51 mẫu PASS); kiểm lại màn mở, thiệp khách, trang sửa đều đạt |
| ThiepCuoi83Pre | `zoom-in` không chạy cả ở bản gốc; giữ nguyên |

### Thành phần bản chuyển đổi bỏ hoặc thay (chủ ý, không sửa)

| Thành phần | Số mẫu |
|---|---:|
| Bản đồ Google nhúng → nút ghim chỉ đường | 113 |
| Hộp QR mừng cưới | 34 |
| Ô khách ký tên | 8 |
| Form xác nhận tham dự | 1 |

### Hành vi còn thiếu

- Tự cuộn trang (`autoScroll`): bản gốc bật ở 103 mẫu, KetDuyen chưa làm cho mẫu ZenLove. Không phải hiệu ứng mở; làm sẽ đổi hành vi cả những mẫu đã PASS, nên chờ người dùng quyết.

## Giới hạn của audit

So bằng DOM, CSS và tên hoạt ảnh; chưa xem tận mắt từng mẫu trong 115 mẫu, nên khác biệt tinh chỉnh (thời gian, độ mượt) chưa được kiểm.
