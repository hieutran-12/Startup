import { type CardData, daysAhead, nextDate, sampleCard, sampleEvent } from './kit';
import type { ProductKey } from '@/app/_lib/products';
export const birthdayLabels: Record<string, string> = { Greeting: 'Dòng Chào', T1: 'Lời Mời Trên Bìa', T2: 'Tiêu Đề Lời Mời', T3: 'Lời Mời', T4: 'Tiêu Đề Bữa Tiệc', T5: 'Tiêu Đề Album', T6: 'Lời Kết' };
export function cardLabels(couple: boolean): Record<string, string> {
  return { Greeting: 'Dòng Chào', T1: 'Tiêu Đề Thiệp', T2: 'Tiêu Đề Lời Nhắn', ...(couple ? { T3: 'Tiêu Đề Số Ngày Bên Nhau' } : {}), T4: 'Tiêu Đề Lời Hẹn', T5: 'Tiêu Đề Album', T6: 'Lời Kết' };
}
export const kidBirthday = (): CardData =>
  sampleCard('birthday', {
    celebrant: { full: 'Nguyễn Ngọc Bảo An', short: 'Bảo An', age: 6, host: 'Gia Đình Bé Bảo An' },
    events: [sampleEvent({ name: 'Tiệc Sinh Nhật', date: daysAhead(30), time: '17:30', venue: 'Nhà Hàng Hoa Sen', address: '15 Phan Chu Trinh, Hoàn Kiếm, Hà Nội' })],
    schedule: [
      { time: '17:30', title: 'Đón Khách & Chụp Ảnh' },
      { time: '18:00', title: 'Thổi Nến & Cắt Bánh' },
      { time: '18:30', title: 'Tiệc & Trò Chơi' },
    ],
    dressColors: ['#F4B6C2', '#FFFFFF', '#BFD7F2'],
    texts: { DressNote: 'Bé nào mặc tông pastel sẽ có quà nhỏ nhé!' },
  });
export const adultBirthday = (): CardData =>
  sampleCard('birthday', {
    celebrant: { full: 'Trần Minh Quân', short: 'Minh Quân', age: 30, host: 'Minh Quân' },
    events: [sampleEvent({ name: 'Dạ Tiệc Sinh Nhật', date: daysAhead(24), time: '19:00', venue: 'Skyline Lounge', address: '36 Lê Duẩn, Quận 1, TP. Hồ Chí Minh' })],
    schedule: [
      { time: '19:00', title: 'Đón Khách' },
      { time: '19:45', title: 'Nâng Ly' },
      { time: '20:30', title: 'Âm Nhạc & Khiêu Vũ' },
    ],
    dressColors: ['#111111', '#C9A44C'],
    texts: { DressNote: 'Đen & vàng ánh kim, thật lộng lẫy' },
  });
export const teenBirthday = (): CardData =>
  sampleCard('birthday', {
    celebrant: { full: 'Lê Hoàng Nam', short: 'Hoàng Nam', age: 18, host: 'Hoàng Nam' },
    events: [sampleEvent({ name: 'Tiệc Sinh Nhật', date: daysAhead(18), time: '18:00', venue: 'Sân Thượng Nhà Nam', address: '88 Trần Phú, Hải Châu, Đà Nẵng' })],
    schedule: [
      { time: '18:00', title: 'Nướng BBQ' },
      { time: '19:30', title: 'Cắt Bánh' },
      { time: '20:00', title: 'Karaoke Tới Bến' },
    ],
    dressColors: ['#2F6FDB', '#FFD23F'],
    texts: { DressNote: 'Mặc thoải mái, có màu xanh hoặc vàng càng tốt!' },
  });
export const elderBirthday = (): CardData =>
  sampleCard('birthday', {
    celebrant: { full: 'Nguyễn Thị Hoa', short: 'Bà Hoa', age: 80, host: 'Con Cháu Đại Gia Đình' },
    events: [sampleEvent({ name: 'Tiệc Mừng Thọ', date: daysAhead(40), time: '10:30', venue: 'Nhà Hàng Sen Vàng', address: '45 Nguyễn Văn Cừ, Long Biên, Hà Nội' })],
    schedule: [
      { time: '10:30', title: 'Con Cháu Chúc Thọ' },
      { time: '11:00', title: 'Dâng Bánh & Chụp Ảnh Gia Đình' },
      { time: '11:30', title: 'Tiệc Mừng Thọ' },
    ],
    dressColors: ['#B22222', '#E6B94A'],
    texts: { DressNote: 'Con cháu mặc áo dài hoặc tông đỏ vàng để ảnh gia đình thêm rực rỡ' },
  });
