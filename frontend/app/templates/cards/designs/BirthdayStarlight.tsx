'use client';
import { Constellation } from '../birthdayStarlight/Constellation';
import { Storyboard } from '../birthdayStarlight/Storyboard';
import { Sky, nightPhoto } from '../birthdayStarlight/Sky';
import { Journey, type Screen } from '../journey/Journey';
import { MoonGate } from '../birthdayStarlight/MoonGate';
import { Planets } from '../birthdayStarlight/Planets';
import { Letter } from '../birthdayStarlight/Letter';
import { type CardMeta, sampleCard } from '../kit';
import { Wish } from '../birthdayStarlight/Wish';
import type { DesignProps } from '../Card';
import { Album } from '../journey/Album';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayStarlight.css',
  bodyClass: 'BirthdayStarlight',
  product: 'birthdayWish',
  texts: {
    Greeting: 'Đêm nay, cả bầu trời này là của em.',
    T1: 'Anh gom những vì sao sáng nhất về đây để kể em nghe một chuyện.',
    T2: 'Chạm Vào Mặt Trăng',
    T3: 'Nối những vì sao lại với nhau nhé',
    T4: 'Chạm vào từng ngôi sao để thắp sáng',
    T5: 'Từ nay, trên trời có thêm một chòm sao mang tên em.',
    T6: 'Mỗi hành tinh giữ một điều anh thương ở em',
    T7: 'Chạm vào một hành tinh để đọc',
    T8: 'Cách em cười trước cả khi kể xong câu chuyện vui.',
    T9: 'Cách em nhớ những điều nhỏ xíu mà anh tưởng chẳng ai để ý.',
    T10: 'Cách em dịu dàng với mọi người, kể cả trong ngày mệt nhất.',
    T11: 'Cách em làm một buổi tối bình thường cũng hóa đáng nhớ.',
    T12: 'Và cách anh thấy bình yên, chỉ cần có em ở cạnh.',
    T13: 'Những ký ức sáng nhất của mình',
    T14: 'Khoảng trời này để dành cho những kỷ niệm sắp tới.',
    T15: 'Nhắm mắt lại và nghĩ về một điều ước nhé',
    T16: 'Giữ tay vào ngôi sao để gửi điều ước lên trời',
    T17: 'Giữ lâu thêm một chút nữa nhé',
    T18: 'Chúc mừng sinh nhật em!',
    T19: 'Chúc em tuổi mới luôn có một vì sao dẫn lối, và một người đi cùng.',
    T20: 'Thương em nhiều như sao trên trời,',
    T21: 'Ngắm Lại Bầu Trời',
    T22: 'Tiếp Theo',
  },
  labels: {
    Greeting: 'Lời Chào Mở Đầu',
    T1: 'Lời Dẫn Dưới Mặt Trăng',
    T2: 'Nút Mở Thiệp',
    T3: 'Lời Mời Nối Chòm Sao',
    T4: 'Hướng Dẫn Nối Sao',
    T5: 'Lời Khi Nối Xong Chòm Sao',
    T6: 'Tiêu Đề Năm Hành Tinh',
    T7: 'Hướng Dẫn Chạm Hành Tinh',
    T8: 'Điều Thương Thứ Nhất',
    T9: 'Điều Thương Thứ Hai',
    T10: 'Điều Thương Thứ Ba',
    T11: 'Điều Thương Thứ Tư',
    T12: 'Điều Thương Thứ Năm',
    T13: 'Tiêu Đề Album',
    T14: 'Lời Khi Chưa Có Ảnh',
    T15: 'Lời Mời Ước Nguyện',
    T16: 'Hướng Dẫn Giữ Ngôi Sao',
    T17: 'Lời Nhắc Khi Buông Tay Sớm',
    T18: 'Lời Chúc Mừng Dưới Mưa Sao Băng',
    T19: 'Lời Chúc Sinh Nhật',
    T20: 'Lời Kết Thư',
    T21: 'Nút Xem Lại',
    T22: 'Nút Tiếp Theo',
  },
  sample: () =>
    sampleCard('birthdayWish', {
      sender: 'Anh Khoa',
      recipient: 'Mai Anh',
      message: 'Có những đêm hai đứa đứng ngoài ban công, em chỉ lên trời rồi đoán bừa tên các chòm sao. Anh chẳng nhớ nổi tên nào, chỉ nhớ hôm đó em cười rất nhiều.\n\nCảm ơn em vì đã đi cùng anh qua những ngày sáng lẫn những ngày nhiều mây. Có em, anh thấy đường nào cũng bớt xa.\n\nTuổi mới, mong em cứ rực rỡ theo cách của riêng mình. Còn anh sẽ luôn ở đây, ngắm em.',
      shots: ['Đêm đầu mình đi dạo', 'Ban công & những vì sao', 'Chuyến đi trốn thành phố'].map((caption) => ({ ID: '', src: '', caption })),
    }),
};
const Memories: Screen = ({ w, next }) => <Album w={w} next={next} title="T13" empty="T14" onward="T22" fallback={nightPhoto} />;
const screens = [MoonGate, Constellation, Planets, Memories, Wish, Letter];
const backdrop = <Sky />;
export default function BirthdayStarlight({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={Storyboard} backdrop={backdrop} />;
}
