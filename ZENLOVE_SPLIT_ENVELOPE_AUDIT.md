# ZenLove Split-envelope — audit 7 mẫu

Ngày: 2026-12-22 · Nhánh `pilot/chungdoi-opening` · Chỉ đọc dữ liệu đã thu thập trong `D:\vows-recovery\`, **không crawl lại, không sửa code, chưa commit hay deploy.**

## Kết luận

- Cả 7 mẫu dùng **chung một component và một khối CSS**. Khác nhau chỉ ở màu/giấy, tên, dòng gợi ý chạm và nhạc.
- **Cần component riêng** (`SplitEnvelopeIntro.tsx`). Cơ chế khác hẳn Door: giấy vẽ bằng SVG theo kích thước màn, có chữ và lời mời động. Vỏ bên ngoài của Door (khoá cuộn, `inert`, giai đoạn mở, tắt ở chế độ sửa) dùng lại được.
- Độ phức tạp: **trung bình**. Một component dùng cho cả 7 mẫu, mỗi mẫu 1 dòng cấu hình.
- Đề xuất pilot: **BlueSerenityThanhAmHanhPhuc** và **ThoTinh2**.

## Danh sách và cấu hình

| Mẫu KetDuyen | Giấy | Nền / chữ | Tên mặc định | Gợi ý chạm | Nhạc gốc |
|---|---|---|---|---|---|
| BlueSerenityThanhAmHanhPhuc | navy | `#1b2438` / `#e9dcc0` | Bảo Long & Quỳnh My | có | ordinary |
| VelvetNoirVeDepQuyPhai | burgundy | `#3f0d10` / `#ecdeca` | Công Thiện & Kim Hoa | có | ordinary |
| ThoTinh2 | ivory | `#efe7d8` / `#6b4a2b` | Yến & Khôi | không | young-and-beautiful |
| LoiHenUoc | burgundy | `#3f0d10` / `#ecdeca` | Minh Giang & Kim Huệ | không | ordinary |
| ThiepHong2 | burgundy | như trên | để trống → "Chú rể & Cô dâu" | không | take-me-to-your-heart |
| BurgundyElegance | burgundy | như trên | Bá Anh & Hải Hiền | không | van-vat-nhu-muon-ta-ben-nhau |
| VuiCuoi | ivory | `#efe7d8` / `#6b4a2b` | Đăng Khoa & Ngọc Diệp | không | goi-con-tim-lam-qua |

Giống nhau ở cả 7: dấu niêm `seal-10`, 2 giây, dòng đầu "A LOVE LETTER FROM", "Trân trọng kính mời", "Quý Khách", font tên `EdwardianScriptRegular`, font chữ `Ebgaramond Regular`. Cả 7 mẫu hiện chỉ có `reveal: 'fx'` trong KetDuyen.

![Màn đóng của 7 mẫu, từ trái: theo thứ tự bảng trên](zenlove-split-report/bia-dong-7-mau.png)

## Cơ chế

Nguồn: chunk `62250` (component), module `76900` (cấu hình, hình học, thời lượng) trong chunk `28338`, CSS `6e129e738f2cdbea.css`.

### Các lớp, từ dưới lên

1. `.se-pocket` — thân phong bì (SVG: nền màu, ảnh giấy, cắt theo đường cong), chứa lời mời, tên khách, gợi ý chạm.
2. `.se-flap` — nắp phía trên (SVG: bóng mờ, giấy, đường chỉ khâu, viền sáng và tối), chứa "A LOVE LETTER FROM" và tên đôi.
3. `.se-seal-wrap` — dấu niêm ở đỉnh nắp, đi theo nắp.

Đường cong nắp tính từ rộng và cao của màn: mép ngang ở 42% chiều cao, đỉnh lõm xuống thêm `min(8% cao, 22% rộng)`. Dấu niêm rộng 26% màn, giới hạn 80–120px.

### Trước khi chạm

| Phần | Hiệu ứng |
|---|---|
| Chữ trên nắp, lời mời, gợi ý | `se-rise-in` 0,9 s ease-out, trễ 0,3 / 0,45 / 0,6 s |
| Dấu niêm | `se-seal-pulse` 0,67 s lặp |
| Gợi ý chạm | `se-hint-breathe` 1,8 s lặp, từ 1,5 s |

### Khi mở (chạm bất kỳ đâu, hoặc Enter/Space)

| Phần | Thay đổi | Thời lượng | Trễ | Easing |
|---|---|---:|---:|---|
| Nắp | trượt lên `đỉnh + 30% cao` (675px ở 390×844) | 2000 | 0 | `cubic-bezier(.65,0,.35,1)` |
| Thân | trượt xuống 55% cao (464px) | 2000 | 0 | như trên |
| Lời mời, gợi ý | mờ dần | 1000 | 0 | ease |
| Bóng mép nắp | `se-shadow-pulse`, đỉnh ở 27% | 960 | 0 | ease-in-out |
| Toàn màn | mờ dần, nền thành trong suốt | 740 | 1260 | ease |

Nhanh hay chậm đều theo `splitDuration`: bóng 48%, bắt đầu mờ 63%, lời mời 50%.

**Sau khi mở:** component gọi `onFinish` ở 2000 ms (dự phòng +800) và bị gỡ khỏi DOM. Không mẫu nào còn root trong `02-opened.html`.

**Âm thanh:** không có tiếng mở riêng. Nhạc nền phát khi mở xong (đo ở BlueSerenity: 2017 ms).

Hai chế độ khác có trong mã nhưng 7 mẫu không dùng: `openMode: 'auto'` và biến thể giấy "hồng đất".

