export const art = (name: string) => `/design-lab/birthday/${name}.webp`;
export const root = '/design-lab/birthday';

export type StyleKey = 'pastel' | 'romantic' | 'luxury' | 'kawaii' | 'fantasy' | 'minimal' | 'playful';
export type Mood = {
  key: StyleKey;
  name: string;
  line: string;
  palette: [string, string, string, string, string];
  paletteNames: [string, string, string, string, string];
  display: string;
  fontName: string;
  image: string;
  imagery: string;
  illustration: string;
  background: string;
  layout: string;
  motion: string;
  easing: string;
};
export const moods: Mood[] = [
  { key: 'pastel', name: 'Cute Pastel', line: 'Khu vườn kẹo bông', palette: ['#cdbff0', '#bfe6d8', '#f8c9d8', '#fff7ef', '#56406f'], paletteNames: ['Tử đinh hương', 'Bạc hà', 'Hồng sữa', 'Kem', 'Mực nho'], display: 'var(--fRound)', fontName: 'Baloo 2 · Be Vietnam Pro', image: art('moodPastel'), imagery: 'Sa bàn thu nhỏ, ánh sáng khuếch tán, chất liệu bông và giấy', illustration: 'Khối tròn mềm, hoa giấy cắt tay', background: 'Phông liền một màu chuyển tử đinh hương sang bạc hà', layout: 'Chữ nằm trong khoảng trời phía trên, cảnh vật ôm chân trang', motion: 'Nhún nhẹ, nổi lên như bong bóng', easing: 'cubic-bezier(.34,1.56,.64,1)' },
  { key: 'romantic', name: 'Romantic', line: 'Thư gửi đêm nến', palette: ['#3b0d18', '#7c1f36', '#c96a7c', '#f3e3d3', '#b98a4a'], paletteNames: ['Nhung rượu', 'Hồng nhung', 'Cánh hồng', 'Giấy thư', 'Đồng nến'], display: 'var(--fScript)', fontName: 'Great Vibes · Fraunces Italic', image: art('moodRomantic'), imagery: 'Tĩnh vật sơn dầu, hoa hồng, nến, lụa', illustration: 'Nét bút mực, nhành hoa ép', background: 'Nhung tối có hạt sơn, sáng một phía', layout: 'Khoảng tối phía trên cho chữ viết tay, vật thể dồn xuống đáy', motion: 'Chậm, mờ dần, chữ viết từng nét', easing: 'cubic-bezier(.22,.61,.36,1)' },
  { key: 'luxury', name: 'Luxury Birthday', line: 'Tháp ly ngọc lục', palette: ['#07231c', '#0f3d31', '#c9a45c', '#f4ecd8', '#0b0b0b'], paletteNames: ['Lục đêm', 'Nhung lục', 'Vàng lá', 'Ngà', 'Đá đen'], display: 'var(--fLux)', fontName: 'Prata · Be Vietnam Pro giãn rộng', image: art('moodLuxury'), imagery: 'Ảnh sản phẩm ánh đèn hẹp, pha lê, lụa vàng', illustration: 'Đường kẻ kim loại mảnh, số La Mã', background: 'Đen lục sâu, một vệt đèn sân khấu', layout: 'Đối xứng tuyệt đối, khung kẻ đôi, chữ in hoa giãn', motion: 'Vệt sáng lướt qua, không nảy', easing: 'cubic-bezier(.65,0,.35,1)' },
  { key: 'kawaii', name: 'Kawaii', line: 'Mochi mở tiệc', palette: ['#ffe29a', '#ff7b6b', '#ffd4cc', '#9fdcc9', '#5a2c2c'], paletteNames: ['Bơ', 'San hô', 'Đào', 'Matcha', 'Cacao'], display: 'var(--fHand)', fontName: 'Mali · Be Vietnam Pro', image: art('moodKawaii'), imagery: 'Đồ chơi 3D bóng, nhân vật gốc của KetDuyen', illustration: 'Thỏ mochi Mochi và nhóm bạn kẹo', background: 'Hai mảng phẳng bơ và san hô', layout: 'Nhãn dán xếp nghiêng, nhân vật chiếm nửa dưới', motion: 'Bật, lắc, ép và giãn', easing: 'cubic-bezier(.5,1.8,.4,.8)' },
  { key: 'fantasy', name: 'Dreamy Fantasy', line: 'Đảo bánh trên mây', palette: ['#171a4a', '#4a3b8c', '#f2a074', '#ffd98c', '#f7f0ff'], paletteNames: ['Chàm đêm', 'Tím hoàng hôn', 'Đào mây', 'Đèn lồng', 'Sương'], display: 'var(--fFantasy)', fontName: 'Yeseva One · Be Vietnam Pro', image: art('moodFantasy'), imagery: 'Tranh số điện ảnh, mây khối, đèn trời', illustration: 'Đảo bay, đèn lồng, chòm sao', background: 'Trời chuyển chàm sang đào, sao thưa', layout: 'Chữ treo giữa trời, thế giới trôi phía dưới', motion: 'Trôi nhiều lớp theo độ sâu', easing: 'cubic-bezier(.45,.05,.55,.95)' },
  { key: 'minimal', name: 'Modern Minimal', line: 'Một ngọn nến', palette: ['#ece7df', '#1f3fd0', '#d8402f', '#171614', '#b9b2a7'], paletteNames: ['Vữa trắng', 'Lam cobalt', 'Đỏ son', 'Than', 'Bóng đổ'], display: 'var(--fPoster)', fontName: 'Bricolage Grotesque hẹp · Be Vietnam Pro', image: art('moodMinimal'), imagery: 'Tĩnh vật kiến trúc, nắng gắt, bóng dài', illustration: 'Hình học cơ bản, một điểm nhấn đỏ', background: 'Tường vữa trắng ngà', layout: 'Lưới Thụy Sĩ, chữ căn trái theo cột, nhiều khoảng trống', motion: 'Trượt thẳng, dứt khoát', easing: 'cubic-bezier(.8,0,.2,1)' },
  { key: 'playful', name: 'Playful Celebration', line: 'Nổ tung sắc màu', palette: ['#1c3fd1', '#e8482f', '#f6c453', '#f58fb4', '#fffaf0'], paletteNames: ['Cobalt', 'Cà chua', 'Bơ vàng', 'Kẹo dâu', 'Trắng sữa'], display: 'var(--fPoster)', fontName: 'Bricolage Grotesque 800 · Be Vietnam Pro', image: art('moodPlayful'), imagery: 'Ảnh studio đèn chớp, giấy vụn đóng băng giữa không trung', illustration: 'Ruy băng cuộn, khối giấy cắt', background: 'Cobalt đặc, không chuyển màu', layout: 'Chữ khổng lồ lệch trục, đè lên ảnh', motion: 'Nổ, văng, rơi có trọng lực', easing: 'cubic-bezier(.16,1,.3,1)' },
];
export const moodOf = (key: StyleKey) => moods.find((m) => m.key === key)!;

