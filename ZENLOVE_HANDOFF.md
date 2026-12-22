# Bàn giao: khôi phục hiệu ứng mở thiệp ZenLove

## Prompt để tiếp tục (dán nguyên vào Claude Code, mở tại D:\startup_new)

> Đọc ZENLOVE_HANDOFF.md và ZENLOVE_SUMMARY_REPORT.md rồi làm tiếp nhóm Invitation-card (19 mẫu).
> Chỉ dùng dữ liệu đã crawl ở D:\vows-recovery, không crawl lại. Không sửa các nhóm đã PASS.
> Chỉ thêm hiệu ứng, giữ nguyên giao diện. Giữ nguyên font, không tự nhận là đã có giấy phép.
> Không commit, push, merge, deploy khi chưa hỏi. Trả lời tiếng Việt, ngắn gọn.
> Kiểm gọn (nhóm mới, trang sửa, build); chỉ chạy hồi quy đầy đủ khi tôi bảo.

(Muốn hồi quy đầy đủ thì sửa dòng cuối; mất thêm khoảng 1 giờ.)

## Tình trạng
- Nhánh: `pilot/chungdoi-opening` (`main` tự deploy, không push thẳng).
- ChungDoi 103/103 PASS. ZenLove 32/51: Door 14, Split-envelope 7, Photo-strip 5, Photo-cover 2, Curtain 4.
- Còn: Invitation-card 19. **Chưa sửa code nào cho nhóm này.**

## Invitation-card: những gì đã tìm hiểu
- `D:\vows-recovery\tools\slr-extract.cjs` đã trích giao diện 19 trang ra `compare\slr\pages.json`; CSS của cả 19 trang giống hệt nhau (2 thẻ style, ~55 KB, có chữ `slr-`).
- Mã gốc trong `capture\files\zenlove.me\_next\static\chunks\`: `33417-*.js` (trạng thái idle → opening 500 ms → away → done 1300 ms, 32 hạt, biểu tượng trôi), `28338-*.js` (các theme, khung thiệp).
- Hình bay khi mở (`customDecorationFlyIndices`): songphung-green [0,1]; red-v1 và longphung [1,2]; boho-floral-green, la-ngoc-green, vuonxuan-green không có; songlong-red là hai con rồng; còn lại mặc định [0,1] (cần kiểm lại).
- Màu mỗi mẫu: `analysis\opening-config.json`. 19 ảnh trang trí và `chinese_happiness.webp` nằm trong `capture\files\cdn-resource.zenlove.me\assets\opening-effects\themes\`.
- Font Fz Aghita và Lora đã có sẵn trong `public/templates/assets/` (a3662c31202460c87d9f.ttf, 822a6621ccbe8d97d20a.ttf).
- Hướng làm: component riêng, mỗi mẫu giữ markup gốc, chỉ thay tên và ngày theo thiệp; CSS gốc vào một file riêng. Không đụng `SealIntro` (mẫu khác đang dùng). Để ý luật `.slr-*` có sẵn trong `motion.css`.

## Kiểm thử
- Công cụ nằm ở `D:\vows-recovery\tools` (**không có trên GitHub**, cũng như dữ liệu crawl; làm trên máy khác phải chép `D:\vows-recovery`).
- Backend giả: `MOCK_KEYS=... node D:/vows-recovery/tools/mock-api.mjs` (cổng 8000; khóa ở `compare\door-full\mock-keys.json`).
- ChungDoi: `BASE=http://localhost:3100 node scripts/opening/test-all.cjs` trên bản `next build` + `next start -p 3100`.

## Trước khi phát hành thương mại
- Font chưa xác minh giấy phép: SFU Edwardian Script, VIP Brisca, Fz Aghita và các font khác lấy từ bản gốc.
- Ảnh, khung, rèm lấy từ bản gốc, chưa xác minh quyền dùng.
- Không đưa nhạc thương mại vào repo.
- Chưa thử sửa/lưu thiệp trên backend thật; chưa thử Safari/iOS.
