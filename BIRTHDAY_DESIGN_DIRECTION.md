# KetDuyen · Sinh Nhật · Định hướng thiết kế

Bản thiết kế chờ duyệt. Chưa có gì được nối vào sản phẩm thật.

Xem trực tiếp khi chạy máy phát triển: `http://localhost:3000/design-lab/birthday`. Bản build production trả về 404 cho toàn bộ khu này.

## 1. Hiện trạng danh mục sinh nhật

**Có đúng 50 mẫu, tất cả là thiệp mời** (`product: birthday`, gửi cho nhiều khách, 10 credit). **Danh mục thiệp chúc sinh nhật không tồn tại**, cả trong mã lẫn trong lịch sử git. Phần thiệp chúc trong prototype là thiết kế mới hoàn toàn.

| Nhóm trong catalog | Số mẫu | Mẫu |
|---|---:|---|
| cute | 21 | BalloonPink, CupcakeMint, PartyHatYellow, CrownPurple, RocketNavy, RainbowPastel, IceCreamPeach, TeddyBeige, DinoGreen, UnicornDream, CircusRed, MermaidTeal, DonutPink, RobotSilver, KittyPeach, CastleLilac, LollipopCandy, WhaleOcean, ButterflyGarden, TeddyBlue, CloudBaby |
| modern | 12 | ConfettiBlue, DiscoPurple, MinimalBeige, GamerNeon, FootballField, PizzaParty, KaraokeStar, PopcornMovie, RaceCarRed, ConfettiBold, RetroVinyl, FireworksNavy |
| elegant | 6 | GalaGold, ToastChampagne, PeonyBlush, BalloonGold, MilestoneSilver, CrownRoyal |
| nature | 5 | GardenParty, GardenRose, CampingForest, TropicalHibiscus, BohoWildflower |
| traditional | 4 | BuntingCream, LongevityRed, LongevityGold, LotusElder |
| romantic | 2 | CakeTierBlush, StarNight |

(Tên trong bảng bỏ tiền tố `Birthday`.)

### Đánh giá sau khi mở và chụp cả 50 mẫu

Ảnh: [1–20](birthday-design-review/current-templates-1.jpg) · [21–40](birthday-design-review/current-templates-2.jpg) · [41–50](birthday-design-review/current-templates-3.jpg)

- **Một bố cục duy nhất.** Cả 50 mẫu dùng chung khung `CardPage`: hình vector phẳng ở một góc, khối chữ ở giữa. Khác nhau chủ yếu ở màu và hình trang trí.
- **Màn đầu trống** nhiều, không có ảnh thật ở bản demo, không có tương tác.
- **Ba lỗi đè chữ cần sửa trước mọi việc nâng cấp:**
  - `BirthdayRetroVinyl`: dải màu che số tuổi.
  - `BirthdayBohoWildflower`: hoa đè lên tuổi và ngày.
  - `BirthdayLotusElder`: cánh sen đè lên tuổi và ngày.
- **Cặp gần trùng nhau:** CrownPurple / CrownRoyal, BalloonPink / BalloonGold, TeddyBeige / TeddyBlue, LongevityRed / LongevityGold, ConfettiBlue / ConfettiBold, ToastChampagne / MilestoneSilver, FireworksNavy / StarNight / ConfettiBold.
- Phần thân thiệp bên dưới sạch, đọc được, nhưng đơn điệu.
- Ảnh xem trước trong thư viện hiện tại lộ thanh cuộn của khung nhúng.

### Giữ, nâng cấp

Không xóa, không đổi mã, không thay mẫu nào.

| Việc | Mẫu | Lý do |
|---|---|---|
| Sửa lỗi trước | RetroVinyl, BohoWildflower, LotusElder | Chữ bị che |
| Nên nâng cấp đợt đầu | DinoGreen, UnicornDream, TeddyBeige, GalaGold, PeonyBlush, RetroVinyl | Chủ đề rõ, được lợi nhiều nhất khi có minh họa sâu và cách mở |
| Giữ nguyên | LongevityRed, BuntingCream, MinimalBeige | Đã đúng tinh thần, người lớn tuổi cần đơn giản |
| Cân nhắc gom thành "biến thể màu" | Các cặp gần trùng ở trên | Thư viện gọn hơn mà không mất mẫu (cần bạn duyệt) |

Việc chọn mẫu ưu tiên là đánh giá thẩm mỹ của tôi, không dựa trên số liệu sử dụng.

### Trải nghiệm còn thiếu

Thiệp chúc cho một người; cách mở thiệp như mở quà; trò chơi, album kỷ niệm; nhận lời tham dự (RSVP chưa có ở bất kỳ sản phẩm nào); xem thử đúng như người nhận thấy.

