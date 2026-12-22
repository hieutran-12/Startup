# ZenLove Door Opening — báo cáo pilot

Ngày: 2026-12-22 · Nhánh `pilot/chungdoi-opening` · **Chưa commit, push, merge, deploy.**

## Kết luận

Pilot đạt trên 2 mẫu. Mở rộng được lên 14 mẫu Door, vì cả 14 dùng chung một component gốc và chỉ khác màu, hoạ tiết, con dấu, thời lượng. Cần bạn duyệt trước.

## Mẫu đã thử

| Mẫu | Màu | Hoạ tiết | Con dấu | Thời lượng | Bằng chứng thời lượng |
|---|---|---|---|---:|---|
| RoseAmourSacHongTinhYeu | #ac4558 | light-linen | seal-10 | 2000 ms | đo runtime trên trang gốc (`opening-timing.json`) |
| GreenLove | #4c794b | light-linen | seal-12 | 3000 ms | `--door-duration` trong HTML gốc đã lưu, chưa đo runtime |

## Cơ chế

1. Hai cánh, mỗi cánh nửa màn hình (cánh trái rộng thêm 1px), nền màu kèm hoạ tiết lặp. Con dấu 110px gắn trên cánh phải. Nút "Mở thiệp" sát đáy.
2. Chạm nút: thêm class `open`. Hai cánh trượt `±(100% + 55px)`, `ease-in-out`; con dấu co còn 0.95 và đi cùng cánh phải; nút mờ trong 400 ms, `ease`.
3. Cánh phải chạy xong (`transitionend`, dự phòng thời lượng + 400 ms) thì gỡ màn mở.

CSS lấy từ khối styled-jsx của trang gốc, bỏ tiền tố trình duyệt và gói dưới `.door-opening-root`.

## Kiến trúc đã chọn

| Phương án | Đánh giá |
|---|---|
| `SealIntro` trong `Motion.tsx` | Riêng cho kiểu invitation-card (hạt, rồng, theme). Không dùng lại được cho Door |
| Opening Engine của ChungDoi | Máy trạng thái 500/1300 ms, bìa thẻ, hạt, tự cuộn, cấu hình sinh tự động. Khác cơ chế Door |
| **Component `DoorIntro` cắm vào `MotionLayer`** | Đã chọn. Dùng lại cổng có sẵn (tắt khi sửa thiệp, khung thu nhỏ, giảm chuyển động) và `vowsIntroLock` |

## File thay đổi

| File | Thay đổi |
|---|---|
| `frontend/app/templates/kit/DoorIntro.tsx` | mới |
| `frontend/app/templates/kit/Motion.tsx` | thêm import, trường `door`, 2 dòng render (file này đang có sẵn thay đổi ChungDoi chưa commit) |
| `frontend/app/templates/designs/RoseAmourSacHongTinhYeu.tsx` | 1 dòng `export const motion` |
| `frontend/app/templates/designs/GreenLove.tsx` | 1 dòng `export const motion` |
| `frontend/public/templates/assets/opening/door/` | mới: `light-linen.png`, `seal-10.png`, `seal-12.png`, `vip-brisca.woff2` (chép từ dữ liệu đã thu thập) |

## So sánh với nguồn

| Hạng mục | Kết quả |
|---|---|
| Ảnh trạng thái đóng 390×844 @3x so với `01-closed.png` | lệch 0,001% (Rose) và 0,005% (GreenLove) số điểm ảnh, đã ẩn nút nhạc và chỉ báo của Next |
| Thuộc tính, thời lượng, easing | khớp số đo gốc của Rose: 2000 ms `ease-in-out`, nút 400 ms `ease`, cùng giá trị transform |
| Thời điểm gỡ màn mở | 2018–2037 ms (gốc khoảng 2073 ms); GreenLove 3021–3034 ms |
| Video gốc (Rose) | trình tự khớp khi so bằng mắt: hai cánh tách, dấu đi theo cánh phải, thiệp lộ ra |