export type Audience = 'Bé 0–12' | 'Tuổi teen' | 'Người lớn';
export type InviteConcept = {
  id: string;
  name: string;
  mood: StyleKey;
  audience: Audience[];
  theme: 'Vườn & ngoài trời' | 'Đêm tiệc' | 'Thế giới tưởng tượng' | 'Tối giản';
  opening: 'seal' | 'popup';
  person: string;
  age: number;
  host: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  kicker: string;
  blurb: string;
  effects: EffectID[];
};
export const inviteConcepts: InviteConcept[] = [
  { id: 'vuonKeoBong', name: 'Vườn Kẹo Bông', mood: 'pastel', audience: ['Bé 0–12'], theme: 'Vườn & ngoài trời', opening: 'popup', person: 'Bảo An', age: 6, host: 'Gia đình bé Bảo An', date: '2027-01-23', time: '17:30', venue: 'Vườn nhà ngoại', address: '18 Đường Hoa Sữa, Quận 7, TP.HCM', kicker: 'Khu vườn mở cửa', blurb: 'Một sa bàn kẹo bông nơi lời mời mọc lên từ giữa những đám mây sợi.', effects: ['popup', 'scratch', 'ticket'] },
  { id: 'thuDemNen', name: 'Thư Gửi Đêm Nến', mood: 'romantic', audience: ['Người lớn'], theme: 'Đêm tiệc', opening: 'seal', person: 'Thu Trang', age: 27, host: 'Thu Trang', date: '2027-01-19', time: '19:00', venue: 'Tiệm Trà Gác Mái', address: '22 Xuân Diệu, Tây Hồ, Hà Nội', kicker: 'Một buổi tối thật chậm', blurb: 'Phong thư dấu sáp đỏ, hoa hồng và một ngọn nến: lời mời cho buổi tối ít người mà ấm.', effects: ['seal', 'ticket', 'fireworks'] },
  { id: 'thapLy', name: 'Tháp Ly Ngọc Lục', mood: 'luxury', audience: ['Người lớn'], theme: 'Đêm tiệc', opening: 'seal', person: 'Minh Quân', age: 30, host: 'Minh Quân', date: '2027-01-17', time: '19:30', venue: 'Sảnh Ngọc, Khách sạn Mai', address: '5 Lê Lợi, Quận 1, TP.HCM', kicker: 'Trân trọng kính mời', blurb: 'Nhung lục, vàng lá và tháp ly: cho cột mốc tròn tuổi cần được tổ chức tử tế.', effects: ['seal', 'fireworks', 'ticket'] },
  { id: 'mochi', name: 'Mochi Mở Tiệc', mood: 'kawaii', audience: ['Bé 0–12', 'Tuổi teen'], theme: 'Thế giới tưởng tượng', opening: 'popup', person: 'Bé Na', age: 3, host: 'Bố mẹ bé Na', date: '2027-01-14', time: '10:30', venue: 'Nhà Gỗ Kids', address: '40 Trần Não, TP. Thủ Đức', kicker: 'Mochi mời bạn ăn bánh', blurb: 'Thỏ Mochi và hội bạn kẹo đứng đón khách ngay trên tấm thiệp.', effects: ['popup', 'catch', 'ticket'] },
  { id: 'daoBanh', name: 'Đảo Bánh Trên Mây', mood: 'fantasy', audience: ['Bé 0–12', 'Tuổi teen'], theme: 'Thế giới tưởng tượng', opening: 'seal', person: 'Gia Hân', age: 9, host: 'Gia đình Gia Hân', date: '2027-02-06', time: '17:00', venue: 'Sân thượng Mây', address: '12 Nguyễn Thị Minh Khai, Đà Nẵng', kicker: 'Bay lên cùng mình nhé', blurb: 'Hòn đảo bánh trôi giữa hoàng hôn, đèn trời dẫn đường đến buổi tiệc.', effects: ['seal', 'fireworks', 'scratch'] },
  { id: 'motNgonNen', name: 'Một Ngọn Nến', mood: 'minimal', audience: ['Người lớn'], theme: 'Tối giản', opening: 'popup', person: 'Hải Đăng', age: 32, host: 'Hải Đăng', date: '2027-02-12', time: '18:30', venue: 'Studio 09', address: '9 Hàng Bún, Ba Đình, Hà Nội', kicker: 'Không cầu kỳ, chỉ cần bạn', blurb: 'Một cây nến lam, một chấm đỏ, chữ xếp theo lưới. Dành cho người ghét màu mè.', effects: ['ticket', 'popup'] },
  { id: 'noTung', name: 'Nổ Tung Sắc Màu', mood: 'playful', audience: ['Tuổi teen', 'Người lớn'], theme: 'Đêm tiệc', opening: 'popup', person: 'Hoàng Nam', age: 18, host: 'Hoàng Nam', date: '2027-01-11', time: '18:00', venue: 'Nhà Kho 27', address: '27 Phan Kế Bính, Quận 1, TP.HCM', kicker: 'Đủ tuổi quẩy rồi', blurb: 'Chữ khổng lồ đè lên cơn mưa giấy: tuổi 18 không nói nhỏ.', effects: ['popup', 'wheel', 'fireworks'] },
];

