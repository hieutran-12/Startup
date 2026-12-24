'use client';
import { Defs, bloom, bouquet } from '../birthdayMother/Art';
import { Storyboard } from '../birthdayMother/Storyboard';
import { Journey, type Screen } from '../journey/Journey';
import { Vouchers } from '../birthdayMother/Vouchers';
import { type CardMeta, sampleCard } from '../kit';
import { Bundle } from '../birthdayMother/Bundle';
import { Garden } from '../birthdayMother/Garden';
import { Letter } from '../birthdayMother/Letter';
import { Cake, CakeDefs } from '../journey/Cake';
import type { DesignProps } from '../Card';
import { Album } from '../journey/Album';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayMother.css',
  bodyClass: 'BirthdayMother',
  product: 'birthdayWish',
  texts: {
    Greeting: 'Mẹ ơi, hôm nay là ngày của mẹ.',
    T1: 'Con gói một bó hồng và cả một khu vườn nhỏ để tặng mẹ.',
    T2: 'Tháo Dải Ruy Băng',
    T3: 'Khu vườn này lớn lên từ những gì mẹ đã gieo',
    T4: 'Chạm vào từng mầm cây để tưới nước',
    T5: 'Cảm ơn mẹ vì những sáng dậy sớm mà con chẳng hề hay biết.',
    T6: 'Cảm ơn mẹ đã tin con, kể cả lúc con chưa tin chính mình.',
    T7: 'Cảm ơn mẹ vì bữa cơm nào cũng có món con thích.',
    T8: 'Cảm ơn mẹ đã im lặng ngồi cạnh trong ngày con buồn nhất.',
    T9: 'Cảm ơn mẹ vì đã luôn để đèn chờ con về.',
    T10: 'Vườn nở hết rồi, mẹ ơi!',
    T11: 'Những Ngày Có Mẹ',
    T12: 'Trang này để dành cho những tấm ảnh sắp tới của mẹ con mình.',
    T13: 'Mẹ nhắm mắt lại, ước một điều cho riêng mẹ nhé',
    T14: 'Thổi Nến',
    T15: 'Chúc mừng sinh nhật mẹ!',
    T16: 'Ba tấm phiếu này không bao giờ hết hạn',
    T17: 'Phiếu Yêu Thương',
    T18: 'Một ngày mẹ không phải nấu gì cả, để con vào bếp.',
    T19: 'Một buổi chiều con chở mẹ đi bất cứ đâu mẹ thích.',
    T20: 'Một cái ôm thật lâu, dùng được mọi lúc.',
    T21: 'Chạm Vào Từng Phiếu Để Lật',
    T22: 'Đọc Lá Thư Của Con',
    T23: 'Chúc mẹ tuổi mới nhiều sức khỏe, nhiều tiếng cười và thật nhiều ngày thảnh thơi.',
    T24: 'Con thương mẹ,',
    T25: 'Dạo Lại Khu Vườn',
    T26: 'Tiếp Theo',
  },
  labels: {
    Greeting: 'Lời Chào Mở Đầu',
    T1: 'Lời Dẫn Dưới Bó Hoa',
    T2: 'Nút Mở Bó Hoa',
    T3: 'Tiêu Đề Khu Vườn',
    T4: 'Hướng Dẫn Tưới Cây',
    T5: 'Lời Cảm Ơn Thứ Nhất',
    T6: 'Lời Cảm Ơn Thứ Hai',
    T7: 'Lời Cảm Ơn Thứ Ba',
    T8: 'Lời Cảm Ơn Thứ Tư',
    T9: 'Lời Cảm Ơn Thứ Năm',
    T10: 'Lời Khi Vườn Nở Hết',
    T11: 'Tiêu Đề Album',
    T12: 'Lời Khi Chưa Có Ảnh',
    T13: 'Lời Mời Ước Nguyện',
    T14: 'Nút Thổi Nến',
    T15: 'Lời Chúc Mừng Sau Khi Thổi Nến',
    T16: 'Tiêu Đề Phiếu Yêu Thương',
    T17: 'Tên Phiếu',
    T18: 'Nội Dung Phiếu Số 1',
    T19: 'Nội Dung Phiếu Số 2',
    T20: 'Nội Dung Phiếu Số 3',
    T21: 'Hướng Dẫn Lật Phiếu',
    T22: 'Nút Đọc Thư',
    T23: 'Lời Chúc Sinh Nhật',
    T24: 'Lời Kết Thư',
    T25: 'Nút Xem Lại',
    T26: 'Nút Tiếp Theo',
  },
  sample: () =>
    sampleCard('birthdayWish', {
      sender: 'Bé Na Của Mẹ',
      recipient: 'Mẹ Hạnh',
      message: 'Hồi nhỏ con cứ nghĩ mẹ không biết mệt. Lớn lên con mới hiểu, mẹ chỉ là không nói ra thôi.\n\nCảm ơn mẹ vì đã dành phần dễ cho con và giữ phần khó cho mình suốt ngần ấy năm. Giờ con lớn rồi, mẹ để con lo lại cho mẹ một chút nhé.\n\nMong mẹ tuổi mới ngủ ngon hơn, đi chơi nhiều hơn, và nhớ gọi cho con cả những hôm chẳng có chuyện gì.',
      shots: ['Hai mẹ con ngày đầu đi học', 'Bữa cơm chiều ba mươi', 'Mẹ & vườn hồng sau nhà'].map((caption) => ({ ID: '', src: '', caption })),
    }),
};
const Memories: Screen = ({ w, next }) => <Album w={w} next={next} title="T11" empty="T12" onward="T26" fallback={bouquet} />;
const Candles: Screen = (props) => <Cake {...props} flower={bloom} ask="T13" blow="T14" cheer="T15" onward="T26" />;
const screens = [Bundle, Garden, Memories, Candles, Vouchers, Letter];
const backdrop = (
  <>
    <Defs />
    <CakeDefs />
  </>
);
export default function BirthdayMother({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={Storyboard} backdrop={backdrop} />;
}
