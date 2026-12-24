# ZenLove — báo cáo tổng hợp hiệu ứng mở thiệp

Cập nhật: 2026-12-23 · Nhánh `pilot/chungdoi-opening` · Door, Split-envelope, Photo-strip, Photo-cover, Curtain đã commit (`d418de4`) và push nhánh pilot; Invitation-card, Old envelope và 4 sửa hoạt ảnh **chưa commit**. Chưa merge, deploy.

## Trạng thái theo nhóm

172 mẫu ZenLove trong KetDuyen: 57 mẫu có màn mở gốc (đã làm đủ), 115 mẫu không có. Audit: [47 trang còn lại và 172 mẫu](ZENLOVE_REMAINING_AUDIT.md).

| Nhóm | Số mẫu | Kỹ thuật | Production | Lý do chặn | Báo cáo |
|---|---:|---|---|---|---|
| Door | 14 | Hoàn tất, 14/14 đạt | **Chưa đủ điều kiện** (mới phát hiện) | font VIP Brisca | [Door](ZENLOVE_DOOR_FULL_REPORT.md) |
| Split-envelope | 7 | Hoàn tất, 7/7 đạt, đã duyệt kỹ thuật | **Chưa đủ điều kiện** (BLOCKED FOR PRODUCTION) | font SFU Edwardian Script | [Split-envelope](ZENLOVE_SPLIT_ENVELOPE_FULL_REPORT.md) |
| Photo-strip | 5 | Hoàn tất, 5/5 đạt | **Chưa xác minh giấy phép** | font SFU Edwardian Script, ảnh mẫu, khung | [Photo-strip](ZENLOVE_PHOTO_STRIP_FULL_REPORT.md) |
| Invitation-card | 19 | Hoàn tất, 19/19 đạt | **Chưa đủ điều kiện** | font Fz Qellia (chỉ dùng cá nhân), UNICTT, Fz Aghita | [Invitation-card](ZENLOVE_INVITATION_CARD_REPORT.md) |
| Curtain | 4 | Xong, 4/4 PASS (ZENLOVE_CURTAIN_REPORT.md) | — | — | Ảnh rèm chưa xác minh quyền |
| Photo-cover | 2 | Hoàn tất, 2/2 đạt | **Chưa xác minh quyền ảnh** | ảnh bìa mẫu | [Photo-cover](ZENLOVE_PHOTO_COVER_REPORT.md) |
| Old envelope | 6 | Hoàn tất, 6/6 đạt | **Chưa xác minh giấy phép** | phông Chillatos, Clodia; con dấu, ảnh mẫu | [Old envelope](ZENLOVE_OLD_ENVELOPE_REPORT.md) |

Đã xong 57/57 mẫu về kỹ thuật (Door 14, Invitation-card 19, Split-envelope 7, Photo-strip 5, Photo-cover 2, Curtain 4, Old envelope 6). Đã thu thập thêm 1 trang curtain và 1 trang scratch-card nhưng chưa chuyển thành mẫu.

## Font: phải xử lý trước khi đưa lên production

| Font | Thông tin trong file | Nhóm dùng | Trong repo |
|---|---|---|---|
| VIP Brisca (`opening/door/vip-brisca.woff2`) | © 2024 suhadidesign (Ahmad Suhadi), All Rights Reserved; không ghi giấy phép | Door | đã commit `d418de4`, đã push nhánh pilot |
| SFU Edwardian Script (`d348379d015f1a7b102b.woff2`) | © 2005 Tong Duc Thinh, All Rights Reserved; không ghi giấy phép | Split-envelope, Photo-strip | đã có trên `origin/main` từ trước |
| EB Garamond (`700f3973c4bf928c1701.woff2`) | SIL Open Font License 1.1 | Split-envelope, Photo-strip | dùng được |

**Về Door:** khi làm nhóm này, tôi đã chép `vip-brisca.woff2` từ dữ liệu thu thập vào repo mà không kiểm giấy phép, và báo cáo Door không nhắc đến. Vì vậy nhóm Door cũng nên coi là **BLOCKED FOR PRODUCTION**. Code Door giữ nguyên.

Không có khoá kỹ thuật nào ngăn deploy. Merge nhánh này vào `main` sẽ đưa cả hai nhóm và file VIP Brisca lên ketduyen.me.

## Nhạc

Không nhóm nào có nhạc gốc; các mẫu phát nhạc của thiệp. Không thêm bản thu thương mại khi chưa có quyền.

## Chưa rà soát

- Giấy phép của ảnh mẫu, hoạ tiết, con dấu, khung tranh lấy từ zenlove.
- Giấy phép các font khác mà 172 mẫu chuyển đổi đang dùng, và font của 103 mẫu ChungDoi.
- Safari, Firefox, điện thoại thật, backend thật (áp dụng cho Door và Split-envelope).

## Việc tiếp theo

1. Hồi quy đầy đủ các nhóm (chạy khi được yêu cầu).
2. Xác minh giấy phép font trước khi phát hành thương mại: VIP Brisca, SFU Edwardian Script, Fz Qellia, UNICTT, Fz Aghita, Chillatos, Clodia.
