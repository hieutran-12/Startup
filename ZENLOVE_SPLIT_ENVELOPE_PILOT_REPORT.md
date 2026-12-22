# ZenLove Split-envelope — báo cáo pilot 2 mẫu

Ngày: 2026-12-22 · Nhánh `pilot/chungdoi-opening` · **Chưa commit, push, merge, deploy.**
Mẫu: `BlueSerenityThanhAmHanhPhuc`, `ThoTinh2`.

## Kết luận

| Hạng mục | Kết quả |
|---|---|
| Hình ảnh, chuyển động, thời lượng, easing | **Đạt** ở 390, 430, 1280px |
| Chế độ sửa, xem trước, bàn phím, giảm chuyển động | Đạt |
| 14 mẫu Door, 103 mẫu ChungDoi | Không bị ảnh hưởng |
| **Nhạc riêng của từng mẫu** | **Chưa làm** (xem mục Nhạc) |
| **Font Edwardian Script** | **BLOCKED FOR PRODUCTION** |

Đừng merge vào `main` khi chưa giải quyết giấy phép font: `main` tự deploy.

## Font

### Bản gốc dùng thế nào

- Tên đôi và tên khách: `font-family` `'EdwardianScriptRegular'`, dự phòng `'Ebgaramond Regular'` rồi `cursive`. Chữ còn lại: `'Ebgaramond Regular'`.
- Nguồn tải: `https://cdn-resource.zenlove.me/fonts/webfonts/<tên font>/font.css`, component nạp CSS này rồi tải `woff2`.

### File thực tế

| | Edwardian | EB Garamond |
|---|---|---|
| Tên ghi trong file | **SFU Edwardian Script** | EB Garamond Regular |
| Bản quyền ghi trong file | © 2005 Tong Duc Thinh, All Rights Reserved | © 2017 The EB Garamond Project Authors |
| Giấy phép ghi trong file | **không có** | SIL Open Font License 1.1 |
| SHA-256 (đầu) | `d348379d015f1a7b102b` | `700f3973c4bf928c1701` |

### KetDuyen đã có sẵn cả hai file

Giống bản gốc từng byte, nằm ở `frontend/public/templates/assets/`:

- `d348379d015f1a7b102b.woff2` (Edwardian): có trong git từ commit `1bb5bc3`, **đã nằm trên `origin/main`**, đang được `NetHoaMauNuoc.css`, `OliveRomance.css`, `TheWeddingEdit.css` khai báo.
- `700f3973c4bf928c1701.woff2` (EB Garamond).

Component trỏ tới hai file này. **Không tải hay chép thêm font nào vào repo.** Bản audit trước ghi "cần chép" là do tôi chưa tìm theo mã băm.

### Trạng thái giấy phép

**Edwardian: BLOCKED FOR PRODUCTION — chưa xác minh được.**

