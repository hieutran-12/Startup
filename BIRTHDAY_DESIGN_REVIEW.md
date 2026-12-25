# KetDuyen · Sinh Nhật · Kết quả rà soát

Prototype: `/design-lab/birthday` (chỉ chạy ở máy phát triển). Kiểm tra bằng Chromium tự động, ba cỡ: 1440×900, 768×1024, 390×844.

## 1. Danh sách màn hình

| # | Màn | Đường dẫn (sau `/design-lab/birthday`) | Máy tính | Điện thoại |
|---|---|---|---|---|
| 1 | Lối vào | `/` | [ảnh](birthday-design-review/desktop/01-entry.jpg) | [ảnh](birthday-design-review/mobile/01-entry.jpg) |
| 2 | Thư viện thiệp mời | `/invitations` | [ảnh](birthday-design-review/desktop/02-invitations.jpg) | [ảnh](birthday-design-review/mobile/02-invitations.jpg) |
| 3 | Tiệm quà (thiệp chúc) | `/greetings` | [ảnh](birthday-design-review/desktop/03-greetings.jpg) | [ảnh](birthday-design-review/mobile/03-greetings.jpg) |
| 4 | Xem trước mẫu | `/template/noTung` | [ảnh](birthday-design-review/desktop/04-preview.jpg) | [ảnh](birthday-design-review/mobile/04-preview.jpg) |
| 5 | Thư viện hiệu ứng | `/effects` | [ảnh](birthday-design-review/desktop/05-effects.jpg) | [ảnh](birthday-design-review/mobile/05-effects.jpg) |
| 6 | Trình sửa | `/editor` | [ảnh](birthday-design-review/desktop/06-editor.jpg) | [ảnh](birthday-design-review/mobile/06-editor.jpg) |
| 7 | Khách mời xem thiệp | `/invite` | [ảnh](birthday-design-review/desktop/07-invite.jpg) | [ảnh](birthday-design-review/mobile/07-invite.jpg) |
| 8 | Người nhận quà | `/greet` | [ảnh](birthday-design-review/desktop/08-greet.jpg) | [ảnh](birthday-design-review/mobile/08-greet.jpg) |
| 9 | Góc trò chơi | `/play` | [ảnh](birthday-design-review/desktop/09-play.jpg) | [ảnh](birthday-design-review/mobile/09-play.jpg) |
| + | Moodboard | `/moodboard` | [ảnh](birthday-design-review/desktop/10-moodboard.jpg) | [ảnh](birthday-design-review/mobile/10-moodboard.jpg) |

Ảnh máy tính bảng nằm trong `birthday-design-review/tablet/`.
Luồng: [trình sửa → khách mời](birthday-design-review/flow-invite.jpg) · [thiệp chúc trên điện thoại](birthday-design-review/flow-greet-mobile.jpg).

Ảnh tổng hợp: [máy tính](birthday-design-review/overview-desktop.jpg) · [điện thoại](birthday-design-review/overview-mobile.jpg).

## 2. Mười bốn trải nghiệm tương tác

[Trạng thái bắt đầu](birthday-design-review/effects-start.jpg) · [Trạng thái hoàn thành](birthday-design-review/effects-done.jpg)

| Trải nghiệm | Nhóm | Dùng cho | Thao tác | Bắt đầu → Tương tác → Hoàn thành |
|---|---|---|---|---|
| Phong Thư Dấu Sáp | Mở thiệp mời | Mời | Giữ dấu sáp | Đóng kín → sáp nóng chảy → rút thiệp |
| Thiệp Pop-up 3D | Mở thiệp mời | Mời | Vuốt hoặc thanh trượt | Khép → mở dở → sân khấu giấy |
| Xé Vé Nhận Lời | Mở thiệp mời | Mời | Kéo cuống vé hoặc chạm | Vé nguyên → đang xé → đã giữ chỗ |
| Yêu Không Nè? | Cute & Love | Chúc | Chạm Có / Không | Câu hỏi → nút "Không" trốn → mưa tim |
| Bơm Tim Cho Nổ | Cute & Love | Cả hai | Giữ rồi thả | Tim nhỏ → phồng rung → nổ, lời chúc |
| Thư Tay Hiện Nét | Cute & Love | Cả hai | Chạm mở | Phong bì → đang viết → đã ký |
| Hộp Quà 3D | Birthday Surprise | Chúc | Xoay, chạm ba lần | Buộc nơ → lỏng → nắp bay |
| Thổi Nến Thật | Birthday Surprise | Cả hai | Thổi, vuốt hoặc giữ nút | Cháy → lửa nghiêng → điều ước bay |
| Cào Lấy Lời Chúc | Birthday Surprise | Cả hai | Cào | Nhũ nguyên → đang cào → lộ ra |
| Xấp Ảnh Polaroid | Memories | Chúc | Vuốt, chạm lật | Xấp ảnh → lật giở → bày ra |
| Dây Đèn Kỷ Niệm | Memories | Chúc | Vuốt ngang | Đèn đầu → qua từng năm → sáng cả |
| Vòng Quay Đòi Quà | Mini Games | Chúc | Vẩy hoặc bấm Quay | Đứng yên → quay → trúng quà |
| Mưa Quà | Mini Games | Cả hai | Kéo Mochi | Chờ → quà rơi → đủ điểm |
| Pháo Hoa Đề Tên | Celebration | Cả hai | Chạm trời | Yên → bắn từng phát → đại tiệc, hiện tên |

