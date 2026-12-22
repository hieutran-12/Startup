# ZenLove Door Opening — báo cáo đủ 14 mẫu

Ngày: 2026-12-22 · Nhánh `pilot/chungdoi-opening` · **Chưa commit, push, merge, deploy.**

> **Cập nhật 2026-12-22 — giấy phép font:** `vip-brisca.woff2` (VIP Brisca, © 2024 suhadidesign, All Rights Reserved) chưa xác minh được giấy phép. Kết quả dưới đây là về kỹ thuật; nhóm Door **chưa đủ điều kiện production**. Xem [báo cáo tổng hợp](ZENLOVE_SUMMARY_REPORT.md).

## Kết luận

**14/14 mẫu đạt** ở 390, 430 và 1280px. ChungDoi 103/103 đạt regression. Không có mẫu nào chưa đạt.

## Danh sách và cấu hình

Cấu hình trích từ DOM gốc đã lưu, khớp `opening-config.json` ở cả 14 mẫu. Cả 14 dùng chung một khối CSS, nên easing giống nhau: cửa `ease-in-out`, nút `opacity 400ms ease`. Nút, chữ, font và con dấu 110px cũng giống nhau.

| # | Mẫu | Màu | Hoạ tiết | Con dấu | Thời lượng (ms) |
|---:|---|---|---|---|---:|
| 1 | RoseAmourSacHongTinhYeu | #ac4558 | light-linen | seal-10 | 2000 |
| 2 | DauSonHanhPhuc | #866937 | light-linen | seal-10 | 2000 |
| 3 | ButterflyLove | #613b55 | dots | seal-29 | 2000 |
| 4 | OliveEvermore | #56512e | light-linen | seal-10 | 2000 |
| 5 | GreenLove | #4c794b | light-linen | seal-12 | 3000 |
| 6 | RoseLove | #c9a0a6 | dots | seal-10 | 3000 |
| 7 | OliveRomance | #5d733f | dots | seal-20 | 2500 |
| 8 | ThiepThuTinhDoiTa | #a09161 | dots | seal-10 | 2500 |
| 9 | CrimsonElegance | #7d1f2a | dark-linen | seal-10 | 2500 |
| 10 | SenNgayHy | #4c794b | light-linen | seal-08 | 3000 |
| 11 | RubyElegance | #7d1f2a | light-linen | seal-10 | 2500 |
| 12 | HenUoc | #a09161 | dots | seal-05 | 3500 |
| 13 | SonDuyen | #7a2e2e | light-linen | seal-07 | 3000 |
| 14 | DauSon | #7d1f2a | light-linen | seal-10 | 2500 |

## Kết quả từng mẫu

- **Lệch cửa:** phần trăm điểm ảnh lệch so với cửa gốc, lấy số lớn nhất trong 4 khung (0, 25, 50, 75%) × 3 cỡ màn.
- **Gỡ cửa:** từ lúc chạm đến lúc gỡ màn mở.
- **Video:** thời lượng ước tính từ video quay trang gốc.
- **Nhạc:** độ trễ từ lúc chạm đến lúc phát.
- **data-edit:** số vùng sửa được còn nguyên ở trang sửa.

| Mẫu | Lệch cửa | Gỡ cửa (ms) | Video gốc (ms) | Nhạc (ms) | data-edit | Kết quả |
|---|---:|---:|---:|---:|---:|---|
| RoseAmourSacHongTinhYeu | 0% | 2016–2051 | 2000 | 34–61 | 45 | Đạt |
| DauSonHanhPhuc | 0% | 2018–2035 | 2000 | 33–66 | 66 | Đạt |
| ButterflyLove | 0% | 2017–2025 | 1862 | 27–38 | 71 | Đạt |
| OliveEvermore | 0% | 2020–2029 | 2000 | 35–62 | 66 | Đạt |
| GreenLove | 0% | 3020–3033 | 3035 | 28–42 | 60 | Đạt |
| RoseLove | 0% | 3021–3023 | 3035 | 27–37 | 68 | Đạt |
| OliveRomance | 0% | 2520–2523 | 2414 | 30–35 | 74 | Đạt |
| ThiepThuTinhDoiTa | 0% | 2519–2542 | 2483 | 30–50 | 51 | Đạt |
| CrimsonElegance | 0% | 2516–2532 | 2552 | 33–71 | 69 | Đạt |
| SenNgayHy | 0% | 3015–3021 | 3035 | 30–41 | 52 | Đạt |
| RubyElegance | 0% | 2517–2523 | 2483 | 31–68 | 71 | Đạt |
| HenUoc | 0% | 3518–3522 | 3517 | 28–38 | 64 | Đạt |
| SonDuyen | 0% | 3023–3151 | 3035 | 29–42 | 64 | Đạt |
| DauSon | 0% | 2522–2528 | 2552 | 27–46 | 66 | Đạt |

