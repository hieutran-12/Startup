// Hằng số thời gian dùng chung cho mọi mẫu (đã đối chiếu với EnvelopeCover gốc: module 34403, chunk 78bde2dc).
export const AWAY_AT = 500; // opening -> away (tạo 32 hạt burst, thẻ bay lên)
export const DONE_AT = 1300; // tính từ lúc bấm: gỡ cả màn bìa
export const WATCHDOG = 2600; // nếu hoạt ảnh bị đình trệ (tab nền…), tự kết thúc
export const BURST_COUNT = 32;
export const AMBIENT_COUNT = 12;
export const READY_TIMEOUT = 800; // chờ ảnh/phông tối đa trước khi hiện bìa
export const GIVE_UP = 6000; // quá lâu chưa sẵn sàng (CSS lỗi/mạng): bỏ bìa, hiện thiệp luôn
export const AUTOSCROLL_DELAY = 2000; // tự cuộn bắt đầu sau 2000 ms kể từ lúc bìa gỡ (bản gốc: startDelay)
export const AUTOSCROLL_SPEED = 50; // px/giây (bản gốc: scrollSpeed mặc định 50)
