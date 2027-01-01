export type Pose = 'host' | 'nervous' | 'thrilled' | 'leap' | 'sage' | 'peek';
export type Charm = 'coin' | 'ingot' | 'peach' | 'apricot' | 'envelope' | 'banhChung' | 'kumquat' | 'firecracker' | 'fan' | 'melon' | 'drum' | 'lantern';
export type Fortune = { key: string; name: string; pose: Pose; charm: Charm; stars: 1 | 2 | 3 | 4 | 5; level: string; verdict: string; advice: string; rare?: boolean };
export const fortunes: Fortune[] = [
  { key: 'dragonHorse', name: 'Long Mã Khai Xuân', pose: 'leap', charm: 'drum', stars: 5, level: 'Đại Cát', verdict: 'Năm nay bạn phi như ngựa, bay như rồng. Deadline thấy bạn tới là tự né sang một bên.', advice: 'Chạy nhanh thì tốt, nhưng nhớ dừng lại đổ xăng và ăn sáng.' },
  { key: 'goldenPig', name: 'Kim Trư Tụ Bảo', pose: 'thrilled', charm: 'ingot', stars: 5, level: 'Đại Cát', verdict: 'Tiền vào túi đều như heo đất được cho ăn. Bụng no, ví cũng no, chỉ có lịch hẹn là hơi đói.', advice: 'Bỏ ống heo trước, chốt đơn sau. Đảo ngược thứ tự là hỏng quẻ.' },
  { key: 'peachBlossom', name: 'Đào Hoa Nở Rộ', pose: 'peek', charm: 'peach', stars: 4, level: 'Cát', verdict: 'Hoa đào nở ngay trên đầu bạn. Người độc thân sắp có tin nhắn lạ, người có đôi sắp được khen xinh.', advice: 'Trả lời tin nhắn sớm hơn ba ngày một chút nhé.' },
  { key: 'carpDragon', name: 'Ngư Long Hóa Vận', pose: 'leap', charm: 'fan', stars: 5, level: 'Đại Cát', verdict: 'Cá chép đã tập xong bài nhảy. Chuyện bạn cố mãi chưa được, năm nay bật một cái là qua.', advice: 'Khởi động kỹ trước khi nhảy. Cá chép cũng phải tập mà.' },
  { key: 'luckyCat', name: 'Miêu Thần Chiêu Lộc', pose: 'host', charm: 'coin', stars: 4, level: 'Cát', verdict: 'Vẫy tay một cái, lộc tới một cái. Dê đã vẫy thử cả buổi sáng và xác nhận là có hiệu quả.', advice: 'Vẫy tay chào mọi người nhiều hơn, biết đâu trúng người mang lộc.' },
  { key: 'banhChung', name: 'Bánh Chưng Bình An', pose: 'host', charm: 'banhChung', stars: 4, level: 'Cát', verdict: 'Một năm vuông vức, chắc bụng, nhân đầy. Sóng gió ngoài kia, còn bạn được gói kỹ trong lá dong.', advice: 'Về nhà ăn cơm nhiều hơn. Bánh chiên cũng tính.' },
  { key: 'redLantern', name: 'Hồng Đăng Dẫn Lối', pose: 'sage', charm: 'lantern', stars: 4, level: 'Cát', verdict: 'Đường đi có đèn, việc làm có người chỉ. Lạc đường cũng lạc vào quán ngon.', advice: 'Không biết thì hỏi. Hỏi rồi thì nhớ cảm ơn người cầm đèn.' },
  { key: 'treasury', name: 'Kim Khố Đại Phát', pose: 'thrilled', charm: 'ingot', stars: 5, level: 'Đại Cát', verdict: 'Kho vàng mở cửa, tiền tràn ra tận hiên. Vấn đề lớn nhất năm nay là thiếu chỗ cất.', advice: 'Cho đi một ít, để dành một ít, còn lại rủ dê đi ăn.' },
  { key: 'sleepingDragon', name: 'Ngọa Long Chờ Thời', pose: 'peek', charm: 'apricot', stars: 3, level: 'Bình An', verdict: 'Rồng đang ngủ chứ không phải rồng lười. Nửa đầu năm nạp pin, nửa cuối năm bật dậy là cả xóm giật mình.', advice: 'Cứ nghỉ cho đủ, nhưng nhớ đặt báo thức.' },
  { key: 'goldenTurtle', name: 'Kim Quy Thủ Lộc', pose: 'sage', charm: 'coin', stars: 3, level: 'Bình An', verdict: 'Chậm mà chắc, lộc đã vào mai thì không ai lấy ra được. Kể cả bạn lúc nửa đêm lướt giỏ hàng.', advice: 'Đi từng bước nhỏ. Đến cuối năm quay lại nhìn sẽ thấy xa lắm.' },
  { key: 'runawayLuck', name: 'Tài Lộc Chạy Trốn', pose: 'nervous', charm: 'coin', stars: 2, level: 'Hơi Trắc Trở', verdict: 'Tiền có chân, và năm nay nó đi giày chạy bộ. May là bạn chạy cũng không tệ.', advice: 'Ghi lại mỗi khoản chi. Đồng tiền bị nhìn chằm chằm sẽ ngại, không dám chạy.' },
  { key: 'monkeyStar', name: 'Hầu Tinh Nghịch Vận', pose: 'peek', charm: 'kumquat', stars: 3, level: 'Bất Ngờ', verdict: 'Kế hoạch A đi lạc, kế hoạch B đi chơi, kế hoạch C bất ngờ thành công rực rỡ.', advice: 'Gặp chuyện trớ trêu cứ cười trước đã, tính sau.' },
  { key: 'moreSleep', name: 'Quẻ Ngủ Thêm Tí', pose: 'peek', charm: 'melon', stars: 4, level: 'Quẻ Hiếm', verdict: 'Vũ trụ cho phép bạn ngủ thêm năm phút. Áp dụng một lần mỗi sáng, không cộng dồn.', advice: 'Tối nay đi ngủ trước mười một giờ, coi như trả ơn vũ trụ.', rare: true },
  { key: 'emptyWallet', name: 'Quẻ Ví Rỗng', pose: 'nervous', charm: 'envelope', stars: 2, level: 'Quẻ Hiếm', verdict: 'Ví rỗng là để có chỗ chứa lộc mới. Dê nói vậy cho bạn vui, nhưng cũng hợp lý mà.', advice: 'Tháng Giêng hạn chế bấm nút Mua Ngay. Chỉ hạn chế thôi.', rare: true },
  { key: 'phoneAddict', name: 'Quẻ Nghiện Điện Thoại', pose: 'sage', charm: 'firecracker', stars: 3, level: 'Quẻ Hiếm', verdict: 'Quẻ này biết bạn đang cầm điện thoại. Ngón cái của bạn sắp đạt đai đen.', advice: 'Xem xong quẻ thì ngẩng lên, nói chuyện với người ngồi cạnh một câu nhé.', rare: true },
  { key: 'jackpot', name: 'Quẻ Trúng Số', pose: 'thrilled', charm: 'envelope', stars: 5, level: 'Siêu Hiếm', verdict: 'Bạn vừa trúng quẻ khó trúng nhất hội xuân. Rất tiếc quẻ này không đổi được ra tiền mặt.', advice: 'May mắn hôm nay đủ dùng rồi, đừng mua vé số thật nữa.', rare: true },
];
const rareShare = 0.16;
const jackpotShare = 0.02;
const roll = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
const oneOf = (list: Fortune[], at: number) => list[Math.min(list.length - 1, Math.floor(at * list.length))];
export function drawFortune(previous?: string | null, random: () => number = roll): Fortune {
  const rest = fortunes.filter(({ key }) => key !== previous);
  const luck = random();
  const jackpot = rest.find(({ key }) => key === 'jackpot');
  if (jackpot && luck < jackpotShare) return jackpot;
  const rare = luck < rareShare;
  return oneOf(rest.filter((item) => (rare ? !!item.rare && item.key !== 'jackpot' : !item.rare)), random());
}
export const fortuneOf = (key: string | null) => fortunes.find((item) => item.key === key) ?? null;