# KETDUYEN_TEMPLATE_AUDIT — Kiểm kê, phân loại nguồn và điều tra hiệu ứng

Ngày lập: 2026-12-21 · Nhánh: `recover-motion` (commit `ccbbff5`, đã nằm trong `origin/main` qua merge PR #1, commit `1c9ccd5`)
Phạm vi: **chỉ đọc và phân tích**. Không sửa code, không đổi asset, không chạm website, không chạm backend. File duy nhất được tạo là báo cáo này.

Quy ước độ tin cậy:
- **[CHẮC]** có dấu vết trực tiếp trong file (metadata, mã, lịch sử Git, dữ liệu thu thập).
- **[GIÁN TIẾP]** các dấu hiệu khớp nhau nhưng không có thông tin ghi thẳng nguồn.
- **[CHƯA BIẾT]** thiếu bằng chứng; không suy đoán.

---

## 0. Kết luận chính (đọc phần này trước)

1. **Hệ thống có 625 mục, gồm 275 thiệp cưới + 350 thiệp dịp khác.** 275 thiệp cưới = **103 + 172**, hai bộ tách bạch hoàn toàn: không dùng chung asset nào, CSS và cấu trúc DOM khác hẳn nhau. [CHẮC]
2. **103 mẫu là ChungDoi.** Cả 103 ảnh preview và 24 asset (dùng trong 18 mẫu) mang metadata XMP `ChungDoi (chungdoi.com)`; cả 103 cùng dấu vân tay kỹ thuật Tailwind v4 + daisyUI; cả 103 xuất hiện trong commit đầu tiên của VAK42. [CHẮC cho nguồn ảnh; GIÁN TIẾP cho phần mã DOM, xem mục 3.1]
3. **172 mẫu còn lại truy được về ZenLove (zenlove.me), không có chữ "CineLove" nào ở bất cứ đâu.** Khoá mẫu khớp 172/172 với slug trang đã thu thập từ zenlove.me; trang gốc ghi `og:site_name = ZenLove`. Tôi không tự gán ZenLove = CineLove. **Cần bạn xác nhận** (mục 8, câu hỏi 1). [CHẮC cho ZenLove; CHƯA BIẾT cho "CineLove"]
4. **350 thiệp dịp khác (sinh nhật, Noel, Valentine, Tết...) là thiệp viết bằng mã React**, không có dấu vết sao chép từ bên ngoài. Phù hợp với nhóm "tự thiết kế" nhưng repo không ghi tác giả. [GIÁN TIẾP]
5. **Không có template cưới nào "chưa xác định nguồn"** theo các bằng chứng ở mục 3. Có một số điểm chưa chắc, liệt kê ở mục 3.5.
6. **Hiệu ứng ChungDoi chưa khôi phục, và dữ liệu hiện có không đủ để khôi phục.** Trong 103 file TSX ChungDoi không còn dòng nào của màn mở thiệp (không phong bì, dấu sáp, lớp phủ toàn màn hình, nút "mở"). Chỉ có 13 `@keyframes` trong 103 CSS, 0 thư viện animation, 0 JS. Phải **capture bổ sung từ chungdoi.com** (mục 6).
7. **Phát hiện ngược với giả định ban đầu:** 6 mẫu ChungDoi đang có màn mở/hiệu ứng, nhưng hiệu ứng đó được dựng theo trang ZenLove tương tự (đối chiếu bằng mắt), không phải từ chungdoi.com. Trong khi đó, **51 trong 172 mẫu ZenLove có màn mở trên trang gốc nhưng chưa được khôi phục** (hiện chỉ có hiệu ứng cuộn `reveal:'fx'`). Dữ liệu thu thập cho nhóm này đã nằm trong `D:\vows-recovery`.
8. **Tên "ChungDoi" và "CineLove" chưa hề được ghi ở bất cứ chỗ nào trong catalog, backend hay metadata mẫu.** Hiện chưa có trường `source` nào, nên mọi phân loại trong báo cáo này đều là suy luận từ bằng chứng ngoài, và nên được ghi lại thành một file manifest riêng (mục 7.1).

---

## 1. Kiểm kê hệ thống

### 1.1 Tổng số template

| Nhóm | Số lượng | Vị trí mã | Ghi chú |
|---|---:|---|---|
| Thiệp cưới | **275** | `frontend/app/templates/designs/<Khoá>.tsx` | `catalog.json` có 275 mục `product:"wedding"`, `Registry.ts` có 275 khoá, thư mục có 275 file. Ba nơi khớp tuyệt đối. |
| Thiệp sinh nhật | 50 | `frontend/app/templates/cards/designs/` | |
| Thiệp Noel | 50 | nt | |
| Thiệp 8/3 | 50 | nt | `womensDay` |
| Thiệp 20/10 | 50 | nt | `vietnameseWomensDay` |
| Thiệp Valentine | 50 | nt | |
| Thiệp ngày Nhà giáo | 50 | nt | `teachersDay` |
| Thiệp Tết | 50 | nt | `lunarNewYear` |
| **Tổng catalog** | **625** | `frontend/app/templates/catalog.json` | Backend có `backend/app/modules/templates/catalog.json` (chỉ liệt kê khoá theo sản phẩm). |

Phạm vi phân loại nguồn của báo cáo này là 275 thiệp cưới. 350 thiệp còn lại chỉ phân loại sơ bộ ở mục 3.3.

### 1.2 Nơi lưu dữ liệu

| Loại | Đường dẫn | Số lượng / dung lượng |
|---|---|---|
| Mã mẫu cưới | `frontend/app/templates/designs/*.tsx` | 275 file, mỗi file export `meta` + `Design({x})`, 103 file ChungDoi ≈ 4,9 MB, 172 file ZenLove ≈ 5,8 MB |
| CSS riêng từng mẫu | `frontend/public/templates/styles/<Khoá>.css` | 275 file cưới (+ CSS thẻ dịp khác, + `CardBase.css`, `motion.css`). ChungDoi ≈ 6,5 MB, ZenLove ≈ 13,5 MB |
| Asset (ảnh nền, trang trí, font) | `frontend/public/templates/assets/` | 4.658 file, tên là hash 20 ký tự. Mẫu ChungDoi tham chiếu 1.124 file (~106 MB), ZenLove 1.757 file (~72 MB). Thư mục con `opening/` chứa asset màn mở của 6 mẫu |
| Ảnh mẫu (ảnh cưới minh hoạ) | `frontend/public/templates/photos/` | 2.257 file, tên là SHA-256 64 ký tự. ChungDoi 414 (~53 MB), ZenLove 1.843 (~120 MB) |
| Ảnh preview gallery | `frontend/public/templates/previews/<Khoá>.webp` | 275 file, đúng 1 ảnh/mẫu cưới |
| Danh mục | `frontend/app/templates/catalog.json`, `catalog.ts`, `featured.ts` | |
| Đăng ký mẫu | `frontend/app/templates/designs/Registry.ts` | 275 `import()` động theo khoá |

### 1.3 Cách các mẫu được render

```
Registry.ts  --import()-->  <Khoá>.tsx  (meta + Design)
                                  |
TemplateView.tsx  --useX(data, meta)-->  Design({ x })
                                  |
TemplateFrame.tsx  : <iframe srcDoc> nạp <Khoá>.css + motion.css, createPortal vào body iframe
                                  |
Motion.tsx (MotionLayer) : chỉ chạy khi mod.motion tồn tại và !data.edit
```

- Điểm vào: trang xem thử `frontend/app/templateDemo/[key]`, trang khách `frontend/app/invitation/[slug]/[[...side]]`, trang gallery `frontend/app/templates/gallery.tsx`.
- `InvitationView.tsx` chứa `useTapToEdit` (dòng 149) và nhạc; `kit/Fill.ts` chứa `mark()` tạo `data-edit` (dòng 162). **Hai cơ chế này không được đụng đến.**
- `export const motion` là lớp hiệu ứng tuỳ chọn gắn từng mẫu: hiện có đúng 178 mẫu cưới có (6 ChungDoi + 172 ZenLove). `MotionLayer` bị tắt khi đang chỉnh sửa, nên không ảnh hưởng `data-edit`.
- Hai họ cấu trúc DOM khác nhau:

| | ChungDoi (103) | ZenLove (172) |
|---|---|---|
| Khung | Trang cuộn Tailwind, `max-w-[480px]` căn giữa | `<Canvas>` cố định 390 px phóng to theo màn (`kit/Canvas.tsx`), `id="zc" class="zl-keep-light qNNN"` |
| Gắn dữ liệu khách | `x.t(...)`, `x.s(...)`, `x.sec(...)`, `x.slot(n)`... | cùng API `x`, gắn bằng luật tên/ngày/địa điểm |
| Hiệu ứng cuộn | không có (có `transition-*`, `hover:scale-105` còn nguyên) | `data-fx="slideInUp 1.3s ease-out 0.3s"` + `reveal:'fx'` |
| CSS | Tailwind v4 + daisyUI, font Cormorant Garamond | Tailwind v4 + CSS swiper, font Fz Qellia/Aghita ở một số mẫu |

### 1.4 CSS, JS, HTML, thư viện animation

| Hạng mục | ChungDoi (103) | ZenLove (172) |
|---|---|---|
| `@keyframes` trong CSS mẫu | **13** tên (`alFloat`, `alFloatPhoto`, `dbFloat`, `hkFloat`, `mgFloat`...`hdFall`), 12 mẫu có | 879 khai báo (28 tên khác nhau), cả 172 mẫu đều có |
| Mẫu có `animationDelay` inline | 7 (HoaKhoV2Blue, JasmineGreen, MinimalismBrown/DarkBlue/DarkBrown/DarkRed/Purple), keyframes tương ứng **có** trong CSS nên chạy được | — |
| CSS tham chiếu `animation:set-page-has-scroll` | cả 103 (mã của daisyUI, keyframes không có trong CSS; vô hại) | — |
| Thư viện animation (AOS, Swiper JS, Lottie, GSAP, Framer) | **không có dấu vết nào** (0/103 TSX, 0/103 CSS) | không có JS thư viện; hiệu ứng do `Motion.tsx` dựng lại |
| JS gốc | không có (chỉ có DOM + CSS) | không có |
| Lớp phủ toàn màn hình (`fixed inset-0`, `z-50`) | **0/103** | 0 trong TSX (màn mở nằm ở lớp `MotionLayer` ngoài mẫu, chỉ 5 mẫu ChungDoi dùng) |
| `<video>`, `<canvas>`, `<audio>` | 0 | 0 |
| Class hiệu ứng còn sót | `transition-all` (103 mẫu), `ease-in-out` (95), `duration-200/300`, `hover:scale-105` (94), `group-hover:scale-[1.03]` (8), `will-change-transform` (14) | `data-fx` ở cả 172 |

Lớp dùng chung mới (từ giai đoạn trước): `kit/Motion.tsx` (267 dòng), `kit/Canvas.tsx` (114 dòng), `public/templates/styles/motion.css`, và `public/templates/assets/opening/`.

---

## 2. Cách tôi lần dấu vết nguồn gốc

| Kỹ thuật | Kết quả |
|---|---|
| **Metadata ảnh (EXIF/XMP)** của toàn bộ ảnh trong `assets/`, `photos/`, `previews/` | `ChungDoi (chungdoi.com)`: **103/103 preview + 24 asset**, 0 photo. Thẻ nhận ra được khác chỉ có `Canva` ở 2 asset (xem 3.4). Không có tệp nào chứa "CineLove" hay "ZenLove". |
| **Git history** | Chỉ 11 commit. Commit đầu `9820ceb` (VAK42, 2026-12-16) đưa toàn bộ hạ tầng + 103 mẫu cưới ChungDoi + 350 thiệp dịp khác. Từ `d14e417` đến `ccbbff5` (Hieu, 2026-12-18) thêm lớp hiệu ứng, 172 mẫu ZenLove, asset, backend catalog. Lịch sử không chứa thông tin thu thập trước 12-16. |
| **Chuỗi nguồn trong mã** | `zenlove` chỉ xuất hiện trong 1 file mẫu (`VongLapLangMan.tsx`); `chungdoi`, `cinelove` không xuất hiện trong mã/CSS nào. |
| **URL tài nguyên** | Không có URL ngoài (chỉ `www.w3.org` của SVG) trong cả 275 TSX và CSS. Mọi asset đã được chép về tên hash. |
| **Dấu vân tay CSS / DOM** | Xem bảng ở 1.3: ChungDoi = Tailwind + daisyUI (103/103), ZenLove = canvas `zl-keep-light` + `data-fx` (172/172). Hai bộ không giao nhau. |
| **Tham chiếu chéo asset** | 0 asset nào được cả hai bộ cùng tham chiếu. 24 asset gắn thẻ ChungDoi chỉ xuất hiện trong mẫu ChungDoi. |
| **Dữ liệu thu thập ngoài repo** `D:\vows-recovery` | 219 trang zenlove.me. Khoá của 172 mẫu = PascalCase(slug) khớp 172/172 với `analysis/conversion-plan.json`. |
| **Nhánh/triển khai** | Workflow `devops.yml` chạy khi push vào `main`. `origin/main` (`1c9ccd5`) là merge PR #1 của nhánh `recover-motion`, nên **ketduyen.me hiện chứa đủ 275 mẫu** theo mã nguồn (chưa kiểm tra trang đang chạy thực tế). |

---

## 3. Phân loại nguồn

### 3.1 ChungDoi — **103 mẫu** (danh sách đầy đủ: phụ lục A.1)

Bằng chứng:
1. **[CHẮC]** 103/103 ảnh preview có XMP: tác giả `ChungDoi`, bản quyền `ChungDoi (chungdoi.com)`, `WebStatement https://chungdoi.com`, `Marked=True`. 24 asset trong 18 mẫu có cùng thẻ.
2. **[CHẮC]** 103/103 cùng CSS Tailwind v4 + daisyUI, cùng font Cormorant Garamond, cùng khung `max-w-[480px]`. Không mẫu nào khác trong repo có dấu vân tay này.
3. **[CHẮC]** Cả 103 xuất hiện trong commit `9820ceb` (VAK42), trước mọi commit của Hieu. Khớp với mô tả của bạn "người khác thu thập và đưa lên Git". Lưu ý: Git chỉ cho biết ai commit, không chứng minh ai thu thập.
4. **[GIÁN TIẾP]** Thẻ XMP nằm trên ảnh, không nằm trên DOM. Nên kết luận "mã DOM của 103 mẫu cũng lấy từ chungdoi.com" dựa trên sự đồng nhất kỹ thuật của 103 mẫu và việc mẫu dùng chính các asset có thẻ. Đây là suy luận hợp lý nhưng không có dòng nào tự ghi.

Phân bố nhóm (theo `catalog.json`): truyền thống 39, lãng mạn 41, thiên nhiên 17, thanh lịch 4, dễ thương 1, hiện đại 1.

### 3.2 ZenLove ("CineLove" nếu bạn xác nhận cùng một nguồn) — **172 mẫu** (phụ lục A.2)

Bằng chứng:
1. **[CHẮC]** 172/172 khoá khớp slug trong dữ liệu thu thập zenlove.me (`conversion-plan.json`), và trang gốc có `<title>... | ZenLove`, `og:site_name = ZenLove`, `twitter:creator = @ZenLove`.
2. **[CHẮC]** 172/172 có `class="zl-keep-light"` (tiền tố `zl-` của ZenLove), `data-fx`, cấu trúc `<Canvas>`.
3. **[CHẮC]** Cả 172 thêm vào bởi commit `1bb5bc3` (Hieu, 2026-12-18), do công cụ `gen.mjs` sinh từ trang đã lưu. Không ảnh preview nào có thẻ ChungDoi.
4. **[CHƯA BIẾT]** Quan hệ giữa "ZenLove" và "CineLove": tôi không thấy chuỗi `cinelove` trong repo, trong 219 trang thu thập (kiểm tra `01-closed.html`), trong metadata ảnh. Có thể là tên bạn dùng khác với tên trên site, nhưng tôi không có bằng chứng để khẳng định.
5. **[GIÁN TIẾP]** Giai đoạn trước ghi chú "site cũ zenlove.me của tôi". Báo cáo này không xác minh quyền sở hữu.

Phân bố nhóm: truyền thống 48, thanh lịch 33, hiện đại 31, lãng mạn 25, dễ thương 18, thiên nhiên 17.

### 3.3 Do chúng tôi tự thiết kế

| Hạng mục | Số lượng | Bằng chứng | Mức |
|---|---:|---|---|
| Thiệp dịp khác (`cards/designs`) | 350 | Viết bằng React/TSX với thư viện hình minh hoạ SVG nội bộ (`cards/art/*.tsx`), không có URL ngoài, không có asset sao chép, không có metadata nguồn. Thêm trong commit `9820ceb` cùng hạ tầng. | GIÁN TIẾP |
| Thiệp cưới tự thiết kế | **0** | Không mẫu cưới nào thiếu dấu vết ChungDoi/ZenLove | — |

Hạn chế: repo không lưu thông tin tác giả. "Tự thiết kế" ở đây có nghĩa "không có dấu vết sao chép", không phải "đã chứng minh do bạn làm".

### 3.4 Dấu vết khác tìm thấy (không đổi kết luận)

- 2 asset ZenLove (`38b2cef737a3fa512e0c.png`, `7c8d5e686c4447aa5a09.webp`) có `CreatorTool: Canva`. Công cụ tạo ảnh, không phải nguồn website.
- Tìm chuỗi "cine" trong toàn bộ ảnh chỉ trúng 1 file (`photos/58e369ba…webp`); đó là 4 byte ngẫu nhiên trong dữ liệu nén của ảnh, không phải metadata. **Không có tệp nào mang dấu vết "CineLove".**

### 3.5 Chưa xác định nguồn — **0 mẫu cưới**, nhưng có các điểm cần lưu ý

| Điểm | Tình trạng |
|---|---|
| 6 mẫu ChungDoi có đối ứng bố cục trên trang ZenLove (`DoubleHappinessGreen/Red`, `DoubleDragonBlue/Red/Green`, `ChibiRed`) | Ghép bằng **đối chiếu mắt**, không trùng asset nào. Có thể là cùng một thiết kế phát hành ở hai site, hoặc trùng hợp. Tôi không kết luận quan hệ giữa hai site. |
| Mã DOM của 103 mẫu ChungDoi | Xem 3.1 mục 4. |
| 47 trang ZenLove đã thu thập nhưng chưa có mẫu (42 là dạng `mcard`, 5 khác) | Nằm ngoài 275 mẫu, không phải "chưa xác định nguồn", chỉ là chưa chuyển. |

---

## 4. Tình trạng hiệu ứng hiện tại theo nhóm

| Nhóm | Số mẫu | Có `export const motion` | Có màn mở | Hiệu ứng cuộn |
|---|---:|---:|---:|---|
| ChungDoi | 103 | 6 | 5 (DoubleDragon×3, DoubleHappiness×2; dựng theo ZenLove) | chỉ 6 mẫu đó |
| ZenLove | 172 | 172 | **0** | `reveal:'fx'` đúng thông số `data-fx` gốc |

Màn mở **trên trang ZenLove gốc** của 172 mẫu (từ `analysis/opening-config.json`): split-envelope 7, door 14, invitation-card (slr) 19, photo-strip 5, photo-cover 2, curtain 4 = **51 mẫu có màn mở đã xác định bằng cấu hình gốc**; 121 không có cấu hình; 6 mẫu thuộc họ `page-root-container` (cấu hình rỗng, chưa rõ). **Cả 51 hiện chưa được dựng lại**, đây là khoảng trống lớn nhất nhưng thuộc nhóm ZenLove, không phải ChungDoi.

---

## 5. Điều tra hiệu ứng ChungDoi

### 5.1 Bảng đối chiếu theo từng hạng mục bạn yêu cầu

| Hạng mục | Tìm thấy trong 103 mẫu ChungDoi? | Chi tiết |
|---|---|---|
| Màn hình trước khi mở thiệp | **Không** | 0/103 TSX có lớp phủ toàn màn hình (`fixed inset-0`), 0 có `z-50+`, 0 có chữ "nhấn/chạm để mở". |
| Phong bì, dấu sáp, nắp thiệp | **Không** | 0/103 khớp `envelope`, `seal`, `wax`, `phong bì`. Các `<svg>` có trong mẫu là họa tiết trang trí. |
| Hiệu ứng mở thiệp | **Không** | Không có state, class `.open`, `is-opening`, keyframes mở. |
| Chuyển cảnh vào nội dung | **Không** | Nội dung hiện sẵn ở trạng thái đã mở. |
| Animation khi cuộn | **Không còn** | 0 `opacity-0`, 0 `data-aos`, 0 lớp ẩn ban đầu. Dấu vết duy nhất: `transition-*`/`duration-*` còn trong class (đó là phần hover). Các hiệu ứng "hiện dần khi cuộn", nếu từng có, đã mất cả class trạng thái ẩn. |
| Hiệu ứng lặp nền | **Còn ở 7 mẫu** | Float/fall trang trí: `hkFloat`, `mgFloat`, `mbFloat`... có keyframes và đang chạy được. |
| Hiệu ứng hover | **Còn** | `hover:scale-105` ở 94 mẫu, `group-hover:scale-[1.03]` ở 8 mẫu. |
| JS / thư viện điều khiển | **Không có** | 0 AOS, Swiper, Lottie, GSAP, Framer. Cả 103 CSS không có `@keyframes` nào phục vụ mở thiệp hay cuộn. |
| CSS điều khiển | Chỉ 13 `@keyframes` (float/fall) | Xem 1.4. |

### 5.2 Kết luận kỹ thuật

- File TSX/CSS ChungDoi hiện tại là **ảnh chụp DOM ở trạng thái đã mở và đã cuộn xong**, rồi bị cắt hết phần JS. Không có gì để "bật lại" vì chính phần cần bật không còn tồn tại.
- Vì vậy **không thể suy ra hiệu ứng mở thiệp của ChungDoi từ repo**. Mọi hiệu ứng mở thiệp hiện có trên các mẫu ChungDoi (5 mẫu) đến từ trang ZenLove.
- Tôi **không biết** chungdoi.com có màn mở thiệp hay không. Nếu 103 mẫu vốn không có màn mở trên site gốc thì không có gì cần khôi phục ngoài hiệu ứng cuộn. Chỉ capture mới trả lời được.

### 5.3 Cần capture bổ sung từ chungdoi.com (và không cần gì ngoài đó)

Không tải lại 103 mẫu. Thứ tự để tiết kiệm nhất:

| Bước | Cần lấy | Vì sao | Quy mô |
|---|---|---|---|
| C1 | Trang danh sách mẫu + URL từng mẫu | Có danh sách URL, đối chiếu tên với `catalog.json` để ghép khoá ↔ URL. Hiện **không có bảng ghép khoá ↔ URL ChungDoi**. | 1–3 trang |
| C2 | **Thăm dò 8–10 trang đại diện** (đủ 6 nhóm catalog, gồm 2 mẫu đã có hiệu ứng ZenLove để so) ở 3 trạng thái: ngay khi mở, sau tương tác, sau cuộn hết, kèm `document.getAnimations()`, HAR, danh sách script/CSS | Quyết định đã có màn mở hay không, bao nhiêu họ, scroll-reveal dùng cơ chế nào | 8–10 trang |
| C3 | Chỉ khi C2 thấy màn mở: bundle JS/CSS **dùng chung** và asset màn mở (phong bì, dấu sáp, nắp) của từng họ | Tránh tải 103 lần cùng một bundle; asset màn mở nhiều khả năng dùng chung theo họ | theo số họ |
| C4 | Chỉ khi cần: phần còn lại của 103 trang, dạng **chỉ DOM trạng thái ban đầu + CSS inline**, không tải lại ảnh | Để biết mẫu nào thuộc họ nào | ≤ 95 trang nhẹ |

Đối chiếu để xác định mẫu nào chưa có gì: cả **97 mẫu ChungDoi chưa có `motion`** (103 trừ 6), và **không có asset màn mở nào của ChungDoi** trong `assets/` (thư mục `opening/` chỉ chứa 6 file của ZenLove).

---

## 6. Rủi ro và hạn chế cần biết

1. **Quyền sử dụng nội dung ChungDoi.** Metadata XMP của ảnh ghi `Marked=True` (đánh dấu có bản quyền) và `WebStatement` trỏ về chungdoi.com. Báo cáo này không xác minh giấy phép. Trước khi capture thêm từ chungdoi.com (mục 5.3) và trước khi thêm bất cứ asset nào, cần chắc chắn bạn có quyền dùng/thu thập, tương tự điều kiện bạn đã đặt cho zenlove.me ở giai đoạn 1.
2. **Chưa chạy thử trang thật.** Tôi không mở ketduyen.me và không chạy dev server, nên mọi nhận định về "đang hiển thị" dựa trên mã, không dựa trên quan sát trang.
3. **Chưa thấy trang gốc ChungDoi.** Toàn bộ kết luận mục 5 là kết luận về file hiện có, không phải về site ChungDoi.
4. **Git chỉ có 11 commit**, bắt đầu từ 2026-12-16. Không có dấu vết thu thập trước đó.
5. **Còn ~1.777 asset trong `assets/` không được mẫu cưới nào tham chiếu** (4.658 tổng − 2.881 được dùng). Tôi chưa kiểm tra chúng thuộc thiệp dịp khác, `opening/`, hay thừa. Không ảnh hưởng phân loại.

---

## 7. Phương án triển khai (đề xuất, chưa thực hiện)

Nguyên tắc: mọi thay đổi **chỉ thêm file mới**, không sửa file mẫu hiện có trừ việc thêm một dòng `export const motion` ở các mẫu ChungDoi được duyệt; không đụng `catalog.json`, backend, `Fill.ts`, `useTapToEdit`, `data-edit`.

### 7.1 Giai đoạn 0 — Ghi nhận nguồn (chỉ thêm 1 file dữ liệu, không ảnh hưởng chạy)
- Tạo `frontend/app/templates/sources.json` (file mới, **không** nằm trong `catalog.json` để khỏi ảnh hưởng backend): `{ "<Khoá>": { "source": "chungdoi" | "zenlove" | "inhouse", "evidence": [...] } }`.
- Điền từ phụ lục A.1/A.2 của báo cáo này. Nhãn "CineLove" chỉ dùng sau khi bạn xác nhận (câu hỏi 1).
- Dùng nó làm **cổng an toàn**: mọi bước sau đều kiểm `source === 'chungdoi'`.

### 7.2 Giai đoạn 1 — Capture ChungDoi (C1 → C2, sau khi bạn xác nhận quyền)
- Dùng lại bộ công cụ Playwright ngoài repo (`D:\vows-recovery\tools`), thư mục đầu ra mới `D:\vows-recovery\chungdoi\` để không lẫn dữ liệu ZenLove.
- Sản phẩm: bảng khoá ↔ URL, báo cáo thăm dò 8–10 trang (có màn mở hay không, bao nhiêu họ, cơ chế cuộn). **Dừng và báo cáo trước khi sang bước sau.**

### 7.3 Giai đoạn 2 — Dựng hiệu ứng ChungDoi (chỉ nếu 7.2 cho thấy có hiệu ứng)
- Tái dùng khuôn đã chạy của 6 mẫu: `MotionLayer` + `export const motion` từng mẫu, bật qua prop `motion` (đã tắt trong chế độ chỉnh sửa, không chạm `data-edit`).
- CSS mới đặt trong file riêng, tiền tố lớp `cd-`: `public/templates/styles/motion-chungdoi.css`; chỉ nạp khi mẫu có `source=chungdoi`. Không sửa `motion.css` hiện có (đang phục vụ ZenLove).
- Asset màn mở đặt vào `public/templates/assets/opening/chungdoi/` (thư mục mới, không ghi đè).
- Làm theo họ: mỗi họ thử trên 1–2 mẫu pilot, bạn duyệt, rồi mới nhân ra các mẫu cùng họ.

### 7.4 Giai đoạn 3 — Hiệu ứng ZenLove (tách riêng, theo yêu cầu của bạn mới làm)
- 51 mẫu ZenLove có màn mở chưa dựng; dùng dữ liệu đã có (`analysis/opening-timing*.json`, `ANIMATIONS.md`). Việc này **độc lập** với ChungDoi và nên nằm sau.

### 7.5 Bảo vệ "không ảnh hưởng CineLove/ZenLove" và giao diện hiện tại
- Trước mỗi lần thay đổi: lưu băm SHA-256 của 172 file `designs/*.tsx` ZenLove, 172 CSS và `motion.css`; sau thay đổi **băm phải giống hệt**. Đây là một script kiểm tra 10 giây.
- Chỉ các file thuộc `source=chungdoi` được phép đổi, và chỉ ở một dòng `export const motion`.
- Màn mở chỉ phủ lên mẫu trong lúc xem thiệp, không đổi bố cục/màu/font/ảnh/chữ của mẫu; tắt trong chế độ chỉnh sửa.
- Mỗi giai đoạn là một commit riêng trên nhánh riêng; hoàn tác = `git revert` của commit đó. Không đẩy lên `main` khi chưa được bạn duyệt (vì `main` tự triển khai lên ketduyen.me).

### 7.6 Tiêu chí nghiệm thu mỗi giai đoạn
- Ảnh chụp trước/sau của 5 mẫu ChungDoi không thuộc diện thay đổi: giống nhau từng điểm ảnh.
- Cùng kiểm tra cho 5 mẫu ZenLove.
- Chế độ chỉnh sửa: các vùng `data-edit` vẫn bấm sửa được, lưu đúng như cũ.
- Trang khách và `templateDemo` hiển thị đúng; không lỗi console.
- Với người có `prefers-reduced-motion`: màn mở bị bỏ qua (đã có trong `Motion.tsx`).

---

## 8. Câu hỏi cần bạn trả lời trước khi tôi làm bước tiếp theo

1. **ZenLove có phải là "CineLove" mà bạn nói không?** Nếu không, "CineLove" nằm ở đâu? Nếu có, tôi sẽ dùng nhãn nào trong `sources.json`?
2. **Bạn có quyền capture/dùng nội dung chungdoi.com không?** (Xem mục 6.1.) Tôi chỉ capture khi bạn đồng ý.
3. **Bạn xác nhận phạm vi thăm dò C2 (8–10 trang) trước, chưa tải đủ 103?**
4. **51 mẫu ZenLove có màn mở chưa dựng**: để sau ChungDoi, hay làm song song?
5. **Có tạo `sources.json` (mục 7.1) làm bảng phân loại chính thức không?**

---

## Phụ lục — danh sách đầy đủ

### A.1 — 103 mẫu nhóm ChungDoi

Cột "Asset gắn thẻ" = số asset của mẫu có metadata XMP `ChungDoi (chungdoi.com)` (ảnh preview của cả 103 mẫu đều có thẻ này). Cột "Hiệu ứng hiện có" = trạng thái `export const motion` (— là chưa có).

| # | Khoá | Tên (catalog) | Nhóm | Asset gắn thẻ | Hiệu ứng hiện có |
|---:|---|---|---|---:|---|
| 1 | AppliqueLaceWhite | Ren Thêu - Trắng | romantic | 0 | — |
| 2 | BaroqueBlue | Baroque - Lam | romantic | 0 | — |
| 3 | BaroqueGold | Baroque - Vàng | romantic | 0 | — |
| 4 | BaroqueV2DarkBlue | Baroque V2 - Lam Đậm | romantic | 0 | — |
| 5 | BaroqueV2DarkGreen | Baroque V2 - Xanh Đậm | romantic | 0 | — |
| 6 | BaroqueV2DarkRed | Baroque V2 - Đỏ Đậm | romantic | 0 | — |
| 7 | BohoFloralBrown | Hoa Mộc - Nâu | nature | 0 | — |
| 8 | BohoFloralGreen | Hoa Mộc - Xanh | nature | 0 | — |
| 9 | BohoFloralPink | Hoa Mộc - Hồng | nature | 0 | — |
| 10 | BrocadeFlowerRed | Gấm Hoa - Đỏ | traditional | 0 | — |
| 11 | CallaLilyWhite | Hoa Rum - Trắng | romantic | 0 | — |
| 12 | ChateauBlue | Lâu Đài - Lam | romantic | 0 | — |
| 13 | ChateauGreen | Lâu Đài - Xanh | romantic | 0 | — |
| 14 | CherryBlossomPink | Anh Đào - Hồng | romantic | 0 | — |
| 15 | ChibiRed | Chibi - Đỏ | cute | 0 | reveal |
| 16 | CoBaRed | Cô Ba - Đỏ | traditional | 0 | — |
| 17 | CrystalFloralBlue | Hoa Thuỷ Tinh - Lam | romantic | 0 | — |
| 18 | CrystalFloralGreen | Hoa Thuỷ Tinh - Xanh | romantic | 0 | — |
| 19 | CrystalFloralRed | Hoa Thuỷ Tinh - Đỏ | romantic | 0 | — |
| 20 | DesertBloomBrown | Hoa Sa Mạc - Nâu | nature | 0 | — |
| 21 | DoubleCraneRed | Song Hạc - Đỏ | traditional | 1 | — |
| 22 | DoubleDragonBlue | Song Long - Lam | traditional | 1 | intro+reveal |
| 23 | DoubleDragonGreen | Song Long - Xanh | traditional | 1 | intro+reveal |
| 24 | DoubleDragonRed | Song Long - Đỏ | traditional | 1 | intro+reveal |
| 25 | DoubleHappinessGreen | Song Hỷ - Xanh | traditional | 0 | intro+reveal |
| 26 | DoubleHappinessRed | Song Hỷ - Đỏ | traditional | 0 | intro+reveal |
| 27 | DoublePhoenixGreen | Song Phụng - Xanh | traditional | 0 | — |
| 28 | DoublePhoenixRed | Song Phụng - Đỏ | traditional | 1 | — |
| 29 | DragonPhoenixBlack | Long Phụng - Huyền | traditional | 0 | — |
| 30 | DragonPhoenixBlue | Long Phụng - Lam | traditional | 0 | — |
| 31 | DragonPhoenixGreen | Long Phụng - Xanh | traditional | 0 | — |
| 32 | DragonPhoenixRed | Long Phụng - Đỏ | traditional | 0 | — |
| 33 | DragonPhoenixV2Red | Long Phụng V2 - Đỏ | traditional | 3 | — |
| 34 | DragonPhoenixV3Red | Long Phụng V3 - Đỏ | traditional | 2 | — |
| 35 | DragonPhoenixV4Red | Long Phụng V4 - Đỏ | traditional | 1 | — |
| 36 | DriedFlowerV2Green | Hoa Khô V2 - Xanh | nature | 0 | — |
| 37 | ElegantLeafGreen | Thanh Diệp - Xanh | nature | 0 | — |
| 38 | FloralFiestaYellow | Lễ Hội Hoa - Vàng | nature | 0 | — |
| 39 | FlorenceBrown | Florence - Nâu | romantic | 2 | — |
| 40 | FolkFloralBlue | Hoa Màu - Lam | traditional | 0 | — |
| 41 | GlassGardenBlue | Vườn Kính - Lam | romantic | 0 | — |
| 42 | GlassGardenGreen | Vườn Kính - Xanh | romantic | 0 | — |
| 43 | GlassGardenLightGreen | Vườn Kính - Xanh Nhạt | romantic | 0 | — |
| 44 | GlassGardenPink | Vườn Kính - Hồng | romantic | 0 | — |
| 45 | HighlandBrocadeRed | Thổ Cẩm - Đỏ | traditional | 0 | — |
| 46 | HoaKhoOrange | Hoa Khô - Cam | nature | 0 | — |
| 47 | HoaKhoV2Blue | Hoa Khô V2 - Lam | nature | 0 | — |
| 48 | ImpastoYellow | Impasto - Vàng | nature | 0 | — |
| 49 | JasmineGreen | Mai Lan - Xanh | romantic | 0 | — |
| 50 | JasmineRed | Mai Lan - Đỏ | romantic | 0 | — |
| 51 | JasmineWhite | Mai Lan - Trắng | romantic | 0 | — |
| 52 | LienHoaPink | Liên Hoa - Hồng | romantic | 0 | — |
| 53 | LotusV2Green | Liên Hoa V2 - Xanh | romantic | 0 | — |
| 54 | LotusV3Green | Liên Hoa V3 - Xanh | romantic | 0 | — |
| 55 | LoveArtRed | Hoạ Tình - Đỏ | modern | 2 | — |
| 56 | MahalGold | Mahal - Vàng | romantic | 1 | — |
| 57 | MahalPink | Mahal - Hồng | romantic | 0 | — |
| 58 | MandapDarkred | Mandap - Đỏ đậm | traditional | 0 | — |
| 59 | MandapV2Brown | Mandap V2 - Nâu | traditional | 1 | — |
| 60 | MandapYellow | Mandap - Vàng | traditional | 0 | — |
| 61 | MarbleLightGreen | Cẩm Thạch - Xanh Nhạt | elegant | 0 | — |
| 62 | MarbleYellow | Cẩm Thạch - Vàng | romantic | 0 | — |
| 63 | MinimalismBrown | Minimalism - Nâu | traditional | 0 | — |
| 64 | MinimalismDarkBlue | Minimalism - Lam Đậm | traditional | 0 | — |
| 65 | MinimalismDarkBrown | Minimalism - Nâu Đậm | traditional | 0 | — |
| 66 | MinimalismDarkRed | Minimalism - Đỏ Đậm | traditional | 0 | — |
| 67 | MinimalismGreen | Minimalism - Xanh | traditional | 3 | — |
| 68 | MinimalismPurple | Minimalism - Tím | traditional | 0 | — |
| 69 | MinimalismRed | Minimalism - Đỏ | traditional | 0 | — |
| 70 | NhatBinhRed | Nhật Bình - Đỏ | traditional | 0 | — |
| 71 | NomadBrown | Du Mục - Nâu | nature | 0 | — |
| 72 | PapelPicadoOrange | Papel Picado - Cam | nature | 0 | — |
| 73 | PorcelainBlue | Bạch Sứ - Lam | elegant | 0 | — |
| 74 | PorcelainBrown | Bạch Sứ - Nâu | elegant | 0 | — |
| 75 | PorcelainRed | Bạch Sứ - Đỏ | elegant | 0 | — |
| 76 | PorcelainV2Green | Bạch Sứ V2 - Xanh | traditional | 0 | — |
| 77 | PorcelainV2Pink | Bạch Sứ V2 - Hồng | romantic | 0 | — |
| 78 | PorcelainV2Red | Bạch Sứ II - Đỏ | traditional | 0 | — |
| 79 | QasrBlue | Thanh Cung - Lam | romantic | 0 | — |
| 80 | QasrGold | Thanh Cung - Vàng | romantic | 0 | — |
| 81 | QasrGreen | Thanh Cung - Xanh | romantic | 0 | — |
| 82 | QasrPink | Thanh Cung - Hồng | romantic | 1 | — |
| 83 | RivieraBlue | Riviera - Lam | romantic | 2 | — |
| 84 | RoyalBlue | Hoàng Kim - Lam | traditional | 0 | — |
| 85 | RoyalGreen | Hoàng Kim - Xanh | traditional | 0 | — |
| 86 | RoyalRed | Hoàng Kim - Đỏ | traditional | 0 | — |
| 87 | RoyalV2Green | Hoàng Kim II - Xanh | traditional | 0 | — |
| 88 | RoyalV2Purple | Hoàng Kim II - Tím | traditional | 0 | — |
| 89 | RoyalV2Red | Hoàng Kim II - Đỏ | traditional | 0 | — |
| 90 | SanMiguelYellow | San Miguel - Vàng | romantic | 2 | — |
| 91 | SantoriniBlue | Santorini - Lam | romantic | 0 | — |
| 92 | SarayaGold | Kim Điện - Vàng | romantic | 0 | — |
| 93 | SavannaOrange | Thảo Nguyên - Cam | nature | 1 | — |
| 94 | SilkFloraBrown | Hoa Lụa - Nâu | romantic | 0 | — |
| 95 | SilkRibbonDarkRed | Tơ Duyên - Đỏ Đậm | romantic | 0 | — |
| 96 | SilkRibbonGreen | Tơ Duyên - Xanh | romantic | 0 | — |
| 97 | SilkRibbonPink | Tơ Duyên - Hồng | romantic | 0 | — |
| 98 | SongHyV2Red | Song Hỷ V2 - Đỏ | traditional | 1 | — |
| 99 | SpringGardenBlue | Vườn Xuân - Lam | nature | 0 | — |
| 100 | SpringGardenGreen | Vườn Xuân - Xanh | nature | 0 | — |
| 101 | SpringGardenRed | Vườn Xuân - Đỏ | nature | 0 | — |
| 102 | SunflowerYellow | Hoa Hướng Dương | nature | 0 | — |
| 103 | WildflowerPink | Hoa Dại - Hồng | romantic | 0 | — |

### A.2 — 172 mẫu nhóm ZenLove (thu thập từ zenlove.me)

Cột "Slug ZenLove": khoá = PascalCase(slug), đã đối chiếu với `analysis/conversion-plan.json` (172/172 khớp). Cột "Màn mở trên trang gốc": loại hiệu ứng mở trong `toolbarSettings.openingEffect` của `analysis/opening-config.json`; "(không có)" = không có cấu hình màn mở. `reveal` = chỉ có hiệu ứng cuộn `data-fx`.

| # | Khoá | Slug ZenLove | Tên (catalog) | Màn mở trên trang gốc | Hiệu ứng hiện có |
|---:|---|---|---|---|---|
| 1 | BlueSerenityThanhAmHanhPhuc | blue-serenity-thanh-am-hanh-phuc | Blue Serenity – Thanh Âm Hạnh Phúc | split-envelope | reveal |
| 2 | BurgundyElegance | burgundy-elegance | Burgundy Elegance | split-envelope | reveal |
| 3 | ButterflyLove | butterfly-love | Butterfly Love | door | reveal |
| 4 | CrimsonElegance | crimson-elegance | Crimson Elegance | door | reveal |
| 5 | DaTiecHoangGia | da-tiec-hoang-gia | Dạ Tiệc Hoàng Gia | invitation-card | reveal |
| 6 | DauSon | dau-son | Dấu Son | door | reveal |
| 7 | DauSonHanhPhuc | dau-son-hanh-phuc | Dấu Son Hạnh Phúc | door | reveal |
| 8 | GreenLove | green-love | Green Love | door | reveal |
| 9 | HenUoc | hen-uoc | Hẹn Ước | door | reveal |
| 10 | HongPhong | hong-phong | Hồng Phong | invitation-card | reveal |
| 11 | KyNiemAmAp | ky-niem-am-ap | Kỷ Niệm Ấm Áp | (không có) | reveal |
| 12 | LoiHenUoc | loi-hen-uoc | Lời Hẹn Ước | split-envelope | reveal |
| 13 | MocUyen | moc-uyen | Mộc Uyên | photo-strip | reveal |
| 14 | NetHoaMauNuoc | net-hoa-mau-nuoc | Nét Hoa Màu Nước | photo-cover | reveal |
| 15 | NgayThanhDoi | ngay-thanh-doi | Ngày Thành Đôi | (không có) | reveal |
| 16 | OliveEvermore | olive-evermore | Olive Evermore | door | reveal |
| 17 | OliveRomance | olive-romance | Olive Romance | door | reveal |
| 18 | OrchidKeepsake | orchid-keepsake | Orchid Keepsake | (không có) | reveal |
| 19 | OurEternalChapter | our-eternal-chapter | Our Eternal Chapter | (không có) | reveal |
| 20 | PhucHy | phuc-hy | Phúc Hỷ | photo-strip | reveal |
| 21 | RoseAmourSacHongTinhYeu | rose-amour-sac-hong-tinh-yeu | Rosé Amour - Sắc hồng tình yêu | door | reveal |
| 22 | RoseLove | rose-love | Rosé Love | door | reveal |
| 23 | RubyElegance | ruby-elegance | Ruby Elegance | door | reveal |
| 24 | SageGarden | sage-garden | Sage Garden | photo-strip | reveal |
| 25 | SenNgayHy | sen-ngay-hy | Sen Ngày Hỷ | door | reveal |
| 26 | SonDuyen | son-duyen | Son Duyên | door | reveal |
| 27 | Template06 | template-06 | Thiệp Cưới Phong Bì Đỏ Chạm Để Mở | (không có) | reveal |
| 28 | TemplateMintWhisper | template-mint-whisper | Mint Whisper Tiny | (không có) | reveal |
| 29 | ThanhLichLaOlive | thanh-lich-la-olive | Thanh Lịch Lá Olive | photo-strip | reveal |
| 30 | TheWeddingEdit | the-wedding-edit | The Wedding Edit | photo-cover | reveal |
| 31 | ThiepCuoi01 | thiep-cuoi-01 | Thiệp Cưới Phong Bì Be Chữ Vàng | (không có) | reveal |
| 32 | ThiepCuoi012025 | thiep-cuoi-01-2025 | Thiệp Cưới Vườn Nắng Save The Date | (không có) | reveal |
| 33 | ThiepCuoi022025 | thiep-cuoi-02-2025 | Thiệp Cưới Vườn Cẩm Tú Cầu Trắng | (không có) | reveal |
| 34 | ThiepCuoi032025 | thiep-cuoi-03-2025 | Thiệp Cưới Khung Vòm Nâu Xám | (không có) | reveal |
| 35 | ThiepCuoi042025 | thiep-cuoi-04-2025 | Thiệp Cưới Ánh Sáng Mờ Ảo Be | (không có) | reveal |
| 36 | ThiepCuoi05Pre | thiep-cuoi-05-pre | Thiệp Cưới Kem Nét Đỏ Vui Tươi | (không có) | reveal |
| 37 | ThiepCuoi06Pre | thiep-cuoi-06-pre | Thiệp Cưới Núi Tuyết Đồng Cỏ | (không có) | reveal |
| 38 | ThiepCuoi09Pre | thiep-cuoi-09-pre | Thiệp Cưới Dải Lụa Đỏ Đô | (không có) | reveal |
| 39 | ThiepCuoi100Basic | thiep-cuoi-100-basic | Thiệp Cưới Phong Bì Hồng Ngọt Ngào | (không có) | reveal |
| 40 | ThiepCuoi101Premium | thiep-cuoi-101-premium | Thiệp Cưới Lá Bạch Đàn Tối Giản | invitation-card | reveal |
| 41 | ThiepCuoi103Premium | thiep-cuoi-103-premium | Thiệp Cưới Báo Hỷ Sen Hồng | invitation-card | reveal |
| 42 | ThiepCuoi104Free | thiep-cuoi-104-free | Thiệp Cưới 104 Free | (không có) | reveal |
| 43 | ThiepCuoi105Basic | thiep-cuoi-105-basic | Thiệp Cưới Xanh Sage Búp Bê 3D | (không có) | reveal |
| 44 | ThiepCuoi106Basic | thiep-cuoi-106-basic | Thiệp Cưới Hoạt Hình Hoa Hồng Phấn | (không có) | reveal |
| 45 | ThiepCuoi107Basic | thiep-cuoi-107-basic | Thiệp Cưới Hoạt Hình Lá Xanh | invitation-card | reveal |
| 46 | ThiepCuoi109Pre | thiep-cuoi-109-pre | Thiệp Cưới Khung Vòm Nâu Đất | invitation-card | reveal |
| 47 | ThiepCuoi10Pre | thiep-cuoi-10-pre | Thiệp Cưới Trắng Tinh Khôi Nhà Có Hỷ | (không có) | reveal |
| 48 | ThiepCuoi110Pre | thiep-cuoi-110-pre | Thiệp Cưới Phong Bì Trắng Ngôi Sao | (không có) | reveal |
| 49 | ThiepCuoi111Pre | thiep-cuoi-111-pre | Thiệp Cưới Hoa Hồng Đỏ Save The Date | (không có) | reveal |
| 50 | ThiepCuoi113Pre | thiep-cuoi-113-pre | Thiệp Cưới Đỏ Son Welcome | invitation-card | reveal |
| 51 | ThiepCuoi114Pre | thiep-cuoi-114-pre | Thiệp Cưới Đồng Cỏ Love Xanh Cốm | invitation-card | reveal |
| 52 | ThiepCuoi115Pre | thiep-cuoi-115-pre | Thiệp Cưới Nét Vẽ Tay Đỏ Tinh Nghịch | (không có) | reveal |
| 53 | ThiepCuoi117Pre | thiep-cuoi-117-pre | Thiệp Cưới Vé Đỏ Wedding Day | invitation-card | reveal |
| 54 | ThiepCuoi118Basic | thiep-cuoi-118-basic | Thiệp Cưới Kem Đỏ Trầm Tối Giản | (không có) | reveal |
| 55 | ThiepCuoi119Pre | thiep-cuoi-119-pre | Thiệp Cưới Ngọc Trai Cá Tính | (không có) | reveal |
| 56 | ThiepCuoi11Pre | thiep-cuoi-11-pre | Thiệp Cưới Studio Trắng Đếm Ngược Đỏ Đô | (không có) | reveal |
| 57 | ThiepCuoi120Pre | thiep-cuoi-120-pre | Thiệp Cưới Viền Đỏ Cổ Điển | (không có) | reveal |
| 58 | ThiepCuoi121Pre | thiep-cuoi-121-pre | Thiệp Cưới Nhà Có Hỷ Đỏ Đô | (không có) | reveal |
| 59 | ThiepCuoi122Pre | thiep-cuoi-122-pre | Thiệp Cưới Studio Dải Hồng Phấn | (không có) | reveal |
| 60 | ThiepCuoi123Pre | thiep-cuoi-123-pre | Thiệp Cưới Hôn Lễ Hoa Ngữ Vườn Trắng | (không có) | reveal |
| 61 | ThiepCuoi124Pre | thiep-cuoi-124-pre | Thiệp Cưới Hai Trái Tim Một Hành Trình | (không có) | reveal |
| 62 | ThiepCuoi125Pre | thiep-cuoi-125-pre | Thiệp Cưới Voan Bay Hoàng Hôn Kem | (không có) | reveal |
| 63 | ThiepCuoi126Pre | thiep-cuoi-126-pre | Thiệp Cưới Studio Trắng Save The Date | (không có) | reveal |
| 64 | ThiepCuoi127Pre | thiep-cuoi-127-pre | Thiệp Cưới Voan Bay Hoàng Hôn Đỏ Vang | invitation-card | reveal |
| 65 | ThiepCuoi128Pre | thiep-cuoi-128-pre | Thiệp Cưới Vườn Xanh Đỏ Rượu Vang | invitation-card | reveal |
| 66 | ThiepCuoi129Pre | thiep-cuoi-129-pre | Thiệp Cưới Tulip Nét Vẽ Ngày Vui | invitation-card | reveal |
| 67 | ThiepCuoi12Pre | thiep-cuoi-12-pre | Thiệp Cưới Tranh Vẽ Cam Gia Hỷ | (không có) | reveal |
| 68 | ThiepCuoi131Basic | thiep-cuoi-131-basic | Thiệp Cưới Phong Bì Xanh Rêu Hoa Cúc | invitation-card | reveal |
| 69 | ThiepCuoi132Premium | thiep-cuoi-132-premium | Thiệp Cưới Tiệc Nến Sâm Panh | invitation-card | reveal |
| 70 | ThiepCuoi14Pre | thiep-cuoi-14-pre | Thiệp Cưới Biển Xanh We Got Married | (không có) | reveal |
| 71 | ThiepCuoi15Pre | thiep-cuoi-15-pre | Thiệp Cưới Bóng Bay 521 Gia Đình | (không có) | reveal |
| 72 | ThiepCuoi18Pre | thiep-cuoi-18-pre | Thiệp Cưới I Love You Đỏ Đô | (không có) | reveal |
| 73 | ThiepCuoi2 | thiep-cuoi-2 | Ngày Mình Cưới | (không có) | reveal |
| 74 | ThiepCuoi20Pre | thiep-cuoi-20-pre | Thiệp Cưới Phong Bì Xanh Chạm Để Mở | (không có) | reveal |
| 75 | ThiepCuoi21Pre | thiep-cuoi-21-pre | Thiệp Cưới Chữ Đỏ Viết Tay Polaroid | (không có) | reveal |
| 76 | ThiepCuoi220Pre | thiep-cuoi-220-pre | Thiệp Cưới Chim Công Xanh Lục Song Hỷ | (không có) | reveal |
| 77 | ThiepCuoi221Pre | thiep-cuoi-221-pre | Thiệp Cưới Phong Bì Đỏ Rượu Hoa Rum | (không có) | reveal |
| 78 | ThiepCuoi222Pre | thiep-cuoi-222-pre | Thiệp Cưới Phong Bì Ô Liu Sáp Vàng | (không có) | reveal |
| 79 | ThiepCuoi223Pre | thiep-cuoi-223-pre | Thiệp Cưới Ô Trong Suốt Núi Sương | (không có) | reveal |
| 80 | ThiepCuoi22Pre | thiep-cuoi-22-pre | Thiệp Cưới Sweet Day Song Hỷ | (không có) | reveal |
| 81 | ThiepCuoi23Pre | thiep-cuoi-23-pre | Thiệp Cưới Tối Giản Vòng Tròn Đen Trắng | (không có) | reveal |
| 82 | ThiepCuoi24Pre | thiep-cuoi-24-pre | Thiệp Cưới Bán Nguyệt Cam Đất | (không có) | reveal |
| 83 | ThiepCuoi25Pre | thiep-cuoi-25-pre | Thiệp Cưới Con Dấu Đỏ Đô | (không có) | reveal |
| 84 | ThiepCuoi26Pre | thiep-cuoi-26-pre | Thiệp Cưới Khung Vòm Xám Bạc | (không có) | reveal |
| 85 | ThiepCuoi27Pre | thiep-cuoi-27-pre | Thiệp Cưới Ảnh Vàng Ấm Kèm Nhạc | (không có) | reveal |
| 86 | ThiepCuoi28Pre | thiep-cuoi-28-pre | Thiệp Cưới Song Hỷ Lớn Ảnh Cắt Viền | (không có) | reveal |
| 87 | ThiepCuoi29Pre | thiep-cuoi-29-pre | Thiệp Cưới Chibi Cầu Hôn Album Ảnh | (không có) | reveal |
| 88 | ThiepCuoi3 | thiep-cuoi-3 | Thiệp Cưới Bóng Bay Đỏ Hoa Hồng | (không có) | reveal |
| 89 | ThiepCuoi30Pre | thiep-cuoi-30-pre | Thiệp Cưới Truyện Tranh Vàng Wedding Day | (không có) | reveal |
| 90 | ThiepCuoi31Pre | thiep-cuoi-31-pre | Thiệp Cưới Hoàng Hôn Váy Đen | (không có) | reveal |
| 91 | ThiepCuoi32Pre | thiep-cuoi-32-pre | Thiệp Cưới Tay Trong Tay Công Viên | (không có) | reveal |
| 92 | ThiepCuoi33Pre | thiep-cuoi-33-pre | Thiệp Cưới Cổ Điển Groom Bride | (không có) | reveal |
| 93 | ThiepCuoi34Pre | thiep-cuoi-34-pre | Thiệp Cưới Long Time No See | (không có) | reveal |
| 94 | ThiepCuoi36Pre | thiep-cuoi-36-pre | Thiệp Cưới Hoạt Hình Mời Ăn Cỗ | (không có) | reveal |
| 95 | ThiepCuoi37Pre | thiep-cuoi-37-pre | Thiệp Cưới Poster Phim Nâu Trầm | (không có) | reveal |
| 96 | ThiepCuoi38Pre | thiep-cuoi-38-pre | Thiệp Cưới Ngoài Trời Our Love | (không có) | reveal |
| 97 | ThiepCuoi39Pre | thiep-cuoi-39-pre | Thiệp Cưới Hoạ Tiết Góc Đỏ Chuyện Chúng Mình | (không có) | reveal |
| 98 | ThiepCuoi4 | thiep-cuoi-4 | Thiệp Cưới Rừng Thông Tối Màu | (không có) | reveal |
| 99 | ThiepCuoi40Pre | thiep-cuoi-40-pre | Thiệp Cưới Đỏ Thắm Khung Vòm Ánh Kim | (không có) | reveal |
| 100 | ThiepCuoi41Pre | thiep-cuoi-41-pre | Thiệp Cưới Paris Polaroid Đếm Ngược | (không có) | reveal |
| 101 | ThiepCuoi42Pre | thiep-cuoi-42-pre | Thiệp Cưới Máy Ảnh Phim Cổ Điển | (không có) | reveal |
| 102 | ThiepCuoi43Pre | thiep-cuoi-43-pre | Thiệp Cưới Vượt Qua Các Vì Sao | (không có) | reveal |
| 103 | ThiepCuoi44Pre | thiep-cuoi-44-pre | Thiệp Cưới Giới Thiệu Ông Xã Bà Xã | (không có) | reveal |
| 104 | ThiepCuoi45Pre | thiep-cuoi-45-pre | Thiệp Cưới Trình Phát Nhạc Lucky | (không có) | reveal |
| 105 | ThiepCuoi46Pre | thiep-cuoi-46-pre | Thiệp Cưới Better Man Chữ Đỏ | (không có) | reveal |
| 106 | ThiepCuoi47Pre | thiep-cuoi-47-pre | Thiệp Cưới Vòm Be Bốn Mùa | (không có) | reveal |
| 107 | ThiepCuoi48Pre | thiep-cuoi-48-pre | Thiệp Cưới Đồi Cỏ Mặt Trời Mặt Trăng | (không có) | reveal |
| 108 | ThiepCuoi49Pre | thiep-cuoi-49-pre | Thiệp Cưới Song Hỷ Đỏ Trắng Hiện Đại | (không có) | reveal |
| 109 | ThiepCuoi5 | thiep-cuoi-5 | Thiệp Cưới Xanh Lục Hoa Hồng Trắng | (không có) | reveal |
| 110 | ThiepCuoi50Pre | thiep-cuoi-50-pre | Thiệp Cưới Thư Pháp Vàng Nền Đỏ | (không có) | reveal |
| 111 | ThiepCuoi51Pre | thiep-cuoi-51-pre | Thiệp Cưới Giấy Xé Đỏ Cắt Dán | (không có) | reveal |
| 112 | ThiepCuoi52Pre | thiep-cuoi-52-pre | Thiệp Cưới Chuyển Sắc Hồng Đỏ Vang | (không có) | reveal |
| 113 | ThiepCuoi53Pre | thiep-cuoi-53-pre | Thiệp Cưới Hoàng Hôn Trái Tim Đỏ | (không có) | reveal |
| 114 | ThiepCuoi54Pre | thiep-cuoi-54-pre | Thiệp Cưới Lễ Vu Quy Nụ Cười | (không có) | reveal |
| 115 | ThiepCuoi55Pre | thiep-cuoi-55-pre | Thiệp Cưới Vòm Đỏ Welcome Song Hỷ | (không có) | reveal |
| 116 | ThiepCuoi56Pre | thiep-cuoi-56-pre | Thiệp Cưới Chữ In Tối Giản Trắng | (không có) | reveal |
| 117 | ThiepCuoi57Pre | thiep-cuoi-57-pre | Thiệp Cưới Ban Công Đen Trắng | (không có) | reveal |
| 118 | ThiepCuoi58Pre | thiep-cuoi-58-pre | Thiệp Cưới Cầu Thang Cổ Điển Kem | (không có) | reveal |
| 119 | ThiepCuoi59Pre | thiep-cuoi-59-pre | Thiệp Cưới Khung Xám Hoa Rum Trắng | (không có) | reveal |
| 120 | ThiepCuoi60Pre | thiep-cuoi-60-pre | Thiệp Cưới We Get Married Vườn Xanh | (không có) | reveal |
| 121 | ThiepCuoi61Pre | thiep-cuoi-61-pre | Thiệp Cưới Nắng Chiều Thư Pháp | (không có) | reveal |
| 122 | ThiepCuoi62Pre | thiep-cuoi-62-pre | Thiệp Cưới Chữ Hoạt Hình Vui Nhộn | (không có) | reveal |
| 123 | ThiepCuoi63Pre | thiep-cuoi-63-pre | Thiệp Cưới Phượng Hoàng Cắt Giấy Đỏ | invitation-card | reveal |
| 124 | ThiepCuoi64Pre | thiep-cuoi-64-pre | Thiệp Cưới Ren Trắng Mộng Mơ | curtain | reveal |
| 125 | ThiepCuoi65Pre | thiep-cuoi-65-pre | Thiệp Cưới Thư Pháp Vàng Lâu Rồi Không Gặp | curtain | reveal |
| 126 | ThiepCuoi66Pre | thiep-cuoi-66-pre | Thiệp Cưới Cổ Phục Đỏ Lồng Đèn | (không có) | reveal |
| 127 | ThiepCuoi67Pre | thiep-cuoi-67-pre | Thiệp Cưới Trọn Vẹn Song Hỷ Đỏ | (không có) | reveal |
| 128 | ThiepCuoi68Pre | thiep-cuoi-68-pre | Thiệp Cưới Nhà Có Hỷ Phim Cổ | (không có) | reveal |
| 129 | ThiepCuoi69Pre | thiep-cuoi-69-pre | Thiệp Cưới Nét Vẽ Tay Đồng Cỏ | curtain | reveal |
| 130 | ThiepCuoi70Basic | thiep-cuoi-70-basic | Thiệp Cưới Vườn Hoa Trắng Thanh Nhã | (không có) | reveal |
| 131 | ThiepCuoi71Pre | thiep-cuoi-71-pre | Thiệp Cưới Trình Phát Nhạc Ngọt Ngào | (không có) | reveal |
| 132 | ThiepCuoi72Pre | thiep-cuoi-72-pre | Thiệp Cưới Lá Xanh Thẫm Chữ Ký | invitation-card | reveal |
| 133 | ThiepCuoi73Pre | thiep-cuoi-73-pre | Thiệp Cưới Sticker Hồng Chúng Mình Cưới | (không có) | reveal |
| 134 | ThiepCuoi74Pre | thiep-cuoi-74-pre | Thiệp Cưới Bóng Lá Xám Tro | (không có) | reveal |
| 135 | ThiepCuoi75Pre | thiep-cuoi-75-pre | Thiệp Cưới Love Is Long Đồi Mây | (không có) | reveal |
| 136 | ThiepCuoi76Pre | thiep-cuoi-76-pre | Thiệp Cưới Nhật Ký Đồi Xanh | (không có) | reveal |
| 137 | ThiepCuoi77Pre | thiep-cuoi-77-pre | Thiệp Cưới Nền Đỏ Love Song Hỷ | (không có) | reveal |
| 138 | ThiepCuoi78Pre | thiep-cuoi-78-pre | Thiệp Cưới Thư Pháp Hoa Ngữ | (không có) | reveal |
| 139 | ThiepCuoi80Basic | thiep-cuoi-80-basic | Thiệp Cưới Hoạt Hình Song Hỷ Cam | (không có) | reveal |
| 140 | ThiepCuoi81Pre | thiep-cuoi-81-pre | Thiệp Cưới Tranh Vẽ Đỏ Đô | (không có) | reveal |
| 141 | ThiepCuoi82New | thiep-cuoi-82-new | Hương Sen | (không có) | reveal |
| 142 | ThiepCuoi83Pre | thiep-cuoi-83-pre | Thiệp Cưới Happy Wedding Tối Giản | (không có) | reveal |
| 143 | ThiepCuoi84Pre | thiep-cuoi-84-pre | Thiệp Cưới Studio Cổ Điển Trắng | (không có) | reveal |
| 144 | ThiepCuoi85Pre | thiep-cuoi-85-pre | Thiệp Cưới Save The Date Chữ Đen Cá Tính | (không có) | reveal |
| 145 | ThiepCuoi86Pre | thiep-cuoi-86-pre | Thiệp Cưới Rừng Xanh Khăn Voan | (không có) | reveal |
| 146 | ThiepCuoi87Pre | thiep-cuoi-87-pre | Thiệp Cưới Nắng Vàng Voan Bay | (không có) | reveal |
| 147 | ThiepCuoi88Pre | thiep-cuoi-88-pre | Thiệp Cưới Tranh Vẽ Song Hỷ Đĩa Than | (không có) | reveal |
| 148 | ThiepCuoi89Pre | thiep-cuoi-89-pre | Thiệp Cưới Khung Đỏ Nét Doodle | (không có) | reveal |
| 149 | ThiepCuoi90Pre | thiep-cuoi-90-pre | Thiệp Cưới Hoa Hồng Lồng Kính | (không có) | reveal |
| 150 | ThiepCuoi91Premium | thiep-cuoi-91-premium | Thiệp Cưới Mạng Xã Hội Marry You | (không có) | reveal |
| 151 | ThiepCuoi92Premium | thiep-cuoi-92-premium | Thiệp Cưới Hoa Ngữ Doodle Đáng Yêu | (không có) | reveal |
| 152 | ThiepCuoi93Basic | thiep-cuoi-93-basic | Thiệp Cưới Tranh Vẽ Khiêu Vũ Đỏ Gạch | invitation-card | reveal |
| 153 | ThiepCuoi94Premium | thiep-cuoi-94-premium | Thiệp Cưới Màu Nước Vườn Hoa Dạo Bước | (không có) | reveal |
| 154 | ThiepCuoi95Premium | thiep-cuoi-95-premium | Thiệp Cưới Tranh Vẽ Hồ Xuân Vui Tươi | (không có) | reveal |
| 155 | ThiepCuoi96Premium | thiep-cuoi-96-premium | Thiệp Cưới Chữ Viết Tay Đỏ Rượu | (không có) | reveal |
| 156 | ThiepCuoi97Premium | thiep-cuoi-97-premium | Thiệp Cưới Tạp Chí Đen Trắng | (không có) | reveal |
| 157 | ThiepCuoi98Premium | thiep-cuoi-98-premium | Thiệp Cưới Rừng Thu Vàng Be | (không có) | reveal |
| 158 | ThiepCuoi99Premium | thiep-cuoi-99-premium | Thiệp Cưới Save The Date Chữ Vàng | (không có) | reveal |
| 159 | ThiepCuoiDo07Pre | thiep-cuoi-do-07-pre | Thiệp Cưới Đỏ Kim Tuyến Về Chung Một Nhà | (không có) | reveal |
| 160 | ThiepCuoiDo08Pre | thiep-cuoi-do-08-pre | Thiệp Cưới Đỏ Đô Chữ Vàng Thanh Lịch | (không có) | reveal |
| 161 | ThiepCuoiDoBasic | thiep-cuoi-do-basic | Đỏ Basic | (không có) | reveal |
| 162 | ThiepCuoiDoTruyenThong07 | thiep-cuoi-do-truyen-thong-07 | Đỏ Truyền Thống | (không có) | reveal |
| 163 | ThiepCuoiRongLam | thiep-cuoi-rong-lam | Thiệp Cưới Rồng Lam | invitation-card | reveal |
| 164 | ThiepCuoiRongXanh | thiep-cuoi-rong-xanh | Thiệp Cưới Rồng Xanh | invitation-card | reveal |
| 165 | ThiepCuoiXanhTrend19Pre | thiep-cuoi-xanh-trend-19-pre | Thiệp Cưới Xanh Ngọc Khung Vòm Lá | (không có) | reveal |
| 166 | ThiepHong2 | thiep-hong-2 | Thiệp Hồng | split-envelope | reveal |
| 167 | ThiepThuTinhDoiTa | thiep-thu-tinh-doi-ta | Thiệp Thư Tình Đôi Ta | door | reveal |
| 168 | ThoTinh2 | tho-tinh-2 | Thơ Tình | split-envelope | reveal |
| 169 | VelvetNoirVeDepQuyPhai | velvet-noir-ve-dep-quy-phai | Velvet Noir - Vẻ Đẹp Quý Phái | split-envelope | reveal |
| 170 | VongLapLangMan | vong-lap-lang-man | Vòng Lặp Lãng Mạn | curtain | reveal |
| 171 | VuiCuoi | vui-cuoi | Vui Cưới | split-envelope | reveal |
| 172 | XanhReuThanhLich | xanh-reu-thanh-lich | Xanh rêu thanh lịch | photo-strip | reveal |