## 2. Ý tưởng chủ đạo: hai thế giới

| | Thiệp mời: **Phòng Tiệc** | Thiệp chúc: **Tiệm Quà** |
|---|---|---|
| Người làm | Chủ tiệc, nói với nhiều khách | Một người, nói với một người |
| Cảm giác | Buổi tối sắp vui, có giờ hẹn | Buổi sáng gói quà, riêng tư |
| Bố cục | Tạp chí và áp phích | Quà bày trên kệ, có thẻ treo |
| Ẩn dụ | Phong thư, sân khấu giấy, tấm vé | Hộp quà, bánh nến, thư tay, cuộn phim |
| Màu nền | Mận chín, chữ kem, nhấn đỏ cà chua và vàng bơ | Mơ sữa, chữ cacao, nhấn dâu rừng |
| Chữ | Bricolage Grotesque + Fraunces | Fraunces mềm + Mali |

Trang lối vào hỏi thẳng một câu: **"Sinh nhật này, bạn mở tiệc hay gửi quà?"** và chia đôi thành hai cánh cửa. Người dùng không thể nhầm hai loại.

## 3. Moodboard bảy phong cách

Xem đầy đủ tại `/design-lab/birthday/moodboard` ([ảnh máy tính](birthday-design-review/desktop/10-moodboard.jpg)). Mỗi phong cách khác nhau cả bố cục và nhịp chuyển động, không chỉ đổi màu.

| Phong cách | Câu chuyện | Chữ | Hình ảnh | Bố cục | Chuyển động |
|---|---|---|---|---|---|
| Cute Pastel | Khu vườn kẹo bông | Baloo 2 | Sa bàn thu nhỏ, chất bông và giấy | Chữ trên trời, cảnh ôm chân trang | Nhún, nổi như bong bóng |
| Romantic | Thư gửi đêm nến | Great Vibes + Fraunces nghiêng | Tĩnh vật sơn dầu, hồng, nến, lụa | Khoảng tối cho chữ viết tay, vật thể dồn đáy | Chậm, mờ dần |
| Luxury | Tháp ly ngọc lục | Prata | Ảnh ánh đèn hẹp, pha lê, lụa vàng | Đối xứng, khung kẻ đôi | Vệt sáng lướt, không nảy |
| Kawaii | Mochi mở tiệc | Mali | Đồ chơi 3D, nhân vật thỏ Mochi | Nhãn dán nghiêng, nhân vật nửa dưới | Bật, lắc, ép giãn |
| Dreamy Fantasy | Đảo bánh trên mây | Yeseva One | Tranh số điện ảnh, mây, đèn trời | Chữ treo giữa trời | Trôi nhiều lớp |
| Modern Minimal | Một ngọn nến | Bricolage hẹp | Tĩnh vật kiến trúc, bóng dài | Lưới, căn trái, nhiều khoảng trống | Trượt thẳng |
| Playful Celebration | Nổ tung sắc màu | Bricolage 800 | Ảnh studio, giấy vụn giữa không trung | Chữ khổng lồ lệch trục | Nổ, rơi có trọng lực |

## 4. Nguyên tắc nghệ thuật

- Một tấm ảnh lớn có chiều sâu thay cho nhiều hình nhỏ rải rác.
- Chuyển động phải là một phần của việc mở quà: giữ, kéo, thổi, cào, vẩy. Không có chuyển động chỉ để trang trí trang quản lý.
- Mỗi hiệu ứng có ba trạng thái nhìn thấy được: bắt đầu, đang tương tác, hoàn thành.
- Không emoji làm biểu tượng, không khung đỉnh vòm, không hàng thẻ giống nhau.
- Điện thoại được xếp lại riêng: bảng xem thử phủ toàn màn hình, trang người nhận đi từng bước.

## 5. Tham khảo

Tôi chỉ tra cứu nhanh và đọc tóm tắt kết quả tìm kiếm, chưa mở từng trang, và làm việc này sau khi đã chốt hướng, nên nó chỉ để đối chiếu.

- [Templett: xu hướng thiệp mời sinh nhật 2026](https://templett.com/blog/2026-birthday-invitation-trends): pha hoài cổ với tương tác số; nên nói rõ phần tương tác ngay ở ảnh xem trước.
- [Lixwish trên ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Felixpo%2Flixwish): thiệp web thổi nến qua micro rồi mở lời chúc.
- [W3C: Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements): thao tác kéo cần có cách chạm đơn thay thế.

Skill `ui-ux-pro-max` mà bạn nhắc **chưa được cài** trên máy này, nên không dùng.