export type Recipient = 'người yêu' | 'bạn thân' | 'ba mẹ' | 'con' | 'đồng nghiệp';
export type Tone = 'ngọt ngào' | 'hài hước' | 'sâu lắng' | 'trang trọng';
export type Feature = 'quà bất ngờ' | 'album kỷ niệm' | 'mini game' | 'thư tay';
export type Greeting = { id: string; name: string; recipients: Recipient[]; tones: Tone[]; features: Feature[]; feeling: string; fx: EffectID; steps: EffectID[]; blurb: string; tint: string; ink: string };
export const greetings: Greeting[] = [
  { id: 'hopQuaLua', name: 'Hộp Quà Lụa', recipients: ['người yêu', 'bạn thân', 'ba mẹ'], tones: ['ngọt ngào'], features: ['quà bất ngờ', 'thư tay'], feeling: 'Hồi hộp', fx: 'gift', steps: ['gift', 'candles', 'letter', 'fireworks'], blurb: 'Chạm ba lần để nới ruy băng, nắp bật ra cùng ánh sáng và một tấm thiệp nhỏ.', tint: '#f3d9c9', ink: '#4a1826' },
  { id: 'namNen', name: 'Điều Ước Năm Nến', recipients: ['người yêu', 'bạn thân', 'con'], tones: ['ngọt ngào', 'sâu lắng'], features: ['quà bất ngờ'], feeling: 'Nín thở', fx: 'candles', steps: ['candles', 'scratch', 'fireworks'], blurb: 'Chiếc bánh thật, năm ngọn nến thật sáng. Thổi vào điện thoại để tắt.', tint: '#3a1f22', ink: '#f7e7d4' },
  { id: 'thuChuaNoi', name: 'Thư Chưa Dám Nói', recipients: ['người yêu', 'ba mẹ'], tones: ['sâu lắng', 'trang trọng'], features: ['thư tay'], feeling: 'Lắng lại', fx: 'letter', steps: ['letter', 'timeline', 'fireworks'], blurb: 'Lá thư hiện ra từng nét bút, chậm đủ để người nhận đọc từng chữ.', tint: '#ead9cc', ink: '#4a1826' },
  { id: 'cuonPhim', name: 'Cuộn Phim Của Tụi Mình', recipients: ['bạn thân', 'người yêu'], tones: ['hài hước', 'ngọt ngào'], features: ['album kỷ niệm'], feeling: 'Bồi hồi', fx: 'polaroid', steps: ['polaroid', 'timeline', 'letter'], blurb: 'Vuốt qua xấp ảnh, lật lại để đọc dòng chữ viết sau lưng.', tint: '#d9c3a5', ink: '#3d2616' },
  { id: 'denTroi', name: 'Đường Đèn Kỷ Niệm', recipients: ['ba mẹ', 'người yêu', 'con'], tones: ['sâu lắng'], features: ['album kỷ niệm', 'thư tay'], feeling: 'Biết ơn', fx: 'timeline', steps: ['timeline', 'letter', 'fireworks'], blurb: 'Mỗi năm một ngọn đèn sáng lên trên sợi dây kỷ niệm.', tint: '#1d2150', ink: '#ffe9bd' },
  { id: 'vongQuay', name: 'Vòng Quay Đòi Quà', recipients: ['bạn thân', 'đồng nghiệp', 'con'], tones: ['hài hước'], features: ['mini game', 'quà bất ngờ'], feeling: 'Cười lớn', fx: 'wheel', steps: ['wheel', 'candles', 'fireworks'], blurb: 'Người nhận tự quay ra món quà bạn phải trả. Đã quay là phải chịu.', tint: '#e8482f', ink: '#fff6e6' },
  { id: 'muaQua', name: 'Mưa Quà Cho Mochi', recipients: ['con', 'bạn thân', 'đồng nghiệp'], tones: ['hài hước'], features: ['mini game'], feeling: 'Hào hứng', fx: 'catch', steps: ['catch', 'gift', 'fireworks'], blurb: 'Hai mươi giây hứng quà. Đủ điểm mới được đọc lời chúc.', tint: '#bfe0f4', ink: '#173a63' },
  { id: 'yeuKhong', name: 'Yêu Không Nè?', recipients: ['người yêu'], tones: ['hài hước', 'ngọt ngào'], features: ['mini game'], feeling: 'Tủm tỉm', fx: 'loveme', steps: ['loveme', 'heartburst', 'letter'], blurb: 'Nút “Không” cứ chạy trốn. Cuối cùng chỉ còn một câu trả lời.', tint: '#f9c6d3', ink: '#6a0f2c' },
];

