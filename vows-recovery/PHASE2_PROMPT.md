# PROMPT GIAI ĐOẠN 2 — PHÂN TÍCH HIỆU ỨNG (dán nguyên văn cho AI thực hiện)

Bạn là AI Software Engineer thực hiện **Giai đoạn 2 (chỉ phân tích)** của dự án khôi phục hiệu ứng thiệp cưới Vows.
Đọc `D:\startup_new\vows-recovery\RECOVERY_PLAN.md` mục "GIAI ĐOẠN 2" và mục 4–6 (token, an toàn, cách làm). Prompt này bổ sung bối cảnh đã có và quy tắc tiết kiệm token. Nếu mâu thuẫn, ưu tiên prompt này.

## 0. Ràng buộc cứng
- **Chỉ phân tích.** Không sửa `frontend/`, không sửa `backend/`, không sửa `Fill.ts`, không tạo commit, không đổi branch (đang ở `recover-motion`). Không chạy dev server, không cài dependency.
- Mọi script ở `D:\vows-recovery\tools\`, mọi kết quả ở `D:\vows-recovery\analysis\` và `D:\vows-recovery\ANIMATIONS.md`. Không ghi gì vào `D:\startup_new` ngoài việc đọc.
- **Không đụng giao diện của người dùng:** mọi đề xuất phải giữ nguyên diện mạo tĩnh hiện có của mẫu Vows; chỉ thêm hiệu ứng.
- Không đoán. Mỗi kết luận phải có bằng chứng (file, selector, tên keyframes, đoạn trích ngắn, hoặc số đo). Phân loại: **Đã xác minh / Có bằng chứng một phần / Chưa thể khôi phục**. Không nói đã có source gốc: không có source map nào.
- Shell là PowerShell trên Windows. Script là ESM `.mjs`, import `playwright` chỉ chạy được nếu file nằm trong `D:\vows-recovery\tools`.
- Dừng sau khi xong, báo cáo ngắn, chờ phê duyệt. Không bắt đầu Giai đoạn 3.

## 1. Quy tắc tiết kiệm token (bắt buộc)
1. **Không đọc bundle JS/CSS/HTML/HAR vào context.** Chỉ đọc kết quả script đã lọc. Mỗi lần in ra terminal tối đa ~60 dòng; dài hơn thì ghi file rồi `Select-Object -First/-Last`.
2. Viết script trước, đọc báo cáo sau. Script phải in ra **bảng đếm/tóm tắt**, ghi chi tiết vào `analysis\*.json`.
3. Dedupe theo SHA-256 (`capture\resource-index.json`). Không phân tích hai lần cùng một nội dung.
4. Phân tích **theo họ hiệu ứng**, không theo từng trang: chọn 1 trang đại diện mỗi họ, chạy đối chiếu, rồi chỉ kiểm tra ngoại lệ.
5. Không dùng subagent, không dùng codegraph cho dữ liệu capture (nó chỉ lập chỉ mục mã nguồn Vows). Không đọc ảnh trừ khi cần: **tối đa 8 ảnh** cho cả giai đoạn, ưu tiên JSON/DOM. Không mở video.
6. Không đọc lại thứ đã có trong prompt này (mục 2).
7. Script chạy lâu: chạy nền, ghi log ra file, chỉ đọc `Select-Object -Last 15`.
8. Nếu một script lỗi hai lần liên tiếp, dừng, ghi nguyên nhân, đổi cách. Không lặp lại nguyên lệnh.

## 2. Dữ liệu đã có (Giai đoạn 1 xong, đã kiểm tra toàn vẹn)
Gốc: `D:\vows-recovery\capture\`. Site cũ: zenlove.me. Điều kiện thu thập: Chromium 390x844, DSF 3, mobile, touch.
- `pages.json`: 219 trang `{slug,name,detailUrl,previewUrl}`.
- `pages-status.json`: theo slug: `status`, `trigger{method(text|overlayClass|envelopeClass),selector,text,gesture(tap|scratch),ancestorClasses,x,y}` hoặc `openingTriggerNotFound`, `scroll{scroller{kind,class},steps,tiles}`, `notes`.
- `pages\<slug>\`: `01-closed|02-opened|03-scrolled` mỗi cái có `.html` (DOM sau render, đã bỏ không cần đọc), `.json` (trạng thái DOM nhỏ), `.png`; thêm `03-scrolled-viewport.png`, `03-scrolled-tiles\tile-NN.png`.
  `.json` có: `htmlClass, bodyClass, bodyOverflow, scrollHeight, nodes, counts{img,video,audio,canvas,svg,iframe,script,style,link}, animations{total,running,infinite}, media[], openingLike[], zl{plays[],observers[]}` (và `trigger`, `triggerAfter` ở 02).
  `zl.plays` = thời điểm `HTMLMediaElement.play()` (ms từ khi tải trang). `zl.observers` = các `new IntersectionObserver` (threshold, rootMargin).
- `manifest.json`: 8.712 URL `{key,url,method,status,contentType,resourceType,fetchedAt,pages[],localPath,size,sha256,bodyViaRefetch?,error?}`. `resource-index.json`: 6.083 nội dung duy nhất `{sha256,size,contentType,kind,urls[],localPaths[],pages[]}`. File thật ở `capture\files\<host>\<path>` (trùng nội dung là hard link).
- `har\<slug>.har` (không có body), `video\<slug>.webm`. Chưa cần dùng ở bước đầu.
- `sourcemap-index.json`: 384 JS, **0 source map**. JS chỉ là bundle Next.js đã minify.
- `mapping.json`: 103 mẫu Vows ↔ trang cũ. Chỉ **6** mẫu ghép được (5 high, 1 medium): DoubleHappinessGreen↔song-hy-thanh-ngoc, DoubleHappinessRed↔song-hy-hong-lien, DoubleDragonBlue↔bich-ngoc, DoubleDragonRed↔chu-sa, ChibiRed↔thiep-cuoi-35-pre, DoubleDragonGreen↔chu-sa (medium). **97 mẫu Vows không có đối ứng; 214 trang cũ không có mẫu Vows** (đã thu thập đủ, chưa quyết định đưa vào Vows hay không).
- Ảnh chụp 103 mẫu Vows ở `compare\vows\<Key>.png` (chỉ để tham khảo).

Sự thật đã đo, không cần kiểm lại:
- 85/219 trang có màn mở thiệp (84 chạm, 1 cào); 134 trang không có (nội dung hiện ngay, nhạc tự phát khi tải).
- Họ màn mở thiệp theo class gốc của trigger: `ant-app` (31, kiểu cũ), `slr-root` (19), `door-opening-root` (14), `split-envelope-opening` (7), `page-root-container` (6), `photo-strip-root` (5), `photo-cover-root` (2), `scratch-card-root` (1). Phong bì cũ dùng `animated-envelope-component`/`envelope-container`.
- Asset hiệu ứng mở thiệp dùng chung ở `cdn.zenlove.me/assets/opening-effects/` (46 file: door-seals, split-envelope, door-bgs, themes, photo-strip, curtain-*, card-*).
- Nhạc: bật tại cú chạm mở thiệp (play() ngay sau click).
- Cuộn: khung cuộn là một element bên trong (`div.relative.overflow-x-hidden.custom-scrollbar.h-full`), không phải `document`. Reveal khi cuộn dùng `IntersectionObserver` threshold `0.1`, rootMargin `0px 0px -50px 0px` (khoảng 44 observer mỗi trang).
- CSS: 189 file duy nhất (~2 MB), 160 file từ `cdn-resource.zenlove.me` (CSS riêng mẫu), 24 từ `zenlove.me`. 384 JS duy nhất (~14 MB).
- Ảnh `02-opened.png` chụp ở vị trí cuộn hiện tại, có thể không phải đầu trang. Kiểm tra `triggerAfter` chỉ là thô.
- Phía Vows (đọc để hiểu đích, không sửa): mẫu render trong iframe (`kit/TemplateFrame.tsx` dùng `srcDoc` + `createPortal`), CSS riêng `public/templates/styles/<Key>.css`, asset ở `public/templates/assets/`. Mẫu Vows hiện là HTML/CSS tĩnh, đã mất keyframes/JS.

## 3. Việc cần làm (theo thứ tự, mỗi bước một script, có tóm tắt cuối)
**2.1 CSS** — `tools\css-animation-index.mjs`: lấy 189 CSS duy nhất, trích `@keyframes`, `animation*`, `transition*`, theo selector. Cách ổn định và không cần thư viện: nạp CSS vào một trang trống của Chromium (`<style>`) rồi đọc CSSOM (`CSSKeyframesRule`, `CSSStyleRule`). Gom theo: dùng chung / riêng mẫu / thư viện ngoài (Ant Design, swiper…). Gộp keyframes trùng (cùng tên + cùng nội dung). Ra `analysis\css-animation-index.json` và bảng đếm: số keyframes duy nhất, top tên dùng chung nhiều trang, keyframes riêng theo họ.
**2.2 JS và thư viện** — `tools\js-library-index.mjs`: quét 384 JS bằng chuỗi/regex đặc trưng (gsap, framer-motion, aos, lottie, swiper, anime, scrollreveal, IntersectionObserver, requestAnimationFrame, canvas, `animate(`…). Chỉ trích **đoạn quanh kết quả (≤200 ký tự)**. Ghi tên thư viện, phiên bản nếu có, bundle chứa, selector/API. Tìm bundle chứa logic các họ mở thiệp bằng class đã biết (`split-envelope`, `door-opening`, `slr-ui-open-button`, `photo-strip`, `scratch-card`…). Ra `analysis\js-library-index.json`. Chỉ mở một bundle cụ thể khi có bằng chứng; format bản sao (không sửa file gốc) rồi cắt đoạn liên quan, không in nguyên bundle.
**2.3 Màn mở thiệp** — gom 85 trang theo họ ở mục 2. Mỗi họ chọn 1 trang đại diện và làm:
 a) Script đối chiếu `01-closed.html` ↔ `02-opened.html`: tập class thêm/bớt, thay đổi inline style, phần tử bị gỡ (chỉ in tóm tắt).
 b) **Đo thời lượng/easing bằng bằng chứng:** viết `tools\opening-timing.mjs` mở lại **tối đa 8 trang đại diện** (tuần tự, nghỉ 1–2 giây, headless OK), cùng cấu hình thiết bị, click trigger đã biết trong `pages-status.json`, rồi sau click lấy `document.getAnimations()`: `animationName/transitionProperty`, target (selector ngắn), `duration`, `delay`, `easing`, `fill`, `startTime` tương đối, trong 8 giây. Không truy cập trang nào ngoài 8 trang này và không thu thập thêm tài nguyên. Ghi `analysis\opening-timing.json`.
 c) Ghi: phần tử mở, sự kiện kích hoạt, thứ tự animation, trạng thái cuối, thời điểm nhạc (từ `zl.plays`). Họ nào có cử chỉ khác (cào) thì ghi riêng.
**2.4 Cuộn** — So `02-opened` với `03-scrolled`: class/style được thêm cho phần tử reveal (tổng hợp theo tên class, đếm tần suất, không liệt kê từng phần tử), ngưỡng IntersectionObserver, `animation-delay` thấy được. Đối chiếu với `animationDelay` trong `D:\startup_new\frontend\app\templates\designs\*.tsx` (grep đếm theo file, không đọc cả file). Ra `analysis\scroll-reveal.json`.
**2.5 Hiệu ứng nền** — Quét DOM đã lưu (bằng script) tìm: canvas, video nền, SVG animate, class chứa petal/snow/sparkle/particle/falling/heart/confetti/glitter, animation `infinite`. Đếm theo họ/trang; ghi cách triển khai và tài nguyên phụ thuộc.
**2.6 Asset còn thiếu** — So `resource-index.json` với `D:\startup_new\frontend\public\templates\assets\` bằng SHA-256 (đọc file nhị phân bằng script, đừng liệt kê tên). Lập: asset có ở trang cũ mà Vows thiếu (ưu tiên `opening-effects/`, nhạc, font hiệu ứng), trùng, không rõ công dụng. Báo kích thước tổng. Không sao chép gì.
**2.7 Đề xuất áp dụng (chỉ đề xuất)** — Với 6 mẫu đã ghép: liệt kê hiệu ứng nguồn của từng mẫu. Với 97 mẫu còn lại: đề xuất **họ hiệu ứng gần nhất** theo kiểu thiết kế (không đổi giao diện), kèm mức tin cậy; đánh dấu rõ là chưa duyệt. Nêu rủi ro: hiệu ứng nào cần JS, hiệu ứng nào chỉ cần CSS, cái nào phụ thuộc asset không có ở Vows.

**2.8 Chuẩn bị bước sau (chỉ đề xuất, không làm):** lộ trình đã thống nhất với người dùng là: Giai đoạn 2 (phân tích, bạn đang làm) → 3a ghép thử hiệu ứng trên 6 mẫu Vows đã ghép được → 3b thí điểm chuyển 3–5 thiệp cũ thành mẫu Vows mới → quyết định có chuyển cả 214 thiệp dư hay không. Hãy:
 - Chốt thứ tự ghép thử cho 6 mẫu đã ghép: mẫu nào dễ kiểm chứng nhất (có `getAnimations` rõ, ít phụ thuộc JS) làm trước.
 - Đề xuất **3–5 thiệp cũ chưa có trong Vows để thí điểm chuyển đổi**, mỗi mẫu một họ mở thiệp khác nhau, ưu tiên cấu trúc DOM đơn giản (ít thư viện ảnh, ít widget). Với mỗi mẫu ghi: slug, họ, độ khó (thấp/vừa/cao) và lý do, các phần cần dọn (khung chat chúc mừng, RSVP, quà tặng, nút thích, chữ "Built with Zenlove", ảnh mẫu có watermark Zenlove), asset cần chép.
 - Lập tiêu chí phân loại 214 thiệp thành "chuyển được tự động / cần chỉnh tay / không chuyển được" (ví dụ phụ thuộc bản đồ, thư viện ảnh, video nền) và đếm sơ bộ bằng script nhẹ trên `pages\<slug>\03-scrolled.json`; không phân tích sâu từng trang.
 - Ghi rõ: mẫu mới có thể cần khai báo ở `backend/app/modules/templates/catalog.json`, nhưng kế hoạch cấm sửa backend nên **chưa được đụng**, chỉ nêu thành câu hỏi cho người dùng.

## 4. Sản phẩm
- `D:\vows-recovery\ANIMATIONS.md` (gọn, tối đa ~500 dòng; bảng + bằng chứng ngắn): mục theo 2.1–2.7, mỗi phát hiện có *file nguồn, selector, tên keyframes, đoạn trích ≤ 3 dòng, mức tin cậy*.
- `analysis\*.json` như trên và script trong `tools\`.
- Cuối `ANIMATIONS.md` có mục "Chưa thể khôi phục" và "Câu hỏi cần người dùng quyết định" (ít nhất: có đưa 214 thiệp dư vào Vows không; cách gán hiệu ứng cho 97 mẫu).

## 5. Báo cáo cuối (≤ 25 dòng)
Số keyframes duy nhất, số họ mở thiệp và thời lượng/easing đo được, thư viện animation tìm thấy (hoặc không có), cơ chế reveal, hiệu ứng nền, số asset thiếu và dung lượng, danh sách "chưa thể khôi phục", ước lượng độ khó từng họ (CSS-only hay cần JS) cho Giai đoạn 3. Rồi **dừng chờ phê duyệt**.
