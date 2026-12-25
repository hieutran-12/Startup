# KetDuyen · Sinh Nhật · Kiểm kê tài sản

## 1. Tài sản có sẵn trong dự án (không sửa)

| Tài sản | Ghi chú | Giấy phép |
|---|---|---|
| `frontend/public/media/backgroundBirthday.webp` (2560×1440) | Có từ commit `9820ceb` | **Không rõ nguồn gốc**, cần bạn xác nhận |
| `frontend/public/media/shareBirthday.jpg` (1200×630) | Ảnh chia sẻ | **Không rõ nguồn gốc**, cần bạn xác nhận |
| `templates/cards/art/birthday.tsx` | Hình SVG vẽ bằng mã | Trong repo |
| CSS `public/templates/styles/*.css` | Màu của 50 mẫu | Trong repo |

Prototype không dùng lại bốn mục trên.

## 2. Tài sản mới: `frontend/public/design-lab/birthday/`

26 ảnh tạo bằng AI qua công cụ `generate_image` của Figma (mô hình `gpt-image-2.5-flare`), 16 lần gọi, có tiêu tốn AI credit. Một số lần gọi ra một tấm lưới rồi cắt thành nhiều ảnh. Tệp gốc nằm ở [KetDuyen Birthday Lab - Assets](https://www.figma.com/design/1gCaqEuTsH19BeuJmr43uz), thuộc team "Hưởng Quốc's team" của tài khoản Figma đang kết nối.

| Tệp | Nội dung | Dùng ở |
|---|---|---|
| `moodPastel`, `moodRomantic`, `moodLuxury`, `moodKawaii`, `moodFantasy`, `moodMinimal`, `moodPlayful` | Bảy ảnh phong cách | Moodboard, thiệp mời |
| `partyTable` | Bàn tiệc | Trang lối vào |
| `giftClosed`, `giftOpen` | Hộp quà đóng, mở | Lối vào, bìa thiệp chúc |
| `cake` | Bánh kem và đế | Thổi nến |
| `letter` | Giấy thư, ruy băng, hoa khô | Thư tay |
| `balloons`, `bouquet`, `bunny`, `giftButter`, `giftCoral`, `heartBalloon`, `star`, `waxSeal` | Vật cắt rời, đã dọn viền mờ | Hiệu ứng, bìa |
| `memory1`–`memory6` | Ảnh kỷ niệm minh họa | Polaroid, dây đèn |
| `thumbs/*.webp` (14) | Ảnh chụp từ chính prototype, không phải AI tạo riêng | Thư viện hiệu ứng |

### Rủi ro bản quyền cần biết trước khi dùng thật

1. **Điều khoản ảnh AI chưa được tôi xác minh.** Trước khi dùng thương mại, hãy đọc điều khoản AI của Figma cho đúng gói tài khoản này và xác nhận quyền sử dụng đầu ra.
2. Ảnh AI thường **khó đăng ký bảo hộ** và có thể giống tác phẩm khác; nên rà bằng mắt trước khi phát hành.
3. Nhân vật thỏ "Mochi" được tạo mới cho prototype, không dựa trên nhân vật có sẵn. Muốn dùng làm linh vật thì nên nhờ họa sĩ vẽ lại để sở hữu rõ ràng.
4. Tệp Figma nằm trong team đứng tên người khác với tên trong git của bạn. Hãy chắc bạn có quyền giữ tệp đó, hoặc chép sang tài khoản của bạn.

## 3. Phông chữ

Bricolage Grotesque, Fraunces, Mali, Great Vibes, Baloo 2, Prata, Yeseva One: Google Fonts, giấy phép SIL OFL 1.1, nạp qua `next/font` (tải lúc build, phục vụ từ chính tên miền). Không thêm gói npm.

## 4. Âm thanh

Chưa có. Prototype không phát âm thanh nào. Micro chỉ dùng để đo tiếng thổi ở hiệu ứng nến, không ghi và không gửi đi.

## 5. Dữ liệu mẫu

Tên, địa chỉ, ngày giờ trong `data.ts` là dữ liệu giả để minh họa. Ảnh người dùng chọn trong trình sửa chỉ nằm trong trình duyệt, không tải lên đâu.
