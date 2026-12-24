# Bàn giao: khôi phục hiệu ứng mở thiệp ZenLove

Cập nhật: 2026-12-23 (sau Old envelope và audit). **Đang chờ người dùng quyết định bước tiếp theo.**

## Prompt để tiếp tục (dán nguyên vào Claude Code, mở tại D:\startup_new)

> Đọc ZENLOVE_HANDOFF.md, ZENLOVE_REMAINING_AUDIT.md và các báo cáo nhóm. Invitation-card (19), Old envelope (6) và 4 sửa hoạt ảnh đã xong nhưng chưa commit; giữ nguyên kết quả.
> Không commit, push, merge, deploy khi chưa hỏi. Đọc mục "Nguy cơ phát tán font" trước khi commit.
> Chỉ chạy hồi quy đầy đủ khi tôi bảo. Trả lời tiếng Việt, ngắn gọn.

## Tình trạng
- Nhánh `pilot/chungdoi-opening`. Đến `d418de4` đã commit và push (Door, Split-envelope, Photo-strip, Photo-cover, Curtain, ChungDoi).
- Invitation-card: 19/19 đạt kiểm gọn (76/76), **chưa commit**.
- Old envelope: 6/6 đạt (24/24 và 6 trang sửa), **chưa commit**. Sửa 4 hoạt ảnh ở ThiepCuoi40Pre, 55Pre, 71Pre, 109Pre, **chưa commit** (109Pre: màn mở 3 cỡ + thiệp khách + trang sửa đạt).
- ZenLove 57/57 mẫu có màn mở đã làm; ChungDoi 103/103.
- Chưa stage, chưa commit, push, merge, deploy. `main` tự deploy khi push.

## Đợt Old envelope và audit (sau bước kiểm tra chỉ đọc)

- Mới: `ZENLOVE_OLD_ENVELOPE_REPORT.md`, `ZENLOVE_REMAINING_AUDIT.md`, `kit/OldEnvelopeIntro.tsx`, 2 ảnh trong `frontend/public/templates/photos/` (`aa1a72f8…`, `f29d9be8…`).
- Sửa thêm: `Motion.tsx` (khoá `oldEnvelope`), `designs/` Template06, ThiepCuoi4, ThiepCuoi20Pre, ThiepCuoi2, ThiepCuoi01, ThiepCuoi012025, ThiepCuoi40Pre, ThiepCuoi55Pre, ThiepCuoi71Pre.
- Công cụ mới ngoài repo: `tools/replay.cjs` (chạy lại trang gốc offline, có JavaScript), `oev-apply.cjs`, `oev-test.cjs`, `oev-edit.cjs`.
- Chưa chạy hồi quy các nhóm cũ.

## Kết quả kiểm tra chỉ đọc Invitation-card (2026-12-23, trước đợt trên)

### File sửa (22)
- `frontend/app/templates/kit/Motion.tsx` (+4 −1: nối `InvitationCardIntro`).
- 19 file trong `frontend/app/templates/designs/`, mỗi file một dòng `motion`: DaTiecHoangGia, HongPhong, ThiepCuoi63Pre, ThiepCuoi72Pre, ThiepCuoi93Basic, ThiepCuoi101Premium, ThiepCuoi103Premium, ThiepCuoi107Basic, ThiepCuoi109Pre, ThiepCuoi113Pre, ThiepCuoi114Pre, ThiepCuoi117Pre, ThiepCuoi127Pre, ThiepCuoi128Pre, ThiepCuoi129Pre, ThiepCuoi131Basic, ThiepCuoi132Premium, ThiepCuoiRongLam, ThiepCuoiRongXanh.
- `ZENLOVE_HANDOFF.md`, `ZENLOVE_SUMMARY_REPORT.md` (tài liệu).

### File mới (19)
- `ZENLOVE_INVITATION_CARD_REPORT.md`
- `frontend/app/templates/kit/InvitationCardIntro.tsx`
- `frontend/public/templates/styles/invitation-card.css`
- Trong `frontend/public/templates/assets/opening/invitation-card/`:
  - `fonts/FzQellia.ttf` (193.920 byte), `fonts/UNICTT.ttf` (84.920 byte)
  - `baroque-v2-dark-red/`: `bg.webp`, `flower3-decoration.webp`, `flower4-decoration.webp`
  - `boho-floral-green/flower.webp`
  - `la-ngoc-green/`: `la1.webp`, `la2.webp`
  - `minimalism-red/minimalism-red-01.png`
  - `nature/`: `flower_paralax.webp`, `flower_top.webp`
  - `red-v1/`: `bg-main.webp`, `phuong.webp`, `rong.webp`
  - `songphung-green/`: `hoa.webp`, `phuong.webp`