### Độ tin cậy của số đo

| Số liệu | Nguồn | Phạm vi |
|---|---|---|
| Thời lượng, easing, độ dịch | CSS và DOM đã lưu | cả 7 |
| Đo lúc chạy | `opening-timing.json` | chỉ BlueSerenity |
| Video | dò vị trí mép thân theo khung, khớp đường cong | cả 7: 2,06–2,22 s |

Video cho kết quả dài hơn CSS 3–11%. Đây là ước lượng thô hơn so với Door (phần mờ dần che đoạn cuối), nên lấy 2000 ms theo CSS và số đo lúc chạy. Pilot nên so lại từng khung hình.

## Asset

| Asset | Dung lượng | Trong KetDuyen |
|---|---:|---|
| `split-envelope-burgundy/paper.webp` | 238 KB | chưa (4 mẫu) |
| `split-envelope-navy/paper.webp` | 279 KB | chưa (1 mẫu) |
| `split-envelope-ivory/paper.webp` | 87 KB | chưa (2 mẫu) |
| `door-seals/seal-10.png` | 68 KB | **đã có** từ Door |
| `ebgaramond-regular.woff2` | 128 KB | cần chép hoặc kiểm bản đang có |
| `edwardianscriptregular.woff2` | 19 KB | cần chép hoặc kiểm bản đang có |

Mọi file đã có trong `capture\files\`. Một số CSS mẫu khác và `opening.css` có nhắc tới hai họ font này; tôi chưa kiểm đó có phải cùng file hay không. Thử dựng hai font gốc với đủ bộ dấu tiếng Việt: không thiếu ký tự nào.

## So với kiến trúc KetDuyen

| Phần | Hiện có | Dùng cho phong bì |
|---|---|---|
| `Motion.tsx` | trường `door`, tắt khi giảm chuyển động | thêm trường `envelope` cạnh `door`; truyền `data` như `SealIntro` |
| `TemplateView` | không gắn `MotionLayer` khi `edit` hoặc không bật motion | giữ nguyên, không cần sửa |
| `DoorIntro` | idle → opening → done, khoá cuộn, `inert`, timer dự phòng | làm theo cùng mẫu; **không sửa file này** (chấp nhận lặp khoảng 15 dòng để khỏi phải kiểm lại 14 mẫu) |
| `DoorIntro` DOM/CSS | hai cánh `div`, `transition` | không dùng được |
| `Music.tsx` | phát ở lần chạm đầu | giữ nguyên chính sách |
| `TemplateData` | có tên cô dâu chú rể, không có tên khách | tên đôi lấy từ thiệp; khách hiện "Quý Khách" |

Phần chuyển từ bản gốc: hàm tính đường cong, hàm tính mốc thời gian (đều là hàm thuần, ngắn), hàm co chữ cho vừa dòng, CSS `se-*` đặt trong component. Kích thước phải đo theo cửa sổ của **iframe**, không phải trang ngoài.

Khác biệt giữ như Door: nhạc phát ngay khi chạm (gốc: sau khoảng 2 s); người bật giảm chuyển động không thấy phong bì (gốc: mờ 0,3 s).

## Rủi ro

| Rủi ro | Mức | Cách xử lý ở pilot |
|---|---|---|
| `url(#…)` của SVG trong iframe `srcDoc` có thể không tìm thấy (clip, blur) | trung bình | kiểm đầu tiên trên Chrome và Firefox; `useId` để mã không trùng |
| SVG có ảnh và làm mờ Gaussian đang trượt có thể giật trên máy yếu | trung bình | đo khung hình; thử máy thật |
| Ảnh giấy chưa tải thì chỉ thấy màu nền | thấp | tải trước như bản gốc |
| Tên dài bị co hoặc cắt | thấp | giữ hàm co chữ, thử tên dài |
| Desktop: chỉ có bản quay mobile | trung bình | dựng lại HTML gốc ở 1280px theo công thức, ghi rõ là suy ra |
| Safari, điện thoại thật | chưa kiểm được ở đây | nhờ thử tay |
| Edwardian Script là font thương mại; đăng lên ketduyen.me có thể cần giấy phép | quyết định của bạn | giữ font gốc hoặc thay bằng font script miễn phí (sẽ lệch bản gốc) |

## Kế hoạch pilot

**Mẫu:**
- **BlueSerenityThanhAmHanhPhuc:** mẫu duy nhất có số đo lúc chạy, có gợi ý chạm, giấy tối và ảnh nặng nhất.
- **ThoTinh2:** giấy sáng, không gợi ý chạm. Kiểm độ tương phản của bóng và chỉ khâu.

**Các bước:**
1. Checkpoint mới (giữ nguyên checkpoint ChungDoi và Door).
2. Chép 3–5 asset vào `public/templates/assets/opening/envelope/`, không ghi đè file nào.
3. Viết `kit/SplitEnvelopeIntro.tsx`; thêm trường `envelope` trong `Motion.tsx`; thêm 1 dòng ở 2 mẫu.
4. Kiểm 390/430/1280: so từng khung 0/25/50/75% với HTML gốc, thời lượng, nhạc, bàn phím, giảm chuyển động, trang sửa và xem trước.
5. Regression: 14 mẫu Door và 103 mẫu ChungDoi, `tsc`, `next build`.
6. Báo cáo, chờ duyệt rồi mới làm 5 mẫu còn lại.

Không chạy `gen.mjs`, `install.mjs`.

## Cần bạn quyết

1. Duyệt 2 mẫu pilot trên.
2. Font tên: giữ Edwardian Script gốc (mặc định của kế hoạch) hay thay.
