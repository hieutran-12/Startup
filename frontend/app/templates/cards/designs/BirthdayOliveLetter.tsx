'use client';
import { type CardMeta, sampleCard } from '../kit';
import { Mailbox } from '../oliveLetter/screens';
import { Journey } from '../journey/Journey';
import { boardOf, copy } from '../party/kit';
import type { DesignProps } from '../Card';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayOliveLetter.css',
  bodyClass: 'BirthdayOliveLetter',
  product: 'birthdayWish',
  ...copy([
    ['T1', 'Lời Gọi Trên Phong Bì', 'Cốc cốc cốc, mở cửa cho tớ đê!'],
    ['T2', 'Hướng Dẫn Mở Thư', '(Chạm vào dấu sáp để mở thư nhó)'],
    ['T3', 'Dòng Chúc Đầu Thư', 'Chúc mừng sinh nhật cậu!'],
    ['T4', 'Ghi Chú Lá Thư', 'Bấm Vô Thư'],
    ['T5', 'Ghi Chú Dải Ảnh', 'Bấm Vô Hình'],
    ['T6', 'Ghi Chú Dấu Sáp', 'Bấm Vô Con Dấu Sáp'],
    ['T7', 'Ghi Chú Ảnh Lớn', 'Bấm Vô Ảnh Này'],
    ['T8', 'Lời Cạnh Dải Ảnh', 'Cảm ơn vì đã\nđồng hành\ncùng nhau'],
    ['T9', 'Hướng Dẫn Nghe Nhạc', 'Nhấn vào đĩa nhạc để nghe\nbài hát thông điệp dành cho cậuu'],
    ['T10', 'Lời Trên Bông Hoa', 'Món quà nhỏ\ntặng cậu, mong\nlà cậu đã thích\nnó, love youu!'],
    ['T11', 'Nút Xem Lại', 'Đóng Thư Lại'],
  ]),
  sample: () =>
    sampleCard('birthdayWish', {
      sender: 'Thương cậu nhiều!',
      recipient: 'Linh',
      message: 'Mong tuổi mới sẽ mang đến cho cậu thật nhiều niềm vui, những điều bất ngờ đáng yêu và cả những cơ hội tuyệt vời.\n\nCảm ơn cậu vì đã xuất hiện trong cuộc đời tớ, cùng tớ chia sẻ những câu chuyện chẳng đầu chẳng cuối.\n\nTuổi mới thật rực rỡ nhé!',
    }),
};
const screens = [Mailbox];
const board = boardOf([{ name: 'Hộp Thư', view: Mailbox }]);
export default function BirthdayOliveLetter({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={board} />;
}