- File không kèm điều khoản cho phép dùng trên web hay cho mục đích thương mại.
- Tìm web "SFU Edwardian Script" không ra điều khoản nào.
- Tên gọi cho thấy nhiều khả năng đây là bản Việt hoá của **Edwardian Script ITC** (suy luận, chưa xác nhận). Edwardian Script ITC do Monotype bán; [MyFonts](https://www.myfonts.com/fonts/itc/edwardian-script) liệt kê giấy phép trả phí, và [giấy phép webfont của Monotype](https://foundrysupport.monotype.com/hc/en-us/articles/10839926029588-Webfont-License) tách riêng khỏi bản desktop.
- **Việc đã có từ trước pilot:** vì file nằm trên `origin/main`, nhiều khả năng ketduyen.me đang phục vụ nó cho 3 mẫu kể trên (tôi chưa kiểm trang thật). Tôi không sửa gì ở 3 mẫu đó.

Cách gỡ chặn: có giấy phép webfont hợp lệ (hỏi Monotype hoặc tác giả bản SFU), hoặc bạn chọn font khác. Tôi không tự thay.

**EB Garamond:** dùng được theo OFL 1.1.

## Đã làm

| File | Thay đổi |
|---|---|
| `kit/SplitEnvelopeIntro.tsx` (mới) | component phong bì; CSS và công thức đường cong chuyển từ bản gốc |
| `kit/Motion.tsx` | thêm trường `envelope` và gắn component |
| 2 file mẫu | mỗi file 1 dòng cấu hình |
| `public/templates/assets/opening/envelope/` | `navy.webp`, `ivory.webp` |

Con dấu dùng lại `door/seal-10.png`. `DoorIntro.tsx` không đổi. So với checkpoint mới `phase6-before-split`, file cũ duy nhất khác ngoài 2 mẫu pilot là `Motion.tsx`.

## Kiểm thử

### So từng khung với bản gốc dựng lại

Dựng lại `01-closed.html` gốc (bỏ script, dùng CSS, giấy, con dấu đã thu thập), dừng hoạt ảnh ở 9 thời điểm: 0, 250, 500, 750, 1000, 1250, 1500, 1750, 1950 ms. Làm y hệt trên KetDuyen. Nội dung thiệp phía sau được ẩn.

| Cỡ | Điểm ảnh lệch, 9 khung, cả 2 mẫu |
|---|---|
| 390 (@3x) | 0% |
| 430 | 0%, trừ khung đóng của BlueSerenity 0,107% |
| 1280 | 0%, trừ khung đóng của BlueSerenity 0,041% |

- Đường cong nắp, thân và `viewBox` trùng từng ký tự; vị trí chữ, con dấu lệch 0px; thứ tự lớp giống nhau.
- Danh sách hoạt ảnh trùng nhau (thời lượng, trễ, easing).
- Ở 430 và 1280 không có DOM gốc: hình học bản gốc được tính bằng **chính hàm lấy từ bundle gốc**. Đây là bản suy ra, không phải quan sát trên máy thật.
- Ảnh chụp gốc `01-closed.png` so với KetDuyen: BlueSerenity 1,58%, ThoTinh2 0,04%. Bản dựng lại cũng lệch đúng chừng đó; khác biệt nằm ở pha của hai hiệu ứng lặp (dấu niêm đập, dòng gợi ý thở).

![Màn đóng 390px: gốc, KetDuyen, gốc, KetDuyen](zenlove-split-report/man-dong-390.png)

BlueSerenity và ThoTinh2 ở 390px (0, 500, 1000, 1500 ms; mỗi cặp là gốc rồi KetDuyen):

![BlueSerenity 390](zenlove-split-report/khung-BlueSerenityThanhAmHanhPhuc-390.jpg)
![ThoTinh2 390](zenlove-split-report/khung-ThoTinh2-390.jpg)

Ở 1280px: [BlueSerenity](zenlove-split-report/khung-BlueSerenityThanhAmHanhPhuc-1280.jpg), [ThoTinh2](zenlove-split-report/khung-ThoTinh2-1280.jpg).

### So với video quay trang gốc

Đây là đối chiếu với chuyển động thật của bản gốc (390px). Thời lượng cố định 2000 ms, chỉ dò thời điểm bắt đầu. Vùng nền xanh lá là chỗ phong bì đã trượt đi, không tính.

| Mẫu | 0 | 200 | 400 | 600 | 800 | 1000 | 1200 ms |
|---|---:|---:|---:|---:|---:|---:|---:|
| BlueSerenity | 0,48% | 3,34% | 5,37% | 4,88% | 5,47% | 4,84% | 0,58% |
| ThoTinh2 | 0,01% | 2,89% | 4,35% | 3,59% | 3,59% | 3,98% | 0,80% |

Vị trí nắp và thân bám theo video. Phần lệch giữa chừng phù hợp với bước khung 40 ms và nén video. Sau 1260 ms không so được vì phong bì mờ vào nội dung thiệp.

![Video BlueSerenity](zenlove-split-report/video-BlueSerenityThanhAmHanhPhuc.jpg)
![Video ThoTinh2](zenlove-split-report/video-ThoTinh2.jpg)

### Hành vi

| Kiểm tra | Kết quả |
|---|---|
| Gỡ phong bì sau khi chạm | 2006–2030 ms (bản gốc đo 2073 ms ở BlueSerenity) |
| Khoá cuộn, `inert` | bật khi đóng, gỡ sau khi mở |
| Hiệu ứng cuộn sau khi mở; tràn ngang | chạy hết; không tràn |
| Font, giấy, con dấu | tải đủ, không lỗi asset |
| Enter, Space | mở được |
| Giảm chuyển động | không có phong bì |
| Đổi cỡ 390 → 1280 khi đang đóng | hình vẽ lại đúng cỡ |
| Trang sửa 390/430/1280 | không có phong bì; 69 và 80 vùng `data-edit` |
| Trang xem trước | không có phong bì |
| Trang khách (430) | hiện tên đôi của thiệp, khách là "Quý Khách" |

### Regression

| Kiểm tra | Kết quả |
|---|---|
| 14 mẫu Door | 14/14 đạt, lớp cửa lệch 0% |
| ChungDoi, production, 103 mẫu × 430/1280 | 206/206 |
| Trang sửa 103 mẫu ChungDoi và 2 mẫu pilot | không hiệu ứng mở, còn `data-edit` |
| 156 mẫu ZenLove chưa có hiệu ứng mở | không mẫu nào hiện cửa hay phong bì |
| `tsc --noEmit`, `next build` | đạt |

Lượt Door đầu, ButterflyLove báo thiếu 1 hoạt ảnh ở 390px (lấy mẫu lúc máy đang tải, giống hiện tượng ở đợt trước). Chạy lại riêng: đạt.

**Bản production:** pilot được chạy lại cho `templateDemo` ở cả 3 cỡ, kết quả giống bản dev. Ở bản production cục bộ, `/api/auth/restore` trả 404 (cả ở mẫu không có phong bì) do máy thử không chuyển tiếp `/api`; vì vậy trang khách, sửa, xem trước chỉ được kiểm trên bản dev với API giả.

## Nhạc

| Mẫu | Nhạc gốc | KetDuyen hiện phát |
|---|---|---|
| BlueSerenity | `ordinary-….m4a` | nhạc của thiệp, mặc định `sound.mp3` |
| ThoTinh2 | `young-and-beautiful-….m4a` | như trên |

**Yêu cầu giữ nhạc từng mẫu chưa được đáp ứng.** Theo tên file, đây là bản thu thương mại, nên tôi áp cùng nguyên tắc như font: không chép vào repo khi chưa có giấy phép. Nếu bạn có quyền dùng, việc gắn nhạc chỉ là thêm đường dẫn cho từng mẫu.

Thời điểm phát: gốc phát khi mở xong (khoảng 2017 ms); KetDuyen phát ngay khi chạm (28–55 ms), giữ chính sách đã chốt ở đợt Door.

## Khác biệt còn lại

| Điểm | Gốc | KetDuyen |
|---|---|---|
| Giảm chuyển động | phong bì mờ đi trong 0,3 s | không có phong bì |
| Phần sau phong bì khi đóng | không khoá focus | `inert` |
| Tên khách mời | lấy theo khách | luôn "Quý Khách" (thiệp KetDuyen chưa có trường này) |
| Tên đôi | cố định theo cấu hình mẫu | theo thiệp; bản demo dùng tên gốc |

## Chưa kiểm

- Safari, Firefox, điện thoại thật; độ mượt trên máy yếu.
- Desktop gốc (chỉ có bản dựng từ công thức).
- Tên đôi rất dài (hàm co chữ đã chuyển sang nhưng chưa thử riêng).
- Bấm sửa rồi lưu trên trang sửa; backend thật.

## Chờ bạn quyết

1. Font Edwardian: mua/xin giấy phép, hay chọn font thay; và có xử lý 3 mẫu đang dùng sẵn hay không.
2. Nhạc từng mẫu: bạn có quyền dùng các bản thu này không.
3. Có mở rộng sang 5 mẫu còn lại không.

Script kiểm thử: `D:\vows-recovery\tools\se-*.cjs`. Số liệu và khung hình: `D:\vows-recovery\compare\se-pilot\`.
