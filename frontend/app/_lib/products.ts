export type ProductKey = 'wedding' | 'birthday' | 'christmas' | 'lunarNewYear' | 'womensDay' | 'vietnameseWomensDay' | 'valentine' | 'teachersDay' | 'birthdayWish' | 'tetLucky';
type Audience = 'guests' | 'single';
type Step = { title: string; text: string };
export type Product = {
  key: ProductKey;
  name: string;
  short: string;
  path: string;
  credits: number;
  retentionMonths: number;
  audience: Audience;
  couple: boolean;
  occasion: string;
  forWhom: string;
  title: string;
  emphasis: string;
  lead: string;
  steps: Step[];
  points: string[];
  senderLabel: string;
  recipientLabel: string;
  senderPlaceholder: string;
  recipientPlaceholder: string;
  messagePlaceholder: string;
  shareImage: string;
  messageLabel?: string;
  photoCaptions?: boolean;
  luckyMoney?: boolean;
};
const cardSteps = (recipient: string): Step[] => [
  { title: 'Chọn Mẫu & Viết Lời Nhắn', text: `Chọn Một Mẫu Ưng Ý, Điền Tên Người Gửi, ${recipient} & Viết Những Điều Muốn Nói` },
  { title: 'Thêm Ảnh & Nhạc', text: 'Tải Lên Ảnh Kỷ Niệm, Một Bài Nhạc Nền & Xem Trước Trên Điện Thoại' },
  { title: 'Gửi Một Đường Dẫn Riêng', text: 'Đường Dẫn Ngẫu Nhiên Khó Đoán, Thêm Câu Hỏi Bí Mật Nếu Muốn Chỉ Một Người Mở Được' },
];
const cardPoints = ['Đường Dẫn Riêng, Khó Đoán', 'Câu Hỏi Bí Mật Trước Khi Mở Thiệp', 'Album Ảnh Kỷ Niệm & Nhạc Nền', 'Lời Hẹn Kèm Chỉ Đường'];
const single = { audience: 'single' as const, credits: 290, retentionMonths: 6, senderLabel: 'Người Gửi', recipientLabel: 'Người Nhận' };
export const products: Product[] = [
  {
    key: 'wedding',
    name: 'Thiệp Cưới',
    short: 'Thiệp Cưới',
    path: '/',
    shareImage: '/media/heroRoseEnd.jpg',
    credits: 1290,
    retentionMonths: 12,
    audience: 'guests',
    couple: true,
    occasion: 'Ngày Cưới',
    forWhom: 'Gửi Khách Mời',
    title: 'Thiệp Cưới Online',
    emphasis: 'Mãi Mãi',
    lead: 'Một Đường Dẫn Cho Mọi Khách Mời, Kèm Bản Đồ & Tên Riêng Từng Khách',
    steps: [],
    points: [],
    senderLabel: '',
    recipientLabel: '',
    senderPlaceholder: '',
    recipientPlaceholder: '',
    messagePlaceholder: '',
  },
  {
    key: 'birthday',
    name: 'Thiệp Sinh Nhật',
    short: 'Sinh Nhật',
    path: '/birthday',
    shareImage: '/media/shareBirthday.jpg',
    credits: 490,
    retentionMonths: 6,
    audience: 'guests',
    couple: false,
    occasion: 'Tiệc Sinh Nhật',
    forWhom: 'Gửi Khách Mời',
    title: 'Thiệp Mời Sinh Nhật',
    emphasis: 'Thật Rộn Ràng',
    lead: 'Mời Bạn Bè & Người Thân Bằng Một Đường Link, Có Chỉ Đường & Đếm Ngược',
    steps: [
      { title: 'Chọn Mẫu & Điền Thông Tin', text: 'Tên Người Được Mừng Sinh Nhật, Tuổi, Ngày Giờ & Địa Điểm Tổ Chức Tiệc' },
      { title: 'Thêm Ảnh, Nhạc & Lịch Trình', text: 'Album Ảnh, Nhạc Nền, Lịch Trình Bữa Tiệc & Gợi Ý Trang Phục' },
      { title: 'Gửi Cho Mọi Khách Mời', text: 'Một Đường Dẫn Hoặc Mã QR, Khách Mở Là Thấy Ngay Lời Mời & Chỉ Đường' },
    ],
    points: ['Ngày Giờ, Địa Điểm & Chỉ Đường', 'Đếm Ngược Đến Bữa Tiệc', 'Lịch Trình & Gợi Ý Trang Phục', 'Album Ảnh & Nhạc Nền'],
    senderLabel: '',
    recipientLabel: '',
    senderPlaceholder: '',
    recipientPlaceholder: '',
    messagePlaceholder: '',
  },
  {
    ...single,
    key: 'christmas',
    name: 'Thiệp Noel',
    short: 'Noel',
    path: '/christmas',
    shareImage: '/media/shareChristmas.jpg',
    couple: true,
    occasion: 'Giáng Sinh · 24.12',
    forWhom: 'Cho Cặp Đôi',
    title: 'Thiệp Giáng Sinh',
    emphasis: 'Cho Người Thương',
    lead: 'Lời Nhắn, Ảnh Kỷ Niệm & Một Lời Hẹn Đêm Noel, Dành Riêng Cho Một Người',
    steps: cardSteps('Người Thương'),
    points: cardPoints,
    senderPlaceholder: 'Anh Minh',
    recipientPlaceholder: 'Em Lan',
    messagePlaceholder: 'Giáng Sinh Này, Anh Chỉ Mong Được Ở Bên Em...',
  },
  {
    ...single,
    key: 'lunarNewYear',
    name: 'Thiệp Tết',
    short: 'Tết',
    path: '/lunarNewYear',
    shareImage: '/media/shareLunarNewYear.jpg',
    couple: false,
    occasion: 'Tết Nguyên Đán',
    forWhom: 'Chúc Tết Người Thân',
    title: 'Thiệp Chúc Tết',
    emphasis: 'An Khang Thịnh Vượng',
    lead: 'Gửi Ông Bà, Cha Mẹ, Thầy Cô Hay Đối Tác Một Lời Chúc Năm Mới Thật Riêng, Kèm Ảnh Sum Vầy & Nhạc Xuân',
    steps: cardSteps('Người Nhận'),
    points: ['Đường Dẫn Riêng, Khó Đoán', 'Câu Hỏi Bí Mật Trước Khi Mở Thiệp', 'Album Ảnh Sum Vầy & Nhạc Xuân', 'Lời Hẹn Kèm Chỉ Đường'],
    senderPlaceholder: 'Gia Đình Minh Anh',
    recipientPlaceholder: 'Ông Bà Nội',
    messagePlaceholder: 'Năm Mới Chúc Ông Bà Luôn Mạnh Khỏe, Sống Lâu Trăm Tuổi...',
  },
  {
    ...single,
    key: 'womensDay',
    name: 'Thiệp 8/3',
    short: '8/3',
    path: '/womensDay',
    shareImage: '/media/shareWomensDay.jpg',
    couple: false,
    occasion: 'Quốc Tế Phụ Nữ · 08.03',
    forWhom: 'Tặng Phái Đẹp',
    title: 'Thiệp Mừng 8/3',
    emphasis: 'Gửi Một Người Đặc Biệt',
    lead: 'Gửi Mẹ, Vợ, Người Yêu Hay Đồng Nghiệp Một Lời Chúc Riêng, Kèm Ảnh & Nhạc, Mở Bằng Một Đường Dẫn',
    steps: cardSteps('Người Nhận'),
    points: cardPoints,
    senderPlaceholder: 'Con Trai Của Mẹ',
    recipientPlaceholder: 'Mẹ Yêu',
    messagePlaceholder: 'Chúc Mẹ Luôn Khỏe Mạnh, Vui Vẻ & Mãi Xinh Đẹp...',
  },
  {
    ...single,
    key: 'vietnameseWomensDay',
    name: 'Thiệp 20/10',
    short: '20/10',
    path: '/vietnameseWomensDay',
    shareImage: '/media/shareVietnameseWomensDay.jpg',
    couple: false,
    occasion: 'Phụ Nữ Việt Nam · 20.10',
    forWhom: 'Tặng Phái Đẹp',
    title: 'Thiệp Mừng 20/10',
    emphasis: 'Dịu Dàng & Ý Nghĩa',
    lead: 'Một Tấm Thiệp Riêng Cho Người Phụ Nữ Bạn Trân Quý, Với Lời Chúc, Ảnh Kỷ Niệm & Nhạc Nền',
    steps: cardSteps('Người Nhận'),
    points: cardPoints,
    senderPlaceholder: 'Anh Tuấn',
    recipientPlaceholder: 'Em Mai',
    messagePlaceholder: 'Chúc Em Một Ngày 20/10 Thật Nhiều Niềm Vui...',
  },
  {
    ...single,
    key: 'valentine',
    name: 'Thiệp Valentine',
    short: 'Valentine',
    path: '/valentine',
    shareImage: '/media/shareValentine.jpg',
    couple: true,
    occasion: 'Lễ Tình Nhân · 14.02',
    forWhom: 'Cho Cặp Đôi',
    title: 'Thiệp Valentine',
    emphasis: 'Chỉ Hai Người Biết',
    lead: 'Viết Cho Người Ấy Một Bức Thư Tình, Đếm Số Ngày Bên Nhau & Hẹn Một Buổi Tối 14/2 Thật Đặc Biệt',
    steps: cardSteps('Người Ấy'),
    points: cardPoints,
    senderPlaceholder: 'Anh Khoa',
    recipientPlaceholder: 'Em Chi',
    messagePlaceholder: 'Cảm Ơn Em Đã Đến & Ở Lại Bên Anh...',
  },
  {
    ...single,
    key: 'teachersDay',
    name: 'Thiệp 20/11',
    short: '20/11',
    path: '/teachersDay',
    shareImage: '/media/shareTeachersDay.jpg',
    couple: false,
    occasion: 'Nhà Giáo Việt Nam · 20.11',
    forWhom: 'Tri Ân Thầy Cô',
    title: 'Thiệp Tri Ân 20/11',
    emphasis: 'Gửi Thầy Cô',
    lead: 'Cả Lớp Cùng Gửi Thầy Cô Một Lời Tri Ân, Kèm Album Ảnh Lớp & Bài Hát Kỷ Niệm',
    steps: cardSteps('Thầy Cô'),
    points: ['Đường Dẫn Riêng, Khó Đoán', 'Câu Hỏi Bí Mật Trước Khi Mở Thiệp', 'Album Ảnh Lớp & Nhạc Nền', 'Lời Mời Họp Lớp Kèm Chỉ Đường'],
    senderPlaceholder: 'Tập Thể Lớp 12A1',
    recipientPlaceholder: 'Cô Thu Hà',
    messagePlaceholder: 'Chúng Em Cảm Ơn Cô Vì Những Năm Tháng Tận Tâm...',
  },
  {
    ...single,
    key: 'birthdayWish',
    name: 'Thiệp Chúc Sinh Nhật',
    short: 'Chúc Sinh Nhật',
    path: '/birthdayWish',
    shareImage: '/media/shareBirthdayWish.jpg',
    couple: false,
    occasion: 'Sinh Nhật Người Thương',
    forWhom: 'Tặng Riêng Một Người',
    title: 'Thiệp Chúc Sinh Nhật',
    emphasis: 'Như Một Món Quà',
    lead: 'Một Hành Trình Nhỏ Để Chạm, Chơi, Xem Lại Kỷ Niệm & Đọc Lá Thư Bạn Viết',
    steps: cardSteps('Người Nhận'),
    points: ['Sáu Đến Bảy Màn Tương Tác Trên Điện Thoại', 'Album Có Chú Thích Từng Ảnh', 'Lá Thư Riêng & Nhạc Nền', 'Câu Hỏi Bí Mật Trước Khi Mở Thiệp'],
    senderPlaceholder: 'Anh Minh',
    recipientPlaceholder: 'Em Linh',
    messagePlaceholder: 'Cảm Ơn Em Đã Đến & Làm Cho Những Ngày Bình Thường Trở Nên Đáng Nhớ...',
    messageLabel: 'Lá Thư',
    photoCaptions: true,
  },
  {
    ...single,
    key: 'tetLucky',
    name: 'Lắc Lộc – Đinh Mùi 2027',
    short: 'Lắc Lộc Tết',
    path: '/tetLucky',
    shareImage: '/media/shareTetLucky.jpg',
    couple: false,
    occasion: 'Xuân Đinh Mùi 2027',
    forWhom: 'Mừng Tuổi Cả Nhà',
    title: 'Lắc Lộc Đầu Xuân',
    emphasis: 'Đinh Mùi 2027',
    lead: 'Lá Thư Chúc Tết, Chú Dê Đinh Mùi & Phong Bao Lì Xì Để Lắc',
    steps: [
      { title: 'Viết Lời Chúc Xuân', text: 'Điền Tên Người Gửi, Người Nhận & Lời Chúc. Thêm Ảnh Sum Vầy, Nhạc Xuân Nếu Muốn' },
      { title: 'Chuẩn Bị Phong Bao', text: 'Chọn Từ 5 Đến 10 Phong Bao, Mệnh Giá 10.000đ Đến 200.000đ & Tổng Ngân Sách Bạn Muốn Mừng Tuổi' },
      { title: 'Gửi Mỗi Người Một Link Riêng', text: 'Khách Đọc Thư Chúc, Lắc Phong Bao & Nhận Đúng Một Phần. Bạn Xem Được Ai Đã Rút Bao Nhiêu Để Trao Tiền' },
    ],
    points: ['Linh Vật Dê 3D & Năm Màn Tương Tác', 'Chú Dê Chớp Mắt, Nhảy Mừng', 'Lắc Điện Thoại Mở Phong Bao', 'Không Bao Giờ Vượt Ngân Sách'],
    senderPlaceholder: 'Bố Mẹ',
    recipientPlaceholder: 'Cả Nhà',
    messagePlaceholder: 'Chúc Cả Nhà Năm Mới An Khang, Vạn Sự Như Ý...',
    messageLabel: 'Lời Chúc Xuân',
    luckyMoney: true,
  },
];
export const productStorageKey = 'activeProduct';
export const weddingPaths = ['/', '/guide', '/weddingGuide'];
const productPaths = Object.fromEntries(products.filter((p) => p.path !== '/').map((p) => [p.path, p.key]));
const queryPaths = ['/templates', '/createInvitation'];
export const productScript = `(() => { try { const paths = ${JSON.stringify(productPaths)}; const keys = Object.values(paths); const path = location.pathname; const query = new URLSearchParams(location.search).get('product'); const route = Object.keys(paths).find((p) => path === p || path.startsWith(p + '/')); const stored = sessionStorage.getItem('${productStorageKey}'); const key = route ? paths[route] : ${JSON.stringify(weddingPaths)}.includes(path) ? 'wedding' : ${JSON.stringify(queryPaths)}.includes(path) ? (keys.includes(query) ? query : 'wedding') : keys.includes(stored) ? stored : 'wedding'; document.documentElement.dataset.product = key; } catch {} })();`;
export const galleryPhotos = 30;
export const maxDressColors = 5;
export const joinWords = (items: string[], last: string) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} ${last} ${items[items.length - 1]}` : items.join(''));
export const cardOccasions = products.filter((p) => p.audience === 'single' && !p.luckyMoney).map((p) => p.short);
const weddingRetention = `${products.find((p) => p.key === 'wedding')!.retentionMonths} Tháng Sau Ngày Cưới`;
export const retentionText = `${weddingRetention} Với Thiệp Cưới & 6 Tháng Kể Từ Lần Đăng Đầu Với Các Thiệp Khác`;
const retentionNoteFor = (duration: string) => `Thiệp Đã Đăng Có Hiệu Lực ${duration}, Sau Đó Tự Động Bị Xóa. Muốn Giữ Vĩnh Viễn, Hãy Liên Hệ Chúng Tôi`;
export const retentionNote = retentionNoteFor(retentionText);
export const retentionNoteOf = (product: Product) => retentionNoteFor(product.key === 'wedding' ? weddingRetention : `${product.retentionMonths} Tháng Kể Từ Lần Đăng Đầu`);
export const productByKey = Object.fromEntries(products.map((p) => [p.key, p])) as Record<ProductKey, Product>;
export const isProductKey = (value: string | null | undefined): value is ProductKey => !!value && Object.prototype.hasOwnProperty.call(productByKey, value);
export const productFromPath = (pathname: string): Product | undefined => products.find((p) => p.path !== '/' && (pathname === p.path || pathname.startsWith(`${p.path}/`)));
export const createPath = (key: ProductKey) => (key === 'wedding' ? '/createInvitation' : `/createInvitation?product=${key}`);
export const templatesPath = (key: ProductKey) => (key === 'wedding' ? '/templates' : `/templates?product=${key}`);