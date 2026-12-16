'use client';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Bunting, Gift } from '../art/common';
import { Cake } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayBuntingCream.css',
  bodyClass: 'BirthdayBuntingCream',
  product: 'birthday',
  texts: {
    Greeting: "Happy Birthday",
    T1: "Trân Trọng Kính Mời Bạn Đến Dự Sinh Nhật",
    T2: "Thư Mời",
    T3: "Một buổi chiều ấm áp, chút bánh ngọt, vài khúc nhạc vui & những người thân thương. Rất mong có bạn cùng chung vui.",
    T4: "Buổi Tiệc",
    T5: "Những Thước Phim Cũ",
    T6: "Sự hiện diện của bạn là niềm vui của cả nhà.",
    DressNote: "Ví Dụ: Trang Phục Thoải Mái, Tông Ấm",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayBuntingCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Bunting />, divider: <Bunting />, closing: <Cake />, placeholder: <Gift /> }} />;
}