export const babyBirthday = (): CardData =>
  sampleCard('birthday', {
    celebrant: { full: 'Trần Gia Hân', short: 'Bé Na', age: 1, host: 'Bố Mẹ Bé Na' },
    events: [sampleEvent({ name: 'Tiệc Thôi Nôi', date: daysAhead(21), time: '10:30', venue: 'Nhà Hàng Hoa Sữa', address: '12 Nguyễn Chí Thanh, Đống Đa, Hà Nội' })],
    schedule: [
      { time: '10:30', title: 'Đón Khách' },
      { time: '11:00', title: 'Bé Bốc Đồ Chơi Đoán Nghề' },
      { time: '11:30', title: 'Thổi Nến & Tiệc Trưa' },
    ],
    dressColors: ['#F3D3BF', '#FFFFFF'],
    texts: { DressNote: 'Tông be, nâu nhạt cho ảnh chụp cùng bé thật xinh' },
  });
export const womanBirthday = (): CardData =>
  sampleCard('birthday', {
    celebrant: { full: 'Phạm Thu Trang', short: 'Thu Trang', age: 35, host: 'Thu Trang' },
    events: [sampleEvent({ name: 'Tiệc Sinh Nhật', date: daysAhead(26), time: '18:30', venue: 'The Garden Bistro', address: '22 Xuân Diệu, Tây Hồ, Hà Nội' })],
    schedule: [
      { time: '18:30', title: 'Đón Khách & Cocktail' },
      { time: '19:15', title: 'Bữa Tối' },
      { time: '20:30', title: 'Cắt Bánh & Âm Nhạc' },
    ],
    dressColors: ['#F2C6C2', '#FFFFFF', '#C9A44C'],
    texts: { DressNote: 'Tông hồng phấn, trắng hoặc ánh vàng nhẹ nhàng' },
  });