## 3. Kết quả kiểm tra

| Kiểm tra | Kết quả |
|---|---|
| Kiểm tra kiểu (`tsc --noEmit`) | Đạt |
| `npm run build` | Đạt khi đặt tạm `uploadOrigin`; trang design-lab trả 404 |
| 14 hiệu ứng từ bắt đầu đến hoàn thành (390×844) | 14/14, cả khi bật giảm chuyển động |
| Luồng đầu cuối (lọc, sửa, lưu, xem thử, nhận quà) | 21/21 |
| Mười màn × ba cỡ | Không lỗi console, không tràn ngang, không ảnh hỏng |
| Yêu cầu ghi lên máy chủ | Chỉ hai yêu cầu có sẵn của app (`/api/public/visit`, `/api/auth/restore`) |

Mọi kết quả trên lấy từ lượt chạy cuối, sau sửa đổi cuối cùng vào mã.

## 4. Các vòng cải thiện

| Vấn đề phát hiện | Đã sửa |
|---|---|
| Chữ trong nút biến mất | Hạ độ ưu tiên của luật CSS cho liên kết và nút |
| Nắp hộp quà lệch khỏi thân | Đặt lại gốc tọa độ của nắp |
| Thả tay sau khi nến tắt lại thắp nến | Tách hai nút "Thổi" và "Thắp lại" |
| Bảng xem thử trên điện thoại trắng trơn, nút thoát bị cuộn mất | Bỏ `transform` còn giữ sau hoạt ảnh vào trang |
| Dấu sáp thành hình vuông, viền mờ quanh vật cắt rời | Chuyển bóng đổ, lọc kênh trong suốt |
| Dây đèn chật; lá thư hai phong bì, lộ chữ trước khi mở | Tính lại cỡ; làm nhòe khi còn niêm phong |
| Lối vào hở mép phải; tiêu đề ngắt dòng xấu; chữ bìa khó đọc; ô màu vô hình | Sửa bố cục, bóng chữ, viền |
| Moodboard trên điện thoại và thư viện trên máy tính bảng vỡ lưới | Viết lại luật theo mốc |
| Số tuổi trong pop-up bị thỏ che, đọc thành số khác | Đưa số lên cao |
| Nắp phong thư che lá thư đã rút | Đẩy nắp ra sau |
| Nút "Bất ngờ tiếp theo" đè tiêu đề | Thêm dải riêng cho tiến độ và nút |
| Con dấu trên vé che tên tiệc | Chừa chỗ cho dấu, đổi chữ trên cuống |
| Hạt tim che lời chúc và nút | Đưa chữ và nút lên trên |
| Khách thấy chữ giữ chỗ "Chọn giờ" khi bản nháp thiếu giờ | Chỉ trình sửa hiện chữ giữ chỗ; khách chỉ thấy thông tin thật |
| Vuốt làm bôi đen chữ | Tắt chọn chữ trong sân khấu |
| Nút đỏ chữ trắng chỉ 3,9:1 | Dùng đỏ đậm hơn (5,0:1) |
| Trang người nhận bảo "bật loa" trong khi chưa có âm thanh | Đổi lời |

## 5. Còn yếu và chưa kiểm tra

**Chưa kiểm tra:** thiết bị thật và Safari; micro thật; trình đọc màn hình; đi hết bằng bàn phím; tốc độ trên máy yếu.

**Còn yếu:**
- Chưa có âm thanh, mà pháo hoa và hộp quà sẽ hay hơn nhiều khi có.
- Ảnh kỷ niệm mẫu là tranh minh họa; cần thử với ảnh thật của người dùng (dọc, ngang, tối).
- Màu nhấn kawaii và pastel chỉ đủ tương phản cho chữ lớn.
- Bảy mẫu mời và tám mẫu chúc là bằng chứng hướng đi, chưa phải bộ sưu tập đầy đủ.
- Trình sửa chưa thử với tên rất dài.
- Liên kết logo trên thanh prototype thấp hơn 44px trên màn chạm.
