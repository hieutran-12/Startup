# ZenLove Split-envelope — báo cáo đủ 7 mẫu

Ngày: 2026-12-22 · Nhánh `pilot/chungdoi-opening` · **Chưa commit, push, merge, deploy.**

**Cập nhật:** nhóm đã được duyệt về mặt kỹ thuật (7/7). Đã hoàn tất kỹ thuật nhưng **chưa đủ điều kiện production**.

## Kết luận

| Hạng mục | Kết quả |
|---|---|
| Hình ảnh, chuyển động, thời lượng, easing | **7/7 đạt** ở 390, 430, 1280px |
| Chế độ sửa, xem trước, bàn phím, giảm chuyển động | 7/7 đạt |
| Regression 14 mẫu Door và 103 mẫu ChungDoi | Đạt |
| Nhạc riêng của từng mẫu | **0/7 — chưa có** |
| Giấy phép font | **BLOCKED FOR PRODUCTION — cả nhóm 7 mẫu** |

**Đừng merge vào `main` khi chưa gỡ chặn font.** `main` tự deploy, và trong code không có khoá kỹ thuật nào ngăn việc đó.

## Cấu hình

Đọc thẳng từ `01-closed.html` của từng mẫu và đối chiếu với `opening-config.json`; không mẫu nào lệch.

| Mẫu | Giấy | Tên mặc định | "Chạm để mở thiệp" | Thời lượng |
|---|---|---|---|---:|
| BlueSerenityThanhAmHanhPhuc | navy | Bảo Long & Quỳnh My | có | 2000 |
| ThoTinh2 | ivory | Yến & Khôi | không | 2000 |
| VelvetNoirVeDepQuyPhai | burgundy | Công Thiện & Kim Hoa | có | 2000 |
| LoiHenUoc | burgundy | Minh Giang & Kim Huệ | không | 2000 |
| ThiepHong2 | burgundy | Chú rể & Cô dâu | không | 2000 |
| BurgundyElegance | burgundy | Bá Anh & Hải Hiền | không | 2000 |
| VuiCuoi | ivory | Đăng Khoa & Ngọc Diệp | không | 2000 |

Thay đổi ở đợt này: 5 file mẫu (mỗi file 1 dòng) và thêm `envelope/burgundy.webp`. `SplitEnvelopeIntro.tsx`, `Motion.tsx`, `DoorIntro.tsx` **không đổi**.

## Kết quả từng mẫu

- **Lệch khung:** so với bản gốc dựng lại, số lớn nhất trong 9 thời điểm × 3 cỡ màn.
- **Video:** so với video quay trang gốc ở 390px, khoảng thấp nhất đến cao nhất trong 7 thời điểm từ 0 đến 1200 ms.
- **Gỡ phong bì, nhạc:** tính từ lúc chạm, bản dev.

| Mẫu | Lệch khung | Ảnh chụp gốc (màn đóng) | Video | Gỡ phong bì (ms) | Nhạc phát sau (ms) | `data-edit` | Kết quả |
|---|---:|---:|---:|---:|---:|---:|---|
| BlueSerenity | 0,041% | 1,58% | 0,48–5,47% | 2013–2031 | 41–74 | 69 | Đạt |
| ThoTinh2 | 0% | 0,04% | 0,01–4,35% | 2010–2025 | 41–60 | 80 | Đạt |
| VelvetNoir | 0% | 1,82% | 0,48–5,37% | 2009–2019 | 30–46 | 68 | Đạt |
| LoiHenUoc | 0% | 1,66% | 0,42–2,14% | 2011–2017 | 31–61 | 65 | Đạt |
| ThiepHong2 | 0% | 1,39% | 0,76–4,95% | 2013–2027 | 35–61 | 58 | Đạt |
| BurgundyElegance | 0% | 1,82% | 0,46–5,41% | 2009–2019 | 31–44 | 76 | Đạt |
| VuiCuoi | 0% | 1,83% | 0,80–4,36% | 2014–2020 | 42–48 | 70 | Đạt |

Ghi chú về con số:

- Đường cong nắp, thân, `viewBox` trùng từng ký tự; vị trí chữ và con dấu lệch 0px; thứ tự lớp và danh sách hoạt ảnh (thời lượng, trễ, easing) trùng nhau.
- Lệch ở cột "Ảnh chụp gốc" cũng xuất hiện y hệt ở bản dựng lại: do pha của hiệu ứng lặp lúc chụp (dấu niêm đập, dòng gợi ý thở).
- Lệch ở cột "Video" phù hợp với bước khung 40 ms và nén video. Sau 1260 ms không so được vì phong bì mờ vào nội dung thiệp.
- Thời lượng gốc: 2000 ms theo CSS; đo lúc chạy chỉ có ở BlueSerenity (gỡ ở 2073 ms).
- Ở 430 và 1280 bản gốc được tính bằng chính hàm hình học trong bundle gốc, không phải quan sát trên máy thật.

## Ảnh so sánh

Mỗi cặp là gốc rồi KetDuyen, ở 0, 500, 1000, 1500 ms.

**390px**

![390px](zenlove-split-report/full/khung-390.jpg)

**430px**

![430px](zenlove-split-report/full/khung-430.jpg)

**1280px**

![1280px](zenlove-split-report/full/khung-1280.jpg)