export type EffectID = 'seal' | 'popup' | 'ticket' | 'letter' | 'loveme' | 'heartburst' | 'gift' | 'candles' | 'scratch' | 'polaroid' | 'timeline' | 'wheel' | 'catch' | 'fireworks';
export type Group = 'Mở thiệp mời' | 'Cute & Love' | 'Birthday Surprise' | 'Memories' | 'Mini Games' | 'Celebration';
export type Compat = 'invite' | 'greet' | 'both';
export type Field = { key: string; label: string; value: string; long?: boolean };
export type Effect = { id: EffectID; name: string; group: Group; compat: Compat; blurb: string; feel: string; touch: string; states: [string, string, string]; fields: Field[]; backend?: string };
export const effects: Effect[] = [
  { id: 'seal', name: 'Phong Thư Dấu Sáp', group: 'Mở thiệp mời', compat: 'invite', blurb: 'Giữ dấu sáp cho đến khi nứt, nắp thư lật lên và thiệp trượt ra.', feel: 'Trịnh trọng', touch: 'Giữ một ngón tay lên dấu sáp khoảng một giây', states: ['Phong thư đóng kín', 'Vòng sáp đang nóng chảy', 'Thiệp đã rút ra'], fields: [{ key: 'name', label: 'Người được mừng', value: 'Thu Trang' }, { key: 'age', label: 'Tuổi', value: '27' }] },
  { id: 'popup', name: 'Thiệp Pop-up 3D', group: 'Mở thiệp mời', compat: 'invite', blurb: 'Vuốt ngang để mở bìa, các lớp giấy dựng đứng lên theo góc mở.', feel: 'Kinh ngạc', touch: 'Vuốt từ phải sang trái, nghiêng ngón tay để xem chiều sâu', states: ['Bìa đang khép', 'Đang mở dở', 'Sân khấu giấy đã dựng'], fields: [{ key: 'name', label: 'Người được mừng', value: 'Bé Na' }, { key: 'age', label: 'Tuổi', value: '3' }] },
  { id: 'ticket', name: 'Xé Vé Nhận Lời', group: 'Mở thiệp mời', compat: 'invite', blurb: 'Kéo cuống vé để xác nhận tham dự, con dấu đóng xuống.', feel: 'Dứt khoát', touch: 'Kéo cuống vé sang phải', states: ['Vé còn nguyên', 'Đang xé theo đường răng cưa', 'Đã giữ chỗ'], backend: 'Lưu phản hồi của khách cần API và bảng dữ liệu mới', fields: [{ key: 'name', label: 'Tên tiệc', value: 'Sinh nhật Hoàng Nam' }, { key: 'when', label: 'Thời gian', value: '11.01 · 18:00' }] },
  { id: 'loveme', name: 'Yêu Không Nè?', group: 'Cute & Love', compat: 'greet', blurb: 'Nút “Không” chạy trốn, nút “Có” mỗi lúc một lớn.', feel: 'Tủm tỉm', touch: 'Chạm “Không” là nút nhảy chỗ khác', states: ['Câu hỏi hiện ra', 'Nút “Không” đang trốn', 'Đồng ý, mưa tim'], fields: [{ key: 'question', label: 'Câu hỏi', value: 'Em có yêu anh không?' }, { key: 'answer', label: 'Lời đáp khi chọn Có', value: 'Biết ngay mà. Chúc mừng sinh nhật em!' }] },
  { id: 'heartburst', name: 'Bơm Tim Cho Nổ', group: 'Cute & Love', compat: 'both', blurb: 'Giữ để bơm quả tim lớn dần, thả tay cho nổ thành ngàn tim nhỏ.', feel: 'Vỡ òa', touch: 'Giữ ngón tay, thả ra khi tim đủ to', states: ['Tim nhỏ chờ bơm', 'Đang phồng và rung', 'Ba lần nổ, lời chúc hiện'], fields: [{ key: 'message', label: 'Lời chúc sau cùng', value: 'Thương bạn nhiều hơn năm ngoái' }] },
  { id: 'letter', name: 'Thư Tay Hiện Nét', group: 'Cute & Love', compat: 'both', blurb: 'Lời nhắn tự viết ra từng dòng trên giấy thư thật.', feel: 'Lắng lại', touch: 'Chạm một lần để mở, chạm nữa để đọc nhanh', states: ['Phong bì có tên người nhận', 'Bút đang viết', 'Thư đã ký tên'], fields: [{ key: 'to', label: 'Người nhận', value: 'Lan' }, { key: 'message', label: 'Lời nhắn', value: 'Tuổi mới, mong em vẫn cười nhiều như hôm đầu mình gặp. Việc khó cứ để đó, anh phụ. Còn bánh kem thì anh mua rồi.', long: true }, { key: 'from', label: 'Người gửi', value: 'Minh' }] },
  { id: 'gift', name: 'Hộp Quà 3D', group: 'Birthday Surprise', compat: 'greet', blurb: 'Xoay hộp, chạm ba lần để nới ruy băng rồi mở nắp.', feel: 'Hồi hộp', touch: 'Vuốt để xoay, chạm ba lần để mở', states: ['Hộp còn buộc nơ', 'Ruy băng đang lỏng', 'Nắp bay, thiệp nổi lên'], fields: [{ key: 'name', label: 'Người nhận', value: 'Lan' }, { key: 'prize', label: 'Món quà trong hộp', value: 'Một chuyến Đà Lạt cuối tuần' }] },
  { id: 'candles', name: 'Thổi Nến Thật', group: 'Birthday Surprise', compat: 'both', blurb: 'Thổi vào micro, vuốt qua ngọn lửa hoặc giữ nút để tắt nến.', feel: 'Ước nguyện', touch: 'Thổi, vuốt ngang ngọn lửa hoặc giữ nút “Thổi”', states: ['Năm ngọn nến cháy', 'Lửa nghiêng theo gió', 'Tắt hết, điều ước bay đi'], fields: [{ key: 'name', label: 'Người được mừng', value: 'Lan' }, { key: 'wish', label: 'Câu chúc sau khi tắt nến', value: 'Điều ước đã được gửi đi' }] },
  { id: 'scratch', name: 'Cào Lấy Lời Chúc', group: 'Birthday Surprise', compat: 'both', blurb: 'Cào lớp nhũ vàng để lộ bí mật bên dưới.', feel: 'Tò mò', touch: 'Dùng ngón tay cào lên lớp nhũ', states: ['Lớp nhũ còn nguyên', 'Đang cào, vụn nhũ rơi', 'Lộ hoàn toàn'], fields: [{ key: 'title', label: 'Tiêu đề vé', value: 'Vé quà bí mật' }, { key: 'secret', label: 'Nội dung giấu', value: 'Tối thứ Bảy, anh đãi em ăn lẩu' }] },
  { id: 'polaroid', name: 'Xấp Ảnh Polaroid', group: 'Memories', compat: 'greet', blurb: 'Vuốt bỏ từng tấm, chạm để lật xem dòng chữ sau lưng.', feel: 'Bồi hồi', touch: 'Vuốt sang hai bên, chạm để lật', states: ['Xấp ảnh trên bàn', 'Đang lật giở', 'Cả cuộn bày ra'], fields: [{ key: 'title', label: 'Tên album', value: 'Tụi mình, năm nay' }] },
  { id: 'timeline', name: 'Dây Đèn Kỷ Niệm', group: 'Memories', compat: 'greet', blurb: 'Vuốt dọc sợi dây, mỗi cột mốc làm sáng thêm một bóng đèn.', feel: 'Biết ơn', touch: 'Vuốt ngang để đi qua từng năm', states: ['Bóng đèn đầu tiên', 'Đang đi qua từng năm', 'Cả dây sáng'], fields: [{ key: 'ending', label: 'Câu kết', value: 'Còn nhiều năm nữa để thắp' }] },
  { id: 'wheel', name: 'Vòng Quay Đòi Quà', group: 'Mini Games', compat: 'greet', blurb: 'Vẩy bánh xe như hội chợ, kim gõ từng nấc cho đến khi dừng.', feel: 'Cười lớn', touch: 'Vẩy bánh xe hoặc bấm “Quay”', states: ['Bánh xe đứng yên', 'Đang quay, đèn nhấp nháy', 'Trúng quà'], fields: [{ key: 'prizes', label: 'Các phần quà, cách nhau bằng dấu phẩy', value: 'Trà sữa, Một bữa lẩu, Vé xem phim, Ôm thật chặt, Nghe than 1 tiếng, Quà bí mật', long: true }] },
  { id: 'catch', name: 'Mưa Quà', group: 'Mini Games', compat: 'both', blurb: 'Kéo Mochi hứng quà trong hai mươi giây.', feel: 'Hào hứng', touch: 'Kéo ngón tay để Mochi chạy theo', states: ['Màn chờ', 'Quà đang rơi', 'Đủ điểm, mở lời chúc'], fields: [{ key: 'goal', label: 'Số quà cần hứng', value: '10' }, { key: 'reward', label: 'Lời chúc khi thắng', value: 'Tuổi mới hứng trọn may mắn!' }] },
  { id: 'fireworks', name: 'Pháo Hoa Đề Tên', group: 'Celebration', compat: 'both', blurb: 'Chạm lên trời để bắn, phát thứ năm mở màn đại tiệc.', feel: 'Rộn ràng', touch: 'Chạm vào bất kỳ điểm nào trên bầu trời', states: ['Trời đêm yên', 'Bắn từng phát', 'Đại tiệc và tên người được mừng'], fields: [{ key: 'name', label: 'Tên trên bầu trời', value: 'Gia Hân' }] },
];
export const effectOf = (id: string) => effects.find((e) => e.id === id);
export const configOf = (id: EffectID, over: Record<string, string> = {}): Record<string, string> => ({ ...Object.fromEntries((effectOf(id)?.fields ?? []).map((f) => [f.key, f.value])), ...Object.fromEntries(Object.entries(over).filter(([, v]) => v.trim())) });
export const compatLabel: Record<Compat, string> = { invite: 'Thiệp mời', greet: 'Thiệp chúc', both: 'Cả hai' };

export const memories = [
  { src: art('memory1'), year: '2021', caption: 'Chiều công viên, trà chanh đổ hết ra khăn' },
  { src: art('memory2'), year: '2022', caption: 'Đèo sương Đà Lạt, lạnh mà vẫn đòi đi' },
  { src: art('memory3'), year: '2023', caption: 'Cái bánh một nến ở quán quen' },
  { src: art('memory4'), year: '2024', caption: 'Hoàng hôn Mũi Né, không ai chịu về' },
  { src: art('memory5'), year: '2025', caption: 'Mèo giành quà trước khi kịp mở' },
  { src: art('memory6'), year: '2026', caption: 'Pháo que đầu ngõ, ước thêm năm nữa' },
];
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-');
  return y && m && d ? `${d}.${m}.${y}` : '';
};
export const weekdayOf = (iso: string) => ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][new Date(`${iso}T00:00`).getDay()] ?? '';
