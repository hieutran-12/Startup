'use client';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Balloons, Toast } from '../art/birthday';
import { Flourish, Star } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayBalloonGold.css',
  bodyClass: 'BirthdayBalloonGold',
  product: 'birthday',
  texts: {
    Greeting: "Happy Birthday",
    T1: "Trân Trọng Kính Mời Bạn Đến Dự Tiệc Sinh Nhật",
    T2: "Thư Mời",
    T3: "Một tuổi mới, một chương mới thật rực rỡ. Rất hân hạnh được đón bạn trong buổi tối đặc biệt này.",
    T4: "Dạ Tiệc",
    T5: "Khoảnh Khắc",
    T6: "Cảm ơn bạn đã cùng mình nâng ly cho tuổi mới.",
    DressNote: "Ví Dụ: Đen & Vàng Ánh Kim",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayBalloonGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Balloons />, divider: <Flourish />, closing: <Toast />, fall: <Star />, placeholder: <Balloons /> }} />;
}