Mỗi mẫu đã kiểm: cửa hiện và khoá cuộn; thời lượng, easing, con dấu, font tải đúng, không lỗi asset; nhạc chưa phát trước khi chạm; mở xong thì gỡ, mở khoá, hiệu ứng cuộn chạy hết, không tràn ngang; bàn phím (Tab, Enter); giảm chuyển động; trang sửa và trang xem trước ở 390/430/1280px không có cửa; không lỗi console. Trang khách được thử ở 430px, `templateDemo` ở cả 3 cỡ.

Lượt chạy đầu, RoseAmour và DauSonHanhPhuc báo thiếu 1 hoạt ảnh ở 390px (3/4) do bài test lấy mẫu sau 60 ms khi máy đang tải. Chạy lại riêng hai mẫu: 4/4 và đạt. Kết quả lượt đầu lưu ở `result-run1.json`.

## Cách so với bản gốc

- **Từng khung hình:** dựng lại `01-closed.html` gốc (đã bỏ script, dùng CSS, ảnh, font đã thu thập), thêm class `open`, dừng hoạt ảnh ở 0/25/50/75% và chụp. Làm y hệt trên KetDuyen. Nội dung thiệp phía sau được ẩn, nên con số chỉ nói về lớp cửa.
- **Thời lượng:** đo độc lập từ video gốc (25 khung/giây). Sai số ước lượng tối đa khoảng 7% (ButterflyLove 1862 so với 2000).
- **Sau khi mở:** so bằng mắt với `02-opened.png`. Ảnh gốc ở vị trí cuộn khác và có thanh công cụ của ZenLove, nên không so điểm ảnh.

## Ảnh so sánh

![Mẫu 1–5](zenlove-door-report/so-sanh-1.jpg)
![Mẫu 6–10](zenlove-door-report/so-sanh-2.jpg)
![Mẫu 11–14](zenlove-door-report/so-sanh-3.jpg)

## Asset

Thư mục `frontend/public/templates/assets/opening/door/`, chép nguyên từ `D:\vows-recovery\capture\files`, không ghi đè file nào:

| Asset | Dùng cho |
|---|---|
| `light-linen.png` | 8 mẫu |
| `dots.png` (gốc `door-texture.png`) | 5 mẫu |
| `dark-linen.png` | CrimsonElegance |
| `seal-10.png` | 8 mẫu |
| `seal-05, 07, 08, 12, 20, 29.png` | mỗi loại 1 mẫu |
| `vip-brisca.woff2` | cả 14 |

## Regression ChungDoi

| Kiểm tra | Kết quả |
|---|---|
| `test-all.cjs`, bản production, 103 mẫu × 430/1280px, 16 kiểm tra | **206/206 đạt** |
| Trang sửa thật của 103 mẫu (430px): không bìa, không khoá cuộn, còn `data-edit` | 103/103 |
| SHA-256 so với checkpoint trước Phase 6 | chỉ 14 file mẫu Door và `Motion.tsx` khác; không file ChungDoi nào đổi |
| `tsc --noEmit`, `next build` | đạt |

158 mẫu ZenLove còn lại: không mẫu nào hiện cửa.

Chưa chạy lại: Firefox, bộ kiểm "nhìn xuyên bìa", `verify-cover.mjs`.

## Khác biệt còn lại so với bản gốc

| Điểm | Gốc | KetDuyen | Lý do |
|---|---|---|---|
| Nhạc | phát khi cửa mở xong (đo ở RoseAmour: 2040 ms; các mẫu khác suy ra từ cùng component) | phát ngay khi chạm (27–71 ms) | giữ chính sách hiện tại, tránh trình duyệt chặn phát trễ |
| Giảm chuyển động | vẫn có cửa, rút còn 0,6 s | không có cửa, không hiệu ứng cuộn, nội dung hiện ngay | quy ước sẵn có của dự án |
| Tab/trình đọc màn hình | không khoá phần sau cửa | khoá (`inert`) tới khi mở | tránh focus vào nội dung đang bị che |
| Nguồn nhạc | nhạc riêng từng mẫu | nhạc của thiệp, mặc định `sound.mp3` | chưa đưa nhạc ZenLove vào |

## Chưa kiểm

- Safari và điện thoại thật.
- Bấm sửa rồi lưu trên trang sửa (mới kiểm là không có cửa và còn vùng sửa).
- Không có bản quay gốc ở 1280px; so sánh ở cỡ này dựa trên bản dựng lại.
- Trang sửa và trang khách chạy với API giả cục bộ, không phải backend thật.

## Ghi chú bảo trì

- `gen.mjs` và `install.mjs` không được chạy. Nếu chạy lại, chúng sinh lại file mẫu và làm mất cấu hình `door`.
- Checkpoint: `D:\vows-recovery\checkpoints\phase6-before-door\` (giữ nguyên) và `phase6-after-pilot\`.
- Script: `D:\vows-recovery\tools\door-*.cjs`. Số liệu: `D:\vows-recovery\compare\door-full\`.