type CardSample = { shots?: string[]; sender: string; recipient: string; message: string; togetherSince?: string; meetup?: { name?: string; month: number; day: number; time: string; venue: string; address: string } };
const samples: Record<Exclude<ProductKey, 'wedding' | 'birthday'>, CardSample> = {
  christmas: {
    sender: 'Anh Minh',
    recipient: 'Em Lan',
    message: 'Giáng Sinh năm nay lạnh hơn mọi năm, nhưng anh thấy ấm lắm, vì có em.\n\nCảm ơn em đã cùng anh đi qua bao nhiêu mùa đông, cùng uống những cốc cacao nóng & cùng nắm tay dưới những dải đèn lấp lánh.\n\nChúc em một mùa Noel an lành, & mong năm nào mình cũng được đón Giáng Sinh cùng nhau.',
    togetherSince: '2022-12-24',
    meetup: { month: 12, day: 24, time: '19:00', venue: 'Snow Café', address: '27 Nhà Thờ, Hoàn Kiếm, Hà Nội' },
  },
  lunarNewYear: {
    sender: 'Gia Đình Minh Anh',
    recipient: 'Ông Bà Nội',
    message: 'Một mùa xuân nữa lại về, cả nhà con kính chúc ông bà năm mới an khang, mạnh khỏe & sống lâu trăm tuổi.\n\nCảm ơn ông bà vì những mâm cơm ngày Tết, những phong bao lì xì đỏ thắm & những câu chuyện ấm áp bên nồi bánh chưng.\n\nChúc ông bà một năm thật nhiều niềm vui, con cháu sum vầy, nhà nhà bình an.',
    meetup: { name: 'Hẹn Sum Vầy', month: 2, day: 7, time: '09:00', venue: 'Nhà Ông Bà Nội', address: '18 Hàng Bạc, Hoàn Kiếm, Hà Nội' },
  },
  womensDay: {
    sender: 'Con Trai Của Mẹ',
    recipient: 'Mẹ Yêu',
    message: 'Mẹ ơi, hôm nay là ngày của mẹ, của người phụ nữ con thương nhất trên đời.\n\nCảm ơn mẹ vì những bữa cơm ấm, những lời dặn dò & cả những lần thức khuya chờ con về.\n\nChúc mẹ luôn khỏe mạnh, vui vẻ & mãi xinh đẹp như ngày nào. Con yêu mẹ nhiều lắm!',
    meetup: { month: 3, day: 8, time: '18:30', venue: 'Nhà Hàng Ngon', address: '26A Trần Hưng Đạo, Hoàn Kiếm, Hà Nội' },
  },
  vietnameseWomensDay: {
    sender: 'Anh Tuấn',
    recipient: 'Em Mai',
    message: 'Gửi em, người con gái dịu dàng nhất anh từng gặp.\n\nCảm ơn em đã mang đến cho anh những ngày bình yên, những nụ cười rất nhẹ mà ấm áp vô cùng.\n\nChúc em một ngày 20/10 thật nhiều niềm vui, luôn được yêu thương & trân trọng như em xứng đáng.',
    meetup: { month: 10, day: 20, time: '19:00', venue: 'Hoa Sứ Garden', address: '12 Phạm Ngọc Thạch, Quận 3, TP. Hồ Chí Minh' },
  },
  valentine: {
    sender: 'Anh Khoa',
    recipient: 'Em Chi',
    message: 'Có những ngày anh chỉ muốn kể với em mọi chuyện nhỏ nhặt nhất, vì ở bên em, chuyện gì cũng trở nên đáng nhớ.\n\nCảm ơn em đã đến, đã ở lại, & đã kiên nhẫn với một người vụng về như anh.\n\nValentine này, cho anh được nắm tay em thêm một lần nữa, & thêm thật nhiều lần nữa nhé.',
    togetherSince: '2021-02-14',
    meetup: { month: 2, day: 14, time: '19:30', venue: 'La Rose Bistro', address: '5 Lý Tự Trọng, Quận 1, TP. Hồ Chí Minh' },
  },
  birthdayWish: {
    sender: 'Anh Minh',
    recipient: 'Em Linh',
    message: 'Hôm nay là ngày của em, nên anh muốn viết cho em vài dòng thật chậm.\n\nCảm ơn em vì những bữa cơm muộn, những lần cùng nhau lạc đường & cả những hôm chẳng làm gì mà vẫn vui. Có em, ngày bình thường nào cũng đáng nhớ.\n\nMong tuổi mới này em cứ là em: cười thật nhiều, bớt lo một chút, & nhớ rằng luôn có anh đứng về phía em.',
    shots: ['Ngày đầu mình gặp nhau', 'Chuyến đi xa đầu tiên', 'Một chiều chẳng cần đi đâu'],
  },
  tetLucky: {
    sender: 'Bố Mẹ',
    recipient: 'Cả Nhà',
    message: 'Năm Đinh Mùi gõ cửa, bố mẹ chúc các con một năm thật khỏe mạnh, đi đâu cũng gặp người thương, làm gì cũng thấy lòng vui.\n\nChúc mừng năm mới, vạn sự như ý!',
  },
  teachersDay: {
    sender: 'Tập Thể Lớp 12A1',
    recipient: 'Cô Thu Hà',
    message: 'Chúng em gửi đến cô lời cảm ơn chân thành nhất nhân ngày Nhà giáo Việt Nam.\n\nCảm ơn cô vì những bài giảng tận tâm, những lời động viên đúng lúc & cả sự kiên nhẫn với những đứa học trò nghịch ngợm.\n\nChúc cô luôn mạnh khỏe, hạnh phúc & mãi giữ ngọn lửa yêu nghề.',
    meetup: { name: 'Lời Mời Gặp Mặt', month: 11, day: 20, time: '10:00', venue: 'Lớp 12A1, Trường THPT Chu Văn An', address: '10 Thụy Khuê, Tây Hồ, Hà Nội' },
  },
};
export function sampleFor(product: Exclude<ProductKey, 'wedding' | 'birthday'>): CardData {
  const sample = samples[product];
  const meetup = sample.meetup;
  return sampleCard(product, {
    sender: sample.sender,
    recipient: sample.recipient,
    message: sample.message,
    togetherSince: sample.togetherSince ?? null,
    shots: (sample.shots ?? []).map((caption) => ({ ID: '', src: '', caption })),
    events: meetup ? [sampleEvent({ name: meetup.name ?? 'Lời Hẹn', date: nextDate(meetup.month, meetup.day), time: meetup.time, venue: meetup.venue, address: meetup.address })] : [],
  });
}