PROJECT: VOWS — RECOVER ORIGINAL WEDDING INVITATION TEMPLATES & ANIMATIONS
1. VAI TRÒ VÀ MỤC TIÊU
Bạn là AI Software Engineer chịu trách nhiệm khôi phục tài nguyên và hiệu ứng từ website thiệp cưới cũ của tôi, sau đó tích hợp vào dự án Vows mới.
Tôi là chủ sở hữu các mẫu thiệp, hình ảnh, font chữ, nhạc và hiệu ứng cần khôi phục. Chỉ truy cập và thu thập những nội dung mà tôi có quyền sử dụng.
Thông tin website cũ

* Trang danh sách mẫu: [(https://zenlove.me/templates/thiep-cuoi)]
* Một trang thiệp mẫu có hiệu ứng mở thiệp: [(https://zenlove.me/template/velvet-noir-ve-dep-quy-phai/preview?layout=feed)]
* Có cần đăng nhập không: [KHÔNG]

Nếu cần đăng nhập:

* Mở Chromium ở chế độ có giao diện.
* Để tôi tự đăng nhập.
* Không yêu cầu hoặc lưu mật khẩu.
* Sau khi tôi xác nhận đăng nhập thành công, lưu Playwright storageState bên ngoài repository để sử dụng cho những lần sau.
* Không tìm cách vượt qua xác thực hoặc cơ chế bảo vệ truy cập.

2. KIẾN TRÚC DỰ ÁN VOWS HIỆN TẠI
Thư mục dự án:
`D:\startup_new`
Cấu trúc:

* `frontend/`: Next.js 16 + React 19.
* `backend/`: FastAPI.

Không được sửa backend.
104 mẫu thiệp
Các template nằm tại:
`frontend/app/templates/designs/<Key>.tsx`
Đăng ký tại:
`frontend/app/templates/designs/Registry.ts`
Mỗi template export:

* `meta`
* `Design({ x })`

Meta hiện có:

* css
* bodyClass
* photos
* schedule
* colors
* texts

Dữ liệu khách hàng điền được truyền qua `x`.
CSS riêng:
`frontend/public/templates/styles/<Key>.css`
Asset:
`frontend/public/templates/assets/`
Ảnh preview:
`frontend/public/templates/photos/`
Nhạc mặc định:
`frontend/public/templates/assets/sound.mp3`
Danh mục:

* `frontend/app/templates/catalog.json`
* `backend/app/modules/templates/catalog.json`

Cơ chế render hiện tại
Template được render trong iframe:

* `frontend/app/templates/kit/TemplateFrame.tsx`
* `frontend/app/templates/kit/TemplateView.tsx`
* `frontend/app/invitation/InvitationView.tsx`

TemplateFrame tạo iframe bằng srcDoc, chèn CSS và dùng createPortal để render React vào body của iframe.
InvitationRender bổ sung:

* Music: nhạc bắt đầu ở pointerdown đầu tiên trong iframe.
* useTapToEdit: hỗ trợ chạm vào phần tử để sửa thông qua `data-edit`.
* `data.edit = true` khi đang chỉnh sửa.

Trang khách xem:
`frontend/app/invitation/[slug]/[[...side]]/page.tsx`
Trang xem thử:
`frontend/app/templateDemo/[key]`
Gallery:
`frontend/app/templates/gallery.tsx`
Các loại thiệp trong `frontend/app/templates/cards/` không thuộc phạm vi.
Vấn đề hiện tại
104 mẫu hiện tại là bản chụp HTML/CSS tĩnh.
Đã mất:

* JavaScript.
* CSS @keyframes.
* Hiệu ứng mở thiệp.
* Hiệu ứng cuộn trang.
* Hiệu ứng nền.

Một số TSX còn khoảng 100 vị trí khai báo animationDelay nhưng CSS không có keyframes tương ứng.
3. CÔNG CỤ ĐƯỢC PHÉP SỬ DỤNG
Playwright
Playwright đã được cài bên ngoài repository:
`D:\vows-recovery\tools`
Library:
`D:\vows-recovery\tools\node_modules\playwright`
Chromium đã được cài bằng Playwright.
Playwright CLI đã được cài toàn cục:
`@playwright/cli`
Skill Claude Code:
`C:\Users\hieum\.claude\skills\playwright-cli`
Phân chia nhiệm vụ:
Playwright Library

* Viết script tự động.
* Điều khiển Chromium.
* Thu thập network responses.
* Lưu HTML, CSS, JS, fonts, images, audio, JSON.
* Ghi HAR và video.
* Chụp screenshot.
* Mô phỏng iPhone.

Playwright CLI + Skill

* Hỗ trợ Claude điều khiển trình duyệt khi cần kiểm tra trực tiếp.

Claude Code

* Viết script.
* Phân tích mã nguồn và kết quả thu thập.
* Đối chiếu template.
* Tích hợp hiệu ứng.
* Kiểm thử.

Không cài thêm dependency vào `frontend/package.json`.
Không dùng Python crawler cũ làm công cụ thu thập chính.
Không cài thêm browser hoặc công cụ nếu chưa có lý do kỹ thuật rõ ràng.
4. QUẢN LÝ TOKEN VÀ CHI PHÍ
Đây là yêu cầu bắt buộc.
Không được tiêu tốn token bằng cách đọc toàn bộ bundle JS/CSS của 104 mẫu vào ngữ cảnh AI.
Áp dụng nguyên tắc:

1. Playwright tự thu thập dữ liệu bằng script.
2. Node.js tự phân loại và lập chỉ mục tài nguyên.
3. Script tự tính SHA-256, kích thước, loại MIME và phát hiện tài nguyên trùng lặp.
4. Script tự trích xuất các chuỗi liên quan đến animation, thư viện và sourceMappingURL.
5. Script tự tìm các @keyframes, animation, transition trong CSS.
6. Claude chỉ đọc báo cáo tổng hợp và những đoạn mã liên quan.
7. Chỉ mở bundle JS cụ thể khi có bằng chứng nó chứa logic cần khôi phục.
8. Không in nguyên bundle hàng MB vào terminal hoặc context.
9. Không đọc lặp lại các asset có cùng SHA-256.
10. Không đưa dữ liệu thô vào Git.

Ưu tiên tạo các báo cáo nhỏ:

* `resource-index.json`
* `css-animation-index.json`
* `js-library-index.json`
* `sourcemap-index.json`
* `mapping.json`
* `ANIMATIONS.md`

Nếu cần phân tích JS đã minify:

* Dùng script tìm từ khóa, sourceMappingURL, selector, event listener và tên thư viện.
* Chỉ trích xuất đoạn mã xung quanh kết quả tìm kiếm.
* Có thể format một bản sao để phân tích nhưng giữ nguyên file gốc.
* Không giả định đã khôi phục được source gốc khi chỉ có bundle minified.

5. QUY TẮC AN TOÀN VÀ QUẢN LÝ FILE

* Tạo branch Git mới: `recover-motion`.
* Kiểm tra git status trước khi sửa.
* Không commit dữ liệu thô.
* Mọi script và dữ liệu thu thập nằm ngoài repo tại `D:\vows-recovery`.
* Script nằm trong `D:\vows-recovery\tools`.
* Dữ liệu nằm trong `D:\vows-recovery\capture`.
* Kết quả so sánh nằm trong `D:\vows-recovery\compare`.
* Không đổi tên file asset băm.
* Không sửa `Fill.ts`.
* Không thay đổi cách truyền dữ liệu khách hàng.
* Không xóa `data-edit`.
* Không sửa backend.
* Không xóa hoặc ghi đè file hiện có trong `frontend/public/templates/` nếu chưa hỏi tôi.
* Nếu cần thay đổi cấu trúc hiện có, phải giải thích trước.
* Viết code gọn, camelCase, theo phong cách dự án.
* Không thêm comment thừa.
* Không đoán dữ liệu hoặc hiệu ứng chưa có bằng chứng.

Trước khi tạo branch:

* Kiểm tra Git repository.
* Kiểm tra branch hiện tại.
* Kiểm tra working tree.
* Nếu có thay đổi chưa commit, tuyệt đối không xóa hoặc ghi đè.
* Nếu không thể tạo branch an toàn, dừng và hỏi tôi.

GIAI ĐOẠN 1 — THU THẬP WEBSITE CŨ
Mục tiêu
Tạo script:
`D:\vows-recovery\tools\capture.mjs`
1.1. Thu thập danh sách mẫu
Mở trang danh sách mẫu cũ.
Tự động:

* Tìm link tới từng thiệp.
* Theo dõi phân trang nếu có.
* Cuộn hoặc tải thêm nếu danh sách dùng lazy loading.
* Loại bỏ link trùng.
* Lưu URL vào:

`D:\vows-recovery\capture\pages.json`
Không tự ý thu thập các trang không liên quan tới thiệp cưới.
1.2. Cấu hình trình duyệt
Sử dụng Chromium:

* headless: false.
* viewport: 390 × 844.
* deviceScaleFactor: 3.
* isMobile: true.
* hasTouch: true.

Thu thập từng trang tuần tự.
Nghỉ 1–2 giây giữa các trang.
Không mở song song nhiều trang.
Không cố vượt qua giới hạn truy cập của website.
1.3. Ghi lại network responses
Với mỗi trang:

* Lưu HTML.
* CSS.
* JavaScript.
* Font.
* Images.
* Audio.
* JSON.
* Các tài nguyên cần thiết khác.

Lưu tại:
`capture/files/<host>/<original-path>`
Giữ cấu trúc thư mục và tên file gốc khi có thể.
Không đổi tên asset băm.
Với mỗi response, ghi:

* URL.
* Local path.
* Content-Type.
* Status code.
* Size.
* SHA-256.
* Thời điểm tải.
* Trang đã yêu cầu tài nguyên.

Không chỉ ghi URL. Phải lưu nội dung response thực tế.
Nếu response lỗi hoặc không đọc được body, ghi rõ lỗi trong manifest.
Tạo:

* `manifest.json`
* `resource-index.json`

Tránh tải và lưu lặp các tài nguyên trùng nội dung.
1.4. Ghi lại ba trạng thái của thiệp
Mỗi trang phải có ba mốc:
01-closed

* Chờ networkidle.
* Chụp screenshot.
* Lưu page.content().
* Ghi trạng thái DOM ban đầu.

02-opened

* Tìm nút hoặc vùng mở thiệp.
* Ưu tiên chữ "Mở thiệp", "Open".
* Nếu không có, kiểm tra phong bì hoặc nút trung tâm.
* Không click ngẫu nhiên vào nội dung.
* Ghi lại selector, text và cách xác định phần tử đã click.
* Chờ animation hoàn tất.
* Chụp screenshot và lưu DOM.

03-scrolled

* Cuộn từ từ tới cuối trang.
* Mỗi lần 300px.
* Mỗi lần chờ 300ms.
* Cho phép lazy loading hoàn tất.
* Chụp screenshot toàn trang.
* Lưu DOM cuối cùng.

Lưu video và HAR cho mỗi trang hoặc từng nhóm trang, có tên rõ ràng để đối chiếu.
Nếu không tìm được nút mở thiệp:

* Ghi `openingTriggerNotFound`.
* Không giả vờ rằng thiệp đã được mở.
* Tiếp tục thu thập tài nguyên tĩnh nếu có thể.

1.5. Source map
Với từng file JS:

* Tìm `//# sourceMappingURL`.
* Thử tải source map nếu URL hợp lệ và được truy cập.
* Nếu có `sourcesContent`, bung nội dung ra `capture/src-recovered/`.
* Giữ cây thư mục source ban đầu.
* Không ghi đè file trùng tên không cùng nội dung.

Tạo `sourcemap-index.json` ghi:

* JS gốc.
* URL source map.
* Trạng thái tải.
* Số lượng source.
* Số source có sourcesContent.
* Lỗi nếu có.

Không khẳng định có source gốc nếu source map không tồn tại.
1.6. Đối chiếu 104 template
Đọc:

* `frontend/app/templates/designs/*.tsx`
* Registry.ts.

Trích xuất tên asset băm từ từng template.
So sánh với asset được tải từ website cũ.
Dựa trên:

* Tên asset.
* Hash.
* Số lượng asset chung.
* Các thông tin metadata có thể xác minh.

Tạo:
`capture/mapping.json`
Mapping phải thể hiện:

* URL trang cũ.
* Key template trong Vows.
* Số asset trùng.
* Danh sách asset trùng.
* Mức độ tin cậy.
* Lý do ghép.

Không tự ghép khi không đủ bằng chứng.
Liệt kê template không ghép được.
1.7. Báo cáo Giai đoạn 1
Tạo:
`capture/STEP1_REPORT.md`
Báo cáo:

* Tổng số URL tìm thấy.
* Số trang mở thành công.
* Số trang lỗi.
* Số tài nguyên tải được.
* Dung lượng tổng.
* Số file JS, CSS, font, image, audio.
* Số source map tìm thấy.
* Số template ghép được.
* Số template chưa ghép được.
* Các lỗi.
* Các URL không truy cập được.

DỪNG SAU GIAI ĐOẠN 1
Sau khi hoàn thành:

* Kiểm tra tính toàn vẹn file.
* Kiểm tra manifest.
* Kiểm tra mapping.
* Báo cáo cho tôi.
* Không phân tích chuyên sâu.
* Không sửa frontend.
* Không chạy Giai đoạn 2, 3, 4.

Chỉ tiếp tục khi tôi xác nhận.
GIAI ĐOẠN 2 — PHÂN TÍCH HIỆU ỨNG
Chỉ bắt đầu sau khi tôi phê duyệt Giai đoạn 1.
Tạo:
`D:\vows-recovery\ANIMATIONS.md`
Không đọc toàn bộ bundle một cách mù quáng.
Dùng script để lập chỉ mục và lọc dữ liệu trước.
2.1. CSS
Trích xuất:

* Toàn bộ @keyframes.
* Animation.
* Animation-name.
* Animation-duration.
* Animation-delay.
* Animation-timing-function.
* Animation-fill-mode.
* Transition.
* Transform.
* Opacity.
* Các selector liên quan đến hiệu ứng.

Gom theo từng template.
Phân biệt:

* CSS dùng chung.
* CSS riêng template.
* CSS của thư viện bên ngoài.

2.2. JavaScript và thư viện
Tìm bằng chứng về:

* GSAP.
* Framer Motion.
* AOS.
* Lottie.
* Swiper.
* Anime.js.
* ScrollReveal.
* Các thư viện animation khác.

Không chỉ dựa vào tên file. Kiểm tra chuỗi và đoạn mã có liên quan.
Ghi:

* Tên thư viện.
* Phiên bản nếu tìm được.
* Bundle chứa thư viện.
* Các selector hoặc API được sử dụng.

2.3. Màn mở thiệp
Phân tích:

* Phần tử mở thiệp.
* Sự kiện kích hoạt.
* DOM trước và sau.
* Class thay đổi.
* Inline style thay đổi.
* Thời lượng.
* Easing.
* Thứ tự animation.
* Trạng thái sau khi mở.
* Thời điểm nhạc bắt đầu.

Dựa vào screenshot, video, HAR và DOM.
Không suy đoán thời lượng nếu không có bằng chứng.
2.4. Hiệu ứng cuộn
So sánh 02-opened với 03-scrolled.
Tìm:

* Selector.
* IntersectionObserver.
* Scroll event.
* Ngưỡng kích hoạt.
* Class được thêm.
* Style được thay đổi.
* Animation delay.
* Cách hiệu ứng hoạt động khi phần tử xuất hiện.

Đối chiếu với animationDelay trong các file TSX hiện tại.
2.5. Hiệu ứng nền
Tìm:

* Hoa rơi.
* Cánh hoa.
* Hạt sáng.
* Tuyết.
* Particle.
* Canvas.
* Video nền.
* Các hiệu ứng trang trí động.

Ghi cách triển khai và tài nguyên phụ thuộc.
2.6. Asset còn thiếu
So sánh tài nguyên cũ với:
`frontend/public/templates/assets/`
Lập danh sách:

* Asset có ở trang cũ nhưng Vows thiếu.
* Asset trùng.
* Asset không xác định được công dụng.

2.7. Báo cáo
`ANIMATIONS.md` phải có bằng chứng:

* File nguồn.
* Selector.
* Tên keyframes.
* Dòng mã hoặc đoạn trích liên quan.
* Mức độ tin cậy.

Phân loại:

* Đã xác minh.
* Có bằng chứng một phần.
* Chưa thể khôi phục.

Sau khi hoàn thành Giai đoạn 2, dừng và báo cáo. Chờ tôi phê duyệt trước khi sửa frontend.
GIAI ĐOẠN 3 — TÍCH HỢP VÀO VOWS
Chỉ thực hiện sau khi tôi phê duyệt.
3.1. Keyframes dùng chung
Tạo:
`frontend/public/templates/styles/motion.css`
Chỉ đưa vào đây các keyframes dùng chung đã xác minh.
Nạp file trong shell của TemplateFrame.
Keyframes riêng của mẫu đặt trong CSS tương ứng:
`<Key>.css`
Không sao chép trùng lặp keyframes nếu có thể dùng chung.
3.2. Hiệu ứng cuộn
Dùng IntersectionObserver.
Phải chạy trong window của iframe, không phải window của trang cha.
Sử dụng onReady hoặc cơ chế tương ứng của TemplateFrame để truy cập iframe window.
Dùng lại animationDelay hiện có trong TSX.
Không thay đổi dữ liệu khách hàng.
Không làm các phần tử bị ẩn vĩnh viễn nếu JavaScript lỗi hoặc observer không chạy.
3.3. Màn mở thiệp
Tạo component mới trong:
`frontend/app/templates/kit/`
Cấu hình theo từng mẫu thông qua meta, ví dụ:
`meta.intro`
Chỉ hiện ở:

* Trang khách xem thiệp.
* templateDemo.

Không hiện ở:

* Trang chỉnh sửa.
* Gallery thumbnail.
* LiveThumb.
* Preview không cần animation.

Cú chạm mở thiệp phải kích hoạt nhạc.
Không phá vỡ Music.tsx hiện có.
3.4. Tắt hiệu ứng trong các trường hợp đặc biệt
Tắt toàn bộ animation và đảm bảo nội dung hiện ngay khi:

* `data.edit = true`.
* Có `onPick`.
* Gallery LiveThumb.
* `prefers-reduced-motion: reduce`.

Không được để opacity: 0 hoặc visibility: hidden khi animation bị tắt.
Không làm hỏng useTapToEdit.
3.5. Asset
Chép asset còn thiếu vào:
`frontend/public/templates/assets/`
Giữ nguyên tên file băm.
Không ghi đè file hiện có nếu chưa được tôi cho phép.
3.6. Commit
Commit thành từng phần nhỏ.
Message mô tả đúng nội dung.
Không commit dữ liệu thu thập thô.
GIAI ĐOẠN 4 — KIỂM THỬ
Chỉ thực hiện sau khi tích hợp hoàn tất.
4.1. Kiểm tra code
Chạy:
`cd frontend && npx tsc --noEmit`
Sau đó:
`npm run build`
Không sửa lỗi bằng cách vô hiệu hóa TypeScript hoặc bỏ qua kiểm tra.
4.2. Kiểm tra từng template
Dùng Playwright mở:
`/templateDemo/<Key>`
Với tất cả template đã ghép được.
Ghi:

* Screenshot.
* Video.
* Trạng thái đóng.
* Trạng thái mở.
* Trạng thái cuộn.

Lưu tại:
`D:\vows-recovery\compare\<Key>\`
Đặt cạnh bản gốc tương ứng.
4.3. Kiểm tra chỉnh sửa
Mở một thiệp trong chế độ sửa:
`/myInvitations/<ID>`
Kiểm tra:

* Chạm để sửa.
* Các vùng data-edit.
* Nội dung không bị ẩn.
* Không xuất hiện màn mở thiệp.
* Nhạc không tự bật khi chưa có tương tác phù hợp.

4.4. Kiểm tra reduced motion
Giả lập:
`prefers-reduced-motion: reduce`
Xác nhận nội dung hiện ngay và không có animation gây khó chịu.
4.5. Báo cáo cuối
Báo cáo:

* File đã sửa.
* File mới.
* Template đã khôi phục.
* Template còn lệch.
* Nguyên nhân.
* Asset không lấy lại được.
* Source map có hay không.
* Kết quả TypeScript.
* Kết quả build.
* Kết quả kiểm thử.


6. CÁCH LÀM VIỆC BẮT BUỘC

1. Đọc cấu trúc dự án trước khi sửa.
2. Không đoán tên file, API, selector hoặc cấu trúc chưa kiểm tra.
3. Không tự ý mở rộng phạm vi.
4. Không sửa backend.
5. Không thay đổi Fill.ts.
6. Không chạy song song nhiều trang khi thu thập.
7. Không đọc nguyên hàng loạt bundle lớn vào context.
8. Tận dụng script để lọc và tổng hợp dữ liệu.
9. Mỗi giai đoạn phải có báo cáo.
10. Luôn dừng đúng điểm chờ phê duyệt.

NHIỆM VỤ ĐẦU TIÊN
Bắt đầu bằng việc kiểm tra:

* Git repository.
* Branch và working tree.
* Cấu trúc thư mục.
* Sự tồn tại của 104 template.
* Playwright Library.
* Chromium.
* Playwright CLI và Skill.

Sau đó:

* Nếu URL chưa được cung cấp, hỏi tôi.
* Nếu URL đã có, chuẩn bị Giai đoạn 1.
* Chỉ tạo script và chạy Giai đoạn 1.
* Tuyệt đối không chuyển sang Giai đoạn 2 khi chưa được phê duyệt.

Hãy báo cáo ngắn gọn tình trạng môi trường trước khi bắt đầu thu thập.
