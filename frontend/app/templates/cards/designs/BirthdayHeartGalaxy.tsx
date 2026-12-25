'use client';
import type { DesignProps } from '../Card';
import { Courier, Gather, Sphere } from '../heartGalaxy/screens';
import { Stars } from '../heartGalaxy/dust';
import { Journey } from '../journey/Journey';
import { type CardMeta, sampleCard } from '../kit';
import { boardOf, copy } from '../party/kit';

export const meta: CardMeta = {
  css: '/templates/styles/BirthdayHeartGalaxy.css',
  bodyClass: 'BirthdayHeartGalaxy',
  product: 'birthdayWish',
  ...copy([
    ['T1', 'Nút Giữ Để Bắt Đầu', 'Giữ để bắt đầu'],
    ['T2', 'Chữ Kết Từ Bụi Sao', 'Chúc Mừng Sinh Nhật'],
    ['T3', 'Lời Mời Chạm Quả Cầu Tim', 'Chạm vào nhé'],
    ['T4', 'Dòng Mở Đầu Thư', 'Gửi yêu dấu của anh'],
    ['T5', 'Nút Xem Lại', 'Xem lại từ đầu'],
  ]),
  sample: () =>
    sampleCard('birthdayWish', {
      sender: 'Anh Minh',
      recipient: 'Em Linh',
      message: '“Nếu một ngày em cảm thấy mệt quá, đừng cố nhốt mình trong khoảng lặng cô đơn, chỉ mong em có thể mở lòng mà nắm lại vì phía sau vẫn còn có anh.”',
    }),
};

const screens = [Gather, Sphere, Courier];
const board = boardOf(['Bụi Sao & Bánh', 'Quả Cầu Tim', 'Thư Bay'].map((name, i) => ({ name, view: screens[i] })));

export default function BirthdayHeartGalaxy({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={board} backdrop={<Stars />} />;
}
