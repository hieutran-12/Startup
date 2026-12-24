'use client';
import { Defs, Flowers, bloom, rose } from '../birthdayLove/Art';
import { Journey, type Screen } from '../journey/Journey';
import { Storyboard } from '../birthdayLove/Storyboard';
import { HeartGame } from '../birthdayLove/HeartGame';
import { Envelope } from '../birthdayLove/Envelope';
import { Question } from '../birthdayLove/Question';
import { Cake, CakeDefs } from '../journey/Cake';
import { Letter } from '../birthdayLove/Letter';
import { Gift } from '../birthdayLove/Gift';
import type { DesignProps } from '../Card';
import { Album } from '../journey/Album';
import type { CardMeta } from '../kit';
import { sampleFor } from '../copy';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayLove.css',
  bodyClass: 'BirthdayLove',
  product: 'birthdayWish',
  texts: {
    Greeting: 'Gửi em, người đặc biệt nhất của anh.',
    T1: 'Hôm nay anh có một món quà dành riêng cho em!',
    T2: 'Mở Món Quà Của Em',
    T3: 'Em có yêu anh không?',
    T4: 'Có Yêu ❤️',
    T5: 'Không Yêu 🙈',
    T6: 'Ơ, nút này hình như bị hỏng rồi!\nEm thử lại bên kia xem nào…\nTay em run rồi kìa, chọn lại nhé!\nAnh biết thừa câu trả lời rồi mà.\nThôi, nghe theo trái tim mình đi em.',
    T7: 'Gom đủ trái tim để mở món quà tiếp theo nhé!',
    T8: 'Em vừa giữ trọn trái tim anh rồi đấy!',
    T9: 'Những Ngày Mình Có Nhau',
    T10: 'Trang này để dành cho những kỷ niệm sắp tới của hai đứa mình.',
    T11: 'Hãy nhắm mắt lại và ước một điều thật đẹp nhé!',
    T12: 'Thổi Nến',
    T13: 'Chúc mừng sinh nhật em!',
    T14: 'Chạm vào hộp quà để mở nhé',
    T15: 'Món quà tuyệt vời nhất của anh chính là được nhìn thấy em hạnh phúc mỗi ngày.',
    T16: 'Đọc Lá Thư Của Anh',
    T17: 'Chúc em tuổi mới luôn rạng rỡ, bình yên và được yêu thương thật nhiều.',
    T18: 'Thương em thật nhiều,',
    T19: 'Xem Lại Hành Trình',
    T20: 'Tiếp Theo',
  },
  labels: {
    Greeting: 'Lời Chào Mở Đầu',
    T1: 'Lời Dẫn Trên Phong Bì',
    T2: 'Nút Mở Phong Bì',
    T3: 'Câu Hỏi',
    T4: 'Nút Đồng Ý',
    T5: 'Nút Biết Né',
    T6: 'Lời Trêu Khi Nút Né (Mỗi Dòng Một Câu)',
    T7: 'Lời Dẫn Trò Gom Trái Tim',
    T8: 'Lời Khi Gom Đủ Trái Tim',
    T9: 'Tiêu Đề Album',
    T10: 'Lời Khi Chưa Có Ảnh',
    T11: 'Lời Mời Ước Nguyện',
    T12: 'Nút Thổi Nến',
    T13: 'Lời Chúc Mừng Sau Khi Thổi Nến',
    T14: 'Lời Mời Mở Hộp Quà',
    T15: 'Nội Dung Hộp Quà',
    T16: 'Nút Đọc Thư',
    T17: 'Lời Chúc Sinh Nhật',
    T18: 'Lời Kết Thư',
    T19: 'Nút Xem Lại',
    T20: 'Nút Tiếp Theo',
  },
  sample: () => sampleFor('birthdayWish'),
};
const Memories: Screen = ({ w, next }) => (
  <Album w={w} next={next} title="T9" empty="T10" onward="T20" fallback={rose}>
    <Flowers name="spray" className="bl-spray bl-sprayEnd" />
  </Album>
);
const Candles: Screen = (props) => <Cake {...props} flower={bloom} ask="T11" blow="T12" cheer="T13" onward="T20" />;
const screens = [Envelope, Question, HeartGame, Memories, Candles, Gift, Letter];
const backdrop = (
  <>
    <Defs />
    <CakeDefs />
  </>
);
export default function BirthdayLove({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={Storyboard} backdrop={backdrop} />;
}
