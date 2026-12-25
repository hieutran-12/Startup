# KetDuyen · Sinh Nhật · Hệ thiết kế

Mọi giá trị dưới đây lấy từ mã prototype trong `frontend/app/design-lab/`. Token nằm trong lớp `.lab` nên không lan sang sản phẩm thật.

## 1. Màu

### Nền tảng chung (`_ui/base.module.css`)

| Biến | Giá trị | Dùng cho |
|---|---|---|
| `--plum` / `--plum2` | `#2a0f24` / `#3d1734` | Nền Phòng Tiệc |
| `--cream` | `#f7efe3` | Chữ trên nền mận |
| `--tomato` | `#e8482f` | Mảng màu, chữ lớn, hình |
| `--tomatoDeep` | `#cc3a22` | Nút có chữ trắng (5,0:1) |
| `--butter` | `#f6c453` | Nhấn, viền focus |
| `--cobalt` | `#2747c9` | Cảnh vé mời |
| `--apricot` / `--milk` | `#f6e3d6` / `#fff8f1` | Nền Tiệm Quà |
| `--berry` | `#a8324f` | Nút và nhấn bên thiệp chúc |
| `--cocoa` | `#4a1826` | Chữ trên nền mơ |

### Theo phong cách (`_ui/themes.ts`) và độ tương phản đo được

| Phong cách | Nền | Chữ | Nhấn | Chữ/nền | Nhấn/nền | Chữ trên nút |
|---|---|---|---|---:|---:|---:|
| pastel | `#f1ebfb` | `#4b3566` | `#b8477a` | 9,0 | 4,3 | 5,0 |
| romantic | `#2c0912` | `#f6e4d6` | `#d08a5a` | 14,7 | 6,5 | 6,5 |
| luxury | `#07231c` | `#f4ecd8` | `#c9a45c` | 14,1 | 7,1 | 7,1 |
| kawaii | `#fff0c9` | `#5a2c2c` | `#d8432f` | 10,1 | 3,9 | 4,4 |
| fantasy | `#171a4a` | `#f7f0ff` | `#ffd98c` | 14,7 | 12,1 | 12,1 |
| minimal | `#ece7df` | `#171614` | `#1f3fd0` | 14,7 | 6,4 | 7,8 |
| playful | `#1c3fd1` | `#fffaf0` | `#f6c453` | 7,5 | 4,8 | 7,6 |

**Quy tắc:** màu nhấn của pastel và kawaii dưới 4,5:1 nên chỉ dùng cho chữ lớn (từ 24px, hoặc 18,7px đậm). Nút kawaii (4,4:1) cần làm đậm thêm trước khi đưa vào sản phẩm.

Bảng màu moodboard năm ô của từng phong cách nằm trong `data.ts` (`moods`).

## 2. Chữ

Tất cả lấy qua `next/font/google`, giấy phép OFL, có bộ tiếng Việt (đã kiểm tra).

| Biến | Phông | Vai trò |
|---|---|---|
| `--fPoster` | Bricolage Grotesque (trục wdth, opsz) | Tiêu đề áp phích, số tuổi |
| `--fSerif` | Fraunces (nghiêng, trục SOFT) | Lời dẫn, tiêu đề thiệp chúc |
| `--fHand` | Mali | Thư tay, ghi chú, Kawaii |
| `--fScript` | Great Vibes | Tên người nhận, chữ ký |
| `--fRound` | Baloo 2 | Cute Pastel |
| `--fLux` | Prata | Luxury |
| `--fFantasy` | Yeseva One | Dreamy Fantasy |
| `--cdFontBody` | phông thân bài sẵn có của app | Giao diện |

- Cỡ chữ lớn dùng `clamp()` và đơn vị theo khung chứa (`cqw`, `cqh`) để thiệp co đúng trong mọi khung.
- Số tuổi là yếu tố đồ họa chính, không được để hình che.
- Không dùng quá hai phông trang trí trên một màn.

## 3. Khoảng cách và lưới

- Khung chứa: `min(1280px, 100% - 40px)`; điện thoại lề 16px.
- Vùng bấm tối thiểu 44px; nút chính cao 50px.
- Mốc ngắt: 960px, 860px (trình sửa, thư viện hiệu ứng), 760px, 560px.
- Bo góc: thiệp 4–12px, bảng 12px, nút viên thuốc. Không đỉnh vòm.
- Viền focus: 3px `--butter`, lệch 3px.

## 4. Thành phần

| Thành phần | Ghi chú |
|---|---|
| `Bar` | Thanh chuyển màn của riêng prototype, không đưa vào sản phẩm |
| `.button`, `.quiet`, `.berry` | Nút chính, nút viền, biến thể thiệp chúc |
| `.chip` | Bộ lọc, dùng `aria-pressed` |
| `.toggle` | Đang sửa / Điện thoại / Máy tính |
| `Device` | Khung thiết bị nhúng trang người nhận |
| `Poster` | Bảy bố cục thiệp mời và tám bìa thiệp chúc, dùng chung cho thư viện, xem trước, trình sửa |
| `FxStage` | Sân khấu chạy một hiệu ứng, co theo khung chứa |

## 5. Hình ảnh

- **Ảnh nền phong cách:** dọc 2:3, chừa sẵn vùng trống cho chữ.
- **Vật cắt rời (PNG trong suốt):** cùng chất đồ chơi 3D bóng, ánh sáng từ trên trái.
- **Ảnh kỷ niệm mẫu:** tranh minh họa, người không rõ mặt.
- Định dạng webp; tổng khoảng 1,9 MB cho 40 tệp.
- Chữ không nướng vào ảnh: mọi chữ là chữ thật để sửa được.
- Nguồn và giấy phép: xem [BIRTHDAY_ASSET_INVENTORY.md](BIRTHDAY_ASSET_INVENTORY.md).

## 6. Chuyển động

| Loại | Đường cong | Thời lượng |
|---|---|---|
| Vào trang, hiện khi cuộn | `cubic-bezier(.2,.8,.2,1)` | 0,55–0,9s, lệch 80ms mỗi phần tử |
| Nút, vật nảy | `cubic-bezier(.34,1.56,.64,1)` | 0,35–0,6s |
| Phong thư, nắp hộp | `cubic-bezier(.5,0,.2,1)` và họ ease-out | 0,8–1s |

Mỗi phong cách có đường cong riêng ghi trong `moods[].easing`.

- `prefers-reduced-motion`: tắt hiện dần, lắc, trôi; cả 14 hiệu ứng vẫn đi được từ đầu đến cuối (đã chạy thử).
- Không dùng `animation-fill-mode: both` cho khối bọc trang: nó giữ `transform` và làm hỏng `position: fixed` bên trong.
- Thao tác kéo có cách chạm thay thế ở vé mời ("Mình sẽ đến") và thiệp pop-up (thanh trượt). Cần rà lại các thao tác còn lại.
