# ZenLove Photo-cover — báo cáo 2 mẫu

Ngày: 2026-12-22 · Nhánh `pilot/chungdoi-opening` · **Chưa commit, push, merge, deploy.**

## Kết luận

**NetHoaMauNuoc và TheWeddingEdit đạt** ở 390, 430 và 1280px. Font chỉ dùng EB Garamond (SIL OFL 1.1). Ảnh bìa mẫu lấy từ bản gốc (tên file có "watermarked"), **chưa xác minh quyền dùng**.

## Triển khai

- Component mới `kit/PhotoCoverIntro.tsx`, CSS chép nguyên văn từ bản gốc.
- `Motion.tsx` thêm `photoCover`; mỗi mẫu 1 dòng.
- 2 ảnh bìa trong `public/templates/assets/opening/photo-cover/`.
- TheWeddingEdit có thêm cánh cửa "囍" mở ra trước khi chữ hiện.
- Thiệp thật: tên đôi theo thiệp; ảnh bìa hoặc ảnh đầu tiên (không có thì nền tối); dòng ngày và địa điểm lấy từ tiệc cưới (chỉ TheWeddingEdit có dòng này).

## Kết quả

| Mẫu | Lệch so bản gốc dựng lại | Lệch so video (390px) | Gỡ sau khi chạm (ms) | Nhạc (ms) |
|---|---:|---:|---:|---:|
| NetHoaMauNuoc | ≤0,017% | 0,07–0,13% | 720–742 | 35–54 |
| TheWeddingEdit | ≤0,042% | 0,19–2,82% (xem ghi chú) | 705–730 | 32–42 |

- So 14 thời điểm × 3 cỡ màn; vị trí, chữ, thời lượng, trễ, easing trùng.
- Video TheWeddingEdit có vài khung quay lỗi, khớp theo một mốc chung thì lệch tới 53%. Số trong bảng là khung gần nhất cho từng thời điểm.
- Đã kiểm: khoá cuộn, nhạc không phát trước khi chạm, Enter/Space, giảm chuyển động (hiện đứng yên, chạm là gỡ), trang sửa và xem trước không có hiệu ứng.

## Hồi quy

| Kiểm tra | Kết quả |
|---|---|
| Door 14, Split-envelope 7, Photo-strip 5 | đạt |
| ChungDoi 103 | 101/103 ở lượt đầu; BohoFloralGreen và BohoFloralPink chạy riêng đều đạt (lệch ≤0,02%) |
| Trang sửa | 117/117 |
| 144 mẫu ZenLove chưa có màn mở | không mẫu nào hiện màn mở |
| Production: Photo-cover, Photo-strip | đạt |
| `next build`, `tsc` | đạt |

## Chưa kiểm

Safari, Firefox, điện thoại thật; backend thật; desktop bản gốc (so bằng bản dựng lại).