**Đối chiếu video** (hàng trên video gốc, hàng dưới KetDuyen; nền xanh là chỗ phong bì đã trượt đi):
[BlueSerenity](zenlove-split-report/full/video-BlueSerenityThanhAmHanhPhuc.jpg) ·
[ThoTinh2](zenlove-split-report/full/video-ThoTinh2.jpg) ·
[VelvetNoir](zenlove-split-report/full/video-VelvetNoirVeDepQuyPhai.jpg) ·
[LoiHenUoc](zenlove-split-report/full/video-LoiHenUoc.jpg) ·
[ThiepHong2](zenlove-split-report/full/video-ThiepHong2.jpg) ·
[BurgundyElegance](zenlove-split-report/full/video-BurgundyElegance.jpg) ·
[VuiCuoi](zenlove-split-report/full/video-VuiCuoi.jpg)

## Font

| | Trạng thái |
|---|---|
| File | `public/templates/assets/d348379d015f1a7b102b.woff2`, có sẵn trong repo, giống hệt bản gốc |
| Tên trong file | SFU Edwardian Script, © 2005 Tong Duc Thinh, All Rights Reserved |
| Giấy phép | không ghi trong file, chưa xác minh được từ nguồn khác |
| Trạng thái | **BLOCKED FOR PRODUCTION** cho cả 7 mẫu |

- Không thay font, không chép thêm font. EB Garamond (OFL 1.1) cũng dùng file có sẵn.
- **Việc có từ trước:** file này đã nằm trên `origin/main`, được `NetHoaMauNuoc.css`, `OliveRomance.css`, `TheWeddingEdit.css` khai báo, nên nhiều khả năng ketduyen.me đang phục vụ nó (chưa kiểm trang thật). Tôi không sửa 3 mẫu đó.
- Gỡ chặn: xác minh được giấy phép webfont thương mại cho đúng font này (liên hệ tác giả bản SFU và/hoặc Monotype cho Edwardian Script ITC). Chi tiết ở báo cáo pilot.

## Nhạc

Không mẫu nào có nhạc gốc. Cả 5 bản đã thu thập trong `D:\vows-recovery\` nhưng **chưa có trong repo**.

| Mẫu | Bản nhạc gốc (tên file) |
|---|---|
| BlueSerenity, VelvetNoir, LoiHenUoc | ordinary |
| ThoTinh2 | young-and-beautiful |
| ThiepHong2 | take-me-to-your-heart |
| BurgundyElegance | van-vat-nhu-muon-ta-ben-nhau |
| VuiCuoi | goi-con-tim-lam-qua-full |

**Lý do:** theo tên file đây là bản thu thương mại và chưa có giấy phép, nên không đưa vào repo theo yêu cầu. Cả 7 mẫu phát nhạc của thiệp (mặc định `sound.mp3`), ngay khi chạm; bản gốc phát khi mở xong.

## Regression

| Kiểm tra | Kết quả |
|---|---|
| 14 mẫu Door | 14/14 đạt, lớp cửa lệch 0% |
| ChungDoi, production, 103 mẫu × 430/1280 | 206/206 |
| Trang sửa: 103 mẫu ChungDoi + 7 mẫu phong bì (430px) | 110/110, không hiệu ứng mở, còn `data-edit` |
| Trang sửa 7 mẫu phong bì ở 390/430/1280 | không có phong bì |
| 151 mẫu ZenLove chưa có hiệu ứng mở | không mẫu nào hiện cửa hay phong bì |
| Phong bì trên bản production (7 mẫu, `templateDemo`, 3 cỡ) | đạt |
| `tsc --noEmit`, `next build` | đạt |
| SHA-256 so với checkpoint `phase6-before-split-full` | không file nào có trong checkpoint bị đổi |

Lượt Door đầu, CrimsonElegance báo thiếu 1 hoạt ảnh ở 390px; chạy lại riêng thì đạt. Hiện tượng này đã gặp ở các đợt trước với mẫu khác, do bài test lấy mẫu sau 60 ms khi máy đang tải.

## Khác biệt còn lại

| Điểm | Gốc | KetDuyen |
|---|---|---|
| Nhạc | bản riêng, phát khi mở xong | nhạc của thiệp, phát khi chạm |
| Giảm chuyển động | phong bì mờ đi trong 0,3 s | không có phong bì |
| Phần sau phong bì | không khoá focus | `inert` đến khi mở |
| Tên khách | theo từng khách | luôn "Quý Khách" |
| Tên đôi | theo cấu hình mẫu | theo thiệp; bản demo dùng tên gốc |

## Chưa kiểm

- Safari, Firefox, điện thoại thật; độ mượt trên máy yếu.
- Desktop của bản gốc (không có bản quay).
- Tên đôi rất dài.
- Bấm sửa rồi lưu trên trang sửa.
- Backend thật: trang khách, sửa, xem trước chỉ chạy với API giả trên bản dev. Bản production cục bộ trả 404 cho `/api/auth/restore` do không chuyển tiếp `/api`.
- Trang thật ketduyen.me.

## Chờ bạn duyệt

1. Giấy phép font Edwardian, và 3 mẫu đang dùng sẵn font này.
2. Nhạc: bạn có quyền dùng 5 bản thu trên hay không.
3. Nếu commit nhánh này trước khi gỡ chặn font, không merge vào `main`.

Script: `D:\vows-recovery\tools\se-*.cjs`. Số liệu: `D:\vows-recovery\compare\se-full\`.