Có từ trước, không thuộc đợt này, không nên commit: `package-lock.json` ở gốc (90 byte, rỗng), `.codegraph/`.

### Phạm vi
- Về mã: chỉ Invitation-card và `Motion.tsx`. Ngoài mã còn ba file báo cáo/bàn giao ở trên.
- 19 file mẫu: bỏ phần `card` thì trùng nội dung với HEAD (19/19).
- Door, Split-envelope, Photo-strip, Photo-cover, Curtain, ChungDoi: component, cấu hình, asset, `motion.css`, `opening/`, `backend/`, `scripts/` không đổi.
- `Motion.tsx` dùng chung nên component mới nằm trong gói JS của mọi mẫu, nhưng chỉ chạy khi mẫu có `motion.card` (đúng 19 mẫu). Mọi selector và keyframes trong CSS mới đều có tiền tố `ivc-`.
- Chưa chạy lại hồi quy các nhóm cũ: kết luận "không sửa" dựa trên diff.
- Ngoài repo: `D:\vows-recovery\tools\ivc-build.cjs`, `ivc-test.cjs`, `compare\ivc\`.

## Nguy cơ phát tán font
- Repo `hieutran-12/Startup` **công khai** (kiểm bằng API GitHub ẩn danh).
- Hai file không bị `.gitignore`, nên `git add -A` hoặc `git add .` sẽ lấy cả hai.

| Font | Thông tin trong file | Số mẫu | Đã công khai chưa |
|---|---|---:|---|
| Fz Qellia | © 2022 Martin Katibi, "Personal Use Only" | 8 | **Chưa**: không thấy bản nào trong font đang theo dõi hay lịch sử git |
| UNICTT | © 2008 PhungVanChien, không ghi giấy phép | 4 | **Rồi**: bản `.woff2` `assets/5ddda4998b0f4cd5987e.woff2` có trên `origin/main` (commit `bd5b2b1`) |

- Commit trên máy chưa phát tán, nhưng file nằm lại trong lịch sử; xóa bằng commit sau không gỡ được. Muốn loại thì loại **trước khi commit**.
- Push bất kỳ nhánh nào: ai cũng tải được. Workflow `devops.yml` chỉ tự chạy khi push `main` (và chạy tay).
- Merge vào `main`: deploy, font được phục vụ công khai trên web.
- Nếu loại `FzQellia.ttf`: 8 mẫu (7 mẫu song-hy-red và ThiepCuoi114Pre) hiện font dự phòng, khác bản gốc.
- Bản `.woff2` UNICTT có sẵn chưa được so với file `.ttf` mới; chưa đổi CSS để dùng lại nó.
- Đã công khai từ trước: VIP Brisca (nhánh pilot), SFU Edwardian Script và Fz Aghita (`main`).

## Cần người dùng quyết
1. Có đưa `FzQellia.ttf` vào commit không.
2. Commit / push.
3. Hồi quy đầy đủ (khoảng 1 giờ).
4. Có chuyển 42 trang còn thiếu thành mẫu mới không (cần thêm khoá vào `catalog.json` của backend).
5. Có làm tự cuộn trang không.

## Kiểm thử
- Công cụ nằm ở `D:\vows-recovery\tools` (**không có trên GitHub**, cũng như dữ liệu crawl; làm trên máy khác phải chép `D:\vows-recovery`).
- Backend giả: `MOCK_KEYS=... node D:/vows-recovery/tools/mock-api.mjs` (cổng 8000; khóa ở `compare\door-full\mock-keys.json`).
- Invitation-card: `node D:/vows-recovery/tools/ivc-test.cjs` trên `next start -p 3100`, backend giả với `MOCK_KEYS` là 19 mẫu.
- ChungDoi: `BASE=http://localhost:3100 node scripts/opening/test-all.cjs` trên bản `next build` + `next start -p 3100`.

## Trước khi phát hành thương mại
- Font chưa xác minh giấy phép: SFU Edwardian Script, VIP Brisca, Fz Aghita, Fz Qellia ("Personal Use Only"), UNICTT và các font khác lấy từ bản gốc.
- Ảnh, khung, rèm lấy từ bản gốc, chưa xác minh quyền dùng.
- Không đưa nhạc thương mại vào repo.
- Chưa thử sửa/lưu thiệp trên backend thật; chưa thử Safari/iOS.