**Khác gốc, có chủ ý:**
- Nhạc bật ngay khi chạm (hành vi sẵn có của KetDuyen). Gốc bật lúc cửa mở xong (khoảng 2040 ms). Giữ vậy để không sửa `Music.tsx` và tránh bị trình duyệt chặn phát trễ.
- Bật "giảm chuyển động" thì bỏ màn mở (theo quy ước dự án). Gốc vẫn chạy, rút còn 0,6 s.
- Phần thiệp phía sau bị khoá phím Tab (`inert`) cho tới khi mở. Gốc không có.

## Kiểm thử

Chạy trên dev server với API giả cục bộ. Kịch bản: `D:\vows-recovery\tools\door-pilot-test.cjs`; ảnh và `result.json`: `D:\vows-recovery\compare\door-pilot\`.

| Kiểm tra | Kết quả |
|---|---|
| `templateDemo` và trang khách ở 390, 430, 1280 px | đạt: hiện, mở, gỡ, mở khoá cuộn, hiệu ứng cuộn chạy hết, không tràn ngang, không lỗi console |
| Bàn phím (Tab, Enter) | đạt |
| Trang sửa thiệp và xem trước ở 430, 1280 px | không có màn mở; vùng `data-edit` còn nguyên (45 và 60). Chưa thử bấm sửa rồi lưu |
| Giảm chuyển động | không có màn mở |
| Mẫu ZenLove khác (HenUoc, ThoTinh2) | không có màn mở |
| ChungDoi: BohoFloralGreen, DoubleDragonRed, ChibiRed, MahalGold, JasmineGreen, PorcelainBlue | bìa hiện, mở được, không lỗi. Chưa chạy lại cả 103 mẫu |
| Đối chiếu SHA-256 với checkpoint (mã mẫu, CSS, thay đổi chưa commit) | chỉ `Motion.tsx` và 2 file mẫu pilot khác đi |
| `tsc --noEmit` | đạt |
| `next build` (biến môi trường giả) | đạt |
| ESLint | không chạy được: dự án thiếu file cấu hình dạng mới |

Chưa thử: Safari, điện thoại thật. Không có bản gốc ở cỡ 1280px để đối chiếu.

## Checkpoint

`D:\vows-recovery\checkpoints\phase6-before-door\`: bản sao mọi file đã sửa hoặc chưa theo dõi trước pilot (`files\`), `tracked.patch`, `status.txt`, SHA-256. Muốn commit riêng ChungDoi thì lấy `Motion.tsx` từ bản sao này (chưa chứa dòng Door).

## Mở rộng lên 14 mẫu

12 mẫu còn lại: ButterflyLove, CrimsonElegance, DauSon, DauSonHanhPhuc, HenUoc, OliveEvermore, OliveRomance, RoseLove, RubyElegance, SenNgayHy, SonDuyen, ThiepThuTinhDoiTa.

Giống nhau ở cả 14: kiểu màu, mở bằng nút, nút sát đáy, màu nút, font, chữ, bóng mép.

Khác nhau:
- Hoạ tiết: light-linen 8, **dots 5**, **dark-linen 1**.
- Con dấu: seal-10 8; seal-05, 07, 08, 12, 20, 29 mỗi loại 1.
- Thời lượng: 2 s 4, 2,5 s 5, 3 s 4, 3,5 s 1.

Việc cần làm: chép thêm `door-texture.png` (dots), `dark-linen.png`, 5 con dấu (đều đã có trong `capture\files`); mở rộng kiểu `Door`; thêm 1 dòng cấu hình cho 12 mẫu.

Lưu ý: `gen.mjs` / `install.mjs` sinh lại file mẫu sẽ ghi đè dòng `door`. Nếu còn dùng hai script này thì phải đưa cấu hình Door vào đó.
