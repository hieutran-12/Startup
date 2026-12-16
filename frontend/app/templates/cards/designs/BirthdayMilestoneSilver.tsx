'use client';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Dot, Flourish } from '../art/common';
import { Toast } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayMilestoneSilver.css',
  bodyClass: 'BirthdayMilestoneSilver',
  product: 'birthday',
  texts: {
    Greeting: "Cheers To Life",
    T1: "Trân Trọng Kính Mời Bạn Đến Mừng Tuổi Mới",
    T2: "Thư Mời",
    T3: "Một cột mốc mới, thật nhiều điều để biết ơn. Rất mong được nâng ly cùng bạn trong buổi tối này.",
    T4: "Buổi Tối Kỷ Niệm",
    T5: "Những Năm Tháng",
    T6: "Cảm ơn bạn đã đồng hành cùng mình suốt chặng đường.",
    DressNote: "Ví Dụ: Trang Phục Lịch Sự Tông Bạc, Đen",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayMilestoneSilver({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <Toast />, divider: <Flourish />, closing: <Toast />, fall: <Dot />, placeholder: <Toast /> }} />;
}